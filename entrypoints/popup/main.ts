import { browser } from 'wxt/browser';
import { THEME_STORAGE_KEY } from '../../src/shared/defaults';
import './style.css';

const app = document.querySelector<HTMLElement>('#app')!;
const saved = await browser.storage.local.get(['browserMemory.settings', THEME_STORAGE_KEY]);
const settings = (saved['browserMemory.settings'] as { enabled?: boolean } | undefined) ?? { enabled: true };
const theme = saved[THEME_STORAGE_KEY] === 'light' ? 'light' : 'dark';
document.documentElement.dataset.theme = theme;
const stats = await browser.runtime.sendMessage({ type: 'GET_STATS' }) as { events: number; pages: number; downloads: number; bookmarks: number; visits: number };

app.innerHTML = `
  <header><img class="mark" src="/browser-memory.svg" alt=""><div class="brand-copy"><h1>Browser Memory</h1><p>Private browsing archive</p></div><button id="theme" class="theme-button" aria-label="Switch color theme">${theme === 'dark' ? '☼' : '◐'}</button></header>
  <section class="status"><span class="dot ${settings.enabled ? 'on' : 'off'}"></span><div><strong>${settings.enabled ? 'Recording enabled' : 'Recording paused'}</strong><small>Stored locally in this browser</small></div><button id="toggle">${settings.enabled ? 'Pause' : 'Resume'}</button></section>
  <section class="stats">
    <div><strong>${stats.events.toLocaleString()}</strong><small>Events</small></div>
    <div><strong>${stats.visits.toLocaleString()}</strong><small>Visits</small></div>
    <div><strong>${stats.pages.toLocaleString()}</strong><small>Pages</small></div>
    <div><strong>${stats.downloads.toLocaleString()}</strong><small>Downloads</small></div>
    <div><strong>${stats.bookmarks.toLocaleString()}</strong><small>Bookmarks</small></div>
  </section>
  <nav><button id="dashboard">Open dashboard</button><button id="sidepanel">Open side panel</button></nav>
  <p class="footnote">Page content and activity are stored on this device. Use exclusions in the dashboard for sites you do not want recorded.</p>
`;

document.querySelector<HTMLButtonElement>('#toggle')?.addEventListener('click', async () => {
  const latest = await browser.storage.local.get('browserMemory.settings');
  const current = (latest['browserMemory.settings'] as Record<string, unknown> | undefined) ?? {};
  await browser.storage.local.set({ 'browserMemory.settings': { ...current, enabled: !settings.enabled } });
  location.reload();
});
document.querySelector<HTMLButtonElement>('#theme')?.addEventListener('click', async () => {
  await browser.storage.local.set({ [THEME_STORAGE_KEY]: theme === 'dark' ? 'light' : 'dark' });
  location.reload();
});

document.querySelector<HTMLButtonElement>('#dashboard')?.addEventListener('click', () => {
  void browser.tabs.create({ url: browser.runtime.getURL('/dashboard.html') });
});
document.querySelector<HTMLButtonElement>('#sidepanel')?.addEventListener('click', async () => {
  const window = await browser.windows.getCurrent();
  if (window.id !== undefined) await browser.sidePanel.open({ windowId: window.id });
});
