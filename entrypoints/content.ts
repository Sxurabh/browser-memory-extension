import { browser } from 'wxt/browser';
import type { ContentMessage } from '../src/shared/types';

function send(message: ContentMessage): void {
  void browser.runtime.sendMessage(message).catch(() => {
    // The service worker may be restarting; the next browser event will wake it.
  });
}

function getDescription(): string | undefined {
  return document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content
    || document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.content
    || undefined;
}

function captureSnapshot(): void {
  const url = location.href;
  if (!/^https?:/.test(location.protocol)) return;
  const headings = Array.from(document.querySelectorAll('h1,h2,h3'))
    .map((node) => (node.textContent || '').trim())
    .filter(Boolean)
    .slice(0, 150);
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]'))
    .map((anchor) => ({ text: (anchor.innerText || anchor.getAttribute('aria-label') || '').trim().slice(0, 200), url: anchor.href }))
    .filter((item) => item.text && /^https?:/.test(item.url))
    .slice(0, 300);
  const textContent = (document.body?.innerText || '').replace(/\n{3,}/g, '\n\n').slice(0, 50_000);
  send({
    type: 'PAGE_SNAPSHOT',
    payload: {
      url,
      canonicalUrl: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href,
      domain: location.hostname.replace(/^www\./, '').toLowerCase(),
      title: document.title,
      description: getDescription(),
      textContent,
      headings,
      links
    }
  });

  const query = new URLSearchParams(location.search);
  const searchEngines: Array<{ host: RegExp; key: string; name: string }> = [
    { host: /(^|\.)google\./i, key: 'q', name: 'Google' },
    { host: /(^|\.)bing\.com$/i, key: 'q', name: 'Bing' },
    { host: /(^|\.)duckduckgo\.com$/i, key: 'q', name: 'DuckDuckGo' },
    { host: /(^|\.)search\.brave\.com$/i, key: 'q', name: 'Brave Search' },
    { host: /(^|\.)search\.yahoo\.com$/i, key: 'p', name: 'Yahoo' }
  ];
  const engine = searchEngines.find((item) => item.host.test(location.hostname));
  const searchQuery = engine ? query.get(engine.key)?.trim() : undefined;
  if (engine && searchQuery) send({ type: 'SEARCH', payload: { url, title: document.title, query: searchQuery.slice(0, 500), engine: engine.name } });
}

export default defineContentScript({
  matches: ['http://*/*', 'https://*/*'],
  runAt: 'document_idle',
  main() {
    captureSnapshot();

    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const clickable = target.closest('a[href],button,[role="button"]');
      if (!clickable) return;
      const anchor = clickable instanceof HTMLAnchorElement ? clickable : clickable.querySelector<HTMLAnchorElement>('a[href]');
      const label = (clickable.getAttribute('aria-label') || clickable.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 180);
      send({
        type: 'CLICK',
        payload: {
          url: location.href,
          title: document.title,
          details: {
            element: clickable.tagName.toLowerCase(),
            role: clickable.getAttribute('role') || undefined,
            label,
            destination: anchor?.href
          }
        }
      });
    }, true);

    let lastScrollBucket = -1;
    let scrollTimer: number | undefined;
    window.addEventListener('scroll', () => {
      if (scrollTimer) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const percent = Math.min(100, Math.round((window.scrollY / maxScroll) * 100));
        const bucket = Math.floor(percent / 10) * 10;
        if (bucket > lastScrollBucket) {
          lastScrollBucket = bucket;
          send({ type: 'SCROLL', payload: { url: location.href, title: document.title, percent } });
        }
      }, 450);
    }, { passive: true });

    if (location.hostname.includes('youtube.com')) {
      const attachVideoListeners = () => {
        const video = document.querySelector('video');
        if (!video || video.dataset.browserMemoryObserved === '1') return;
        video.dataset.browserMemoryObserved = '1';
        const report = (action: 'play' | 'pause' | 'ended') => send({
          type: 'MEDIA',
          payload: { url: location.href, title: document.title, action, currentTime: video.currentTime || 0, duration: Number.isFinite(video.duration) ? video.duration : 0 }
        });
        video.addEventListener('play', () => report('play'));
        video.addEventListener('pause', () => report('pause'));
        video.addEventListener('ended', () => report('ended'));
      };
      attachVideoListeners();
      new MutationObserver(attachVideoListeners).observe(document.documentElement, { childList: true, subtree: true });
    }
  }
});
