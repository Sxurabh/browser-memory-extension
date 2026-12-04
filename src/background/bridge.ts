import { browser } from 'wxt/browser';
import { db } from '../db/database';
import type { BridgeChange, BridgeStore } from '../shared/types';

export const NATIVE_HOST_ID = 'com.browsermemory.hermes';
const MIRRORED_STORES: BridgeStore[] = ['events', 'pages', 'visits', 'downloads', 'bookmarks'];
let timer: ReturnType<typeof setTimeout> | undefined;
let flushing = false;
let flushAgain = false;
let initializing = false;

export async function putAndQueue<T extends { id: string }>(store: BridgeStore, record: T): Promise<void> {
  const table = db.table(store);
  await db.transaction('rw', table, db.bridgeOutbox, async () => {
    await table.put(record);
    await db.bridgeOutbox.add({ store, operation: 'upsert', recordId: record.id, payload: record, queuedAt: Date.now() });
  });
  scheduleBridgeFlush();
}

export async function deleteAndQueue(store: BridgeStore, id: string): Promise<void> {
  const table = db.table(store);
  await db.transaction('rw', table, db.bridgeOutbox, async () => {
    await table.delete(id);
    await db.bridgeOutbox.add({ store, operation: 'delete', recordId: id, queuedAt: Date.now() });
  });
  scheduleBridgeFlush();
}

export async function deleteManyAndQueue(store: BridgeStore, ids: string[]): Promise<void> {
  if (!ids.length) return;
  const table = db.table(store);
  await db.transaction('rw', table, db.bridgeOutbox, async () => {
    await table.bulkDelete(ids);
    const now = Date.now();
    await db.bridgeOutbox.bulkAdd(ids.map((recordId) => ({ store, operation: 'delete' as const, recordId, queuedAt: now })));
  });
  scheduleBridgeFlush();
}

export async function enqueueFullSnapshot(): Promise<{ queued: number; synced: boolean }> {
  let queued = 0;
  for (const store of MIRRORED_STORES) {
    const table = db.table(store);
    let offset = 0;
    while (true) {
      const records = await table.orderBy('id').offset(offset).limit(50).toArray() as Array<{ id: string } & object>;
      if (!records.length) break;
      const changes: BridgeChange[] = records.map((payload) => ({ store, operation: 'upsert', recordId: payload.id, payload, queuedAt: Date.now() }));
      await db.bridgeOutbox.bulkAdd(changes);
      queued += changes.length;
      offset += records.length;
    }
  }
  const synced = await flushBridgeOutbox();
  return { queued, synced };
}

/** Bootstrap the mirror once, then keep it current from the durable outbox. */
export async function initializeBridge(): Promise<void> {
  if (initializing) return;
  initializing = true;
  try {
    try {
      const status = await browser.runtime.sendNativeMessage(NATIVE_HOST_ID, { operation: 'get_status' }) as {
        ok?: boolean;
        record_count?: number;
      };
      if (status?.ok) {
        const [events, pages, visits, downloads, bookmarks] = await Promise.all([
          db.events.count(), db.pages.count(), db.visits.count(), db.downloads.count(), db.bookmarks.count()
        ]);
        const localCount = events + pages + visits + downloads + bookmarks;
        if (status.record_count === 0 && localCount > 0) {
          await enqueueFullSnapshot();
          return;
        }
      }
    } catch {
      // Native host setup is optional until the user installs and registers it.
    }

    await flushBridgeOutbox();
  } finally {
    initializing = false;
  }
}

export async function flushBridgeOutbox(): Promise<boolean> {
  if (flushing) {
    flushAgain = true;
    return false;
  }
  flushing = true;
  let success = true;
  try {
    do {
      flushAgain = false;
      while (true) {
        const batch = await db.bridgeOutbox.orderBy('id').limit(8).toArray();
        if (!batch.length) break;
        try {
          const response = await browser.runtime.sendNativeMessage(NATIVE_HOST_ID, {
            operation: 'apply_changes',
            changes: batch.map(({ id: _id, ...change }) => change)
          }) as { ok?: boolean; acknowledged?: number };
          if (!response?.ok || response.acknowledged !== batch.length) {
            success = false;
            break;
          }
          await db.bridgeOutbox.bulkDelete(batch.map((change) => change.id!));
        } catch {
          success = false;
          break;
        }
      }
    } while (flushAgain && success);
  } finally {
    flushing = false;
  }
  return success;
}

export function scheduleBridgeFlush(): void {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = undefined;
    void flushBridgeOutbox();
  }, 300);
}
