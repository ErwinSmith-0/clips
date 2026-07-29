import { loadEnv } from '@ai-clip/shared';

/**
 * Phase 1 bootstrap stub — BullMQ workers are wired in Phase 4.
 */
const env = loadEnv();

console.log(
  `[worker] Phase 1 ready — queue ${env.PROCESSING_QUEUE_NAME} | concurrency ${env.WORKER_CONCURRENCY}`,
);
