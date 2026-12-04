import type { CaptureSettings } from './types';

export const DEFAULT_SETTINGS: CaptureSettings = {
  enabled: true,
  excludedDomains: [],
  collectPageContent: true,
  collectClicks: true,
  collectScroll: true,
  collectSearches: true,
  collectMedia: true,
  maxPageCharacters: 50_000
};

export const DB_NAME = 'BrowserMemoryDB';
export const SESSION_STORAGE_KEY = 'browserMemory.sessionId';
export const ACTIVE_TAB_STORAGE_KEY = 'browserMemory.activeTab';
export const SETTINGS_STORAGE_KEY = 'browserMemory.settings';
export const THEME_STORAGE_KEY = 'browserMemory.theme';

export function getDomain(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return parsed.hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return undefined;
  }
}

export function isSupportedPage(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isExcluded(url: string, excludedDomains: string[]): boolean {
  const domain = getDomain(url);
  if (!domain) return true;
  return excludedDomains.some((excluded) => {
    const normalized = excluded.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
    return normalized.length > 0 && (domain === normalized || domain.endsWith(`.${normalized}`));
  });
}
