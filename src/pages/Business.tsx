import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, Copy, Send, Star } from 'lucide-react';
import { businessScenarios } from '../data/businessScenarios';
import { findWord } from '../data';
import { EmptyState, PageIntro, SpeakButton } from '../components/ui';
import { useUserStore } from '../store/UserStore';

export function Business() {
  const { data } = useUserStore();
  const [filter, setFilter] = useState<'all' | 'completed' | 'favorites'>('all');
  const list = businessScenarios.filter((s) => {
    if (filter === 'completed') return data.businessCompleted.includes(s.id);
    if (filter === 'favorites') return data.favoriteSentences.some((f) => f.startsWith(`business:${s.id}:`));
    return true;
  });
  const favoriteCount = data.favoriteSentences.length;

  return (
    <div>
      <PageIntro kicker="06 / BUSINESS ENGLISH" title="Business Practice" cn="门窗行业商务英语实战"
        description="从询盘回复到售后沟通的 15 个真实场景。学习对话、重点表达与可直接改用的英文邮件模板，并把常用句子收藏起来。"
        right={<div className="border border-line bg-white px-5 py-3 text-center"><div className="editorial-num text-3xl text-blueprint">{favoriteCount}</div><div className="label-mono mt-1 text-muted">收藏句型</div></div>} />

      <div className="mx-auto max-w-[1200px] px-5 py-10 md:px-10">
        <div className="flex flex-wrap gap-2">
          <button type="button" className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>全部场景</button>
          <button type="button" className={`chip ${filter === 'completed' ? 'active' : ''}`} onClick={() => setFilter('completed')}><CheckCircle2 size={14} /> 已学习</button>
          <button type="button" className={`chip ${filter === 'favorites' ? 'active' : ''}`} onClick={() => setFilter('favorites')}><Star size={14} /> 有收藏句子</button>
        </div>
        <div className="mt-7 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => {
            const idx = businessScenarios.indexOf(s) + 1;
            const done = data.businessCompleted.includes(s.id);
            return (
              <Link key={s.id} to={`/business/${s.id}`} className="group flex min-h-[220px] flex-col justify-between bg-white p-6 transition hover:bg-[#f7fafc]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="editorial-num text-2xl text-silver">{String(idx).padStart(2, '0')}</span>
                    {done && <span className="flex items-center gap-1 text-[10px] text-[#4f7a4f]"><CheckCircle2 size={12} /> 已学习</span>}
                  </div>
                  <h2 className="mt-4 font-editorial text-xl leading-snug group-hover:text-blueprint">{s.title}</h2>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted">{s.titleEn}</div>
                  <p className="mt-4 text-xs leading-6 text-slateink">{s.description}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[11px] text-muted">
                  <span>{s.dialogue.length} 轮对话 · {s.keyExpressions.length} 个重点表达</span>
                  <ArrowUpRight size={16} className="text-silver group-hover:text-blueprint" />
                </div>
              </Link>
            );
          })}
        </div>
        {list.length === 0 && <EmptyState title="这里还没有内容" text="切换到「全部场景」开始学习，或在场景中收藏常用句子。" />}
      </div>
    </div>
  );
}

export function BusinessPage() {
  const { id } = useParams();
  const { toggleSentence, completeBusiness, data } = useUserStore();
  const [copied, setCopied] = useState(false);
  const scenario = businessScenarios.find((s) => s.id === id);
  if (!scenario) return <div className="mx-auto max-w-2xl px-5 py-20"><EmptyState title="未找到该场景" action={<Link to="/business" className="btn-solid">返回商务中心</Link>} /></div>;

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { /* ignore */ }
      document.body.removeChild(ta);
    }
  };

  const related = scenario.relatedWords.map(findWord).filter((w): w is NonNullable<typeof w> => !!w);

  return (
    <div className="bg-white">
      <div className="border-b border-line bg-[#f8fafc]">
        <div className="mx-auto max-w-[1100px] px-5 py-10 md:px-10">
          <Link to="/business" className="link-underline inline-flex items-center gap-2 text-xs text-muted"><ArrowLeft size={14} /> 返回商务实战</Link>
          <div className="mt-7 label-mono text-blueprint">Scenario {String(businessScenarios.indexOf(scenario) + 1).padStart(2, '0')} / {businessScenarios.length}</div>
          <h1 className="mt-3 font-editorial text-[34px] leading-tight md:text-[52px]">{scenario.title}</h1>
          <div className="mt-2 font-mono text-sm uppercase tracking-wider text-muted">{scenario.titleEn}</div>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slateink">{scenario.description}</p>
          <button type="button" className="btn-outline mt-6" onClick={() => completeBusiness(scenario.id)}>
            <Check size={15} /> {data.businessCompleted.includes(scenario.id) ? '已学习 · 点击保持记录' : '标记为已学习'}
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1100px] gap-10 px-5 py-10 md:grid-cols-[1fr_300px] md:px-10">
        <div className="min-w-0">
          <div className="mb-4 flex items-baseline justify-between border-b border-line pb-3">
            <h2 className="font-editorial text-2xl">Dialogue / 英文对话</h2><span className="text-xs text-muted">点击朗读每句话</span>
          </div>
          <div className="grid gap-3">
            {scenario.dialogue.map((line, i) => (
              <div key={i} className={`border p-4 ${line.speaker === 'Seller' ? 'border-line bg-white' : 'border-blueprint/25 bg-[#F0F9F4]'}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className={`label-mono ${line.speaker === 'Seller' ? 'text-muted' : 'text-blueprint'}`}>{line.speaker === 'Seller' ? 'SUPPLIER / 卖方' : 'CUSTOMER / 买方'}</span>
                  <SpeakButton text={line.en} compact />
                </div>
                <p className="font-example mt-3 text-[15px] leading-7">{line.en}</p>
                <p className="mt-2 text-xs leading-6 text-slateink">{line.cn}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <div className="mb-4 flex items-baseline justify-between border-b border-line pb-3">
              <h2 className="font-editorial text-2xl">Ready-to-use template / 商务模板</h2><span className="text-xs text-muted">可直接复制改写</span>
            </div>
            <div className="border border-line bg-[#fafbfc]">
              <div className="flex items-center justify-between border-b border-line bg-white px-4 py-3">
                <span className="label-mono text-blueprint">ENGLISH TEMPLATE</span>
                <button type="button" onClick={() => copy(scenario.template)} className="inline-flex h-9 items-center gap-2 border border-blueprint px-3 text-xs font-semibold text-blueprint hover:bg-blueprint hover:text-white">
                  <Copy size={14} /> {copied ? '已复制' : '复制模板'}
                </button>
              </div>
              <div className="p-5">
                <p className="whitespace-pre-line font-example text-[14px] leading-8">{scenario.template}</p>
                <div className="mt-5 border-t border-line pt-4"><p className="whitespace-pre-line text-xs leading-7 text-slateink">{scenario.templateCn}</p></div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-[11px] text-muted"><Send size={14} /> 使用前请替换公司名称、产品规格与价格等占位内容，并根据客户实际情况调整。</div>
        </div>

        <aside className="space-y-4">
          <div className="border border-line bg-white p-5">
            <div className="label-mono text-blueprint">Key expressions / 重点表达</div>
            <div className="mt-4 grid gap-3">
              {scenario.keyExpressions.map((e, i) => {
                const fid = `business:${scenario.id}:${i}`;
                const fav = data.favoriteSentences.includes(fid);
                return (
                  <div key={fid} className="border-b border-line/70 pb-3 last:border-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-example text-[12px] font-semibold leading-6 text-blueprint">{e.en}</p>
                      <button type="button" onClick={() => toggleSentence(fid)} className={`shrink-0 p-1 ${fav ? 'text-ochre' : 'text-silver hover:text-ink'}`} title={fav ? '取消收藏' : '收藏该句型'}><Star size={15} fill={fav ? 'currentColor' : 'none'} /></button>
                    </div>
                    <p className="mt-1 text-xs text-slateink">{e.cn}</p>
                    <p className="mt-1 text-[11px] leading-5 text-muted">{e.note}</p>
                    <div className="mt-2"><SpeakButton text={e.en} compact /></div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="border border-line bg-[#faf9f6] p-5">
            <div className="label-mono text-muted">Vocabulary / 场景词汇</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {related.map((w) => <Link key={w.en} to={`/dictionary/${encodeURIComponent(w.en)}`} className="chip !min-h-0 !py-1 !text-[11px]">{w.en}</Link>)}
            </div>
          </div>
          <Link to="/progress?tab=favorites" className="flex items-center justify-between border border-line bg-white p-4 text-xs font-semibold hover:border-blueprint">
            我的商务表达收藏夹 <ArrowUpRight size={14} />
          </Link>
        </aside>
      </div>
    </div>
  );
}
