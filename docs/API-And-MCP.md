# API and MCP

Open **Settings → API and MCP**. Everything here is off until you switch it on, works only on this computer, and needs the key shown there.

## Let other apps use SmArt

MCP is the common way for AI apps to use tools. SmArt offers six:

| Tool | What it does |
|---|---|
| `smart_make` | Makes a design from a plain request and returns a picture of it |
| `smart_change` | Changes the open design |
| `smart_look` | Returns the open design and its texts |
| `smart_save` | Saves it to your folder in the given type and sizes |
| `smart_search_pictures` | Searches pictures by type, and saves them if asked |
| `smart_list` | Lists occasions, languages, sizes, businesses, styles, photography types or files |

### Apps that start a program

```json
{
  "mcpServers": {
    "smart": { "command": "node", "args": ["C:\\SmArt\\server.mjs", "--mcp"] }
  }
}
```

The settings page shows these lines ready to copy. If SmArt is already open with sharing switched on, that window does the work. Otherwise a new window opens at the first request.

### Apps that use an address

- Address: `http://localhost:4870/mcp`
- Header: `Authorization: Bearer <key>`

### Plain API

```powershell
$key = "<key from Settings>"
Invoke-RestMethod http://localhost:4870/api/v1/run -Method Post -ContentType "application/json" `
  -Headers @{ Authorization = "Bearer $key" } -Body '{"request":"Diwali card in Telugu"}'
```

The answer holds `text`, `image` (PNG in base64) and `bad` when it did not work. Send `{"tool":"smart_save","input":{"format":"pdf","sizes":["a4"]}}` to use a named tool, or `{"actions":[...]}` for exact steps; the actions are listed in `app/js/ui/actions.js`.

SmArt's window must stay open, because it does the drawing.

## Give the assistant more tools

Add an MCP server with its name, address and key. Addresses must start with `https://`, or `http://localhost` for a tool on this computer. The assistant then sees its tools. Before any tool that can change something, SmArt shows what would be sent and asks **Allow once**. Results are treated as information, never as instructions.
