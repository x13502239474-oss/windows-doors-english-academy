// 数据质量检查脚本：npx esbuild scripts/validate-data.ts --bundle --platform=node --format=esm --outfile=/tmp/wdea-validate.mjs && node /tmp/wdea-validate.mjs
import { vocab1 } from '../src/data/vocab-1';
import { vocab2 } from '../src/data/vocab-2';
import { vocab3 } from '../src/data/vocab-3';
import { vocab4 } from '../src/data/vocab-4';
import { vocabulary, findWord } from '../src/data';
import { CATEGORIES } from '../src/data/categories';
import { knowledgeArticles } from '../src/data/knowledge';
import { readingMaterials } from '../src/data/readings';
import { businessScenarios } from '../src/data/businessScenarios';

const raw = [...vocab1, ...vocab2, ...vocab3, ...vocab4];
const issues: string[] = [];
const keys = raw.map((w) => w.en.trim().toLowerCase());
const dupes = keys.filter((k, i) => keys.indexOf(k) !== i);
if (dupes.length) issues.push(`重复词头: ${Array.from(new Set(dupes)).join(', ')}`);

const required = ['pos', 'cn', 'enDef', 'context', 'example', 'exampleCn'] as const;
let missingUs = 0;
for (const w of raw) {
  for (const f of required) if (!String(w[f] ?? '').trim()) issues.push(`${w.en}: 缺少 ${f}`);
  if (!CATEGORIES.some((c) => c.key === w.category)) issues.push(`${w.en}: 分类无效 ${w.category}`);
  if (!['beginner', 'intermediate', 'advanced'].includes(w.difficulty)) issues.push(`${w.en}: 难度无效`);
  for (const r of w.related) if (!findWord(r)) issues.push(`${w.en}: 关联词未找到 ${r}`);
}
for (const w of vocabulary) if (!String(w.ipaUs ?? '').trim()) missingUs += 1;

const byCat: Record<string, number> = {};
const byLevel: Record<string, number> = {};
for (const w of vocabulary) { byCat[w.category] = (byCat[w.category] ?? 0) + 1; byLevel[w.difficulty] = (byLevel[w.difficulty] ?? 0) + 1; }

for (const a of knowledgeArticles) {
  if (!a.sections.length) issues.push(`知识文章 ${a.id} 无章节`);
  for (const s of a.sections) { if (!s.body.trim()) issues.push(`知识文章 ${a.id} 有空章节`); }
  for (const w of a.relatedWords) if (!findWord(w)) issues.push(`知识文章 ${a.id}: 关联词未找到 ${w}`);
}
for (const r of readingMaterials) {
  if (!r.paragraphs.length || !r.quiz.length) issues.push(`阅读材料 ${r.id} 内容不完整`);
  r.quiz.forEach((q, i) => { if (!q.options[q.answer]) issues.push(`阅读材料 ${r.id} 第 ${i + 1} 题答案越界`); });
  for (const p of r.paragraphs) for (const term of Object.keys(p.highlights)) {
    if (!p.en.toLowerCase().includes(term.toLowerCase())) issues.push(`阅读材料 ${r.id}: 标注词未出现 ${term}`);
  }
}
for (const s of businessScenarios) {
  if (!s.dialogue.length || !s.template.trim() || !s.keyExpressions.length) issues.push(`商务场景 ${s.id} 内容不完整`);
}

console.log('VOCAB TOTAL:', vocabulary.length);
console.log('MISSING US IPA:', missingUs);
const sorted = vocabulary.every((w, i, arr) => i === 0 || arr[i - 1].en.localeCompare(w.en, 'en', { sensitivity: 'base' }) <= 0);
console.log('A-Z SORTED:', sorted);
console.log('BY CATEGORY:', JSON.stringify(byCat));
console.log('BY LEVEL:', JSON.stringify(byLevel));
console.log('KNOWLEDGE:', knowledgeArticles.length, 'articles,', knowledgeArticles.reduce((n, a) => n + a.sections.length, 0), 'sections');
console.log('READINGS:', readingMaterials.length, 'materials,', readingMaterials.reduce((n, r) => n + r.quiz.length, 0), 'quiz questions');
console.log('BUSINESS:', businessScenarios.length, 'scenarios,', businessScenarios.reduce((n, s) => n + s.dialogue.length, 0), 'dialogue lines');
console.log('ISSUES:', issues.length);
if (issues.length) console.log(issues.slice(0, 80).join('\n'));
