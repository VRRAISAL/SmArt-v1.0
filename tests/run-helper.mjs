/* Starts a SmArt helper of its own for a test, in an empty folder, away from your real settings. */
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const HOME = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clean = () => Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(ANTHROPIC|ZAI|OLLAMA|LMSTUDIO|AI|SD|SMART)_/.test(k)));
export async function helper(env = {}, args = [], home = HOME) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'smart-test-')), folder = path.join(dir, 'My pictures'), port = 20000 + Math.floor(Math.random() * 20000); // browsers refuse some ports below 10081
  const all = { ...clean(), CI: '1', SMART_CONFIG: path.join(dir, 'config.json'), SMART_FOLDER: folder, HOME: dir, USERPROFILE: dir, APPDATA: dir, XDG_CONFIG_HOME: dir, OLLAMA_URL: 'http://127.0.0.1:9', LMSTUDIO_URL: 'http://127.0.0.1:9', SD_URL: 'http://127.0.0.1:9', ...env };
  const p = spawn(process.execPath, [path.join(home, 'server.mjs'), ...args, '--port', String(port), '--no-open'], { env: all, stdio: ['pipe', 'pipe', 'pipe'] }); let out = '', err = ''; p.stderr.on('data', d => { err += d; });
  const url = args.includes('--mcp') ? '' : await new Promise((ok, no) => { const t = setTimeout(() => no(new Error('The helper did not start.\n' + err)), 15000); p.stdout.on('data', d => { out += d; const m = /http:\/\/localhost:\d+\//.exec(out); if (m) { clearTimeout(t); ok(m[0]); } }); p.on('exit', c => no(new Error(`The helper stopped (${c}).\n${err}`))); });
  const stop = async () => { p.removeAllListeners('exit'); if (p.exitCode === null) { p.kill(); await new Promise(r => p.once('exit', r)); } await fs.rm(dir, { recursive: true, force: true, maxRetries: 4 }); };
  let token = ''; const call = async (at, o = {}) => fetch(new URL(at, url), { ...o, headers: { 'x-smart': token, ...(o.body && typeof o.body === 'string' ? { 'content-type': 'application/json' } : {}), ...(o.headers || {}) } });
  if (url) token = (await (await call('/api/hello', { headers: { 'x-smart-hello': '1' } })).json()).token; return { url, port, folder, dir, env: all, p, call, get token() { return token; }, stop };
}
