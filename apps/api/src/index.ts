import { loadEnv } from '@ai-clip/shared';

/**
 * Phase 1 bootstrap stub — Express app is wired in Phase 3.
 */
const env = loadEnv();

console.log(
  `[api] Phase 1 ready — ${env.NODE_ENV} | port ${env.API_PORT} | clips ${env.CLIPS_ROOT}`,
);
