# TODO — Task action row

## Phase 1 — Prompt builders + hook (done)
- [x] `web-ui/src/agent-actions/task-knowledge-prompts.ts` (memory + .clinerules prompts)
- [x] `web-ui/src/agent-actions/task-knowledge-prompts.test.ts`
- [x] `web-ui/src/hooks/use-task-knowledge-action.ts` (send + pending state)

## Phase 2 — Shared action row (done)
- [x] `web-ui/src/components/detail-panels/task-action-row.tsx`
- [x] Use the row in `cline-agent-chat-panel.tsx`
- [x] Use the row in `agent-terminal-panel.tsx`
- [x] `showMoveToTrash` -> `showActionRow`; always render, disable when unusable

## Phase 3 — Ungate prompts (done)
- [x] Drop review/changed-files gating in the panel controller
- [x] Remove the Review-only guard in `use-git-actions.ts`
- [x] Wire `projectRepoPath` + `onSendTaskPrompt` through `card-detail-view.tsx` / `App.tsx`

## Phase 4 — Validation + docs (done)
- [x] Update `cline-agent-chat-panel.test.tsx` + `use-cline-chat-panel-controller.test.tsx`
- [x] `npm run web:typecheck` + `npm run typecheck` + biome on changed files
- [x] STRUCTURE.md / AGENTS.md updates
- [ ] Run `npm run web:test` (needs user go-ahead)

## Future improvements
- [ ] Split `cline-agent-chat-panel.tsx` (~450 lines) into layout + composer wiring pieces
- [ ] Same action row for backlog cards once they get a worktree/session
- [ ] Make the memory/.clinerules prompt templates user-editable in Settings
- [ ] Detect commits/PRs made from the CLI to enable smarter action hints
- [ ] More action-row candidates: "Fix with agent" from review comments, "Re-run last prompt"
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

