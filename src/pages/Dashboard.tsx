import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Flame, Layers3, Sparkles, Target } from 'lucide-react';
import { vocabulary, findWord } from '../data';
import { CATEGORIES } from '../data/categories';
import { HeroBlueprint } from '../components/Blueprint';
import { ProgressLine, RingProgress, SectionHeading, SpeakButton, StatCell } from '../components/ui';
import { todayKey, useUserStore } from '../store/UserStore';
import type { CategoryKey, Vocabulary } from '../types';

const DAILY_TARGET = 20;
const SPECIALTIES: { key: CategoryKey; label: string; en: string }[] = [
  { key: 'sealing', label: '密封材料', en: 'Sealing' },
  { key: 'hardware', label: '五金配件', en: 'Hardware' },
  { key: 'performance', label: '隔音隔热', en: 'Performance' },
  { key: 'glass', label: '玻璃系统', en: 'Glazing' },
  { key: 'profiles', label: '型材材料', en: 'Profiles' },
  { key: 'manufacturing', label: '生产加工', en: 'Fabrication' },
  { key: 'installation', label: '安装施工', en: 'Installation' },
  { key: 'business', label: '外贸商务', en: 'Business' },
];

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function Dashboard() {
  const { data } = useUserStore();
  const today = todayKey();
  const todayCount = data.dailyStats[today] ?? 0;

  const learned = useMemo(() => Object.entries(data.words)
    .filter(([, r]) => r.seen)
    .map(([en, rec]) => ({ word: findWord(en), rec }))
    .filter((x): x is { word: Vocabulary; rec: typeof x.rec } => !!x.word), [data.words]);

  const masteredSet = useMemo(() => new Set(learned.filter((x) => x.rec.mastered).map((x) => x.word.en)), [learned]);
  const dueWords = useMemo(() => learned.filter((x) => x.rec.due && x.rec.due <= today).map((x) => x.word).slice(0, 8), [learned, today]);
  const recent = useMemo(() => [...learned].sort((a, b) => (b.rec.lastReviewed || '').localeCompare(a.rec.lastReviewed || '')).slice(0, 6).map((x) => x.word), [learned]);
  const favorites = useMemo(() => Object.entries(data.words).filter(([, r]) => r.favorite).map(([en]) => findWord(en)).filter((w): w is Vocabulary => !!w).slice(0, 6), [data.words]);

  const recommended = useMemo(() => {
    const pool = vocabulary.filter((w) => !data.words[w.en]?.mastered);
    return [...pool].sort((a, b) => hash(a.en + today) - hash(b.en + today)).slice(0, 5);
  }, [data.words, today]);

  const featured = recommended[0];
  const pct = Math.min(100, Math.round((todayCount / DAILY_TARGET) * 100));

  const stages = [
    { title: '基础入门', en: 'FOUNDATION', need: 0, desc: '认识常见门窗部件与基础表达' },
    { title: '专业阅读', en: 'TECHNICAL READING', need: 60, desc: '看懂产品目录与技术参数' },
    { title: '实战应用', en: 'PRACTICAL USE', need: 180, desc: '理解技术资料并撰写商务邮件' },
    { title: '专业交流', en: 'PROFICIENCY', need: 350, desc: '与海外客户进行流畅的专业沟通' },
  ];
  const currentStage = stages.reduce((acc, s, i) => masteredSet.size >= s.need ? i : acc, 0);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-white">
        <div className="blueprint-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-[1320px] items-center gap-8 px-5 py-12 md:grid-cols-[1.02fr_1fr] md:px-10 md:py-16">
          <div className="fade-up min-w-0">
            <div className="label-mono mb-5 text-blueprint">EST. 2026 · INDUSTRY ENGLISH PROGRAM / 01</div>
            <h1 className="font-editorial text-[40px] leading-[1.04] tracking-[-0.02em] md:text-[66px]">
              Read the<br /><span className="text-blueprint">specification.</span><br />Speak the language.
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-8 text-slateink">
              从型材截面到中空玻璃，从气密性指标到客户询盘——为门窗行业从业者打造的系统化英语学习平台。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/learning" className="btn-solid">开始今日学习 <ArrowRight size={16} /></Link>
              <Link to="/dictionary" className="btn-outline">浏览专业词典</Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-5 text-[11px] tracking-wide text-muted">
              <span>{vocabulary.length}+ CURATED TERMS</span><span>11 DISCIPLINES</span><span>15 KNOWLEDGE MODULES</span>
            </div>
          </div>
          <div className="fade-up delay-2 min-w-0 max-w-full overflow-hidden border border-line bg-bone/80 p-2 shadow-[8px_8px_0_#e8e6e0]">
            <HeroBlueprint />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-10 md:py-16">
        {/* Daily target */}
        <section>
          <SectionHeading index="01" en="Today's Learning" cn="今日学习进度" action={
            <Link to="/learning" className="link-underline flex items-center gap-1 text-xs font-semibold">进入学习 <ArrowUpRight size={14} /></Link>
          } />
          <div className="grid gap-px border border-line bg-line md:grid-cols-[1.35fr_1fr]">
            <div className="bg-white p-6 md:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="label-mono text-muted">Daily target / 每日目标</div>
                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="editorial-num text-[64px] leading-none text-blueprint md:text-[84px]">{todayCount}</span>
                    <span className="font-editorial text-2xl text-muted">/ {DAILY_TARGET} WORDS</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="editorial-num text-3xl">{pct}%</div>
                  <div className="label-mono mt-1 text-muted">Completed</div>
                </div>
              </div>
              <div className="mt-7 flex gap-1">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div key={i} className={`h-3 flex-1 transition-all duration-500 ${i < todayCount ? 'bg-blueprint' : i === todayCount ? 'bg-[#8fb4d4]' : 'bg-[#e8e6e0]'}`} />
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
                <span>{todayCount >= DAILY_TARGET ? '今日目标已完成，继续保持。' : `再学习 ${DAILY_TARGET - todayCount} 个词汇即可完成今日目标`}</span>
                <span className="flex items-center gap-1.5"><Flame size={14} className="text-ochre" /> 连续学习 {data.streak} 天</span>
              </div>
            </div>
            <div className="blueprint-grid-fine flex flex-col justify-center bg-[#f2f5f8] p-6 md:p-9">
              <div className="label-mono text-blueprint">Due for review / 今日待复习</div>
              <div className="mt-3 editorial-num text-5xl">{dueWords.length}</div>
              <p className="mt-3 text-xs leading-6 text-slateink">按照间隔重复安排，这些词汇今天复习效果最好。错误次数多的词会优先出现。</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {dueWords.slice(0, 4).map((w) => <Link key={w.en} to={`/dictionary/${encodeURIComponent(w.en)}`}
                  className="border border-blueprint/30 bg-white px-2 py-1 font-mono text-[11px] text-blueprint hover:bg-blueprint hover:text-white">{w.en}</Link>)}
                {dueWords.length === 0 && <span className="text-xs text-muted">暂无待复习词汇，先去学习新词吧。</span>}
              </div>
              <Link to="/learning?mode=review" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-blueprint">开始复习 <ArrowRight size={14} /></Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mt-14">
          <div className="grid grid-cols-2 gap-y-8 border-y border-line py-8 md:grid-cols-4 md:py-10">
            <StatCell value={learned.length} label="累计学习词汇" note="Words studied" />
            <StatCell value={masteredSet.size} label="已掌握词汇" note="Mastered" accent />
            <StatCell value={dueWords.length} label="待复习词汇" note="Due today" />
            <StatCell value={data.streak} label="连续学习天数" note="Day streak" />
          </div>
        </section>

        {/* Recommended + recent */}
        <section className="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeading index="02" en="Recommended today" cn="今日推荐词汇" />
            {featured && (
              <div className="panel p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="label-mono text-blueprint">Featured term / 精读词条</div>
                    <h3 className="mt-3 font-editorial text-3xl md:text-4xl">{featured.en}</h3>
                    <div className="mt-2 font-mono text-xs text-muted">{featured.ipaUk} {featured.ipaUs && `· ${featured.ipaUs}`}</div>
                  </div>
                  <Sparkles size={20} className="text-ochre" />
                </div>
                <p className="mt-5 text-sm text-slateink">{featured.cn}</p>
                <p className="mt-3 border-l-2 border-blueprint pl-4 text-xs leading-6 text-muted">{featured.context}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <SpeakButton text={featured.en} />
                  <Link to={`/dictionary/${encodeURIComponent(featured.en)}`} className="btn-outline">查看详解 <ArrowUpRight size={14} /></Link>
                </div>
              </div>
            )}
            <div className="mt-3 grid gap-px bg-line sm:grid-cols-2">
              {recommended.slice(1).map((w) => (
                <Link key={w.en} to={`/dictionary/${encodeURIComponent(w.en)}`} className="group flex items-center justify-between gap-2 bg-white px-4 py-3 hover:bg-[#f6f8fa]">
                  <div className="min-w-0"><div className="truncate font-mono text-xs font-semibold">{w.en}</div><div className="truncate text-[11px] text-muted">{w.cn}</div></div>
                  <ArrowUpRight size={14} className="shrink-0 text-silver group-hover:text-blueprint" />
                </Link>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading index="03" en="Recent activity" cn="最近学习 / 收藏" />
            <div className="border border-line bg-white">
              <div className="flex items-center gap-2 border-b border-line px-5 py-3 label-mono text-blueprint"><BookOpen size={14} /> Recently studied</div>
              {recent.length ? recent.map((w) => (
                <Link key={w.en} to={`/dictionary/${encodeURIComponent(w.en)}`} className="flex items-center justify-between gap-3 border-b border-line/70 px-5 py-3 last:border-0 hover:bg-bone">
                  <span className="font-mono text-xs font-semibold">{w.en}</span><span className="truncate text-xs text-muted">{w.cn}</span>
                </Link>
              )) : <p className="px-5 py-6 text-xs text-muted">还没有学习记录。从上方推荐词开始。</p>}
              <div className="flex items-center gap-2 border-y border-line bg-[#faf9f6] px-5 py-3 label-mono text-blueprint"><Layers3 size={14} /> Favorites</div>
              {favorites.length ? favorites.map((w) => (
                <Link key={w.en} to={`/dictionary/${encodeURIComponent(w.en)}`} className="flex items-center justify-between gap-3 border-b border-line/70 px-5 py-3 last:border-0 hover:bg-bone">
                  <span className="font-mono text-xs font-semibold">{w.en}</span><span className="truncate text-xs text-muted">{w.cn}</span>
                </Link>
              )) : <p className="px-5 py-6 text-xs text-muted">收藏的词汇会显示在这里。</p>}
            </div>
          </div>
        </section>

        {/* Specialties */}
        <section className="mt-14">
          <SectionHeading index="04" en="Specialized tracks" cn="专项学习入口" />
          <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {SPECIALTIES.map((s) => (
              <Link key={s.key} to={`/learning?category=${s.key}`} className="group flex min-h-[92px] flex-col justify-between bg-white p-4 transition hover:bg-blueprint hover:text-white">
                <div className="label-mono text-muted group-hover:text-[#bcd5e8]">{s.en}</div>
                <div className="flex items-end justify-between gap-2">
                  <span className="text-sm font-semibold">{s.label}</span>
                  <ArrowUpRight size={16} className="text-silver group-hover:text-white" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Category mastery */}
        <section className="mt-14">
          <SectionHeading index="05" en="Mastery by discipline" cn="各专业分类掌握率" />
          <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const words = vocabulary.filter((w) => w.category === cat.key);
              const mastered = words.filter((w) => masteredSet.has(w.en)).length;
              return (
                <div key={cat.key} className="bg-white p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="label-mono text-blueprint">{cat.code} / {cat.en}</span>
                    <span className="editorial-num text-sm">{mastered}/{words.length}</span>
                  </div>
                  <div className="mt-2 text-sm font-semibold">{cat.cn}</div>
                  <div className="mt-4"><ProgressLine value={mastered} max={words.length} /></div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Growth + reading */}
        <section className="mt-14 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <SectionHeading index="06" en="Your growth path" cn="长期学习成长路径" />
            <div className="border border-line bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div>
                  <div className="label-mono text-muted">Current stage / 当前阶段</div>
                  <h3 className="mt-2 font-editorial text-3xl">{stages[currentStage].title}</h3>
                  <p className="mt-2 text-xs text-muted">{stages[currentStage].desc}</p>
                </div>
                <RingProgress value={masteredSet.size} max={stages[Math.min(currentStage + 1, 3)].need} label="至下一阶段" />
              </div>
              <div className="mt-9 grid gap-px bg-line sm:grid-cols-4">
                {stages.map((s, i) => (
                  <div key={s.en} className={`p-4 ${i <= currentStage ? 'bg-[#eef3f8]' : 'bg-[#faf9f6]'} ${i === currentStage ? 'ring-1 ring-inset ring-blueprint' : ''}`}>
                    <div className={`label-mono ${i <= currentStage ? 'text-blueprint' : 'text-muted'}`}>STAGE 0{i + 1}</div>
                    <div className={`mt-2 text-sm font-semibold ${i <= currentStage ? '' : 'text-muted'}`}>{s.title}</div>
                    <div className="mt-1 text-[11px] text-muted">{s.need}+ 已掌握词</div>
                  </div>
                ))}
              </div>
              <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-muted"><Target size={14} className="mt-1 shrink-0 text-blueprint" />
                掌握一个词的标准：在测试中连续答对且没有错误记录；也可以在单词详情中手动标记。系统随后会自动延长复习间隔。</p>
            </div>
          </div>
          <div>
            <SectionHeading index="07" en="Continue reading" cn="最近阅读的专业文章" />
            <div className="border border-line bg-white">
              {(data.readingCompleted.length ? data.readingCompleted.slice(-3).reverse() : ['catalog-aluminum', 'thermal-break-profile', 'sealing-system']).map((id, i) => (
                <Link key={id} to={`/reading/${id}`} className="flex items-start gap-4 border-b border-line/70 px-5 py-5 last:border-0 hover:bg-bone">
                  <span className="editorial-num text-2xl text-silver">0{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="label-mono text-blueprint">{data.readingCompleted.includes(id) ? 'COMPLETED' : 'RECOMMENDED'}</div>
                    <div className="mt-1 truncate text-sm font-semibold">{id === 'catalog-aluminum' ? '铝合金门窗产品介绍' : id === 'thermal-break-profile' ? '断桥铝型材技术说明' : '门窗密封系统介绍'}</div>
                    <div className="mt-1 truncate font-mono text-[11px] text-muted">{id}</div>
                  </div>
                  <ArrowUpRight size={15} className="mt-1 shrink-0 text-silver" />
                </Link>
              ))}
              <Link to="/reading" className="flex items-center justify-between bg-[#f6f8fa] px-5 py-4 text-xs font-semibold text-blueprint">全部阅读材料 <ArrowRight size={14} /></Link>
            </div>
            <div className="mt-4 flex items-center gap-3 border border-line bg-white px-5 py-4 text-xs text-muted">
              <CalendarDays size={16} className="text-blueprint" /> 每天 20 个新词 + 复习待办，是长期掌握行业英语的可靠节奏。
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
