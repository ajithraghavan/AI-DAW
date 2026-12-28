# Local Studio development

## Run the existing checkout

From the repository root, start Studio and the manual together.

```sh
npx turbo run dev --filter=@opendaw/app-studio --filter=@opendaw/manual
```

Open [Studio](http://localhost:8080/) in a regular Chrome window. The [manual](http://localhost:8080/manuals/)
uses a proxy to port 8081. Keep the terminal open and press Ctrl+C to stop both servers.
For Studio alone, use `npm run dev:studio`. Keep Studio on port 8080 so the hosted asset catalogues
allow requests. If Vite reports an outdated dependency on first load, wait for it to finish optimizing
dependencies and reload the page.

## Design and build plan

Use the existing Vite configuration and Turbo tasks. Without local certificates, Vite binds to localhost over HTTP.
If you set up certificates with `npm run cert`, use HTTPS instead. Browser projects belong to the exact origin,
so export important projects as bundles before switching protocols, hosts or ports.

For a fresh clone, install Node.js 23 or newer with npm, then install stable Rust using rustup.
The build uses stable Rust for the engine and nightly with Rust sources for the devices.
Binaryen's `wasm-opt` is optional.

```sh
rustup target add wasm32-unknown-unknown
rustup toolchain install nightly --component rust-src --target wasm32-unknown-unknown
npm ci
npm run build
```

Studio's production output is in `packages/app/studio/dist/`. Vite reloads edits in
`packages/app/studio/src/`. Rebuild after changing compiled workspace dependencies or box schemas.
For engine-only Rust changes, use `npm run build-wasm` and reload Studio.

## Portable engine tests

The render test used absolute paths on the original developer's computer. Resolve the checked-in
`test-files/probe/synthlib/hit.od` from the test directory and save the diagnostic WAV under
`packages/studio/core-wasm/.cache/neon-ab/`. Keep the original peak assertion and render settings.

The WASM tests import Studio core sources directly, so their TypeScript configuration includes core's
browser declarations. The fixtures use the shared audio buffer factory, current sample loader interface
and WebCLAP bundle type. Put assertion messages on Vitest's `expect` and fail explicitly if the MIDI
broadcast entry is missing.

Run `npx tsc --noEmit -p packages/studio/core-wasm` and `npm test`. Check that the render test
writes a mono 48 kHz WAV and that Git ignores the result.

## First feature

Create a branch with `git switch -c feature/my-first-change`. The [codebase overview](../introduction.md)
maps the packages. For interface changes, start in [the Studio UI](../packages/app/studio/src/ui/),
where `timeline/`, `devices/` and `mixer/` contain the corresponding panels. Project management
lives in [Studio core](../packages/studio/core/src/project/). The [Rust engine](../crates/engine/src/)
and [stock devices](../crates/stock-devices/) handle audio processing.

For a Studio UI change, run these focused checks from the root.

```sh
npx tsc --noEmit -p packages/app/studio
npx turbo run test --filter=@opendaw/app-studio
```

## Acceptance test

1. Run `npm run build` and `npm test` from the root.
2. Start the development servers. Open Studio and choose **New Project**. Dismiss the tour if shown.
3. Choose **Add audio track**. Undo the edit, confirm the track disappears and add it again.
4. Click **Play** and check that the position advances. Click **Stop** and check that it stays still.
5. Save with Cmd+S on macOS or Ctrl+S on Windows and Linux. Reload the dashboard and reopen the
   saved project. Check that the audio track is still there.
6. Open the manual through Studio's port and check that the help page loads.

## Starting your own repository

Review `git status --short` and `git remote -v` before publishing. The original clone points
`origin` at openDAW. Once you have an empty repository of your own, you can keep the original as
`upstream` and preserve the project history. Replace the example URL with your repository URL.

```sh
git remote rename origin upstream
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPO.git
git remote -v
```

After verifying the destination and reviewing your commits, `git push -u origin main` publishes the
local main branch. Uncommitted changes stay local. Review the [license](../LICENSE) and
[contribution instructions](../AGENTS.md) before sharing changes.
