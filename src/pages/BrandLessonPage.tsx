import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, FolderTree, Layers } from 'lucide-react';
import { SixPartArticle } from '../components/common/SixPartArticle';
import { InlineVisualRenderer } from '../components/interactive/VisualAids';
import { SubPageHeader } from '../components/layout/SubPageHeader';
import { BRAND_ACADEMIES } from '../data/brands';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { useLearningStore } from '../store/useLearningStore';

export const BrandLessonPage: React.FC = () => {
  const { brandId, lessonId } = useParams<{ brandId: string; lessonId: string }>();
  const brand = BRAND_ACADEMIES.find((b) => b.id === brandId) ?? BRAND_ACADEMIES[0];
  const idx = brand.lessons.findIndex((l) => l.id === lessonId);
  const lesson = idx >= 0 ? brand.lessons[idx] : brand.lessons[0];
  const prevLesson = idx > 0 ? brand.lessons[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < brand.lessons.length - 1 ? brand.lessons[idx + 1] : null;

  const { isCompleted, toggleComplete, isBookmarked, toggleBookmark, recordVisit } =
    useLearningStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    recordVisit({
      id: lesson.id,
      kind: 'brand',
      title: lesson.title,
      subtitle: brand.name,
      path: `/brands/${brand.id}/${lesson.id}`,
    });
  }, [lesson.id, lesson.title, brand.id, brand.name, recordVisit]);

  const completed = isCompleted(lesson.id);
  const bookmarked = isBookmarked(lesson.id);
  const relatedGlossary = GLOSSARY_ENTRIES.filter((g) =>
    lesson.relatedGlossaryIds.includes(g.id),
  );

  return (
    <div>
      <SubPageHeader
        title={lesson.title}
        subtitle={`${brand.name} · ${lesson.category}`}
        fallbackTo={`/brands/${brand.id}`}
        bookmarked={bookmarked}
        onToggleBookmark={() =>
          toggleBookmark({
            id: lesson.id,
            kind: 'brand',
            title: lesson.title,
            subtitle: brand.name,
            path: `/brands/${brand.id}/${lesson.id}`,
          })
        }
        completed={completed}
        onToggleComplete={() => toggleComplete(lesson.id)}
      />

      <article className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-lg bg-[#FF5A1F]/15 px-2.5 py-1 font-bold text-[#FF5A1F]">
              {brand.name}
            </span>
            <span className="rounded-lg border border-white/10 bg-[#131519] px-2.5 py-1 text-[#A1A7B3]">
              {lesson.category}
            </span>
          </div>
          <h1 className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
            {lesson.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">{lesson.subtitle}</p>
          <p className="mt-2 text-xs text-[#6C727F]">适用系列：{lesson.applicableSeries}</p>
        </header>

        {/* Verified Menu Paths */}
        <section className="rounded-2xl border border-white/10 bg-[#131519] p-4 sm:p-5">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-[#FF5A1F]">
            <FolderTree className="h-4 w-4" />
            <span>机身菜单与快捷操作路径</span>
          </div>
          <ul className="space-y-2">
            {lesson.menuPath.map((path, i) => (
              <li
                key={i}
                className="font-mono-num rounded-xl border border-white/8 bg-[#0D0E12] px-3.5 py-2.5 text-xs text-white"
              >
                {path}
              </li>
            ))}
          </ul>
        </section>

        {lesson.inlineVisual && <InlineVisualRenderer id={lesson.inlineVisual} />}

        <SixPartArticle content={lesson.content} />

        {/* Model & Firmware Differences */}
        <section className="rounded-2xl border border-white/10 bg-[#131519] p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <Layers className="h-4 w-4 text-[#FF5A1F]" />
            <span>不同机型与世代差异</span>
          </div>
          <p className="text-xs leading-relaxed text-[#D7DBE2] sm:text-sm">
            {lesson.modelDifferences}
          </p>
          <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3 text-xs leading-relaxed text-amber-200/90">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>{lesson.manualCheckNote}</span>
          </div>
        </section>

        {relatedGlossary.length > 0 && (
          <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
            <h2 className="text-xs font-semibold tracking-wider text-[#A1A7B3] uppercase">
              关联知识词条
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

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={() => toggleComplete(lesson.id)}
            className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl border text-sm font-bold transition ${
              completed
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : 'border-[#FF5A1F] bg-[#FF5A1F] text-white hover:bg-[#FF6F3B]'
            }`}
          >
            <CheckCircle2 className="h-4.5 w-4.5" />
            <span>{completed ? '已掌握本项操作' : '标记为已掌握'}</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            {prevLesson ? (
              <Link
                to={`/brands/${brand.id}/${prevLesson.id}`}
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#131519] p-3.5"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-[#A1A7B3]" />
                <span className="truncate text-xs font-semibold text-white">{prevLesson.title}</span>
              </Link>
            ) : (
              <div />
            )}
            {nextLesson && (
              <Link
                to={`/brands/${brand.id}/${nextLesson.id}`}
                className="flex items-center justify-end gap-2 rounded-2xl border border-white/10 bg-[#131519] p-3.5 text-right"
              >
                <span className="truncate text-xs font-semibold text-white">{nextLesson.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
