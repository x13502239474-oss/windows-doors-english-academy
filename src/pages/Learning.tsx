import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Dices, Eye,
  Headphones, Keyboard, Layers3, ListChecks, RotateCcw, Search, Shuffle,
  SkipForward, Star, Volume2, X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { compareHeadword, displayIpa, findWord, resolveRelated, vocabulary } from '../data';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { DifficultyBadge, EmptyState, PageIntro, SpeakButton } from '../components/ui';
import { todayKey, useUserStore } from '../store/UserStore';
import { useSpeech } from '../hooks/useSpeech';
import type { CategoryKey, Vocabulary } from '../types';

type Mode = 'flashcards' | 'en-cn' | 'cn-en' | 'spelling' | 'listening' | 'random' | 'mixed' | 'review';
type StudyOrder = 'sequential' | 'random';

const MODES: { key: Mode; label: string; en: string; icon: LucideIcon }[] = [
  { key: 'flashcards', label: '单词卡片', en: 'Flashcards', icon: Layers3 },
  { key: 'en-cn', label: '英汉测试', en: 'EN → CN', icon: ListChecks },
  { key: 'cn-en', label: '汉英测试', en: 'CN → EN', icon: ListChecks },
  { key: 'spelling', label: '拼写测试', en: 'Spelling', icon: Keyboard },
  { key: 'listening', label: '听力辨词', en: 'Listening', icon: Headphones },
  { key: 'random', label: '随机卡片', en: 'Random deck', icon: Dices },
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

function StatusPill({ label, tone = 'muted' }: { label: string; tone?: 'muted' | 'blue' | 'copper' | 'green' }) {
  const styles = {
    muted: 'border-line bg-white text-muted',
    blue: 'border-blueprint/30 bg-blueprintlight text-blueprint',
    copper: 'border-ochre/40 bg-[#fbf3e8] text-ochre',
    green: 'border-[#8ba98b] bg-[#f2f7f2] text-[#466b46]',
  };
  return <span className={`inline-flex min-h-6 items-center border px-2 text-[10px] font-semibold tracking-wide ${styles[tone]}`}>{label}</span>;
}

function FlashcardSearch({ query, onQuery, results, onPick }: {
  query: string;
  onQuery: (value: string) => void;
  results: Vocabulary[];
  onPick: (word: Vocabulary) => void;
}) {
  return (
    <div className="relative">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            className="field !min-h-12 !pl-10 !pr-10 text-[15px]"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="搜索英文或中文，例如 Gasket / 密封"
            aria-label="搜索并跳转单词卡片"
          />
          {query && <button type="button" onClick={() => onQuery('')} className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted" aria-label="清除搜索"><X size={16} /></button>}
        </div>
        <span className="label-mono shrink-0 text-muted">全词库搜索 / {vocabulary.length} terms</span>
      </div>
      {query.trim() && (
        <div className="mt-2 max-h-[320px] overflow-y-auto border border-line bg-paper shadow-[0_12px_30px_rgba(23,26,25,.08)]">
          {results.length ? results.map((word) => (
            <button key={word.en} type="button" onClick={() => onPick(word)}
              className="flex w-full items-center gap-3 border-b border-line/70 px-4 py-3 text-left last:border-0 hover:bg-bone focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blueprint">
              <span className="min-w-0 flex-1">
                <span className="block break-words font-example text-[14px] font-semibold text-ink">{word.en}</span>
                <span className="mt-0.5 block break-words text-[11px] leading-5 text-muted">{word.cn}</span>
              </span>
              <span className="hidden shrink-0 text-[10px] text-muted sm:block">{CATEGORY_MAP[word.category].cn}</span>
              <ArrowRight size={14} className="shrink-0 text-blueprint" />
            </button>
          )) : (
            <div className="px-4 py-5 text-xs leading-6 text-muted">没有找到匹配的词条。试试更短的英文单词、中文关键词，或直接浏览词典。</div>
          )}
        </div>
      )}
    </div>
  );
}

function Flashcards({ pool, initialOrder, focusWord, onJumpToWord }: {
  pool: Vocabulary[];
  initialOrder: StudyOrder;
  focusWord?: string;
  onJumpToWord: (word: string) => void;
}) {
  const { getRecord, recordStudy, toggleFavorite, setMastered, markReview } = useUserStore();
  const [order, setOrder] = useState<StudyOrder>(initialOrder);
  const [deckVersion, setDeckVersion] = useState(0);
  const [index, setIndex] = useState(() => {
    if (!focusWord) return 0;
    const target = pool.findIndex((w) => w.en.toLowerCase() === focusWord.toLowerCase());
    return target >= 0 ? target : 0;
  });
  const [flipped, setFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [query, setQuery] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);

  const deck = useMemo(
    () => order === 'sequential' ? pool : shuffle(pool),
    // deckVersion deliberately controls a new random round.
    [pool, order, deckVersion],
  );

  const word = deck[index];
  const rec = word ? getRecord(word.en) : null;
  const related = word ? resolveRelated(word).slice(0, 5) : [];
  const masteredCount = deck.filter((w) => getRecord(w.en).mastered).length;
  const dueCount = deck.filter((w) => { const r = getRecord(w.en); return r.due && r.due <= todayKey(); }).length;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    // Rank by match quality so a headword hit always beats a sentence mention.
    const scored: { word: Vocabulary; score: number }[] = [];
    for (const w of vocabulary) {
      const en = w.en.toLowerCase();
      let score = -1;
      if (en === q) score = 0;
      else if (en.startsWith(q)) score = 1;
      else if (en.includes(q)) score = 2;
      else if (w.cn.toLowerCase().includes(q)) score = 3;
      else if (w.enDef.toLowerCase().includes(q) || w.example.toLowerCase().includes(q)) score = 4;
      if (score >= 0) scored.push({ word: w, score });
    }
    scored.sort((a, b) => a.score - b.score || compareHeadword(a.word.en, b.word.en));
    return scored.slice(0, 10).map((item) => item.word);
  }, [query]);

  useEffect(() => {
    if (!focusWord) return;
    const target = deck.findIndex((w) => w.en.toLowerCase() === focusWord.toLowerCase());
    if (target >= 0) {
      setIndex(target);
      setFlipped(false);
      setCompleted(false);
    }
    // Only react to a new search jump, not every deck render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusWord]);

  useEffect(() => {
    if (word && !getRecord(word.en).seen) recordStudy(word.en);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word?.en]);

  useEffect(() => { setFlipped(false); }, [index]);

  const scrollToCard = useCallback(() => {
    window.setTimeout(() => {
      const card = cardRef.current?.querySelector<HTMLElement>('.study-card');
      (card ?? cardRef.current)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }, []);

  const resetRound = useCallback((nextOrder?: StudyOrder) => {
    if (nextOrder && nextOrder !== order) setOrder(nextOrder);
    if (nextOrder === 'random' || (nextOrder === undefined && order === 'random')) setDeckVersion((v) => v + 1);
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setQuery('');
    scrollToCard();
  }, [order, scrollToCard]);

  const goNext = useCallback(() => {
    setFlipped(false);
    if (index >= deck.length - 1) { setCompleted(true); return; }
    setIndex((i) => Math.min(deck.length - 1, i + 1));
  }, [deck.length, index]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    if (completed) { setCompleted(false); setIndex(Math.max(0, deck.length - 1)); return; }
    setIndex((i) => Math.max(0, i - 1));
  }, [completed, deck.length]);

  const pickSearchResult = (picked: Vocabulary) => {
    setQuery('');
    const target = deck.findIndex((w) => w.en.toLowerCase() === picked.en.toLowerCase());
    if (target >= 0) {
      setIndex(target);
      setFlipped(false);
      setCompleted(false);
      scrollToCard();
    } else {
      onJumpToWord(picked.en);
    }
  };

  if (!pool.length) return <EmptyState title="这个范围还没有词汇" text="请切换到其他分类，或回到全部词库开始学习。" />;

  return (
    <div ref={cardRef} className="mx-auto max-w-[960px] scroll-mt-24">
      <FlashcardSearch query={query} onQuery={setQuery} results={results} onPick={pickSearchResult} />

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-y border-line py-2.5">
        <div className="flex items-center gap-2">
          <div className="inline-flex border border-line bg-white p-0.5" role="group" aria-label="学习顺序">
            <button type="button" onClick={() => resetRound('sequential')}
              className={`inline-flex min-h-9 items-center gap-1.5 px-3 text-[11px] font-semibold transition ${order === 'sequential' ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
              <ListChecks size={13} /> A—Z 顺序
            </button>
            <button type="button" onClick={() => resetRound('random')}
              className={`inline-flex min-h-9 items-center gap-1.5 px-3 text-[11px] font-semibold transition ${order === 'random' ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
              <Shuffle size={13} /> 随机
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
          <span className="label-mono text-muted">{order === 'sequential' ? 'A—Z' : 'RANDOM'} · {String(completed ? deck.length : index + 1).padStart(3, '0')}/{deck.length}</span>
          <span>掌握 <strong className="font-semibold text-blueprint tabular">{masteredCount}</strong></span>
          <span>待复习 <strong className="font-semibold text-ochre tabular">{dueCount}</strong></span>
        </div>
      </div>

      <div className="mt-2 h-1.5 w-full bg-[#e5dfd3]">
        <div className="h-1.5 bg-blueprint transition-all duration-300" style={{ width: `${Math.min(100, ((completed ? deck.length : index + 1) / deck.length) * 100)}%` }} />
      </div>

      {completed || !word ? (
        <div className="study-card mt-4 flex min-h-[360px] flex-col items-center justify-center px-6 py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center border border-blueprint/30 bg-blueprintlight text-blueprint"><Check size={26} /></div>
          <div className="mt-5 label-mono text-blueprint">ROUND COMPLETE</div>
          <h2 className="mt-3 font-editorial text-3xl">这一轮完成了。</h2>
          <p className="mt-3 max-w-md text-sm leading-7 text-muted">你走完了 {deck.length} 张卡片。可以重新开始，或换一个随机顺序继续巩固。</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => resetRound(order === 'random' ? 'random' : 'sequential')} className="btn-solid"><RotateCcw size={15} /> 重新开始</button>
            <button type="button" onClick={() => resetRound('random')} className="btn-outline"><Shuffle size={15} /> 打乱再来一轮</button>
            <Link to="/progress" className="btn-outline">查看学习档案</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-4">
            <article
              key={`${word.en}-${flipped ? 'back' : 'front'}`}
              className={`study-card card-flip-in ${flipped ? 'study-card-back' : 'study-card-front'} cursor-pointer`}
              onClick={() => setFlipped((v) => !v)}
              role="button"
              tabIndex={0}
              aria-label={flipped ? '翻回单词正面' : '翻转查看中文释义'}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((v) => !v); } }}
            >
              <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5 md:px-8">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <span className="label-mono text-blueprint">{CATEGORY_MAP[word.category].code} / {CATEGORY_MAP[word.category].en}</span>
                  <DifficultyBadge level={word.difficulty} />
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {rec?.mastered && <StatusPill label="已掌握" tone="green" />}
                  {rec?.favorite && <StatusPill label="已收藏" tone="copper" />}
                  {!rec?.mastered && rec?.due && rec.due <= todayKey() && <StatusPill label="待复习" tone="blue" />}
                  {!rec?.seen && <StatusPill label="未学习" />}
                </div>
              </div>

              {!flipped ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center px-5 py-10 text-center md:min-h-[390px] md:px-10 md:py-12">
                  <div className="label-mono text-muted">TERM / 词条</div>
                  <h2 className="mt-5 max-w-full [overflow-wrap:anywhere] font-editorial text-[34px] leading-[1.08] tracking-[-0.02em] sm:text-[46px] md:text-[64px]">{word.en}</h2>
                  <div className="mt-4 font-ipa text-[15px] tracking-wide text-slateink md:text-base">{displayIpa(word)}</div>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] text-muted">
                    <span>{word.pos}</span><span>·</span><span>{CATEGORY_MAP[word.category].cn}</span>
                  </div>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
                    <SpeakButton text={word.en} label="播放美式发音" />
                    <button type="button" onClick={(e) => { e.stopPropagation(); setFlipped(true); }} className="btn-outline"><Eye size={15} /> 查看释义</button>
                  </div>
                  <p className="mt-7 text-[11px] tracking-wide text-muted">点击卡片任意位置翻转 · 美式英语</p>
                </div>
              ) : (
                <div className="px-5 py-6 md:px-8 md:py-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                    <div className="min-w-0">
                      <h2 className="[overflow-wrap:anywhere] font-editorial text-[26px] leading-tight md:text-[36px]">{word.en}</h2>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="font-ipa text-[13px] text-slateink">{displayIpa(word)}</span>
                        <SpeakButton text={word.en} label="播放美式发音" compact />
                      </div>
                    </div>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setFlipped(false); }} className="inline-flex min-h-10 items-center gap-1.5 border border-line bg-white px-3 text-[11px] font-semibold text-muted hover:border-ink hover:text-ink"><RotateCcw size={14} /> 翻回正面</button>
                  </div>

                  <div className="mt-5 border-l-[3px] border-ochre pl-4">
                    <div className="label-mono text-muted">Chinese meaning / 中文释义</div>
                    <p className="mt-2 text-[18px] font-semibold leading-8 text-ink md:text-xl">{word.cn}</p>
                  </div>

                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                      <div className="label-mono text-blueprint">Simple English / 英文解释</div>
                      <p className="mt-2 font-example text-[14px] leading-7 text-slateink">{word.enDef}</p>
                    </div>
                    <div>
                      <div className="label-mono text-blueprint">Professional context / 专业语境</div>
                      <p className="mt-2 text-[13px] leading-7 text-slateink">{word.context}</p>
                    </div>
                  </div>

                  <div className="mt-6 border border-line bg-bone/60 p-4 md:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="label-mono text-blueprint">Industry example / 行业例句</div>
                      <SpeakButton text={word.example} label="朗读例句" compact />
                    </div>
                    <p className="example-en mt-3">{word.example}</p>
                    <p className="example-cn mt-2">{word.exampleCn}</p>
                  </div>

                  {related.length > 0 && (
                    <div className="mt-6">
                      <div className="label-mono text-blueprint">Related terms / 关联词汇</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {related.map((r) => (
                          <Link key={r.en} to={`/dictionary/${encodeURIComponent(r.en)}`} onClick={(e) => e.stopPropagation()} className="chip">
                            {r.en}<span className="hidden text-[10px] text-muted sm:inline">{r.cn.split('；')[0]}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          </div>

          <div className="mt-5 border border-line bg-white p-3 md:p-4">
            <div className="grid grid-cols-3 gap-2">
              <button type="button" onClick={goPrev} disabled={index === 0} aria-label="上一个单词" className="btn-outline min-h-12 disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={17} /> <span className="hidden sm:inline">上一个</span><span className="sm:hidden">上一张</span></button>
              <button type="button" onClick={() => setFlipped((v) => !v)} aria-label={flipped ? '翻回正面' : '翻转查看释义'} className="btn-solid min-h-12"><RotateCcw size={16} /> <span className="hidden sm:inline">{flipped ? '翻回正面' : '翻面'}</span><span className="sm:hidden">{flipped ? '正面' : '翻面'}</span></button>
              <button type="button" onClick={goNext} aria-label={index >= deck.length - 1 ? '完成本轮' : '下一个单词'} className="btn-outline min-h-12">{index >= deck.length - 1 ? '完成' : <><span className="hidden sm:inline">下一个</span><span className="sm:hidden">下一张</span></> } <ChevronRight size={17} /></button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              <button type="button" onClick={() => toggleFavorite(word.en)} className={`action-btn ${rec?.favorite ? '!border-ochre !bg-[#fbf3e8] !text-ochre' : ''}`}><Star size={15} fill={rec?.favorite ? 'currentColor' : 'none'} /> {rec?.favorite ? '已收藏' : '收藏'}</button>
              <button type="button" onClick={() => setMastered(word.en, !rec?.mastered)} className={`action-btn ${rec?.mastered ? '!border-blueprint !bg-blueprint !text-white' : ''}`}><Check size={15} /> {rec?.mastered ? '已掌握' : '标记掌握'}</button>
              <button type="button" onClick={() => markReview(word.en)} className="action-btn"><RotateCcw size={15} /> 待复习</button>
              <button type="button" onClick={() => goNext()} className="action-btn"><SkipForward size={15} /> 暂时跳过</button>
              <SpeakButton text={word.en} label="播放美式发音" compact />
              <Link to={`/dictionary/${encodeURIComponent(word.en)}`} className="action-btn"><Eye size={15} /> 完整释义</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Quiz({ mode, pool }: { mode: Mode; pool: Vocabulary[] }) {
  const { answer, getRecord, data } = useUserStore();
  const { speak, error: speechError } = useSpeech(data.voiceURI);
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions(pool, 10));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<{ word: Vocabulary; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);
  const [spellError, setSpellError] = useState('');

  const restart = useCallback(() => {
    setQuestions(makeQuestions(pool, 10)); setCurrent(0); setSelected(null); setTyped('');
    setChecked(false); setResults([]); setFinished(false); setSpellError('');
  }, [pool]);
  useEffect(() => { restart(); }, [mode, restart]);

  const q = questions[current];

  useEffect(() => {
    if (mode === 'listening' && q && !finished) {
      const t = window.setTimeout(() => speak(q.word.en), 350);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, mode, finished]);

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
      <div className="mx-auto max-w-[800px]">
        <div className="study-card p-6 md:p-10">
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
                <span className="min-w-0 flex-1 break-words font-example text-xs font-semibold">{r.word.en}</span>
                <span className="break-words text-[11px] text-muted">{r.word.cn}</span>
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
    <div className="mx-auto max-w-[820px]">
      <div className="mb-6 flex items-center justify-between text-xs">
        <span className="label-mono text-blueprint">QUESTION {String(current + 1).padStart(2, '0')} / {questions.length}</span>
        <span className="text-muted">累计正确率 {data.quizTotal ? Math.round((data.quizCorrect / data.quizTotal) * 100) : 0}%</span>
      </div>
      <div className="mb-3 flex gap-1">{questions.map((_, i) => <div key={i} className={`h-1 flex-1 ${i < current ? 'bg-blueprint' : i === current ? 'bg-[#8fb4d4]' : 'bg-[#e6e4de]'}`} />)}</div>

      <div className="study-card p-6 md:p-10">
        <div className="label-mono text-muted">{mode === 'listening' ? 'Listening / 听力辨词' : mode === 'spelling' ? 'Spelling / 拼写测试' : mode === 'cn-en' ? 'Chinese to English / 汉英测试' : 'English to Chinese / 英汉测试'}</div>
        <h2 className="mt-5 break-words font-editorial text-2xl leading-relaxed md:text-4xl">{prompt}</h2>
        {mode === 'spelling' && <p className="mt-2 font-example text-xs text-muted">{q.word.pos} · {CATEGORY_MAP[q.word.category].cn}</p>}
        {mode === 'listening' && <div className="mt-6 flex flex-wrap items-center gap-3"><SpeakButton text={q.word.en} label="重播美式发音" /><span className="text-[11px] text-muted">仅使用美式英语语音</span></div>}
        {mode === 'en-cn' && <div className="mt-4 flex flex-wrap items-center gap-3"><SpeakButton text={q.word.en} compact /><span className="font-ipa text-xs text-muted">{displayIpa(q.word)}</span></div>}
        {speechError && <p className="mt-3 text-[11px] leading-5 text-[#a35644]">{speechError}</p>}

        {mode === 'spelling' ? (
          <div className="mt-8">
            <input autoFocus className="field font-example text-lg" value={typed} onChange={(e) => { setTyped(e.target.value); setSpellError(''); }}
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
                  className={`flex min-h-[60px] items-center gap-3 border px-4 py-2 text-left text-sm transition ${state}`}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-current font-mono text-[11px]">{String.fromCharCode(65 + i)}</span>
                  <span className="min-w-0 flex-1">
                    <span className={`block break-words text-[13px] font-semibold leading-6 ${mode === 'cn-en' || mode === 'listening' ? 'font-example' : ''}`}>{mode === 'cn-en' || mode === 'listening' ? opt.en : opt.cn}</span>
                    {(mode === 'cn-en' || mode === 'listening') && <span className="mt-0.5 block break-words text-[11px] leading-5 text-muted">{opt.cn.split('；')[0]}</span>}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {checked && <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          <div className="text-xs text-muted"><span className="font-example font-semibold text-ink">{q.word.en}</span> · {q.word.cn}</div>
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
  const focusWord = params.get('word') ?? undefined;

  const setMode = (m: Mode) => {
    const next = new URLSearchParams(params);
    next.set('mode', m);
    next.delete('word');
    if (m === 'review') next.delete('category');
    setParams(next);
  };
  const setCategoryFilter = (c: CategoryKey | 'all') => {
    const next = new URLSearchParams(params);
    next.delete('word');
    if (c === 'all') next.delete('category'); else next.set('category', c);
    setParams(next);
  };
  const jumpToWord = (en: string) => {
    const next = new URLSearchParams(params);
    next.set('mode', 'flashcards');
    next.delete('category');
    next.set('word', en);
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
      <PageIntro compact kicker="03 / LEARNING STUDIO" title="Learning Studio" cn="系统化学习中心"
        description="以单词卡片为核心，配合英汉互译、拼写与听力训练。顺序学习、随机抽词与全词库搜索都在同一个学习台完成。"
        right={<div className="hidden text-right sm:block"><div className="label-mono text-muted">TODAY STUDIED</div><div className="editorial-num mt-1 text-4xl text-blueprint">{data.dailyStats[today] ?? 0}</div><div className="mt-1 text-[10px] text-muted">今日学习量</div></div>} />

      <div className="mx-auto max-w-[1180px] px-4 py-5 sm:px-5 md:px-10 md:py-8">
        <div className="relative">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2 pr-8 md:flex-wrap md:overflow-visible md:pr-1">
            {MODES.map((m) => {
              const Icon = m.icon;
              return <button key={m.key} type="button" onClick={() => setMode(m.key)} className={`chip shrink-0 ${mode === m.key ? 'active' : ''}`}>
                <Icon size={14} /> {m.label}
              </button>;
            })}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-bone to-transparent sm:hidden" aria-hidden="true" />
        </div>

        {mode !== 'review' && mode !== 'mixed' && (
          <div className="mt-2 flex items-center gap-2 overflow-hidden">
            <span className="label-mono hidden shrink-0 text-blueprint sm:block">Scope</span>
            <div className="relative min-w-0 flex-1">
              <div className="no-scrollbar flex gap-2 overflow-x-auto py-1 pr-8 md:flex-wrap md:overflow-visible md:pr-0">
                <button type="button" className={`chip shrink-0 ${category === 'all' ? 'active' : ''}`} onClick={() => setCategoryFilter('all')}>全部词库</button>
                {CATEGORIES.map((c) => <button key={c.key} type="button" className={`chip shrink-0 ${category === c.key ? 'active' : ''}`} onClick={() => setCategoryFilter(c.key)}>{c.cn}</button>)}
              </div>
              <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-bone to-transparent sm:hidden" aria-hidden="true" />
            </div>
          </div>
        )}

        {mode === 'mixed' && (
          <div className="mt-3 border border-line bg-paper p-4">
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

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line pb-2 text-[11px] text-muted">
          <span>当前范围 <strong className="font-semibold text-ink tabular">{pool.length}</strong> 个词汇 · 默认 A—Z</span>
          <div className="flex flex-wrap gap-3">
            {isQuiz && <button type="button" className="text-blueprint underline" onClick={() => setMode('flashcards')}>改用卡片学习</button>}
            {!isQuiz && <Link to="/dictionary" className="text-blueprint underline">在词典中浏览</Link>}
          </div>
        </div>

        <div className="mt-4">
          {mode === 'flashcards' || mode === 'random'
            ? <Flashcards
                key={`${mode}-${category}`}
                pool={pool}
                initialOrder={mode === 'random' ? 'random' : 'sequential'}
                focusWord={focusWord}
                onJumpToWord={jumpToWord}
              />
            : <Quiz key={`${mode}-${category}-${mixedCats.join('')}`} mode={mode} pool={pool} />}
        </div>
      </div>
    </div>
  );
}
