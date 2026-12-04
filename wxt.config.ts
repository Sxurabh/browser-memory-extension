import { defineConfig } from 'wxt';

const environment = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env;

export default defineConfig({
  webExt: {
    binaries: {
      chrome: environment?.BRAVE_BINARY ?? '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'
    }
  },
  manifest: {
    name: 'Browser Memory',
    short_name: 'Browser Memory',
    description: 'A local-first personal browser activity memory.',
    version: '0.1.0',
    icons: {
      16: 'icons/browser-memory-16.png',
      32: 'icons/browser-memory-32.png',
      48: 'icons/browser-memory-48.png',
      128: 'icons/browser-memory-128.png'
    },
    permissions: [
      'tabs',
      'webNavigation',
      'history',
      'downloads',
      'bookmarks',
      'storage',
      'idle',
      'alarms',
      'sidePanel',
      'contextMenus',
      'nativeMessaging'
    ],
    host_permissions: ['http://*/*', 'https://*/*'],
    action: {
      default_title: 'Browser Memory',
      default_icon: {
        16: 'icons/browser-memory-16.png',
        32: 'icons/browser-memory-32.png'
      },
      default_popup: 'popup.html'
    },
    side_panel: {
      default_path: 'sidepanel.html'
    },
    options_page: 'dashboard.html'
  }
});
