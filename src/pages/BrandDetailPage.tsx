import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Circle, Info } from 'lucide-react';
import { BrandQuickMenuSim } from '../components/interactive/VisualAids';
import { SubPageHeader } from '../components/layout/SubPageHeader';
import { BRAND_ACADEMIES } from '../data/brands';
import { useLearningStore } from '../store/useLearningStore';

export const BrandDetailPage: React.FC = () => {
  const { brandId } = useParams<{ brandId: string }>();
  const brand = BRAND_ACADEMIES.find((b) => b.id === brandId) ?? BRAND_ACADEMIES[0];
  const { completedIds, preferredBrand, setPreferredBrand } = useLearningStore();
  const isMine = preferredBrand === brand.id;

  const simVariant =
    brand.id === 'sony' ? 'sony-fn' : brand.id === 'canon' ? 'canon-q' : 'nikon-i';

  return (
    <div>
      <SubPageHeader
        title={brand.name}
        subtitle={brand.englishName}
        fallbackTo="/brands"
        showSearch
      />

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6">
        {/* Brand Overview Card */}
        <section className="rounded-2xl border border-white/10 bg-[#131519] p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold text-white sm:text-2xl">{brand.name}</h1>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C9CDD6] sm:text-sm">
                {brand.tagline}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPreferredBrand(isMine ? null : brand.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                isMine
                  ? 'border-[#FF5A1F] bg-[#FF5A1F]/18 text-[#FF5A1F]'
                  : 'border-white/12 bg-[#0D0E12] text-[#A1A7B3] hover:text-white'
              }`}
            >
              {isMine ? '✓ 我的常用品牌' : '设为我的相机品牌'}
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/8 bg-[#0D0E12] p-3.5">
              <div className="text-[11px] font-semibold text-[#FF5A1F]">快捷菜单机制</div>
              <div className="mt-0.5 text-sm font-bold text-white">{brand.quickMenuName}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#A1A7B3]">{brand.quickMenuDesc}</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#0D0E12] p-3.5">
              <div className="text-[11px] font-semibold text-[#FF5A1F]">机身拨轮与操控哲学</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C9CDD6]">
                {brand.dialLogicSummary}
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Quick Menu Simulator */}
        <BrandQuickMenuSim variant={simVariant} />

        {/* Representative Models */}
        <section className="rounded-2xl border border-white/10 bg-[#131519] p-5">
          <h2 className="text-base font-bold text-white">第一期重点覆盖代表机型与差异提示</h2>
          <p className="mt-1 text-xs text-[#A1A7B3]">
            核实每款主力机型的处理器世代、菜单风格与硬件注意事项
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {brand.models.map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-white/8 bg-[#0D0E12] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-white">{m.name}</h3>
                  <span className="rounded bg-white/8 px-2 py-0.5 text-[10px] text-[#C9CDD6]">
                    {m.sensor}
                  </span>
                </div>
                <div className="text-[11px] text-[#FF5A1F]">{m.menuStyle}</div>
                <ul className="space-y-1 text-xs text-[#C9CDD6]">
                  {m.highlights.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
                <div className="flex items-start gap-1.5 rounded-lg border border-amber-500/20 bg-amber-500/[0.05] p-2 text-[11px] text-amber-200/90">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                  <span>{m.cautionNote}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Brand Curriculum Lessons */}
        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#131519]">
          <div className="border-b border-white/8 bg-[#171A20] px-5 py-4">
            <h2 className="text-base font-bold text-white">
              {brand.name}实操课程目录（{brand.lessons.length} 节）
            </h2>
          </div>

          <div className="divide-y divide-white/8">
            {brand.lessons.map((lesson, i) => {
              const done = completedIds.includes(lesson.id);
              return (
                <Link
                  key={lesson.id}
                  to={`/brands/${brand.id}/${lesson.id}`}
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
                          0{i + 1}
                        </span>
                        <span className="rounded bg-white/8 px-1.5 py-0.5 text-[#C9CDD6]">
                          {lesson.category}
                        </span>
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-white">{lesson.title}</h3>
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
      </div>
    </div>
  );
};
