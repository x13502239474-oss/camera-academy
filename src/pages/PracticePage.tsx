import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Camera, CheckCircle2, ChevronRight, Compass, Film } from 'lucide-react';
import { PRACTICE_GUIDES } from '../data/practice';
import { VIDEO_LESSONS } from '../data/video';
import { useLearningStore } from '../store/useLearningStore';

export const PracticePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'video' ? 'video' : 'photo';
  const { completedIds } = useLearningStore();

  const videoChapters = [
    '第一章：视频拍摄基础',
    '第二章：实际视频拍摄',
    '第三章：视频参数与品牌实战',
  ] as const;

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
      {/* Header & Dual System Switch */}
      <div className="rounded-2xl border border-white/10 bg-[#131519] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold tracking-wider text-[#FF5A1F] uppercase">
              第三 & 第四大课程体系
            </span>
            <h1 className="mt-1 text-2xl font-bold text-white">实战拍摄与摄像学院</h1>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3] sm:text-sm">
              将拍照与视频作为两个独立又互补的实战体系，教你到了现场第一秒该怎么设定相机。
            </p>
          </div>
          <Link
            to="/labs/assistant"
            className="flex h-10 items-center gap-1.5 rounded-xl bg-[#FF5A1F] px-3.5 text-xs font-bold text-white transition hover:bg-[#FF6F3B]"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>场景参数助手</span>
          </Link>
        </div>

        {/* Toggle Photo vs Video */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#0A0B0D] p-1">
          <button
            type="button"
            onClick={() => setSearchParams({})}
            className={`flex h-10 items-center justify-center gap-2 rounded-lg text-xs font-bold transition sm:text-sm ${
              activeTab === 'photo'
                ? 'bg-[#FF5A1F] text-white'
                : 'text-[#A1A7B3] hover:text-white'
            }`}
          >
            <Camera className="h-4 w-4" />
            <span>摄影实战教学 ({PRACTICE_GUIDES.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'video' })}
            className={`flex h-10 items-center justify-center gap-2 rounded-lg text-xs font-bold transition sm:text-sm ${
              activeTab === 'video'
                ? 'bg-[#FF5A1F] text-white'
                : 'text-[#A1A7B3] hover:text-white'
            }`}
          >
            <Film className="h-4 w-4" />
            <span>摄像与视频教学 ({VIDEO_LESSONS.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'photo' ? (
        <div className="space-y-4">
          {PRACTICE_GUIDES.map((guide) => {
            const done = completedIds.includes(guide.id);
            return (
              <Link
                key={guide.id}
                to={`/practice/${guide.id}`}
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#131519] transition hover:border-white/25 sm:grid sm:grid-cols-12"
              >
                <div className="relative aspect-[16/10] sm:col-span-5 sm:aspect-auto">
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    {guide.category}
                  </span>
                  {done && (
                    <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-emerald-500/90 px-2 py-0.5 text-[10px] font-bold text-black">
                      <CheckCircle2 className="h-3 w-3" />
                      已学
                    </span>
                  )}
                </div>

                <div className="p-4 sm:col-span-7 sm:p-5 flex flex-col justify-between">
                  <div>
                    <h2 className="text-base font-bold text-white group-hover:text-[#FF5A1F]">
                      {guide.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A7B3]">
                      {guide.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {guide.startingParams.slice(0, 3).map((p) => (
                        <span
                          key={p.label}
                          className="font-mono-num rounded-md bg-[#0D0E12] px-2 py-1 text-[10px] text-[#E6E8EC]"
                        >
                          {p.value}
                        </span>
                      ))}
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold text-[#FF5A1F]">
                      <span>查看详案</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="space-y-6">
          {videoChapters.map((chapter) => {
            const items = VIDEO_LESSONS.filter((v) => v.chapter === chapter);
            return (
              <section
                key={chapter}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#131519]"
              >
                <div className="border-b border-white/8 bg-[#171A20] px-5 py-3.5">
                  <h2 className="text-sm font-bold text-white sm:text-base">{chapter}</h2>
                </div>
                <div className="divide-y divide-white/8">
                  {items.map((v, i) => {
                    const done = completedIds.includes(v.id);
                    return (
                      <Link
                        key={v.id}
                        to={`/video/${v.id}`}
                        className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-white/[0.03]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="font-mono-num font-bold text-[#FF5A1F]">
                              V{i + 1}
                            </span>
                            {done && (
                              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">
                                已掌握
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 text-sm font-semibold text-white">{v.title}</h3>
                          <p className="mt-0.5 text-xs text-[#A1A7B3] line-clamp-1">
                            {v.subtitle}
                          </p>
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
      )}
    </div>
  );
};
