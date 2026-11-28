import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Check, Flame, Layers3,
  RotateCcw, Sparkles, Target,
} from 'lucide-react';
import { displayIpa, vocabulary, findWord } from '../data';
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
  const todayPct = Math.min(100, Math.round((todayCount / DAILY_TARGET) * 100));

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
  const stages = [
    { title: '基础入门', en: 'FOUNDATION', need: 0, desc: '认识常见门窗部件与基础表达' },
    { title: '专业阅读', en: 'TECHNICAL READING', need: 60, desc: '看懂产品目录与技术参数' },
    { title: '实战应用', en: 'PRACTICAL USE', need: 180, desc: '理解技术资料并撰写商务邮件' },
    { title: '专业交流', en: 'PROFICIENCY', need: 350, desc: '与海外客户进行流畅的专业沟通' },
  ];
  const currentStage = stages.reduce((acc, s, i) => masteredSet.size >= s.need ? i : acc, 0);

  return (
    <div>
      {/* Editorial hero */}
      <section className="relative overflow-hidden border-b border-line bg-ink text-[#f8f3e9]">
        <div className="blueprint-grid absolute inset-0 opacity-[0.18]" />
        <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-11 sm:px-6 md:px-10 md:py-16 lg:grid-cols-[1.03fr_.97fr]">
          <div className="fade-up min-w-0">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-ochre" />
              <div className="label-mono text-[#d5a477]">WINDOWS &amp; DOORS / PROFESSIONAL ENGLISH</div>
            </div>
            <h1 className="font-editorial text-[42px] leading-[1.02] tracking-[-0.03em] sm:text-[54px] md:text-[68px]">
              Every opening<br /><span className="text-[#8fd0b8]">has a language.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[14px] leading-7 text-[#c7cbc5] sm:text-[15px] sm:leading-8">
              从型材截面到中空玻璃，从气密性指标到客户询盘。把门窗行业的专业英语，变成你每天都能使用的工作语言。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/learning" className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#f8f3e9] bg-[#f8f3e9] px-5 text-[13px] font-semibold text-ink transition hover:bg-[#d5a477] hover:border-[#d5a477]">
                打开单词卡片 <ArrowRight size={16} />
              </Link>
              <Link to="/dictionary" className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/25 px-5 text-[13px] font-semibold text-[#f8f3e9] transition hover:border-white/60 hover:bg-white/5">
                浏览专业词典
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-[10px] uppercase tracking-[0.16em] text-[#9fa6a0]">
              <span>{vocabulary.length} curated terms</span><span>11 disciplines</span><span>15 knowledge modules</span>
            </div>
          </div>

          <div className="fade-up delay-2 min-w-0">
            <div className="border border-white/15 bg-[#f8f3e9] p-1.5 shadow-[10px_10px_0_rgba(0,0,0,.18)]">
              <HeroBlueprint />
            </div>
            <div className="border-x border-b border-white/15 bg-[#202622] p-4 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="label-mono text-[#d5a477]">Today&apos;s word / 今日词条</div>
                  {featured ? (
                    <>
                      <div className="mt-2 flex flex-wrap items-baseline gap-2">
                        <span className="break-words font-editorial text-2xl text-[#f8f3e9]">{featured.en}</span>
                        <span className="font-ipa text-[11px] text-[#aeb8b1]">{displayIpa(featured)}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#b9c0ba]">{featured.cn}</p>
                    </>
                  ) : <p className="mt-2 text-xs text-[#b9c0ba]">词库准备中。</p>}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {featured && <SpeakButton text={featured.en} compact />}
                  {featured && <Link to={`/learning?mode=flashcards&word=${encodeURIComponent(featured.en)}`} className="inline-flex min-h-11 items-center gap-1.5 border border-[#d5a477] px-3 text-[10px] font-semibold uppercase tracking-wider text-[#f0c9a4] transition hover:bg-[#d5a477] hover:text-ink">Study <ArrowUpRight size={13} /></Link>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 py-10 sm:px-6 md:px-10 md:py-14">
        {/* Daily learning cockpit */}
        <section className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <div className="study-card overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-4 md:px-7">
              <div>
                <div className="label-mono text-ochre">01 / TODAY&apos;S LEARNING</div>
                <h2 className="mt-1 font-editorial text-2xl md:text-[28px]">今天的学习台</h2>
              </div>
              <Link to="/learning" className="link-underline inline-flex items-center gap-1 text-xs font-semibold text-blueprint">进入学习 <ArrowUpRight size={14} /></Link>
            </div>
            <div className="grid gap-6 px-5 py-6 sm:grid-cols-[1fr_auto] sm:items-center md:px-7 md:py-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
                  <span className="editorial-num text-[66px] leading-[.85] text-blueprint md:text-[84px]">{todayCount}</span>
                  <span className="pb-1 font-editorial text-xl text-muted md:text-2xl">/ {DAILY_TARGET} WORDS</span>
                </div>
                <div className="mt-3 text-[10px] uppercase tracking-[0.18em] text-muted">{todayPct}% completed · 每日目标</div>
                <div className="mt-6 flex gap-1" aria-label={`今日进度 ${todayCount} / ${DAILY_TARGET}`}>
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className={`h-2.5 flex-1 transition-all duration-500 ${i < todayCount ? 'bg-blueprint' : i === todayCount ? 'bg-[#9ab7cc]' : 'bg-[#e8e2d7]'}`} />
                  ))}
                </div>
                <p className="mt-4 text-xs leading-6 text-muted">
                  {todayCount >= DAILY_TARGET ? '今日目标已完成。可以继续复习，或去读一篇技术材料。' : `再学习 ${DAILY_TARGET - todayCount} 个词，完成今天的目标。`}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link to="/learning" className="btn-solid">继续学习 <ArrowRight size={15} /></Link>
                  <Link to="/learning?mode=review" className="btn-outline"><RotateCcw size={15} /> 复习 {dueWords.length} 词</Link>
                </div>
              </div>
              <div className="flex items-center justify-center gap-5 border-t border-line pt-5 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
                <RingProgress value={todayCount} max={DAILY_TARGET} size={112} label="今日" />
                <div className="space-y-4 text-xs">
                  <div><div className="label-mono text-muted">Streak</div><div className="mt-1 flex items-center gap-1.5 font-semibold"><Flame size={15} className="text-ochre" /> {data.streak} 天</div></div>
                  <div><div className="label-mono text-muted">Due</div><div className="mt-1 font-semibold text-blueprint">{dueWords.length} 词</div></div>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-line bg-[#E7F4EC] p-5 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="label-mono text-blueprint">Review queue / 今日待复习</div>
                <div className="mt-2 editorial-num text-5xl">{dueWords.length}</div>
              </div>
              <div className="flex h-10 w-10 items-center justify-center border border-blueprint/25 text-blueprint"><Target size={18} /></div>
            </div>
            <p className="mt-3 text-xs leading-6 text-slateink">按间隔重复安排，这些词今天复习效果最好。错误次数多的词会优先出现。</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {dueWords.slice(0, 5).map((w) => <Link key={w.en} to={`/learning?mode=flashcards&word=${encodeURIComponent(w.en)}`}
                className="border border-blueprint/25 bg-white px-2 py-1 font-example text-[11px] text-blueprint hover:bg-blueprint hover:text-white">{w.en}</Link>)}
              {dueWords.length === 0 && <span className="text-xs text-muted">暂无待复习词汇，先去学几个新词。</span>}
            </div>
            <Link to="/learning?mode=review" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-blueprint">开始复习 <ArrowRight size={14} /></Link>
          </div>
        </section>

        {/* Three core entries */}
        <section className="mt-10">
          <SectionHeading index="02" en="Choose a session" cn="选择一种学习方式" />
          <div className="grid gap-px border border-line bg-line md:grid-cols-12">
            <Link to="/learning" className="group bg-paper p-5 transition hover:bg-blueprint hover:text-white md:col-span-5 md:p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="label-mono text-ochre group-hover:text-[#e2b58c]">01 / FLASHCARDS</span>
                <Layers3 size={20} className="text-blueprint group-hover:text-white" />
              </div>
              <h3 className="mt-6 font-editorial text-3xl md:text-4xl">单词卡片</h3>
              <p className="mt-3 max-w-sm text-xs leading-6 text-muted group-hover:text-[#a6d4bf]">A—Z 顺序、随机抽取、指定单词跳转。翻面看释义，听美式发音，标记掌握与待复习。</p>
              <div className="mt-8 flex items-center justify-between border-t border-line pt-4 text-[11px] font-semibold group-hover:border-white/20">
                <span>{vocabulary.length} terms · 美式 IPA</span><ArrowUpRight size={16} />
              </div>
            </Link>
            <Link to="/learning?mode=dictation" className="group bg-paper p-5 transition hover:bg-[#fbf6ee] md:col-span-4 md:p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="label-mono text-ochre">02 / DICTATION</span>
                <BookOpen size={20} className="text-blueprint" />
              </div>
              <h3 className="mt-6 font-editorial text-3xl">单词默写</h3>
              <p className="mt-3 text-xs leading-6 text-muted">看中文写英文，自动判定拼写并统计正确率。英汉、汉英、听力与混合测试收在「更多练习」中。</p>
              <div className="mt-8 flex items-center justify-between border-t border-line pt-4 text-[11px] font-semibold"><span>真实判题 · 错词复习</span><ArrowUpRight size={16} /></div>
            </Link>
            <Link to="/learning?mode=review" className="group bg-ink p-5 text-[#f8f3e9] transition hover:bg-[#24332c] md:col-span-3 md:p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="label-mono text-[#d5a477]">03 / REVIEW</span>
                <RotateCcw size={20} className="text-[#d5a477]" />
              </div>
              <h3 className="mt-6 font-editorial text-3xl">今日复习</h3>
              <p className="mt-3 text-xs leading-6 text-[#b9c0ba]">按 1 → 3 → 7 → 14 天的节奏，把短期记忆变成长期掌握。</p>
              <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-4 text-[11px] font-semibold"><span>{dueWords.length} 词待复习</span><ArrowUpRight size={16} /></div>
            </Link>
          </div>
        </section>

        {/* Stats */}
        <section className="mt-10">
          <div className="grid grid-cols-2 gap-y-8 border-y border-line py-7 md:grid-cols-4 md:py-9">
            <StatCell value={learned.length} label="累计学习词汇" note="Words studied" />
            <StatCell value={masteredSet.size} label="已掌握词汇" note="Mastered" accent />
            <StatCell value={dueWords.length} label="待复习词汇" note="Due today" />
            <StatCell value={data.streak} label="连续学习天数" note="Day streak" />
          </div>
        </section>

        {/* Recommended + recent */}
        <section className="mt-10 grid gap-8 lg:grid-cols-[1.04fr_.96fr]">
          <div className="min-w-0">
            <SectionHeading index="03" en="Recommended today" cn="今日推荐词汇" />
            {featured && (
              <div className="study-card p-5 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="label-mono text-ochre">Featured term / 精读词条</div>
                    <h3 className="mt-3 break-words font-editorial text-3xl md:text-[38px]">{featured.en}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="font-ipa text-xs text-muted">{displayIpa(featured)}</span>
                      <SpeakButton text={featured.en} compact />
                    </div>
                  </div>
                  <Sparkles size={20} className="shrink-0 text-ochre" />
                </div>
                <p className="mt-5 text-sm font-semibold text-slateink">{featured.cn}</p>
                <p className="mt-3 border-l-2 border-blueprint pl-4 text-xs leading-6 text-muted">{featured.context}</p>
                <div className="mt-5 border-t border-line pt-4">
                  <div className="label-mono text-muted">Example / 例句</div>
                  <p className="example-en mt-2">{featured.example}</p>
                  <p className="example-cn mt-1">{featured.exampleCn}</p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link to={`/dictionary/${encodeURIComponent(featured.en)}`} className="btn-outline">查看详解 <ArrowUpRight size={14} /></Link>
                  <Link to={`/learning?mode=flashcards&word=${encodeURIComponent(featured.en)}`} className="text-xs font-semibold text-blueprint underline">在卡片中学习</Link>
                </div>
              </div>
            )}
            <div className="mt-3 grid gap-px bg-line sm:grid-cols-2">
              {recommended.slice(1).map((w) => (
                <Link key={w.en} to={`/learning?mode=flashcards&word=${encodeURIComponent(w.en)}`} className="group flex min-h-[60px] items-center justify-between gap-2 bg-paper px-4 py-3 hover:bg-[#f7f2e9]">
                  <div className="min-w-0"><div className="truncate font-example text-xs font-semibold">{w.en}</div><div className="truncate text-[11px] text-muted">{w.cn}</div></div>
                  <ArrowUpRight size={14} className="shrink-0 text-silver group-hover:text-blueprint" />
                </Link>
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <SectionHeading index="04" en="Recent activity" cn="最近学习 / 收藏" />
            <div className="border border-line bg-paper">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3 label-mono text-blueprint"><BookOpen size={14} /> Recently studied</div>
              {recent.length ? recent.map((w) => (
                <Link key={w.en} to={`/dictionary/${encodeURIComponent(w.en)}`} className="flex items-center justify-between gap-3 border-b border-line/70 px-4 py-3 last:border-0 hover:bg-bone">
                  <span className="min-w-0 break-words font-example text-xs font-semibold">{w.en}</span><span className="truncate text-xs text-muted">{w.cn}</span>
                </Link>
              )) : <p className="px-4 py-6 text-xs text-muted">还没有学习记录。从上方推荐词开始。</p>}
              <div className="flex items-center gap-2 border-y border-line bg-[#f8f4ec] px-4 py-3 label-mono text-blueprint"><Layers3 size={14} /> Favorites</div>
              {favorites.length ? favorites.map((w) => (
                <Link key={w.en} to={`/dictionary/${encodeURIComponent(w.en)}`} className="flex items-center justify-between gap-3 border-b border-line/70 px-4 py-3 last:border-0 hover:bg-bone">
                  <span className="min-w-0 break-words font-example text-xs font-semibold">{w.en}</span><span className="truncate text-xs text-muted">{w.cn}</span>
                </Link>
              )) : <p className="px-4 py-6 text-xs text-muted">收藏的词汇会显示在这里。</p>}
            </div>
          </div>
        </section>

        {/* Specialties */}
        <section className="mt-10">
          <SectionHeading index="05" en="Specialized tracks" cn="专项学习入口" />
          <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {SPECIALTIES.map((s) => (
              <Link key={s.key} to={`/learning?category=${s.key}`} className="group flex min-h-[92px] flex-col justify-between bg-paper p-4 transition hover:bg-blueprint hover:text-white">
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
        <section className="mt-10">
          <SectionHeading index="06" en="Mastery by discipline" cn="各专业分类掌握率" />
          <div className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => {
              const words = vocabulary.filter((w) => w.category === cat.key);
              const mastered = words.filter((w) => masteredSet.has(w.en)).length;
              return (
                <div key={cat.key} className="bg-paper p-5">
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
        <section className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="min-w-0">
            <SectionHeading index="07" en="Your growth path" cn="长期学习成长路径" />
            <div className="border border-line bg-paper p-5 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-5">
                <div className="min-w-0">
                  <div className="label-mono text-muted">Current stage / 当前阶段</div>
                  <h3 className="mt-2 font-editorial text-3xl">{stages[currentStage].title}</h3>
                  <p className="mt-2 text-xs text-muted">{stages[currentStage].desc}</p>
                </div>
                <RingProgress value={masteredSet.size} max={stages[Math.min(currentStage + 1, 3)].need} label="至下一阶段" />
              </div>
              <div className="mt-8 grid gap-px bg-line sm:grid-cols-4">
                {stages.map((s, i) => (
                  <div key={s.en} className={`p-4 ${i <= currentStage ? 'bg-[#E7F4EC]' : 'bg-[#faf7f0]'} ${i === currentStage ? 'ring-1 ring-inset ring-blueprint' : ''}`}>
                    <div className={`label-mono ${i <= currentStage ? 'text-blueprint' : 'text-muted'}`}>STAGE 0{i + 1}</div>
                    <div className={`mt-2 text-sm font-semibold ${i <= currentStage ? '' : 'text-muted'}`}>{s.title}</div>
                    <div className="mt-1 text-[11px] text-muted">{s.need}+ 已掌握词</div>
                  </div>
                ))}
              </div>
              <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-muted"><Target size={14} className="mt-1 shrink-0 text-blueprint" />
                掌握一个词的标准：连续答对且没有错误记录；也可以在单词详情或卡片中手动标记。系统会随掌握程度延长复习间隔。
              </p>
            </div>
          </div>
          <div className="min-w-0">
            <SectionHeading index="08" en="Continue reading" cn="最近阅读的专业文章" />
            <div className="border border-line bg-paper">
              {(data.readingCompleted.length ? data.readingCompleted.slice(-3).reverse() : ['catalog-aluminum', 'thermal-break-profile', 'sealing-system']).map((id, i) => (
                <Link key={id} to={`/reading/${id}`} className="flex items-start gap-4 border-b border-line/70 px-4 py-4 last:border-0 hover:bg-bone md:px-5 md:py-5">
                  <span className="editorial-num text-2xl text-silver">0{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="label-mono text-blueprint">{data.readingCompleted.includes(id) ? 'COMPLETED' : 'RECOMMENDED'}</div>
                    <div className="mt-1 break-words text-sm font-semibold">{id === 'catalog-aluminum' ? '铝合金门窗产品介绍' : id === 'thermal-break-profile' ? '断桥铝型材技术说明' : '门窗密封系统介绍'}</div>
                    <div className="mt-1 truncate font-example text-[11px] text-muted">{id}</div>
                  </div>
                  <ArrowUpRight size={15} className="mt-1 shrink-0 text-silver" />
                </Link>
              ))}
              <Link to="/reading" className="flex items-center justify-between bg-[#f8f4ec] px-4 py-4 text-xs font-semibold text-blueprint md:px-5">全部阅读材料 <ArrowRight size={14} /></Link>
            </div>
            <div className="mt-4 flex items-center gap-3 border border-line bg-paper px-4 py-4 text-xs leading-6 text-muted">
              <CalendarDays size={16} className="shrink-0 text-blueprint" /> 每天 20 个新词 + 复习待办，是长期掌握行业英语的可靠节奏。
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
