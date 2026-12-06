import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bookmark, CheckCircle2, Search } from 'lucide-react';

interface SubPageHeaderProps {
  title: string;
  subtitle?: string;
  fallbackTo: string;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
  completed?: boolean;
  onToggleComplete?: () => void;
  showSearch?: boolean;
}

export const SubPageHeader: React.FC<SubPageHeaderProps> = ({
  title,
  subtitle,
  fallbackTo,
  bookmarked,
  onToggleBookmark,
  completed,
  onToggleComplete,
  showSearch = false,
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx;
    if (typeof idx === 'number' && idx > 0) {
      navigate(-1);
    } else {
      navigate(fallbackTo, { replace: true });
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-[#0A0B0D]/90 backdrop-blur-xl pt-safe">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-2 px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={handleBack}
            aria-label="返回上一页"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#131519] text-[#F4F5F7] transition active:scale-95 hover:border-white/25"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            {subtitle && (
              <p className="truncate text-[11px] font-medium tracking-wide text-[#A1A7B3]">
                {subtitle}
              </p>
            )}
            <h1 className="truncate text-sm font-semibold text-[#F4F5F7] sm:text-base">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {showSearch && (
            <button
              type="button"
              onClick={() => navigate('/search')}
              aria-label="全站搜索"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#131519] text-[#A1A7B3] transition hover:text-white"
            >
              <Search className="h-4 w-4" />
            </button>
          )}
          {onToggleBookmark && (
            <button
              type="button"
              onClick={onToggleBookmark}
              aria-label={bookmarked ? '取消收藏' : '收藏本页'}
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition active:scale-95 ${
                bookmarked
                  ? 'border-[#FF5A1F]/60 bg-[#FF5A1F]/15 text-[#FF5A1F]'
                  : 'border-white/10 bg-[#131519] text-[#A1A7B3] hover:text-white'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
          )}
          {onToggleComplete && (
            <button
              type="button"
              onClick={onToggleComplete}
              className={`flex h-11 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition active:scale-95 ${
                completed
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/12 bg-[#131519] text-[#F4F5F7] hover:border-white/25'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{completed ? '已掌握' : '标记已学'}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
