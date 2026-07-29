# AI Clip Automation — Continuation Plan

Use this document to resume the project in a new Cursor chat or machine.

**Current checkpoint:** Phase 1 complete. Start next with **Phase 2**.

---

## How to continue (paste into Cursor)

```
Continue the AI Clip Automation System from PLAN.md.
Phase 1 is done. Implement PHASE 2 only (Prisma + SQLite).
Follow the critical rules: one phase at a time, show structure, wait for confirmation.
No placeholders or pseudo-code. Production-ready code only.
```

---

## Critical rules

1. Do **not** skip phases or generate everything at once
2. Build **one phase at a time**
3. After each phase: show file structure, provide code, **wait for confirmation**
4. Clean architecture, modular design, industry best practices
5. Fully working end-to-end when all phases are done — no fake implementations

---

## Goal

Local AI-powered clip processing system that:

- Reads clips from folders
- Scores clips with AI (YOLO + motion)
- Extracts best 10-second highlights
- Provides a Next.js dashboard
- Allows manual upload to platforms (stubbed integrations)
- Runs entirely via Docker

---

## Tech stack

| Layer | Stack |
|-------|--------|
| Backend | Node.js, Express, TypeScript, Prisma, BullMQ + Redis |
| Frontend | Next.js (App Router), TailwindCSS, Zustand |
| AI | Python FastAPI, YOLOv8 (Ultralytics), OpenCV |
| Video | FFmpeg |
| Infra | Docker Compose, GPU/CUDA for AI service |
| DB | SQLite (default) via Prisma |

---

## Resume setup

```bash
cd <project-root>
cp .env.example .env   # if needed
npm install
npm run build --workspace=@ai-clip/shared
```

Prerequisites: Node.js >= 20, npm >= 10. Docker from Phase 10.

---

## Phase status

| Phase | Name | Status |
|-------|------|--------|
| 1 | Project setup | ✅ Done |
| 2 | Database (Prisma) | ⬜ Next |
| 3 | Express API | ⬜ Pending |
| 4 | Worker (BullMQ) | ⬜ Pending |
| 5 | AI Service (Python) | ⬜ Pending |
| 6 | Video pipeline (FFmpeg) | ⬜ Pending |
| 7 | Folder system | ⬜ Pending |
| 8 | Next.js dashboard | ⬜ Pending |
| 9 | Upload system | ⬜ Pending |
| 10 | Dockerization | ⬜ Pending |
| 11 | Final polish | ⬜ Pending |

---

## Phase 1 — Done (what exists)

### Structure

```
apps/api              Express stub (@ai-clip/api)
apps/worker           Worker stub (@ai-clip/worker)
apps/web              Next.js package scaffold (placeholder only)
apps/ai-service       Python package + requirements.txt
packages/shared       Env (Zod), enums, clip folder constants
docker/               Empty (Phase 10)
clips/{new,processing,good,bad,review,uploaded}/
data/
```

### Config already in place

- Root npm workspaces (`apps/*`, `packages/*`)
- `tsconfig.base.json` (strict)
- ESLint + Prettier
- `.env` / `.env.example`
- `@ai-clip/shared`: `loadEnv()`, `CLIP_FOLDERS`, status/quality/review enums, `VIDEO_EXTENSIONS`

### Verified

```bash
npm run build --workspace=@ai-clip/shared
npx tsx apps/api/src/index.ts    # logs Phase 1 ready
npx tsx apps/worker/src/index.ts
```

---

## Phase 2 — Database (Prisma) ← START HERE

### Schema (SQLite)

```
Clip:
  id            String   @id @default(cuid())
  filename      String
  path          String
  status        String   // new | processing | processed
  quality       String?  // good | bad
  score         Float?
  reviewStatus  String   // pending | reviewed
  uploaded      Boolean  @default(false)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
```

### Tasks

- Add Prisma to monorepo (prefer `packages/shared` or `apps/api` — pick one clear home, export client)
- `schema.prisma` with SQLite provider
- `DATABASE_URL=file:../../data/clips.db` (or path that works in Docker later)
- Generate client
- Create initial migration
- Optionally add a thin repository helper for Clip CRUD

### Done when

- `npx prisma migrate` succeeds
- Client generates
- DB file can be created under `data/`

---

## Phase 3 — Express API

### Routes

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/api/sync` | Scan `/clips/new`, enqueue jobs |
| GET | `/api/clips` | List clips (filter by status/tab) |
| POST | `/api/reprocess/:id` | Re-queue processing |
| POST | `/api/review/:id` | Mark reviewed |
| POST | `/api/upload/:id` | Trigger upload stubs |

### Requirements

- Controller → service layer separation
- Zod validation
- Error-handling middleware
- Use shared env + Prisma client

---

## Phase 4 — Worker (BullMQ)

### Tasks

- Redis connection from env (`REDIS_HOST`, `REDIS_PORT`)
- Queue: `processingQueue` (name from `PROCESSING_QUEUE_NAME`)
- Worker jobs:
  1. Move file → `processing`
  2. Call AI service
  3. Update DB (score, quality, status)
  4. Move to `good` / `bad` / highlight to `review` (full folder logic in Phase 7)

---

## Phase 5 — AI Service (Python FastAPI)

### Endpoints

- `POST /analyze` — YOLO + motion → score 0–100
- `POST /highlight` — best highlight timestamps

### Stack

- FastAPI, Ultralytics YOLOv8, OpenCV
- Real inference (no stubs)

---

## Phase 6 — Video pipeline (FFmpeg)

- Convert to 9:16
- Dynamic crop (center on player / detection box when available)
- Extract best 10s clip from highlight timestamps

---

## Phase 7 — Folder system

```
/clips
  /new          ← sync input
  /processing   ← in-flight
  /good         ← score passed
  /bad          ← score failed
  /review       ← highlight clips
  /uploaded     ← after upload
```

Logic: sync scans `new` → move processing → score → good/bad → extract highlight → `review`.

---

## Phase 8 — Next.js dashboard

### Tabs

All | New | Processing | Good | Bad | Review | Uploaded

### UI

- Video grid: preview player, score badge, status labels
- Actions: Sync, Reprocess, Mark Reviewed, Upload
- Tailwind + Zustand
- `NEXT_PUBLIC_API_URL` for API calls

---

## Phase 9 — Upload system

- Clean abstraction for platforms (stub implementations OK if interface is real)
- Platforms: YouTube, Instagram, TikTok
- UI: Upload button + platform selector
- Response shape:

```json
{
  "youtube": "success" | "failed",
  "instagram": "success" | "failed",
  "tiktok": "success" | "failed"
}
```

---

## Phase 10 — Dockerization

`docker-compose.yml` services:

- `api`, `worker`, `web`, `redis`, `ai-service` (GPU/CUDA)

Volumes: `./clips`, `./data`  
One command: `docker-compose up --build`

---

## Phase 11 — Final polish

- Structured logging
- Retry logic (uploads + jobs)
- Health checks
- Env vars documented and wired in Compose

---

## Final acceptance

```bash
docker-compose up --build
# open http://localhost:3000
# drop files into clips/new → Sync → review → Upload
```

---

## Key files to open first when resuming

| File | Why |
|------|-----|
| `PLAN.md` | This plan |
| `packages/shared/src/index.ts` | Env + domain enums |
| `.env.example` | All env keys |
| `apps/api/src/index.ts` | Replace stub in Phase 3 |
| `apps/worker/src/index.ts` | Replace stub in Phase 4 |
| `apps/ai-service/requirements.txt` | Python deps for Phase 5 |

---

## After finishing a phase

1. Update the **Phase status** table in this file
2. Note any path/decision changes (e.g. where Prisma lives)
3. Commit if the user asks
4. Stop and wait for confirmation before the next phase
