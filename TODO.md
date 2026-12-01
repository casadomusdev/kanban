# TODO

Implementation for worktree dependency provisioning is complete. See
`DEVELOPMENT.md` ("Task worktree provisioning") and `STRUCTURE.md`.

## Follow-ups

- `src/workspace/task-worktree.ts` is still ~490 lines: move `resolveTaskCwd` /
  `getTaskWorkspaceInfo` / `getTaskWorkspacePathInfo` into a `task-worktree-info.ts`
  and the create/prune helpers into a `task-worktree-create.ts`.
- `worktree.reprovision` mutation + a "Re-provision dependencies" action on the
  task that re-runs mirroring and the configured setup command.
- Structured dependency status per task (`linked` / `cloned` / `installing` /
  `missing`) instead of only the ensure-time warning.
- Stream setup command output into the task terminal so long installs are
  observable instead of just timing out.
- Offer a one-click "use suggested setup command" action when the warning
  reports that the base checkout has no dependencies (`detectWorktreeSetupCommand`
  already returns the suggestion).
- Optionally run the agent while provisioning is still in progress, gated by a
  setting (current behavior waits for the setup command).
