import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: '__MSG_extName__',
    short_name: 'GrainRead',
    version: '0.1.5',
    default_locale: 'en',
    description: '__MSG_extDescription__',
    permissions: ['activeTab', 'contextMenus', 'offscreen', 'scripting', 'storage'],
    commands: {
      'capture-region': {
        suggested_key: {
          default: 'Alt+Shift+X',
          mac: 'Alt+Shift+X',
        },
        description: '__MSG_commandCaptureRegion__',
      },
    },
    content_security_policy: {
      extension_pages: "script-src 'self' 'wasm-unsafe-eval'; object-src 'self';",
    },
  },
});
