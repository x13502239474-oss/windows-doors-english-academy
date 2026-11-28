import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowUpRight, Check, Database, Download, Flame, PenLine, RotateCcw,
  Star, Trash2, Upload, Volume2, X,
} from 'lucide-react';
import { vocabulary, findWord } from '../data';
import { CATEGORIES } from '../data/categories';
import { businessScenarios } from '../data/businessScenarios';
import { readingMaterials } from '../data/readings';
import { PageIntro, ProgressLine, SectionHeading, StatCell } from '../components/ui';
import { useSpeech } from '../hooks/useSpeech';
import { addDays, todayKey, useUserStore } from '../store/UserStore';
import type { Vocabulary } from '../types';

type Tab = 'overview' | 'wrong' | 'favorites' | 'data' | 'voice';
const TABS: { key: Tab; label: string }[] = [
  { key: 'overview', label: '学习概览' }, { key: 'wrong', label: '错题本' },
  { key: 'favorites', label: '收藏夹' }, { key: 'data', label: '数据备份' }, { key: 'voice', label: '美式语音' },
];

function DailyChart({ stats }: { stats: Record<string, number> }) {
  const days = useMemo(() => Array.from({ length: 30 }, (_, i) => {
    const key = addDays(todayKey(), i - 29);
    return { key, value: stats[key] ?? 0 };
  }), [stats]);
  const max = Math.max(10, ...days.map((d) => d.value));
  const W = 660, H = 170, barW = W / 30;
  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H + 24}`} className="min-w-[560px] w-full" role="img" aria-label="最近30天学习曲线">
        {[0.25, 0.5, 0.75, 1].map((p) => <line key={p} x1="0" y1={H - H * p} x2={W} y2={H - H * p} stroke="#e3e1db" strokeWidth="1" />)}
        {days.map((d, i) => {
          const h = (d.value / max) * (H - 12);
          return <g key={d.key}>
            <rect x={i * barW + 2} y={H - h} width={barW - 4} height={Math.max(h, d.value ? 3 : 1)} fill={d.value ? (i === 29 ? '#A97B43' : '#1F7C66') : '#e8e6e0'} />
            {i % 5 === 4 && <text x={i * barW + barW / 2} y={H + 15} fontSize="9" fontFamily="monospace" fill="#797F7B" textAnchor="middle">{d.key.slice(5)}</text>}
            <title>{d.key}: {d.value} words</title>
          </g>;
        })}
      </svg>
    </div>
  );
}

export function Progress() {
  const { data, getRecord, setMastered, toggleFavorite, toggleSentence, markReview, exportJSON, importJSON, reset, setVoiceURI } = useUserStore();
  const [params, setParams] = useSearchParams();
  const paramTab = params.get('tab') as Tab | null;
  const tab: Tab = TABS.some((t) => t.key === paramTab) ? paramTab! : 'overview';
  const setTab = (t: Tab) => { const n = new URLSearchParams(params); if (t === 'overview') n.delete('tab'); else n.set('tab', t); setParams(n); };
  const { voices, supported, speak, error: speechError, hasUsVoice } = useSpeech(data.voiceURI);
  const [message, setMessage] = useState('');
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [resetArmed, setResetArmed] = useState(false);

  const learned = useMemo(() => Object.entries(data.words)
    .filter(([, r]) => r.seen)
    .map(([en, rec]) => ({ word: findWord(en), rec }))
    .filter((x): x is { word: Vocabulary; rec: typeof x.rec } => !!x.word), [data.words]);
  const mastered = learned.filter((x) => x.rec.mastered).length;
  const due = learned.filter((x) => x.rec.due && x.rec.due <= todayKey());
  const wrong = learned.filter((x) => x.rec.wrongCount > 0).sort((a, b) => b.rec.wrongCount - a.rec.wrongCount);
  const favorites = learned.filter((x) => x.rec.favorite);
  const totalWrong = Object.values(data.words).reduce((n, r) => n + r.wrongCount, 0);
  const accuracy = data.quizTotal ? Math.round((data.quizCorrect / data.quizTotal) * 100) : 0;
  const dictationAccuracy = data.dictationTotal ? Math.round((data.dictationCorrect / data.dictationTotal) * 100) : 0;
  const today = todayKey();

  const download = () => {
    const blob = new Blob([exportJSON()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `wd-academy-backup-${today}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setMessage('备份文件已生成并下载。');
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) return;
    if (importMode === 'replace') {
      if (!window.confirm('覆盖导入会丢弃当前学习记录，确定继续吗？')) { setMessage('已取消导入。'); return; }
      if (!window.confirm('请再次确认：现有学习进度将被备份文件替换，此操作不可撤销。')) { setMessage('已取消导入。'); return; }
    }
    try {
      const text = await file.text();
      const result = importJSON(text, importMode);
      setMessage(result.message);
    } catch { setMessage('文件读取失败，请重试。'); }
  };

  const sentenceFavorites = data.favoriteSentences.map((fid) => {
    const [, scenarioId, index] = fid.split(':');
    const s = businessScenarios.find((x) => x.id === scenarioId);
    const e = s?.keyExpressions[Number(index)];
    return e ? { fid, scenario: s!.title, ...e } : null;
  }).filter((x): x is NonNullable<typeof x> => !!x);

  return (
    <div>
      <PageIntro kicker="07 / LEARNING ARCHIVE" title="Progress & Data" cn="学习档案与数据"
        description="你的全部学习数据都保存在这台设备的浏览器中，可随时导出备份或迁移到其他设备。"
        right={<div className="hidden text-right sm:block"><div className="label-mono text-muted">TODAY</div><div className="editorial-num mt-1 text-4xl text-blueprint">{data.dailyStats[today] ?? 0}</div><div className="mt-1 text-[10px] text-muted">今日学习量</div></div>} />

      <div className="mx-auto max-w-[1320px] px-5 pt-7 md:px-10">
        <div className="grid grid-cols-2 gap-y-7 border-y border-line py-7 md:grid-cols-4">
          <StatCell value={learned.length} label="累计学习词汇" note="Words studied" />
          <StatCell value={mastered} label="已掌握词汇" note="Mastered" accent />
          <StatCell value={due.length} label="待复习词汇" note="Due today" />
          <StatCell value={data.streak} label="连续学习天数" note="Day streak" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 text-xs md:grid-cols-5">
          <div className="flex items-center gap-2"><Star size={15} className="text-ochre" /> 收藏词汇 {favorites.length}</div>
          <div className="flex items-center gap-2"><AlertTriangle size={15} className="text-[#a35644]" /> 累计答错 {totalWrong}</div>
          <div className="flex items-center gap-2"><Check size={15} className="text-blueprint" /> 测试正确率 {accuracy}%</div>
          <div className="flex items-center gap-2"><PenLine size={15} className="text-blueprint" /> 默写正确率 {data.dictationTotal ? `${dictationAccuracy}%` : '—'}</div>
          <div className="flex items-center gap-2"><Flame size={15} className="text-ochre" /> 今日学习 {data.dailyStats[today] ?? 0}</div>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-5 py-7 md:px-10 md:py-10">
        <div className="relative">
          <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-line pb-3 pr-8">
            {TABS.map((t) => <button key={t.key} type="button" className={`chip shrink-0 ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>{t.label}</button>)}
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-bone to-transparent sm:hidden" aria-hidden="true" />
        </div>

        {tab === 'overview' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0">
              <SectionHeading index="01" en="Study activity" cn="最近 30 天学习曲线" />
              <div className="min-w-0 overflow-hidden border border-line bg-white p-5"><DailyChart stats={data.dailyStats} /><p className="mt-3 text-[11px] text-muted">柱高表示当天学习的词汇与测试题目数量。</p></div>
              <div className="mt-8"><SectionHeading index="02" en="Mastery by category" cn="分类掌握率" /></div>
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {CATEGORIES.map((c) => {
                  const words = vocabulary.filter((w) => w.category === c.key);
                  const m = words.filter((w) => getRecord(w.en).mastered).length;
                  return <div key={c.key} className="bg-white p-4">
                    <div className="flex justify-between text-xs"><span className="font-semibold">{c.cn}</span><span className="tabular text-muted">{m}/{words.length}</span></div>
                    <div className="mt-3"><ProgressLine value={m} max={words.length} /></div>
                  </div>;
                })}
              </div>
            </div>
            <div className="min-w-0">
              <SectionHeading index="03" en="Completion" cn="阅读与实战记录" />
              <div className="border border-line bg-white">
                <div className="flex items-center justify-between border-b border-line px-5 py-4"><span className="text-sm font-semibold">专业阅读</span><span className="editorial-num text-xl text-blueprint">{data.readingCompleted.length}/{readingMaterials.length}</span></div>
                <ProgressLine value={data.readingCompleted.length} max={readingMaterials.length} />
                <div className="px-5 py-4 text-[11px] text-muted">已读：{data.readingCompleted.length ? data.readingCompleted.length + ' 篇材料' : '暂无'}</div>
                <div className="flex items-center justify-between border-y border-line px-5 py-4"><span className="text-sm font-semibold">商务实战</span><span className="editorial-num text-xl text-blueprint">{data.businessCompleted.length}/{businessScenarios.length}</span></div>
                <div className="px-5 pb-4"><ProgressLine value={data.businessCompleted.length} max={businessScenarios.length} /></div>
                <div className="px-5 pb-4 text-[11px] text-muted">已学：{data.businessCompleted.length ? data.businessCompleted.length + ' 个场景' : '暂无'}</div>
              </div>
              <div className="mt-6 border border-line bg-[#f6f8fa] p-5">
                <div className="label-mono text-blueprint">Spaced repetition / 间隔重复</div>
                <p className="mt-3 text-xs leading-6 text-slateink">答错的词次日重新出现；连续答对的词会按 1 → 3 → 7 → 14 → 30 → 60 → 120 天逐步延长复习间隔。答对 3 次且无错误记录后自动标记为已掌握。</p>
                <Link to="/learning?mode=review" className="btn-solid mt-5 w-full">开始今日复习 <ArrowUpRight size={15} /></Link>
              </div>
            </div>
          </div>
        )}

        {tab === 'wrong' && (
          <div className="mt-8">
            <SectionHeading index="04" en="Error log" cn="错题本" action={<Link to="/learning?mode=review" className="link-underline text-xs font-semibold">复习这些词 <ArrowUpRight size={14} /></Link>} />
            {wrong.length ? <div className="border border-line bg-white">
              <div className="hidden grid-cols-[1.5fr_1.4fr_0.6fr_0.6fr_1.3fr] gap-3 border-b border-line bg-[#faf9f6] px-5 py-3 label-mono text-muted md:grid">
                <span>Term</span><span>Meaning</span><span>Wrong</span><span>Due</span><span className="text-right">Actions</span>
              </div>
              {wrong.map(({ word, rec }) => (
                <div key={word.en} className="grid gap-3 border-b border-line/60 px-5 py-4 last:border-0 md:grid-cols-[1.5fr_1.4fr_0.6fr_0.6fr_1.3fr] md:items-center">
                  <Link to={`/dictionary/${encodeURIComponent(word.en)}`} className="font-mono text-xs font-semibold hover:text-blueprint">{word.en}</Link>
                  <span className="truncate text-xs text-muted">{word.cn}</span>
                  <span className="text-xs font-semibold text-[#a35644]">× {rec.wrongCount}</span>
                  <span className="text-xs tabular text-muted">{rec.due || '—'}</span>
                  <div className="flex gap-2 md:justify-end">
                    <button type="button" className="chip !min-h-0 !py-1.5 !text-[11px]" onClick={() => markReview(word.en)}>今天复习</button>
                    <button type="button" className="chip !min-h-0 !py-1.5 !text-[11px]" onClick={() => setMastered(word.en, !rec.mastered)}>{rec.mastered ? '取消掌握' : '标记掌握'}</button>
                  </div>
                </div>
              ))}
            </div> : <div className="border border-dashed border-line bg-white px-6 py-16 text-center text-sm text-muted">还没有错题记录。完成一次测试后，答错的词会自动出现在这里。</div>}
          </div>
        )}

        {tab === 'favorites' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <SectionHeading index="05" en="Favorite words" cn="收藏词汇" />
              <div className="border border-line bg-white">
                {favorites.length ? favorites.map(({ word, rec }) => (
                  <div key={word.en} className="flex items-center justify-between gap-3 border-b border-line/60 px-4 py-3 last:border-0">
                    <div className="min-w-0"><Link to={`/dictionary/${encodeURIComponent(word.en)}`} className="font-mono text-xs font-semibold hover:text-blueprint">{word.en}</Link><div className="truncate text-[11px] text-muted">{word.cn}</div></div>
                    <button type="button" className="p-2 text-ochre" title="取消收藏" onClick={() => toggleFavorite(word.en)}><Star size={15} fill="currentColor" /></button>
                  </div>
                )) : <p className="px-5 py-10 text-center text-xs text-muted">还没有收藏词汇。在词典或卡片中点击收藏按钮。</p>}
              </div>
            </div>
            <div>
              <SectionHeading index="06" en="Business expressions" cn="商务表达收藏夹" />
              <div className="border border-line bg-white">
                {sentenceFavorites.length ? sentenceFavorites.map((f) => (
                  <div key={f.fid} className="border-b border-line/60 px-4 py-3 last:border-0">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-example text-xs font-semibold leading-6 text-blueprint">{f.en}</p>
                      <button type="button" className="p-1 text-ochre" onClick={() => toggleSentence(f.fid)} title="取消收藏"><X size={14} /></button>
                    </div>
                    <p className="mt-1 text-[11px] text-slateink">{f.cn}</p>
                    <Link to={`/business/${f.fid.split(':')[1]}`} className="mt-1 inline-block text-[10px] text-muted underline">{f.scenario}</Link>
                  </div>
                )) : <p className="px-5 py-10 text-center text-xs leading-6 text-muted">在商务场景中点击句子旁的星标，把常用表达收藏到这里。</p>}
              </div>
            </div>
          </div>
        )}

        {tab === 'data' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <SectionHeading index="07" en="Backup & restore" cn="数据导出与导入" />
              <div className="border border-line bg-white p-6">
                <div className="flex items-start gap-3"><Database size={20} className="mt-1 text-blueprint" />
                  <p className="text-xs leading-6 text-slateink">导出的 JSON 包含全部学习记录、收藏、测试统计与设置，不包含词库内容。更新词库不会改变这些记录。</p>
                </div>
                <button type="button" onClick={download} className="btn-solid mt-6 w-full"><Download size={16} /> 导出学习数据备份</button>
                <div className="mt-7 border-t border-line pt-6">
                  <div className="label-mono text-blueprint">Import mode / 导入方式</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className={`chip ${importMode === 'merge' ? 'active' : ''}`} onClick={() => setImportMode('merge')}>合并导入（推荐）</button>
                    <button type="button" className={`chip ${importMode === 'replace' ? 'active' : ''}`} onClick={() => setImportMode('replace')}>覆盖导入（需二次确认）</button>
                  </div>
                  <label className="btn-outline mt-4 w-full cursor-pointer"><Upload size={16} /> 选择备份 JSON 文件
                    <input type="file" accept=".json,application/json" className="hidden" onChange={(e) => { void handleImport(e.target.files?.[0]); e.target.value = ''; }} />
                  </label>
                  <p className="mt-3 text-[11px] leading-6 text-muted">导入前会校验数据格式。合并导入保留现有记录并补充新数据；覆盖导入需连续两次确认。</p>
                </div>
                {message && <div className="mt-5 border-l-2 border-blueprint bg-[#EEF8F2] px-4 py-3 text-xs text-slateink">{message}</div>}
              </div>
            </div>
            <div>
              <SectionHeading index="08" en="Reset data" cn="重置学习数据" />
              <div className="border border-[#d8b9b3] bg-[#fdf6f4] p-6">
                <div className="flex items-start gap-3"><AlertTriangle size={20} className="mt-1 text-[#a35644]" />
                  <p className="text-xs leading-6 text-slateink">重置将清空本机全部学习记录、收藏与统计。此操作不可撤销，请在确认前先导出备份。</p>
                </div>
                {!resetArmed ? (
                  <button type="button" onClick={() => setResetArmed(true)} className="mt-6 inline-flex h-11 items-center gap-2 border border-[#a35644] px-4 text-xs font-semibold text-[#a35644] hover:bg-[#a35644] hover:text-white"><Trash2 size={15} /> 重置全部学习数据</button>
                ) : (
                  <div className="mt-6 border border-[#a35644] bg-white p-4">
                    <p className="text-xs font-semibold text-[#8b4031]">警告：所有学习进度将被永久删除。</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" onClick={() => { reset(); setResetArmed(false); setMessage('学习数据已重置。'); }} className="btn-solid !bg-[#8b4031] !border-[#8b4031]">确认永久删除</button>
                      <button type="button" onClick={() => setResetArmed(false)} className="btn-outline">取消</button>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-6 border border-line bg-white p-6 text-xs leading-7 text-muted">
                <div className="label-mono mb-3 text-blueprint">Data policy / 数据说明</div>
                所有数据通过浏览器 LocalStorage 保存在本机，不会上传到任何服务器。清除浏览器数据或更换设备会导致记录丢失，请定期导出备份。
              </div>
            </div>
          </div>
        )}

        {tab === 'voice' && (
          <div className="mt-8 max-w-2xl">
            <SectionHeading index="09" en="American pronunciation" cn="美式语音" />
            <div className="border border-line bg-paper p-6">
              {!supported ? <p className="text-sm text-[#a35644]">当前浏览器不支持语音合成 API，请使用最新版 Chrome、Edge 或 Safari。</p> : <>
                <div className="flex items-start gap-3 border-l-2 border-blueprint bg-blueprintlight px-4 py-3">
                  <Volume2 size={17} className="mt-0.5 shrink-0 text-blueprint" />
                  <p className="text-xs leading-6 text-slateink">全站固定使用美式英语（en-US）语音。这里只列出系统已安装的 en-US 语音，可任选一个或保持自动选择。</p>
                </div>
                <select className="field mt-5" value={data.voiceURI} onChange={(e) => setVoiceURI(e.target.value)} disabled={!hasUsVoice}>
                  <option value="">自动选择（推荐）</option>
                  {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name} · {v.lang}</option>)}
                </select>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => speak('Thermal break profile improves the thermal insulation of an aluminium window.')} className="btn-outline"><Volume2 size={16} /> 试听一句专业英语</button>
                  <span className="text-[11px] text-muted">语速约 0.92×，可重复播放</span>
                </div>
                {speechError && <p className="mt-4 border-l-2 border-[#a35644] bg-[#fdf6f4] px-3 py-2 text-[11px] leading-5 text-[#8b4031]">{speechError}</p>}
                {!hasUsVoice && <p className="mt-4 text-[11px] leading-6 text-[#8b4031]">未检测到 en-US 语音。系统不会改用其他口音的语言包；请在操作系统中安装美式英语语音后刷新页面。</p>}
                {voices.length === 0 && <p className="mt-4 text-[11px] text-muted">浏览器尚未加载语音列表。稍后刷新页面，或在系统中安装美式英语语音包。</p>}
              </>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
