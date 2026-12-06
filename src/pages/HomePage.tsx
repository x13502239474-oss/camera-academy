import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Compass,
  Film,
  Monitor,
  PlayCircle,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { BRAND_ACADEMIES } from '../data/brands';
import { FOUNDATION_LESSONS } from '../data/foundations';
import { PRACTICE_GUIDES } from '../data/practice';
import { VIDEO_LESSONS } from '../data/video';
import { useLearningStore } from '../store/useLearningStore';

const QUICK_PARAM_CARDS = [
  { scene: '单人虚化人像', params: 'A档 · f/1.8 · ≥1/250s · AF-C眼部' },
  { scene: '高清风光大景', params: 'A档 · f/8–f/11 · ISO 100 · RAW' },
  { scene: '宠物/儿童抓拍', params: 'S档 · 1/1000s · 高速连拍 · 动物/人眼' },
  { scene: '日常 Vlog 视频', params: '4K 25p · 1/50s · f/2.8 · 防抖开' },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { completedIds, recentHistory, preferredBrand } = useLearningStore();

  const totalCoreLessons = FOUNDATION_LESSONS.length;
  const completedFoundations = FOUNDATION_LESSONS.filter((l) =>
    completedIds.includes(l.id),
  ).length;
  const progressPct = Math.round((completedFoundations / totalCoreLessons) * 100);
  const nextFoundation =
    FOUNDATION_LESSONS.find((l) => !completedIds.includes(l.id)) ?? FOUNDATION_LESSONS[0];
  const lastVisited = recentHistory[0];

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-4 sm:px-6 sm:py-6">
      {/* 1. Editorial Hero Banner + Zero-Base Start Entry */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111318]">
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/8]">
          <img
            src="./images/hero-camera.jpg"
            alt="现代微单相机与大光圈镜头暗调特写"
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/60 to-transparent sm:bg-gradient-to-r sm:from-[#0A0B0D] sm:via-[#0A0B0D]/75 sm:to-transparent" />
        </div>

        <div className="relative -mt-28 p-5 sm:absolute sm:inset-0 sm:mt-0 sm:flex sm:flex-col sm:justify-center sm:p-9 sm:max-w-xl">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 px-3 py-1 text-[11px] font-semibold text-[#FF5A1F]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>零基础摄影与摄像系统学院 · 离线可用 PWA</span>
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            把厚说明书变成看得懂、摸得到的实战教室
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#C9CDD6] sm:text-base">
            从完全看不懂机身上的按钮开始，通过可视化拆解、实时参数模拟与索尼/佳能/尼康真实操作路线，让你真正学会驾驭手里的相机。
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate(`/foundations/${nextFoundation.id}`)}
              className="flex h-12 items-center gap-2 rounded-2xl bg-[#FF5A1F] px-5 text-sm font-bold text-white shadow-lg shadow-[#FF5A1F]/25 transition hover:bg-[#FF6F3B] active:scale-[0.98]"
            >
              <PlayCircle className="h-4.5 w-4.5" />
              <span>
                {completedFoundations === 0
                  ? '从零开始第一课'
                  : `继续学习 ${nextFoundation.lessonNumber}`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/labs/simulator')}
              className="flex h-12 items-center gap-2 rounded-2xl border border-white/15 bg-black/55 px-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/30 active:scale-[0.98]"
            >
              <Sliders className="h-4 w-4 text-[#FF5A1F]" />
              <span>打开参数模拟器</span>
            </button>
          </div>
        </div>
      </section>

      {/* Learning Progress Strip + Continue Reading */}
      <section className="grid gap-3 sm:grid-cols-2">
        <Link
          to="/foundations"
          className="flex items-center justify-between rounded-2xl border border-white/8 bg-[#131519] p-4 transition hover:border-white/20"
        >
          <div className="min-w-0 flex-1 pr-4">
            <div className="flex items-center justify-between text-xs text-[#A1A7B3]">
              <span>基础入门总进度</span>
              <span className="font-mono-num font-bold text-white">
                {completedFoundations} / {totalCoreLessons} 节 ({progressPct}%)
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/8">
              <div
                className="h-full rounded-full bg-[#FF5A1F] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#A1A7B3]" />
        </Link>

        <Link
          to={lastVisited ? lastVisited.path : '/labs/body'}
          className="flex items-center justify-between rounded-2xl border border-white/8 bg-[#131519] p-4 transition hover:border-white/20"
        >
          <div className="min-w-0 pr-3">
            <div className="text-[11px] font-medium text-[#FF5A1F]">
              {lastVisited ? '最近浏览记录' : '互动可视化推荐'}
            </div>
            <div className="mt-0.5 truncate text-sm font-semibold text-white">
              {lastVisited ? lastVisited.title : '点击机身编号，22 个按钮一次认全'}
            </div>
            <div className="mt-0.5 truncate text-xs text-[#A1A7B3]">
              {lastVisited ? lastVisited.subtitle : '不用啃几十页说明书，先摸清相机机身结构'}
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#A1A7B3]" />
        </Link>
      </section>

      {/* 2. Interactive Camera Labs (Core Differentiator) */}
      <section>
        <div className="mb-3.5 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">互动式相机实验室</h2>
            <p className="text-xs text-[#A1A7B3]">直接动手点机身、拖参数，比死背十篇文章更容易开窍</p>
          </div>
          <Link to="/labs" className="text-xs font-semibold text-[#FF5A1F] hover:underline">
            全部工具 →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              to: '/labs/body',
              icon: Camera,
              title: '机身拆解图',
              desc: '22 个机身按键与接口互动说明书',
            },
            {
              to: '/labs/simulator',
              icon: Sliders,
              title: '参数模拟器',
              desc: '拖动光圈/快门/ISO 看虚化与噪点',
            },
            {
              to: '/labs/hud',
              icon: Monitor,
              title: '屏幕参数识别',
              desc: '取景器 15 项图标与数字逐个解读',
            },
            {
              to: '/labs/assistant',
              icon: Compass,
              title: '场景参数助手',
              desc: '选场景和光线立刻给出起步配方',
            },
          ].map((lab) => {
            const Icon = lab.icon;
            return (
              <Link
                key={lab.to}
                to={lab.to}
                className="group rounded-2xl border border-white/8 bg-[#131519] p-4 transition hover:border-[#FF5A1F]/45"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF5A1F]/30 bg-[#FF5A1F]/12 text-[#FF5A1F]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-white group-hover:text-[#FF5A1F]">
                  {lab.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3]">{lab.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Recommended Foundations */}
      <section>
        <div className="mb-3.5 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">摄影基础入门推荐</h2>
            <p className="text-xs text-[#A1A7B3]">由浅入深 6 章 18 节体系化课程，先讲概念再引术语</p>
          </div>
          <Link to="/foundations" className="text-xs font-semibold text-[#FF5A1F] hover:underline">
            查看全部章节 →
          </Link>
        </div>

        <div className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/8 bg-[#131519]">
          {[
            FOUNDATION_LESSONS[0], // 1.1 认识数码相机
            FOUNDATION_LESSONS[5], // 2.1 全机身22部件互动
            FOUNDATION_LESSONS[11], // 4.1 光圈
            FOUNDATION_LESSONS[16], // 5.2 A档光圈优先
          ].map((lesson) => {
            const done = completedIds.includes(lesson.id);
            return (
              <Link
                key={lesson.id}
                to={`/foundations/${lesson.id}`}
                className="flex items-center justify-between gap-3 px-4 py-3.5 transition hover:bg-white/[0.03] sm:px-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-[11px] text-[#A1A7B3]">
                    <span className="font-mono-num font-bold text-[#FF5A1F]">
                      {lesson.lessonNumber}
                    </span>
                    <span>{lesson.chapterTitle}</span>
                    <span>·</span>
                    <span>{lesson.readMinutes} 分钟</span>
                  </div>
                  <h3 className="mt-0.5 truncate text-sm font-semibold text-white">
                    {lesson.title}
                  </h3>
                </div>
                {done ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <BookOpen className="h-4.5 w-4.5 shrink-0 text-[#6C727F]" />
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Three Camera Brands Quick Entry */}
      <section>
        <div className="mb-3.5 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">主流品牌相机操作指南</h2>
            <p className="text-xs text-[#A1A7B3]">告别通用空谈，直接按你的相机品牌找按键位置与菜单路径</p>
          </div>
          <Link to="/brands" className="text-xs font-semibold text-[#FF5A1F] hover:underline">
            查型号与跨厂对照 →
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {BRAND_ACADEMIES.map((b) => {
            const isMine = preferredBrand === b.id;
            return (
              <Link
                key={b.id}
                to={`/brands/${b.id}`}
                className={`rounded-2xl border bg-[#131519] p-4 transition hover:border-white/25 ${
                  isMine ? 'border-[#FF5A1F]/60' : 'border-white/8'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: b.accentHex }}
                  />
                  {isMine && (
                    <span className="rounded-full bg-[#FF5A1F]/15 px-2 py-0.5 text-[10px] font-semibold text-[#FF5A1F]">
                      我的相机
                    </span>
                  )}
                </div>
                <h3 className="mt-2.5 text-base font-bold text-white">{b.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3] line-clamp-2">
                  {b.tagline}
                </p>
                <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#FF5A1F]">
                  <span>{b.quickMenuName.split('（')[0]} · {b.lessons.length} 节实操</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Photography Practice Showcase (Visual First) */}
      <section>
        <div className="mb-3.5 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">拍照实战课程</h2>
            <p className="text-xs text-[#A1A7B3]">不仅给起步参数，更讲透“为什么这样设”和现场怎么微调</p>
          </div>
          <Link to="/practice" className="text-xs font-semibold text-[#FF5A1F] hover:underline">
            全部 5 大题材 →
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRACTICE_GUIDES.slice(0, 3).map((guide) => (
            <Link
              key={guide.id}
              to={`/practice/${guide.id}`}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#131519] transition hover:border-white/25"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={guide.coverImage}
                  alt={guide.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {guide.category}实战
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold text-white line-clamp-1">{guide.title}</h3>
                <p className="mt-1 text-xs text-[#A1A7B3] line-clamp-2">{guide.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Video & Cinematography Feature */}
      <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#131519] sm:grid sm:grid-cols-12">
        <div className="relative aspect-[16/10] sm:col-span-5 sm:aspect-auto">
          <img
            src="./images/scene-video.jpg"
            alt="微单视频套件与机顶麦克风实拍场景"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="p-5 sm:col-span-7 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FF5A1F]">
              <Film className="h-4 w-4" />
              <span>独立学习体系 · 摄像与视频拍摄</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-white">
              从 25fps 防频闪、180° 快门到推拉摇移与麦克风收音
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#A1A7B3]">
              覆盖 Vlog、人物采访、产品短视频与 S-Log3 / C-Log 3 / N-Log 基础，附带帧率快门速算器。
            </p>
          </div>

          <div className="mt-4 space-y-2 border-t border-white/8 pt-3">
            {VIDEO_LESSONS.slice(0, 2).map((v) => (
              <Link
                key={v.id}
                to={`/video/${v.id}`}
                className="flex items-center justify-between text-xs font-medium text-[#E6E8EC] hover:text-[#FF5A1F]"
              >
                <span className="truncate pr-2">• {v.title}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            ))}
            <div className="pt-1">
              <Link
                to="/practice?tab=video"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A1F]"
              >
                <span>进入完整摄像课程</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Quick Exposure Cheatsheet & 8. Latest Updates */}
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/8 bg-[#131519] p-5 lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-white">常用摄影参数速查</h2>
            <Link
              to="/glossary/glossary-exposure-triangle"
              className="text-xs font-semibold text-[#FF5A1F]"
            >
              完整速查表 →
            </Link>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {QUICK_PARAM_CARDS.map((card) => (
              <div
                key={card.scene}
                className="rounded-xl border border-white/8 bg-[#0D0E12] px-3.5 py-2.5"
              >
                <div className="text-xs font-semibold text-white">{card.scene}</div>
                <div className="font-mono-num mt-1 text-[11px] text-[#FF5A1F]">
                  {card.params}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/8 bg-[#131519] p-5 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-white">最新上架内容</h2>
            <Link to="/glossary" className="text-xs font-semibold text-[#FF5A1F]">
              知识库 →
            </Link>
          </div>
          <div className="space-y-2.5 text-xs">
            <Link
              to="/foundations/ch2-1"
              className="block rounded-xl border border-white/8 bg-[#0D0E12] p-3 hover:border-white/20"
            >
              <div className="font-semibold text-white">全机身 22 部位交互拆解图</div>
              <div className="mt-0.5 text-[#A1A7B3]">四视角一键切换，告别说明书看不懂</div>
            </Link>
            <Link
              to="/brands/nikon/nikon-3"
              className="block rounded-xl border border-white/8 bg-[#0D0E12] p-3 hover:border-white/20"
            >
              <div className="font-semibold text-white">尼康亮部重点测光与优化校准</div>
              <div className="mt-0.5 text-[#A1A7B3]">舞台防死白、直出滤镜与 NEF 基础</div>
            </Link>
            <Link
              to="/glossary/glossary-troubleshooting"
              className="block rounded-xl border border-white/8 bg-[#0D0E12] p-3 hover:border-white/20"
            >
              <div className="font-semibold text-white">新手高频翻车 10 大故障速查</div>
              <div className="mt-0.5 text-[#A1A7B3]">按不动快门、黑条纹、屏幕无字 10 秒排查</div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
