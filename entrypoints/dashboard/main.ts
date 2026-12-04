import { browser } from 'wxt/browser';
import { db } from '../../src/db/database';
import { deleteManyAndQueue } from '../../src/background/bridge';
import { DEFAULT_SETTINGS, SETTINGS_STORAGE_KEY, THEME_STORAGE_KEY, getDomain } from '../../src/shared/defaults';
import type { CaptureSettings } from '../../src/shared/types';
import './style.css';

const app = document.querySelector<HTMLElement>('#app')!;
let settings: CaptureSettings;
let theme: 'dark' | 'light' = 'dark';

async function render(): Promise<void> {
  const stored = await browser.storage.local.get([SETTINGS_STORAGE_KEY, THEME_STORAGE_KEY]);
  settings = { ...DEFAULT_SETTINGS, ...(stored[SETTINGS_STORAGE_KEY] as Partial<CaptureSettings> | undefined) };
  theme = stored[THEME_STORAGE_KEY] === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  const [events, pages, visits, downloads, bookmarks, recent] = await Promise.all([
    db.events.count(), db.pages.count(), db.visits.count(), db.downloads.count(), db.bookmarks.count(),
    db.events.orderBy('occurredAt').reverse().limit(12).toArray()
  ]);

  app.innerHTML = `
    <main class="dashboard">
      <header class="topbar"><a class="brand" href="#"><img src="/browser-memory.svg" alt=""><span>Browser Memory<small>LOCAL ACTIVITY ARCHIVE</small></span></a><div class="actions"><span class="status ${settings.enabled ? 'on' : 'off'}"><i></i>${settings.enabled ? 'Recording' : 'Paused'}</span><button id="toggle" class="button secondary">${settings.enabled ? 'Pause' : 'Resume'}</button><button id="theme" class="icon-button" aria-label="Switch to ${theme === 'dark' ? 'light' : 'dark'} mode">${theme === 'dark' ? '☼' : '◐'}</button></div></header>
      <section class="intro"><div class="intro-copy"><span class="eyebrow">YOUR BROWSING, CAPTURED</span><h1>Raw activity.<br><em>Ready for Hermes.</em></h1><p>Browser Memory keeps a local record of your browsing activity. Hermes can retrieve the synced archive on demand through the local MCP bridge.</p><div class="intro-actions"><button id="import" class="button primary">Import existing activity</button><button id="bridge-sync" class="button secondary">Sync archive to Hermes</button><button id="export" class="button secondary">Export JSON</button></div><div id="import-status" class="action-status" role="status">After bridge setup, existing archive data syncs automatically. Import browser history only for activity from before Browser Memory was installed.</div></div><div class="orbit" aria-hidden="true"><div class="orbit-ring ring-one"></div><div class="orbit-ring ring-two"></div><img src="/browser-memory.svg" alt=""></div></section>
      <section class="stats" aria-label="Stored record counts">
        ${stat('Events', events, '01')}${stat('Visits', visits, '02')}${stat('Pages', pages, '03')}${stat('Downloads', downloads, '04')}${stat('Bookmarks', bookmarks, '05')}
      </section>
      <section class="activity panel"><div class="section-title"><div><span class="eyebrow">CAPTURE FEED</span><h2>Recent activity</h2></div><span class="local-badge"><i></i>Stored on this device</span></div>
        <div class="event-list">${recent.map(eventRow).join('') || '<div class="empty">Your captured activity will appear here.</div>'}</div>
      </section>
      <details class="controls panel"><summary><span><span class="eyebrow">OPTIONAL</span><strong>Collection & archive controls</strong></span><span class="summary-hint">Privacy settings, exclusions, and deletion</span></summary>
        <div class="control-grid"><div><h3>Collection</h3><label class="field"><span>Excluded domains<small>One domain per line. Subdomains are excluded too.</small></span><textarea id="excluded" rows="4" placeholder="bank.example.com\nmail.example.com">${settings.excludedDomains.join('\n')}</textarea></label><div class="checks"><label><input id="content" type="checkbox" ${settings.collectPageContent ? 'checked' : ''}> Page content</label><label><input id="clicks" type="checkbox" ${settings.collectClicks ? 'checked' : ''}> Clicks</label><label><input id="scroll" type="checkbox" ${settings.collectScroll ? 'checked' : ''}> Scroll depth</label><label><input id="searches" type="checkbox" ${settings.collectSearches ? 'checked' : ''}> Searches</label><label><input id="media" type="checkbox" ${settings.collectMedia ? 'checked' : ''}> YouTube media</label></div><button id="save-settings" class="button secondary">Save collection settings</button><span id="saved-label" role="status"></span></div>
          <div><h3>Delete records</h3><p class="muted">Deletion is permanent. Export a backup first if you need one.</p><label class="compact-field">Delete before date<input id="delete-before" type="date"></label><button id="delete-before-button" class="button danger">Delete older records</button><label class="compact-field">Delete domain<input id="delete-domain" type="text" placeholder="example.com"></label><button id="delete-domain-button" class="button danger">Delete domain records</button><button id="delete-all-button" class="button danger-outline">Delete the entire archive</button></div></div>
      </details>
      <footer><span>Bridge instructions: docs/hermes-bridge.md</span><span>Local IndexedDB · No network upload</span></footer>
    </main>`;
  bindEvents();
}

function stat(label: string, count: number, index: string): string { return `<article class="stat"><span class="stat-index">${index}</span><strong>${count.toLocaleString()}</strong><small>${label}</small></article>`; }
function eventRow(event: { type: string; title?: string; domain?: string; url?: string; occurredAt: number }): string {
  return `<article class="event"><time>${new Date(event.occurredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time><span class="event-dot"></span><div><strong>${html(event.title || event.type.replaceAll('-', ' '))}</strong><small>${html(event.domain || event.url || '')}</small></div><span class="event-type">${html(event.type.replaceAll('-', ' '))}</span></article>`;
}
function bindEvents(): void {
  document.querySelector<HTMLButtonElement>('#toggle')?.addEventListener('click', async () => { settings.enabled = !settings.enabled; await saveSettings(); await render(); });
  document.querySelector<HTMLButtonElement>('#theme')?.addEventListener('click', async () => { theme = theme === 'dark' ? 'light' : 'dark'; await browser.storage.local.set({ [THEME_STORAGE_KEY]: theme }); await render(); });
  document.querySelector<HTMLButtonElement>('#save-settings')?.addEventListener('click', async () => {
    settings.excludedDomains = (document.querySelector<HTMLTextAreaElement>('#excluded')?.value || '').split('\n').map(value => value.trim()).filter(Boolean);
    settings.collectPageContent = checked('content'); settings.collectClicks = checked('clicks'); settings.collectScroll = checked('scroll'); settings.collectSearches = checked('searches'); settings.collectMedia = checked('media');
    await saveSettings(); const label = document.querySelector<HTMLElement>('#saved-label'); if (label) label.textContent = 'Saved locally.';
  });
  document.querySelector<HTMLButtonElement>('#import')?.addEventListener('click', () => void importExisting());
  document.querySelector<HTMLButtonElement>('#bridge-sync')?.addEventListener('click', () => void syncBridgeArchive());
  document.querySelector<HTMLButtonElement>('#export')?.addEventListener('click', () => void exportArchive());
  document.querySelector<HTMLButtonElement>('#delete-before-button')?.addEventListener('click', () => void deleteBefore());
  document.querySelector<HTMLButtonElement>('#delete-domain-button')?.addEventListener('click', () => void deleteDomain());
  document.querySelector<HTMLButtonElement>('#delete-all-button')?.addEventListener('click', () => void deleteAll());
}
function checked(id: string): boolean { return Boolean(document.querySelector<HTMLInputElement>(`#${id}`)?.checked); }
async function saveSettings(): Promise<void> { await browser.storage.local.set({ [SETTINGS_STORAGE_KEY]: settings }); }
async function importExisting(): Promise<void> {
  const status = document.querySelector<HTMLElement>('#import-status');
  if (!window.confirm('Import up to 30 days of existing browsing history, downloads, and bookmarks? Current excluded domains will be skipped.')) return;
  const button = document.querySelector<HTMLButtonElement>('#import'); if (button) { button.disabled = true; button.textContent = 'Importing…'; }
  if (status) status.textContent = 'Reading browser history and metadata…';
  try {
    const result = await browser.runtime.sendMessage({ type: 'IMPORT_EXISTING' }) as { history: number; downloads: number; bookmarks: number };
    if (status) status.textContent = `Imported ${result.history.toLocaleString()} history entries, ${result.downloads.toLocaleString()} downloads, and ${result.bookmarks.toLocaleString()} bookmarks.`;
    await render();
    const renewed = document.querySelector<HTMLElement>('#import-status'); if (renewed && status) renewed.textContent = status.textContent ?? '';
  } catch {
    if (status) status.textContent = 'Import failed. Check that the extension has History, Downloads, and Bookmarks permissions.';
    if (button) { button.disabled = false; button.textContent = 'Import existing activity'; }
  }
}
async function exportArchive(): Promise<void> {
  const sinceValue = window.prompt('Optional: enter a start date (YYYY-MM-DD) for a partial export, or leave blank for the full archive.');
  if (sinceValue === null) return;
  const since = sinceValue.trim() ? new Date(`${sinceValue.trim()}T00:00:00`).getTime() : undefined;
  if (sinceValue.trim() && !Number.isFinite(since)) { window.alert('Use a date in YYYY-MM-DD format.'); return; }
  const archive = await browser.runtime.sendMessage({ type: 'GET_ARCHIVE', since }) as Record<string, unknown>;
  const url = URL.createObjectURL(new Blob([JSON.stringify(archive, null, 2)], { type: 'application/json' }));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = `browser-memory-archive-${new Date().toISOString().slice(0, 10)}.json`; anchor.click(); URL.revokeObjectURL(url);
}
async function syncBridgeArchive(): Promise<void> {
  const status = document.querySelector<HTMLElement>('#import-status');
  if (!window.confirm('Queue the current local archive for the Hermes bridge? This includes captured page text and browsing history.')) return;
  if (status) status.textContent = 'Queueing archive records for the local bridge…';
  const result = await browser.runtime.sendMessage({ type: 'BRIDGE_SYNC_ALL' }) as { queued: number; synced: boolean };
  if (status) status.textContent = result.synced
    ? `Synced ${result.queued.toLocaleString()} records to the local Hermes bridge. New activity will sync automatically.`
    : `Queued ${result.queued.toLocaleString()} records. The bridge is not reachable yet; finish its setup in docs/hermes-bridge.md, then sync again.`;
}
async function deleteBefore(): Promise<void> {
  const value = document.querySelector<HTMLInputElement>('#delete-before')?.value; if (!value) { window.alert('Choose a date first.'); return; }
  const cutoff = new Date(`${value}T00:00:00`).getTime();
  if (!window.confirm(`Permanently delete archive records older than ${new Date(cutoff).toLocaleDateString()}?`)) return;
  const [eventIds, pageIds, visitIds, downloadIds, bookmarkIds] = await Promise.all([
    db.events.where('occurredAt').below(cutoff).primaryKeys(), db.pages.where('lastSeenAt').below(cutoff).primaryKeys(),
    db.visits.where('startedAt').below(cutoff).primaryKeys(), db.downloads.where('startedAt').below(cutoff).primaryKeys(),
    db.bookmarks.filter(item => item.dateAdded !== undefined && item.dateAdded < cutoff).primaryKeys()
  ]);
  await Promise.all([deleteManyAndQueue('events', eventIds as string[]), deleteManyAndQueue('pages', pageIds as string[]), deleteManyAndQueue('visits', visitIds as string[]), deleteManyAndQueue('downloads', downloadIds as string[]), deleteManyAndQueue('bookmarks', bookmarkIds as string[]), db.highlights.where('createdAt').below(cutoff).delete()]);
  await render();
}
async function deleteDomain(): Promise<void> {
  const domain = (document.querySelector<HTMLInputElement>('#delete-domain')?.value || '').trim().toLowerCase().replace(/^www\./, '');
  if (!domain) { window.alert('Enter a domain first.'); return; }
  if (!window.confirm(`Permanently delete all saved records for ${domain} and its subdomains?`)) return;
  const matches = (url?: string) => { const found = getDomain(url); return Boolean(found && (found === domain || found.endsWith(`.${domain}`))); };
  const [eventIds, pageIds, visitIds, downloadIds, bookmarkIds] = await Promise.all([
    db.events.filter(item => matches(item.url)).primaryKeys(), db.pages.filter(item => matches(item.url)).primaryKeys(),
    db.visits.filter(item => matches(item.url)).primaryKeys(), db.downloads.filter(item => matches(item.url)).primaryKeys(),
    db.bookmarks.filter(item => matches(item.url)).primaryKeys()
  ]);
  await Promise.all([deleteManyAndQueue('events', eventIds as string[]), deleteManyAndQueue('pages', pageIds as string[]), deleteManyAndQueue('visits', visitIds as string[]), deleteManyAndQueue('downloads', downloadIds as string[]), deleteManyAndQueue('bookmarks', bookmarkIds as string[]), db.highlights.filter(item => matches(item.url)).delete()]);
  await render();
}
async function deleteAll(): Promise<void> {
  if (!window.confirm('Permanently delete all Browser Memory data?')) return;
  const [eventIds, pageIds, visitIds, downloadIds, bookmarkIds] = await Promise.all([db.events.toCollection().primaryKeys(), db.pages.toCollection().primaryKeys(), db.visits.toCollection().primaryKeys(), db.downloads.toCollection().primaryKeys(), db.bookmarks.toCollection().primaryKeys()]);
  await Promise.all([deleteManyAndQueue('events', eventIds as string[]), deleteManyAndQueue('pages', pageIds as string[]), deleteManyAndQueue('visits', visitIds as string[]), deleteManyAndQueue('downloads', downloadIds as string[]), deleteManyAndQueue('bookmarks', bookmarkIds as string[]), db.highlights.clear()]);
  await render();
}
function html(value: string): string { return value.replace(/[&<>"']/g, char => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[char] ?? char)); }
await render();
