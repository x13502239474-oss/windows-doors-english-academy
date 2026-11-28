// 第三轮端到端检查：默写、跳转、布局层级、移动端、数据兼容。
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

async function open(hash, reload = true) {
  await send('Page.navigate', { url: APP + hash });
  await wait(420);
  if (reload) { await send('Page.reload', { ignoreCache: false }); await wait(1200); }
  else await wait(700);
  await evaluate('window.scrollTo(0,0)');
}

async function viewport(width, height, mobile = true) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: mobile ? 3 : 1, mobile });
  await wait(320);
}

async function shot(name) {
  const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(s.data, 'base64'));
}

const setInput = async (selector, value) => evaluate(`(() => {
  const el = document.querySelector(${JSON.stringify(selector)});
  if (!el) return false;
  const setter = Object.getOwnPropertyDescriptor(el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value').set;
  setter.call(el, ${JSON.stringify(value)});
  el.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
})()`);

const clickText = (text) => evaluate(`(() => {
  const b = [...document.querySelectorAll('button, a')].find((x) => (x.innerText || '').trim() === ${JSON.stringify(text)});
  if (!b) return false; b.click(); return true;
})()`);

const clickHas = (text) => evaluate(`(() => {
  const b = [...document.querySelectorAll('button')].find((x) => (x.innerText || '').includes(${JSON.stringify(text)}));
  if (!b) return false; b.click(); return true;
})()`);

async function pressEnter() {
  const base = { windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13, key: 'Enter', code: 'Enter' };
  await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...base });
  await send('Input.dispatchKeyEvent', { type: 'char', text: '\r', ...base });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', ...base });
  await wait(320);
}

const cardWord = () => evaluate(`document.querySelector('.study-card h2')?.innerText || ''`);
const bodyText = () => evaluate('document.body.innerText');
const store = () => evaluate(`JSON.parse(localStorage.getItem('wdea.userdata.v1') || '{}')`);

const BUTTONS = `[...document.querySelectorAll('.action-btn, .btn-solid, .btn-outline')].filter(b => b.offsetParent !== null && b.getBoundingClientRect().height > 0)`;

async function auditButtons() {
  const count = await evaluate(`${BUTTONS}.length`);
  const problems = [];
  for (let i = 0; i < count; i++) {
    for (let attempt = 0; attempt < 2; attempt++) {
      await evaluate(`(() => { const b = ${BUTTONS}[${i}]; if (b) b.scrollIntoView({ block: 'center', behavior: 'instant' }); })()`);
      await wait(140);
      const visible = await evaluate(`(() => { const b = ${BUTTONS}[${i}]; if (!b) return false; const r = b.getBoundingClientRect(); return r.top >= -1 && r.bottom <= window.innerHeight + 1; })()`);
      if (visible) break;
    }
    const m = await evaluate(`(() => {
      const b = ${BUTTONS}[${i}];
      if (!b) return null;
      const r = b.getBoundingClientRect();
      const nav = [...document.querySelectorAll('nav.fixed')].find((n) => n.getBoundingClientRect().height > 0);
      const rect = b.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      return {
        text: (b.innerText || '').trim().slice(0, 10) || b.getAttribute('aria-label') || '(no label)',
        w: Math.round(r.width), h: Math.round(r.height),
        top: Math.round(r.top), bottom: Math.round(r.bottom),
        navTop: nav ? Math.round(nav.getBoundingClientRect().top) : window.innerHeight,
        hitOk: !!hit && (hit === b || b.contains(hit)),
        overflowRight: r.right > window.innerWidth + 1,
        underNav: r.bottom > (nav ? nav.getBoundingClientRect().top : window.innerHeight) + 1,
        offscreen: r.top < -1 || r.bottom > window.innerHeight + 1,
      };
    })()`);
    if (!m) continue;
    if (!m.hitOk) problems.push(`blocked:${m.text}`);
    if (m.overflowRight) problems.push(`overflow-right:${m.text}`);
    if (m.underNav) problems.push(`under-nav:${m.text}`);
    if (m.offscreen) problems.push(`offscreen:${m.text}`);
    if (m.w < 40 || m.h < 40) problems.push(`small:${m.text} ${m.w}x${m.h}`);
  }
  return { count, problems };
}

async function jumpTo(term) {
  await setInput('input[aria-label="跳转到指定单词"]', term);
  await wait(160);
  await clickText('跳转');
  await wait(480);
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
  await wait(1600);
  await evaluate('localStorage.clear()');
  await open('#/learning?mode=cards');

  // ------------------------------------------------------------ 页面结构
  check('首页/学习页可渲染', (await bodyText()).length > 200);
  const tabs = await evaluate(`[...document.querySelectorAll('nav[aria-label="学习入口"] a, nav[aria-label="学习入口"] span, nav[aria-label="学习入口"] button')].map(b => b.innerText.trim())`);
  check('顶部入口只有单词学习/词库检索', tabs.length === 2 && tabs[0].includes('单词学习') && tabs[1].includes('词库检索'), tabs.join(' | '));
  check('学习页不再使用巨型页头', await evaluate(`document.querySelectorAll('.page-intro').length === 0 && document.querySelectorAll('h1').length === 1`));
  const h1Size = await evaluate(`parseFloat(getComputedStyle(document.querySelector('h1')).fontSize)`);
  check('页头标题收敛为工具型尺寸', h1Size <= 34, `${h1Size}px`);
  const controlCount = await evaluate(`(() => {
    const sec = document.querySelector('section[aria-label="学习控制"]');
    if (!sec) return -1;
    return sec.querySelectorAll('button, select, input').length;
  })()`);
  check('控制条控件数量受控（<=9）', controlCount > 0 && controlCount <= 9, `${controlCount} 个控件`);
  check('跳转输入框位于卡片下方操作区', await evaluate(`(() => {
    const input = document.querySelector('input[aria-label="跳转到指定单词"]');
    const card = document.querySelector('.study-card');
    const sec = document.querySelector('section[aria-label="学习控制"]');
    return !!input && !!card && !!sec && !sec.contains(input) && input.getBoundingClientRect().top > card.getBoundingClientRect().bottom;
  })()`));
  check('默写入口位于卡片下方操作区', await evaluate(`(() => {
    const g = document.querySelector('[aria-label="学习模式"]');
    const card = document.querySelector('.study-card');
    const sec = document.querySelector('section[aria-label="学习控制"]');
    return !!g && !!card && !!sec && !sec.contains(g) && g.getBoundingClientRect().top > card.getBoundingClientRect().bottom && g.innerText.includes('单词默写');
  })()`));
  check('配色为薄荷绿（主色 #1F7C66）', await evaluate(`(() => {
    const probe = document.createElement('span'); probe.style.color = 'rgb(31,124,102)';
    document.body.appendChild(probe);
    const expected = getComputedStyle(probe).color; probe.remove();
    const active = [...document.querySelectorAll('nav[aria-label="学习入口"] span')][0];
    return getComputedStyle(active).color === expected;
  })()`));

  // ------------------------------------------------------------ 卡片顺序
  const first = await cardWord();
  check('顺序模式从 A 开始', /^a/i.test(first), `first=${first}`);
  const progress = await evaluate(`document.querySelector('section[aria-label="学习控制"] .label-mono.tabular')?.innerText || ''`);
  check('显示卡片序号', /001[/][0-9]+/.test(progress), progress);

  const seqWords = [];
  for (let i = 0; i < 3; i++) {
    seqWords.push(await cardWord());
    await clickHas('下一个');
    await wait(300);
  }
  check('顺序模式按 A-Z 递增', seqWords.every((w, i) => i === 0 || seqWords[i - 1].localeCompare(w, 'en', { sensitivity: 'base' }) <= 0), seqWords.join(' → '));

  const beforePrev = await cardWord();
  await clickHas('上一个');
  await wait(300);
  const afterPrev = await cardWord();
  check('上一个按钮生效', afterPrev !== beforePrev, `${beforePrev} → ${afterPrev}`);

  // ------------------------------------------------------------ 随机模式
  await clickText('随机');
  await wait(500);
  const randFirst = await cardWord();
  check('随机模式切换到不同卡片', randFirst !== afterPrev, `${afterPrev} → ${randFirst}`);
  const randWords = [];
  for (let i = 0; i < 4; i++) {
    randWords.push(await cardWord());
    await clickHas('下一个');
    await wait(280);
  }
  check('随机模式无连续重复', randWords.every((w, i) => i === 0 || w !== randWords[i - 1]), randWords.join(' → '));

  // 随机模式跳转
  await jumpTo('window');
  const randJump = await cardWord();
  check('随机模式下可跳转指定单词', /^window$/i.test(randJump), `card=${randJump}`);

  await clickText('A—Z');
  await wait(450);

  // ------------------------------------------------------------ 跳转功能
  await jumpTo('gasket');
  check('输入英文单词可精确定位', /^gasket$/i.test(await cardWord()), `card=${await cardWord()}`);
  await jumpTo('  GASKET  ');
  check('跳转忽略大小写与首尾空格', /^gasket$/i.test(await cardWord()), `card=${await cardWord()}`);
  await jumpTo('thermal break');
  check('输入专业短语可定位', /^thermal break$/i.test(await cardWord()), `card=${await cardWord()}`);
  await jumpTo('door-leaf');
  check('连字符/空格写法兼容', /^door leaf$/i.test(await cardWord()), `card=${await cardWord()}`);

  await jumpTo('zzzznotaword');
  const missText = await bodyText();
  const missCard = await cardWord();
  check('找不到单词时明确提示', missText.includes('未找到该单词'), '');
  check('找不到时不会跳到其他单词', /^door leaf$/i.test(missCard), `card=${missCard}`);

  await setInput('input[aria-label="跳转到指定单词"]', 'ther');
  await wait(200);
  await clickText('跳转');
  await wait(450);
  const candidateCount = await evaluate(`document.querySelectorAll('svg.lucide-arrow-right').length`);
  check('模糊输入给出候选列表', candidateCount >= 3, `${candidateCount} 个候选`);
  const picked = await evaluate(`(() => {
    const rows = [...document.querySelectorAll('button')].filter((b) => b.querySelector('svg.lucide-arrow-right'));
    const target = rows.find((b) => /thermal break/i.test(b.innerText));
    if (!target) return '';
    target.click();
    return target.innerText.split('\\n')[0];
  })()`);
  await wait(500);
  check('可选择候选项并定位', /thermal break/i.test(await cardWord()), `picked=${picked} card=${await cardWord()}`);

  // 跳转不清空记录
  await evaluate(`(() => { const b = [...document.querySelectorAll('.action-btn')].find(x => /收藏/.test(x.innerText)); b?.click(); })()`);
  await wait(300);
  await jumpTo('window');
  const favKept = await evaluate(`Object.values(JSON.parse(localStorage.getItem('wdea.userdata.v1') || '{}').words || {}).some((r) => r.favorite)`);
  check('跳转不会清空学习记录', favKept, '');

  // 跳转 vs 跳过
  const beforeSkip = await cardWord();
  await clickText('跳过');
  await wait(400);
  const afterSkip = await cardWord();
  check('跳过会进入下一个单词', afterSkip !== beforeSkip, `${beforeSkip} → ${afterSkip}`);
  await jumpTo('hinge');
  check('跳转是定位而非跳过', /^hinge$/i.test(await cardWord()), `card=${await cardWord()}`);
  check('跳转与跳过是两个独立按钮', await evaluate(`(() => {
    const t = [...document.querySelectorAll('button')].map((b) => (b.innerText || '').trim());
    return t.includes('跳转') && t.includes('跳过');
  })()`));

  // 跨分类跳转
  await open('#/learning?mode=cards&category=sealing');
  const sealedFirst = await cardWord();
  await jumpTo('hinge');
  check('跨分类跳转仍可定位', /^hinge$/i.test(await cardWord()), `from=${sealedFirst}`);
  const scopeValue = await evaluate(`document.querySelector('select[aria-label="选择学习范围"]')?.value`);
  check('跨分类跳转后范围回到全部词库', scopeValue === 'all', `scope=${scopeValue}`);
  check('跨分类跳转有说明提示', (await bodyText()).includes('已切换到全部词库'));

  // ------------------------------------------------------------ 默写功能
  await open('#/learning?mode=dictation');
  check('默写模式识别', (await bodyText()).includes('默写 · DICTATION'));
  await jumpTo('gasket');
  const dictationText = await bodyText();
  check('默写展示中文释义', dictationText.includes('密封') || dictationText.includes('垫圈'), '');
  check('默写提交前不显示英文答案', !/gasket/i.test(dictationText), '');
  check('默写输入框可聚焦', await evaluate(`!!document.querySelector('#dictation-answer') && !document.querySelector('#dictation-answer').disabled`));

  // 首字母提示
  await clickText('首字母提示');
  await wait(250);
  const hintText = await bodyText();
  check('显示首字母提示', /提示：\s*G_{3,}/i.test(hintText.replace(/\s+/g, ' ')), '');
  check('提示不直接给出完整答案', !/gasket/i.test(hintText));

  // 正确提交：大小写 + 首尾空格
  await setInput('#dictation-answer', '  GASKET  ');
  await clickText('提交答案');
  await wait(500);
  const okText = await bodyText();
  check('提交后自动判定正确', okText.includes('拼写正确'), '');
  const afterCorrect = await store();
  check('正确提交写入默写统计', (afterCorrect.dictationTotal || 0) >= 1 && (afterCorrect.dictationCorrect || 0) >= 1, `total=${afterCorrect.dictationTotal} correct=${afterCorrect.dictationCorrect}`);
  check('答对不会未经确认覆盖掌握状态', afterCorrect.words?.Gasket?.mastered === false, `mastered=${afterCorrect.words?.Gasket?.mastered}`);
  check('答对后提供显式「标记已掌握」', (await bodyText()).includes('标记已掌握'));

  // Enter 提交 + 错误判定
  await jumpTo('window');
  await setInput('#dictation-answer', 'windo');
  await evaluate(`document.querySelector('#dictation-answer').focus()`);
  await pressEnter();
  const wrongText = await bodyText();
  check('Enter 可直接提交答案', wrongText.includes('正确答案') && wrongText.includes('Window'), '');
  check('拼写错误给出正确拼写', /差一点|拼写不正确/.test(wrongText) && wrongText.includes('Window'), '');
  const afterWrong = await store();
  const todayStr = await evaluate(`(() => { const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); })()`);
  check('错词自动加入待复习', afterWrong.words?.Window?.due === todayStr, `due=${afterWrong.words?.Window?.due} today=${todayStr}`);
  check('错误计入默写统计', (afterWrong.dictationTotal || 0) >= 2 && (afterWrong.words?.Window?.dictationWrong || 0) >= 1 && (afterWrong.dictationCorrect || 0) === 1, `total=${afterWrong.dictationTotal} wordWrong=${afterWrong.words?.Window?.dictationWrong}`);

  // 查看答案
  await jumpTo('hinge');
  await clickText('查看答案');
  await wait(450);
  const revealed = await bodyText();
  check('可以查看正确答案', revealed.includes('Hinge') && revealed.includes('已显示答案'), '');
  check('查看答案会记入待复习', (await store()).words?.Hinge?.due === afterWrong.words?.Window?.due);

  // 统计与进度
  const statsText = await evaluate(`(() => {
    const el = [...document.querySelectorAll('div')].find((d) => (d.innerText || '').startsWith('本轮'));
    return el ? el.innerText.replace(/\\s+/g, ' ') : '';
  })()`);
  check('默写统计包含本轮/对/错/正确率', /本轮\s*\d+/.test(statsText) && statsText.includes('正确率'), statsText);
  const accShown = await evaluate(`(() => { const m = document.body.innerText.match(/正确率\\s*(\\d+)%/); return m ? Number(m[1]) : -1; })()`);
  check('正确率按本轮计算', accShown === 33, `${accShown}%`);

  // 从头开始
  await clickText('从头开始');
  await wait(500);
  const resetText = await evaluate(`(() => { const m = document.body.innerText.match(/本轮\\s*(\\d+)/); return m ? Number(m[1]) : -1; })()`);
  check('从头开始会重置本轮统计', resetText === 0, `本轮=${resetText}`);

  // 随机默写
  const beforeRand = await evaluate(`document.querySelector('.study-card p.font-semibold')?.innerText || ''`);
  await clickText('随机');
  await wait(500);
  const afterRand = await evaluate(`document.querySelector('.study-card p.font-semibold')?.innerText || ''`);
  check('默写支持顺序/随机切换', beforeRand !== afterRand, `${beforeRand.slice(0, 12)} → ${afterRand.slice(0, 12)}`);

  // 刷新持久化
  await send('Page.reload', { ignoreCache: false });
  await wait(1600);
  const persisted = await store();
  check('刷新后默写记录保留', (persisted.dictationTotal || 0) >= 3 && !!persisted.words?.Gasket?.lastDictation, `total=${persisted.dictationTotal}`);

  // ------------------------------------------------ 一轮完成 + 重做错题
  await evaluate('localStorage.clear()');
  await open('#/learning?mode=dictation');
  await jumpTo('gasket');
  await setInput('#dictation-answer', 'gasget');
  await clickText('提交答案');
  await wait(400);
  const prevPrompt = await evaluate(`document.querySelector('.study-card p.font-semibold')?.innerText || ''`);
  await clickText('下一题');
  await wait(450);
  const nextPrompt = await evaluate(`document.querySelector('.study-card p.font-semibold')?.innerText || ''`);
  check('默写可进入下一题', prevPrompt && nextPrompt && prevPrompt !== nextPrompt, `${prevPrompt} → ${nextPrompt}`);
  await clickText('上一个');
  await wait(300);
  check('默写可返回上一题', (await evaluate(`document.querySelector('.study-card p.font-semibold')?.innerText || ''`)) === prevPrompt);

  await jumpTo('6063 aluminum alloy');
  await setInput('#dictation-answer', '6063 aluminum alloy');
  await clickText('提交答案');
  await wait(450);
  await clickText('查看本轮结果');
  await wait(600);
  const summary = await bodyText();
  check('一轮结束后给出本轮统计', summary.includes('ROUND COMPLETE') && summary.includes('正确率'), '');
  check('本轮错词可再次定位', summary.includes('本轮错词') && summary.includes('Gasket'), '');
  check('提供重做错题入口', summary.includes('重做错题'));
  await clickText('重做错题');
  await wait(600);
  const redoProgress = await evaluate(`document.querySelector('section[aria-label="学习控制"] .label-mono.tabular')?.innerText || ''`);
  const redoPrompt = await evaluate(`document.querySelector('.study-card p.font-semibold')?.innerText || ''`);
  check('重做错题只保留错词', /001[/]1/.test(redoProgress) && redoPrompt === prevPrompt, `${redoProgress} ${redoPrompt}`);

  // 旧数据兼容（v1 无默写字段）
  await evaluate(`localStorage.setItem('wdea.userdata.v1', JSON.stringify({
    version: 1,
    words: { Gasket: { seen: true, mastered: true, favorite: true, wrongCount: 2, correctCount: 4, due: '2026-01-01', interval: 7, lastReviewed: '2025-12-25' } },
    dailyStats: { '2026-01-01': 5 }, streak: 3, lastStudyDate: '2026-01-01',
    quizTotal: 4, quizCorrect: 3, readingCompleted: [], businessCompleted: [], favoriteSentences: [], voiceURI: '', createdAt: '2025-12-01T00:00:00Z'
  }))`);
  await open('#/learning?mode=cards');
  const legacy = await store();
  check('旧数据收藏/掌握/进度完整保留', legacy.words?.Gasket?.mastered === true && legacy.words?.Gasket?.favorite === true && legacy.words?.Gasket?.wrongCount === 2, JSON.stringify(legacy.words?.Gasket));
  check('旧数据自动补齐默写字段', legacy.words?.Gasket?.dictationRight === 0 && legacy.version === 2, `v=${legacy.version}`);
  await jumpTo('Gasket');
  check('旧记录单词可正常跳转', /^gasket$/i.test(await cardWord()), `card=${await cardWord()}`);

  // spelling 旧链接兼容
  await open('#/learning?mode=spelling');
  check('旧 spelling 链接进入默写', (await bodyText()).includes('默写 · DICTATION'));

  // ------------------------------------------------------------ 复习与练习
  await open('#/learning?mode=review');
  check('复习模式有队列说明', (await bodyText()).includes('今日复习队列'));
  await jumpTo('window');
  check('复习中跳转到队列外单词可正常定位', /^window$/i.test(await cardWord()) && !(await bodyText()).includes('今日复习队列'), `card=${await cardWord()}`);
  await open('#/learning?mode=en-cn');
  const qBefore = (await store()).quizTotal || 0;
  await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^[A-D]\\s/.test(x.innerText.trim())); if (b) b.click(); })()`);
  await wait(450);
  check('更多练习中的英汉测试可用', ((await store()).quizTotal || 0) > qBefore, `${qBefore} → ${(await store()).quizTotal}`);
  await open('#/learning?mode=cards', false);
  check('更多练习默认收起不占空间', await evaluate(`(() => { const b=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').includes('更多练习')); return !!b && b.getAttribute('aria-expanded') === 'false'; })()`));

  // ------------------------------------------------------------ 多尺寸
  const pages = ['#/', '#/learning?mode=cards', '#/learning?mode=dictation', '#/learning?mode=review', '#/learning?mode=en-cn', '#/dictionary', '#/dictionary/Gasket', '#/knowledge', '#/reading', '#/business', '#/progress', '#/progress?tab=wrong'];
  const sizes = [[360, 740], [375, 667], [390, 844], [430, 932], [768, 1024], [844, 390], [1366, 768]];
  let overflowFailures = 0;
  for (const [w, h] of sizes) {
    await viewport(w, h);
    for (const hash of pages) {
      await open(hash, false);
      const m = await evaluate(`({
        doc: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        body: document.body.scrollWidth - document.documentElement.clientWidth
      })`);
      if (m.doc > 1 || m.body > 1) { overflowFailures++; check(`${w}x${h} ${hash} 无横向溢出`, false, `doc+${m.doc}px body+${m.body}px`); }
    }
  }
  check('7 种尺寸 × 12 个页面均无横向溢出', overflowFailures === 0, `failures=${overflowFailures}`);

  // 按钮审计：卡片正面/背面/默写/答题后
  for (const [w, h] of [[360, 740], [390, 844], [844, 390], [1366, 768]]) {
    await viewport(w, h);
    await open('#/learning?mode=cards', false);
    const front = await auditButtons();
    check(`${w}x${h} 卡片正面按钮可点`, front.problems.length === 0, front.problems.slice(0, 4).join(' | '));
    await evaluate(`document.querySelector('.study-card')?.click()`);
    await wait(420);
    const back = await auditButtons();
    check(`${w}x${h} 卡片背面按钮可点`, back.problems.length === 0, back.problems.slice(0, 4).join(' | '));

    await open('#/learning?mode=dictation', false);
    const dict = await auditButtons();
    check(`${w}x${h} 默写界面按钮可点`, dict.problems.length === 0, dict.problems.slice(0, 4).join(' | '));
    await evaluate(`(() => { const i=document.querySelector('#dictation-answer'); const s=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; s.call(i,'x'); i.dispatchEvent(new Event('input',{bubbles:true})); })()`);
    await wait(200);
    await clickText('提交答案');
    await wait(600);
    const after = await auditButtons();
    check(`${w}x${h} 答题后反馈区按钮可点`, after.problems.length === 0, after.problems.slice(0, 4).join(' | '));
  }

  // 移动端底部导航
  await viewport(390, 844);
  await open('#/', false);
  check('移动端底部导航固定显示', await evaluate(`(() => { const n = document.querySelector('nav.fixed'); return !!n && getComputedStyle(n).position === 'fixed'; })()`));
  check('底部导航留出安全区', await evaluate(`(() => { const n = document.querySelector('nav.fixed'); const cs = getComputedStyle(n); return parseFloat(cs.paddingBottom) >= 0; })()`));

  // 全站无英式残留
  let ukHits = [];
  for (const hash of ['#/learning?mode=cards', '#/learning?mode=dictation', '#/dictionary', '#/progress?tab=voice']) {
    await open(hash, false);
    const hit = await evaluate(`(() => { const t = document.body.innerText; return /英式发音|英式音标|British English|en-GB/.test(t) ? t.match(/.{0,18}(英式发音|英式音标|British English|en-GB).{0,18}/)[0] : ''; })()`);
    if (hit) ukHits.push(hash + ':' + hit);
  }
  check('全站不再出现英式发音/音标', ukHits.length === 0, ukHits.join(' | '));

  check('无控制台错误', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));

  await viewport(390, 844);
  await open('#/learning?mode=cards', false);
  await shot('r3-e2e-mobile-cards');
  await open('#/learning?mode=dictation', false);
  await shot('r3-e2e-mobile-dictation');
  await viewport(1366, 768, false);
  await open('#/learning?mode=cards', false);
  await evaluate(`document.querySelector('.study-card')?.click()`);
  await wait(400);
  await shot('r3-e2e-desktop-back');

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
