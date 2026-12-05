# Browser Memory

A local-first Chrome/Brave extension for recording raw browser activity for use by any AI tool. The extension captures observations and produces compact daily exports; interpretation and insights are handled by your chosen AI workflow. No upload endpoint or analytics service is configured.

## Capture and UI

- Main-frame navigation, tab lifecycle, focused visits, and periodic active-time checkpoints.
- Page title, canonical URL, description, headings, readable text, and a capped link list.
- Search query, click label/destination, scroll milestones, and YouTube media events.
- Download metadata and bookmark changes.
- Optional manual import of browser history, downloads, and bookmarks.
- Dark dashboard by default, with a persistent light theme option.
- Compact activity feed, local record counts, daily NDJSON exports, and collapsed privacy/data controls.

The extension does not capture form values, passwords, keystrokes, or clipboard data. Page text and search queries may still contain sensitive information. Configure excluded domains before normal use. Browser-internal pages, some PDFs/protected views, and some embedded frames cannot be captured. Incognito access is disabled.

## Import existing activity

Open the dashboard and select **Import existing activity**. This imports all browser history and downloads available through the browser APIs, plus existing bookmarks. Current domain exclusions apply. History items are imported in bulk and repeated imports do not duplicate unchanged URL/last-visit pairs. Existing history does not contain page text or focused-time visits, so those are not backfilled.

## Install for development

Requirements: macOS, Node.js 20.19+ or a compatible current Node LTS, npm, and Brave or Chrome desktop.

```bash
npm install
npm run build
```

For one-off manual installation, load `.output/chrome-mv3/` from `brave://extensions` or `chrome://extensions` with Developer mode enabled. For iterative development, run `npm run dev:brave`. WXT launches Brave with a development copy of the extension installed and hot-reloads it as source files change. Keep the terminal and development Brave window open while working. It uses a separate development browser profile, so it does not change your normal Brave profile or its stored archive. Set `BRAVE_BINARY` if Brave is installed elsewhere, for example `BRAVE_BINARY="/custom/path/to/Brave Browser" npm run dev:brave`.

## Daily exports

IndexedDB database: `BrowserMemoryDB`. While the browser is running, the extension downloads the previous calendar day's activity to `Downloads/Browsing History/YYYY-MM-DD.ndjson`. NDJSON stores one compact JSON record per line, so tools can read it incrementally without parsing a large formatted archive. The dashboard can recreate yesterday's export on demand. The browser controls the root Downloads location; extensions cannot silently write to an arbitrary absolute path. Set the browser's Downloads location to your desired `berz` folder if you want the resulting path to be `berz/Browsing History`.

## Permissions

- `tabs`, `webNavigation`: tab metadata and navigation events.
- `history`: optional history import.
- `downloads`: download metadata and optional download import.
- `bookmarks`: bookmark changes and optional bookmark import.
- `storage`: settings, theme, and active-tab recorder state.
- `idle`, `alarms`: idle detection and active-visit checkpoints.
- `sidePanel`: side-panel activity feed.
- `contextMenus`: remove the earlier prototype's stale highlight menu item on extension update; no current capture feature uses context menus.
- `http://*/*`, `https://*/*`: content capture on normal web pages.
