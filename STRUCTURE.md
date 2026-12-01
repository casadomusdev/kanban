# Project Structure

Kanban is a local runtime plus web UI that runs coding agents in isolated git
worktrees, one per task card. The CLI starts an HTTP/tRPC server, terminal (PTY)
sessions for each agent, and serves the built React UI.

## Top level

```
kanban/
├── src/                 runtime (Node/TypeScript, ESM)
├── web-ui/              React + Tailwind UI served by the runtime
├── packages/desktop/    Electron shell that launches the runtime as a subprocess
├── packages/shared/     shared workspace package
├── test/                vitest suites (runtime, integration, utilities)
├── scripts/             build / dev / dogfood launchers
├── docs/                published documentation sources
├── grit/                custom lint rules used by biome
├── man/                 CLI man page
├── .plan/               historical design + investigation notes
├── AGENTS.md            coding rules and tribal knowledge
├── DEVELOPMENT.md       contributor workflows (dev, build, tests, provisioning)
├── STRUCTURE.md         this file
└── biome.json, tsconfig*.json, vitest.config.ts
```

## `src/`

```
src/
├── cli.ts                        entrypoint: argument parsing, server startup, update checks
├── index.ts                      library exports
├── commands/                     `kanban task ...` command implementations
├── config/
│   ├── runtime-config.ts         global + project config persistence
│   ├── project-worktree-config.ts project worktree setup command read/normalize
│   └── shortcut-utils.ts         shortcut comparison helpers shared with web-ui
├── core/
│   ├── api-contract.ts           zod schemas + types for every tRPC/HTTP payload
│   ├── api-validation.ts         request parsers built on the contract
│   ├── agent-catalog.ts          supported CLI agents and launch support
│   ├── process-termination.ts    timeout-safe child process termination
│   ├── runtime-endpoint.ts       host/port/TLS resolution
│   ├── runtime-logger.ts         centralized warning channel (`reportRuntimeWarning`)
│   └── ...                       git env, shell quoting, board mutations, ids
├── cline-sdk/                    boundary layer over @clinebot/core (native Cline agent)
├── fs/                           atomic/locked file system helpers
├── prompts/                      sidebar agent system prompt
├── projects/                     project detection/index helpers
├── security/                     passcode + internal token management
├── server/                       HTTP server, workspace registry, state hub, shutdown coordinator
├── state/                        workspace index, board, session persistence
├── telemetry/                    Sentry (runtime) and PostHog config plumbing
├── terminal/                     PTY sessions, agent adapters, hooks, workspace trust
├── trpc/                         tRPC routers (runtime, workspace, projects, hooks)
├── update/                       version checks and self-update
└── workspace/                    git + worktree domain logic (see below)
```

## `src/workspace/` — worktree domain

```
src/workspace/
├── task-worktree.ts              orchestration: create/ensure/delete worktrees, provisioning, setup command
├── task-worktree-patch.ts        patch capture/restore for trashed task worktrees
├── worktree-dependency-mirror.ts syncs ignored paths from the base checkout, reports results
├── worktree-materializer.ts      symlink -> reflink -> hardlink -> bounded copy fallback chain
├── ignored-paths.ts              ignored path discovery (gitignore + global excludes) and classification
├── managed-excludes.ts           keeps symlinked ignored roots ignored via `.git/info/exclude`
├── worktree-build-detection.ts   Turbopack/Next packages that need cloned dependencies
├── worktree-setup-command.ts     lockfile-based command suggestion + timed execution in the worktree
├── task-worktree-path.ts         worktree path naming/normalization
├── git-utils.ts                  git subprocess helpers
├── git-sync.ts                   fetch/pull/push helpers
├── git-history.ts                commit log / diff queries
├── git-clone.ts                  clone + repo initialization
├── get-workspace-changes.ts      working tree diff collection
├── search-workspace-files.ts     file search
├── turn-checkpoints.ts           per-turn checkpoint refs
├── initialize-repo.ts            git init + initial commit
└── path-sandbox.ts               path containment checks
```

### Task worktree data flow

1. tRPC `workspace.ensureWorktree` → `ensureTaskWorktreeIfDoesntExist`.
2. `git worktree add --detach <path> <baseCommit>` creates the worktree.
3. `runWorktreeSetup` provisions it:
   - `syncIgnoredPathsIntoWorktree` lists ignored roots in the base checkout,
     classifies them (dependency / build output / file) and materializes what is
     safe to share.
   - If `<repo>/.cline/kanban/config.json` has a `worktreeSetupCommand`, it runs
     inside the new worktree with a timeout and dependency directories are left
     for it to install.
4. Problems surface as the ensure response `warning` (a UI toast) and through
   `reportRuntimeWarning`.

## `web-ui/`

```
web-ui/src/
├── App.tsx                       board shell, routing, shortcut handling
├── components/
│   ├── ui/                       design-system primitives (button, dialog, tooltip, kbd, spinner, cn)
│   ├── shared/                   reusable sections (cline setup, account, project worktree setup)
│   ├── detail-panels/            task detail chat/terminal panels
│   └── *.tsx                     board, cards, dialogs, git history views
├── hooks/                        stateful domain hooks (task sessions, settings, git actions)
├── runtime/                      tRPC client + runtime config/workspace query helpers
├── terminal/                     xterm integration and terminal registry
├── resize/                       layout customization persistence
├── telemetry/                    PostHog events
└── utils/                        formatting, path display, react-use re-exports
```

## `test/`

```
test/
├── runtime/       unit tests (workspace, terminal, config, trpc, cline-sdk)
├── integration/   real git/server flows (worktree, workspace state, shutdown, CLI)
└── utilities/     temp dirs, git env, fixtures
```

Worktree coverage lives in `test/integration/task-worktree.integration.test.ts`
(global excludes, build output isolation, Turbopack cloning, patch restore) and
`test/runtime/{ignored-paths,worktree-materializer,worktree-build-detection,worktree-setup-command}.test.ts`.

## Configuration

- Runtime config: `~/.cline/kanban/config.json` (agent, autonomy, notifications,
  git prompt templates).
- Project config: `<repo>/.cline/kanban/config.json` (script shortcuts,
  `worktreeSetupCommand`).
- Task worktrees: `~/.cline/worktrees/<taskId>/<repo>`.
- Trashed task patches: `~/.cline/kanban/trashed-task-patches/`.

Environment variables of note: `KANBAN_RUNTIME_PORT`, `KANBAN_RUNTIME_HOST`,
`POSTHOG_KEY` / `POSTHOG_HOST` (build time), and the hook transport variables
`KANBAN_HOOK_TASK_ID`, `KANBAN_HOOK_WORKSPACE_ID`, `KANBAN_HOOK_PORT`.
