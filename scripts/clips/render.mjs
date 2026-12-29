/* Genera los clips de public/videos a partir de las capturas del repositorio.
   Uso: node scripts/clips/render.mjs [slug ...]            (todos si no se indica)
        node scripts/clips/render.mjs --stills DIR [slug]   (cuadros de revisión)
   Requiere Google Chrome (o CHROME=ruta) y ffmpeg. El clip de 4toTOP usa además ~/4totop-videos. */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const HERE = import.meta.dirname, ROOT = resolve(HERE, '../..'), OUT = join(ROOT, 'public/videos'), FPS = 30;
const ALL = ['plataforma-ia-unificada', 'anonimizador', '4totop', 'chatbot-unijud', 'crm-whatsapp', 'legal-chile-gemma', 'proviemplea', 'ventasfix'];
const args = process.argv.slice(2);
const stills = args[0] === '--stills' ? resolve(args.splice(0, 2)[1]) : null;
const slugs = args.length ? args : ALL;

async function openChrome() {
  const dir = mkdtempSync(join(tmpdir(), 'clips-'));
  const proc = spawn(process.env.CHROME || 'google-chrome', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`, '--allow-file-access-from-files', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1600,900', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((ok, no) => { let b = ''; proc.stderr.on('data', (d) => { b += d; const m = b.match(/ws:\/\/[^:]+:(\d+)/); if (m) ok(m[1]); }); proc.on('exit', () => no(new Error(b))); });
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl); await once(ws, 'open');
  let id = 0; const wait = new Map();
  ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { const [ok, no] = wait.get(m.id); wait.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); } };
  const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++id, [ok, no]); ws.send(JSON.stringify({ id, method, params })); });
  const run = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value; };
  return { send, run, close: async () => { proc.removeAllListeners('exit'); const end = once(proc, 'exit'); ws.close(); proc.kill(); await end; await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }).catch(() => {}); } };
}

async function render(slug) {
  const c = await openChrome();
  try {
    await c.send('Page.enable');
    await c.send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false });
    await c.send('Page.addScriptToEvaluateOnNewDocument', { source: `window.ROOT=${JSON.stringify(ROOT)};window.HOME=${JSON.stringify(homedir())}` });
    await c.send('Page.navigate', { url: pathToFileURL(join(HERE, 'scene.html')).href });
    for (let i = 0; !(await c.run('document.readyState === "complete" && !!window.load')); i++) { if (i > 100) throw new Error('la escena no cargó'); await new Promise((r) => setTimeout(r, 50)); }
    const total = await c.run(`load(${JSON.stringify(slug)})`);
    const shot = async (t) => { await c.run(`seek(${t})`); return Buffer.from((await c.send('Page.captureScreenshot', { format: 'jpeg', quality: 96 })).data, 'base64'); };
    if (stills) {
      for (let i = 0; i < 12; i++) writeFileSync(join(stills, `${slug}-${String(i).padStart(2, '0')}.jpg`), await shot((i + .45) / 12 * total));
      return console.log(slug, total.toFixed(1) + ' s');
    }
    const x264 = ['-an', '-c:v', 'libx264', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-',
      '-filter_complex', '[0]scale=out_range=tv:out_color_matrix=bt709,split=3[a][b][c];[b]scale=800:-2[s];[c]trim=end_frame=1[p]',
      '-map', '[a]', ...x264, '-crf', '25', join(OUT, `${slug}.mp4`),
      '-map', '[s]', ...x264, '-crf', '27', join(OUT, `${slug}-sm.mp4`),
      '-map', '[p]', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '82', join(OUT, `${slug}.webp`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = once(ff, 'exit');
    for (let f = 0, n = Math.round(total * FPS); f < n; f++) if (!ff.stdin.write(await shot(f / FPS))) await once(ff.stdin, 'drain');
    ff.stdin.end();
    const [code] = await done; if (code) throw new Error(`ffmpeg terminó con ${code}`);
    console.log(slug, total.toFixed(1) + ' s');
  } finally { await c.close(); }
}

mkdirSync(stills ?? OUT, { recursive: true });
const queue = [...slugs];
await Promise.all(Array.from({ length: 3 }, async () => { while (queue.length) await render(queue.shift()); }));
