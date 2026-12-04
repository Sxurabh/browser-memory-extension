# Browser Memory

A local-first Chrome/Brave extension for recording raw browser activity for later use by a personal agent such as Hermes. The extension captures and stores observations; goal-aware interpretation and reminders belong in the future Hermes bridge. No upload endpoint, analytics service, or AI integration is configured.

## Capture and UI

- Main-frame navigation, tab lifecycle, focused visits, and periodic active-time checkpoints.
- Page title, canonical URL, description, headings, readable text, and a capped link list.
- Search query, click label/destination, scroll milestones, and YouTube media events.
- Download metadata and bookmark changes.
- Optional manual import of browser history, downloads, and bookmarks.
- Dark dashboard by default, with a persistent light theme option.
- Compact activity feed, local record counts, archive export, and collapsed privacy/data controls.

The extension does not capture form values, passwords, keystrokes, or clipboard data. Page text and search queries may still contain sensitive information. Configure excluded domains before normal use. Browser-internal pages, some PDFs/protected views, and some embedded frames cannot be captured. Incognito access is disabled.

## Import existing activity

Open the dashboard and select **Import existing activity**. This manually imports up to 5,000 history items and downloads from the previous 30 days, plus existing bookmarks. Current domain exclusions apply. The import is idempotent for unchanged history items and reports only newly added records. Existing history does not contain page text or focused-time visits, so those are not backfilled.

## Install for development

Requirements: macOS, Node.js 20.19+ or a compatible current Node LTS, npm, and Brave or Chrome desktop.
The optional Hermes bridge installer and MCP server use Python 3.9+ from the system.

```bash
npm install
npm run build
```

For one-off manual installation, load `.output/chrome-mv3/` from `brave://extensions` or `chrome://extensions` with Developer mode enabled. For iterative development, run `npm run dev:brave`. WXT launches Brave with a development copy of the extension installed and hot-reloads it as source files change. Keep the terminal and development Brave window open while working. It uses a separate development browser profile, so it does not change your normal Brave profile or its stored archive. Set `BRAVE_BINARY` if Brave is installed elsewhere, for example `BRAVE_BINARY="/custom/path/to/Brave Browser" npm run dev:brave`.

## Data and Hermes handoff

IndexedDB database: `BrowserMemoryDB`. The extension mirrors records through a durable outbox to a private local SQLite bridge using Chrome/Brave Native Messaging. A read-only stdio MCP server exposes the mirrored data to Hermes on demand. Install the native host and register the MCP server using the [Hermes bridge setup guide](docs/hermes-bridge.md).

## Permissions

- `tabs`, `webNavigation`: tab metadata and navigation events.
- `history`: optional history import.
- `downloads`: download metadata and optional download import.
- `bookmarks`: bookmark changes and optional bookmark import.
- `storage`: settings, theme, and active-tab recorder state.
- `idle`, `alarms`: idle detection and active-visit checkpoints.
- `sidePanel`: side-panel activity feed.
- `contextMenus`: remove the earlier prototype's stale highlight menu item on extension update; no current capture feature uses context menus.
- `nativeMessaging`: send queued changes to the explicitly registered local Hermes bridge host.
- `http://*/*`, `https://*/*`: content capture on normal web pages.
