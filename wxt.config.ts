import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  webExt: {
    binaries: {
      chrome: '/usr/bin/brave-browser-stable',
    },
  },
  manifest: {
    permissions: ['scripting', 'activeTab'],
    host_permissions: [
      '<all_urls>',           // simplest option
      // or more restrictive:
      // 'https://*/*',
      // 'http://*/*',
    ],
  },
});
