import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { GLOSSARY_CATEGORIES, GLOSSARY_ENTRIES } from '../data/glossary';
import type { GlossaryCategory } from '../types';

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'ALL' | GlossaryCategory>('ALL');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const catOk = activeCategory === 'ALL' || entry.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        (entry.englishTerm ?? '').toLowerCase().includes(q) ||
        entry.shortDef.toLowerCase().includes(q) ||
        entry.plainExplanation.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
      {/* Header + Search */}
      <div className="rounded-2xl border border-white/10 bg-[#131519] p-5 sm:p-6">
        <span className="text-[11px] font-semibold tracking-wider text-[#FF5A1F] uppercase">
          第六大功能 · 摄影知识速查库
        </span>
        <h1 className="mt-1 text-2xl font-bold text-white">随时翻查的摄影词典与速查表</h1>
        <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3] sm:text-sm">
          覆盖术语词典、焦段、对焦对照、曝光表、帧率、构图、故障排查与器材保养，条目之间可互相跳转。
        </p>

        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6C727F]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索关键词，如 光圈、RAW、S-Log3、防频闪、安全快门、发霉..."
            className="h-11 w-full rounded-xl border border-white/12 bg-[#0A0B0D] pr-4 pl-10 text-sm text-white placeholder-[#6C727F] focus:border-[#FF5A1F] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <button
          type="button"
          onClick={() => setActiveCategory('ALL')}
          className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
            activeCategory === 'ALL'
              ? 'bg-[#FF5A1F] text-white'
              : 'border border-white/10 bg-[#131519] text-[#A1A7B3] hover:text-white'
          }`}
        >
          全部 ({GLOSSARY_ENTRIES.length})
        </button>
        {GLOSSARY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              activeCategory === cat
                ? 'bg-[#FF5A1F] text-white'
                : 'border border-white/10 bg-[#131519] text-[#A1A7B3] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Entries List */}
      <div className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/10 bg-[#131519]">
        {filtered.length > 0 ? (
          filtered.map((entry) => (
            <Link
              key={entry.id}
              to={`/glossary/${entry.id}`}
              className="flex items-center justify-between gap-3 px-4 py-4 transition hover:bg-white/[0.03] sm:px-5"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="rounded bg-[#FF5A1F]/15 px-2 py-0.5 font-semibold text-[#FF5A1F]">
                    {entry.category}
                  </span>
                  {entry.englishTerm && (
                    <span className="font-mono-num text-[#6C727F]">{entry.englishTerm}</span>
                  )}
                  {entry.quickTable && (
                    <span className="rounded bg-white/8 px-1.5 py-0.5 text-[#C9CDD6]">含对照表</span>
                  )}
                </div>
                <h2 className="mt-1 text-sm font-bold text-white sm:text-base">{entry.term}</h2>
                <p className="mt-0.5 text-xs text-[#A1A7B3] line-clamp-2">{entry.shortDef}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#6C727F]" />
            </Link>
          ))
        ) : (
          <div className="p-8 text-center text-sm text-[#A1A7B3]">
            没有找到包含“{query}”的知识条目，换个简短关键词试试看。
          </div>
        )}
      </div>
    </div>
  );
};
