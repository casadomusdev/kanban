# TODO — chat performance & memory

## Phase 1 — Reduce re-render / GC pressure
- [x] Coalesce `task_chat_message` broadcasts in `src/server/runtime-state-hub.ts`
- [x] Batch client chat-delta notifications in the chat message store (microtask)
- [x] Replace per-delta `JSON.stringify(meta)` equality with shallow compare

## Phase 2 — Remove chat from top-level App store (memory + re-renders)
- [x] Add `web-ui/src/runtime/task-chat-messages.ts` shared helpers
- [x] Add `web-ui/src/stores/chat-message-store.ts` (subscribe-only retention, cap)
- [x] Extract reducer to `runtime-state-stream-reducer.ts`; drop chat state
- [x] Feed websocket chat events into the store, not the reducer
- [x] Update `useProjectNavigation` + `App.tsx` wiring
- [x] Update `CardDetailView` and `useHomeSidebarAgentPanel` to `useTaskChatStream`
- [x] Remove unused `selectLatestTaskChatMessageForTask` / `selectTaskChatMessagesForTask`

## Phase 3 — Render performance
- [x] Virtualize chat list with `react-virtuoso` (jsdom-safe fallback)
- [x] `React.memo` message item + markdown content

## Phase 4 — Server-side retention bounds
- [x] LRU-cap `hydratedMessagesByTaskId`
- [x] Trim idle/completed task messages in `InMemoryClineMessageRepository`

## Phase 5 — Tests & docs
- [x] Add unit tests for chat message helpers and store retention rules
- [ ] Run web typecheck + web tests + runtime typecheck (blocked locally: no `node_modules`)
- [x] Update `docs/architecture.md` and add `STRUCTURE.md`

## Future improvements
- [ ] **Capture discarded messages**: once the per-project auto-memory feature
      is built, persist/forward messages that are currently dropped by the
      client retention cap, idle server-side trimming, or home-session rotation,
      so no history is lost.
- [ ] Cache `sessionHost.list()` results / maintain a sessionId→taskId index to
      avoid listing all SDK sessions on persisted history reads.
