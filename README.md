# SmArt v1.0

A design studio for your own folder of pictures: greeting cards, banners, shop boards, posters and social pictures in 170 languages.

## What it does

- **Create**: 214 occasions in 10 groups (birthdays, anniversaries, festivals, remembrance days, business and more), for every age from kids to seniors, with dates for your country and state
- **Boards and cards**: shop and office boards for 105 kinds of business, visiting cards, ID cards, labels, 40 signs, wall calendars
- **Pictures**: search online by type (people, places, celebrities, characters, nature, objects, text, quotes, plain colours…), save them all into your folder, then work on them with 14 tools: background removal, 18 kinds of art, 33 camera effects, 5 picture styles, vector drawing, erase and retype, 3D views
- **Easy changes**: change a year, name, place or date once and it changes everywhere in the design
- **Sizes and files**: 91 sizes arranged automatically, all downloadable at once, as PNG, JPEG, WebP, AVIF, GIF, TIFF, BMP, ICO, PSD, PDF, SVG or video
- **Assistant**: ask in plain words, in any language. It works without an AI; with one it also talks freely, writes, translates, looks at pictures and paints new ones
- **Agent team**: a lead designer plans, hands work to eight specialists, checks the result and sends weak designs back
- **Yours**: files stay in your folder, menus in 19 languages, themes, widgets, side panels you can hide, easy mode with big buttons

## Quick start (Windows)

1. Install [Node.js 20 or newer](https://nodejs.org).
2. Press **Code → Download ZIP** on this page and unpack it.
3. Double-click `Start-SmArt.bat`.

SmArt opens at `http://localhost:4870`. Keep its small window open while you work.

Without Node.js the same file opens SmArt in simple mode: designing works, but saving straight into any folder, some photo sources and AI keys do not.

## Connect an AI (optional)

Ollama and LM Studio are found by themselves when they run. For the others, copy the settings file and add your key:

```powershell
Copy-Item .env.example .env
notepad .env
```

Keep `.env` to yourself: it holds your keys. Never share or upload it.

For Claude, a sign-in works instead of a key:

```powershell
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

## Configuration

| Setting | Where | What it does |
|---|---|---|
| Folder for your files | **My pictures → Change**, or `SMART_FOLDER` | Default: your own `Images`, `Pictures` or `Photos` folder beside the app if there is one, else `SmArt-Folder` |
| `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` | `.env` | Claude. Without a model name SmArt takes the newest Opus of the account |
| `ZAI_API_KEY`, `ZAI_MODEL`, `ZAI_IMAGE_MODEL`, `ZAI_BASE_URL` | `.env` | Z.ai for talking and for painting pictures |
| `OLLAMA_URL`, `OLLAMA_MODEL`, `LMSTUDIO_URL`, `LMSTUDIO_MODEL` | `.env` | Only if they are not at their usual address |
| `SD_URL` | `.env` | Stable Diffusion for painting, default `http://127.0.0.1:7860` |
| `AI_BASE_URL`, `AI_API_KEY`, `AI_MODEL`, `AI_IMAGES`, `AI_IMAGE_MODEL`, `AI_NAME` | `.env` | Any other AI with an OpenAI-style address |
| `PORT` or `--port` | `.env` or command | Default `4870`; the next free one is used if it is taken |
| Place, languages, business, theme, photo keys | **Settings** in the app | Kept in your browser; back them up under **Backup and help** |

## Troubleshooting

| What you see | What to do |
|---|---|
| "Node.js was not found" | Install Node.js 20 or newer, then start again |
| The page says the helper is not running | The small window was closed. Start `Start-SmArt.bat` again |
| "Z.ai did not accept the key" | Coding Plan keys and standard API keys are separate. For a Coding Plan key set `ZAI_BASE_URL` as shown in `.env.example` |
| Ollama or LM Studio is missing | Start it, load a model, then reload the page |
| Photo search says "too many searches" | Wait a minute, or add a free Pexels, Pixabay or Unsplash key in **Settings → Picture sources** |
| Letters look plain | Lettering comes from Google Fonts and needs internet the first time |
| A festival date looks wrong | Moon-based dates can differ by a day from your local almanac |

## More

- [Guides](docs/INDEX.md): how to use everything, AI and agents, API and MCP, how the code is built, tests, licences
- Tests: `npm test`

## Licence

[MIT](LICENSE), copyright (c) 2026 Vijay Prakash K. You may use, change and sell SmArt, including updates and forks, as long as the copyright and permission notice stays in every copy or substantial part.

Bundled parts from other makers keep their own licences: see [Licences](docs/Licences.md).
