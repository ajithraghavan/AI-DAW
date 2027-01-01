# AI DAW

Goal: a DAW built on openDAW, with an AI agent inside the app. The user asks in a chat panel, and the agent does the
work in the open project.

Chat panel → agent loop (browser) → our backend → OpenRouter
Agent loop → agent tools → open project

## Decisions

- Build a very simple working agent first, then improve it
- API key: our backend first, the user's own key later
- Models: OpenRouter first. The user types the model ID for now, a dropdown comes later. The model must support tool calling
- Chat panel: left side by default, configurable later
- The agent loop runs in the browser, because the tools need the open project
- The agent may compose and suggest musical ideas, but later. The first version keeps the current rules in `AgentTexts.ts`

## 1. Enter returns to the start

- [x] Add a `position-home` shortcut on Enter and Numpad Enter that calls `engine.setPosition(0)`
- [x] Do nothing while a dialog is open, on the Sample Editor page, or while recording or counting in
- [x] Test in the browser, including text fields and the automation curve input

Done when: Enter moves the playhead to the start, and every existing use of Enter still works.

Both keys have separate bindings in Preferences and share one action. The shortcut checks whether it can run
before cancelling the browser's default action. Editors keep Enter when opening a value input.

In Chromium, both keys returned the playhead from bar 5 to bar 1. Playback continued after seeking.
Neither key moved the playhead during count-in or recording, in the Sample Editor, or with a dialog open.
Text entry, Spotlight, button activation, and editing an automation point and curve all worked without seeking.

## 2. Simple working agent

- [ ] Tools: move the code behind `get_context`, `get_api` and `run_script` from `AgentConnection.ts` into
  `AgentTools.ts`. Connect Agent keeps working
- [ ] Backend: one streaming endpoint that forwards requests to OpenRouter and keeps the key on the server
- [ ] Agent loop: send the request, run the tool calls, return the results, repeat until done, with a step limit
- [ ] Undo: the app makes each request one undo step
- [ ] Chat panel on the left: model ID field, messages, input, tool steps, stop button, errors

Done when: "Rename and colour all drum tracks" works from the panel, and one undo reverses it.

## 3. Before other people use it

- [ ] Sign-in, rate limits and spending limits on the backend
- [ ] Limit which model IDs the backend accepts, since our key pays for them
- [ ] Tell users that project data is sent to the AI provider
- [ ] Replace openDAW's name and logo in the app with AI DAW, keep the credit and license notices
- [ ] Link to the source code from the app, as the AGPL requires

## 4. Later

- [ ] Let the agent compose and suggest musical ideas
- [ ] Model dropdown
- [ ] User's own API key
- [ ] Configurable panel position
- [ ] Saved chat history
- [ ] Preview and approve changes
- [ ] Let the agent render, measure and correct its results

## Done
