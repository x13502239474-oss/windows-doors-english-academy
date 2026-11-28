import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, Layers3 } from 'lucide-react';
import { knowledgeArticles } from '../data/knowledge';
import { findWord } from '../data';
import { TechnicalFigure } from '../components/Blueprint';
import { EmptyState, PageIntro, SpeakButton } from '../components/ui';

export function Knowledge() {
  const [filter, setFilter] = useState('all');
  const categories = useMemo(() => Array.from(new Set(knowledgeArticles.map((a) => a.category))), []);
  const list = filter === 'all' ? knowledgeArticles : knowledgeArticles.filter((a) => a.category === filter);

  return (
    <div>
      <PageIntro kicker="04 / KNOWLEDGE CENTER" title="Technical Knowledge" cn="门窗专业知识中心"
        description="把专业词汇放回真实的产品结构、加工工艺和工程场景中理解。每篇专题从零基础讲起，配技术图解与关联词汇。" />

      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-10">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          <button type="button" className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>全部专题</button>
          {categories.map((c) => <button key={c} type="button" className={`chip ${filter === c ? 'active' : ''}`} onClick={() => setFilter(c)}>{c}</button>)}
        </div>
        <div className="mt-7 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {list.map((article, i) => (
            <Link key={article.id} to={`/knowledge/${article.id}`} className="group flex min-h-[250px] flex-col justify-between bg-white p-6 transition hover:bg-[#f7fafc]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="label-mono text-blueprint">{String(knowledgeArticles.indexOf(article) + 1).padStart(2, '0')} / {article.category}</span>
                  <span className="flex items-center gap-1 text-[10px] text-muted"><Clock3 size={12} /> {article.readMinutes} min</span>
                </div>
                <h2 className="mt-5 font-editorial text-2xl leading-snug group-hover:text-blueprint">{article.title}</h2>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{article.titleEn}</div>
                <p className="mt-4 text-xs leading-6 text-slateink">{article.summary}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                <span className="text-[11px] text-muted">{article.relatedWords.length} 个关联词汇</span>
                <ArrowUpRight size={17} className="text-silver group-hover:text-blueprint" />
              </div>
            </Link>
          ))}
        </div>
        {list.length === 0 && <EmptyState title="暂无该分类专题" />}
      </div>
    </div>
  );
}

export function ArticlePage() {
  const { id } = useParams();
  const article = knowledgeArticles.find((a) => a.id === id);

  if (!article) return <div className="mx-auto max-w-2xl px-5 py-20"><EmptyState title="未找到该专题" action={<Link to="/knowledge" className="btn-solid">返回知识中心</Link>} /></div>;

  const firstDiagram = article.sections.find((s) => s.diagram)?.diagram;
  const related = article.relatedWords.map(findWord).filter((w): w is NonNullable<typeof w> => !!w);

  return (
    <div className="bg-white">
      <div className="blueprint-grid-fine border-b border-line bg-[#f8fafc]">
        <div className="mx-auto max-w-[1180px] px-5 py-10 md:px-10 md:py-16">
          <Link to="/knowledge" className="link-underline inline-flex items-center gap-2 text-xs text-muted"><ArrowLeft size={14} /> 返回知识中心</Link>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="label-mono text-blueprint">{article.category}</span>
            <span className="label-mono text-muted">· {article.readMinutes} MIN READ</span>
          </div>
          <h1 className="mt-4 max-w-3xl font-editorial text-[36px] leading-[1.12] tracking-tight md:text-[58px]">{article.title}</h1>
          <div className="mt-3 font-mono text-sm uppercase tracking-wider text-muted">{article.titleEn}</div>
          <p className="mt-6 max-w-2xl text-[15px] leading-8 text-slateink">{article.summary}</p>
        </div>
      </div>

      {firstDiagram && <div className="mx-auto max-w-[1180px] px-5 py-8 md:px-10"><TechnicalFigure kind={firstDiagram} /></div>}

      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-10 md:grid-cols-[220px_1fr] md:px-10 md:py-14">
        <aside className="hidden md:block">
          <div className="sticky top-24">
            <div className="label-mono mb-4 text-blueprint">Contents / 目录</div>
            <ol className="border-l border-line">
              {article.sections.map((s, i) => (
                <li key={i}><a href={`#section-${i}`} className="block border-l-2 border-transparent py-2 pl-4 text-xs leading-5 text-muted transition hover:border-blueprint hover:text-blueprint">{String(i + 1).padStart(2, '0')} · {s.heading}</a></li>
              ))}
            </ol>
            <div className="mt-7 border-t border-line pt-5 text-[11px] leading-6 text-muted">文中所有术语均可在专业词典中查到完整释义与例句。</div>
          </div>
        </aside>

        <article className="min-w-0 max-w-[760px]">
          {article.sections.map((section, i) => (
            <section key={i} id={`section-${i}`} className="mb-14 scroll-mt-24">
              <div className="flex items-baseline gap-3 border-b border-line pb-3">
                <span className="editorial-num text-2xl text-silver">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="font-editorial text-2xl md:text-3xl">{section.heading}</h2>
              </div>
              {section.headingEn && <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-blueprint">{section.headingEn}</div>}
              <div className="prose-reading mt-6">
                {section.body.split('\n\n').filter(Boolean).map((p, j) => <p key={j}>{p}</p>)}
              </div>
              {section.terms && section.terms.length > 0 && (
                <div className="mt-6 border border-line">
                  <div className="border-b border-line bg-[#f6f8fa] px-4 py-2 label-mono text-blueprint">Key terms / 本节专业术语</div>
                  {section.terms.map((t) => {
                    const linked = findWord(t.en);
                    return (
                      <div key={t.en} className="grid gap-1 border-b border-line/60 px-4 py-3 last:border-0 sm:grid-cols-[1fr_1fr]">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold">{t.en}</span>
                          {linked && <Link to={`/dictionary/${encodeURIComponent(linked.en)}`} className="text-blueprint" title="查看词条"><ArrowUpRight size={13} /></Link>}
                        </div>
                        <div className="text-xs text-slateink"><strong className="font-semibold">{t.cn}</strong> — {t.note}</div>
                      </div>
                    );
                  })}
                </div>
              )}
              {section.diagram && <div className="mt-7"><TechnicalFigure kind={section.diagram} /></div>}
            </section>
          ))}

          {/* Related words */}
          <div className="border-t-2 border-ink pt-6">
            <div className="flex items-baseline justify-between"><h2 className="font-editorial text-2xl">Related vocabulary</h2><span className="text-xs text-muted">关联词汇</span></div>
            <div className="mt-5 flex flex-wrap gap-2">
              {related.map((w) => <Link key={w.en} to={`/dictionary/${encodeURIComponent(w.en)}`} className="chip">{w.en}<span className="text-[11px] text-muted">{w.cn.split('；')[0]}</span><SpeakButton text={w.en} compact /></Link>)}
            </div>
          </div>

          {/* Related articles */}
          {article.relatedArticles.length > 0 && (
            <div className="mt-12">
              <div className="mb-4 border-b border-line pb-3 font-editorial text-xl">Continue reading / 相关专题</div>
              <div className="grid gap-px bg-line sm:grid-cols-2">
                {article.relatedArticles.map((rid) => {
                  const rel = knowledgeArticles.find((a) => a.id === rid);
                  if (!rel) return null;
                  return <Link key={rid} to={`/knowledge/${rid}`} className="flex items-center justify-between gap-3 bg-white px-4 py-4 hover:bg-bone">
                    <div className="min-w-0"><div className="label-mono text-blueprint">{rel.category}</div><div className="mt-1 truncate text-sm font-semibold">{rel.title}</div></div>
                    <ArrowRight size={15} className="shrink-0 text-silver" />
                  </Link>;
                })}
              </div>
            </div>
          )}
          <div className="mt-12 flex items-center gap-2 text-[11px] text-muted"><Layers3 size={14} /> 本文内容仅供学习理解，具体项目参数请以供应商正式技术资料为准。</div>
        </article>
      </div>
    </div>
  );
}
