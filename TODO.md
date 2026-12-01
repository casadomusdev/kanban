# TODO — per-project auto memory

## Phase 1 — Repo memories + injection + UI + size + settings (done)
- [x] Memory contract types in `api-contract.ts`
- [x] `src/memory/project-memory-paths.ts` + `project-memory-store.ts`
- [x] `src/memory/project-memory-settings.ts` + `project-memory-prompt.ts`
- [x] Thread main repo root through session start; inject `# Project Memory`
- [x] `src/trpc/memory-api.ts` + app-router/runtime-server wiring
- [x] `src/commands/memory.ts` (show/append/set/clear/size/consolidate/compact)
- [x] Memory settings section + hook + size indicator

## Phase 2 — Local archive + auto-capture (done)
- [x] `src/memory/project-memory-archive.ts` (local JSONL, rotate, read/clear)
- [x] `onDiscard` hook in `cline-message-repository.ts` → local archive
- [x] Repo-local memory is read from `.kanban/` on session start (import is implicit)

## Phase 3 — Consolidation + compaction (done)
- [x] `runSdkOneShotCompletion` in `sdk-provider-boundary.ts` (default model)
- [x] `project-memory-consolidation.ts` (per-workspace queue)
- [x] `project-memory-scheduler.ts` (5-min, unref'd) + manual jobs
- [x] Editable creation/compaction prompts (per-project overrides)
- [x] Auto-compaction when memory exceeds `maxBytes`

## Validation
- [x] runtime + web typecheck
- [x] Biome on changed files
- [ ] unit tests: store, archive, settings, prompts, consolidation (mock LLM), size

## Future improvements
- [ ] Add unit/integration tests for the memory pipeline (mock `runCompletion`)
- [ ] Cross-project memory search / promotion
- [ ] Per-project consolidation cadence setting (currently fixed 5-min scheduler)
