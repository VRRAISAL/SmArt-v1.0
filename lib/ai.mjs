/* The assistant's line to a language model. Keys stay in .env on this computer; the page never sees them.
   Every provider is turned into the same simple stream: {t: text} ... {src: [...]} {end: reason}. */
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const env = k => (process.env[k] || '').trim();
const claudeProfile = () => { const d = process.platform === 'win32' ? env('APPDATA') && join(env('APPDATA'), 'Anthropic') : join(env('XDG_CONFIG_HOME') || join(homedir(), '.config'), 'anthropic'); return !!d && existsSync(d); };
const bearer = key => (key ? { authorization: 'Bearer ' + key } : {});
const quick = (url, o = {}, ms = 1500) => fetch(url, { ...o, signal: AbortSignal.timeout(ms) }).then(r => (r.ok ? r.json() : null)).catch(() => null);
export class AIError extends Error { constructor(message, status = 502) { super(message); this.status = status; } }

let sdk; const Claude = async () => (sdk = sdk || (await import('./anthropic-sdk.mjs')).default);
let claude, claudeModel;
const client = async () => (claude = claude || new (await Claude())());

/* Turns the SDK's errors into a sentence a person can act on. */
function plain(A, e) {
  if (e instanceof AIError) return e; if (e instanceof A.AuthenticationError || e instanceof A.PermissionDeniedError) return new AIError('Claude did not accept the key in .env.', 401); if (e instanceof A.RateLimitError) return new AIError('Claude is busy for this account. Wait a minute and try again.', 429);
  if (e instanceof A.APIConnectionError) return new AIError('Claude could not be reached. Check the internet connection.'); if (e instanceof A.APIError) return new AIError(/credit|billing/i.test(e.message) ? 'This Claude account has no credit left.' : 'Claude could not answer: ' + String(e.message).slice(0, 200));
  return new AIError(/authentication|credentials|api.?key/i.test(e.message) ? 'No Claude key was found. Add ANTHROPIC_API_KEY to the .env file and restart SmArt.' : 'Claude could not be reached. Check the internet connection.', /authentication|credentials|api.?key/i.test(e.message) ? 401 : 502);
}

const PROVIDERS = {
  claude: {
    name: 'Claude', ready: () => !!(env('ANTHROPIC_API_KEY') || env('ANTHROPIC_AUTH_TOKEN') || claudeProfile()), images: true, web: true,
    /* The newest Opus this account can use, unless ANTHROPIC_MODEL names another. */
    async models() { const out = []; for await (const m of (await client()).models.list()) { out.push({ id: m.id, name: m.display_name, images: !m.capabilities || m.capabilities.image_input.supported }); if (out.length > 40) break; } return out; },
    async model() { if (env('ANTHROPIC_MODEL')) return env('ANTHROPIC_MODEL'); if (!claudeModel) { const l = await PROVIDERS.claude.models(); claudeModel = (l.find(m => /opus/.test(m.id)) || l[0] || {}).id; } if (!claudeModel) throw new AIError('No Claude model is available to this key.'); return claudeModel; },
    async *ask(q, signal) {
      const A = await Claude(), c = await client(), model = q.model || (await PROVIDERS.claude.model().catch(e => { throw plain(A, e); })), messages = q.messages.map(m => ({ role: m.role, content: m.content })), last = messages[messages.length - 1];
      if (q.images && q.images.length) last.content = [...q.images.map(i => ({ type: 'image', source: { type: 'base64', media_type: i.type, data: i.data } })), { type: 'text', text: last.content }];
      const full = { model, max_tokens: 32000, system: q.system || undefined, messages, output_config: { effort: q.effort || 'low' }, cache_control: { type: 'ephemeral' }, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', ...(q.web ? { tools: [{ type: 'web_search_20260318', name: 'web_search', max_uses: 5 }] } : {}) };
      let p = full, wrote = false; const src = new Map();
      for (let round = 0; round < 6; round++) {
        try {
          const s = c.beta.messages.stream(p, { signal }); for await (const e of s) if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') { wrote = true; yield { t: e.delta.text }; } const m = await s.finalMessage();
          for (const b of m.content) { if (b.type === 'text') for (const z of b.citations || []) if (z.url) src.set(z.url, z.title || z.url); if (b.type === 'web_search_tool_result' && Array.isArray(b.content) && !src.size) for (const z of b.content.slice(0, 5)) if (z.url) src.set(z.url, z.title || z.url); }
          if (m.stop_reason === 'pause_turn') { p = { ...p, messages: [...p.messages, { role: 'assistant', content: m.content }], ...(m.container ? { container: m.container.id } : {}) }; continue; }
          if (m.stop_reason === 'refusal') throw new AIError('The assistant declined this request. Try asking in another way.', 422); if (src.size) yield { src: [...src].map(([url, title]) => ({ url, title })) }; yield { end: m.stop_reason === 'max_tokens' ? 'cut' : 'done' }; return;
        } catch (e) {
          if (signal.aborted) throw e;
          /* Older models refuse the newer options, so ask once more with the basics. */
          if (e instanceof A.BadRequestError && !wrote && p.fallbacks && !/credit|billing/i.test(e.message)) { p = { model, max_tokens: 8000, system: full.system, messages }; continue; }
          throw plain(A, e);
        }
      } yield { end: 'cut' };
    }
  },
  zai: compatible('Z.ai', { url: () => env('ZAI_BASE_URL') || 'https://api.z.ai/api/paas/v4', key: () => env('ZAI_API_KEY'), ready: () => !!env('ZAI_API_KEY'), model: () => env('ZAI_MODEL') || 'glm-5.3-flash', sees: m => /5\.4|5\.3-flash|v\b/.test(m), web: true }),
  ollama: compatible('Ollama', { url: () => (env('OLLAMA_URL') || 'http://127.0.0.1:11434') + '/v1', local: async () => !!(await quick((env('OLLAMA_URL') || 'http://127.0.0.1:11434') + '/api/tags')), model: async () => { if (env('OLLAMA_MODEL')) return env('OLLAMA_MODEL'); const b = env('OLLAMA_URL') || 'http://127.0.0.1:11434', on = await quick(b + '/api/ps'), all = await quick(b + '/api/tags'), l = ((on || {}).models || []).length ? on.models : ((all || {}).models || []).sort((x, y) => x.size - y.size); return (l.find(m => !/embed|bge|minilm/i.test(m.name)) || {}).name; }, sees: m => /llava|vision|-vl|gemma3|minicpm-v|moondream/i.test(m) }),
  lmstudio: compatible('LM Studio', { url: () => (env('LMSTUDIO_URL') || 'http://127.0.0.1:1234') + '/v1', local: async () => !!(await quick((env('LMSTUDIO_URL') || 'http://127.0.0.1:1234') + '/v1/models')), model: async () => { if (env('LMSTUDIO_MODEL')) return env('LMSTUDIO_MODEL'); const j = await quick((env('LMSTUDIO_URL') || 'http://127.0.0.1:1234') + '/api/v0/models'), l = (j || {}).data || ((await quick((env('LMSTUDIO_URL') || 'http://127.0.0.1:1234') + '/v1/models')) || {}).data || []; return (l.find(m => m.state === 'loaded' && m.type !== 'embeddings') || l.find(m => !/embed/i.test(m.id)) || {}).id; }, sees: m => /llava|vision|-vl|gemma-3|minicpm-v/i.test(m) }),
  custom: compatible(env('AI_NAME') || 'Other AI', { url: () => env('AI_BASE_URL').replace(/\/$/, ''), key: () => env('AI_API_KEY'), ready: () => !!env('AI_BASE_URL'), model: () => env('AI_MODEL'), sees: () => /^(1|true|yes)$/i.test(env('AI_IMAGES')) })
};

/* Any service that speaks the common /chat/completions format. */
function compatible(name, o) {
  const P = {
    name, web: !!o.web, images: true, ready: o.ready || (() => null), local: o.local,
    async models() { const j = await quick(o.url() + '/models', { headers: bearer(o.key && o.key()) }, 4000); return ((j || {}).data || []).map(m => ({ id: m.id, name: m.id, images: o.sees(m.id) })); },
    model: async () => { const m = await o.model(); if (!m) throw new AIError(`${name} has no model ready. Load one and try again.`); return m; },
    async *ask(q, signal) {
      const model = q.model || (await P.model()), messages = [...(q.system ? [{ role: 'system', content: q.system }] : []), ...q.messages.map(m => ({ role: m.role, content: m.content }))], last = messages[messages.length - 1];
      if (q.images && q.images.length) { if (!o.sees(model)) throw new AIError(`${name} (${model}) cannot look at pictures. Choose a model that can see.`, 422); last.content = [...q.images.map(i => ({ type: 'image_url', image_url: { url: `data:${i.type};base64,${i.data}` } })), { type: 'text', text: last.content }]; }
      const body = { model, messages, stream: true, ...(q.web && o.web ? { tools: [{ type: 'web_search', web_search: { enable: true, search_engine: 'search_pro_jina', search_result: true } }] } : {}) }; let r;
      try { r = await fetch(o.url() + '/chat/completions', { method: 'POST', headers: { 'content-type': 'application/json', ...bearer(o.key && o.key()) }, body: JSON.stringify(body), signal }); } catch (e) { if (signal.aborted) throw e; throw new AIError(`${name} could not be reached.${o.local ? ' Is it running?' : ''}`); }
      if (!r.ok) { const t = await r.text(); let m = ''; try { m = JSON.parse(t).error; m = m.message || m; } catch (e) { m = t; } throw new AIError(r.status === 401 ? `${name} did not accept the key in .env.` : r.status === 429 ? `${name} is busy or out of credit. Try again later.` : `${name} could not answer: ${String(m).slice(0, 200)}`, r.status); }
      let buf = '', thinking = false; const dec = new TextDecoder(), src = new Map(); let end = 'done';
      for await (const part of r.body) { buf += dec.decode(part, { stream: true }); let i; while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!l.startsWith('data:')) continue; const d = l.slice(5).trim(); if (d === '[DONE]') continue; let j; try { j = JSON.parse(d); } catch (e) { continue; } for (const w of j.web_search || []) if (/^https?:/.test(w.link || '')) src.set(w.link, w.title || w.link); const c = (j.choices || [])[0]; if (!c) continue; if (c.finish_reason === 'length') end = 'cut'; let t = (c.delta || {}).content || ''; if (!t) continue;
        /* Some local models think aloud between tags; that part is not for the reader. */
        if (t.includes('<think>')) { thinking = true; const a = t.split('<think>')[0]; if (a) yield { t: a }; } if (thinking) { if (!t.includes('</think>')) continue; thinking = false; t = t.split('</think>').pop(); if (!t) continue; } yield { t }; } }
      if (src.size) yield { src: [...src].slice(0, 8).map(([url, title]) => ({ url, title })) }; yield { end };
    }
  }; return P;
}

/* ---- pictures from words ---- */
const SHAPES = { square: [1280, 1280], tall: [960, 1728], portrait: [1088, 1472], wide: [1728, 960] }, SD = () => env('SD_URL') || 'http://127.0.0.1:7860';
async function grab(url) { const u = new URL(url); if (u.protocol !== 'https:') throw new AIError('The picture address was not safe.'); const r = await fetch(u, { signal: AbortSignal.timeout(60000) }), type = (r.headers.get('content-type') || '').split(';')[0]; if (!r.ok || !/^image\/|octet-stream/.test(type)) throw new AIError('The picture was made but could not be downloaded.'); const data = Buffer.from(await r.arrayBuffer()); return { type: data[0] === 0x89 ? 'image/png' : data[0] === 0xff ? 'image/jpeg' : data[0] === 0x52 ? 'image/webp' : type, data }; }
async function openImages(name, base, key, body, signal) { let r; try { r = await fetch(base + '/images/generations', { method: 'POST', headers: { 'content-type': 'application/json', ...bearer(key) }, body: JSON.stringify(body), signal }); } catch (e) { throw new AIError(`${name} could not be reached.`); } const j = await r.json().catch(() => ({})); if (!r.ok) throw new AIError(r.status === 401 ? `${name} did not accept the key in .env.` : r.status === 429 ? `${name} is busy or out of credit. Try again later.` : `${name} could not make this picture: ${String((j.error || {}).message || r.status).slice(0, 200)}`, r.status); const d = (j.data || [])[0]; if (!d) throw new AIError(`${name} did not return a picture. Try other words.`); return d.b64_json ? { type: 'image/png', data: Buffer.from(d.b64_json, 'base64') } : grab(d.url); }
const PAINTERS = {
  zai: { name: 'Z.ai', ready: async () => !!env('ZAI_API_KEY'), make: (q, wh, signal) => openImages('Z.ai', env('ZAI_BASE_URL') || 'https://api.z.ai/api/paas/v4', env('ZAI_API_KEY'), { model: env('ZAI_IMAGE_MODEL') || 'glm-image', prompt: q, size: wh.join('x') }, signal) },
  custom: { name: env('AI_NAME') || 'Other AI', ready: async () => !!(env('AI_BASE_URL') && env('AI_IMAGE_MODEL')), make: (q, wh, signal) => openImages(env('AI_NAME') || 'Other AI', env('AI_BASE_URL').replace(/\/$/, ''), env('AI_API_KEY'), { model: env('AI_IMAGE_MODEL'), prompt: q, n: 1, size: wh[0] === wh[1] ? '1024x1024' : wh[0] > wh[1] ? '1536x1024' : '1024x1536' }, signal) },
  sd: { name: 'Stable Diffusion', ready: async () => !!(await quick(SD() + '/sdapi/v1/options')), async make(q, wh, signal) { const k = 1024 / Math.max(...wh), r = await fetch(SD() + '/sdapi/v1/txt2img', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt: q, negative_prompt: 'nsfw, nudity, watermark, text, lowres, deformed', steps: 26, width: Math.round(wh[0] * k / 64) * 64, height: Math.round(wh[1] * k / 64) * 64 }), signal }).catch(() => null); if (!r || !r.ok) throw new AIError('Stable Diffusion could not make this picture.'); return { type: 'image/png', data: Buffer.from((await r.json()).images[0], 'base64') }; } }
};
export async function painters() { return (await Promise.all(Object.entries(PAINTERS).map(async ([id, p]) => ((await p.ready()) ? { id, name: p.name } : null)))).filter(Boolean); }
export function paint({ provider, prompt, shape }, signal) { const p = Object.hasOwn(PAINTERS, provider) && PAINTERS[provider]; if (!p) throw new AIError('No picture maker is set up.', 404); return p.make(String(prompt).slice(0, 3000), SHAPES[shape] || SHAPES.square, signal); }

export async function available() { return (await Promise.all(Object.entries(PROVIDERS).map(async ([id, p]) => { const on = p.local ? await p.local() : p.ready(); return on ? { id, name: p.name, web: p.web, images: p.images } : null; }))).filter(Boolean); }
export async function models(id) { const p = PROVIDERS[id]; if (!p) throw new AIError('Unknown provider.', 404); let current = ''; try { current = await p.model(); } catch (e) { /* none loaded */ } return { current, list: await p.models() }; }
export function ask(q, signal) { const p = Object.hasOwn(PROVIDERS, q.provider) && PROVIDERS[q.provider]; if (!p) throw new AIError('Choose an AI in Settings.', 404); return p.ask(q, signal); }
