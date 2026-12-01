# TODO — Action row fill + editable action prompts

## Phase 1 — Runtime config + contract
- [x] `projectMemoryPromptTemplate` / `clineRulesPromptTemplate` (+ defaults) in `runtime-config.ts`
- [x] api-contract response/save schemas + `agent-registry.ts` response
- [x] Update `test/runtime/config/runtime-config.test.ts` save() call sites + add persistence test

## Phase 2 — Web UI prompt plumbing
- [x] Shared `prompts/prompt-template.ts` helpers + refactor git builder
- [x] Knowledge prompt builder takes templates + `{{repo_path}}` / `{{memory_path}}`
- [x] Thread templates: card-detail-view -> panels -> action row

## Phase 3 — Settings UI
- [x] Rename "Git Prompts" -> "Action Prompts" (nav id, label, icon, copy)
- [x] 4 variants in the dropdown with per-variant placeholder + variables
- [x] Draft state, reset-to-default, unsaved detection, save payload
- [x] `use-runtime-config.ts` / `runtime-config-query.ts` save types

## Phase 4 — Flex row
- [x] Buttons grow to fill the row with equal leftover space

## Phase 5 — Validation + docs
- [x] Update config fixtures in web/runtime tests
- [x] `npm run typecheck`, `npm run web:typecheck`, biome
- [x] STRUCTURE.md / AGENTS.md / README notes
- [ ] Run `npm run test:fast` + `npm run web:test` (needs user go-ahead)

## Future improvements
- [ ] Let users reorder / hide action-row buttons
- [ ] Per-project (not just global) action prompt overrides

## Next task — auto-continue (agreed design, not started)
- [ ] Phase A: task-prompt closer (`KANBAN_STATUS: complete|partial|blocked`) — free, fixes the cause
- [ ] Phase B: `decideAutoContinue` pure module + tier-0 heuristics + `AutoContinueJudge` interface
      (provenance gate, plan-mode exclusion, abort/epoch cancel, checkpoint-stall detection,
      persistent nudge budget)
- [ ] Phase C: `SdkOneShotJudge` (default, uses the existing provider config)
- [ ] Phase D: OpenRouter decisions client (`POST /api/alpha/decisions`, `~typesafe/jev-latest`,
      `noul` questions, fail closed on `refusal`, `usage.cost` telemetry)
- [ ] Phase E: settings (default off) + card-visible auto-continue counter
