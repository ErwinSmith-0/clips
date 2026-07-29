# AI Clip Automation System

Local AI-powered clip processing: score clips (YOLO + motion), extract highlights, review in a dashboard, upload to platforms.

> **Continuation guide:** see **[PLAN.md](./PLAN.md)** — full phases, resume prompt, and checkpoint.

## Phase status

| Phase | Status |
|-------|--------|
| 1 — Project setup | ✅ Done |
| 2 — Database (Prisma) | ⬜ Next |
| 3 — Express API | Pending |
| 4 — Worker (BullMQ) | Pending |
| 5 — AI Service | Pending |
| 6 — Video pipeline | Pending |
| 7 — Folder system | Pending |
| 8 — Next.js dashboard | Pending |
| 9 — Upload system | Pending |
| 10 — Dockerization | Pending |
| 11 — Final polish | Pending |

## Prerequisites

- Node.js >= 20
- npm >= 10
- Docker + Docker Compose (from Phase 10)

## Setup (Phase 1)

```bash
cp .env.example .env
npm install
npm run build --workspace=@ai-clip/shared
```

## Resume elsewhere

In a new Cursor chat:

```
Continue the AI Clip Automation System from PLAN.md.
Phase 1 is done. Implement PHASE 2 only (Prisma + SQLite).
One phase at a time; wait for confirmation after each.
```

## Workspace layout

```
apps/api          Express API
apps/worker       BullMQ worker
apps/web          Next.js dashboard
apps/ai-service   FastAPI + YOLO + OpenCV
packages/shared   Shared types & env config
docker/           Dockerfiles (Phase 10)
clips/            Media folders
data/             SQLite & persistent data
PLAN.md           Full build plan & handoff
```
