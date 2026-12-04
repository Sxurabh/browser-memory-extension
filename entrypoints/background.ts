import { browser } from 'wxt/browser';
import { db } from '../src/db/database';
import { enqueueFullSnapshot, flushBridgeOutbox, initializeBridge, putAndQueue } from '../src/background/bridge';
import { checkpointActiveVisit, handleContentMessage, recordEvent, shouldCapture, trackActiveTab } from '../src/background/recorder';
import { getDomain, isSupportedPage } from '../src/shared/defaults';
import type { ContentMessage } from '../src/shared/types';

export default defineBackground(() => {
  void browser.alarms.create('browser-memory-checkpoint', { periodInMinutes: 1 });
  browser.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'browser-memory-checkpoint') {
      void checkpointActiveVisit();
      void flushBridgeOutbox();
    }
  });

  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local' || !changes['browserMemory.settings']) return;
    void browser.storage.local.get('browserMemory.activeTab').then(async (saved) => {
      const active = saved['browserMemory.activeTab'] as { tabId?: number; windowId?: number; url?: string; focused?: boolean; idle?: boolean } | undefined;
      if (active) await trackActiveTab(active.tabId, active.windowId, active.url, active.focused ?? true, active.idle ?? false);
    });
  });

  browser.runtime.onInstalled.addListener(async (details) => {
    await browser.contextMenus.removeAll();
    if (details.reason === 'install') {
      await browser.storage.local.set({ 'browserMemory.settings': {
        enabled: true,
        excludedDomains: [],
        collectPageContent: true,
        collectClicks: true,
        collectScroll: true,
        collectSearches: true,
        collectMedia: true,
        maxPageCharacters: 50_000
      } });
    }

  });

  browser.webNavigation.onCommitted.addListener((details) => {
    if (details.frameId !== 0 || !isSupportedPage(details.url)) return;
    void recordEvent('navigation', { url: details.url, tabId: details.tabId, details: { transitionType: details.transitionType, transitionQualifiers: details.transitionQualifiers } });
  });

  browser.webNavigation.onHistoryStateUpdated.addListener((details) => {
    if (details.frameId !== 0 || !isSupportedPage(details.url)) return;
    void recordEvent('navigation', { url: details.url, tabId: details.tabId, details: { sameDocument: true, navigationType: 'history-state' } });
  });

  browser.tabs.onCreated.addListener((tab) => {
    void recordEvent('tab-created', { url: tab.url, title: tab.title, tabId: tab.id, windowId: tab.windowId });
  });

  browser.tabs.onActivated.addListener(async ({ tabId, windowId }) => {
    try {
      const tab = await browser.tabs.get(tabId);
      await trackActiveTab(tabId, windowId, tab.url, true, false);
    } catch {
      await trackActiveTab(tabId, windowId);
    }
  });

  browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.url && isSupportedPage(changeInfo.url)) {
      void recordEvent('tab-updated', { url: changeInfo.url, title: tab.title, tabId, windowId: tab.windowId });
    }
  });

  browser.tabs.onRemoved.addListener((tabId, removeInfo) => {
    void recordEvent('tab-closed', { tabId, windowId: removeInfo.windowId });
    void browser.storage.local.get('browserMemory.activeTab').then(async (saved) => {
      const active = saved['browserMemory.activeTab'] as { tabId?: number; windowId?: number } | undefined;
      if (active?.tabId === tabId) await trackActiveTab(undefined, removeInfo.windowId, undefined, false, false);
    });
  });

  browser.downloads.onCreated.addListener((item) => {
    const url = item.url;
    void (async () => {
      if (url && !(await shouldCapture(url))) return;
      await putAndQueue('downloads', {
        id: String(item.id),
        downloadId: item.id,
        url,
        filename: item.filename.split(/[\\/]/).pop() || item.filename,
        mime: item.mime,
        startedAt: item.startTime ? Date.parse(item.startTime) : Date.now(),
        state: item.state
      });
      const safeFilename = item.filename.split(/[\\/]/).pop() || item.filename;
      await recordEvent('download', { url, title: safeFilename, details: { downloadId: item.id, filename: safeFilename, mime: item.mime, fileSize: item.fileSize } });
    })();
  });

  browser.bookmarks.onCreated.addListener((id, node) => {
    if (node.url) void shouldCapture(node.url).then((allowed) => {
      if (allowed) return putAndQueue('bookmarks', { id, bookmarkId: id, title: node.title, url: node.url, dateAdded: node.dateAdded });
    });
    void recordEvent('bookmark-created', { url: node.url, title: node.title, details: { bookmarkId: id } });
  });

  browser.bookmarks.onRemoved.addListener((id, removeInfo) => {
    void db.bookmarks.get(id).then((bookmark) => {
      if (bookmark) return putAndQueue('bookmarks', { ...bookmark, removedAt: Date.now() });
    });
    void recordEvent('bookmark-removed', { url: removeInfo.node.url, title: removeInfo.node.title, details: { bookmarkId: id } });
  });

  browser.bookmarks.onChanged.addListener((id, changeInfo) => {
    void (async () => {
      if (!changeInfo.url || await shouldCapture(changeInfo.url)) {
        const bookmark = await db.bookmarks.get(id);
        if (bookmark) await putAndQueue('bookmarks', { ...bookmark, title: changeInfo.title, url: changeInfo.url });
      }
    })();
    void recordEvent('bookmark-changed', { url: changeInfo.url, title: changeInfo.title, details: { bookmarkId: id } });
  });

  browser.idle.setDetectionInterval(60);
  browser.idle.onStateChanged.addListener((state) => {
    void recordEvent('idle-state', { details: { state } });
    void browser.storage.local.get('browserMemory.activeTab').then((saved) => {
      const active = saved['browserMemory.activeTab'] as { tabId?: number; windowId?: number; url?: string; focused?: boolean } | undefined;
      if (active) void trackActiveTab(active.tabId, active.windowId, active.url, active.focused ?? true, state !== 'active');
    });
  });

  browser.windows.onFocusChanged.addListener((windowId) => {
    void browser.storage.local.get('browserMemory.activeTab').then(async (saved) => {
      const previous = saved['browserMemory.activeTab'] as { tabId?: number; windowId?: number; url?: string; idle?: boolean } | undefined;
      if (windowId === -1) {
        if (previous) await trackActiveTab(previous.tabId, previous.windowId, previous.url, false, previous.idle ?? false);
        return;
      }
      const tabs = await browser.tabs.query({ active: true, windowId });
      const tab = tabs[0];
      await trackActiveTab(tab?.id, windowId, tab?.url, true, previous?.idle ?? false);
    });
  });

  async function importExistingData(): Promise<{ history: number; downloads: number; bookmarks: number }> {
    const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
    let historyCount = 0;
    let downloadCount = 0;
    let bookmarkCount = 0;

    const historyItems = await browser.history.search({ text: '', startTime: cutoff, maxResults: 5000 });
    for (const item of historyItems) {
      if (!item.url || !isSupportedPage(item.url) || !(await shouldCapture(item.url))) continue;
      const occurredAt = item.lastVisitTime ?? Date.now();
      const id = `history-backfill-${await stableHash(`${item.url}|${occurredAt}`)}`;
      const isNew = !(await db.events.get(id));
      await recordEvent('history-backfill', {
        id,
        url: item.url,
        title: item.title,
        occurredAt,
        details: { lastVisitTime: item.lastVisitTime, visitCount: item.visitCount, typedCount: item.typedCount }
      });
      if (isNew) historyCount += 1;
    }

    const downloads = await browser.downloads.search({ startedAfter: new Date(cutoff).toISOString(), limit: 5000 });
    for (const item of downloads) {
      if (item.url && !(await shouldCapture(item.url))) continue;
      const isNew = !(await db.downloads.get(String(item.id)));
      const safeFilename = item.filename.split(/[\\/]/).pop() || item.filename;
      await putAndQueue('downloads', {
        id: String(item.id), downloadId: item.id, url: item.url, filename: safeFilename,
        mime: item.mime, startedAt: item.startTime ? Date.parse(item.startTime) : Date.now(), state: item.state
      });
      if (isNew) downloadCount += 1;
    }

    const tree = await browser.bookmarks.getTree();
    const visitNodes = async (nodes: chrome.bookmarks.BookmarkTreeNode[]): Promise<void> => {
      for (const node of nodes) {
        if (node.url && (await shouldCapture(node.url))) {
          const isNew = !(await db.bookmarks.get(node.id));
          await putAndQueue('bookmarks', { id: node.id, bookmarkId: node.id, title: node.title, url: node.url, dateAdded: node.dateAdded });
          if (isNew) bookmarkCount += 1;
        }
        if (node.children?.length) await visitNodes(node.children);
      }
    };
    await visitNodes(tree);
    return { history: historyCount, downloads: downloadCount, bookmarks: bookmarkCount };
  }

  browser.runtime.onMessage.addListener((message: unknown, sender) => {
    if (typeof message === 'object' && message !== null && 'type' in message && message.type === 'GET_STATS') {
      return Promise.all([db.events.count(), db.pages.count(), db.downloads.count(), db.bookmarks.count(), db.visits.count()]).then(([events, pages, downloads, bookmarks, visits]) => ({ events, pages, downloads, bookmarks, visits }));
    }
    if (typeof message === 'object' && message !== null && 'type' in message && message.type === 'GET_ARCHIVE') {
      if (!sender.url?.startsWith(browser.runtime.getURL('/'))) return Promise.resolve({ error: 'Extension pages only.' });
      const since = 'since' in message && typeof message.since === 'number' && Number.isFinite(message.since) ? message.since : undefined;
      return Promise.all([db.events.toArray(), db.pages.toArray(), db.visits.toArray(), db.downloads.toArray(), db.bookmarks.toArray()]).then(([events, pages, visits, downloads, bookmarks]) => ({
        schema: 'browser-memory-archive', schemaVersion: 1, exportedAt: new Date().toISOString(), since: since !== undefined ? new Date(since).toISOString() : null,
        events: events.filter((item) => !since || item.occurredAt >= since),
        pages: pages.filter((item) => !since || item.lastSeenAt >= since),
        visits: visits.filter((item) => !since || item.startedAt >= since),
        downloads: downloads.filter((item) => !since || item.startedAt >= since),
        bookmarks: bookmarks.filter((item) => !since || (item.dateAdded ?? 0) >= since)
      }));
    }
    if (typeof message === 'object' && message !== null && 'type' in message && message.type === 'BRIDGE_SYNC_ALL') {
      if (!sender.url?.startsWith(browser.runtime.getURL('/'))) return Promise.resolve({ error: 'Extension pages only.' });
      return enqueueFullSnapshot();
    }
    if (typeof message === 'object' && message !== null && 'type' in message && message.type === 'IMPORT_EXISTING') {
      if (!sender.url?.startsWith(browser.runtime.getURL('/'))) return Promise.resolve({ error: 'Extension pages only.' });
      return importExistingData();
    }
    const tabId = sender.tab?.id;
    return handleContentMessage(message as ContentMessage, tabId)
      .then(() => ({ ok: true }))
      .catch((error) => { console.error('[Browser Memory] Message failed', error); return { ok: false }; });
  });

  browser.runtime.onStartup.addListener(async () => {
    void initializeBridge();
    const activeTabs = await browser.tabs.query({ active: true, lastFocusedWindow: true });
    const tab = activeTabs[0];
    if (tab?.id !== undefined) await trackActiveTab(tab.id, tab.windowId, tab.url, true, false);
  });

  // Extension reloads check the mirror and bootstrap only when it is empty.
  void initializeBridge();

  console.info('[Browser Memory] Local recorder started');
});

async function stableHash(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}
