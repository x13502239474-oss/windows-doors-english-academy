import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Eye, EyeOff, HelpCircle, Languages, X } from 'lucide-react';
import { readingMaterials } from '../data/readings';
import { findWord } from '../data';
import { DIFFICULTY_EN } from '../data/categories';
import { EmptyState, PageIntro, SpeakButton } from '../components/ui';
import { useUserStore } from '../store/UserStore';

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function HighlightedText({ text, highlights, onTerm }: {
  text: string; highlights: Record<string, string>; onTerm: (term: string) => void;
}) {
  const terms = Object.keys(highlights).filter(Boolean).sort((a, b) => b.length - a.length);
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`(${terms.map(escapeRe).join('|')})`, 'gi');
  const parts = text.split(re);
  return <>{parts.map((part, i) => {
    const key = terms.find((t) => t.toLowerCase() === part.toLowerCase());
    if (!key) return <span key={i}>{part}</span>;
    return <button key={i} type="button" className="highlight-term" onClick={() => onTerm(key)} title={highlights[key]}>{part}</button>;
  })}</>;
}

export function Reading() {
  const { data } = useUserStore();
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const list = filter === 'all' ? readingMaterials : readingMaterials.filter((r) => r.level === filter);
  return (
    <div>
      <PageIntro kicker="05 / PROFESSIONAL READING" title="Industry Reading" cn="专业英语阅读训练"
        description="来自产品目录、技术说明、安装手册、报价单与检测报告的行业英文材料。点击标注术语即时查看释义。" />
      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-10">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lv) => (
            <button key={lv} type="button" className={`chip ${filter === lv ? 'active' : ''}`} onClick={() => setFilter(lv)}>
              {lv === 'all' ? '全部难度' : DIFFICULTY_EN[lv]}
            </button>
          ))}
        </div>
        <div className="mt-7 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {list.map((m) => {
            const done = data.readingCompleted.includes(m.id);
            return (
              <Link key={m.id} to={`/reading/${m.id}`} className="group flex min-h-[240px] flex-col justify-between bg-white p-6 transition hover:bg-[#f7fafc]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="label-mono text-blueprint">{m.type}</span>
                    {done ? <span className="flex items-center gap-1 text-[10px] text-[#4f7a4f]"><CheckCircle2 size={12} /> 已读完</span> : <span className="text-[10px] text-muted">{DIFFICULTY_EN[m.level]}</span>}
                  </div>
                  <h2 className="mt-5 font-editorial text-xl leading-snug group-hover:text-blueprint">{m.titleCn}</h2>
                  <div className="mt-2 font-mono text-[11px] leading-5 text-muted">{m.title}</div>
                  <p className="mt-4 text-xs text-slateink">{m.paragraphs.length} 段原文 · {m.quiz.length} 道理解题 · {m.relatedWords.length} 个关联词汇</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[11px] text-muted">
                  <span>READ MATERIAL</span><ArrowUpRight size={16} className="text-silver group-hover:text-blueprint" />
                </div>
              </Link>
            );
          })}
        </div>
        {list.length === 0 && <EmptyState title="暂无该难度材料" />}
      </div>
    </div>
  );
}

export function ReadingPage() {
  const { id } = useParams();
  const { completeReading } = useUserStore();
  const material = readingMaterials.find((m) => m.id === id);
  const [showCn, setShowCn] = useState(false);
  const [activeTerm, setActiveTerm] = useState<{ term: string; gloss: string } | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const linkedTerm = useMemo(() => activeTerm ? findWord(activeTerm.term) : undefined, [activeTerm]);
  if (!material) return <div className="mx-auto max-w-2xl px-5 py-20"><EmptyState title="未找到该阅读材料" action={<Link to="/reading" className="btn-solid">返回阅读中心</Link>} /></div>;

  const score = material.quiz.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0);

  return (
    <div className="bg-white">
      <div className="border-b border-line bg-[#f8fafc]">
        <div className="mx-auto max-w-[1000px] px-5 py-10 md:px-10">
          <Link to="/reading" className="link-underline inline-flex items-center gap-2 text-xs text-muted"><ArrowLeft size={14} /> 返回阅读材料</Link>
          <div className="mt-7 label-mono text-blueprint">{material.type} · {DIFFICULTY_EN[material.level]}</div>
          <h1 className="mt-3 font-editorial text-[32px] leading-tight md:text-[48px]">{material.title}</h1>
          <div className="mt-2 text-sm text-slateink">{material.titleCn}</div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn-outline" onClick={() => setShowCn((v) => !v)}>{showCn ? <EyeOff size={15} /> : <Eye size={15} />}{showCn ? '隐藏中文翻译' : '显示中文翻译'}</button>
            <button type="button" className="btn-outline" onClick={() => completeReading(material.id)}><CheckCircle2 size={15} /> 标记已读完</button>
          </div>
        </div>
      </div>

      {activeTerm && (
        <div className="sticky top-[58px] z-30 border-b border-blueprint bg-[#EAF7EF] px-5 py-3 lg:top-[72px]">
          <div className="mx-auto flex max-w-[1000px] flex-wrap items-center gap-3">
            <span className="font-mono text-sm font-semibold text-blueprint">{activeTerm.term}</span>
            <span className="text-sm text-slateink">{activeTerm.gloss}</span>
            <SpeakButton text={activeTerm.term} compact />
            {linkedTerm && <Link to={`/dictionary/${encodeURIComponent(linkedTerm.en)}`} className="inline-flex items-center gap-1 text-xs font-semibold text-blueprint underline">查看完整词条 <ArrowUpRight size={12} /></Link>}
            <button type="button" className="ml-auto p-1 text-muted" onClick={() => setActiveTerm(null)} aria-label="关闭释义"><X size={16} /></button>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-[1000px] gap-10 px-5 py-10 md:px-10 lg:grid-cols-[1fr_260px]">
        <div className="min-w-0">
          {/* English text */}
          <div className="mb-5 flex items-center gap-2 label-mono text-blueprint"><Languages size={14} /> Source text / 英文原文</div>
          {material.paragraphs.map((p, i) => (
            <section key={i} className="mb-8 border-b border-line/70 pb-7 last:border-0">
              <div className="mb-3 flex items-center justify-between">
                <span className="editorial-num text-xs text-silver">§ {String(i + 1).padStart(2, '0')}</span>
                <SpeakButton text={p.en} compact />
              </div>
              <p className="prose-reading"><HighlightedText text={p.en} highlights={p.highlights} onTerm={(term) => setActiveTerm({ term, gloss: p.highlights[term] })} /></p>
              {showCn && <div className="prose-cn mt-5 border-l-2 border-silver pl-4">{p.cn}</div>}
            </section>
          ))}

          {/* Key sentences */}
          <div className="mt-12 border-t-2 border-ink pt-6">
            <div className="mb-5 flex items-center gap-2"><HelpCircle size={17} className="text-blueprint" /><h2 className="font-editorial text-2xl">Key sentences / 重点句型</h2></div>
            <div className="grid gap-3">
              {material.keySentences.map((s, i) => (
                <div key={i} className="border border-line bg-[#fafbfc] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-example text-[15px] leading-7">{s.en}</p><SpeakButton text={s.en} compact />
                  </div>
                  <p className="mt-2 text-xs text-slateink">{s.cn}</p>
                  <p className="mt-2 border-l-2 border-blueprint pl-3 text-[11px] leading-6 text-muted">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quiz */}
          <div className="mt-12 border-t-2 border-ink pt-6">
            <div className="mb-5 flex items-center gap-2"><HelpCircle size={17} className="text-blueprint" /><h2 className="font-editorial text-2xl">Comprehension / 阅读理解</h2></div>
            {material.quiz.map((q, qi) => (
              <div key={qi} className="mb-6 border border-line p-5">
                <div className="text-sm font-semibold leading-7">{qi + 1}. {q.q}</div>
                <div className="mt-4 grid gap-2">
                  {q.options.map((opt, oi) => {
                    const chosen = answers[qi] === oi;
                    const state = submitted ? (oi === q.answer ? 'border-[#4f7a4f] bg-[#f2f7f2] text-[#315c31]' : chosen ? 'border-[#a35644] bg-[#fdf5f3] text-[#8b4031]' : 'border-line text-muted') : chosen ? 'border-blueprint bg-blueprintlight' : 'border-line hover:border-blueprint';
                    return <button key={oi} type="button" disabled={submitted} onClick={() => setAnswers((a) => { const n = [...a]; n[qi] = oi; return n; })}
                      className={`flex min-h-[46px] items-center gap-3 border px-3 text-left text-xs transition ${state}`}>
                      <span className="font-mono text-blueprint">{String.fromCharCode(65 + oi)}</span><span>{opt}</span>
                    </button>;
                  })}
                </div>
                {submitted && <p className="mt-3 text-[11px] leading-6 text-muted">{q.explain}</p>}
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" className="btn-solid" disabled={submitted || answers.length < material.quiz.length} onClick={() => { setSubmitted(true); completeReading(material.id); }}>
                提交答案并查看解析
              </button>
              {submitted && <span className="font-editorial text-xl">得分 {score} / {material.quiz.length}</span>}
              {!submitted && answers.length < material.quiz.length && <span className="text-xs text-muted">还有 {material.quiz.length - answers.length} 题未作答</span>}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="border border-line bg-white p-5">
            <div className="label-mono text-blueprint">Glossary / 点击文中蓝色术语</div>
            <p className="mt-3 text-xs leading-6 text-muted">正文中带虚线下划线的术语可点击查看释义、发音，并跳转到完整词条。</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {Object.entries(material.paragraphs[0]?.highlights ?? {}).slice(0, 8).map(([term, gloss]) => (
                <button key={term} type="button" className="chip !min-h-0 !py-1 !text-[11px]" onClick={() => setActiveTerm({ term, gloss })}>{term}</button>
              ))}
            </div>
          </div>
          <div className="border border-line bg-white p-5">
            <div className="label-mono text-blueprint">Related vocab / 关联词汇</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {material.relatedWords.map((w) => {
                const found = findWord(w);
                return found ? <Link key={w} to={`/dictionary/${encodeURIComponent(w)}`} className="chip !min-h-0 !py-1 !text-[11px]">{w}</Link> : <span key={w} className="chip !min-h-0 !py-1 !text-[11px] opacity-60">{w}</span>;
              })}
            </div>
          </div>
          <div className="border border-line bg-[#f8fafc] p-5 text-xs leading-6 text-muted">
            材料中若出现示例参数，仅用于说明格式与构成，不代表任何具体产品的实际性能。采购与报价请以供应商正式文件为准。
          </div>
        </aside>
      </div>
      <div className="mx-auto max-w-[1000px] px-5 pb-12 md:px-10">
        <Link to="/reading" className="btn-outline"><ArrowRight size={15} className="rotate-180" /> 返回全部材料</Link>
      </div>
    </div>
  );
}
