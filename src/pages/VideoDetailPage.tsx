import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ZoomableImage } from '../components/common/ImageLightbox';
import { SixPartArticle } from '../components/common/SixPartArticle';
import { InlineVisualRenderer } from '../components/interactive/VisualAids';
import { SubPageHeader } from '../components/layout/SubPageHeader';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { VIDEO_LESSONS } from '../data/video';
import { useLearningStore } from '../store/useLearningStore';

export const VideoDetailPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const idx = VIDEO_LESSONS.findIndex((v) => v.id === lessonId);
  const lesson = idx >= 0 ? VIDEO_LESSONS[idx] : VIDEO_LESSONS[0];
  const prevLesson = idx > 0 ? VIDEO_LESSONS[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < VIDEO_LESSONS.length - 1 ? VIDEO_LESSONS[idx + 1] : null;

  const { isCompleted, toggleComplete, isBookmarked, toggleBookmark, recordVisit } =
    useLearningStore();

  useEffect(() => {
    window.scrollTo(0, 0);
    recordVisit({
      id: lesson.id,
      kind: 'video',
      title: lesson.title,
      subtitle: lesson.chapter,
      path: `/video/${lesson.id}`,
    });
  }, [lesson.id, lesson.title, lesson.chapter, recordVisit]);

  const completed = isCompleted(lesson.id);
  const bookmarked = isBookmarked(lesson.id);
  const relatedGlossary = GLOSSARY_ENTRIES.filter((g) =>
    lesson.relatedGlossaryIds.includes(g.id),
  );

  return (
    <div>
      <SubPageHeader
        title={lesson.title}
        subtitle={lesson.chapter}
        fallbackTo="/practice?tab=video"
        bookmarked={bookmarked}
        onToggleBookmark={() =>
          toggleBookmark({
            id: lesson.id,
            kind: 'video',
            title: lesson.title,
            subtitle: lesson.chapter,
            path: `/video/${lesson.id}`,
          })
        }
        completed={completed}
        onToggleComplete={() => toggleComplete(lesson.id)}
      />

      <article className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        <header>
          <span className="rounded-lg bg-[#FF5A1F]/15 px-2.5 py-1 text-xs font-bold text-[#FF5A1F]">
            {lesson.chapter}
          </span>
          <h1 className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
            {lesson.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">{lesson.subtitle}</p>
        </header>

        {lesson.coverImage && (
          <ZoomableImage
            src={lesson.coverImage}
            alt={lesson.title}
            caption="微单视频创作套装：搭配外接指向性麦克风、兔笼手柄，保障收音与运镜稳定。"
          />
        )}

        {lesson.inlineVisual && <InlineVisualRenderer id={lesson.inlineVisual} />}

        {lesson.startingParams && (
          <section className="grid gap-2.5 rounded-2xl border border-[#FF5A1F]/30 bg-[#FF5A1F]/[0.06] p-4 sm:grid-cols-3">
            {lesson.startingParams.map((p) => (
              <div key={p.label} className="rounded-xl bg-black/40 p-3">
                <div className="text-[11px] text-[#A1A7B3]">{p.label}</div>
                <div className="font-mono-num mt-0.5 text-sm font-bold text-[#FF5A1F]">
                  {p.value}
                </div>
              </div>
            ))}
          </section>
        )}

        <SixPartArticle content={lesson.content} />

        {lesson.brandNotes && (
          <section className="rounded-2xl border border-white/10 bg-[#131519] p-5 space-y-3">
            <h2 className="text-base font-bold text-white">三大品牌视频菜单与功能对照</h2>
            <div className="space-y-3">
              {lesson.brandNotes.map((bn) => (
                <div key={bn.brand} className="rounded-xl border border-white/8 bg-[#0D0E12] p-4">
                  <div className="text-sm font-bold text-[#FF5A1F]">{bn.brand}</div>
                  <div className="font-mono-num mt-1.5 text-xs text-white">{bn.path}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C9CDD6]">{bn.note}</p>
                </div>
              ))}
            </div>
          </section>
        )}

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
            <span>{completed ? '已完成本视频课' : '标记为已掌握'}</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            {prevLesson ? (
              <Link
                to={`/video/${prevLesson.id}`}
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
                to={`/video/${nextLesson.id}`}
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
