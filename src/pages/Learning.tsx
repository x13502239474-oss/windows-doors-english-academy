import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Dices, Eye,
  Headphones, Keyboard, Layers3, ListChecks, RotateCcw, Shuffle, Star, X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { findWord, vocabulary } from '../data';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { DifficultyBadge, EmptyState, PageIntro, SpeakButton } from '../components/ui';
import { resolveRelated } from '../data';
import { todayKey, useUserStore } from '../store/UserStore';
import type { CategoryKey, Vocabulary } from '../types';

type Mode = 'flashcards' | 'en-cn' | 'cn-en' | 'spelling' | 'listening' | 'random' | 'mixed' | 'review';

const MODES: { key: Mode; label: string; en: string; icon: LucideIcon }[] = [
  { key: 'flashcards', label: '单词卡片', en: 'Flashcards', icon: Layers3 },
  { key: 'en-cn', label: '英汉测试', en: 'EN → CN', icon: ListChecks },
  { key: 'cn-en', label: '汉英测试', en: 'CN → EN', icon: ListChecks },
  { key: 'spelling', label: '拼写测试', en: 'Spelling', icon: Keyboard },
  { key: 'listening', label: '听力辨词', en: 'Listening', icon: Headphones },
  { key: 'random', label: '随机抽词', en: 'Random', icon: Dices },
  { key: 'mixed', label: '混合测试', en: 'Mixed', icon: Shuffle },
  { key: 'review', label: '待复习', en: 'Review', icon: RotateCcw },
];

interface Question { word: Vocabulary; options: Vocabulary[]; answerIndex: number }

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeQuestions(pool: Vocabulary[], count: number): Question[] {
  const sampled = shuffle(pool).slice(0, count);
  return sampled.map((word) => {
    const sameCategory = pool.filter((w) => w.category === word.category && w.en !== word.en && w.cn !== word.cn);
    const others = pool.filter((w) => w.en !== word.en && w.cn !== word.cn);
    const distractors = shuffle(sameCategory.length >= 3 ? sameCategory : others).slice(0, 3);
    const options = shuffle([word, ...distractors]);
    return { word, options, answerIndex: options.findIndex((o) => o.en === word.en) };
  });
}

function Flashcards({ pool }: { pool: Vocabulary[] }) {
  const { getRecord, recordStudy, toggleFavorite, setMastered, markReview } = useUserStore();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const word = pool[Math.min(index, pool.length - 1)];

  useEffect(() => {
    if (word && !getRecord(word.en).seen) recordStudy(word.en);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word?.en]);
  useEffect(() => { setFlipped(false); }, [index]);

  const move = useCallback((delta: number) => setIndex((i) => (i + delta + pool.length) % pool.length), [pool.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); setFlipped((v) => !v); }
      if (e.code === 'ArrowRight') move(1);
      if (e.code === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [move]);

  if (!word) return <EmptyState title="该分类暂无词汇" />;
  const rec = getRecord(word.en);
  const related = resolveRelated(word);

  return (
    <div className="mx-auto max-w-[900px] px-5 pb-10">
      <div className="mb-5 flex items-center justify-between text-xs">
        <span className="label-mono text-blueprint">CARD {String(index + 1).padStart(2, '0')} / {String(pool.length).padStart(2, '0')}</span>
        <span className="flex items-center gap-1.5 text-muted"><Eye size={14} /> 空格键翻面 · ← → 切换</span>
      </div>
      <div className="flip-scene">
        <div className={`flip-card ${flipped ? 'flipped' : ''}`}>
          <div className="flip-face min-h-[420px] border border-line bg-white md:min-h-[440px]">
            <button type="button" onClick={() => setFlipped((v) => !v)} className="flex min-h-[420px] w-full flex-col items-center justify-center px-6 py-10 text-center md:min-h-[440px]">
              <span className="label-mono text-muted">{CATEGORY_MAP[word.category].en}</span>
              <span className="mt-6 break-words font-editorial text-[36px] leading-tight md:text-[56px]">{word.en}</span>
              <span className="mt-5 font-mono text-sm text-slateink">{word.ipaUk}</span>
              <span className="mt-10 inline-flex items-center gap-2 border-b border-blueprint pb-1 text-xs font-semibold text-blueprint"><Eye size={14} /> 点击卡片查看释义</span>
            </button>
            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2"><SpeakButton text={word.en} compact /><SpeakButton text={word.en} lang="en-US" compact /></div>
          </div>
          <div className="flip-face flip-back min-h-[420px] border border-line bg-[#f8fafb] p-6 md:min-h-[440px] md:p-10">
            <button type="button" onClick={() => setFlipped((v) => !v)} className="absolute right-4 top-4 p-2 text-muted" aria-label="翻回正面"><RotateCcw size={16} /></button>
            <div className="flex flex-wrap items-center gap-3">
              <span className="break-words font-editorial text-2xl md:text-3xl">{word.en}</span>
              <DifficultyBadge level={word.difficulty} />
            </div>
            <p className="mt-4 font-editorial text-2xl text-blueprint md:text-3xl">{word.cn}</p>
            <div className="mt-5 grid gap-3 text-sm leading-7">
              <p><span className="label-mono mr-2 text-muted">EN</span>{word.enDef}</p>
              <p className="border-l-2 border-blueprint pl-4 text-slateink">{word.context}</p>
            </div>
            <div className="mt-5 border-t border-line pt-4">
              <p className="font-editorial text-base italic">{word.example}</p>
              <p className="mt-1 text-xs text-muted">{word.exampleCn}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {related.slice(0, 4).map((r) => <Link key={r.en} to={`/dictionary/${encodeURIComponent(r.en)}`} className="chip" onClick={(e) => e.stopPropagation()}>{r.en}</Link>)}
            </div>
            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between"><SpeakButton text={word.example} compact /><span className="text-[10px] text-muted">点击卡片翻回正面</span></div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => move(-1)} className="btn-outline"><ChevronLeft size={16} /> 上一个</button>
          <button type="button" onClick={() => setFlipped((v) => !v)} className="btn-outline"><RotateCcw size={15} /> 翻面</button>
          <button type="button" onClick={() => move(1)} className="btn-solid">下一个 <ChevronRight size={16} /></button>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => toggleFavorite(word.en)} className={`flex h-10 items-center gap-1.5 border px-3 text-xs ${rec.favorite ? 'border-ochre bg-[#f9f3ea] text-ochre' : 'border-line bg-white text-muted'}`}><Star size={15} fill={rec.favorite ? 'currentColor' : 'none'} />收藏</button>
          <button type="button" onClick={() => markReview(word.en)} className="btn-outline">需要复习</button>
          <button type="button" onClick={() => setMastered(word.en, !rec.mastered)} className={`h-10 border px-4 text-xs font-semibold ${rec.mastered ? 'border-blueprint bg-blueprint text-white' : 'border-ink bg-white'}`}>{rec.mastered ? '已掌握 ✓' : '标记掌握'}</button>
        </div>
      </div>
    </div>
  );
}

function Quiz({ mode, pool }: { mode: Mode; pool: Vocabulary[] }) {
  const { answer, getRecord } = useUserStore();
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions(pool, 10));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<{ word: Vocabulary; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);
  const [spellError, setSpellError] = useState('');
  const { data } = useUserStore();

  const restart = useCallback(() => {
    setQuestions(makeQuestions(pool, 10)); setCurrent(0); setSelected(null); setTyped('');
    setChecked(false); setResults([]); setFinished(false); setSpellError('');
  }, [pool]);
  useEffect(() => { restart(); }, [mode, restart]);

  const q = questions[current];

  useEffect(() => {
    if (mode === 'listening' && q && !finished) {
      const t = window.setTimeout(() => speakWord(q.word.en), 250);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, mode, finished]);

  function speakWord(text: string) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB'; u.rate = 0.88;
      const preferred = window.speechSynthesis.getVoices().find((v) => v.voiceURI === data.voiceURI)
        ?? window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase() === 'en-gb');
      if (preferred) u.voice = preferred;
      window.speechSynthesis.speak(u);
    } catch { /* speech is optional */ }
  }

  const checkAnswer = (choice: number | null) => {
    if (!q || checked) return;
    if (mode === 'spelling') {
      if (!typed.trim()) { setSpellError('请输入英文单词或短语后再提交。'); return; }
      const ok = typed.trim().toLowerCase() === q.word.en.toLowerCase();
      answer(q.word.en, ok);
      setResults((r) => [...r, { word: q.word, correct: ok }]);
      setChecked(true); setSpellError('');
      return;
    }
    if (choice === null) return;
    const ok = q.options[choice].en === q.word.en;
    answer(q.word.en, ok);
    setResults((r) => [...r, { word: q.word, correct: ok }]);
    setSelected(choice); setChecked(true);
  };

  const next = () => {
    if (current + 1 >= questions.length) setFinished(true);
    else { setCurrent((c) => c + 1); setSelected(null); setTyped(''); setChecked(false); setSpellError(''); }
  };

  if (!q || pool.length < 2) return <EmptyState title="词汇数量不足" text="该筛选条件下至少需要 2 个词汇才能生成测试，请选择其他分类。" />;

  if (finished) {
    const correct = results.filter((r) => r.correct).length;
    const wrong = results.filter((r) => !r.correct);
    return (
      <div className="mx-auto max-w-[800px] px-5 pb-12">
        <div className="border border-line bg-white p-6 md:p-10">
          <div className="label-mono text-blueprint">Session report / 本次测试报告</div>
          <div className="mt-6 flex flex-wrap items-end gap-8">
            <div><span className="editorial-num text-6xl text-blueprint">{correct}</span><span className="ml-2 text-muted">/ {results.length} 正确</span></div>
            <div className="editorial-num text-4xl">{Math.round((correct / Math.max(1, results.length)) * 100)}% 正确率</div>
          </div>
          <p className="mt-5 text-sm leading-7 text-slateink">错题已自动加入复习计划，错误次数较多的词汇会在后续练习中更频繁出现。</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {results.map((r, i) => (
              <Link key={i} to={`/dictionary/${encodeURIComponent(r.word.en)}`} className={`flex items-center gap-3 border px-4 py-3 ${r.correct ? 'border-line bg-[#f6f9f6]' : 'border-[#d8b9b3] bg-[#fdf5f3]'}`}>
                {r.correct ? <Check size={15} className="text-[#4f7a4f]" /> : <X size={15} className="text-[#a35644]" />}
                <span className="min-w-0 flex-1 truncate font-mono text-xs font-semibold">{r.word.en}</span>
                <span className="truncate text-[11px] text-muted">{r.word.cn}</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3"><button type="button" onClick={restart} className="btn-solid"><RotateCcw size={15} /> 再测一组</button><Link to="/progress" className="btn-outline">查看学习档案</Link></div>
        </div>
        {wrong.length > 0 && <p className="mt-4 text-center text-xs text-muted">红色条目为本次错题，点击可直接查看详解。</p>}
      </div>
    );
  }

  const prompt = mode === 'en-cn' ? q.word.en
    : mode === 'cn-en' ? q.word.cn
      : mode === 'spelling' ? q.word.cn
        : mode === 'listening' ? '听发音，选择你听到的专业词汇' : q.word.en;

  return (
    <div className="mx-auto max-w-[820px] px-5 pb-10">
      <div className="mb-6 flex items-center justify-between text-xs">
        <span className="label-mono text-blueprint">QUESTION {String(current + 1).padStart(2, '0')} / {questions.length}</span>
        <span className="text-muted">累计正确率 {data.quizTotal ? Math.round((data.quizCorrect / data.quizTotal) * 100) : 0}%</span>
      </div>
      <div className="mb-3 flex gap-1">{questions.map((_, i) => <div key={i} className={`h-1 flex-1 ${i < current ? 'bg-blueprint' : i === current ? 'bg-[#8fb4d4]' : 'bg-[#e6e4de]'}`} />)}</div>

      <div className="border border-line bg-white p-6 md:p-10">
        <div className="label-mono text-muted">{mode === 'listening' ? 'Listening / 听力辨词' : mode === 'spelling' ? 'Spelling / 拼写测试' : mode === 'cn-en' ? 'Chinese to English / 汉英测试' : 'English to Chinese / 英汉测试'}</div>
        <h2 className="mt-5 font-editorial text-2xl leading-relaxed md:text-4xl">{prompt}</h2>
        {mode === 'spelling' && <p className="mt-2 font-mono text-xs text-muted">{q.word.pos} · {CATEGORY_MAP[q.word.category].cn}</p>}
        {mode === 'listening' && <div className="mt-6 flex items-center gap-3"><SpeakButton text={q.word.en} label="重播发音" /><button type="button" onClick={() => speakWord(q.word.en)} className="btn-outline">再听一次 <Headphones size={15} /></button></div>}
        {mode === 'en-cn' && <div className="mt-4 flex items-center gap-3"><SpeakButton text={q.word.en} compact /><span className="font-mono text-xs text-muted">{q.word.ipaUk}</span></div>}

        {mode === 'spelling' ? (
          <div className="mt-8">
            <input autoFocus className="field font-mono text-lg" value={typed} onChange={(e) => { setTyped(e.target.value); setSpellError(''); }}
              onKeyDown={(e) => { if (e.key === 'Enter') checkAnswer(null); }} placeholder="Type the English term..." aria-label="输入英文拼写" />
            {spellError && <p className="mt-2 text-xs text-[#a35644]">{spellError}</p>}
            {checked && <div className={`mt-4 border-l-4 px-4 py-3 text-sm ${typed.trim().toLowerCase() === q.word.en.toLowerCase() ? 'border-[#4f7a4f] bg-[#f2f7f2]' : 'border-[#a35644] bg-[#fdf5f3]'}`}>
              {typed.trim().toLowerCase() === q.word.en.toLowerCase() ? '正确。' : `正确答案：${q.word.en}`}
            </div>}
          </div>
        ) : (
          <div className="mt-8 grid gap-2 sm:grid-cols-2">
            {q.options.map((opt, i) => {
              const isAnswer = opt.en === q.word.en;
              const state = checked ? (isAnswer ? 'border-[#4f7a4f] bg-[#f2f7f2] text-[#315c31]' : i === selected ? 'border-[#a35644] bg-[#fdf5f3] text-[#8b4031]' : 'border-line text-muted') : 'border-line bg-white hover:border-blueprint hover:bg-[#f6f9fb]';
              return (
                <button key={opt.en} type="button" disabled={checked} onClick={() => checkAnswer(i)}
                  className={`flex min-h-[60px] items-center gap-3 border px-4 text-left text-sm transition ${state}`}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-current font-mono text-[11px]">{String.fromCharCode(65 + i)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-mono text-[13px] font-semibold">{mode === 'cn-en' || mode === 'listening' ? opt.en : opt.cn}</span>
                    {(mode === 'cn-en' || mode === 'listening') && <span className="block truncate text-[11px] text-muted">{opt.cn.split('；')[0]}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {checked && <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <div className="text-xs text-muted"><span className="font-mono font-semibold text-ink">{q.word.en}</span> · {q.word.cn}</div>
          <button type="button" onClick={next} className="btn-solid">{current === questions.length - 1 ? '查看报告' : '下一题'} <ArrowRight size={15} /></button>
        </div>}
        {!checked && mode !== 'spelling' && <p className="mt-6 text-[11px] text-muted">选择一个答案后系统会立即判定并记录结果。</p>}
      </div>
    </div>
  );
}

export function Learning() {
  const [params, setParams] = useSearchParams();
  const { data } = useUserStore();
  const today = todayKey();
  const paramMode = (params.get('mode') as Mode) || 'flashcards';
  const mode = MODES.some((m) => m.key === paramMode) ? paramMode : 'flashcards';
  const paramCat = params.get('category') as CategoryKey | 'all' | null;
  const category = paramCat && (paramCat === 'all' || CATEGORIES.some((c) => c.key === paramCat)) ? paramCat : 'all';
  const [mixedCats, setMixedCats] = useState<CategoryKey[]>(CATEGORIES.map((c) => c.key));

  const setMode = (m: Mode) => {
    const next = new URLSearchParams(params);
    next.set('mode', m);
    if (m === 'review') next.delete('category');
    setParams(next);
  };
  const setCategoryFilter = (c: CategoryKey | 'all') => {
    const next = new URLSearchParams(params);
    if (c === 'all') next.delete('category'); else next.set('category', c);
    setParams(next);
  };

  const pool = useMemo(() => {
    if (mode === 'review') {
      return vocabulary.filter((w) => { const r = data.words[w.en]; return r?.seen && r.due && r.due <= today; });
    }
    if (mode === 'mixed') return vocabulary.filter((w) => mixedCats.includes(w.category));
    if (category !== 'all') return vocabulary.filter((w) => w.category === category);
    return vocabulary;
  }, [mode, category, data.words, today, mixedCats]);

  const isQuiz = ['en-cn', 'cn-en', 'spelling', 'listening'].includes(mode);

  return (
    <div>
      <PageIntro kicker="03 / LEARNING CENTER" title="Learning Center" cn="系统化学习中心"
        description="卡片、英汉互译、拼写与听力四种训练方式，配合专项分类与间隔重复复习。每一次作答都会自动记录。"
        right={<div className="label-mono text-right text-muted"><div>TODAY STUDIED</div><div className="editorial-num mt-1 text-3xl text-blueprint">{data.dailyStats[today] ?? 0}</div></div>} />

      <div className="mx-auto max-w-[1180px] px-5 py-8 md:px-10">
        {/* Mode tabs */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {MODES.map((m) => {
            const Icon = m.icon;
            return <button key={m.key} type="button" onClick={() => setMode(m.key)} className={`chip ${mode === m.key ? 'active' : ''}`}>
              <Icon size={14} /> {m.label}
            </button>;
          })}
        </div>

        {/* Category filter */}
        {mode !== 'review' && mode !== 'mixed' && (
          <div className="mt-4 border border-line bg-white p-4">
            <div className="label-mono mb-3 text-blueprint">Scope / 词汇范围</div>
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              <button type="button" className={`chip ${category === 'all' ? 'active' : ''}`} onClick={() => setCategoryFilter('all')}>全部词库</button>
              {CATEGORIES.map((c) => <button key={c.key} type="button" className={`chip ${category === c.key ? 'active' : ''}`} onClick={() => setCategoryFilter(c.key)}>{c.cn}</button>)}
            </div>
          </div>
        )}

        {mode === 'mixed' && (
          <div className="mt-4 border border-line bg-white p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="label-mono text-blueprint">Mixed categories / 混合范围</div>
              <button type="button" className="text-[11px] text-blueprint underline" onClick={() => setMixedCats(mixedCats.length === CATEGORIES.length ? [] : CATEGORIES.map((c) => c.key))}>
                {mixedCats.length === CATEGORIES.length ? '清空选择' : '全部分类'}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => <button key={c.key} type="button" className={`chip ${mixedCats.includes(c.key) ? 'active' : ''}`}
                onClick={() => setMixedCats((prev) => prev.includes(c.key) ? prev.filter((x) => x !== c.key) : [...prev, c.key])}>{c.cn}</button>)}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-line py-3 text-xs text-muted">
          <span>当前范围：<strong className="font-semibold text-ink tabular">{pool.length}</strong> 个词汇</span>
          <div className="flex gap-2">
            {isQuiz && <button type="button" className="text-blueprint underline" onClick={() => {
              const next = new URLSearchParams(params); next.set('mode', 'flashcards'); setParams(next);
            }}>改用卡片学习</button>}
            {!isQuiz && <Link to="/dictionary" className="text-blueprint underline">在词典中浏览</Link>}
          </div>
        </div>

        <div className="mt-6">
          {mode === 'flashcards' || mode === 'random' ? <Flashcards key={`${mode}-${category}`} pool={mode === 'random' ? shuffle(pool) : pool} />
            : <Quiz key={`${mode}-${category}-${mixedCats.join('')}`} mode={mode} pool={pool} />}
        </div>
      </div>
    </div>
  );
}
