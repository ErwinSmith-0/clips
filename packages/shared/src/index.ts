import { z } from 'zod';

const booleanFromString = z
  .union([z.boolean(), z.string()])
  .transform((value) => {
    if (typeof value === 'boolean') return value;
    return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
  });

/**
 * Shared environment schema used by API, worker, and tooling.
 * Each service may pick a subset; validation happens at process bootstrap.
 */
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),

  API_HOST: z.string().default('0.0.0.0'),
  API_PORT: z.coerce.number().int().positive().default(4000),
  API_URL: z.string().url().default('http://localhost:4000'),

  WEB_PORT: z.coerce.number().int().positive().default(3000),
  NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:4000'),

  DATABASE_URL: z.string().min(1).default('file:../../data/clips.db'),

  REDIS_HOST: z.string().default('localhost'),
  REDIS_PORT: z.coerce.number().int().positive().default(6379),
  REDIS_PASSWORD: z.string().optional().default(''),

  AI_SERVICE_HOST: z.string().default('0.0.0.0'),
  AI_SERVICE_PORT: z.coerce.number().int().positive().default(8000),
  AI_SERVICE_URL: z.string().url().default('http://localhost:8000'),

  CLIPS_ROOT: z.string().min(1).default('./clips'),
  DATA_ROOT: z.string().min(1).default('./data'),

  WORKER_CONCURRENCY: z.coerce.number().int().positive().default(2),
  PROCESSING_QUEUE_NAME: z.string().min(1).default('processing'),

  UPLOAD_YOUTUBE_ENABLED: booleanFromString.default(false),
  UPLOAD_INSTAGRAM_ENABLED: booleanFromString.default(false),
  UPLOAD_TIKTOK_ENABLED: booleanFromString.default(false),
});

export type Env = z.infer<typeof envSchema>;

export type EnvLoadOptions = {
  /** When true, throw on invalid env. When false, return defaults where possible. */
  strict?: boolean;
  /** Optional source object (defaults to process.env). */
  source?: Record<string, string | undefined>;
};

/**
 * Parse and validate environment variables.
 */
export function loadEnv(options: EnvLoadOptions = {}): Env {
  const { strict = true, source = process.env } = options;
  const result = envSchema.safeParse(source);

  if (!result.success) {
    const formatted = result.error.issues
      .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');

    const message = `Invalid environment configuration:\n${formatted}`;

    if (strict) {
      throw new Error(message);
    }

    console.warn(message);
    return envSchema.parse({});
  }

  return result.data;
}

/**
 * Clip folder names relative to CLIPS_ROOT.
 */
export const CLIP_FOLDERS = {
  new: 'new',
  processing: 'processing',
  good: 'good',
  bad: 'bad',
  review: 'review',
  uploaded: 'uploaded',
} as const;

export type ClipFolder = (typeof CLIP_FOLDERS)[keyof typeof CLIP_FOLDERS];

/**
 * Shared domain enums (mirrored later in Prisma schema).
 */
export const ClipStatus = {
  NEW: 'new',
  PROCESSING: 'processing',
  PROCESSED: 'processed',
} as const;

export type ClipStatus = (typeof ClipStatus)[keyof typeof ClipStatus];

export const ClipQuality = {
  GOOD: 'good',
  BAD: 'bad',
} as const;

export type ClipQuality = (typeof ClipQuality)[keyof typeof ClipQuality];

export const ReviewStatus = {
  PENDING: 'pending',
  REVIEWED: 'reviewed',
} as const;

export type ReviewStatus = (typeof ReviewStatus)[keyof typeof ReviewStatus];

export const UploadPlatform = {
  YOUTUBE: 'youtube',
  INSTAGRAM: 'instagram',
  TIKTOK: 'tiktok',
} as const;

export type UploadPlatform = (typeof UploadPlatform)[keyof typeof UploadPlatform];

/**
 * Supported video extensions for sync scanning.
 */
export const VIDEO_EXTENSIONS = ['.mp4', '.mov', '.mkv', '.webm', '.avi', '.m4v'] as const;
