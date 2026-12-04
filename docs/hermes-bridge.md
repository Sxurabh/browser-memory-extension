# Hermes data retrieval and bridge notes

Browser Memory is the raw capture layer. It does not classify activity, choose highlights, summarize goals, or contact Hermes. Hermes should own those interpretations and actions.

## What gets recorded

The local IndexedDB database is named `BrowserMemoryDB` and has these stores:

| Store | Contents |
|---|---|
| `events` | Append-only observations: navigation, tab lifecycle, focused-time segments, search queries, clicks, scroll milestones, media actions, downloads, bookmarks, and optional history backfill. |
| `visits` | Focused tab visit segments, URL/domain/title, start/end timestamps, active milliseconds, and tab/session references. Active time is checkpointed about once per minute. |
| `pages` | Latest page snapshot per exact URL: canonical URL, title, description, headings, readable text (up to the configured cap), links, and first/last seen metadata. |
| `downloads` | Download URL, filename, MIME type, start time, and state. |
| `bookmarks` | Bookmark ID, title, URL, creation and removal metadata. |
| `bridgeOutbox` | Durable ordered upserts and deletions awaiting acknowledgement from the local Native Messaging host. It is cleared after a batch is stored in the mirror. |
| `highlights` | Legacy store from an earlier prototype. Current builds do not create or export highlight records. Existing records are retained to avoid silently destroying user data. |

The source archive stays in the browser profile's IndexedDB. After the user configures the bridge, selected stores are copied to the local SQLite mirror for Hermes to query. No cloud service is used. Browser pages capture only supported HTTP(S) main-frame content. Browser-internal pages, some PDF/protected views, and some embedded frames cannot be read. Form values, passwords, keystrokes, and clipboard contents are not captured. Page text and search queries can still be sensitive; use exclusions and collection controls.

## On-demand Hermes bridge

The project now includes a local Native Messaging host and a read-only stdio MCP server. After setup, the extension mirrors changes from IndexedDB into a private SQLite database in the user's macOS Application Support directory. Hermes starts the MCP server and can query that mirror whenever a tool call is made. This is on-demand retrieval from a near-current local mirror; Hermes does not open the browser's IndexedDB directly.

The extension writes changes to a durable IndexedDB outbox in the same transaction as the source record. When the extension starts, it checks the mirror: if the mirror is empty, it queues the existing archive once; otherwise it sends only pending outbox changes. It also sends batches shortly after writes and retries queued changes on the one-minute alarm and browser startup. Reloading or rebuilding the extension does not require importing browser history or manually syncing the full archive again. The native host applies upserts and deletion tombstones idempotently. When the Hermes MCP process is running, each tool call opens the SQLite mirror read-only and returns current data.

### One-time setup (macOS Brave/Chrome)

1. Build and load the extension, or start the development build with `npm run dev:brave`. Open `brave://extensions` or `chrome://extensions`, enable Developer mode, and copy Browser Memory's extension ID. The native host is restricted to this ID.
2. Register the native host for the browser you use. Run from the project root; repeat `--extension-id` if you use both the dev and production unpacked builds:

   ```bash
   python3 bridge/install_native_host.py \
     --browser brave \
     --extension-id YOUR_32_CHARACTER_EXTENSION_ID
   ```

   Use `--browser chrome` for Chrome. Restart that browser after installing the host manifest.
3. Restart the browser. On extension startup, existing archive records are copied to the mirror automatically if it is empty. New captured activity and deletion changes are then mirrored automatically while the browser runs. If the native host is unavailable, changes stay in the outbox and retry later. **Sync archive to Hermes** remains available as a manual full resync/recovery action.
4. Register the included MCP server with Hermes. Replace the project path with its absolute path:

   ```bash
   hermes mcp add browser-memory \
     --command python3 \
     --args "/absolute/path/to/browser-memory-extension/bridge/mcp_server.py"
   hermes mcp test browser-memory
   ```

   Restart the Hermes session or use `/reload mcp` to expose the tools.

The MCP server exposes `browser_memory_get_stats`, `browser_memory_get_activity`, `browser_memory_search`, and `browser_memory_get_record`. Ask Hermes to call `browser_memory_get_stats` to check mirror freshness, `browser_memory_get_activity` for recent records, `browser_memory_search` for a topic, or `browser_memory_get_record` when it needs the full page text. Activity and search results omit page text and links to limit context size; `get_record` returns the complete page record. Store filters accept `events`, `pages`, `visits`, `downloads`, and `bookmarks`; timestamps use Unix milliseconds.

Remove the MCP server with `hermes mcp remove browser-memory`. To remove Native Messaging access, delete `com.browsermemory.hermes.json` from that browser's `NativeMessagingHosts` directory and remove the extension from the browser. The mirrored SQLite file is at `~/Library/Application Support/BrowserMemory/hermes-bridge.sqlite3`; delete that file to erase the bridge mirror. The extension's original IndexedDB data is managed separately in the dashboard.

### Current limits

- This setup is implemented for macOS and Brave/Chrome. Other platforms need a native-host manifest installer for their registration paths.
- New records reach the mirror shortly after capture while Brave/Chrome is running. If the browser is closed or the native host is unregistered, unsent changes wait in the extension outbox until the browser runs again.
- The mirror is a synchronized copy, not a direct IndexedDB query. It contains page text. Keep the mirror file private and configure excluded domains before capture.
- The bridge is read-only from Hermes: it exposes retrieval/search tools and does not let Hermes modify or delete Browser Memory data.
- This is near-real-time synchronization, not a guarantee of instantaneous delivery. Hermes tool calls read the latest successfully mirrored state.

## Reading data from an extension page

The dashboard and other pages belonging to this extension can read Dexie directly:

```ts
import { db } from './src/db/database';

const recentEvents = await db.events
  .orderBy('occurredAt')
  .reverse()
  .limit(500)
  .toArray();
const recentVisits = await db.visits
  .where('startedAt')
  .aboveOrEqual(Date.now() - 7 * 24 * 60 * 60 * 1000)
  .toArray();
```

External programs cannot directly open an extension page's IndexedDB. Extension pages can still request a one-time snapshot with the internal message:

```ts
const archive = await browser.runtime.sendMessage({
  type: 'GET_ARCHIVE',
  since: Date.now() - 24 * 60 * 60 * 1000 // optional Unix milliseconds
});
```

The listener serves this request only to extension-origin pages. The response is a JSON-compatible archive snapshot. Hermes uses the MCP bridge above rather than calling this extension-only message directly.

## Archive format and synchronization limits

```json
{
  "schema": "browser-memory-archive",
  "schemaVersion": 1,
  "exportedAt": "2026-12-04T12:00:00.000Z",
  "since": null,
  "events": [],
  "pages": [],
  "visits": [],
  "downloads": [],
  "bookmarks": []
}
```

Record timestamps are Unix milliseconds. `exportedAt` and non-null `since` are ISO 8601. IDs are opaque strings. Preserve unknown fields and check `schemaVersion` before consuming an archive.

The dashboard's JSON export remains a snapshot. The Hermes mirror instead receives durable upserts and deletion tombstones through the IndexedDB outbox. The current `sessionId` is a persistent recorder identifier; it does not yet express a meaningful research-session boundary.

## Importing existing browser activity

The dashboard's **Import existing activity** action requests up to 5,000 history items and downloads from the previous 30 days, plus existing bookmarks. Use it once if you want browser history from before installing Browser Memory; it is not needed for new activity or to sync the extension archive to Hermes. It applies current domain exclusions and does not backfill page text or focused-time visits. Repeating the import does not duplicate history entries: each URL/last-visit pair has a stable ID. New-record counts are shown after import; downloads and bookmarks are keyed by browser IDs.

The extension requires the `history`, `downloads`, and `bookmarks` permissions. Exclusions stop future captures/imports but do not erase older records. Use the collapsed **Collection & archive controls** section to edit exclusions and remove data.

## Protocol references

- [Hermes Agent MCP guide](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) documents stdio MCP registration with `hermes mcp add`.
- [Chrome Native Messaging guide](https://developer.chrome.com/docs/extensions/develop/concepts/native-messaging) documents `nativeMessaging`, the host manifest, and the length-prefixed JSON stdio protocol used by Chrome and Brave.
