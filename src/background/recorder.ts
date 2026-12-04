import { browser } from 'wxt/browser';
import { db } from '../db/database';
import { putAndQueue } from './bridge';
import { DEFAULT_SETTINGS, SETTINGS_STORAGE_KEY, SESSION_STORAGE_KEY, getDomain, isExcluded, isSupportedPage } from '../shared/defaults';
import type { ActivityEvent, ActiveTabState, CaptureSettings, ContentMessage, EventType, PageRecord } from '../shared/types';

async function getSettings(): Promise<CaptureSettings> {
  const saved = await browser.storage.local.get(SETTINGS_STORAGE_KEY);
  return { ...DEFAULT_SETTINGS, ...(saved[SETTINGS_STORAGE_KEY] as Partial<CaptureSettings> | undefined) };
}

async function getSessionId(): Promise<string> {
  const saved = await browser.storage.local.get(SESSION_STORAGE_KEY);
  let sessionId = saved[SESSION_STORAGE_KEY] as string | undefined;
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    await browser.storage.local.set({ [SESSION_STORAGE_KEY]: sessionId });
  }
  return sessionId;
}

export async function shouldCapture(url?: string): Promise<boolean> {
  if (!url || !isSupportedPage(url)) return false;
  const settings = await getSettings();
  return settings.enabled && !isExcluded(url, settings.excludedDomains);
}

export async function recordEvent(
  type: EventType,
  details: { id?: string; url?: string; title?: string; tabId?: number; windowId?: number; occurredAt?: number; details?: Record<string, unknown> } = {}
): Promise<void> {
  const settings = await getSettings();
  if (!settings.enabled) return;
  if (details.url && (!isSupportedPage(details.url) || isExcluded(details.url, settings.excludedDomains))) return;
  const event: ActivityEvent = {
    id: details.id ?? crypto.randomUUID(),
    type,
    occurredAt: details.occurredAt ?? Date.now(),
    url: details.url,
    domain: getDomain(details.url),
    title: details.title,
    tabId: details.tabId,
    windowId: details.windowId,
    sessionId: await getSessionId(),
    details: details.details
  };
  await putAndQueue('events', event);
}

async function savePageSnapshot(payload: Extract<ContentMessage, { type: 'PAGE_SNAPSHOT' }>['payload'], tabId?: number): Promise<void> {
  const settings = await getSettings();
  if (!settings.enabled || !settings.collectPageContent || isExcluded(payload.url, settings.excludedDomains)) return;
  const now = Date.now();
  const existing = await db.pages.where('url').equals(payload.url).first();
  const record: PageRecord = {
    ...payload,
    textContent: payload.textContent?.slice(0, settings.maxPageCharacters),
    id: existing?.id ?? crypto.randomUUID(),
    firstSeenAt: existing?.firstSeenAt ?? now,
    lastSeenAt: now,
    visitCount: (existing?.visitCount ?? 0) + 1
  };
  await putAndQueue('pages', record);
  const active = (await browser.storage.local.get('browserMemory.activeTab'))['browserMemory.activeTab'] as ActiveTabState | undefined;
  if (active?.visitId && active.url === payload.url) {
    const visit = await db.visits.get(active.visitId);
    if (visit) await putAndQueue('visits', { ...visit, title: payload.title, canonicalUrl: payload.canonicalUrl });
  }
  await recordEvent('page-snapshot', { url: payload.url, title: payload.title, tabId, details: { characters: payload.textContent?.length ?? 0, headings: payload.headings.length } });
}

export async function handleContentMessage(message: ContentMessage, tabId?: number): Promise<void> {
  switch (message.type) {
    case 'PAGE_SNAPSHOT':
      await savePageSnapshot(message.payload, tabId);
      break;
    case 'CLICK': {
      const settings = await getSettings();
      if (settings.collectClicks) await recordEvent('click', { ...message.payload, tabId });
      break;
    }
    case 'SCROLL': {
      const settings = await getSettings();
      if (settings.collectScroll) await recordEvent('scroll', { url: message.payload.url, title: message.payload.title, tabId, details: { percent: message.payload.percent } });
      break;
    }
    case 'SEARCH': {
      const settings = await getSettings();
      if (settings.collectSearches) await recordEvent('search', { url: message.payload.url, title: message.payload.title, tabId, details: { query: message.payload.query, engine: message.payload.engine } });
      break;
    }
    case 'MEDIA': {
      const settings = await getSettings();
      if (settings.collectMedia) await recordEvent(`media-${message.payload.action}` as EventType, {
        url: message.payload.url,
        title: message.payload.title,
        tabId,
        details: { currentTime: message.payload.currentTime, duration: message.payload.duration }
      });
      break;
    }
  }
}

export async function trackActiveTab(tabId?: number, windowId?: number, url?: string, focused = true, idle = false): Promise<void> {
  const previousResult = await browser.storage.local.get('browserMemory.activeTab');
  const previous = previousResult['browserMemory.activeTab'] as ActiveTabState | undefined;
  const now = Date.now();
  const captureAllowed = url ? await shouldCapture(url) : false;

  if (previous && previous.tabId === tabId && previous.windowId === windowId && previous.url === url && previous.focused === focused && previous.idle === idle && Boolean(previous.visitId) === (captureAllowed && focused && !idle)) return;

  if (previous && previous.focused && !previous.idle && now > previous.startedAt) {
    await recordEvent('time-segment', {
      url: previous.url,
      tabId: previous.tabId,
      windowId: previous.windowId,
      occurredAt: now,
      details: { startedAt: previous.startedAt, endedAt: now, activeMs: now - previous.startedAt }
    });
  }

  if (previous?.visitId) {
    const elapsed = previous.focused && !previous.idle ? Math.max(0, now - previous.startedAt) : 0;
    const savedVisit = await db.visits.get(previous.visitId);
    if (savedVisit) await putAndQueue('visits', { ...savedVisit, endedAt: now, activeMs: savedVisit.activeMs + elapsed });
  }

  let visitId: string | undefined;
  const sessionId = await getSessionId();
  if (url && focused && !idle && captureAllowed) {
    visitId = crypto.randomUUID();
    const tab = tabId === undefined ? undefined : await browser.tabs.get(tabId).catch(() => undefined);
    await putAndQueue('visits', { id: visitId, sessionId, tabId, windowId, url, domain: getDomain(url) ?? '', title: tab?.title ?? '', startedAt: now, activeMs: 0 });
  }
  const state: ActiveTabState = { tabId, windowId, url, domain: getDomain(url), startedAt: now, focused, idle, visitId };
  await browser.storage.local.set({ 'browserMemory.activeTab': state });
  if (url) {
    if (visitId) await recordEvent('tab-activated', { url, tabId, windowId, details: { focused, idle, visitId } });
    const page = await db.pages.where('url').equals(url).first();
    if (page && visitId) {
      const visit = await db.visits.get(visitId);
      if (visit) await putAndQueue('visits', { ...visit, title: page.title, canonicalUrl: page.canonicalUrl });
    }
  }
}

export async function checkpointActiveVisit(): Promise<void> {
  const saved = await browser.storage.local.get('browserMemory.activeTab');
  const active = saved['browserMemory.activeTab'] as ActiveTabState | undefined;
  if (!active?.visitId || !active.focused || active.idle) return;
  if (!(await shouldCapture(active.url))) {
    await trackActiveTab(active.tabId, active.windowId, active.url, active.focused, active.idle);
    return;
  }
  const now = Date.now();
  const elapsed = Math.max(0, now - active.startedAt);
  if (!elapsed) return;
  const visit = await db.visits.get(active.visitId);
  if (!visit) return;
  await putAndQueue('visits', { ...visit, activeMs: visit.activeMs + elapsed });
  await recordEvent('time-segment', {
    url: active.url, tabId: active.tabId, windowId: active.windowId, occurredAt: now,
    details: { startedAt: active.startedAt, endedAt: now, activeMs: elapsed, visitId: active.visitId }
  });
  await browser.storage.local.set({ 'browserMemory.activeTab': { ...active, startedAt: now } });
}
