import { browser } from 'wxt/browser';
import { db } from '../../src/db/database';
import { THEME_STORAGE_KEY } from '../../src/shared/defaults';
import './style.css';

const app = document.querySelector<HTMLElement>('#app')!;
const saved = await browser.storage.local.get(THEME_STORAGE_KEY);
const theme = saved[THEME_STORAGE_KEY] === 'light' ? 'light' : 'dark';
document.documentElement.dataset.theme = theme;
const recent = await db.events.orderBy('occurredAt').reverse().limit(30).toArray();
const eventsHtml = recent.map((event) => `<article><time>${new Date(event.occurredAt).toLocaleTimeString()}</time><div><strong>${escapeHtml(event.title || event.type.replaceAll('-', ' '))}</strong><small>${escapeHtml(event.domain || event.url || '')}</small></div><span class="tag">${escapeHtml(event.type)}</span></article>`).join('');
app.innerHTML = `<header><img src="/browser-memory.svg" alt=""><div><h1>Browser Memory</h1><p>Raw local activity feed</p></div><button id="theme" aria-label="Switch color theme">${theme === 'dark' ? '☼' : '◐'}</button></header><section><h2>Recent activity</h2>${eventsHtml || '<p class="empty">No activity recorded yet.</p>'}</section><button id="open-dashboard">Open dashboard</button>`;
document.querySelector<HTMLButtonElement>('#theme')?.addEventListener('click', async () => { await browser.storage.local.set({ [THEME_STORAGE_KEY]: theme === 'dark' ? 'light' : 'dark' }); location.reload(); });
document.querySelector('#open-dashboard')?.addEventListener('click', () => void browser.tabs.create({ url: browser.runtime.getURL('/dashboard.html') }));
function escapeHtml(value: string): string { return value.replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c] ?? c)); }
