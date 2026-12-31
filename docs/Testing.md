# Testing

## Run the tests

```powershell
npm test
```

The helper tests need nothing but Node.js. The browser tests also need Playwright and are skipped without it:

```powershell
npm install --no-save playwright
npx playwright install chromium
npm test
```

No test needs a key or the internet: `tests/stand-ins.mjs` pretends to be the AI, the picture maker and an MCP server, `tests/fake-net.mjs` and `tests/small-web.mjs` are small made-up webs.

| File | What it checks |
|---|---|
| `tests/helper.test.mjs` | Saving, reading and trashing files; your own picture folder; a folder whose drive is away at the start or later; refusing everything outside the folder and every stranger; pictures from any public website and none from this computer or its network; Brave and SearXNG; Claude, other AIs and picture makers; API and MCP in both directions |
| `tests/app.test.mjs` | Editing, undo, looks, sizes, saving and reopening; the assistant with and without an AI; all 214 occasions; the names of days and a 12-page calendar; every file type; cut-out, art and camera effects; phone, dark theme, right-to-left menus; internet that answers late or never; picture sites that are busy; web search with every engine, and pictures that come back by pasting, dragging or address |
| `tests/desktop.test.mjs` | The Windows program: locked-in window, downloads, printing, restart, a busy port, other AI apps, its own check, that it contacts nobody but Google Fonts when it opens, and the small browser: taking pictures out of pages, and that those pages reach nothing of SmArt |
| `tests/windows-install.ps1` | Installing, both shortcuts, opening your folder by itself, installing over a running SmArt, pictures on a drive that is away for a while or gets another letter, removing it without touching pictures |

Before a version is published, GitHub builds the installer and runs all of this on a real Windows computer.

## Also checked by hand and by random testers

- Editor by mouse and keyboard, sharing with other apps, added tools with their permission question
- 33 combinations of file type and colour kind, opened again by other programs
- Festival dates against 59 published ones; wall calendars in 14 languages
- Every occasion asked for by name in three ways, and 59 everyday requests
- Seventeen random testers, about 6,800 clicks, keys and drags on desktop, phone and right-to-left menus

## Not tested, or only in part

- Real AI accounts: only the stand-ins
- The real search engines: tried by hand; some ask first whether a person is there. **Check this computer** opens each one once and says how it answers
- Printing on paper, and exact brand colours in CMYK
- Safari and Firefox
- Menu words, greetings and festival names by native speakers
