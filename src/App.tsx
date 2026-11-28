import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { UserStoreProvider } from './store/UserStore';
import { Dashboard } from './pages/Dashboard';
import { Dictionary } from './pages/Dictionary';
import { WordDetail } from './pages/WordDetail';
import { Learning } from './pages/Learning';
import { Knowledge } from './pages/Knowledge';
import { ArticlePage } from './pages/Knowledge';
import { Reading } from './pages/Reading';
import { ReadingPage } from './pages/Reading';
import { Business } from './pages/Business';
import { BusinessPage } from './pages/Business';
import { Progress } from './pages/Progress';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <div className="label-mono text-blueprint">404 / PAGE NOT FOUND</div>
      <h1 className="mt-4 font-editorial text-4xl">这一页不在图纸上</h1>
      <p className="mt-3 text-sm text-muted">链接可能有误。回到首页继续学习。</p>
      <Link to="/" className="btn-solid mt-6">返回首页</Link>
    </div>
  );
}

/** 每个页面切换时回到顶部，避免从长文章跳转后落在页面中段。 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <UserStoreProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dictionary" element={<Dictionary />} />
            <Route path="/dictionary/:word" element={<WordDetail />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/knowledge/:id" element={<ArticlePage />} />
            <Route path="/reading" element={<Reading />} />
            <Route path="/reading/:id" element={<ReadingPage />} />
            <Route path="/business" element={<Business />} />
            <Route path="/business/:id" element={<BusinessPage />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </UserStoreProvider>
  );
}
