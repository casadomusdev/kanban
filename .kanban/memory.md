# Project Memory

## Session usage & cost

- The Cline SDK's `usage` agent event carries per-call deltas (`inputTokens`, `outputTokens`,
  `cost`) **and** cumulative session totals (`totalInputTokens`, `totalOutputTokens`,
  `totalCacheReadTokens`, `totalCacheWriteTokens`, `totalCost`). Context size = per-call
  `inputTokens`; session cost = `totalCost`. See `buildUsageSummaryPatch` in
  `src/cline-sdk/cline-event-adapter.ts`.
- Kanban never computes cost from a pricing table. `usage.totalCostUsd` stays `null` when the
  provider reports none, and `ClineChatCostIndicator` hides entirely rather than showing `$0.00`
  (sub-cent spend renders as `<$0.01`).

## web-ui styling

- `web-ui/src/components/ui/cn.ts` is a plain `join`, **not** `tailwind-merge`: conflicting
  utilities resolve by stylesheet order, not class order. Never override a `Button` `size` preset
  with same-property classes (e.g. `px-*`); omit the conflicting class or pass no preset instead.

## Git & tooling

- `git rebase --continue` / cherry-pick continuation hangs waiting on an editor for the commit
  message. Always run `GIT_EDITOR=true git rebase --continue`. Plain `git commit -m` is unaffected.
- The husky pre-commit hook runs `npm run test:fast` and can fail with a spurious
  `.git/worktrees/<name>/index.lock` created by its own subprocesses. Verify no git process is
  live, then simply retry — the lock is transient, not stale.
