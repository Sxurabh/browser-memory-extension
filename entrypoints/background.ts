import { browser } from 'wxt/browser';
import { db } from '../src/db/database';
import { checkpointActiveVisit, handleContentMessage, recordEvent, shouldCapture, trackActiveTab } from '../src/background/recorder';
import { getDomain, isExcluded, isSupportedPage, SESSION_STORAGE_KEY, SETTINGS_STORAGE_KEY, DEFAULT_SETTINGS } from '../src/shared/defaults';
import type { ActivityEvent, ContentMessage, CaptureSettings } from '../src/shared/types';

export default defineBackground(() => {
  void browser.alarms.create('browser-memory-checkpoint', { periodInMinutes: 1 });
  browser.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'browser-memory-checkpoint') {
      void checkpointActiveVisit();
      void exportYesterdayIfNeeded();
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
      await db.downloads.put({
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
      if (allowed) return db.bookmarks.put({ id, bookmarkId: id, title: node.title, url: node.url, dateAdded: node.dateAdded });
    });
    void recordEvent('bookmark-created', { url: node.url, title: node.title, details: { bookmarkId: id } });
  });

  browser.bookmarks.onRemoved.addListener((id, removeInfo) => {
    void db.bookmarks.get(id).then((bookmark) => {
      if (bookmark) return db.bookmarks.put({ ...bookmark, removedAt: Date.now() });
    });
    void recordEvent('bookmark-removed', { url: removeInfo.node.url, title: removeInfo.node.title, details: { bookmarkId: id } });
  });

  browser.bookmarks.onChanged.addListener((id, changeInfo) => {
    void (async () => {
      if (!changeInfo.url || await shouldCapture(changeInfo.url)) {
        const bookmark = await db.bookmarks.get(id);
        if (bookmark) await db.bookmarks.put({ ...bookmark, title: changeInfo.title, url: changeInfo.url });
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
    let historyCount = 0;
    let downloadCount = 0;
    let bookmarkCount = 0;

    const historyItems = await browser.history.search({ text: '', startTime: 0, maxResults: 0 });
    const storedSettings = await browser.storage.local.get([SETTINGS_STORAGE_KEY, SESSION_STORAGE_KEY]);
    const settings = { ...DEFAULT_SETTINGS, ...(storedSettings[SETTINGS_STORAGE_KEY] as Partial<CaptureSettings> | undefined) };
    const sessionId = (storedSettings[SESSION_STORAGE_KEY] as string | undefined) ?? crypto.randomUUID();
    if (!storedSettings[SESSION_STORAGE_KEY]) await browser.storage.local.set({ [SESSION_STORAGE_KEY]: sessionId });
    const toInsert: ActivityEvent[] = [];
    for (const item of historyItems) {
      if (!settings.enabled || !item.url || !isSupportedPage(item.url) || isExcluded(item.url, settings.excludedDomains)) continue;
      const occurredAt = item.lastVisitTime ?? Date.now();
      const id = `history-backfill-${await stableHash(`${item.url}|${occurredAt}`)}`;
      toInsert.push({ id, type: 'history-backfill', occurredAt, url: item.url, domain: getDomain(item.url), title: item.title, sessionId,
        details: { lastVisitTime: item.lastVisitTime, visitCount: item.visitCount, typedCount: item.typedCount } });
    }
    const existingHistory = await db.events.bulkGet(toInsert.map((item) => item.id));
    const newHistory = toInsert.filter((_, index) => !existingHistory[index]);
    await db.events.bulkPut(newHistory);
    historyCount = newHistory.length;

    const downloads = await browser.downloads.search({});
    for (const item of downloads) {
      if (item.url && !(await shouldCapture(item.url))) continue;
      const isNew = !(await db.downloads.get(String(item.id)));
      const safeFilename = item.filename.split(/[\\/]/).pop() || item.filename;
      await db.downloads.put({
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
          await db.bookmarks.put({ id: node.id, bookmarkId: node.id, title: node.title, url: node.url, dateAdded: node.dateAdded });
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
    if (typeof message === 'object' && message !== null && 'type' in message && message.type === 'EXPORT_YESTERDAY') {
      if (!sender.url?.startsWith(browser.runtime.getURL('/'))) return Promise.resolve({ error: 'Extension pages only.' });
      return exportYesterdayIfNeeded(true);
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
    void exportYesterdayIfNeeded();
    const activeTabs = await browser.tabs.query({ active: true, lastFocusedWindow: true });
    const tab = activeTabs[0];
    if (tab?.id !== undefined) await trackActiveTab(tab.id, tab.windowId, tab.url, true, false);
  });

  void exportYesterdayIfNeeded();

  console.info('[Browser Memory] Local recorder started');
});

async function exportYesterdayIfNeeded(force = false): Promise<{ exported: boolean; date?: string }> {
  const now = new Date();
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const date = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
  const marker = 'browserMemory.lastDailyExport';
  const saved = await browser.storage.local.get(marker);
  if (!force && saved[marker] === date) return { exported: false, date };
  const start = yesterday.getTime();
  const end = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate() + 1).getTime();
  const [events, pages, visits, downloads, bookmarks] = await Promise.all([
    db.events.where('occurredAt').between(start, end, true, false).toArray(),
    db.pages.where('lastSeenAt').between(start, end, true, false).toArray(),
    db.visits.where('startedAt').between(start, end, true, false).toArray(),
    db.downloads.where('startedAt').between(start, end, true, false).toArray(),
    db.bookmarks.filter((item) => (item.dateAdded !== undefined && item.dateAdded >= start && item.dateAdded < end) || (item.removedAt !== undefined && item.removedAt >= start && item.removedAt < end)).toArray()
  ]);
  const lines = [{ schema: 'browser-memory-daily', schemaVersion: 1, date, exportedAt: new Date().toISOString() },
    ...events.map((record) => ({ store: 'events', ...record })),
    ...visits.map((record) => ({ store: 'visits', ...record })),
    ...pages.map((record) => ({ store: 'pages', ...record })),
    ...downloads.map((record) => ({ store: 'downloads', ...record })),
    ...bookmarks.map((record) => ({ store: 'bookmarks', ...record }))];
  const data = lines.map((line) => JSON.stringify(line)).join('\n') + '\n';
  const url = `data:text/plain;charset=utf-8,${encodeURIComponent(data)}`;
  await browser.downloads.download({ url, filename: `Browsing History/${date}.ndjson`, conflictAction: 'overwrite', saveAs: false });
  await browser.storage.local.set({ [marker]: date });
  return { exported: true, date };
}

async function stableHash(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}
