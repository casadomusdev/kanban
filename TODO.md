# TODO — Large-project performance (450+ Done tasks)

## Phase 1 — Runtime: stop repeating full-board work
- [x] `src/state/workspace-state.ts`: file-identity cache for board/sessions/meta reads
- [x] `src/state/workspace-state.ts`: cached `detectGitRepositoryInfo` + repo path + invalidation
- [x] `src/server/workspace-registry.ts`: TTL cache for the `hasGitRepository` probe
- [x] `src/server/runtime-state-hub.ts`: skip unchanged `projects_updated` broadcasts
- [x] `src/server/runtime-state-hub.ts`: skip unchanged `workspace_state_updated` broadcasts

## Phase 2 — Browser: stop the render storm
- [x] `task-prompt.ts`: bound the measurement window in `clampTextWithInlineSuffix`
- [x] `board-card.tsx`: memoize + stable `onCardSelect` / `onEditTask` props
- [x] `board-column.tsx` / `column-context-panel.tsx`: stable handlers, collapsed = unmounted
- [x] `use-incremental-card-list.ts` + "Show N more" for very large columns
- [x] `kanban-board.tsx`: memoized `canLinkTasks` so dependency props stay stable

## Phase 3 — Responsiveness & lazy refresh
- [x] `use-workspace-sync.ts`: hydrate under `startTransition`
- [x] `use-project-navigation.ts`: `handleCancelProjectSwitch`
- [x] `project-switching-overlay.tsx`: spinner + project name + Cancel

## Phase 4 — Docs + validation
- [x] Update `STRUCTURE.md` (new files) and `AGENTS.md` (perf invariants)
- [x] `npm run typecheck`, `npm run web:typecheck`, biome on changed files
- [ ] Run `npm run test:fast` + `npm run web:test` (needs user go-ahead)
- [ ] Measure the reported projects again (done-count, switch time, click time)

## Future improvements
- [ ] Resolve task base refs against `origin/<baseRef>` (or warn) when the local branch is behind
      the remote: a stale local branch silently creates task worktrees on old commits
- [ ] Add a runtime-instance lock so two Kanban processes cannot share `~/.cline/kanban`
- [ ] Prune `~/.cline/kanban/task-worktree-state` records for permanently deleted cards
- [ ] Recover a broken worktree HEAD from `<gitCommonDir>/worktrees/<id>/HEAD` when the
      checkout's `.git` link is gone but the admin entry still exists
- [ ] Split `src/workspace/task-worktree.ts` (~860 lines) into creation, preservation and
      ignored-path mirroring modules
- [ ] Virtualize the Done column instead of incrementally mounting it
- [ ] Push per-project task counts as a small dedicated stream frame instead of rebuilding
      the whole `projects` array
- [ ] Move `detectGitRepositoryInfo` fully async (`spawn`) so it never blocks the loop
- [ ] Instrument render timings behind a debug flag (cards mounted, ms per render)
- [ ] Split `App.tsx` (1200+ lines) and `board-card.tsx` into smaller modules
- [ ] Split `cline-agent-chat-panel.tsx` (~450 lines) into layout + composer wiring pieces
- [ ] Add unit/integration tests for the memory pipeline (mock `runCompletion`)
- [ ] Extract the shared task settings cluster out of `task-create-dialog.tsx` and
      `task-inline-create-card.tsx` into one reusable component
- [ ] Let users reorder / hide action-row buttons
- [ ] Per-project (not just global) action prompt overrides
- [ ] Offer `delivery: "steer"` as a "nudge without interrupting" composer variant
- [ ] Show a composer hint while the agent owns the turn ("Enter interrupts and sends")
- [ ] Surface the interrupted turn in the transcript ("turn interrupted by reply")
- [ ] Split `src/cline-sdk/cline-task-session-service.ts` (~950 lines) into turn and
      lifecycle modules
- [ ] Cover the interrupt-then-send path in the web-ui chat panel tests

## Next task — auto-continue (agreed design, not started)
- [ ] Phase A: task-prompt closer (`KANBAN_STATUS: complete|partial|blocked`) — free, fixes the cause
- [ ] Phase B: `decideAutoContinue` pure module + tier-0 heuristics + `AutoContinueJudge` interface
      (provenance gate, plan-mode exclusion, abort/epoch cancel, checkpoint-stall detection,
      persistent nudge budget)
- [ ] Phase C: `SdkOneShotJudge` (default, uses the existing provider config)
- [ ] Phase D: OpenRouter decisions client (`POST /api/alpha/decisions`, `~typesafe/jev-latest`,
      `noul` questions, fail closed on `refusal`, `usage.cost` telemetry)
- [ ] Phase E: settings (default off) + card-visible auto-continue counter
