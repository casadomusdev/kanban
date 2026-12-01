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
- [ ] Instrument per-phase shutdown timings (behind an env flag) to find what actually
      exceeds the budget: git worktree deletes vs. `proper-lockfile` retries vs.
      `server.close()` draining HTTP connections.
- [ ] Consider `server.closeAllConnections()` during shutdown so a lingering HTTP keep-alive
      cannot stall `server.close()`.
- [ ] Extract the shared task settings cluster (plan mode, branch ref, auto review,
      agent/model picker) out of `task-create-dialog.tsx` and
      `task-inline-create-card.tsx` into one reusable component.
- [ ] Decide whether closing the inline editor's "extend to modal" dialog should return
      to the inline editor (reversible expansion) instead of discarding the whole edit.

