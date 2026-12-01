# TODO — configurable shutdown timeout

## Phase 1 — Core timeout config
- [x] Add `src/core/shutdown-timeout.ts` (default 120s, min 1s, max 600s, env + flag resolution)

## Phase 2 — CLI wiring
- [x] Add `--shutdown-timeout <ms>` option + parser in `src/cli.ts`
- [x] Thread the value through `RootCommandOptions`/`CliOptions` to `installGracefulShutdownHandlers`
- [x] Improve the forced-exit message to name the flag and env var

## Phase 3 — Outer launcher caps
- [x] Raise `DEFAULT_CHILD_SHUTDOWN_TIMEOUT_MS` in `packages/desktop/src/runtime-orchestrator.ts` to 30s
- [x] Raise the dogfood SIGKILL fallback in `scripts/dogfood.mjs` to 150s

## Phase 4 — Tests
- [x] New `test/runtime/shutdown-timeout.test.ts`
- [x] Timeout coverage in `test/runtime/graceful-shutdown.test.ts`
- [x] Run `npm run typecheck`, `npm run test:fast`, biome check

## Phase 5 — Docs
- [x] `DEVELOPMENT.md` shutdown section
- [x] `man/kanban.1` OPTIONS
- [x] `STRUCTURE.md` shutdown subsection

## Future improvements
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

