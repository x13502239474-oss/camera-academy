import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info, Search, Sparkles } from 'lucide-react';
import { BRAND_ACADEMIES, CROSS_BRAND_COMPARISONS } from '../data/brands';
import { useLearningStore } from '../store/useLearningStore';

export const BrandsPage: React.FC = () => {
  const { preferredBrand, setPreferredBrand } = useLearningStore();
  const [modelQuery, setModelQuery] = useState('');

  const matchedModels = useMemo(() => {
    const q = modelQuery.trim().toLowerCase();
    if (!q) return [];
    return BRAND_ACADEMIES.flatMap((b) =>
      b.models
        .filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.series.toLowerCase().includes(q) ||
            m.sensor.toLowerCase().includes(q) ||
            b.name.toLowerCase().includes(q),
        )
        .map((m) => ({ brand: b, model: m })),
    );
  }, [modelQuery]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
      {/* Header & Model Search */}
      <div className="rounded-2xl border border-white/10 bg-[#131519] p-5 sm:p-6">
        <span className="text-[11px] font-semibold tracking-wider text-[#FF5A1F] uppercase">
          第二大课程体系
        </span>
        <h1 className="mt-1 text-2xl font-bold text-white">主流品牌相机操作指南</h1>
        <p className="mt-1.5 text-xs leading-relaxed text-[#A1A7B3] sm:text-sm">
          不是换个名字讲通用摄影，而是逐一拆解索尼、佳能、尼康真实的按键布局、快捷菜单、对焦逻辑与机型差异。
        </p>

        <div className="relative mt-4">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6C727F]" />
          <input
            type="search"
            value={modelQuery}
            onChange={(e) => setModelQuery(e.target.value)}
            placeholder="搜索你的相机型号，如 A7M4、ZV-E10、R6、R50、Z6、Zf..."
            className="h-11 w-full rounded-xl border border-white/12 bg-[#0A0B0D] pr-4 pl-10 text-sm text-white placeholder-[#6C727F] focus:border-[#FF5A1F] focus:outline-none"
          />
        </div>

        {modelQuery.trim() && (
          <div className="mt-3 space-y-2">
            {matchedModels.length > 0 ? (
              matchedModels.map(({ brand, model }) => (
                <Link
                  key={model.id}
                  to={`/brands/${brand.id}`}
                  className="block rounded-xl border border-white/10 bg-[#0D0E12] p-3.5 transition hover:border-[#FF5A1F]/50"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-bold text-white">{model.name}</div>
                    <span className="text-[11px] font-semibold text-[#FF5A1F]">
                      进入 {brand.name.split(' ')[0]} 学院 →
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[#A1A7B3]">
                    {model.sensor} · {model.menuStyle}
                  </div>
                  <p className="mt-1 text-xs text-amber-300/90">注意：{model.cautionNote}</p>
                </Link>
              ))
            ) : (
              <div className="rounded-xl border border-white/8 bg-[#0D0E12] p-3.5 text-xs text-[#A1A7B3]">
                暂未直接收录“{modelQuery}”的专项机型卡片，建议进入对应品牌学院学习通用系列操作并核对官方机身说明书。
              </div>
            )}
          </div>
        )}
      </div>

      {/* Three Brand Academies */}
      <div className="space-y-4">
        {BRAND_ACADEMIES.map((brand) => {
          const isMine = preferredBrand === brand.id;
          return (
            <div
              key={brand.id}
              className={`rounded-2xl border bg-[#131519] p-5 transition ${
                isMine ? 'border-[#FF5A1F]/60' : 'border-white/10'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: brand.accentHex }}
                    />
                    <span className="text-xs font-medium text-[#A1A7B3]">
                      {brand.englishName}
                    </span>
                  </div>
                  <h2 className="mt-1 text-xl font-bold text-white">{brand.name}</h2>
                </div>

                <button
                  type="button"
                  onClick={() => setPreferredBrand(isMine ? null : brand.id)}
                  className={`flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                    isMine
                      ? 'border-[#FF5A1F] bg-[#FF5A1F]/18 text-[#FF5A1F]'
                      : 'border-white/12 bg-[#0D0E12] text-[#A1A7B3] hover:text-white'
                  }`}
                >
                  {isMine && <Check className="h-3.5 w-3.5" />}
                  <span>{isMine ? '已设为我的相机' : '设为我的相机'}</span>
                </button>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#C9CDD6] sm:text-sm">
                {brand.tagline}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {brand.seriesList.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border border-white/8 bg-[#0D0E12] px-2.5 py-1 text-[11px] text-[#A1A7B3]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3.5">
                <span className="text-xs text-[#A1A7B3]">
                  快捷入口：<strong className="text-white">{brand.quickMenuName}</strong>
                </span>
                <Link
                  to={`/brands/${brand.id}`}
                  className="flex items-center gap-1.5 rounded-xl bg-[#FF5A1F] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#FF6F3B]"
                >
                  <span>进入 {brand.lessons.length} 节课程</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cross-Brand Terminology Matrix */}
      <section className="rounded-2xl border border-white/10 bg-[#131519] p-5">
        <h2 className="text-base font-bold text-white">索尼 / 佳能 / 尼康核心功能名称对照表</h2>
        <p className="mt-1 text-xs text-[#A1A7B3]">
          看懂各品牌对同一摄影功能的叫法差异，学完基础课再也不迷路
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/12 text-[#A1A7B3]">
                <th className="py-2.5 pr-3 font-semibold">功能概念</th>
                <th className="py-2.5 px-3 font-semibold text-[#FF5A1F]">Sony 索尼</th>
                <th className="py-2.5 px-3 font-semibold text-red-400">Canon 佳能</th>
                <th className="py-2.5 pl-3 font-semibold text-yellow-400">Nikon 尼康</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {CROSS_BRAND_COMPARISONS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-2.5 pr-3 font-medium text-white">{row.feature}</td>
                  <td className="py-2.5 px-3 text-[#D7DBE2]">{row.sony}</td>
                  <td className="py-2.5 px-3 text-[#D7DBE2]">{row.canon}</td>
                  <td className="py-2.5 pl-3 text-[#D7DBE2]">{row.nikon}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Future Brand Expansion Roadmap + Accuracy Disclaimer */}
      <section className="rounded-2xl border border-white/8 bg-[#131519] p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Sparkles className="h-4 w-4 text-[#FF5A1F]" />
          <span>品牌架构持续扩展中</span>
        </div>
        <p className="text-xs leading-relaxed text-[#A1A7B3]">
          当前第一期优先打磨 <strong className="text-white">Sony 索尼、Canon 佳能、Nikon 尼康</strong> 三大主流可换镜头系统，确保菜单路径与机型代际差异真实准确；后续架构已预留扩展位，将逐步接入富士（Fujifilm）、松下（LUMIX）与大疆（DJI）等器材指南。
        </p>
        <div className="flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-3 text-[11px] leading-relaxed text-amber-200/90">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
          <span>
            准确性说明：同一品牌不同年份机型与固件版本的菜单编号及新功能支持情况存在差异，未核实或超出本机固件版本的功能，请务必对照对应型号的厂商官方《使用说明书 / 帮助指南》。
          </span>
        </div>
      </section>
    </div>
  );
};
