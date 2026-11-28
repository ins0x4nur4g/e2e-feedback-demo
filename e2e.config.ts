import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

export default {
  // Deterministic locators and assertions only: no model key needed.
  targets: [{
    engine: web(),
    app: {
      url: process.env.APP_URL ?? 'http://localhost:3000',
      command: { executable: 'node', args: ['server.mjs'], reuseExisting: true, log: '.e2e/logs/app.log' },
    },
  }],
} satisfies E2EConfig;
