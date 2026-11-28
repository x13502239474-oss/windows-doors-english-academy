// 轻量端到端检查：用 Chrome DevTools Protocol 验证主要页面、交互与本地存储。
// 运行：node scripts/e2e-check.mjs （需先 npm run preview -- --host 127.0.0.1 --port 4173）
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = 9223;
const APP = 'http://127.0.0.1:4173/windows-doors-english-academy/';
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile = mkdtempSync(join(tmpdir(), 'wdea-cdp-'));
const chrome = spawn(CHROME, [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
let seq = 0;
const pending = new Map();
let eventWaiters = [];

function send(method, params = {}) {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); reject(new Error(`timeout: ${method}`)); } }, 15000);
  });
}

async function evaluate(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description ?? ''));
  return r.result.value;
}

const results = [];
function check(name, ok, detail = '') { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`); }

try {
  let targets;
  for (let i = 0; i < 40; i++) {
    try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); if (targets.length) break; } catch { /* starting */ }
    await wait(250);
  }
  if (!targets?.length) throw new Error('Chrome DevTools endpoint did not start');
  const page = targets.find((t) => t.type === 'page');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id); pending.delete(msg.id);
      msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result);
    } else if (msg.method) eventWaiters = eventWaiters.filter((w) => !(w.method === msg.method && (w.resolve(msg))));
  };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Page.navigate', { url: APP });
  await wait(1800);

  check('首页渲染', (await evaluate('document.querySelector("h1")?.textContent'))?.includes('Read the'));
  check('首页今日进度区', await evaluate('document.body.innerText.includes("今日学习进度")'));

  // Dictionary + search
  await evaluate('location.hash = "#/dictionary"'); await wait(600);
  check('词典页面渲染', (await evaluate('document.querySelector("h1")?.textContent')) === 'Industry Dictionary');
  const totalLinks = await evaluate(`document.querySelectorAll('a[href^="#/dictionary/"]').length`);
  await evaluate(`(() => { const i = document.querySelector('input[aria-label="搜索词汇"]'); const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(i,'gasket'); i.dispatchEvent(new Event('input',{bubbles:true})); })()`);
  await wait(500);
  const filteredLinks = await evaluate(`document.querySelectorAll('a[href^="#/dictionary/"]').length`);
  check('英汉搜索过滤', filteredLinks > 0 && filteredLinks < totalLinks, `${totalLinks} → ${filteredLinks}`);
  await evaluate('location.hash = "#/dictionary/Gasket"'); await wait(600);
  check('词条详情页', (await evaluate('document.querySelector("h1")?.textContent')) === 'Gasket');
  check('例句与关联词渲染', await evaluate(`(() => { const t = document.body.innerText.toLowerCase(); return t.includes('industry example') && t.includes('related terms'); })()`));

  // Quiz interaction
  await evaluate('location.hash = "#/learning?mode=en-cn"'); await wait(800);
  const qBefore = await evaluate('JSON.parse(localStorage.getItem("wdea.userdata.v1")||"{}").quizTotal||0');
  const clicked = await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^[A-D]\\s/.test(x.innerText.trim())); if (b) { b.click(); return true; } return false; })()`);
  await wait(500);
  check('测试选项可点击', clicked);
  check('判题后显示下一题', await evaluate('document.body.innerText.includes("下一题") || document.body.innerText.includes("查看报告")'));
  const qAfter = await evaluate('JSON.parse(localStorage.getItem("wdea.userdata.v1")||"{}").quizTotal||0');
  check('答题记录持久化', qAfter > qBefore, `${qBefore} → ${qAfter}`);

  // Reload persistence
  await send('Page.reload', { ignoreCache: true }); await wait(1600);
  const qReload = await evaluate('JSON.parse(localStorage.getItem("wdea.userdata.v1")||"{}").quizTotal||0');
  check('刷新后数据保留', qReload === qAfter, `quizTotal=${qReload}`);

  // Other modules
  for (const [hash, h1] of [['#/knowledge', 'Technical Knowledge'], ['#/reading', 'Industry Reading'], ['#/business', 'Business Practice'], ['#/progress', 'Progress &amp; Data']]) {
    await evaluate(`location.hash = "${hash}"`); await wait(500);
    const txt = await evaluate('document.querySelector("h1")?.innerHTML');
    check(`${hash} 页面`, txt === h1, txt || '');
  }

  // Mobile overflow
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
  for (const hash of ['#/', '#/dictionary', '#/learning', '#/progress', '#/progress?tab=wrong', '#/progress?tab=favorites', '#/progress?tab=data', '#/progress?tab=voice', '#/knowledge/thermal-break', '#/reading/catalog-aluminum', '#/business/inquiry-reply']) {
    await evaluate(`location.hash = "${hash}"`); await wait(600);
    const overflow = await evaluate(`Math.max(document.querySelector('main')?.scrollWidth - document.documentElement.clientWidth || 0, document.documentElement.scrollWidth - document.documentElement.clientWidth)`);
    check(`${hash} 移动端无横向溢出`, overflow <= 1, `overflow=${overflow}px`);
    if (hash === '#/') {
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      writeFileSync('C:/Users/1/WorkBuddy/2026-11-28-14-25-26/preview-mobile-cdp.png', Buffer.from(shot.data, 'base64'));
    }
  }
  await send('Emulation.clearDeviceMetricsOverride');

  // Flashcards: flip + favorite
  await evaluate('location.hash = "#/learning?mode=flashcards"'); await wait(700);
  await evaluate(`document.querySelector('.flip-card')?.parentElement?.querySelector('button')?.click()`);
  await wait(300);
  check('卡片翻面', await evaluate(`!!document.querySelector('.flip-card.flipped')`));
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.trim() === '收藏'); if (b) b.click(); })()`);
  await wait(300);
  check('卡片收藏写入本地', await evaluate(`Object.values(JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').words||{}).some(r=>r.favorite)`));

  // Spelling: wrong answer feedback
  await evaluate('location.hash = "#/learning?mode=spelling"'); await wait(700);
  await evaluate(`(() => { const i = document.querySelector('input[aria-label="输入英文拼写"]'); if (!i) return; const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(i,'wronganswer'); i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})); })()`);
  await wait(350);
  check('拼写测试判题反馈', await evaluate(`document.body.innerText.includes('正确答案')`));

  // Listening: options + answer
  await evaluate('location.hash = "#/learning?mode=listening"'); await wait(700);
  check('听力题选项生成', await evaluate(`document.body.innerText.includes('听发音') && document.querySelectorAll('button').length > 6`));
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^[A-D]\\s/.test(x.innerText.trim())); if (b) b.click(); })()`);
  await wait(300);
  check('听力题可作答', await evaluate(`document.body.innerText.includes('下一题') || document.body.innerText.includes('查看报告')`));

  // Mixed mode
  await evaluate('location.hash = "#/learning?mode=mixed"'); await wait(600);
  check('混合测试分类选择', await evaluate(`document.body.innerText.includes('混合范围') && document.body.innerText.includes('密封材料')`));

  // Reading quiz completion
  await evaluate('location.hash = "#/reading/catalog-aluminum"'); await wait(700);
  await evaluate(`(() => { const groups=[...document.querySelectorAll('button')].filter(b=>/^[A-D]\\s/.test(b.innerText.trim())); groups.filter((_,i)=>i%4===0).slice(0,4).forEach(b=>b.click()); })()`);
  await wait(200);
  await evaluate(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.innerText.includes('提交答案')); if (b && !b.disabled) b.click(); })()`);
  await wait(400);
  check('阅读测试与完成记录', await evaluate(`JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').readingCompleted?.includes('catalog-aluminum') === true`));

  // Business favorite sentence
  await evaluate('location.hash = "#/business/inquiry-reply"'); await wait(700);
  await evaluate(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.title==='收藏该句型'); if (b) b.click(); })()`);
  await wait(300);
  check('商务句型收藏', await evaluate(`(JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').favoriteSentences||[]).length > 0`));

  const failed = results.filter((r) => !r.ok);
  console.log(`\nTOTAL ${results.length} checks, ${failed.length} failed`);
  process.exitCode = failed.length ? 1 : 0;
} catch (err) {
  console.error('E2E ERROR:', err.message);
  process.exitCode = 1;
} finally {
  try { ws?.close(); } catch { /* ignore */ }
  chrome.kill('SIGKILL');
}
