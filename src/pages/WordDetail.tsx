import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookMarked, CheckCircle2, Info, RotateCcw, Star, Volume2 } from 'lucide-react';
import { compareHeadword, displayIpa, findWord, resolveRelated, vocabulary } from '../data';
import { CATEGORY_MAP, DIFFICULTY_EN, DIFFICULTY_LABEL } from '../data/categories';
import { DifficultyBadge, EmptyState, MasteryToggle, SpeakButton } from '../components/ui';
import { useUserStore } from '../store/UserStore';

export function WordDetail() {
  const { word: param } = useParams();
  const word = param ? findWord(param) : undefined;
  const { getRecord, recordStudy, markReview } = useUserStore();

  useEffect(() => {
    if (word && !getRecord(word.en).seen) recordStudy(word.en);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word?.en]);

  const related = useMemo(() => word ? resolveRelated(word) : [], [word]);
  const neighbors = useMemo(() => {
    if (!word) return { prev: undefined, next: undefined };
    const sorted = [...vocabulary].sort((a, b) => compareHeadword(a.en, b.en));
    const i = sorted.findIndex((w) => w.en === word.en);
    return { prev: sorted[i - 1], next: sorted[i + 1] };
  }, [word]);

  if (!word) return <div className="mx-auto max-w-2xl px-5 py-20"><EmptyState title="未找到该词条" text="词库中没有这个英文词头，请从词典中重新选择。" action={<Link to="/dictionary" className="btn-solid">返回词典</Link>} /></div>;

  const rec = getRecord(word.en);
  const cat = CATEGORY_MAP[word.category];

  const infoBlocks = [
    { label: 'Simple English', cn: '简单英文解释', body: word.enDef, icon: <Info size={15} /> },
    { label: 'Professional Context', cn: '专业语境解释', body: word.context, icon: <BookMarked size={15} /> },
  ];

  return (
    <div className="blueprint-grid-fine min-h-[70vh] border-b border-line bg-white">
      <div className="mx-auto max-w-[1100px] px-5 py-8 md:px-10 md:py-12">
        <div className="mb-6 flex items-center justify-between text-xs">
          <Link to="/dictionary" className="link-underline inline-flex items-center gap-2 text-muted hover:text-ink"><ArrowLeft size={14} /> 返回词典</Link>
          <div className="flex items-center gap-3">
            {neighbors.prev && <Link to={`/dictionary/${encodeURIComponent(neighbors.prev.en)}`} className="text-muted hover:text-blueprint" title={neighbors.prev.en}><ArrowLeft size={17} /></Link>}
            <span className="font-mono text-[11px] text-muted">A—Z</span>
            {neighbors.next && <Link to={`/dictionary/${encodeURIComponent(neighbors.next.en)}`} className="text-muted hover:text-blueprint" title={neighbors.next.en}><ArrowRight size={17} /></Link>}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <div>
            {/* Term header */}
            <div className="border-l-[3px] border-blueprint pl-5 md:pl-7">
              <div className="label-mono text-blueprint">{cat.code} / {cat.en} · {word.pos}</div>
              <h1 className="mt-3 [overflow-wrap:anywhere] font-editorial text-[38px] leading-[1.08] tracking-tight md:text-[58px]">{word.en}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-ipa text-sm text-slateink">
                <span><span className="mr-2 text-[10px] uppercase tracking-widest text-muted">US</span>{displayIpa(word)}</span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <SpeakButton text={word.en} label="播放美式发音" />
                <DifficultyBadge level={word.difficulty} />
              </div>
            </div>

            <div className="mt-9 border-t border-line pt-6">
              <div className="label-mono text-muted">Chinese meaning / 中文释义</div>
              <p className="mt-3 text-2xl font-semibold leading-relaxed text-ink md:text-[26px]">{word.cn}</p>
            </div>

            <div className="mt-8 grid gap-3">
              {infoBlocks.map((b) => (
                <div key={b.label} className="border border-line bg-white p-5 md:p-6">
                  <div className="flex items-center gap-2 label-mono text-blueprint">{b.icon}{b.label} <span className="text-muted">/ {b.cn}</span></div>
                  <p className={`mt-3 leading-8 ${b.label === 'Simple English' ? 'font-example text-[15px] text-slateink' : 'text-[14px] text-slateink'}`}>{b.body}</p>
                </div>
              ))}
            </div>

            {/* Example */}
            <div className="mt-8 border border-line bg-[#f6f8fa] p-5 md:p-7">
              <div className="label-mono text-blueprint">Industry example / 行业应用例句</div>
              <p className="example-en mt-4">{word.example}</p>
              <p className="example-cn mt-2">{word.exampleCn}</p>
              <div className="mt-5 flex items-center gap-3"><SpeakButton text={word.example} label="朗读例句" /><span className="text-[11px] text-muted">点击播放完整例句</span></div>
            </div>

            {/* Related */}
            <div className="mt-9">
              <div className="mb-4 flex items-baseline justify-between border-b border-line pb-3">
                <h2 className="font-editorial text-xl">Related terms</h2><span className="text-xs text-muted">相关词汇 · 可直接跳转</span>
              </div>
              {related.length ? <div className="flex flex-wrap gap-2">
                {related.map((r) => <Link key={r.en} to={`/dictionary/${encodeURIComponent(r.en)}`} className="chip">
                  {r.en} <span className="text-[11px] text-muted">{r.cn.split('；')[0]}</span>
                </Link>)}
              </div> : <p className="text-sm text-muted">该词条暂无已建立的相关词汇。</p>}
            </div>
          </div>

          {/* Side panel */}
          <aside className="space-y-4">
            <div className="border border-line bg-white p-5">
              <div className="label-mono text-blueprint">Learning status / 学习状态</div>
              <div className="mt-5 space-y-3 text-xs">
                <div className="flex justify-between"><span className="text-muted">是否已学习</span><span className="font-semibold">{rec.seen ? '是' : '否'}</span></div>
                <div className="flex justify-between"><span className="text-muted">掌握状态</span><span className={`font-semibold ${rec.mastered ? 'text-blueprint' : ''}`}>{rec.mastered ? '已掌握' : '未掌握'}</span></div>
                <div className="flex justify-between"><span className="text-muted">答对 / 答错</span><span className="tabular font-semibold">{rec.correctCount} / {rec.wrongCount}</span></div>
                <div className="flex justify-between"><span className="text-muted">默写对 / 错</span><span className="tabular font-semibold">{rec.dictationRight} / {rec.dictationWrong}</span></div>
                <div className="flex justify-between"><span className="text-muted">复习间隔</span><span className="tabular font-semibold">{rec.interval ? `${rec.interval} 天` : '未安排'}</span></div>
                <div className="flex justify-between"><span className="text-muted">下次复习</span><span className="tabular font-semibold">{rec.due || '未安排'}</span></div>
              </div>
              <div className="mt-5 border-t border-line pt-5"><MasteryToggle word={word.en} /></div>
              <button type="button" onClick={() => markReview(word.en)} className="btn-outline mt-3 w-full"><RotateCcw size={15} /> 标记为需要复习</button>
            </div>

            <div className="border border-line bg-[#faf9f6] p-5">
              <div className="label-mono text-muted">Discipline / 所属分类</div>
              <Link to={`/learning?category=${word.category}`} className="mt-3 block text-sm font-semibold hover:text-blueprint">{cat.cn} →</Link>
              <p className="mt-2 text-[11px] leading-6 text-muted">{cat.description}</p>
              <div className="mt-4 border-t border-line pt-4 text-[11px] text-muted">掌握级别：{DIFFICULTY_EN[word.difficulty]} · {DIFFICULTY_LABEL[word.difficulty]}</div>
            </div>

            <div className="border border-line bg-white p-5">
              <div className="label-mono text-blueprint">Practice / 立即练习</div>
              <div className="mt-4 grid gap-2">
                <Link to={`/learning?mode=cards&word=${encodeURIComponent(word.en)}`} className="btn-outline w-full justify-start">在卡片中学习</Link>
                <Link to={`/learning?mode=dictation&word=${encodeURIComponent(word.en)}`} className="btn-outline w-full justify-start">默写这个词</Link>
                <Link to={`/learning?mode=listening&category=${word.category}`} className="btn-outline w-full justify-start">听力辨词</Link>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted">
          <span className="flex items-center gap-2"><Volume2 size={14} /> 全站仅使用美式英语语音，可在「学习档案 → 美式语音」中调整系统语音。</span>
          <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-blueprint" /> <Star size={13} className="text-ochre" /> 学习状态自动保存在本机。</span>
        </div>
      </div>
    </div>
  );
}
