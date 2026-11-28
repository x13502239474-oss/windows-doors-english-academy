import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Dices, Search, SlidersHorizontal, Star, Check, X } from 'lucide-react';
import { compareHeadword, displayIpa, vocabulary } from '../data';
import { CATEGORIES, CATEGORY_MAP, DIFFICULTY_EN, DIFFICULTY_LABEL } from '../data/categories';
import { DifficultyBadge, PageIntro, SpeakButton } from '../components/ui';
import { todayKey, useUserStore } from '../store/UserStore';
import type { CategoryKey, Difficulty } from '../types';

type StatusFilter = 'all' | 'favorite' | 'mastered' | 'unmastered' | 'due';

export function Dictionary() {
  const { data, getRecord, toggleFavorite, setMastered } = useUserStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryKey | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [sort, setSort] = useState<'alpha' | 'category' | 'recent'>('alpha');
  const [visible, setVisible] = useState(40);
  const today = todayKey();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = vocabulary.filter((w) => {
      if (q && ![w.en, w.cn, w.enDef, w.example, w.exampleCn].some((v) => v.toLowerCase().includes(q))) return false;
      if (category !== 'all' && w.category !== category) return false;
      if (difficulty !== 'all' && w.difficulty !== difficulty) return false;
      const rec = data.words[w.en];
      if (status === 'favorite' && !rec?.favorite) return false;
      if (status === 'mastered' && !rec?.mastered) return false;
      if (status === 'unmastered' && rec?.mastered) return false;
      if (status === 'due' && (!rec?.due || rec.due > today)) return false;
      return true;
    });
    if (sort === 'category') return list.sort((a, b) => a.category.localeCompare(b.category) || compareHeadword(a.en, b.en));
    if (sort === 'recent') return list.sort((a, b) => (data.words[b.en]?.lastReviewed || '').localeCompare(data.words[a.en]?.lastReviewed || '') || compareHeadword(a.en, b.en));
    return list.sort((a, b) => compareHeadword(a.en, b.en));
  }, [query, category, difficulty, status, sort, data.words, today]);

  const randomWord = () => {
    const pool = filtered.length ? filtered : vocabulary;
    navigate(`/dictionary/${encodeURIComponent(pool[Math.floor(Math.random() * pool.length)].en)}`);
  };

  const clear = () => { setQuery(''); setCategory('all'); setDifficulty('all'); setStatus('all'); };
  const hasFilter = query || category !== 'all' || difficulty !== 'all' || status !== 'all';

  return (
    <div>
      <PageIntro kicker="02 / DICTIONARY" title="Industry Dictionary" cn="门窗行业专业词典"
        description={`${vocabulary.length} 条经过筛选的行业词条与专业短语，统一标注美式音标并提供美式发音、行业例句、专业语境与关联词汇。`}
        right={<div className="flex gap-2"><button type="button" onClick={randomWord} className="btn-outline"><Dices size={16} /> 随机抽词</button></div>} />

      <div className="mx-auto max-w-[1320px] px-5 py-10 md:px-10">
        {/* Search bar */}
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input className="field !pl-11 !pr-10" value={query} onChange={(e) => { setQuery(e.target.value); setVisible(40); }}
              placeholder="搜索英文 / 中文，如 gasket" aria-label="搜索词汇" />
            {query && <button type="button" onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted" aria-label="清除搜索"><X size={16} /></button>}
          </div>
          <select className="field md:w-48" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="排序方式">
            <option value="alpha">按字母 A—Z</option><option value="category">按专业分类</option><option value="recent">按最近学习</option>
          </select>
        </div>

        {/* Filters */}
        <div className="mt-6 border border-line bg-white">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3 label-mono text-blueprint"><SlidersHorizontal size={14} /> Filters / 筛选</div>
          <div className="relative">
            <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 pr-10 md:flex-wrap md:overflow-visible md:pr-4">
              <button type="button" className={`chip shrink-0 ${category === 'all' ? 'active' : ''}`} onClick={() => setCategory('all')}>全部分类</button>
              {CATEGORIES.map((c) => <button key={c.key} type="button" className={`chip shrink-0 ${category === c.key ? 'active' : ''}`} onClick={() => setCategory(c.key)}>{c.cn}</button>)}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent md:hidden" aria-hidden="true" />
          </div>
          <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
            <button type="button" className={`chip ${difficulty === 'all' ? 'active' : ''}`} onClick={() => setDifficulty('all')}>全部难度</button>
            {(Object.keys(DIFFICULTY_LABEL) as Difficulty[]).map((d) => <button key={d} type="button" className={`chip ${difficulty === d ? 'active' : ''}`} onClick={() => setDifficulty(d)}>{DIFFICULTY_EN[d]} · {DIFFICULTY_LABEL[d]}</button>)}
            <span className="mx-1 hidden w-px bg-line sm:block" />
            <button type="button" className={`chip ${status === 'all' ? 'active' : ''}`} onClick={() => setStatus('all')}>全部状态</button>
            <button type="button" className={`chip ${status === 'favorite' ? 'active' : ''}`} onClick={() => setStatus('favorite')}><Star size={13} /> 已收藏</button>
            <button type="button" className={`chip ${status === 'mastered' ? 'active' : ''}`} onClick={() => setStatus('mastered')}><Check size={13} /> 已掌握</button>
            <button type="button" className={`chip ${status === 'unmastered' ? 'active' : ''}`} onClick={() => setStatus('unmastered')}>未掌握</button>
            <button type="button" className={`chip ${status === 'due' ? 'active' : ''}`} onClick={() => setStatus('due')}>今日待复习</button>
            {hasFilter && <button type="button" className="chip ml-auto" onClick={clear}>清除全部筛选</button>}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between text-xs text-muted">
          <span>共 <strong className="font-semibold text-ink tabular">{filtered.length}</strong> 条结果</span>
          <span className="hidden sm:inline">点击词条查看完整释义与例句</span>
        </div>

        {/* Desktop table */}
        <div className="mt-3 hidden border border-line bg-white md:block">
          <div className="grid grid-cols-[1.7fr_1.35fr_2.1fr_1fr_1.1fr_1.2fr] gap-4 border-b border-line bg-[#faf9f6] px-5 py-3 label-mono text-muted">
            <span>Term</span><span>Pronunciation</span><span>Meaning</span><span>Category</span><span>Level</span><span className="text-right">Actions</span>
          </div>
          {filtered.slice(0, visible).map((w) => {
            const rec = getRecord(w.en);
            return (
              <div key={w.en} className="grid grid-cols-[1.7fr_1.35fr_2.1fr_1fr_1.1fr_1.2fr] items-center gap-4 border-b border-line/60 px-5 py-3.5 last:border-0 hover:bg-[#f8fafb]">
                <div className="min-w-0">
                  <Link to={`/dictionary/${encodeURIComponent(w.en)}`} className="group flex items-center gap-1 font-example text-[13px] font-semibold hover:text-blueprint">
                    <span className="truncate">{w.en}</span><ArrowUpRight size={12} className="shrink-0 text-silver group-hover:text-blueprint" />
                  </Link>
                  <div className="mt-0.5 text-[10px] text-muted">{w.pos} {rec.mastered && <span className="ml-2 text-blueprint">● 已掌握</span>}</div>
                </div>
                <div className="truncate font-ipa text-[11px] text-slateink">{displayIpa(w)}</div>
                <div className="truncate text-[12px] text-slateink">{w.cn}</div>
                <div className="truncate text-[11px] text-muted">{CATEGORY_MAP[w.category].code} · {CATEGORY_MAP[w.category].cn}</div>
                <DifficultyBadge level={w.difficulty} />
                <div className="flex items-center justify-end gap-1.5">
                  <SpeakButton text={w.en} compact />
                  <button type="button" onClick={() => toggleFavorite(w.en)} className={`flex h-11 w-11 items-center justify-center border lg:h-9 lg:w-9 ${rec.favorite ? 'border-ochre bg-[#f9f3ea] text-ochre' : 'border-line text-muted hover:border-ink'}`} title="收藏"><Star size={15} fill={rec.favorite ? 'currentColor' : 'none'} /></button>
                  <button type="button" onClick={() => setMastered(w.en, !rec.mastered)} className={`flex h-11 w-11 items-center justify-center border lg:h-9 lg:w-9 ${rec.mastered ? 'border-blueprint bg-blueprint text-white' : 'border-line text-muted hover:border-ink'}`} title="掌握状态"><Check size={15} /></button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile cards */}
        <div className="mt-3 grid gap-2 md:hidden">
          {filtered.slice(0, visible).map((w) => {
            const rec = getRecord(w.en);
            return (
              <div key={w.en} className="border border-line bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <Link to={`/dictionary/${encodeURIComponent(w.en)}`} className="min-w-0 flex-1">
                    <div className="break-words font-example text-sm font-semibold">{w.en}</div>
                    <div className="mt-1 font-ipa text-[11px] text-muted">{displayIpa(w)}</div>
                  </Link>
                  <SpeakButton text={w.en} compact />
                </div>
                <div className="mt-3 text-sm text-slateink">{w.cn}</div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2"><span className="text-[11px] text-muted">{CATEGORY_MAP[w.category].cn}</span><DifficultyBadge level={w.difficulty} /></div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => toggleFavorite(w.en)} className={`flex h-11 w-11 items-center justify-center border ${rec.favorite ? 'border-ochre text-ochre' : 'border-line text-muted'}`} aria-label="收藏"><Star size={15} fill={rec.favorite ? 'currentColor' : 'none'} /></button>
                    <Link to={`/dictionary/${encodeURIComponent(w.en)}`} className="flex h-11 w-11 items-center justify-center border border-line text-blueprint" aria-label="详情"><ArrowUpRight size={15} /></Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && <div className="mt-4 border border-dashed border-line bg-white px-6 py-16 text-center"><p className="font-editorial text-xl">没有找到匹配的词条</p><p className="mt-2 text-xs text-muted">试试更短的关键词，或清除筛选条件。</p><button className="btn-outline mt-5" onClick={clear}>清除筛选</button></div>}
        {filtered.length > visible && <div className="mt-8 text-center"><button type="button" className="btn-outline" onClick={() => setVisible((v) => v + 40)}>加载更多（剩余 {filtered.length - visible} 条）</button></div>}
      </div>
    </div>
  );
}
