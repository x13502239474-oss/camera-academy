import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Clock, Trash2 } from 'lucide-react';
import { SubPageHeader } from '../components/layout/SubPageHeader';
import { FOUNDATION_LESSONS } from '../data/foundations';
import { PRACTICE_GUIDES } from '../data/practice';
import { VIDEO_LESSONS } from '../data/video';
import { useLearningStore } from '../store/useLearningStore';

export const BookmarksPage: React.FC = () => {
  const { bookmarks, toggleBookmark, recentHistory, clearHistory, completedIds } =
    useLearningStore();

  const totalLessons =
    FOUNDATION_LESSONS.length + PRACTICE_GUIDES.length + VIDEO_LESSONS.length;

  return (
    <div>
      <SubPageHeader title="我的收藏与学习记录" subtitle="全部数据安全保存在本地浏览器" fallbackTo="/" />

      <div className="mx-auto max-w-3xl space-y-6 px-4 py-5 sm:px-6">
        {/* Progress Stats */}
        <section className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-white/10 bg-[#131519] p-4">
            <div className="text-[11px] text-[#A1A7B3]">已掌握课程</div>
            <div className="font-mono-num mt-1 text-xl font-bold text-white">
              {completedIds.length}
              <span className="text-xs font-normal text-[#6C727F]">/{totalLessons}+</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#131519] p-4">
            <div className="text-[11px] text-[#A1A7B3]">收藏内容/配方</div>
            <div className="font-mono-num mt-1 text-xl font-bold text-[#FF5A1F]">
              {bookmarks.length}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#131519] p-4">
            <div className="text-[11px] text-[#A1A7B3]">最近浏览</div>
            <div className="font-mono-num mt-1 text-xl font-bold text-white">
              {recentHistory.length}
            </div>
          </div>
        </section>

        {/* Bookmarks */}
        <section className="rounded-2xl border border-white/10 bg-[#131519] overflow-hidden">
          <div className="flex items-center gap-2 border-b border-white/8 bg-[#171A20] px-5 py-3.5 text-sm font-bold text-white">
            <Bookmark className="h-4 w-4 text-[#FF5A1F]" />
            <span>已收藏课程与参数配方</span>
          </div>

          {bookmarks.length > 0 ? (
            <div className="divide-y divide-white/8">
              {bookmarks.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
                >
                  <Link to={item.path} className="min-w-0 flex-1">
                    <div className="text-[11px] text-[#FF5A1F]">{item.subtitle}</div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-white">
                      {item.title}
                    </div>
                    {item.paramsSummary && (
                      <div className="font-mono-num mt-1 truncate text-[11px] text-[#A1A7B3]">
                        {item.paramsSummary}
                      </div>
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(item)}
                    aria-label="移除收藏"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-[#A1A7B3] hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-[#A1A7B3]">
              暂无收藏。浏览任意课程、知识词条或使用“场景参数助手”时，点击收藏按钮即可保存在这里方便外拍随时查阅。
            </div>
          )}
        </section>

        {/* Recent History */}
        <section className="rounded-2xl border border-white/10 bg-[#131519] overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/8 bg-[#171A20] px-5 py-3.5">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Clock className="h-4 w-4 text-[#FF5A1F]" />
              <span>最近浏览记录</span>
            </div>
            {recentHistory.length > 0 && (
              <button
                type="button"
                onClick={clearHistory}
                className="text-xs text-[#A1A7B3] hover:text-white"
              >
                清空记录
              </button>
            )}
          </div>

          {recentHistory.length > 0 ? (
            <div className="divide-y divide-white/8">
              {recentHistory.map((item) => {
                const done = completedIds.includes(item.id);
                return (
                  <Link
                    key={item.id + item.visitedAt}
                    to={item.path}
                    className="flex items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-white/[0.03] sm:px-5"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#A1A7B3]">{item.subtitle}</div>
                      <div className="mt-0.5 truncate text-sm font-semibold text-white">
                        {item.title}
                      </div>
                    </div>
                    {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center text-xs text-[#A1A7B3]">
              开始学习任意课程后，这里会自动记录你最近看过的页面。
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
