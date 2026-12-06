import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Lightbulb, Link2 } from 'lucide-react';
import { SubPageHeader } from '../components/layout/SubPageHeader';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { useLearningStore } from '../store/useLearningStore';

export const GlossaryDetailPage: React.FC = () => {
  const { entryId } = useParams<{ entryId: string }>();
  const entry = GLOSSARY_ENTRIES.find((e) => e.id === entryId) ?? GLOSSARY_ENTRIES[0];

  const { isBookmarked, toggleBookmark, recordVisit } = useLearningStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    recordVisit({
      id: entry.id,
      kind: 'glossary',
      title: entry.term,
      subtitle: entry.category,
      path: `/glossary/${entry.id}`,
    });
  }, [entry.id, entry.term, entry.category, recordVisit]);

  const bookmarked = isBookmarked(entry.id);
  const relatedEntries = GLOSSARY_ENTRIES.filter((g) => entry.relatedIds.includes(g.id));

  return (
    <div>
      <SubPageHeader
        title={entry.term}
        subtitle={entry.category}
        fallbackTo="/glossary"
        bookmarked={bookmarked}
        onToggleBookmark={() =>
          toggleBookmark({
            id: entry.id,
            kind: 'glossary',
            title: entry.term,
            subtitle: entry.category,
            path: `/glossary/${entry.id}`,
          })
        }
        showSearch
      />

      <article className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:px-6">
        <header>
          <span className="rounded-lg bg-[#FF5A1F]/15 px-2.5 py-1 text-xs font-bold text-[#FF5A1F]">
            {entry.category}
          </span>
          <h1 className="mt-3 text-xl font-bold text-white sm:text-2xl">{entry.term}</h1>
          {entry.englishTerm && (
            <p className="font-mono-num mt-1 text-xs text-[#A1A7B3]">{entry.englishTerm}</p>
          )}
        </header>

        <section className="rounded-2xl border border-white/10 bg-[#131519] p-5">
          <div className="text-xs font-semibold text-[#FF5A1F]">一句话看懂</div>
          <p className="mt-1.5 text-base font-medium leading-relaxed text-white">
            {entry.shortDef}
          </p>
        </section>

        <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
          <div className="text-xs font-semibold text-white">通俗原理讲解</div>
          <p className="mt-2 text-sm leading-[1.8] text-[#D7DBE2]">{entry.plainExplanation}</p>
        </section>

        <section className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-5">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <Lightbulb className="h-4 w-4" />
            <span>实战操作建议</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#E6E8EC]">{entry.practicalTip}</p>
        </section>

        {entry.quickTable && (
          <section className="rounded-2xl border border-white/10 bg-[#131519] p-5">
            <h2 className="mb-3 text-sm font-bold text-white">快速对照参考表</h2>
            <div className="divide-y divide-white/8">
              {entry.quickTable.map((row) => (
                <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{row.label}</span>
                    <span className="font-mono-num rounded bg-[#FF5A1F]/15 px-2 py-0.5 text-[11px] font-semibold text-[#FF5A1F]">
                      {row.value}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#A1A7B3]">{row.note}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {relatedEntries.length > 0 && (
          <section className="rounded-2xl border border-white/10 bg-[#131519] p-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#A1A7B3]">
              <Link2 className="h-4 w-4 text-[#FF5A1F]" />
              <span>知识网络延伸阅读（点击直接跳转）</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {relatedEntries.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/glossary/${rel.id}`}
                  className="rounded-xl border border-white/10 bg-[#0D0E12] p-3 transition hover:border-[#FF5A1F]/50"
                >
                  <div className="text-xs font-bold text-white">{rel.term}</div>
                  <div className="mt-0.5 text-[11px] text-[#A1A7B3] line-clamp-1">
                    {rel.shortDef}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
