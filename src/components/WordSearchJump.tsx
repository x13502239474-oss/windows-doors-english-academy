import { useEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react';
import { compareHeadword, vocabulary } from '../data';
import { CATEGORY_MAP } from '../data/categories';
import { normalizeAnswer, tight } from '../utils/answer';
import type { Vocabulary } from '../types';

// ---------------------------------------------------------------------------
// Learning-page search: full-text lookup across the whole vocabulary with a
// ranked result list. Picking a hit hands the word back to the learning studio,
// which jumps the study card to it (see Learning.tsx -> jumpToWord).
// ---------------------------------------------------------------------------

type MatchField = 'en' | 'cn' | 'enDef' | 'example' | 'context' | 'exampleCn';

const FIELD_LABEL: Record<MatchField, string> = {
  en: '词头',
  cn: '中文释义',
  enDef: '英文释义',
  example: '行业例句',
  context: '专业语境',
  exampleCn: '例句译文',
};

export interface SearchHit {
  word: Vocabulary;
  field: MatchField;
  score: number;
}

/** Search the full vocabulary. Ranking: exact headword → prefix → headword → CN → definitions/examples. */
export function searchWords(raw: string, limit = 8): SearchHit[] {
  const query = raw.trim();
  if (!query) return [];
  const q = normalizeAnswer(query);
  const qTight = tight(query);
  const cnQuery = query.toLowerCase();
  const hits: SearchHit[] = [];

  for (const word of vocabulary) {
    const en = normalizeAnswer(word.en);
    const enTight = tight(word.en);
    let score = 0;
    let field: MatchField = 'en';

    if (qTight && enTight === qTight) score = 120;
    else if (q && en === q) score = 110;
    else if (q && en.startsWith(q)) score = 90;
    else if (q && en.includes(q)) score = 70;
    else if (cnQuery && word.cn.toLowerCase() === cnQuery) { score = 78; field = 'cn'; }
    else if (cnQuery && word.cn.toLowerCase().startsWith(cnQuery)) { score = 66; field = 'cn'; }
    else if (cnQuery && word.cn.toLowerCase().includes(cnQuery)) { score = 56; field = 'cn'; }
    else if (q && normalizeAnswer(word.enDef).includes(q)) { score = 44; field = 'enDef'; }
    else if (q && normalizeAnswer(word.example).includes(q)) { score = 40; field = 'example'; }
    else if (cnQuery && normalizeAnswer(word.context).toLowerCase().includes(cnQuery)) { score = 34; field = 'context'; }
    else if (cnQuery && word.exampleCn.toLowerCase().includes(cnQuery)) { score = 28; field = 'exampleCn'; }

    if (score > 0) hits.push({ word, field, score });
  }

  return hits
    .sort((a, b) => b.score - a.score || compareHeadword(a.word.en, b.word.en))
    .slice(0, limit);
}

export function WordSearchJump({ onPick }: { onPick: (word: Vocabulary) => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = 'word-search-jump-results';

  const results = useMemo(() => searchWords(query), [query]);

  useEffect(() => { setActive(0); }, [query]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  const pick = (word: Vocabulary) => {
    setQuery('');
    setOpen(false);
    setActive(0);
    onPick(word);
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      if (results.length) setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
      if (results.length) setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Escape') {
      if (open) { e.preventDefault(); setOpen(false); }
      else if (query) { setQuery(''); inputRef.current?.blur(); }
    }
  };

  return (
    <div ref={wrapRef} className="relative">
      <form
        onSubmit={(e) => { e.preventDefault(); if (results[active]) pick(results[active].word); else setOpen(true); }}
        className="flex items-stretch gap-1.5"
        role="search"
      >
        <div className="relative min-w-0 flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blueprint" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => { if (query) setOpen(true); }}
            onKeyDown={onKeyDown}
            aria-label="搜索单词并跳转到学习卡片"
            aria-expanded={open && !!query.trim()}
            aria-controls={listId}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="search"
            placeholder="搜索英文词头 / 中文释义 / 例句，跳转学习"
            className="field !min-h-11 !py-0 !pl-9 !pr-9 !text-[16px] md:!text-[13px] [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" onClick={() => { setQuery(''); setOpen(false); inputRef.current?.focus(); }}
              aria-label="清除搜索" className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted hover:text-ink">
              <X size={16} />
            </button>
          )}
        </div>
        <button type="submit" className="btn-solid shrink-0 !min-h-11 !px-3 !text-[12px]">
          搜索跳转 <CornerDownLeft size={13} className="hidden sm:inline" />
        </button>
      </form>

      {open && !!query.trim() && (
        <div id={listId} role="listbox" aria-label="搜索结果"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 max-h-[46vh] overflow-y-auto border border-line bg-paper shadow-[0_18px_40px_rgba(23,26,25,.16)] sm:max-h-[54vh]">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-line bg-paper px-3 py-2">
            <span className="label-mono text-muted">
              {results.length ? `匹配结果 · ${results.length} 条` : '无匹配'}
            </span>
            <span className="hidden text-[10px] text-muted sm:inline">↑↓ 选择 · Enter 跳转 · Esc 关闭</span>
          </div>

          {results.length ? results.map((hit, i) => (
            <button key={hit.word.en} type="button" role="option" aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(hit.word)}
              className={`flex w-full items-center gap-3 border-b border-line/70 px-3 py-2.5 text-left transition last:border-0 ${i === active ? 'bg-[#E7F5EE]' : 'hover:bg-bone'}`}>
              <span className="min-w-0 flex-1">
                <span className="block break-words font-example text-[13px] font-semibold text-ink">{hit.word.en}</span>
                <span className="mt-0.5 block break-words text-[11px] leading-5 text-muted">{hit.word.cn}</span>
              </span>
              <span className="hidden shrink-0 items-center gap-1.5 text-[10px] text-muted sm:inline-flex">
                {CATEGORY_MAP[hit.word.category].cn} · {FIELD_LABEL[hit.field]}
              </span>
              <ArrowRight size={13} className="shrink-0 text-blueprint" />
            </button>
          )) : (
            <p className="px-3 py-4 text-xs leading-6 text-muted">
              没有找到与「{query.trim()}」相关的词条。可尝试更短的英文词头，或用中文释义搜索。
            </p>
          )}
        </div>
      )}
    </div>
  );
}
