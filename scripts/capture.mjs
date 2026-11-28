// 截图：多页面多尺寸，用于人工目视检查
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = 9226;
const APP = 'http://127.0.0.1:4173/windows-doors-english-academy/';
const OUT = 'C:/Users/1/WorkBuddy/2026-11-28-14-25-26/shots';
const profile = mkdtempSync(join(tmpdir(), 'wdea-shot-'));
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let ws; let seq = 0; const pending = new Map();
function send(m, p = {}) { const id = ++seq; return new Promise((res, rej) => { pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method: m, params: p })); setTimeout(() => { if (pending.has(id)) { pending.delete(id); rej(new Error('timeout ' + m)); } }, 20000); }); }
async function ev(e) { const r = await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; }

const jobs = process.argv.slice(2);
try {
  let t;
  for (let i = 0; i < 40; i++) { try { t = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (t.length) break; } catch {} await wait(250); }
  ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } };
  await send('Page.enable'); await send('Runtime.enable');
  // 预置一些学习数据，让截图里能看到进度与状态
  await send('Page.navigate', { url: APP });
  await wait(1500);

  async function goto(hash) { await ev(`location.hash = "${hash}"`); await wait(750); await ev('window.scrollTo(0,0)'); await wait(200); }
  const plan = [
    [390, 844, '#/', 'm-home'],
    [390, 844, '#/learning?mode=flashcards', 'm-card'],
    [390, 844, '#/dictionary', 'm-dictionary'],
    [390, 844, '#/dictionary/Gasket', 'm-detail'],
    [390, 844, '#/knowledge/thermal-break', 'm-knowledge'],
    [390, 844, '#/reading/catalog-aluminum', 'm-reading'],
    [390, 844, '#/business/inquiry-reply', 'm-business'],
    [390, 844, '#/progress?tab=wrong', 'm-progress'],
    [375, 667, '#/learning?mode=flashcards', 'se-card'],
    [430, 932, '#/dictionary', 'lg-dictionary'],
    [1366, 768, '#/', 'd-home'],
    [1366, 768, '#/learning?mode=flashcards', 'd-card'],
    [1366, 768, '#/dictionary', 'd-dictionary'],
    [1366, 768, '#/knowledge/thermal-break', 'd-knowledge'],
  ];
  for (const [w, h, hash, name] of plan) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 1024 });
    await goto(hash);
    if (hash.includes('flashcards')) {
      await ev(`document.querySelector('.study-card')?.scrollIntoView({block:'start'})`);
      await wait(500);
      let s1 = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      writeFileSync(`${OUT}/${name}-top.png`, Buffer.from(s1.data, 'base64'));
      await ev(`document.querySelector('.study-card')?.click()`);
      await wait(700);
      await ev(`document.querySelector('.study-card')?.scrollIntoView({block:'start'})`);
      await wait(400);
    }
    const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(`${OUT}/${name}.png`, Buffer.from(s.data, 'base64'));
    console.log('saved', name);
  }
  void jobs;
} catch (e) { console.error('ERR', e.message); } finally { try { ws?.close(); } catch {} chrome.kill('SIGKILL'); }
