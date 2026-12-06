import React, { useState } from 'react';
import { Info } from 'lucide-react';

export interface HudItem {
  id: string;
  code: string;
  label: string;
  sampleValue: {
    generic: string;
    sony: string;
    canon: string;
    nikon: string;
  };
  meaning: string;
  commonValues: string;
  beginnerTip: string;
}

export const HUD_ITEMS: HudItem[] = [
  {
    id: 'mode',
    code: 'M/A/S',
    label: '曝光模式',
    sampleValue: { generic: 'A', sony: 'A', canon: 'Av', nikon: 'A' },
    meaning: '显示当前相机工作在自动、光圈优先、快门优先还是全手动模式。',
    commonValues: 'AUTO / P / A(Av) / S(Tv) / M',
    beginnerTip: '日常拍照最常用 A/Av（控制虚化），拍运动换 S/Tv。',
  },
  {
    id: 'shutter',
    code: 'SS',
    label: '快门速度',
    sampleValue: { generic: '1/250', sony: '1/250', canon: '1/250', nikon: '1/250' },
    meaning: '快门开启的时间长度。屏幕常简写为 250（代表 1/250 秒），如果是整秒会带引号如 2"。',
    commonValues: '1/4000s ～ 30"（带双引号为整秒）',
    beginnerTip: '数字分母越大越稳、越能定格动作；分母小于 60 时手持很容易拍糊。',
  },
  {
    id: 'aperture',
    code: 'F',
    label: '光圈数值',
    sampleValue: { generic: 'F2.8', sony: 'F2.8', canon: 'F2.8', nikon: 'F2.8' },
    meaning: '镜头通光孔径大小。数值越小，孔越大，进光越多且背景越虚化。',
    commonValues: 'F1.4 · F1.8 · F2.8 · F5.6 · F8 · F16',
    beginnerTip: '拍单人特写开小数字（如 F1.8）；多人合照或风景调到 F5.6～F8 才不会有人糊掉。',
  },
  {
    id: 'iso',
    code: 'ISO',
    label: '感光度',
    sampleValue: { generic: 'ISO 400', sony: 'ISO 400', canon: 'ISO 400', nikon: 'ISO 400' },
    meaning: '相机把传感器接收到的光线“数字放大”的倍率。',
    commonValues: 'ISO 100 · 400 · 1600 · 6400 · AUTO',
    beginnerTip: '尽量保持较低 ISO（100–800）画质最干净，实在太暗宁可拉高 ISO 也别让快门慢到手抖。',
  },
  {
    id: 'ev',
    code: '±EV',
    label: '曝光补偿与测光标尺',
    sampleValue: { generic: '+0.3 EV', sony: '+0.3', canon: '+0.3', nikon: '+0.3' },
    meaning: '半自动模式下主动调亮（+）或压暗（-）的档位；M 档下则显示当前是偏暗还是偏亮。',
    commonValues: '-3.0 ... 0.0 ... +3.0 EV',
    beginnerTip: '拍人像脸发黑时往 +0.3～+0.7 拨；拍夜景灯光刺眼时往 -0.7 压暗。',
  },
  {
    id: 'af-mode',
    code: 'AF',
    label: '对焦模式',
    sampleValue: { generic: 'AF-C', sony: 'AF-C', canon: 'SERVO', nikon: 'AF-C' },
    meaning: '决定半按快门后相机是锁死焦点（单次），还是持续追踪移动目标（连续）。',
    commonValues: 'AF-S (One Shot) / AF-C (Servo) / MF',
    beginnerTip: '拍静止风景用单次 AF-S；拍人、小孩、宠物强烈建议直接常驻连续 AF-C。',
  },
  {
    id: 'af-area',
    code: 'AREA',
    label: '对焦区域',
    sampleValue: { generic: '[+] 追踪', sony: '广域+眼部', canon: '整个区域+眼', nikon: '3D跟踪+人眼' },
    meaning: '告诉相机在屏幕哪一块范围里寻找对焦点，以及是否开启人脸/人眼识别。',
    commonValues: '单点 / 区域 / 广域 / 追踪 / 眼部识别',
    beginnerTip: '画面复杂有遮挡时改回“单点”，准确度比全屏乱抓高很多。',
  },
  {
    id: 'drive',
    code: 'DRIVE',
    label: '驱动/连拍模式',
    sampleValue: { generic: 'Hi 10fps', sony: 'Hi+', canon: 'H+', nikon: 'H*' },
    meaning: '按住快门是拍一张（单拍）、高速连拍多张，还是倒计时自拍。',
    commonValues: '单张 S / 低速连拍 L / 高速连拍 H / 2s自拍',
    beginnerTip: '拍跳跃、宠物或抓拍表情，务必开高速连拍，十张里总有一张眼神最好。',
  },
  {
    id: 'metering',
    code: 'MTR',
    label: '测光模式',
    sampleValue: { generic: '多重测光', sony: '多重', canon: '评价测光', nikon: '矩阵测光' },
    meaning: '相机计算画面亮度时参考全屏平均值，还是只盯着中心一小块。',
    commonValues: '多重/评价/矩阵 · 中央重点 · 点测光',
    beginnerTip: '90% 情况默认“多重/评价/矩阵测光”最省心；舞台聚光灯反差极大时才换点测光。',
  },
  {
    id: 'wb',
    code: 'WB',
    label: '白平衡',
    sampleValue: { generic: 'AWB', sony: 'AWB', canon: 'AWB-W', nikon: 'AUTO1' },
    meaning: '校准照片的冷暖色调（偏蓝还是偏黄），让白色物体在不同灯光下依然显白。',
    commonValues: 'AWB 自动 / 日光 5200K / 阴影 / 钨丝灯 / 自定义 K 值',
    beginnerTip: '新手先用 AWB 自动即可；拍日落想要金黄色氛围时可以手动把 K 值调到 6000K+。',
  },
  {
    id: 'format',
    code: 'RAW',
    label: '文件格式与画质',
    sampleValue: { generic: 'RAW+JPEG', sony: 'RAW+J', canon: 'RAW+L', nikon: 'NEF+FINE' },
    meaning: '决定照片存为直出即可发朋友圈的 JPEG，还是保留全部原始光线数据的 RAW 底片。',
    commonValues: 'JPEG Fine / RAW / RAW+JPEG',
    beginnerTip: '重要旅行或人像建议选 RAW+JPEG：既能直接手机传图发圈，留底片还能救回过曝/欠曝。',
  },
  {
    id: 'size',
    code: 'SIZE',
    label: '图片尺寸与比例',
    sampleValue: { generic: 'L 3:2', sony: 'L:24M 3:2', canon: 'L 3:2', nikon: 'L 3:2' },
    meaning: '照片输出像素大小（L/M/S）与长宽画幅比例（相机传感器原生多为 3:2）。',
    commonValues: 'L 最大尺寸 · 3:2 原生 / 16:9 / 1:1',
    beginnerTip: '永远选 L 最大尺寸 + 3:2 原生比例，后期想裁成 16:9 随时都能裁，一开始裁小就找不回来了。',
  },
  {
    id: 'ibis',
    code: 'IS',
    label: '防抖状态',
    sampleValue: { generic: 'IBIS ON', sony: 'SteadyShot', canon: 'IS ON', nikon: 'VR ON' },
    meaning: '机身传感器防抖或镜头光学防抖是否已工作，用小手图标表示。',
    commonValues: 'ON 开启 / OFF 关闭（上三脚架时建议关闭）',
    beginnerTip: '手持拍摄时务必保持开启；固定在稳固三脚架上拍长曝光时请关掉防抖，防止反向微抖。',
  },
  {
    id: 'shots',
    code: 'REM',
    label: '剩余可拍张数',
    sampleValue: { generic: '1,240', sony: '1240', canon: '[1240]', nikon: '[1.2K]' },
    meaning: '根据当前存储卡剩余容量与文件格式，估算还能拍多少张照片。',
    commonValues: '数字张数（插卡异常会显示 NO CARD）',
    beginnerTip: '出门前确认卡里有足够张数，避免拍到一半提示卡满。',
  },
  {
    id: 'battery',
    code: 'BAT',
    label: '电池电量',
    sampleValue: { generic: '84%', sony: '84%', canon: '84%', nikon: '4/5 格' },
    meaning: '当前电池剩余电量或百分比图标。',
    commonValues: '百分比（如 84%）或格数指示',
    beginnerTip: '微单取景器和屏幕都很耗电，冬天低温下电量会掉得更快，出门务必多带一块电池。',
  },
];

type HudTheme = 'generic' | 'sony' | 'canon' | 'nikon';

const HUD_THEMES: { id: HudTheme; label: string }[] = [
  { id: 'generic', label: '通用示意' },
  { id: 'sony', label: '索尼风格' },
  { id: 'canon', label: '佳能风格' },
  { id: 'nikon', label: '尼康风格' },
];

export const CameraHudExplorer: React.FC = () => {
  const [theme, setTheme] = useState<HudTheme>('generic');
  const [selectedId, setSelectedId] = useState<string>('shutter');

  const selected = HUD_ITEMS.find((h) => h.id === selectedId) ?? HUD_ITEMS[0];

  const HudChip: React.FC<{ itemId: string; className?: string }> = ({ itemId, className = '' }) => {
    const item = HUD_ITEMS.find((x) => x.id === itemId)!;
    const active = selectedId === itemId;
    return (
      <button
        type="button"
        onClick={() => setSelectedId(itemId)}
        className={`font-mono-num rounded-md px-1.5 py-0.5 text-[11px] font-semibold transition ${
          active
            ? 'bg-[#FF5A1F] text-white ring-2 ring-white/80'
            : 'bg-black/65 text-[#F4F5F7] hover:bg-white/20 border border-white/15'
        } ${className}`}
      >
        {item.sampleValue[theme]}
      </button>
    );
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#131519] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 px-4 py-3 sm:px-5">
        <div>
          <h3 className="text-sm font-bold text-white sm:text-base">
            模拟相机屏幕与取景器参数识别（15 项必懂指标）
          </h3>
          <p className="text-xs text-[#A1A7B3]">
            点击屏幕四周任意图标或数字，立刻看懂它的真实含义
          </p>
        </div>
      </div>

      {/* Brand HUD Style Switch */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-white/8 bg-[#0D0E12] px-4 py-2.5 no-scrollbar">
        {HUD_THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id)}
            className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              theme === t.id
                ? 'bg-[#FF5A1F] text-white'
                : 'bg-[#171A20] text-[#A1A7B3] hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Mock Viewfinder Screen */}
      <div className="p-3 sm:p-5 bg-[#0A0B0D]">
        <div className="relative mx-auto max-w-2xl overflow-hidden rounded-xl border-2 border-[#2A2F3A] bg-black shadow-2xl">
          <div className="relative aspect-[16/10] w-full">
            <img
              src="./images/scene-portrait.jpg"
              alt="模拟取景器实时画面"
              className="h-full w-full object-cover opacity-80"
            />

            {/* Rule of thirds subtle grid + artificial horizon */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
              <div className="border-r border-b border-white/10" />
              <div className="border-r border-b border-white/10" />
              <div className="border-b border-white/10" />
              <div className="border-r border-b border-white/10" />
              <div className="border-r border-b border-white/10 flex items-center justify-center">
                <div className="h-0.5 w-16 bg-emerald-400/70 rounded-full" />
              </div>
              <div className="border-b border-white/10" />
              <div className="border-r border-white/10" />
              <div className="border-r border-white/10" />
              <div />
            </div>

            {/* Eye AF Tracking Box */}
            <div className="pointer-events-none absolute left-[46%] top-[27%] h-7 w-7 rounded border-2 border-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />

            {/* Top HUD Row */}
            <div className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-1 bg-gradient-to-b from-black/85 to-transparent px-2.5 py-2">
              <div className="flex flex-wrap items-center gap-1">
                <HudChip itemId="mode" />
                <HudChip itemId="drive" />
                <HudChip itemId="af-mode" />
                <HudChip itemId="af-area" />
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <HudChip itemId="format" />
                <HudChip itemId="size" />
                <HudChip itemId="shots" />
                <HudChip itemId="battery" />
              </div>
            </div>

            {/* Right Edge Vertical Controls */}
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex flex-col items-end gap-1.5">
              <HudChip itemId="wb" />
              <HudChip itemId="metering" />
              <HudChip itemId="ibis" />
            </div>

            {/* Bottom Exposure Strip */}
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-1.5 bg-gradient-to-t from-black/90 to-transparent px-3 py-2.5">
              <HudChip itemId="shutter" />
              <HudChip itemId="aperture" />
              <HudChip itemId="ev" />
              <HudChip itemId="iso" />
            </div>
          </div>
        </div>

        <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#6C727F] text-center">
          <Info className="h-3.5 w-3.5 shrink-0 text-[#FF5A1F]" />
          <span>注：不同品牌与机型/固件版本的图标排布存在差异，基础课采用通用示意，具体位置请以手里相机说明书为准。</span>
        </p>
      </div>

      {/* Selected HUD Item Explanation */}
      <div className="border-t border-white/10 bg-[#15181E] p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono-num rounded-md bg-[#FF5A1F] px-2 py-0.5 text-xs font-bold text-white">
              {selected.sampleValue[theme]}
            </span>
            <h4 className="text-base font-bold text-white">{selected.label}</h4>
          </div>
          <span className="font-mono-num text-[11px] text-[#A1A7B3]">
            常见取值：{selected.commonValues}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[#E6E8EC]">{selected.meaning}</p>
        <div className="mt-3 rounded-xl border border-white/8 bg-[#0E1014] p-3 text-xs leading-relaxed text-[#C9CDD6]">
          <span className="font-semibold text-[#FF5A1F]">新手操作建议：</span>
          {selected.beginnerTip}
        </div>

        {/* All 15 items selector */}
        <div className="mt-4 pt-3 border-t border-white/8 flex flex-wrap gap-1.5">
          {HUD_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                item.id === selected.id
                  ? 'bg-[#FF5A1F] text-white'
                  : 'border border-white/10 bg-[#0E1014] text-[#A1A7B3] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
