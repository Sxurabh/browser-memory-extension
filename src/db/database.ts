import Dexie, { type Table } from 'dexie';
import type { ActivityEvent, BookmarkRecord, DownloadRecord, HighlightRecord, PageRecord, VisitRecord } from '../shared/types';
import { DB_NAME } from '../shared/defaults';

export class BrowserMemoryDatabase extends Dexie {
  events!: Table<ActivityEvent, string>;
  pages!: Table<PageRecord, string>;
  downloads!: Table<DownloadRecord, string>;
  bookmarks!: Table<BookmarkRecord, string>;
  visits!: Table<VisitRecord, string>;
  highlights!: Table<HighlightRecord, string>;

  constructor() {
    super(DB_NAME);
    this.version(1).stores({
      events: '&id,type,occurredAt,domain,url,tabId,windowId,sessionId,[type+occurredAt],[domain+occurredAt]',
      pages: '&id,url,domain,title,firstSeenAt,lastSeenAt,visitCount',
      downloads: '&id,downloadId,startedAt,filename,state',
      bookmarks: '&id,bookmarkId,title,url,dateAdded,removedAt'
    });
    this.version(2).stores({
      events: '&id,type,occurredAt,domain,url,tabId,windowId,sessionId,[type+occurredAt],[domain+occurredAt]',
      pages: '&id,url,domain,title,firstSeenAt,lastSeenAt,visitCount',
      downloads: '&id,downloadId,startedAt,filename,state',
      bookmarks: '&id,bookmarkId,title,url,dateAdded,removedAt',
      visits: '&id,sessionId,tabId,windowId,url,canonicalUrl,domain,title,startedAt,endedAt,[domain+startedAt],[sessionId+startedAt]',
      highlights: '&id,url,canonicalUrl,domain,title,createdAt,*tags'
    });
    this.version(3).stores({
      events: '&id,type,occurredAt,domain,url,tabId,windowId,sessionId,[type+occurredAt],[domain+occurredAt]',
      pages: '&id,url,domain,title,firstSeenAt,lastSeenAt,visitCount',
      downloads: '&id,downloadId,startedAt,filename,state',
      bookmarks: '&id,bookmarkId,title,url,dateAdded,removedAt',
      visits: '&id,sessionId,tabId,windowId,url,canonicalUrl,domain,title,startedAt,endedAt,[domain+startedAt],[sessionId+startedAt]',
      highlights: '&id,url,canonicalUrl,domain,title,createdAt,*tags'
    });
    this.version(4).stores({
      events: '&id,type,occurredAt,domain,url,tabId,windowId,sessionId,[type+occurredAt],[domain+occurredAt]',
      pages: '&id,url,domain,title,firstSeenAt,lastSeenAt,visitCount',
      downloads: '&id,downloadId,startedAt,filename,state',
      bookmarks: '&id,bookmarkId,title,url,dateAdded,removedAt',
      visits: '&id,sessionId,tabId,windowId,url,canonicalUrl,domain,title,startedAt,endedAt,[domain+startedAt],[sessionId+startedAt]',
      highlights: '&id,url,canonicalUrl,domain,title,createdAt,*tags'
    });
  }
}

export const db = new BrowserMemoryDatabase();
