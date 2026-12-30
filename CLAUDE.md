# SmArt: notes for coding agents

Zero-build web app plus a small Node helper. No framework, no bundler, no runtime npm dependencies.

## Commands

```powershell
node server.mjs                 # app + helper on http://localhost:4870
node server.mjs --mcp           # MCP server over stdin/stdout
npm test                        # helper tests, then browser tests (skipped without Playwright)
node tools/build-assets.mjs <packages-folder>   # rebuild icons, stickers, vendor files
```

## Layout

- `app/`: the whole app; must work by opening `app/index.html` directly, through the helper, on GitHub Pages and inside a sandboxed page
- `app/js/`: classic scripts that attach to `window.SmArt` (`S`), loaded in order by `app/index.html`: `data` → `core` → `engine` → `design` → `services` → `ui`
- `server.mjs`, `lib/ai.mjs`, `lib/mcp.mjs`: the helper: files, picture relay, AI, API, MCP
- `tests/`: `stand-ins.mjs` pretends to be the AI and MCP services

Read `docs/How-It-Is-Built.md` before changing the engine or the design builder.

## Rules

- A design is plain JSON. `spec` is the brief it was built from; building the same brief twice must give the same design, because restyling, resizing and translating compare the two and keep the person's own edits.
- Every edit goes through `S.App.change(label, fn)`, or Undo misses it.
- Use `S.fill(el, ...)` when children can be empty or lists; the browser's `append` prints `null`.
- Words on screen go through `S.t()`. Plain words, no emoji, no slogans.
- Never add inline scripts: the helper's page rules (CSP) refuse them. No `alert`, `confirm` or `prompt`: use `S.ask`, `S.askText`, `S.dialog`.
- The assistant may only run actions listed in `app/js/ui/actions.js`. Tools from added MCP servers ask the person first unless marked read-only.
- Never delete a person's files: the helper moves them to `_SmArt trash`.
- Keys live in `.env` and `smart.config.json`, both ignored by git. Never log or commit them. Do not put model names in code; the newest is looked up.
- `package.json` scripts must run on Windows: no `tee`, no shell tricks.
- New Google fonts go in `app/js/data/languages.js` with their real weights.
