import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ZoomableImage } from '../components/common/ImageLightbox';
import { SixPartArticle } from '../components/common/SixPartArticle';
import { InlineVisualRenderer } from '../components/interactive/VisualAids';
import { SubPageHeader } from '../components/layout/SubPageHeader';
import { FOUNDATION_LESSONS } from '../data/foundations';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { useLearningStore } from '../store/useLearningStore';

export const LessonDetailPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const idx = FOUNDATION_LESSONS.findIndex((l) => l.id === lessonId);
  const lesson = idx >= 0 ? FOUNDATION_LESSONS[idx] : FOUNDATION_LESSONS[0];
  const prevLesson = idx > 0 ? FOUNDATION_LESSONS[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < FOUNDATION_LESSONS.length - 1 ? FOUNDATION_LESSONS[idx + 1] : null;

  const { isCompleted, toggleComplete, isBookmarked, toggleBookmark, recordVisit } =
    useLearningStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    recordVisit({
      id: lesson.id,
      kind: 'foundation',
      title: `${lesson.lessonNumber} ${lesson.title}`,
      subtitle: lesson.chapterTitle,
      path: `/foundations/${lesson.id}`,
    });
  }, [lesson.id, lesson.lessonNumber, lesson.title, lesson.chapterTitle, recordVisit]);

  const completed = isCompleted(lesson.id);
  const bookmarked = isBookmarked(lesson.id);
  const relatedGlossary = GLOSSARY_ENTRIES.filter((g) =>
    lesson.relatedGlossaryIds.includes(g.id),
  );

  return (
    <div>
      <SubPageHeader
        title={`${lesson.lessonNumber} ${lesson.title}`}
        subtitle={lesson.chapterTitle}
        fallbackTo="/foundations"
        bookmarked={bookmarked}
        onToggleBookmark={() =>
          toggleBookmark({
            id: lesson.id,
            kind: 'foundation',
            title: `${lesson.lessonNumber} ${lesson.title}`,
            subtitle: lesson.chapterTitle,
            path: `/foundations/${lesson.id}`,
          })
        }
        completed={completed}
        onToggleComplete={() => toggleComplete(lesson.id)}
      />

      <article className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        {/* Title Hero */}
        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono-num rounded-lg bg-[#FF5A1F]/15 px-2.5 py-1 font-bold text-[#FF5A1F]">
              第 {lesson.lessonNumber} 课
            </span>
            <span className="rounded-lg border border-white/10 bg-[#131519] px-2.5 py-1 text-[#A1A7B3]">
              {lesson.difficulty}
            </span>
            <span className="text-[#6C727F]">预计阅读 {lesson.readMinutes} 分钟</span>
          </div>
          <h1 className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
            {lesson.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">{lesson.subtitle}</p>
        </header>

        {lesson.coverImage && (
          <ZoomableImage
            src={lesson.coverImage}
            alt={lesson.title}
            caption={lesson.coverCaption}
          />
        )}

        {/* Inline Interactive Component */}
        {lesson.inlineVisual && <InlineVisualRenderer id={lesson.inlineVisual} />}

        {/* Six-part Structured Teaching Body */}
        <SixPartArticle content={lesson.content} />

        {/* Key Takeaways & Recommended Parameters */}
        <section className="rounded-2xl border border-[#FF5A1F]/30 bg-[#FF5A1F]/[0.06] p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#FF5A1F]">
            <Sparkles className="h-4 w-4" />
            <span>本课核心要点总结</span>
          </div>
          <ul className="space-y-2">
            {lesson.keyTakeaways.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-white">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {lesson.recommendedParams && (
            <div className="mt-4 grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-3">
              {lesson.recommendedParams.map((p) => (
                <div key={p.label} className="rounded-xl bg-black/40 p-3">
                  <div className="text-[11px] text-[#A1A7B3]">{p.label}</div>
                  <div className="font-mono-num mt-0.5 text-sm font-bold text-[#FF5A1F]">
                    {p.value}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Interconnected Knowledge Links */}
        {relatedGlossary.length > 0 && (
          <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
            <h2 className="text-xs font-semibold tracking-wider text-[#A1A7B3] uppercase">
              关联知识库速查（点击跳转）
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedGlossary.map((g) => (
                <Link
                  key={g.id}
                  to={`/glossary/${g.id}`}
                  className="rounded-xl border border-white/10 bg-[#0D0E12] px-3 py-2 text-xs font-medium text-white transition hover:border-[#FF5A1F]/50 hover:text-[#FF5A1F]"
                >
                  {g.term} →
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Complete & Next/Prev Lesson Footer */}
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
            <span>{completed ? '已完成本课学习（点击可取消）' : '我学会了，标记本课为已掌握'}</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            {prevLesson ? (
              <Link
                to={`/foundations/${prevLesson.id}`}
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#131519] p-3.5 text-left transition hover:border-white/25"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-[#A1A7B3]" />
                <div className="min-w-0">
                  <div className="text-[10px] text-[#6C727F]">上一课</div>
                  <div className="truncate text-xs font-semibold text-white">
                    {prevLesson.lessonNumber} {prevLesson.title}
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <Link
                to={`/foundations/${nextLesson.id}`}
                className="flex items-center justify-end gap-2 rounded-2xl border border-white/10 bg-[#131519] p-3.5 text-right transition hover:border-white/25"
              >
                <div className="min-w-0">
                  <div className="text-[10px] text-[#FF5A1F]">下一课</div>
                  <div className="truncate text-xs font-semibold text-white">
                    {nextLesson.lessonNumber} {nextLesson.title}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
              </Link>
            ) : (
              <Link
                to="/brands"
                className="flex items-center justify-end gap-2 rounded-2xl border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 p-3.5 text-right"
              >
                <div className="min-w-0">
                  <div className="text-[10px] text-[#FF5A1F]">基础课程毕业</div>
                  <div className="truncate text-xs font-semibold text-white">
                    前往相机品牌操作指南
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
