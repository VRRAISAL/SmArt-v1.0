# How it is built

Plain HTML, CSS and JavaScript without a build step, so the app opens by double-click, from the helper, from GitHub Pages or inside a sandboxed page. Scripts attach to one object, `window.SmArt`, written `S` in the code.

## Parts

| Folder | What it does |
|---|---|
| `app/js/data` | Languages, phrases, places and holidays, occasions, messages, quotes, sizes, businesses, photography types, icons, stickers, flags |
| `app/js/core` | Small helpers: colour, storage, repeatable randomness, building page elements |
| `app/js/engine` | Lettering, drawings, rendering, 3D views, cut-out, effects, tracing, file writers |
| `app/js/design` | Looks, scenes, layouts, the design builder, boards, lettering art, the checker |
| `app/js/services` | Calendar, folder, picture search, AI, Google Drive, Markdown, the assistant's mind and the agent team, API and MCP jobs |
| `app/js/ui` | Page, side panels, dialogs, settings, easy mode |
| `app/vendor` | QR codes, the cut-out model, the Anthropic SDK; loaded only when needed |
| `server.mjs`, `lib` | The helper program |

## A design

A design is a JSON object:

```json
{
  "w": 1080, "h": 1080, "name": "Diwali - Ravi",
  "bg": { "color": "#fff4da" },
  "layers": [{ "id": "title", "kind": "text", "text": "Happy Diwali {year}", "lang": "en", "x": 90, "y": 120, "w": 900, "h": 260, "size": 140, "font": "Anton" }],
  "fields": { "year": "2027" },
  "out": { "id": "a4", "w": 210, "h": 297, "unit": "mm" },
  "spec": { "occ": "diwali", "lang": "en", "seed": 138, "content": { "name": "Ravi" } }
}
```

- Layer kinds: `text`, `image`, `shape`, `glyph`, `sticker`, `art`, `flag`, `qr`, `paths`
- `spec` is the brief. `S.Design.build(spec)` always gives the same result for the same brief
- Restyling, resizing and translating build the design twice, with the old and the new brief, and carry over what the person changed (`S.Design.merge`)
- `out` is the real size, so a board stays 10 × 4 ft when it is opened again
- After building, `S.Check.lost` counts letters that sit on flowers, balls or lamps; if there are any, the words get a smaller, calmer space

Saved designs (`.smart.json`) hold their pictures too, so one file is enough.

## Adding things

| To add | Edit |
|---|---|
| An occasion | One line in `app/js/data/occasions.js`; its look is one of `app/js/design/looks.js` |
| A greeting or message | `app/js/data/phrases.js`, `messages.js`, `messages-more.js` |
| The name of a festival or national day in a language, and who keeps it | `app/js/data/day-names.js` |
| A national or state day | The country's or state's line in `app/js/data/places.js` |
| A language | `app/js/data/languages.js`, with a Google font for its script |
| Words on the menus | `app/js/data/ui-text.js`: every language has the same order |
| A size | One line in `app/js/data/sizes.js` |
| A business | One line in `app/js/data/business.js` |
| A background | A function in `app/js/design/scenes.js` that returns the layers and the free area for words |
| A picture source | An entry in `SOURCES` in `app/js/services/search.js`, and its picture host in `PICTURE_HOSTS` in `server.mjs` |
| Something the assistant can do | An action in `app/js/ui/actions.js` and a line in the list in `app/js/services/agents.js` |

Moon-based festival dates from 2026 to 2040 come from `tools/build-festival-dates.py`. Which days a calendar prints, and which one leads a month's page, is decided in `app/js/services/calendar.js`.

## The helper

`server.mjs` listens on this computer only. It refuses other websites, other host names, paths that leave the chosen folder and picture addresses outside a fixed list. The page gets a new token at every start. Deleted files move to `_SmArt trash`. The AI keys stay in the helper.
