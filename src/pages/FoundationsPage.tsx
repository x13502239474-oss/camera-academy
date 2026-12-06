import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Circle, Sliders } from 'lucide-react';
import { FOUNDATION_CHAPTERS, FOUNDATION_LESSONS } from '../data/foundations';
import { useLearningStore } from '../store/useLearningStore';

export const FoundationsPage: React.FC = () => {
  const { completedIds } = useLearningStore();
  const total = FOUNDATION_LESSONS.length;
  const doneCount = FOUNDATION_LESSONS.filter((l) => completedIds.includes(l.id)).length;
  const pct = Math.round((doneCount / total) * 100);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
      {/* Header Summary */}
      <div className="rounded-2xl border border-white/10 bg-[#131519] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-[#FF5A1F] uppercase">
              第一大课程体系
            </span>
            <h1 className="mt-1 text-2xl font-bold text-white">摄影基础入门</h1>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3] sm:text-sm">
              由浅入深 6 个章节，从认识传感器和机身按钮，到彻底玩转光圈、快门、ISO 与对焦测光。
            </p>
          </div>
          <Link
            to="/labs/simulator"
            className="flex h-10 items-center gap-1.5 rounded-xl border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 px-3.5 text-xs font-semibold text-[#FF5A1F]"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>参数模拟器</span>
          </Link>
        </div>

        <div className="mt-4 pt-4 border-t border-white/8">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#A1A7B3]">当前学习进度</span>
            <span className="font-mono-num font-bold text-white">
              已掌握 {doneCount} / {total} 节 ({pct}%)
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/8">
            <div
              className="h-full rounded-full bg-[#FF5A1F] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chapters & Lessons */}
      <div className="space-y-6">
        {FOUNDATION_CHAPTERS.map((chapter) => {
          const lessons = FOUNDATION_LESSONS.filter((l) => l.chapterId === chapter.id);
          const chDone = lessons.filter((l) => completedIds.includes(l.id)).length;
          return (
            <section
              key={chapter.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#131519]"
            >
              <div className="border-b border-white/8 bg-[#171A20] px-5 py-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-white">{chapter.title}</h2>
                  <span className="font-mono-num shrink-0 rounded-full border border-white/12 bg-black/30 px-2.5 py-0.5 text-[11px] text-[#A1A7B3]">
                    {chDone}/{lessons.length}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3]">{chapter.summary}</p>
              </div>

              <div className="divide-y divide-white/8">
                {lessons.map((lesson) => {
                  const done = completedIds.includes(lesson.id);
                  return (
                    <Link
                      key={lesson.id}
                      to={`/foundations/${lesson.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-white/[0.03]"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 shrink-0">
                          {done ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                          ) : (
                            <Circle className="h-5 w-5 text-[#49505E]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="font-mono-num font-bold text-[#FF5A1F]">
                              {lesson.lessonNumber}
                            </span>
                            <span className="rounded bg-white/8 px-1.5 py-0.5 text-[#C9CDD6]">
                              {lesson.difficulty}
                            </span>
                            <span className="text-[#6C727F]">约 {lesson.readMinutes} 分钟</span>
                            {lesson.inlineVisual && (
                              <span className="rounded bg-[#FF5A1F]/15 px-1.5 py-0.5 text-[#FF5A1F]">
                                含互动实验
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 text-sm font-semibold text-white sm:text-[15px]">
                            {lesson.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#A1A7B3] line-clamp-1">
                            {lesson.subtitle}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-[#6C727F]" />
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
