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

No test needs a key or the internet: `tests/stand-ins.mjs` pretends to be the AI, the picture maker and an MCP server.

| File | What it checks |
|---|---|
| `tests/helper.test.mjs` | Saving, reading and trashing files; using your own picture folder beside the app; refusing everything outside the folder and every stranger; Claude, other AIs and picture makers; API and MCP in both directions |
| `tests/app.test.mjs` | Editing, undo, looks, sizes, saving and reopening; the assistant with and without an AI; all 214 occasions; the names of days and a 12-page calendar; every file type; cut-out, art and camera effects; sets of pictures by name; phone, dark theme, right-to-left menus |

## Also checked by hand and by random testers

- Editor by mouse and keyboard, sharing with other apps, added tools with their permission question
- 33 combinations of file type and colour kind, opened again by other programs
- Festival dates against 59 published ones; wall calendars in 14 languages
- Every occasion asked for by name in three ways
- Seventeen random testers, about 6,800 clicks, keys and drags on desktop, phone and right-to-left menus

## Not tested, or only in part

- Live answers of some picture sites; their readers were checked with answers saved earlier
- Real AI accounts: only the stand-ins
- Printing on paper, and exact brand colours in CMYK
- Safari and Firefox
- Menu words, greetings and festival names by native speakers
