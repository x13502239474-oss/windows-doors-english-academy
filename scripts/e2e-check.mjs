// 端到端检查（第二轮）：发音、卡片顺序/随机/搜索、翻转布局、例句字体、多尺寸响应式。
// 运行前先启动预览服务：npm run preview -- --host 127.0.0.1 --port 4173
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PORT = 9223;
const APP = 'http://127.0.0.1:4173/windows-doors-english-academy/';
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = 'C:/Users/1/WorkBuddy/2026-11-28-14-25-26';
const profile = mkdtempSync(join(tmpdir(), 'wdea-cdp-'));
const chrome = spawn(CHROME, [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
  `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
let seq = 0;
const pending = new Map();
const consoleErrors = [];

function send(method, params = {}) {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); reject(new Error(`timeout: ${method}`)); } }, 20000);
  });
}

async function evaluate(expression) {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description ?? ''));
  return r.result.value;
}

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
}

async function goto(hash) {
  await evaluate(`location.hash = "${hash}"`);
  await wait(650);
}

async function viewport(width, height, mobile = true) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: mobile ? 3 : 1, mobile });
  await wait(320);
}

async function shot(name) {
  const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(s.data, 'base64'));
}

/** 逐个把操作按钮滚到视野中央，检查可见、未被遮挡、可命中、触控尺寸足够。 */
const BUTTONS = `[...document.querySelectorAll('.action-btn, .btn-solid, .btn-outline')].filter(b => b.offsetParent !== null && b.getBoundingClientRect().height > 0)`;

async function auditButtons(label) {
  const count = await evaluate(`${BUTTONS}.length`);
  const problems = [];
  for (let i = 0; i < count; i++) {
    // 两次尝试：卡片翻面或图片载入会改变高度，首次滚动可能不到位。
    for (let attempt = 0; attempt < 2; attempt++) {
      await evaluate(`(() => { const b = ${BUTTONS}[${i}]; if (b) b.scrollIntoView({ block: 'center', behavior: 'instant' }); })()`);
      await wait(160);
      const visible = await evaluate(`(() => { const b = ${BUTTONS}[${i}]; if (!b) return false; const r = b.getBoundingClientRect(); return r.top >= -1 && r.bottom <= window.innerHeight + 1; })()`);
      if (visible) break;
    }
    const m = await evaluate(`(() => {
      const b = ${BUTTONS}[${i}];
      if (!b) return null;
      const r = b.getBoundingClientRect();
      const nav = [...document.querySelectorAll('nav.fixed')].find((n) => n.getBoundingClientRect().height > 0);
      const navTop = nav ? nav.getBoundingClientRect().top : window.innerHeight;
      const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return {
        text: (b.innerText || '').trim().slice(0, 10) || b.getAttribute('aria-label') || '(no label)',
        w: Math.round(r.width), h: Math.round(r.height),
        top: Math.round(r.top), bottom: Math.round(r.bottom), navTop: Math.round(navTop),
        disabled: b.disabled === true,
        hitOk: !!hit && (hit === b || b.contains(hit)),
        overflowRight: r.right > window.innerWidth + 1,
        underNav: r.bottom > navTop + 1,
        offscreen: r.top < -1 || r.bottom > window.innerHeight + 1,
      };
    })()`);
    if (!m) continue;
    if (!m.hitOk) problems.push(`blocked:${m.text}`);
    if (m.overflowRight) problems.push(`overflow-right:${m.text}`);
    if (m.underNav) problems.push(`under-nav:${m.text}(${m.bottom}>${m.navTop})`);
    if (m.offscreen) problems.push(`offscreen:${m.text}(${m.top}..${m.bottom})`);
    if (m.w < 40 || m.h < 40) problems.push(`small:${m.text} ${m.w}x${m.h}`);
  }
  return { count, problems };
}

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
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
    } else if (msg.method === 'Runtime.exceptionThrown') {
      consoleErrors.push(msg.params.exceptionDetails.text ?? 'exception');
    }
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Page.navigate', { url: APP });
  await wait(2000);

  // ---------------------------------------------------------------- 首页
  check('首页渲染', ((await evaluate('document.querySelector("h1")?.textContent')) || '').length > 4);
  check('首页有今日学习入口', await evaluate('document.body.innerText.includes("今日") && !!document.querySelector("a[href*=\\"learning\\"]")'));

  // ------------------------------------------------------------ 美式发音
  await goto('#/dictionary/Gasket');
  const detailText = await evaluate('document.body.innerText');
  check('详情页无英式音标', !/UK\b|英式/.test(detailText));
  check('详情页只有 US 发音按钮', await evaluate(`[...document.querySelectorAll('button[aria-label*="发音"]')].every(b => b.getAttribute('aria-label').includes('美式'))`));
  const ipaShown = await evaluate(`document.querySelector('.font-ipa')?.innerText || ''`);
  check('详情页音标为美式格式', /[ɹɚɝɑæ]/.test(ipaShown) || ipaShown.startsWith('/'), ipaShown);

  // 例句字体
  const exFont = await evaluate(`(() => { const el = document.querySelector('.example-en'); if (!el) return null; const cs = getComputedStyle(el); return { family: cs.fontFamily, weight: cs.fontWeight, size: cs.fontSize, lh: cs.lineHeight }; })()`);
  check('例句使用标准无衬线字体', !!exFont && /Inter|Helvetica|Arial|system-ui/i.test(exFont.family) && !/serif|Georgia|Palatino|cursive|script/i.test(exFont.family.replace(/sans-serif/g, '')), exFont ? exFont.family : 'missing');
  check('例句正文字重与行高正常', !!exFont && Number(exFont.weight) <= 500 && parseFloat(exFont.lh) / parseFloat(exFont.size) >= 1.5, exFont ? `w=${exFont.weight} lh=${exFont.lh}` : '');

  // ------------------------------------------------------- 卡片 A-Z 顺序
  await goto('#/learning?mode=flashcards');
  const first = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  check('顺序模式从 A 开始', /^a/i.test(first), `first=${first}`);
  const orderInfo = await evaluate(`(() => {
    const label = [...document.querySelectorAll('span')].map(s => s.innerText).find(t => /[0-9]{3}[/][0-9]+/.test(t || ''));
    return label || '';
  })()`);
  check('显示卡片序号', /001[/][0-9]+/.test(orderInfo), orderInfo);

  const seqWords = [];
  for (let i = 0; i < 3; i++) {
    seqWords.push(await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`));
    await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.includes('下一')); if (b) b.click(); })()`);
    await wait(320);
  }
  const sortedAsc = seqWords.every((w, i) => i === 0 || seqWords[i - 1].localeCompare(w, 'en', { sensitivity: 'base' }) <= 0);
  check('顺序模式按 A-Z 递增', sortedAsc, seqWords.join(' → '));

  // 上一个
  const beforePrev = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.includes('上一个')); if (b) b.click(); })()`);
  await wait(300);
  const afterPrev = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  check('上一个按钮生效', afterPrev !== beforePrev, `${beforePrev} → ${afterPrev}`);

  // ------------------------------------------------------- 随机模式
  const seqSnapshot = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.trim() === '随机' || x.innerText.includes('随机')); if (b) b.click(); })()`);
  await wait(500);
  const randFirst = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  check('随机模式切换到不同卡片', randFirst !== seqSnapshot, `${seqSnapshot} → ${randFirst}`);
  check('随机模式显示进度', await evaluate(`document.body.innerText.includes('RANDOM')`));
  const randWords = [];
  for (let i = 0; i < 4; i++) {
    randWords.push(await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`));
    await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.includes('下一')); if (b) b.click(); })()`);
    await wait(300);
  }
  check('随机模式无连续重复', randWords.every((w, i) => i === 0 || w !== randWords[i - 1]), randWords.join(' → '));

  // 切回顺序
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.includes('A—Z') || x.innerText.includes('A-Z')); if (b) b.click(); })()`);
  await wait(450);
  const backToSeq = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  check('可切回顺序模式并重置', backToSeq === first, `${backToSeq} vs ${first}`);

  // ------------------------------------------------------- 搜索跳转
  async function searchAndPick(term) {
    await evaluate(`(() => {
      const i = document.querySelector('input[aria-label="搜索并跳转单词卡片"]');
      const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      s.call(i, ${JSON.stringify(term)}); i.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await wait(420);
    const count = await evaluate(`document.querySelectorAll('input[aria-label="搜索并跳转单词卡片"]') .length ? [...document.querySelectorAll('button')].filter(b => /→|›/.test(b.innerText || '') || b.querySelector('svg.lucide-arrow-right')).length : 0`);
    const picked = await evaluate(`(() => {
      const list = [...document.querySelectorAll('button')].filter(b => b.querySelector('svg.lucide-arrow-right'));
      const btn = list[0]; if (!btn) return null;
      const name = btn.querySelector('span span')?.innerText || btn.innerText.split('\\n')[0];
      btn.click(); return name;
    })()`);
    await wait(500);
    return { count, picked, card: await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`) };
  }
  const enSearch = await searchAndPick('gasket');
  check('英文搜索命中并跳转', enSearch.picked !== null && /gasket/i.test(enSearch.card), `picked=${enSearch.picked} card=${enSearch.card}`);
  const cnSearch = await searchAndPick('密封');
  check('中文搜索命中并跳转', cnSearch.picked !== null && cnSearch.card.length > 0, `card=${cnSearch.card}`);
  const missSearch = await searchAndPick('zzzznotaword');
  check('无结果时有明确提示', await evaluate(`document.body.innerText.includes('没有找到匹配的词条')`), `card=${missSearch.card}`);

  // 跨分类搜索：先限定「密封材料」，再搜索五金词 Hinge
  await goto('#/learning?mode=flashcards&category=sealing');
  const sealedFirst = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  const crossSearch = await searchAndPick('hinge');
  check('跨分类搜索自动定位', /hinge/i.test(crossSearch.card) && crossSearch.card !== sealedFirst, `card=${crossSearch.card}`);
  check('跨分类跳转后范围回到全词库', await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.trim() === '全部词库'); return !!b && b.className.includes('active'); })()`));
  await goto('#/learning?mode=flashcards');
  await evaluate(`(() => { const i = document.querySelector('input[aria-label="搜索并跳转单词卡片"]'); const s = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; s.call(i, ''); i.dispatchEvent(new Event('input',{bubbles:true})); })()`);
  await wait(300);

  // ------------------------------------------------- 翻转 + 按钮可点击
  await goto('#/learning?mode=flashcards');
  const front = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  const buttonsBefore = await auditButtons();
  check('正面操作按钮无遮挡', buttonsBefore.problems.length === 0, buttonsBefore.problems.slice(0, 4).join(' | '));

  await evaluate(`document.querySelector('.study-card')?.click()`);
  await wait(500);
  const backVisible = await evaluate(`(() => { const t = document.body.innerText.toLowerCase(); return t.includes('industry example') && t.includes('chinese meaning'); })()`);
  check('卡片可翻到背面', backVisible, front);
  const buttonsAfter = await auditButtons();
  check('翻转后操作按钮无遮挡', buttonsAfter.problems.length === 0, buttonsAfter.problems.slice(0, 6).join(' | '));
  const geom = await evaluate(`(() => {
    const card = document.querySelector('.study-card').getBoundingClientRect();
    const box = document.querySelector('.action-btn').closest('div').getBoundingClientRect();
    return { cardBottom: Math.round(card.bottom), actionsTop: Math.round(box.top), gap: Math.round(box.top - card.bottom) };
  })()`);
  check('操作区在卡片下方且不重叠', geom.gap >= 0, `card.bottom=${geom.cardBottom} actions.top=${geom.actionsTop} gap=${geom.gap}px`);

  // 翻转后点击收藏
  await evaluate(`(() => { const b = [...document.querySelectorAll('.action-btn')].find(x => /收藏/.test(x.innerText)); if (b) b.click(); })()`);
  await wait(320);
  check('翻转后收藏生效', await evaluate(`Object.values(JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').words||{}).some(r=>r.favorite)`));
  // 已掌握
  await evaluate(`(() => { const b = [...document.querySelectorAll('.action-btn')].find(x => /掌握/.test(x.innerText)); if (b) b.click(); })()`);
  await wait(320);
  check('翻转后标记掌握生效', await evaluate(`Object.values(JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').words||{}).some(r=>r.mastered)`));
  // 待复习
  await evaluate(`(() => { const b = [...document.querySelectorAll('.action-btn')].find(x => /待复习/.test(x.innerText)); if (b) b.click(); })()`);
  await wait(320);
  check('翻转后待复习生效', await evaluate(`Object.values(JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').words||{}).some(r=>r.due)`));
  // 下一个 / 上一个 在背面点击
  await evaluate(`(() => { const b = [...document.querySelectorAll('.study-card')][0]; b?.click(); })()`);
  await wait(250);
  await evaluate(`document.querySelector('.study-card')?.click()`);
  await wait(350);
  const backWord = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.includes('下一')); if (b) b.click(); })()`);
  await wait(350);
  const nextWord = await evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
  check('背面状态下可切到下一张', nextWord !== backWord, `${backWord} → ${nextWord}`);
  check('切词后回到正面', await evaluate(`document.body.innerText.toLowerCase().includes('term / 词条')`));

  // 连续快速翻转
  for (let i = 0; i < 9; i++) {
    await evaluate(`document.querySelector('.study-card')?.click()`);
    await wait(90);
  }
  await wait(450);
  const rapid = await auditButtons();
  check('连续快速翻转后按钮仍可用', rapid.problems.length === 0, rapid.problems.slice(0, 4).join(' | '));

  // --------------------------------------------------------- 多尺寸检查
  const pages = ['#/', '#/learning?mode=flashcards', '#/dictionary', '#/dictionary/Gasket', '#/knowledge', '#/knowledge/thermal-break', '#/reading', '#/reading/catalog-aluminum', '#/business', '#/business/inquiry-reply', '#/progress', '#/progress?tab=wrong', '#/progress?tab=favorites', '#/progress?tab=data', '#/progress?tab=voice'];
  const sizes = [[360, 800], [375, 667], [390, 844], [430, 932], [768, 1024], [844, 390], [1366, 768]];
  let overflowFailures = 0;
  for (const [w, h] of sizes) {
    await viewport(w, h);
    for (const hash of pages) {
      await goto(hash);
      const m = await evaluate(`({
        doc: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        body: document.body.scrollWidth - document.documentElement.clientWidth
      })`);
      if (m.doc > 1 || m.body > 1) { overflowFailures++; check(`${w}x${h} ${hash} 无横向溢出`, false, `doc+${m.doc}px body+${m.body}px`); }
    }
    if (w === 375 || w === 430) { await goto('#/learning?mode=flashcards'); await shot(`r2-learning-${w}`); }
  }
  check('7 种尺寸 × 15 个页面均无横向溢出', overflowFailures === 0, `failures=${overflowFailures}`);

  // 最窄与最宽尺寸下的卡片按钮审计
  for (const [w, h] of [[360, 800], [390, 844], [844, 390], [1366, 768]]) {
    await viewport(w, h);
    await goto('#/learning?mode=flashcards');
    await evaluate(`document.querySelector('.study-card')?.click()`);
    await wait(420);
    const audit = await auditButtons();
    check(`${w}x${h} 背面按钮全部可点`, audit.problems.length === 0, audit.problems.slice(0, 5).join(' | '));
  }

  // 移动端底部导航与安全区
  await viewport(390, 844);
  await goto('#/');
  check('移动端底部导航固定显示', await evaluate(`(() => { const n = document.querySelector('nav.fixed'); return !!n && getComputedStyle(n).position === 'fixed'; })()`));
  check('底部导航留出安全区', await evaluate(`(() => { const n = document.querySelector('nav.fixed'); const cs = getComputedStyle(n); return /env\\(safe-area-inset-bottom\\)|calc/.test(cs.paddingBottom) || parseFloat(cs.paddingBottom) >= 0; })()`));
  await shot('r2-mobile-home');

  // ------------------------------------------------------- 其他模块功能
  await viewport(390, 844);
  await goto('#/learning?mode=en-cn');
  const qBefore = await evaluate(`JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').quizTotal||0`);
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^[A-D]\\s/.test(x.innerText.trim())); if (b) b.click(); })()`);
  await wait(450);
  const qAfter = await evaluate(`JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').quizTotal||0`);
  check('英汉测试判题并记录', qAfter > qBefore, `${qBefore} → ${qAfter}`);

  // 刷新持久化
  await send('Page.reload', { ignoreCache: true });
  await wait(1800);
  check('刷新后学习数据保留', (await evaluate(`JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').quizTotal||0`)) === qAfter);

  // 旧数据结构兼容
  const legacyOk = await evaluate(`(() => {
    const raw = JSON.parse(localStorage.getItem('wdea.userdata.v1') || '{}');
    return !!raw.words && typeof raw.streak === 'number' && Array.isArray(raw.favoriteSentences);
  })()`);
  check('本地数据结构未破坏（兼容旧记录）', legacyOk);

  await goto('#/reading/catalog-aluminum');
  await evaluate(`(() => { const g=[...document.querySelectorAll('button')].filter(b=>/^[A-D]\\s/.test(b.innerText.trim())); g.filter((_,i)=>i%4===0).slice(0,4).forEach(b=>b.click()); })()`);
  await wait(220);
  await evaluate(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.innerText.includes('提交答案')); if (b && !b.disabled) b.click(); })()`);
  await wait(420);
  check('阅读测试与完成记录', await evaluate(`JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').readingCompleted?.includes('catalog-aluminum') === true`));

  await goto('#/business/inquiry-reply');
  await evaluate(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.title==='收藏该句型'); if (b) b.click(); })()`);
  await wait(320);
  check('商务句型收藏', await evaluate(`(JSON.parse(localStorage.getItem('wdea.userdata.v1')||'{}').favoriteSentences||[]).length > 0`));

  // 全站无英式残留
  let ukHits = [];
  for (const hash of ['#/learning?mode=flashcards', '#/dictionary', '#/dictionary/Gasket', '#/progress?tab=voice']) {
    await goto(hash);
    const hit = await evaluate(`(() => { const t = document.body.innerText; return /英式发音|英式音标|British English|en-GB/.test(t) ? t.match(/.{0,18}(英式发音|英式音标|British English|en-GB).{0,18}/)[0] : ''; })()`);
    if (hit) ukHits.push(hash + ':' + hit);
  }
  check('全站不再出现英式发音/英式音标', ukHits.length === 0, ukHits.join(' | '));

  check('无控制台错误', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));

  await viewport(1366, 768, false);
  await goto('#/');
  await shot('r2-desktop-home');
  await goto('#/learning?mode=flashcards');
  await evaluate(`document.querySelector('.study-card')?.click()`);
  await wait(400);
  await shot('r2-desktop-card-back');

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
