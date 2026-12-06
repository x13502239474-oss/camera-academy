import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Aperture,
  BookOpen,
  Bookmark,
  Camera,
  Compass,
  Home,
  Library,
  Search,
  Sliders,
} from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

interface NavItem {
  to: string;
  label: string;
  icon: React.FC<{ className?: string }>;
  matchPrefixes: string[];
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: '首页', icon: Home, matchPrefixes: ['/'] },
  { to: '/foundations', label: '基础课程', icon: BookOpen, matchPrefixes: ['/foundations'] },
  { to: '/brands', label: '相机指南', icon: Camera, matchPrefixes: ['/brands'] },
  { to: '/practice', label: '实战拍摄', icon: Compass, matchPrefixes: ['/practice', '/video'] },
  { to: '/glossary', label: '知识库', icon: Library, matchPrefixes: ['/glossary'] },
];

function isNavActive(pathname: string, item: NavItem): boolean {
  if (item.to === '/') return pathname === '/';
  return item.matchPrefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { completedIds, bookmarks } = useLearningStore();

  const isTopTab =
    pathname === '/' ||
    pathname === '/foundations' ||
    pathname === '/brands' ||
    pathname === '/practice' ||
    pathname === '/glossary';

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F4F5F7] lg:flex">
      {/* Desktop Left Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-white/8 lg:bg-[#0D0E12] lg:sticky lg:top-0 lg:h-screen">
        <div className="flex items-center gap-3 border-b border-white/8 px-5 py-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 text-[#FF5A1F]">
            <Aperture className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-wide text-white">镜头学院</div>
            <div className="text-[11px] tracking-wider text-[#A1A7B3] uppercase">Camera Academy</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="主导航">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(pathname, item);
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
                  active
                    ? 'bg-[#FF5A1F]/14 text-[#FF5A1F] border border-[#FF5A1F]/30'
                    : 'text-[#A1A7B3] hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <div className="pt-4 mt-4 border-t border-white/8 space-y-1">
            <NavLink
              to="/labs"
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                pathname.startsWith('/labs')
                  ? 'bg-[#FF5A1F]/14 text-[#FF5A1F] border border-[#FF5A1F]/30'
                  : 'text-[#A1A7B3] hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <Sliders className="h-4 w-4 shrink-0" />
              <span>互动实验室</span>
            </NavLink>
            <NavLink
              to="/search"
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                pathname.startsWith('/search')
                  ? 'bg-[#FF5A1F]/14 text-[#FF5A1F] border border-[#FF5A1F]/30'
                  : 'text-[#A1A7B3] hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <Search className="h-4 w-4 shrink-0" />
              <span>全局搜索</span>
            </NavLink>
            <NavLink
              to="/bookmarks"
              className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                pathname.startsWith('/bookmarks')
                  ? 'bg-[#FF5A1F]/14 text-[#FF5A1F] border border-[#FF5A1F]/30'
                  : 'text-[#A1A7B3] hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <span className="flex items-center gap-3">
                <Bookmark className="h-4 w-4 shrink-0" />
                <span>收藏与进度</span>
              </span>
              {bookmarks.length > 0 && (
                <span className="font-mono-num rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white">
                  {bookmarks.length}
                </span>
              )}
            </NavLink>
          </div>
        </nav>

        <div className="border-t border-white/8 p-4 text-xs text-[#A1A7B3]">
          <div className="flex items-center justify-between mb-1.5">
            <span>已学完课程</span>
            <span className="font-mono-num text-white font-semibold">{completedIds.length} 节</span>
          </div>
          <p className="text-[11px] text-[#6C727F] leading-relaxed">
            离线可用 · 学习记录本地保存
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {/* Top Mobile Bar on 5 Primary Tabs */}
        {isTopTab && (
          <header className="sticky top-0 z-30 border-b border-white/8 bg-[#0A0B0D]/88 backdrop-blur-xl pt-safe lg:hidden">
            <div className="flex h-14 items-center justify-between px-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex items-center gap-2.5 text-left"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 text-[#FF5A1F]">
                  <Aperture className="h-4.5 w-4.5" />
                </span>
                <span>
                  <span className="block text-sm font-bold leading-tight text-white">镜头学院</span>
                  <span className="block text-[10px] tracking-wider text-[#A1A7B3]">CAMERA ACADEMY</span>
                </span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => navigate('/labs')}
                  aria-label="互动实验室"
                  className="flex h-11 items-center gap-1.5 rounded-xl border border-white/10 bg-[#131519] px-3 text-xs font-medium text-[#F4F5F7] active:scale-95"
                >
                  <Sliders className="h-3.5 w-3.5 text-[#FF5A1F]" />
                  <span>实验室</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/search')}
                  aria-label="搜索课程和知识库"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#131519] text-[#A1A7B3] active:scale-95"
                >
                  <Search className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/bookmarks')}
                  aria-label="我的收藏与学习进度"
                  className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#131519] text-[#A1A7B3] active:scale-95"
                >
                  <Bookmark className="h-4.5 w-4.5" />
                  {bookmarks.length > 0 && (
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#FF5A1F]" />
                  )}
                </button>
              </div>
            </div>
          </header>
        )}

        <main className="bottom-nav-clearance">{children}</main>
      </div>

      {/* Mobile Bottom 5-Tab Bar with Safe Area Bottom */}
      <nav
        aria-label="底部主导航"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0D0E12]/95 backdrop-blur-xl pb-safe lg:hidden"
      >
        <div className="mx-auto grid max-w-xl grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(pathname, item);
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-[11px] font-medium transition ${
                  active ? 'text-[#FF5A1F]' : 'text-[#A1A7B3] hover:text-white'
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? 'stroke-[2.2]' : 'stroke-[1.7]'}`} />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
