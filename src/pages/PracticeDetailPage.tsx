import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, Camera, CheckCircle2, HelpCircle, ListChecks, Target, Wrench } from 'lucide-react';
import { ZoomableImage } from '../components/common/ImageLightbox';
import { SubPageHeader } from '../components/layout/SubPageHeader';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { PRACTICE_GUIDES } from '../data/practice';
import { useLearningStore } from '../store/useLearningStore';

export const PracticeDetailPage: React.FC = () => {
  const { guideId } = useParams<{ guideId: string }>();
  const guide = PRACTICE_GUIDES.find((g) => g.id === guideId) ?? PRACTICE_GUIDES[0];

  const { isCompleted, toggleComplete, isBookmarked, toggleBookmark, recordVisit } =
    useLearningStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    recordVisit({
      id: guide.id,
      kind: 'practice',
      title: guide.title,
      subtitle: `${guide.category}实战`,
      path: `/practice/${guide.id}`,
    });
  }, [guide.id, guide.title, guide.category, recordVisit]);

  const completed = isCompleted(guide.id);
  const bookmarked = isBookmarked(guide.id);
  const relatedGlossary = GLOSSARY_ENTRIES.filter((g) =>
    guide.relatedGlossaryIds.includes(g.id),
  );

  return (
    <div>
      <SubPageHeader
        title={guide.title}
        subtitle={`${guide.category}实战手册`}
        fallbackTo="/practice"
        bookmarked={bookmarked}
        onToggleBookmark={() =>
          toggleBookmark({
            id: guide.id,
            kind: 'practice',
            title: guide.title,
            subtitle: `${guide.category}实战`,
            path: `/practice/${guide.id}`,
            paramsSummary: guide.startingParams.map((p) => p.value).slice(0, 4).join(' | '),
          })
        }
        completed={completed}
        onToggleComplete={() => toggleComplete(guide.id)}
      />

      <article className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        <header>
          <span className="rounded-lg bg-[#FF5A1F]/15 px-2.5 py-1 text-xs font-bold text-[#FF5A1F]">
            {guide.category}实战
          </span>
          <h1 className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
            {guide.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">{guide.subtitle}</p>
        </header>

        <ZoomableImage
          src={guide.coverImage}
          alt={guide.title}
          caption={guide.coverCaption}
        />

        {/* Goal & Gear */}
        <div className="grid gap-4 sm:grid-cols-2">
          <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#FF5A1F]">
              <Target className="h-4 w-4" />
              <span>拍摄目标</span>
            </div>
            <p className="text-sm leading-relaxed text-[#E6E8EC]">{guide.goal}</p>
          </section>

          <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-white">
              <Camera className="h-4 w-4 text-[#FF5A1F]" />
              <span>推荐器材</span>
            </div>
            <p className="text-sm leading-relaxed text-[#C9CDD6]">{guide.recommendedGear}</p>
          </section>
        </div>

        {/* Prep */}
        <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-white">
            <ListChecks className="h-4 w-4 text-[#FF5A1F]" />
            <span>拍摄前准备</span>
          </div>
          <ul className="space-y-2">
            {guide.preparation.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-[#D7DBE2]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A1F]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Starting Params + Why + When to Adjust */}
        <section className="rounded-2xl border border-[#FF5A1F]/35 bg-[#131519] p-5 space-y-4">
          <h2 className="text-base font-bold text-white">参数设置参考（含逻辑说明）</h2>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {guide.startingParams.map((p) => (
              <div key={p.label} className="rounded-xl border border-white/8 bg-[#0D0E12] p-3">
                <div className="text-[11px] text-[#A1A7B3]">{p.label}</div>
                <div className="font-mono-num mt-0.5 text-xs font-bold text-[#FF5A1F]">
                  {p.value}
                </div>
                {p.note && <div className="mt-0.5 text-[11px] text-[#6C727F]">{p.note}</div>}
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/8 bg-[#0D0E12] p-3.5 text-xs leading-relaxed text-[#E6E8EC] sm:text-sm">
            <div className="mb-1 flex items-center gap-1.5 font-bold text-white">
              <HelpCircle className="h-4 w-4 text-[#FF5A1F]" />
              <span>为什么这样设置？</span>
            </div>
            <p>{guide.whyTheseParams}</p>
          </div>

          <div className="rounded-xl border border-white/8 bg-[#0D0E12] p-3.5">
            <div className="mb-1.5 text-xs font-bold text-emerald-400">什么情况下必须现场调整？</div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-[#C9CDD6] sm:text-sm">
              {guide.whenToAdjust.map((tip, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-emerald-400">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Step-by-step Execution */}
        <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
          <div className="mb-3.5 flex items-center gap-2 text-xs font-bold text-[#FF5A1F]">
            <Wrench className="h-4 w-4" />
            <span>现场实际操作步骤</span>
          </div>
          <ol className="space-y-3">
            {guide.steps.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-[#E6E8EC]">
                <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 text-xs font-bold text-[#FF5A1F]">
                  {i + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Sub-scenarios */}
        <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
          <h2 className="mb-3 text-base font-bold text-white">细分场景打法速查</h2>
          <div className="space-y-2.5">
            {guide.subScenarios.map((sub) => (
              <div key={sub.name} className="rounded-xl border border-white/8 bg-[#0D0E12] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">{sub.name}</span>
                  <span className="font-mono-num rounded bg-[#FF5A1F]/15 px-2 py-0.5 text-[11px] font-semibold text-[#FF5A1F]">
                    {sub.params}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C9CDD6]">{sub.tips}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Troubleshooting */}
        <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-amber-300">
            <AlertTriangle className="h-4 w-4" />
            <span>常见拍摄问题与修正</span>
          </div>
          <div className="space-y-3">
            {guide.commonIssues.map((issue, i) => (
              <div key={i} className="rounded-xl bg-black/35 p-3.5 text-xs leading-relaxed sm:text-sm">
                <div className="font-semibold text-amber-200">问题：{issue.problem}</div>
                <div className="mt-1 text-[#E6E8EC]">解法：{issue.fix}</div>
              </div>
            ))}
          </div>
        </section>

        {relatedGlossary.length > 0 && (
          <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
            <h2 className="text-xs font-semibold tracking-wider text-[#A1A7B3] uppercase">
              关联知识速查
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedGlossary.map((g) => (
                <Link
                  key={g.id}
                  to={`/glossary/${g.id}`}
                  className="rounded-xl border border-white/10 bg-[#0D0E12] px-3 py-2 text-xs font-medium text-white transition hover:border-[#FF5A1F]/50"
                >
                  {g.term} →
                </Link>
              ))}
            </div>
          </section>
        )}

        <button
          type="button"
          onClick={() => toggleComplete(guide.id)}
          className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl border text-sm font-bold transition ${
            completed
              ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
              : 'border-[#FF5A1F] bg-[#FF5A1F] text-white hover:bg-[#FF6F3B]'
          }`}
        >
          <CheckCircle2 className="h-4.5 w-4.5" />
          <span>{completed ? '已完成本实战单元' : '标记本实战课为已掌握'}</span>
        </button>
      </article>
    </div>
  );
};
