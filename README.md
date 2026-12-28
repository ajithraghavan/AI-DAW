# AI DAW

An agentic digital audio workstation that runs in the browser. Ask for a change in the chat panel, and the built-in AI
agent does the work in your open project.

> **Status:** early development. The in-app agent is not available yet. See the [roadmap](plans/agentic-daw-todo.md).

## Built on openDAW

AI DAW is a modified version of [openDAW](https://github.com/andremichelle/openDAW) by André Michelle and contributors,
modified since December 2026. It is an independent project, not affiliated with or endorsed by openDAW.

## Planned

- Chat panel with an agent that edits the open project
- One undo step for each request
- Choice of AI models through OpenRouter

## Run it locally

Requires Node.js 23 or newer and Rust. See the [development guide](plans/local-studio-development.md) for the Rust setup.

```sh
npm ci
npm run build
npm run dev:studio
```

Then open http://localhost:8080.

## License

[AGPL v3 or later](LICENSE). Original work © 2025 André Michelle. Modifications © 2026 AI DAW contributors.
