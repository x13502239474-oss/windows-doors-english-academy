import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight, BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, Eye,
  Headphones, Layers3, Lightbulb, ListChecks, PenLine, RotateCcw, Search,
  Shuffle, SkipForward, Star, X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { displayIpa, vocabulary } from '../data';import { CATEGORIES, CATEGORY_MAP, DIFFICULTY_LABEL } from '../data/categories';
import { DifficultyBadge, EmptyState, SpeakButton } from '../components/ui';
import { WordSearchJump } from '../components/WordSearchJump';
import { todayKey, useUserStore } from '../store/UserStore';
import { useSpeech } from '../hooks/useSpeech';
import { buildHint, judgeAnswer, tight } from '../utils/answer';
import type { Verdict } from '../utils/answer';
import type { CategoryKey, Vocabulary } from '../types';

// ---------------------------------------------------------------------------
// Learning studio: three entry points only (cards / dictation / dictionary),
// one shared control bar, one shared study stage. Extra quiz formats are
// deliberately tucked behind a collapsed "more practice" row.
// ---------------------------------------------------------------------------

type StudyTab = 'cards' | 'dictation';
type PracticeMode = 'en-cn' | 'cn-en' | 'listening' | 'mixed';
type Mode = StudyTab | 'review' | PracticeMode;
type StudyOrder = 'sequential' | 'random';

const PRACTICE: { key: PracticeMode; label: string; en: string; icon: LucideIcon }[] = [
  { key: 'en-cn', label: '英汉测试', en: 'EN → CN', icon: ListChecks },
  { key: 'cn-en', label: '汉英测试', en: 'CN → EN', icon: ListChecks },
  { key: 'listening', label: '听力辨词', en: 'Listening', icon: Headphones },
  { key: 'mixed', label: '混合练习', en: 'Mixed', icon: Shuffle },
];

function resolveMode(raw: string | null): Mode {
  if (raw === 'dictation' || raw === 'spelling') return 'dictation';
  if (raw === 'review') return 'review';
  const practice = PRACTICE.find((p) => p.key === raw);
  if (practice) return practice.key;
  return 'cards';
}

const sameWord = (a: string, b: string) => tight(a) === tight(b);

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Question { word: Vocabulary; options: Vocabulary[]; answerIndex: number }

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

interface Round { attempted: number; correct: number; wrong: number; skipped: number; wrongWords: Vocabulary[] }
const emptyRound = (): Round => ({ attempted: 0, correct: 0, wrong: 0, skipped: 0, wrongWords: [] });

function StatusPill({ label, tone = 'muted' }: { label: string; tone?: 'muted' | 'blue' | 'copper' | 'green' }) {
  const styles = {
    muted: 'border-line bg-white text-muted',
    blue: 'border-blueprint/30 bg-blueprintlight text-blueprint',
    copper: 'border-ochre/40 bg-[#fbf3e8] text-ochre',
    green: 'border-[#8ba98b] bg-[#f2f7f2] text-[#466b46]',
  };
  return <span className={`inline-flex min-h-6 items-center border px-2 text-[10px] font-semibold tracking-wide ${styles[tone]}`}>{label}</span>;
}

// ------------------------------- card stage --------------------------------

function CardStage({ word, flipped, onFlip, rec }: {
  word: Vocabulary;
  flipped: boolean;
  onFlip: () => void;
  rec: { mastered: boolean; favorite: boolean; due: string; seen: boolean };
}) {
  const cat = CATEGORY_MAP[word.category];
  return (
    <article
      className={`study-card card-flip-in cursor-pointer ${flipped ? 'study-card-back' : 'study-card-front'}`}
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-label={flipped ? '翻回单词正面' : '翻转查看中文释义'}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onFlip(); } }}
    >
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-2.5 md:px-6">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="label-mono text-blueprint">
            {cat.code}<span className="hidden sm:inline"> / {cat.en}</span>
            <span className="sm:hidden"> · {cat.cn}</span>
          </span>
          <span className="hidden sm:inline-flex"><DifficultyBadge level={word.difficulty} /></span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {rec.mastered && <StatusPill label="已掌握" tone="green" />}
          {rec.favorite && <StatusPill label="已收藏" tone="copper" />}
          {!rec.mastered && rec.due && rec.due <= todayKey() && <StatusPill label="待复习" tone="blue" />}
        </div>
      </div>

      {!flipped ? (
        <div className="flex min-h-[248px] flex-col items-center justify-center px-5 py-7 text-center md:min-h-[340px] md:py-11">
          <div className="label-mono text-muted">TERM / 词条</div>
          <h2 className="mt-4 max-w-full [overflow-wrap:anywhere] font-editorial text-[32px] leading-[1.06] tracking-[-0.02em] sm:text-[42px] md:text-[56px]">{word.en}</h2>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <span className="font-ipa text-[14px] tracking-wide text-slateink md:text-[15px]">{displayIpa(word)}</span>
            <SpeakButton text={word.en} label="播放美式发音" compact />
          </div>
          <div className="mt-2 text-[11px] tracking-wide text-muted">
            {word.pos} · {cat.cn}<span className="sm:hidden"> · {DIFFICULTY_LABEL[word.difficulty]}</span>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <button type="button" onClick={(e) => { e.stopPropagation(); onFlip(); }} className="btn-outline !min-h-11 !text-[12px]"><Eye size={15} /> 查看释义</button>
          </div>
          <p className="mt-5 text-[11px] text-muted">点击卡片任意位置翻面 · 美式英语</p>
        </div>
      ) : (
        <div className="px-4 py-5 md:px-6 md:py-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
            <div className="min-w-0">
              <h2 className="[overflow-wrap:anywhere] font-editorial text-[24px] leading-tight md:text-[32px]">{word.en}</h2>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="font-ipa text-[12.5px] text-slateink">{displayIpa(word)}</span>
                <SpeakButton text={word.en} label="播放美式发音" compact />
                <span className="text-[11px] text-muted">{word.pos}</span>
              </div>
            </div>
            <button type="button" onClick={(e) => { e.stopPropagation(); onFlip(); }}
              className="inline-flex min-h-10 items-center gap-1.5 border border-line bg-white px-2.5 text-[11px] font-semibold text-muted hover:border-ink hover:text-ink">
              <RotateCcw size={14} /> 翻回正面
            </button>
          </div>

          <div className="mt-4 border-l-[3px] border-ochre pl-3.5">
            <div className="label-mono text-muted">中文释义 / Meaning</div>
            <p className="mt-1.5 text-[18px] font-semibold leading-8 text-ink md:text-[20px]">{word.cn}</p>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <div className="label-mono text-blueprint">Simple English</div>
              <p className="mt-1.5 font-example text-[13.5px] leading-7 text-slateink">{word.enDef}</p>
            </div>
            <div>
              <div className="label-mono text-blueprint">专业语境</div>
              <p className="mt-1.5 text-[12.5px] leading-7 text-slateink">{word.context}</p>
            </div>
          </div>

          <div className="mt-4 border border-line bg-bone/60 p-3.5 md:p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="label-mono text-blueprint">行业例句</div>
              <SpeakButton text={word.example} label="朗读例句" compact />
            </div>
            <p className="example-en mt-2">{word.example}</p>
            <p className="example-cn mt-1.5">{word.exampleCn}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {word.related.slice(0, 4).map((rel) => (
                <Link key={rel} to={`/dictionary/${encodeURIComponent(rel)}`} onClick={(e) => e.stopPropagation()}
                  className="chip !min-h-0 !px-2 !py-1 !text-[11px]">{rel}</Link>
              ))}
            </div>
            <Link to={`/dictionary/${encodeURIComponent(word.en)}`} onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-11 items-center gap-1 text-[11px] font-semibold text-blueprint">
              完整词典释义 <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      )}
    </article>
  );
}

// ----------------------------- dictation stage -----------------------------

function DictationStage({ word, mastered, isLast, onResult, onNext, onMaster }: {
  word: Vocabulary;
  mastered: boolean;
  isLast: boolean;
  onResult: (correct: boolean) => void;
  onNext: () => void;
  onMaster: () => void;
}) {
  const [typed, setTyped] = useState('');
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [hint, setHint] = useState(0);
  const [empty, setEmpty] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const cat = CATEGORY_MAP[word.category];
  const hintInfo = hint > 0 ? buildHint(word, hint) : null;
  const ok = verdict?.status === 'correct';
  const close = verdict?.status === 'close';

  useEffect(() => {
    // Only pull focus on pointer/keyboard devices: mobile keyboards are opt-in.
    if (window.matchMedia('(min-width: 900px)').matches) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 140);
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    if (!verdict) return;
    nextRef.current?.focus({ preventScroll: true });
    const el = resultRef.current;
    if (!el) return;
    // Keep the feedback + "next" button reachable when the on-screen keyboard
    // or a long phrase pushes it below the fold.
    const r = el.getBoundingClientRect();
    if (r.bottom > window.innerHeight - 72 || r.top < 56) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [verdict]);

  const submit = () => {
    if (verdict) return;
    if (!typed.trim()) { setEmpty(true); inputRef.current?.focus(); return; }
    const result = judgeAnswer(typed, word);
    setVerdict(result);
    setEmpty(false);
    onResult(result.status === 'correct');
  };

  const reveal = () => {
    if (verdict) return;
    setVerdict({ status: 'revealed', firstDiff: 0, expected: word.en });
    onResult(false);
  };

  const label = ok ? '拼写正确' : close ? '差一点，拼写不完整' : verdict?.status === 'revealed' ? '已显示答案' : '拼写不正确';
  const tone = ok ? 'border-[#4f7a4f] bg-[#f2f7f2]' : 'border-[#a35644] bg-[#fdf5f3]';

  return (
    <article className="study-card study-card-front card-flip-in px-4 py-4 md:px-6 md:py-5">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
        <span className="label-mono text-blueprint">默写 · DICTATION</span>
        <span className="label-mono text-muted">中文 → 英文</span>
      </div>

      <div className="mt-5">
        <div className="label-mono text-muted">请根据中文写出英文</div>
        <p className="mt-2 [overflow-wrap:anywhere] text-[24px] font-semibold leading-[1.55] text-ink md:text-[30px]">{word.cn}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted">
          <span>{word.pos}</span><span>·</span><span>{cat.cn}</span><span>·</span><span>{DIFFICULTY_LABEL[word.difficulty]}</span>
        </div>
      </div>

      <form className="mt-5" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <label htmlFor="dictation-answer" className="label-mono text-muted">Your answer / 英文答案</label>
        <input
          id="dictation-answer"
          ref={inputRef}
          type="text"
          value={typed}
          onChange={(e) => { setTyped(e.target.value); setEmpty(false); }}
          disabled={!!verdict}
          placeholder="Type the English term…"
          aria-label="输入英文单词答案"
          aria-describedby={hintInfo ? 'dictation-hint' : undefined}
          className={`field mt-1.5 !min-h-[52px] font-example !text-[18px] tracking-[0.01em] ${verdict ? (ok ? '!border-[#7fa07f]' : '!border-[#c08a7c]') : ''}`}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="done"
        />
        {empty && <p className="mt-1.5 text-[11px] text-[#a35644]">请先输入答案，或使用「查看答案」。</p>}
        {!verdict && (
          <button type="submit" className="btn-solid mt-2.5 w-full !min-h-11 md:w-auto md:!px-6">提交答案</button>
        )}
      </form>

      {!verdict && (
        <div className="mt-2 flex flex-wrap items-center gap-1">
          <button type="button" onClick={() => setHint((h) => Math.min(3, h + 1))} disabled={hint >= 3}
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[11px] font-semibold text-blueprint disabled:opacity-40">
            <Lightbulb size={14} /> {hint ? '再提示' : '首字母提示'}
          </button>
          <span className="h-3 w-px bg-line" aria-hidden="true" />
          <button type="button" onClick={reveal} title="查看答案会计为一次错误并加入待复习"
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[11px] font-semibold text-muted hover:text-ink">
            <Eye size={14} /> 查看答案
          </button>
        </div>
      )}

      {hintInfo && !verdict && (
        <p id="dictation-hint" className="mt-1 text-[12px] leading-6 text-slateink">
          提示：
          <span className="ml-1.5 [overflow-wrap:anywhere] font-example text-[15px] font-semibold tracking-[0.24em] text-ink">{hintInfo.mask}</span>
          <span className="ml-1.5 text-[11px] text-muted">（{hintInfo.letters} 个字母）</span>
        </p>
      )}

      {verdict && (
        <div ref={resultRef} role="status" aria-live="polite" className={`mt-4 scroll-mt-16 border-l-[3px] px-3.5 py-3 ${tone}`}>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {ok ? <Check size={15} className="text-[#315c31]" /> : <X size={15} className="text-[#8b4031]" />}
            <span className={`text-[12px] font-bold tracking-wide ${ok ? 'text-[#315c31]' : 'text-[#8b4031]'}`}>{label}</span>
            {!ok && typed.trim() && (
              <span className="text-[11px] text-slateink">你的答案：<span className="font-example line-through">{typed.trim()}</span></span>
            )}
            {close && <span className="text-[11px] text-slateink">第 {verdict.firstDiff} 个字母起有出入</span>}
          </div>

          {!ok && (
            <div className="mt-2 label-mono text-muted">正确答案 / Correct answer</div>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <span className="break-words font-example text-[20px] font-semibold text-ink md:text-[22px]">{word.en}</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="font-ipa text-[12px] text-slateink">{displayIpa(word)}</span>
              <SpeakButton text={word.en} label="播放美式发音" compact />
            </span>
          </div>
          <p className="mt-1 text-[12px] leading-6 text-slateink">{word.cn}</p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <button ref={nextRef} type="button" onClick={onNext} className="btn-solid !min-h-11 !px-4 !text-[12px]">
              {isLast ? '查看本轮结果' : '下一题'} <ArrowRight size={15} />
            </button>
            {ok && !mastered && (
              <button type="button" onClick={onMaster} className="btn-outline !min-h-11 !text-[12px]"><Check size={14} /> 标记已掌握</button>
            )}
            {!ok && <span className="inline-flex min-h-11 items-center gap-1.5 text-[11px] text-[#8b4031]"><RotateCcw size={13} /> 已自动加入待复习</span>}
          </div>

          <div className="mt-2 border-t border-current/10 pt-2">
            <p className="font-example text-[12.5px] leading-6 text-ink">{word.example}</p>
            <p className="mt-0.5 text-[11.5px] leading-6 text-muted">{word.exampleCn}</p>
          </div>
        </div>
      )}
    </article>
  );
}

// ------------------------------ round summary ------------------------------

function RoundSummary({ mode, total, round, onRestart, onRedoWrong, onJump }: {
  mode: StudyTab;
  total: number;
  round: Round;
  onRestart: () => void;
  onRedoWrong: () => void;
  onJump: (word: string) => void;
}) {
  const accuracy = round.attempted ? Math.round((round.correct / round.attempted) * 100) : 0;
  const uniqueWrong = Array.from(new Map(round.wrongWords.map((w) => [w.en, w])).values());
  return (
    <div className="study-card px-5 py-9 text-center md:px-10 md:py-12">
      <div className="mx-auto flex h-14 w-14 items-center justify-center border border-blueprint/30 bg-blueprintlight text-blueprint"><Check size={26} /></div>
      <div className="mt-4 label-mono text-blueprint">ROUND COMPLETE</div>
      <h2 className="mt-2.5 font-editorial text-3xl">这一轮完成了。</h2>

      {mode === 'dictation' ? (
        <>
          <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-px border border-line bg-line">
            {[['作答', String(round.attempted)], ['正确', String(round.correct)], ['错误', String(round.wrong)], ['正确率', `${accuracy}%`]].map(([k, v], i) => (
              <div key={k} className="bg-paper px-1 py-3">
                <div className={`editorial-num text-[22px] leading-none ${i === 3 ? 'text-blueprint' : 'text-ink'}`}>{v}</div>
                <div className="mt-1.5 text-[10px] tracking-wide text-muted">{k}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] leading-6 text-muted">本轮默写作答 {round.attempted} 个词（词库共 {total} 个）。答错与查看答案的词已自动加入待复习。</p>
          {uniqueWrong.length > 0 && (
            <div className="mx-auto mt-4 max-w-lg">
              <div className="label-mono text-muted">本轮错词 · 点击重新定位</div>
              <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                {uniqueWrong.map((w) => (
                  <button key={w.en} type="button" onClick={() => onJump(w.en)} className="chip !min-h-0 !px-2 !py-1 !text-[11px]">{w.en}</button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">你走完了 {total} 张卡片。可以重新开始，或换一个随机顺序继续巩固。</p>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {mode === 'dictation' && uniqueWrong.length > 0 && (
          <button type="button" onClick={onRedoWrong} className="btn-solid"><RotateCcw size={15} /> 重做错题</button>
        )}
        <button type="button" onClick={onRestart} className={mode === 'dictation' && uniqueWrong.length > 0 ? 'btn-outline' : 'btn-solid'}>
          <RotateCcw size={15} /> 重新开始
        </button>
        <Link to="/progress" className="btn-outline">查看学习档案</Link>
      </div>
    </div>
  );
}

// -------------------------------- studio -----------------------------------

function StudyStudio({ mode, pool, scope, order, focusWord, reviewMode, onOrder, onScope, onLeaveReview, onMode }: {
  mode: StudyTab;
  pool: Vocabulary[];
  scope: CategoryKey | 'all';
  order: StudyOrder;
  focusWord?: string;
  reviewMode: boolean;
  onOrder: (order: StudyOrder) => void;
  onScope: (scope: CategoryKey | 'all') => void;
  onLeaveReview: (word: string) => void;
  onMode: (mode: StudyTab) => void;
}) {
  const { getRecord, recordStudy, toggleFavorite, setMastered, markReview, recordDictation } = useUserStore();
  const [deckSeed, setDeckSeed] = useState(0);
  const [override, setOverride] = useState<Vocabulary[] | null>(null);
  const deck = useMemo(
    () => override ?? (order === 'random' ? shuffle(pool) : pool),
    // deckSeed forces a fresh random shuffle on "start over".
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [override, order, pool, deckSeed],
  );

  const [index, setIndex] = useState(() => {
    if (!focusWord) return 0;
    const at = deck.findIndex((w) => sameWord(w.en, focusWord));
    return at >= 0 ? at : 0;
  });
  const [flipped, setFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [round, setRound] = useState<Round>(emptyRound);
  const [jumpText, setJumpText] = useState('');
  const [jumpNote, setJumpNote] = useState('');
  const [candidates, setCandidates] = useState<Vocabulary[]>([]);
  const [panel, setPanel] = useState(false);
  const anchorRef = useRef<string | null>(null);
  const jumpWrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const studioRef = useRef<HTMLDivElement>(null);

  const word = deck[index];
  const rec = word ? getRecord(word.en) : null;
  const masteredCount = deck.filter((w) => getRecord(w.en).mastered).length;
  const dueCount = deck.filter((w) => { const r = getRecord(w.en); return !!r.due && r.due <= todayKey(); }).length;
  const accuracy = round.attempted ? Math.round((round.correct / round.attempted) * 100) : 0;

  const scrollToStage = useCallback(() => {
    window.setTimeout(() => {
      const el = studioRef.current?.querySelector<HTMLElement>('.study-card') ?? studioRef.current;
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }, []);

  // Resolve a pending jump / preserved word after the deck is rebuilt.
  useEffect(() => {
    if (anchorRef.current) {
      const target = deck.findIndex((w) => sameWord(w.en, anchorRef.current as string));
      anchorRef.current = null;
      if (target >= 0) {
        setIndex(target);
        setFlipped(false);
        setCompleted(false);
        return;
      }
    }
    setIndex((i) => (i > deck.length - 1 ? Math.max(0, deck.length - 1) : i));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck]);

  useEffect(() => { setFlipped(false); }, [index]);

  // Deep links (/learning?word=…) and "leave review, show this word" requests.
  useEffect(() => {
    if (!focusWord) return;
    const at = deck.findIndex((w) => sameWord(w.en, focusWord));
    if (at >= 0) { setIndex(at); setFlipped(false); setCompleted(false); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusWord]);

  useEffect(() => {
    // Card browsing marks a word as seen; in dictation the answer itself records it.
    if (mode === 'cards' && word && !getRecord(word.en).seen) recordStudy(word.en);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word?.en, mode]);

  useEffect(() => {
    if (!panel) return;
    panelRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const onDown = (e: MouseEvent) => { if (!jumpWrapRef.current?.contains(e.target as Node)) setPanel(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [panel]);

  // Switching study mode starts a fresh interaction: drop any open suggestion list.
  useEffect(() => {
    setPanel(false);
    setCandidates([]);
    setJumpNote('');
    setJumpText('');
  }, [mode]);

  const suggest = (q: string) => {
    const needle = q.toLowerCase();
    const starts: Vocabulary[] = [];
    const contains: Vocabulary[] = [];
    const cn: Vocabulary[] = [];
    for (const w of vocabulary) {
      const en = w.en.toLowerCase();
      if (en.startsWith(needle)) starts.push(w);
      else if (en.includes(needle)) contains.push(w);
      else if (w.cn.includes(q)) cn.push(w);
    }
    return [...starts, ...contains, ...cn].slice(0, 5);
  };

  const jump = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    setPanel(false);
    setCandidates([]);
    const exact = vocabulary.find((w) => sameWord(w.en, q));
    if (exact) {
      const at = deck.findIndex((w) => w.en === exact.en);
      if (at >= 0) {
        setIndex(at);
        setFlipped(false);
        setCompleted(false);
        setJumpNote('');
        scrollToStage();
      } else {
        const inScope = pool.some((w) => w.en === exact.en);
        if (reviewMode && !inScope) {
          // The queue is a frozen subset; leave it and open the requested word.
          setJumpText('');
          setJumpNote('');
          onLeaveReview(exact.en);
          return;
        }
        anchorRef.current = exact.en;
        if (override) setOverride(null);
        if (!inScope) {
          onScope('all');
          setJumpNote(`「${exact.en}」不在当前范围，已切换到全部词库并定位。`);
        } else {
          setJumpNote(`已退出错题轮，定位到「${exact.en}」。`);
        }
        scrollToStage();
      }
      setJumpText('');
      return;
    }
    const list = suggest(q);
    if (list.length) {
      setCandidates(list);
      setPanel(true);
      setJumpNote('');
    } else {
      setCandidates([]);
      setPanel(true);
      setJumpNote('');
    }
  };

  const advance = (skipped = false) => {
    setFlipped(false);
    if (skipped) setRound((p) => ({ ...p, skipped: p.skipped + 1 }));
    if (index >= deck.length - 1) { setCompleted(true); setPanel(false); return; }
    setIndex((i) => Math.min(deck.length - 1, i + 1));
  };

  const goPrev = () => {
    setFlipped(false);
    if (completed) { setCompleted(false); setIndex(Math.max(0, deck.length - 1)); return; }
    setIndex((i) => Math.max(0, i - 1));
  };

  const restart = (keepOverride = false) => {
    if (!keepOverride) setOverride(null);
    if (order === 'random') setDeckSeed((s) => s + 1);
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setRound(emptyRound());
    setJumpNote('');
    setJumpText('');
    setPanel(false);
    scrollToStage();
  };

  const redoWrong = () => {
    const unique = Array.from(new Map(round.wrongWords.map((w) => [w.en, w])).values());
    if (!unique.length) return;
    setOverride(unique);
    setDeckSeed((s) => s + 1);
    setIndex(0);
    setFlipped(false);
    setCompleted(false);
    setRound(emptyRound());
    scrollToStage();
  };

  const changeOrder = (next: StudyOrder) => {
    setCompleted(false);
    setFlipped(false);
    if (next === order) {
      // Clicking the active order reshuffles the current deck.
      if (next === 'random') { setDeckSeed((s) => s + 1); setIndex(0); setRound(emptyRound()); }
      return;
    }
    // A new order is a new round: start from the top of the fresh deck.
    if (override) setOverride(null);
    anchorRef.current = null;
    setIndex(0);
    setRound(emptyRound());
    onOrder(next);
  };

  const answered = (correct: boolean) => {
    if (!word) return;
    recordDictation(word.en, correct);
    setRound((prev) => ({
      attempted: prev.attempted + 1,
      correct: prev.correct + (correct ? 1 : 0),
      wrong: prev.wrong + (correct ? 0 : 1),
      skipped: prev.skipped,
      wrongWords: correct ? prev.wrongWords : [...prev.wrongWords, word],
    }));
  };

  const progressPct = Math.min(100, ((completed ? deck.length : index + 1) / Math.max(1, deck.length)) * 100);
  const isLast = index >= deck.length - 1;

  if (!pool.length) {
    return (
      <EmptyState
        title={reviewMode ? '今天没有到期词汇' : '这个范围还没有词汇'}
        text={reviewMode ? '间隔重复队列是空的。可以学习新词，明天再来复习。' : '请切换到其他分类，或回到全部词库开始学习。'}
        action={<Link to={reviewMode ? '/learning' : '/dictionary'} className="btn-solid">{reviewMode ? '学习新词' : '浏览词典'}</Link>}
      />
    );
  }

  return (
    <div ref={studioRef} className="scroll-mt-20">
      {/* ---------- control bar ---------- */}
      <section className="border border-line bg-paper" aria-label="学习控制">
        <div className="flex flex-wrap items-center gap-2 p-2.5 md:flex-nowrap">
          {!reviewMode && (
            <label className="flex min-w-0 flex-1 items-center gap-2 md:w-[212px] md:flex-none">
              <span className="label-mono hidden shrink-0 text-muted md:inline">范围</span>
              <select
                aria-label="选择学习范围"
                value={scope}
                onChange={(e) => onScope(e.target.value as CategoryKey | 'all')}
                className="field min-w-0 flex-1 cursor-pointer !min-h-11 !py-0 !text-[16px] md:!text-[12.5px]"
              >
                <option value="all">全部词库 · {vocabulary.length}</option>
                {CATEGORIES.map((c) => {
                  const count = vocabulary.filter((w) => w.category === c.key).length;
                  return <option key={c.key} value={c.key}>{c.cn} · {count}</option>;
                })}
              </select>
            </label>
          )}

          <div className="flex shrink-0 items-center gap-2">
            <span className="label-mono hidden shrink-0 text-muted md:inline">顺序</span>
            <div className="inline-flex border border-line bg-white p-0.5" role="group" aria-label="学习顺序">
              <button type="button" onClick={() => changeOrder('sequential')} aria-pressed={order === 'sequential'}
                className={`inline-flex min-h-11 items-center gap-1 px-2.5 text-[11px] font-semibold transition md:min-h-9 ${order === 'sequential' ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
                <ListChecks size={13} /> A—Z
              </button>
              <button type="button" onClick={() => changeOrder('random')} aria-pressed={order === 'random'}
                className={`inline-flex min-h-11 items-center gap-1 px-2.5 text-[11px] font-semibold transition md:min-h-9 ${order === 'random' ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
                <Shuffle size={13} /> 随机
              </button>
            </div>
          </div>

        </div>

        <div className="flex items-center gap-2 border-t border-line px-2.5 py-2 text-[11px]">
          <span className="label-mono shrink-0 text-blueprint tabular">{String(completed ? deck.length : index + 1).padStart(3, '0')}/{deck.length}</span>
          <div className="h-1 min-w-0 flex-1 bg-[#e8e2d7]" role="progressbar" aria-valuenow={Math.round(progressPct)} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-1 bg-blueprint transition-all duration-300" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="hidden shrink-0 text-muted sm:inline">掌握 <b className="tabular text-ink">{masteredCount}</b></span>
          {!reviewMode && <span className="shrink-0 text-muted">待复习 <b className="tabular text-ochre">{dueCount}</b></span>}
        </div>

        {jumpNote && <div className="border-t border-line bg-[#fbf6ee] px-2.5 py-1.5 text-[11px] leading-5 text-slateink" role="status">{jumpNote}</div>}
      </section>

      {/* ---------- study stage ---------- */}
      <div id="study-stage" className="mt-3 scroll-mt-20">
        {completed ? (
          <RoundSummary
            mode={mode}
            total={deck.length}
            round={round}
            onRestart={() => restart()}
            onRedoWrong={redoWrong}
            onJump={jump}
          />
        ) : word ? (
          mode === 'dictation' ? (
            <DictationStage
              key={`${word.en}-${index}-${deck.length}`}
              word={word}
              mastered={!!rec?.mastered}
              isLast={isLast}
              onResult={answered}
              onNext={() => advance()}
              onMaster={() => setMastered(word.en, true)}
            />
          ) : (
            <CardStage word={word} flipped={flipped} onFlip={() => setFlipped((v) => !v)} rec={rec ?? { mastered: false, favorite: false, due: '', seen: false }} />
          )
        ) : null}
      </div>

      {/* ---------- dictation stats: one thin strip only ---------- */}
      {mode === 'dictation' && !completed && (
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border border-line bg-paper px-2.5 py-1.5 text-[11px] text-muted">
          <span>本轮 <b className="tabular text-ink">{round.attempted}</b></span>
          <span>对 <b className="tabular text-[#4c7a4c]">{round.correct}</b></span>
          <span>错 <b className="tabular text-[#a35644]">{round.wrong}</b></span>
          <span>正确率 <b className="tabular text-blueprint">{accuracy}%</b></span>
          <button type="button" onClick={() => restart()} className="ml-auto inline-flex min-h-11 items-center gap-1 text-[11px] font-semibold text-muted hover:text-ink">
            <RotateCcw size={13} /> 从头开始
          </button>
        </div>
      )}

      {/* ---------- jump + operations: everything below the card ---------- */}
      {!completed && <div className="mt-2.5 border border-line bg-paper">
        {/* jump box (candidate list opens upward so it never falls off-screen) */}
        <div ref={jumpWrapRef} className="relative p-2.5">
          <form onSubmit={(e) => { e.preventDefault(); jump(jumpText); }} className="flex items-stretch gap-1.5">
            <div className="relative min-w-0 flex-1">
              <Search size={15} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={jumpText}
                onChange={(e) => { setJumpText(e.target.value); setPanel(false); }}
                onKeyDown={(e) => { if (e.key === 'Escape') { setPanel(false); setCandidates([]); } }}
                aria-label="跳转到指定单词"
                placeholder="输入英文单词，如 window"
                className="field !min-h-11 !py-0 !pl-8 !pr-2 !text-[16px] md:!text-[13px]"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="go"
              />
            </div>
            <button type="submit" className="btn-solid shrink-0 !min-h-11 !px-3 !text-[12px]">跳转</button>
          </form>

          {panel && (
            <div ref={panelRef} className="absolute bottom-[calc(100%+6px)] left-2.5 right-2.5 z-30 max-h-[38vh] overflow-y-auto border border-line bg-paper shadow-[0_18px_40px_rgba(23,26,25,.16)] sm:max-h-[52vh]">
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="label-mono text-muted">{candidates.length ? '匹配结果' : '无匹配'}</span>
                <button type="button" onClick={() => setPanel(false)} className="flex h-11 w-11 items-center justify-center text-muted" aria-label="关闭候选列表"><X size={16} /></button>
              </div>
              {candidates.length ? candidates.map((w) => (
                <button key={w.en} type="button" onClick={() => { setJumpText(''); jump(w.en); }}
                  className="flex w-full items-center gap-3 border-t border-line/70 px-3 py-2.5 text-left hover:bg-bone">
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-example text-[13px] font-semibold text-ink">{w.en}</span>
                    <span className="mt-0.5 block break-words text-[11px] leading-5 text-muted">{w.cn}</span>
                  </span>
                  <span className="hidden shrink-0 text-[10px] text-muted sm:block">{CATEGORY_MAP[w.category].cn}</span>
                  <ArrowRight size={13} className="shrink-0 text-blueprint" />
                </button>
              )) : (
                <p className="px-3 pb-3 text-xs leading-6 text-muted">
                  未找到该单词「{jumpText.trim()}」。请检查拼写，或只输入前几个字母查看建议。
                </p>
              )}
            </div>
          )}
        </div>

        {jumpNote && <div className="border-t border-line bg-blueprintlight px-2.5 py-1.5 text-[11px] leading-5 text-slateink" role="status">{jumpNote}</div>}

        {/* mode switch + navigation */}
        <div className="grid grid-cols-2 gap-2 border-t border-line px-2.5 py-2 sm:flex sm:items-center">
          <button type="button" onClick={goPrev} disabled={index === 0 && !completed} aria-label="上一个单词"
            className="btn-outline min-h-11 !px-3 !text-[12px] disabled:cursor-not-allowed disabled:opacity-40">
            <ChevronLeft size={16} /> 上一个
          </button>
          <button type="button" onClick={() => advance()} aria-label={isLast ? '完成本轮' : mode === 'dictation' ? '下一题' : '下一个单词'}
            className={`${mode === 'dictation' ? 'btn-outline' : 'btn-solid'} min-h-11 !px-3 !text-[12px]`}>
            {isLast ? '完成本轮' : mode === 'dictation' ? '下一题' : '下一个'} <ChevronRight size={16} />
          </button>
          <div className="col-span-2 flex items-center gap-1.5 sm:ml-2">
            <span className="label-mono hidden shrink-0 text-muted sm:inline">方式</span>
            <div className="inline-flex flex-1 border border-line bg-white p-0.5 sm:flex-none" role="group" aria-label="学习模式">
              <button type="button" onClick={() => onMode('cards')} aria-pressed={mode === 'cards'}
                className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 px-2.5 text-[11px] font-semibold transition sm:min-h-9 ${mode === 'cards' ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
                <Layers3 size={13} /> 单词卡片
              </button>
              <button type="button" onClick={() => onMode('dictation')} aria-pressed={mode === 'dictation'}
                className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 px-2.5 text-[11px] font-semibold transition sm:min-h-9 ${mode === 'dictation' ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
                <PenLine size={13} /> 单词默写
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1 border-t border-line p-2.5 sm:flex sm:ml-auto">
          <button type="button" onClick={() => toggleFavorite(word.en)} aria-pressed={!!rec?.favorite}
            className={`action-btn !min-h-11 ${rec?.favorite ? '!border-ochre !bg-[#fbf3e8] !text-ochre' : ''}`}>
            <Star size={15} fill={rec?.favorite ? 'currentColor' : 'none'} /> {rec?.favorite ? '已收藏' : '收藏'}
          </button>
          <button type="button" onClick={() => setMastered(word.en, !rec?.mastered)} aria-pressed={!!rec?.mastered}
            className={`action-btn !min-h-11 ${rec?.mastered ? '!border-blueprint !bg-blueprint !text-white' : ''}`}>
            <Check size={15} /> {rec?.mastered ? '已掌握' : '标记掌握'}
          </button>
          <button type="button" onClick={() => markReview(word.en)} className="action-btn !min-h-11">
            <RotateCcw size={15} /> 待复习
          </button>
          <button type="button" onClick={() => advance(true)} className="action-btn !min-h-11">
            <SkipForward size={15} /> 跳过
          </button>
        </div>
      </div>}
    </div>
  );
}

// ------------------------------ extra practice -----------------------------

function Quiz({ mode, pool }: { mode: PracticeMode; pool: Vocabulary[] }) {
  const { answer, data } = useUserStore();
  const { speak, error: speechError } = useSpeech(data.voiceURI);
  const [questions, setQuestions] = useState<Question[]>(() => makeQuestions(pool, 10));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<{ word: Vocabulary; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);

  const restart = useCallback(() => {
    setQuestions(makeQuestions(pool, 10)); setCurrent(0); setSelected(null);
    setChecked(false); setResults([]); setFinished(false);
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

  const checkAnswer = (choice: number) => {
    if (!q || checked) return;
    const ok = q.options[choice].en === q.word.en;
    answer(q.word.en, ok);
    setResults((r) => [...r, { word: q.word, correct: ok }]);
    setSelected(choice); setChecked(true);
  };

  const next = () => {
    if (current + 1 >= questions.length) setFinished(true);
    else { setCurrent((c) => c + 1); setSelected(null); setChecked(false); }
  };

  if (!q || pool.length < 4) return <EmptyState title="词汇数量不足" text="该筛选条件下至少需要 4 个词汇才能生成测试，请选择其他分类。" />;

  if (finished) {
    const correct = results.filter((r) => r.correct).length;
    return (
      <div className="study-card p-5 md:p-8">
        <div className="label-mono text-blueprint">Session report / 本次测试报告</div>
        <div className="mt-4 flex flex-wrap items-end gap-6">
          <div><span className="editorial-num text-5xl text-blueprint">{correct}</span><span className="ml-1.5 text-muted">/ {results.length} 正确</span></div>
          <div className="editorial-num text-3xl">{Math.round((correct / Math.max(1, results.length)) * 100)}% 正确率</div>
        </div>
        <p className="mt-4 text-[13px] leading-7 text-slateink">错题已自动加入复习计划，错误次数较多的词汇会在后续练习中更频繁出现。</p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {results.map((r, i) => (
            <Link key={i} to={`/dictionary/${encodeURIComponent(r.word.en)}`} className={`flex items-center gap-3 border px-3 py-2.5 ${r.correct ? 'border-line bg-[#f6f9f6]' : 'border-[#d8b9b3] bg-[#fdf5f3]'}`}>
              {r.correct ? <Check size={14} className="shrink-0 text-[#4f7a4f]" /> : <X size={14} className="shrink-0 text-[#a35644]" />}
              <span className="min-w-0 flex-1 break-words font-example text-xs font-semibold">{r.word.en}</span>
              <span className="hidden break-words text-[11px] text-muted sm:block">{r.word.cn}</span>
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2"><button type="button" onClick={restart} className="btn-solid"><RotateCcw size={15} /> 再测一组</button><Link to="/progress" className="btn-outline">查看学习档案</Link></div>
      </div>
    );
  }

  const prompt = mode === 'cn-en' ? q.word.cn : q.word.en;
  const askEnglish = mode === 'cn-en' || mode === 'listening';

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-[11px]">
        <span className="label-mono text-blueprint">QUESTION {String(current + 1).padStart(2, '0')} / {questions.length}</span>
        <span className="text-muted">累计正确率 {data.quizTotal ? Math.round((data.quizCorrect / data.quizTotal) * 100) : 0}%</span>
      </div>
      <div className="mb-3 flex gap-1">{questions.map((_, i) => <div key={i} className={`h-1 flex-1 ${i < current ? 'bg-blueprint' : i === current ? 'bg-[#8fd0b8]' : 'bg-[#e6e4de]'}`} />)}</div>

      <div className="study-card p-5 md:p-8">
        <div className="label-mono text-muted">{mode === 'listening' ? 'Listening / 听力辨词' : mode === 'cn-en' ? '中文 → 英文' : mode === 'mixed' ? 'Mixed / 混合练习' : 'English → 中文'}</div>
        <h2 className={`mt-4 break-words leading-relaxed ${askEnglish ? 'font-example text-[20px] font-semibold md:text-[26px]' : 'font-editorial text-2xl md:text-3xl'}`}>{prompt}</h2>
        {askEnglish && mode === 'cn-en' && <p className="mt-1.5 text-xs text-muted">{q.word.pos} · {CATEGORY_MAP[q.word.category].cn}</p>}
        {mode === 'listening' && <div className="mt-5 flex flex-wrap items-center gap-2"><SpeakButton text={q.word.en} label="重播美式发音" /><span className="text-[11px] text-muted">仅使用美式英语语音</span></div>}
        {mode !== 'listening' && mode !== 'cn-en' && <div className="mt-3 flex flex-wrap items-center gap-2"><SpeakButton text={q.word.en} compact /><span className="font-ipa text-xs text-muted">{displayIpa(q.word)}</span></div>}
        {speechError && <p className="mt-3 text-[11px] leading-5 text-[#a35644]">{speechError}</p>}

        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {q.options.map((opt, i) => {
            const isAnswer = opt.en === q.word.en;
            const state = checked ? (isAnswer ? 'border-[#4f7a4f] bg-[#f2f7f2] text-[#315c31]' : i === selected ? 'border-[#a35644] bg-[#fdf5f3] text-[#8b4031]' : 'border-line text-muted') : 'border-line bg-white hover:border-blueprint hover:bg-[#F0F9F4]';
            return (
              <button key={opt.en} type="button" disabled={checked} onClick={() => checkAnswer(i)}
                className={`flex min-h-[58px] items-center gap-3 border px-3.5 py-2 text-left text-sm transition ${state}`}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-current font-mono text-[11px]">{String.fromCharCode(65 + i)}</span>
                <span className="min-w-0 flex-1">
                  <span className={`block break-words text-[13px] font-semibold leading-6 ${askEnglish ? 'font-example' : ''}`}>{askEnglish ? opt.en : opt.cn}</span>
                  {askEnglish && <span className="mt-0.5 block break-words text-[11px] leading-5 text-muted">{opt.cn.split('；')[0]}</span>}
                </span>
              </button>
            );
          })}
        </div>

        {checked && <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <div className="min-w-0 text-xs text-muted"><span className="break-words font-example font-semibold text-ink">{q.word.en}</span> · {q.word.cn}</div>
          <button type="button" onClick={next} className="btn-solid">{current === questions.length - 1 ? '查看报告' : '下一题'} <ArrowRight size={15} /></button>
        </div>}
        {!checked && <p className="mt-5 text-[11px] text-muted">选择一个答案后系统会立即判定并记录结果。</p>}
      </div>
    </div>
  );
}

// --------------------------------- page ------------------------------------

export function Learning() {
  const [params, setParams] = useSearchParams();
  const { data } = useUserStore();
  const today = todayKey();
  const mode = resolveMode(params.get('mode'));
  const practice = PRACTICE.find((p) => p.key === mode);
  const reviewMode = mode === 'review';
  const tab: StudyTab = mode === 'dictation' ? 'dictation' : 'cards';

  const scopeParam = params.get('category');
  const scope: CategoryKey | 'all' = scopeParam && CATEGORIES.some((c) => c.key === scopeParam)
    ? (scopeParam as CategoryKey)
    : 'all';
  const order: StudyOrder = params.get('mode') === 'random' || params.get('order') === 'random' ? 'random' : 'sequential';
  const focusWord = params.get('word') ?? undefined;

  const [reviewPool] = useState(() => vocabulary.filter((w) => {
    const r = data.words[w.en];
    return !!r?.seen && !!r.due && r.due <= today;
  }));

  const update = (mutate: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(params);
    mutate(next);
    setParams(next, { replace: true });
  };

  const setMode = (next: Mode) => update((p) => {
    p.set('mode', next);
    p.delete('word');
  });

  const setScope = (next: CategoryKey | 'all') => update((p) => {
    p.delete('word');
    if (next === 'all') p.delete('category'); else p.set('category', next);
  });

  const setOrder = (next: StudyOrder) => update((p) => {
    p.delete('word');
    if (next === 'random') p.set('order', 'random'); else p.delete('order');
    if (p.get('mode') === 'random') p.set('mode', 'cards');
  });

  /** Full-text search hit → open that exact word as a flashcard, whatever the current mode/scope. */
  const jumpToWord = (word: Vocabulary) => {
    update((p) => {
      p.set('mode', 'cards');
      p.delete('category');
      p.set('word', word.en);
    });
    window.setTimeout(() => {
      document.getElementById('study-stage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 160);
  };

  const pool = useMemo(() => {
    if (reviewMode) return reviewPool;
    if (mode === 'mixed') return vocabulary;
    if (scope === 'all') return vocabulary;
    return vocabulary.filter((w) => w.category === scope);
  }, [reviewMode, reviewPool, mode, scope]);

  const setup = !practice && !reviewMode;
  const todayCount = data.dailyStats[today] ?? 0;
  const PracticeIcon = practice?.icon;

  return (
    <div className="min-h-[70vh]">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto max-w-[1020px] px-4 pt-3.5 sm:px-6 md:px-8 md:pt-5">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="label-mono text-[9px] text-ochre md:text-[10px]">03 / LEARNING STUDIO</div>
              <h1 className="mt-1 font-editorial text-[23px] leading-none tracking-tight md:mt-1.5 md:text-[30px]">学习中心</h1>
            </div>
            <div className="flex shrink-0 items-center gap-3 pb-0.5 text-[11px] text-muted">
              <span>今日 <b className="tabular text-ink">{todayCount}</b></span>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span>连续 <b className="tabular text-ink">{data.streak}</b> 天</span>
            </div>
          </div>

          <nav className="mt-2.5 flex items-center gap-0.5 overflow-x-auto" aria-label="学习入口">
            <span className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 border-b-2 px-3 text-[13px] font-semibold md:min-h-12 ${!practice && !reviewMode ? 'border-blueprint text-blueprint' : 'border-transparent text-muted'}`}>
              <Layers3 size={15} /> 单词学习
            </span>
            <Link to="/dictionary"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 border-b-2 border-transparent px-3 text-[13px] font-semibold text-muted transition hover:text-ink md:min-h-12">
              <BookOpen size={15} /> 词库检索
            </Link>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1020px] px-4 py-3 sm:px-6 md:px-8 md:py-5">
        {/* Full-text search → jump to a word's study card. Works in every mode. */}
        <div className="mb-3 border border-line bg-paper p-2.5">
          <WordSearchJump onPick={jumpToWord} />
          <p className="mt-1.5 px-0.5 text-[10px] leading-5 text-muted">
            支持英文词头、中文释义、英文解释与行业例句；点选结果或按 Enter，直接跳到该词的学习卡片。
          </p>
        </div>

        {reviewMode && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border border-blueprint/25 bg-blueprintlight px-3 py-2">
            <span className="flex items-center gap-2 text-[11.5px] font-semibold text-blueprint">
              <RotateCcw size={14} /> 今日复习队列 · {reviewPool.length} 个到期词汇
            </span>
            <button type="button" onClick={() => setMode('cards')} className="inline-flex min-h-11 items-center text-[11px] font-semibold text-blueprint underline">退出复习</button>
          </div>
        )}

        {practice ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border border-line bg-paper px-3 py-2">
              <span className="flex items-center gap-2 text-[11px] font-semibold text-muted">
                {PracticeIcon && <PracticeIcon size={14} className="text-blueprint" />} 练习模式 · {practice.label}
              </span>
              <button type="button" onClick={() => setMode('cards')} className="inline-flex min-h-11 items-center gap-1 text-[11px] font-semibold text-blueprint">
                <ChevronLeft size={14} /> 返回卡片学习
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {PRACTICE.map((p) => (
                <button key={p.key} type="button" onClick={() => setMode(p.key)} className={`chip !min-h-11 !text-[11px] md:!min-h-9 ${p.key === mode ? 'active' : ''}`}>{p.label}</button>
              ))}
              <span className="mx-1 hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
              <select aria-label="测试范围" value={scope} onChange={(e) => setScope(e.target.value as CategoryKey | 'all')}
                className="field !min-h-11 w-auto max-w-[180px] cursor-pointer md:!min-h-9 !py-0 !text-[16px] md:!text-[12px]">
                <option value="all">全部词库</option>
                {CATEGORIES.map((c) => <option key={c.key} value={c.key}>{c.cn}</option>)}
              </select>
            </div>
            <div className="mt-3"><Quiz mode={mode as PracticeMode} pool={pool} /></div>
          </>
        ) : (
          <>
            <StudyStudio
              mode={tab}
              pool={pool}
              scope={scope}
              order={order}
              focusWord={focusWord}
              reviewMode={reviewMode}
              onOrder={setOrder}
              onScope={setScope}
              onLeaveReview={(en) => update((p) => {
                p.set('mode', 'cards');
                p.delete('category');
                p.set('word', en);
              })}
              onMode={setMode}
            />

            {setup && (
              <div className="mt-5 border-t border-line pt-3">
                <PracticeMenu onPick={setMode} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function PracticeMenu({ onPick }: { onPick: (mode: Mode) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 py-1.5 text-left">
        <span className="text-[11px] font-semibold tracking-wide text-muted">更多练习 · 英汉 / 汉英 / 听力 / 混合</span>
        <ChevronDown size={15} className={`text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="mt-2 grid grid-cols-2 gap-2 pb-1 sm:grid-cols-4">
          {PRACTICE.map((p) => {
            const Icon = p.icon;
            return (
              <button key={p.key} type="button" onClick={() => onPick(p.key)}
                className="flex min-h-11 items-center justify-center gap-2 border border-line bg-white px-2 text-[12px] font-semibold text-ink transition hover:border-blueprint hover:text-blueprint">
                <Icon size={14} className="text-blueprint" /> {p.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
