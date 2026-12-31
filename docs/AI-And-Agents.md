# AI and agents

## Without an AI

The assistant works offline and free. It understands requests such as:

- "Diwali card in Telugu for Lakshmi Stores with 20% off"
- "change the year to 2028", "make it gold", "translate to Hindi"
- "find photos of the Taj Mahal", "quote images about success"
- "search Google for lotus pictures", "find rangoli videos on Bing", "search all my engines for kolam designs"
- "shop board for a bakery named Sweet Corner 10x4 feet"
- "download all sizes", "save as PDF"

## With an AI

Free conversation in any language, new messages and captions, translation of your own words, an honest opinion on a design, reading a visiting card from a photo, and answers from the web where the AI allows it.

| AI | How to connect | Looks at pictures | Searches the web |
|---|---|---|---|
| Claude | `ANTHROPIC_API_KEY` in `.env`, or `ant auth login` | Yes | Yes |
| Z.ai | `ZAI_API_KEY` in `.env` | Depends on the model | Yes |
| Ollama, LM Studio | Start it; SmArt finds it | Depends on the model | No |
| Any other | `AI_BASE_URL`, `AI_MODEL`, `AI_API_KEY` in `.env` | If `AI_IMAGES=yes` | No |

Choose between them under **Settings → AI**, where you can also pick the model and press **Test it**. Restart SmArt after changing `.env`.

With Claude, SmArt switches on automatic fallback: if a safety check stops a request, Anthropic's service may answer it with another Claude model. The newest Opus models need an account with 30-day data retention; if yours has none, put another model in `ANTHROPIC_MODEL`.

## Painting pictures from words

The brush button in the assistant, or `/paint` and a description. Choose one of five styles (normal, professional, cinematic, 3D, vector), a kind of photography and a shape. It needs a picture maker: a Z.ai key, Stable Diffusion with its API switched on, or another service with `AI_IMAGE_MODEL`. Without one, SmArt builds an editable design from your words instead.

## The agent team

Ready-made jobs such as **Next 5 festivals for my shop** are done by a team you can watch working:

| Agent | Job |
|---|---|
| Lead designer | Reads the request, plans, hands out the work, reviews every design and sends weak ones back |
| Planner | Chooses occasions, languages and sizes |
| Copywriter | Picks or writes the messages |
| Translator | Puts them into each language |
| Art director | Tries several looks for each design and keeps the best |
| Photo editor | Cuts out and improves the photos |
| Quality checker | Contrast, cut-off words, overlaps, sharpness; repairs what it can |
| Size fixer | Arranges every design for every size |
| Publisher | Saves everything in your folder |

Planning, checking, sizing and saving work without an AI. With one, the lead writes a brief, the copywriter and translator write new text, and the lead looks at the finished picture.

## What is sent where

- Your photos, designs and folder stay on your computer
- Words you type go to the AI you chose, together with the texts of the open design
- A picture is sent only when you attach one, ask for an opinion or ask to read a card
- Keys in `.env` are read by the helper only; the page never sees them
- The assistant can only run the actions built into SmArt
