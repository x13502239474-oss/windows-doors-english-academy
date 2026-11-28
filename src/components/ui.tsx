import { Volume2, VolumeX, Check, Star, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { useSpeech } from '../hooks/useSpeech';
import { useUserStore } from '../store/UserStore';
import { DIFFICULTY_EN, DIFFICULTY_LABEL } from '../data/categories';
import type { Difficulty } from '../types';

export function SpeakButton({ text, lang = 'en-GB', label = 'Play pronunciation', compact = false }: {
  text: string; lang?: 'en-GB' | 'en-US'; label?: string; compact?: boolean;
}) {
  const { data } = useUserStore();
  const { speak, error, speaking } = useSpeech(data.voiceURI);
  return (
    <span className="inline-flex flex-col align-middle">
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); e.preventDefault(); speak(text, lang); }}
        className={`inline-flex items-center justify-center gap-2 border border-line bg-white text-blueprint transition hover:border-blueprint hover:bg-blueprintlight ${compact ? 'h-9 w-9 min-w-9' : 'h-10 px-3 min-w-10'}`}
        title={label}
        aria-label={label}
      >
        {error ? <VolumeX size={16} /> : <Volume2 size={16} className={speaking ? 'animate-pulse' : ''} />}
        {!compact && <span className="text-[11px] font-semibold tracking-wide">{lang === 'en-GB' ? 'UK' : 'US'}</span>}
      </button>
      {error && <span className="absolute z-20 mt-11 w-56 bg-ink px-2 py-1 text-[10px] text-white shadow-lg">{error}</span>}
    </span>
  );
}

export function DifficultyBadge({ level }: { level: Difficulty }) {
  const color = level === 'beginner' ? 'border-[#8ba98b] text-[#466b46] bg-[#f2f7f2]'
    : level === 'intermediate' ? 'border-[#c2a56c] text-[#836225] bg-[#faf6ec]'
      : 'border-[#a9b9c8] text-var-blue bg-[#eef3f8]';
  return <span className={`inline-block border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${color.replace('text-var-blue', 'text-blueprint')}`}>
    {DIFFICULTY_EN[level]} · {DIFFICULTY_LABEL[level]}
  </span>;
}

export function SectionHeading({ index, en, cn, action }: {
  index?: string; en: string; cn?: string; action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-3">
      <div className="flex items-baseline gap-3">
        {index && <span className="label-mono text-blueprint">{index}</span>}
        <h2 className="font-editorial text-2xl font-semibold tracking-tight md:text-[28px]">{en}</h2>
        {cn && <span className="hidden text-sm text-muted sm:inline">/ {cn}</span>}
      </div>
      {action}
    </div>
  );
}

export function PageIntro({ kicker, title, cn, description, right }: {
  kicker: string; title: string; cn?: string; description?: string; right?: ReactNode;
}) {
  return (
    <div className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-10 md:py-14">
        <div>
          <div className="label-mono mb-3 text-blueprint">{kicker}</div>
          <h1 className="font-editorial text-[34px] leading-[1.08] tracking-tight md:text-[52px]">{title}</h1>
          {cn && <p className="mt-2 text-base text-slateink md:text-lg">{cn}</p>}
          {description && <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{description}</p>}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
    </div>
  );
}

export function StatCell({ value, label, note, accent = false }: {
  value: string | number; label: string; note?: string; accent?: boolean;
}) {
  return (
    <div className="border-l border-line pl-4">
      <div className={`editorial-num text-[32px] leading-none md:text-[40px] ${accent ? 'text-blueprint' : 'text-ink'}`}>{value}</div>
      <div className="mt-2 text-xs font-semibold tracking-wide text-slateink">{label}</div>
      {note && <div className="mt-1 text-[11px] text-muted">{note}</div>}
    </div>
  );
}

export function ProgressLine({ value, max, color = 'bg-blueprint', height = 'h-1.5' }: {
  value: number; max: number; color?: string; height?: string;
}) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={`w-full bg-[#e6e4de] ${height}`} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <div className={`${color} ${height} transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function RingProgress({ value, max, size = 108, label }: {
  value: number; max: number; size?: number; label?: string;
}) {
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex flex-col items-center" style={{ width: size }}>
      <svg viewBox="0 0 100 100" style={{ width: size, height: size }} aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e3e1db" strokeWidth="6" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="#1B4B7A" strokeWidth="6"
          strokeLinecap="butt" strokeDasharray={c} strokeDashoffset={c * (1 - pct)}
          transform="rotate(-90 50 50)" className="transition-all duration-700" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="editorial-num text-2xl">{Math.round(pct * 100)}%</span>
        {label && <span className="text-[10px] tracking-wider text-muted">{label}</span>}
      </div>
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-line bg-white/60 px-6 py-14 text-center">
      <div className="mb-4 h-8 w-8 border border-blueprint/40" />
      <p className="font-editorial text-xl">{title}</p>
      {text && <p className="mt-2 max-w-md text-sm leading-6 text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function MasteryToggle({ word }: { word: string }) {
  const { getRecord, setMastered, toggleFavorite } = useUserStore();
  const rec = getRecord(word);
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={() => toggleFavorite(word)}
        className={`inline-flex h-10 items-center gap-1.5 border px-3 text-xs transition ${rec.favorite ? 'border-ochre bg-[#f9f3ea] text-ochre' : 'border-line bg-white text-muted hover:border-ink'}`}
        title={rec.favorite ? '取消收藏' : '收藏该词'}>
        <Star size={15} fill={rec.favorite ? 'currentColor' : 'none'} /> <span className="hidden sm:inline">{rec.favorite ? '已收藏' : '收藏'}</span>
      </button>
      <button type="button" onClick={() => setMastered(word, !rec.mastered)}
        className={`inline-flex h-10 items-center gap-1.5 border px-3 text-xs transition ${rec.mastered ? 'border-blueprint bg-blueprint text-white' : 'border-line bg-white text-muted hover:border-ink'}`}
        title={rec.mastered ? '标记为未掌握' : '标记为已掌握'}>
        <Check size={15} /> <span className="hidden sm:inline">{rec.mastered ? '已掌握' : '标记掌握'}</span>
      </button>
    </div>
  );
}

export function LabeledTerm({ children }: { children: ReactNode }) {
  return <span className="font-mono text-[12px] font-semibold uppercase tracking-wider text-blueprint">{children}</span>;
}

export function ExternalHint({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2 border-l-2 border-silver bg-[#f1f0ec] px-4 py-3 text-xs leading-6 text-slateink">
      <ArrowUpRight size={14} className="mt-1 shrink-0 text-blueprint" />
      <div>{children}</div>
    </div>
  );
}
