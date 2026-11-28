import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, GraduationCap, Lightbulb, Newspaper,
  BriefcaseBusiness, ChartNoAxesCombined, Flame, Search, X, Menu,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { todayKey, useUserStore } from '../store/UserStore';

interface NavItem { path: string; en: string; cn: string; icon: LucideIcon }

const NAV: NavItem[] = [
  { path: '/', en: 'Dashboard', cn: '首页', icon: LayoutDashboard },
  { path: '/dictionary', en: 'Dictionary', cn: '专业词典', icon: BookOpen },
  { path: '/learning', en: 'Learning', cn: '学习中心', icon: GraduationCap },
  { path: '/knowledge', en: 'Knowledge', cn: '专业知识', icon: Lightbulb },
  { path: '/reading', en: 'Reading', cn: '英语阅读', icon: Newspaper },
  { path: '/business', en: 'Business', cn: '商务实战', icon: BriefcaseBusiness },
  { path: '/progress', en: 'Progress', cn: '学习档案', icon: ChartNoAxesCombined },
];

const MOBILE_PRIMARY = [NAV[0], NAV[1], NAV[2], NAV[6]];

function Brand() {
  return (
    <NavLink to="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label="返回首页">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" fill="#171B19" />
        <rect x="7" y="5" width="26" height="30" fill="none" stroke="#FFFCF7" strokeWidth="1.3" />
        <line x1="20" y1="5" x2="20" y2="35" stroke="#FFFCF7" strokeWidth="1.3" />
        <line x1="7" y1="20" x2="33" y2="20" stroke="#6E9BBE" strokeWidth="1.3" />
        <rect x="10" y="8" width="7" height="9" fill="#B37B4B" />
      </svg>
      <div className="min-w-0 leading-tight">
        <div className="truncate font-editorial text-[13px] font-semibold tracking-tight group-hover:text-blueprint sm:text-[15px]">WINDOWS &amp; DOORS</div>
        <div className="label-mono text-[7px] text-muted sm:text-[8px]">ENGLISH ACADEMY</div>
      </div>
    </NavLink>
  );
}

function Header() {
  const { data } = useUserStore();
  const today = todayKey();
  const todayCount = data.dailyStats[today] ?? 0;
  return (
    <header className="sticky top-0 z-40 hidden border-b border-line bg-paper/95 backdrop-blur lg:block">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-6 xl:px-10">
        <Brand />
        <nav className="flex items-center gap-5 xl:gap-7" aria-label="主导航">
          {NAV.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {item.en}
            </NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-4">
          <NavLink to="/dictionary" className="flex h-10 w-10 items-center justify-center border border-line bg-white text-muted transition hover:border-blueprint hover:text-blueprint" title="搜索词汇" aria-label="搜索词汇">
            <Search size={17} />
          </NavLink>
          <div className="flex items-center gap-4 border-l border-line pl-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold tabular">
              <Flame size={15} className="text-ochre" /> {data.streak}
              <span className="hidden font-normal text-muted xl:inline">天连续</span>
            </div>
            <div className="hidden text-xs tabular xl:block"><span className="font-bold text-blueprint">{todayCount}</span> <span className="text-muted">/ 20 今日</span></div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileHeader() {
  const { data } = useUserStore();
  return (
    <header className="sticky top-0 z-40 flex h-[58px] items-center justify-between border-b border-line bg-paper/95 px-3.5 backdrop-blur lg:hidden">
      <Brand />
      <div className="flex shrink-0 items-center gap-2 text-xs tabular">
        <span className="flex items-center gap-1"><Flame size={14} className="text-ochre" />{data.streak}</span>
        <NavLink to="/dictionary" className="flex h-10 w-10 items-center justify-center border border-line bg-white text-muted" aria-label="搜索词汇"><Search size={17} /></NavLink>
      </div>
    </header>
  );
}

function MobileNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const [moreOpen, setMoreOpen] = useState(false);
  useEffect(() => { setMoreOpen(false); }, [location.pathname]);
  const extra = [NAV[3], NAV[4], NAV[5]];
  const isExtraActive = extra.some((i) => location.pathname.startsWith(i.path));

  return (
    <>
      {moreOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-label="更多导航">
          <div className="absolute inset-0 bg-ink/45" onClick={() => setMoreOpen(false)} />
          <div className="absolute bottom-[calc(76px+env(safe-area-inset-bottom))] left-3 right-3 border border-line bg-paper p-2 shadow-2xl">
            <div className="flex items-center justify-between px-3 py-2">
              <span className="label-mono text-blueprint">More sections</span>
              <button type="button" onClick={() => setMoreOpen(false)} className="flex h-10 w-10 items-center justify-center text-muted" aria-label="关闭"><X size={18} /></button>
            </div>
            {extra.map((item) => (
              <button key={item.path} type="button" onClick={() => navigate(item.path)}
                className="flex min-h-12 w-full items-center gap-3 border-t border-line px-3 py-3 text-left text-sm active:bg-bone">
                <item.icon size={18} className="text-blueprint" />
                <span className="font-medium">{item.cn}</span>
                <span className="ml-auto text-[11px] uppercase tracking-wider text-muted">{item.en}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-line bg-paper/97 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
        aria-label="移动端导航">
        <div className="grid grid-cols-5">
          {MOBILE_PRIMARY.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'}
              className={({ isActive }) => `relative flex min-h-[62px] flex-col items-center justify-center gap-1 ${isActive ? 'text-blueprint' : 'text-muted'}`}>
              {({ isActive }) => <>
                <item.icon size={20} strokeWidth={isActive ? 2.2 : 1.7} />
                <span className="text-[10px] font-semibold">{item.cn}</span>
                {isActive && <span className="absolute bottom-0 h-[2px] w-8 bg-blueprint" />}
              </>}
            </NavLink>
          ))}
          <button type="button" onClick={() => setMoreOpen((v) => !v)}
            className={`relative flex min-h-[62px] flex-col items-center justify-center gap-1 ${isExtraActive || moreOpen ? 'text-blueprint' : 'text-muted'}`}>
            <Menu size={20} strokeWidth={1.7} />
            <span className="text-[10px] font-semibold">更多</span>
            {(isExtraActive || moreOpen) && <span className="absolute bottom-0 h-[2px] w-8 bg-blueprint" />}
          </button>
        </div>
      </nav>
    </>
  );
}

function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-ink text-[#e8e9e6]">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <div className="font-editorial text-xl">Windows &amp; Doors English Academy</div>
          <p className="mt-3 max-w-md text-xs leading-6 text-[#b4bab7]">
            门窗行业专业英语学习平台。词典、学习、技术知识与商务实战，数据全部保存在你自己的浏览器中。
          </p>
        </div>
        <div>
          <div className="label-mono mb-3 text-[#8fd0b8]">Sections</div>
          <div className="grid grid-cols-2 gap-2 text-xs text-[#b4bab7]">
            {NAV.map((n) => <NavLink key={n.path} to={n.path} className="hover:text-white">{n.cn}</NavLink>)}
          </div>
        </div>
        <div>
          <div className="label-mono mb-3 text-[#8fd0b8]">Privacy</div>
          <p className="text-xs leading-6 text-[#b4bab7]">无需注册 · 无第三方追踪 · 学习记录仅存于本机 LocalStorage。请在「学习档案」中定期导出备份。</p>
          <div className="mt-4 label-mono text-[9px] text-[#7d8582]">© {new Date().getFullYear()} WD ENGLISH ACADEMY</div>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  return (
    <div className="min-h-screen bg-bone">
      <Header />
      <MobileHeader />
      <main className="safe-bottom"><Outlet /></main>
      <div className="hidden lg:block"><Footer /></div>
      <MobileNav />
    </div>
  );
}
