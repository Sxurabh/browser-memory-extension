export type EventType =
  | 'navigation'
  | 'tab-created'
  | 'tab-activated'
  | 'time-segment'
  | 'tab-updated'
  | 'tab-closed'
  | 'page-snapshot'
  | 'search'
  | 'click'
  | 'scroll'
  | 'download'
  | 'bookmark-created'
  | 'bookmark-removed'
  | 'bookmark-changed'
  | 'media-play'
  | 'media-pause'
  | 'media-ended'
  | 'idle-state'
  | 'history-backfill'
  | 'highlight-created';

export interface ActivityEvent {
  id: string;
  type: EventType;
  occurredAt: number;
  url?: string;
  domain?: string;
  title?: string;
  tabId?: number;
  windowId?: number;
  sessionId: string;
  details?: Record<string, unknown>;
}

export interface PageRecord {
  id: string;
  url: string;
  canonicalUrl?: string;
  domain: string;
  title: string;
  description?: string;
  textContent?: string;
  headings: string[];
  links: Array<{ text: string; url: string }>;
  firstSeenAt: number;
  lastSeenAt: number;
  visitCount: number;
}

export interface VisitRecord {
  id: string;
  sessionId: string;
  tabId?: number;
  windowId?: number;
  url: string;
  canonicalUrl?: string;
  domain: string;
  title: string;
  startedAt: number;
  endedAt?: number;
  activeMs: number;
}

export interface HighlightRecord {
  id: string;
  url: string;
  canonicalUrl?: string;
  domain: string;
  title: string;
  text: string;
  note?: string;
  createdAt: number;
  tags: string[];
}

export interface DownloadRecord {
  id: string;
  downloadId: number;
  url: string;
  filename: string;
  mime?: string;
  startedAt: number;
  state: string;
}

export interface BookmarkRecord {
  id: string;
  bookmarkId: string;
  title: string;
  url?: string;
  dateAdded?: number;
  removedAt?: number;
}

export interface CaptureSettings {
  enabled: boolean;
  excludedDomains: string[];
  collectPageContent: boolean;
  collectClicks: boolean;
  collectScroll: boolean;
  collectSearches: boolean;
  collectMedia: boolean;
  maxPageCharacters: number;
}

export interface ActiveTabState {
  tabId?: number;
  windowId?: number;
  url?: string;
  domain?: string;
  startedAt: number;
  focused: boolean;
  idle: boolean;
  visitId?: string;
}

export type BridgeStore = 'events' | 'pages' | 'visits' | 'downloads' | 'bookmarks';

export interface BridgeChange {
  id?: number;
  store: BridgeStore;
  operation: 'upsert' | 'delete';
  recordId: string;
  payload?: unknown;
  queuedAt: number;
}

export type ContentMessage =
  | { type: 'PAGE_SNAPSHOT'; payload: Omit<PageRecord, 'id' | 'firstSeenAt' | 'lastSeenAt' | 'visitCount'> }
  | { type: 'CLICK'; payload: { url: string; title: string; details: Record<string, unknown> } }
  | { type: 'SCROLL'; payload: { url: string; title: string; percent: number } }
  | { type: 'SEARCH'; payload: { url: string; title: string; query: string; engine: string } }
  | { type: 'MEDIA'; payload: { url: string; title: string; action: 'play' | 'pause' | 'ended'; currentTime: number; duration: number } };
