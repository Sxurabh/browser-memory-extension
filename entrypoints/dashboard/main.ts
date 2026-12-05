import { browser } from 'wxt/browser';
import { db } from '../../src/db/database';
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
      <section class="intro"><div class="intro-copy"><span class="eyebrow">YOUR BROWSING, CAPTURED</span><h1>Raw activity.<br><em>Ready for any AI.</em></h1><p>Daily activity exports are saved as compact NDJSON files in the Browsing History folder inside your browser’s Downloads folder.</p><div class="intro-actions"><button id="import" class="button primary">Import existing activity</button><button id="export" class="button secondary">Export yesterday</button></div><div id="import-status" class="action-status" role="status">Daily exports are created automatically. Import browser history to backfill your existing archive.</div></div><div class="orbit" aria-hidden="true"><div class="orbit-ring ring-one"></div><div class="orbit-ring ring-two"></div><img src="/browser-memory.svg" alt=""></div></section>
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
      <footer><span>Daily NDJSON exports · Downloads/Browsing History</span><span>Local IndexedDB · No network upload</span></footer>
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
  document.querySelector<HTMLButtonElement>('#export')?.addEventListener('click', () => void exportYesterday());
  document.querySelector<HTMLButtonElement>('#delete-before-button')?.addEventListener('click', () => void deleteBefore());
  document.querySelector<HTMLButtonElement>('#delete-domain-button')?.addEventListener('click', () => void deleteDomain());
  document.querySelector<HTMLButtonElement>('#delete-all-button')?.addEventListener('click', () => void deleteAll());
}
function checked(id: string): boolean { return Boolean(document.querySelector<HTMLInputElement>(`#${id}`)?.checked); }
async function saveSettings(): Promise<void> { await browser.storage.local.set({ [SETTINGS_STORAGE_KEY]: settings }); }
async function importExisting(): Promise<void> {
  const status = document.querySelector<HTMLElement>('#import-status');
  if (!window.confirm('Import all available browser history, downloads, and bookmarks? This may take a while. Current excluded domains will be skipped.')) return;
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
async function exportYesterday(): Promise<void> {
  const status = document.querySelector<HTMLElement>('#import-status');
  if (status) status.textContent = 'Creating yesterday’s NDJSON export…';
  try {
    const result = await browser.runtime.sendMessage({ type: 'EXPORT_YESTERDAY' }) as { exported: boolean; date?: string; error?: string };
    if (status) status.textContent = result.error || (result.exported ? `Exported ${result.date} to Downloads/Browsing History.` : `The ${result.date} export already exists.`);
  } catch { if (status) status.textContent = 'Export failed. Check that Downloads permission is enabled.'; }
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
  await Promise.all([db.events.bulkDelete(eventIds), db.pages.bulkDelete(pageIds), db.visits.bulkDelete(visitIds), db.downloads.bulkDelete(downloadIds), db.bookmarks.bulkDelete(bookmarkIds), db.highlights.where('createdAt').below(cutoff).delete()]);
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
  await Promise.all([db.events.bulkDelete(eventIds), db.pages.bulkDelete(pageIds), db.visits.bulkDelete(visitIds), db.downloads.bulkDelete(downloadIds), db.bookmarks.bulkDelete(bookmarkIds), db.highlights.filter(item => matches(item.url)).delete()]);
  await render();
}
async function deleteAll(): Promise<void> {
  if (!window.confirm('Permanently delete all Browser Memory data?')) return;
  const [eventIds, pageIds, visitIds, downloadIds, bookmarkIds] = await Promise.all([db.events.toCollection().primaryKeys(), db.pages.toCollection().primaryKeys(), db.visits.toCollection().primaryKeys(), db.downloads.toCollection().primaryKeys(), db.bookmarks.toCollection().primaryKeys()]);
  await Promise.all([db.events.bulkDelete(eventIds), db.pages.bulkDelete(pageIds), db.visits.bulkDelete(visitIds), db.downloads.bulkDelete(downloadIds), db.bookmarks.bulkDelete(bookmarkIds), db.highlights.clear()]);
  await render();
}
function html(value: string): string { return value.replace(/[&<>"']/g, char => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[char] ?? char)); }
await render();
