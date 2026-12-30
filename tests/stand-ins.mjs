/* Pretend services for the tests: an AI in both common formats, a picture maker and an MCP tool server.
   Nothing here talks to the internet, so the tests need no keys and cost nothing. */
import http from 'node:http';

const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFUlEQVR4nGP4z8DwHx9mGFIK8EkCAPkTP8Ecz2ZDAAAAAElFTkSuQmCC';
const block = a => '\n\n```smart\n' + JSON.stringify(a) + '\n```';
/* What the pretend AI says. It reads only the person's last message. */
function reply(text) {
  if (/Results from the tools/.test(text)) return 'The tool says ' + ((/Numbers\/add: (\S+)/.exec(text) || [])[1] || 'nothing') + '.';
  if (/add 40 and 2/i.test(text)) return 'Let me work that out.' + block([{ do: 'mcp', server: 'Numbers', tool: 'add', input: { a: 40, b: 2 } }]);
  if (/JSON array of (\d+) strings/.test(text)) return JSON.stringify(JSON.parse(text.slice(text.lastIndexOf('\n[') + 1)).map(t => 'T:' + t));
  if (/JSON/.test(text)) return '{"brief":"Warm and bright","tone":"warm, bright, clear"}';
  if (/farewell/i.test(text)) return '**Here is your card.** I left the date for you to fill in.' + block([{ do: 'design', occ: 'farewell', lang: 'en', name: 'Imran', message: 'Thank you for ten good years.' }]);
  return 'Hello from the pretend AI.';
}
const read = async req => { const b = []; for await (const c of req) b.push(c); const t = Buffer.concat(b).toString('utf8'); try { return JSON.parse(t); } catch (e) { return t; } };
const words = m => (typeof m.content === 'string' ? m.content : m.content.filter(x => x.type === 'text').map(x => x.text).join('\n'));

export async function standIns() {
  const seen = [], server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x'), body = await read(req), json = (o, s = 200) => { res.writeHead(s, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); }; seen.push({ path: url.pathname, method: req.method, headers: req.headers, body });
    if (url.pathname === '/v1/models') return json({ data: [{ type: 'model', id: 'pretend-1', display_name: 'Pretend 1', created_at: '2026-01-01T00:00:00Z' }], has_more: false, first_id: 'pretend-1', last_id: 'pretend-1' });
    if (url.pathname === '/v1/chat/completions') { if (req.headers.authorization !== 'Bearer test-key') return json({ error: { message: 'bad key' } }, 401); const t = reply(words(body.messages[body.messages.length - 1])); res.writeHead(200, { 'content-type': 'text/event-stream' }); for (const p of t.match(/[\s\S]{1,17}/g)) { res.write('data: ' + JSON.stringify({ choices: [{ delta: { content: p } }] }) + '\n\n'); await new Promise(r => setTimeout(r, 4)); } res.write('data: ' + JSON.stringify({ choices: [{ delta: {}, finish_reason: 'stop' }] }) + '\n\ndata: [DONE]\n\n'); return res.end(); }
    if (url.pathname === '/v1/images/generations') return json({ data: [{ b64_json: PNG }] });
    if (url.pathname === '/v1/messages') {
      if (![req.headers['x-api-key'], (req.headers.authorization || '').replace('Bearer ', '')].includes('test-key')) return json({ type: 'error', error: { type: 'authentication_error', message: 'invalid x-api-key' } }, 401); const t = reply(words(body.messages[body.messages.length - 1])), ev = (type, o) => res.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...o })}\n\n`); res.writeHead(200, { 'content-type': 'text/event-stream' });
      ev('message_start', { message: { id: 'msg_1', type: 'message', role: 'assistant', model: body.model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 9, output_tokens: 1 } } }); ev('content_block_start', { index: 0, content_block: { type: 'text', text: '' } }); for (const p of t.match(/[\s\S]{1,23}/g)) ev('content_block_delta', { index: 0, delta: { type: 'text_delta', text: p } }); ev('content_block_stop', { index: 0 }); ev('message_delta', { delta: { stop_reason: 'end_turn', stop_sequence: null }, usage: { output_tokens: 20 } }); ev('message_stop', {}); return res.end();
    }
    if (url.pathname === '/tools') {                                       // an MCP server with one safe tool and one that changes something
      const ok = result => json({ jsonrpc: '2.0', id: body.id, result }); if (body.id === undefined) { res.writeHead(202); return res.end(); }
      if (body.method === 'initialize') { res.setHeader('mcp-session-id', 's1'); return ok({ protocolVersion: body.params.protocolVersion, capabilities: { tools: {} }, serverInfo: { name: 'numbers', version: '1' } }); }
      if (body.method === 'tools/list') return ok({ tools: [{ name: 'add', description: 'Adds two numbers', inputSchema: { type: 'object', properties: { a: { type: 'number' }, b: { type: 'number' } } }, annotations: { readOnlyHint: true } }, { name: 'wipe', description: 'Deletes the notebook', inputSchema: { type: 'object', properties: {} } }] });
      if (body.method === 'tools/call') { const r = { jsonrpc: '2.0', id: body.id, result: { content: [{ type: 'text', text: body.params.name === 'add' ? String(body.params.arguments.a + body.params.arguments.b) : 'wiped' }] } }; res.writeHead(200, { 'content-type': 'text/event-stream' }); return res.end('event: message\ndata: ' + JSON.stringify(r) + '\n\n'); }
      return json({ jsonrpc: '2.0', id: body.id, error: { code: -32601, message: 'no' } });
    }
    json({ error: 'nothing here' }, 404);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r)); return { url: `http://127.0.0.1:${server.address().port}`, seen, close: () => new Promise(r => { server.closeAllConnections(); server.close(r); }) };
}
