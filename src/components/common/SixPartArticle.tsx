import React from 'react';
import { AlertTriangle, Check, Compass, HelpCircle, Lightbulb, Wrench } from 'lucide-react';
import type { SixPartSection } from '../../types';

export const SixPartArticle: React.FC<{ content: SixPartSection }> = ({ content }) => {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/8 bg-[#131519] p-5 sm:p-6">
        <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
          <HelpCircle className="h-4 w-4" />
          <span>1. 这是什么</span>
        </div>
        <p className="text-[15.5px] leading-[1.8] text-[#E6E8EC]">{content.whatIsIt}</p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-white">
            <Lightbulb className="h-4 w-4 text-[#FF5A1F]" />
            <span>2. 它有什么作用</span>
          </div>
          <p className="text-[15px] leading-[1.75] text-[#C9CDD6]">{content.whatDoesItDo}</p>
        </section>

        <section className="rounded-2xl border border-white/8 bg-[#131519] p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-white">
            <Compass className="h-4 w-4 text-[#FF5A1F]" />
            <span>3. 为什么需要了解它</span>
          </div>
          <p className="text-[15px] leading-[1.75] text-[#C9CDD6]">{content.whyLearnIt}</p>
        </section>
      </div>

      <section className="rounded-2xl border border-white/8 bg-[#131519] p-5 sm:p-6">
        <div className="mb-3.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
          <Wrench className="h-4 w-4" />
          <span>4. 具体应该怎么操作</span>
        </div>
        <ol className="space-y-3">
          {content.howToOperate.map((step, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-[1.75] text-[#E6E8EC]">
              <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 text-xs font-bold text-[#FF5A1F]">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-2xl border border-white/8 bg-[#131519] p-5 sm:p-6">
        <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          <Check className="h-4 w-4" />
          <span>5. 实际拍摄中如何使用</span>
        </div>
        <p className="text-[15.5px] leading-[1.8] text-[#E6E8EC]">{content.realWorldUse}</p>
      </section>

      <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-amber-300 uppercase">
          <AlertTriangle className="h-4 w-4" />
          <span>6. 新手最容易犯什么错误</span>
        </div>
        <ul className="space-y-2.5">
          {content.commonMistakes.map((mistake, i) => (
            <li key={i} className="flex gap-2.5 text-[15px] leading-[1.7] text-amber-100/90">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>{mistake}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
