import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { SubPageHeader } from '../components/layout/SubPageHeader';
import { SEARCH_INDEX } from '../data/searchIndex';

const HOT_TAGS = ['光圈', '快门', 'A7M4', 'R6', 'Z6', 'RAW', '眼部对焦', 'S-Log3', '人像', '夜景'];

export const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter(
      (doc) => doc.title.toLowerCase().includes(q) || doc.searchText.includes(q),
    ).slice(0, 30);
  }, [query]);

  return (
    <div>
      <SubPageHeader title="全站课程与知识搜索" subtitle="基础 · 品牌 · 实战 · 视频 · 词典" fallbackTo="/" />

      <div className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-[#6C727F]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入任何相机型号、按键、摄影名词或拍摄场景..."
            className="h-12 w-full rounded-2xl border border-white/15 bg-[#131519] pr-4 pl-11 text-sm text-white placeholder-[#6C727F] focus:border-[#FF5A1F] focus:outline-none"
          />
        </div>

        {!query.trim() ? (
          <div>
            <p className="mb-2.5 text-xs font-semibold text-[#A1A7B3]">常用高频搜索</p>
            <div className="flex flex-wrap gap-2">
              {HOT_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="rounded-xl border border-white/10 bg-[#131519] px-3.5 py-2 text-xs font-medium text-[#E6E8EC] hover:border-[#FF5A1F]/50"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/10 bg-[#131519]">
            {results.length > 0 ? (
              results.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-white/[0.03]"
                >
                  <div className="min-w-0">
                    <span className="rounded bg-[#FF5A1F]/15 px-2 py-0.5 text-[10px] font-bold text-[#FF5A1F]">
                      {item.kindLabel}
                    </span>
                    <div className="mt-1 truncate text-sm font-semibold text-white">
                      {item.title}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-[#A1A7B3]">{item.subtitle}</div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#6C727F]" />
                </Link>
              ))
            ) : (
              <div className="p-8 text-center text-sm text-[#A1A7B3]">
                未找到与“{query}”相关的内容，可以换个关键词如“光圈”、“A7M4”、“人像”。
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
