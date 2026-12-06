import React, { useState } from 'react';
import type { InlineVisualId } from '../../types';
import { CameraBodyExplorer } from './CameraBodyExplorer';
import { CameraHudExplorer } from './CameraHudExplorer';
import { ExposureSimulator } from './ExposureSimulator';

/* 1. Sensor Size Visual Comparison */
const SENSORS = [
  { id: 'ff', name: '全画幅 Full-Frame', size: '36 × 24 mm', w: 100, h: 66.7, desc: '画质标杆、高感暗光能力强、背景虚化最明显，如索尼 A7M4、佳能 R6 II、尼康 Z6 III。' },
  { id: 'apsc', name: 'APS-C 半画幅', size: '约 23.5 × 15.6 mm', w: 65, h: 43.3, desc: '机身和镜头更轻巧、性价比最高，焦距需乘以 1.5x（佳能 1.6x）等效系数，如 A6700、R50、Z50 II。' },
  { id: 'm43', name: 'M4/3 画幅', size: '17.3 × 13 mm', w: 48, h: 36.1, desc: '便携性极强、防抖优秀、等效焦距系数 2x，常见于松下/奥之心（奥林巴斯）相机。' },
  { id: '1inch', name: '1 英寸卡片机', size: '13.2 × 8.8 mm', w: 36.7, h: 24.4, desc: '常见于便携 Vlog 卡片机（如索尼 ZV-1），比手机底大但仍可放进口袋。' },
  { id: 'phone', name: '主流手机主摄', size: '约 1/1.3 英寸', w: 26, h: 19.5, desc: '面积仅为全画幅的约 1/15，主要靠算法计算虚化和夜景多帧合成弥补物理感光限制。' },
];

export const SensorSizeCompare: React.FC = () => {
  const [activeId, setActiveId] = useState('ff');
  const active = SENSORS.find((s) => s.id === activeId) ?? SENSORS[0];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#131519] p-4 sm:p-5">
      <h4 className="text-sm font-bold text-white">传感器尺寸等比例对比（“底大一级压死人”的直观真相）</h4>
      <p className="mt-1 text-xs text-[#A1A7B3]">点击不同传感器面积框查看尺寸与特点</p>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex h-44 w-full max-w-[260px] shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0A0B0D] p-3">
          <div className="relative h-[120px] w-[180px]">
            {SENSORS.map((s) => {
              const isSelected = s.id === activeId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  aria-label={s.name}
                  style={{ width: `${s.w}%`, height: `${s.h}%` }}
                  className={`absolute bottom-0 left-0 border transition ${
                    isSelected
                      ? 'border-[#FF5A1F] bg-[#FF5A1F]/22 z-10'
                      : 'border-white/30 bg-white/[0.03] hover:border-white/60'
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="flex-1 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {SENSORS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveId(s.id)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  s.id === activeId
                    ? 'bg-[#FF5A1F] text-white'
                    : 'border border-white/10 bg-[#0D0E12] text-[#A1A7B3] hover:text-white'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-white/8 bg-[#0D0E12] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-white">{active.name}</span>
              <span className="font-mono-num text-xs text-[#FF5A1F]">{active.size}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#C9CDD6]">{active.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. Focal Length Field-of-View Visualizer */
const FOCAL_PRESETS = [
  { mm: 16, label: '16mm 超广角', cropPct: 100, use: '宏大雪山风光、狭窄室内、建筑大透视（人物放边缘易变形）' },
  { mm: 24, label: '24mm 广角', cropPct: 78, use: '环境人像、旅行 Vlog 自拍、风景与街拍大场景' },
  { mm: 35, label: '35mm 人文黄金', cropPct: 60, use: '街拍纪实、旅行随拍、美食与日常记录，自然交代人物与环境' },
  { mm: 50, label: '50mm 标准定焦', cropPct: 44, use: '接近单眼自然透视，新手第一支大光圈“小痰盂”首选' },
  { mm: 85, label: '85mm 人像镜皇', cropPct: 28, use: '半身/特写人像神器，背景压缩感与奶油虚化极强' },
  { mm: 200, label: '200mm 长焦', cropPct: 15, use: '远距离抓拍、体育宠物、特写局部与强烈空间压缩' },
];

export const FocalLengthVisualizer: React.FC = () => {
  const [selectedMm, setSelectedMm] = useState(35);
  const current = FOCAL_PRESETS.find((f) => f.mm === selectedMm) ?? FOCAL_PRESETS[2];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#131519] p-4 sm:p-5">
      <h4 className="text-sm font-bold text-white">常见焦段取景范围对比（站在原地不动，切换焦距）</h4>
      <p className="mt-1 text-xs text-[#A1A7B3]">点击下方焦段，直观查看取景框大小与画面视角差异</p>

      <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
        <img
          src="./images/scene-landscape.jpg"
          alt="不同焦段取景范围示意"
          className="h-full w-full object-cover opacity-70"
        />
        <div
          style={{
            width: `${current.cropPct}%`,
            height: `${current.cropPct}%`,
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-[#FF5A1F] bg-[#FF5A1F]/10 shadow-[0_0_0_9999px_rgba(0,0,0,0.45)] transition-all duration-300"
        >
          <span className="font-mono-num absolute top-1.5 left-2 rounded bg-[#FF5A1F] px-1.5 py-0.5 text-[10px] font-bold text-white">
            {current.mm}mm 取景范围
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {FOCAL_PRESETS.map((f) => (
          <button
            key={f.mm}
            type="button"
            onClick={() => setSelectedMm(f.mm)}
            className={`font-mono-num rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedMm === f.mm
                ? 'bg-[#FF5A1F] text-white'
                : 'border border-white/10 bg-[#0D0E12] text-[#A1A7B3] hover:text-white'
            }`}
          >
            {f.mm}mm
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-white/8 bg-[#0D0E12] p-3 text-xs leading-relaxed text-[#D7DBE2]">
        <span className="font-bold text-[#FF5A1F]">{current.label}：</span>
        {current.use}
      </div>
    </div>
  );
};

/* 3. Brand Quick Menu Simulator (Sony Fn / Canon Q / Nikon i) */
const BRAND_QUICK_MENUS: Record<
  'sony-fn' | 'canon-q' | 'nikon-i',
  {
    title: string;
    subtitle: string;
    items: { code: string; name: string; value: string; tip: string }[];
  }
> = {
  'sony-fn': {
    title: 'Sony 索尼 Fn 快捷菜单模拟器（12 宫格）',
    subtitle: '点击屏幕上任一快捷格查看作用（新菜单机身支持在 MENU 中自定义这 12 个格子）',
    items: [
      { code: 'DRIVE', name: '拍摄模式/连拍', value: 'Hi+ 10fps', tip: '单张、连拍、自拍倒计时一键切换' },
      { code: 'AF-M', name: '对焦模式', value: 'AF-C', tip: '在 AF-S（单次）、AF-C（连续）间快速切换' },
      { code: 'AREA', name: '对焦区域', value: '跟踪:扩展点', tip: '切换广域、区、自由点或实时跟踪框' },
      { code: 'SUBJ', name: '识别目标', value: '人 / 动物 / 鸟', tip: '新世代微单可直切人眼、猫狗或飞鸟识别' },
      { code: 'ISO', name: 'ISO 感光度', value: 'AUTO (100-6400)', tip: '快速设自动 ISO 上下限或手动固定数值' },
      { code: 'MTR', name: '测光模式', value: '多重', tip: '多重测光（日常）或点测光（高反差舞台）' },
      { code: 'WB', name: '白平衡', value: 'AWB', tip: '调冷暖色调或手动设定色温 K 值' },
      { code: 'CREA', name: '创意外观', value: 'FL / VV / NT', tip: '索尼直出滤镜色彩：FL胶片感、VV鲜艳、NT中性' },
      { code: 'PP', name: '图片配置文件', value: '关 / S-Cinetone', tip: '拍照建议保持“关”；拍视频调色选 S-Log3 或 PP11' },
      { code: 'SS', name: '防抖 SteadyShot', value: '开', tip: '手持开启五轴防抖；固定上三脚架建议关掉' },
      { code: 'RAW', name: '文件格式', value: 'RAW+JPEG', tip: '决定存直出 JPEG、无损压缩 RAW 或双格式' },
      { code: 'TOUCH', name: '触摸操作', value: '跟踪/点选对焦', tip: '开关屏幕触控对焦与触控快门' },
    ],
  },
  'canon-q': {
    title: 'Canon 佳能 Q 速控菜单模拟器',
    subtitle: '按下机背“Q”按钮或点击触摸屏左上角 Q 图标呼出，点击方块查看设置细节',
    items: [
      { code: 'FMT', name: '图像画质', value: 'RAW + L', tip: '左侧切换 RAW / C-RAW（省空间）与 JPEG 大小' },
      { code: 'AF', name: '自动对焦操作', value: 'SERVO', tip: '在 ONE SHOT（单次）与 SERVO（伺服连续）间切换' },
      { code: 'METHOD', name: '自动对焦区域', value: '整个区域追踪', tip: '切换定点、扩展区域或全屏幕追踪' },
      { code: 'EYE', name: '检测被摄体', value: '人物 / 动物', tip: '开启眼睛检测与主体追踪开关' },
      { code: 'DRIVE', name: '驱动模式', value: '高速连拍+', tip: '控制单张、电子高速连拍或 2 秒/10 秒自拍' },
      { code: 'MTR', name: '测光模式', value: '评价测光', tip: '评价测光、局部测光、点测光与中央重点平均' },
      { code: 'WB', name: '白平衡', value: 'AWB 白色优先', tip: '佳能独有“氛围优先”与“白色优先”两种自动白平衡' },
      { code: 'PS', name: '照片风格', value: '人像 / 标准', tip: '佳能直出肤色核心：人像(P)、风光(L)、中性(N)' },
      { code: 'ALO', name: '自动亮度优化', value: '标准', tip: '直出自动提亮过暗阴影，拍人像皮肤更透亮' },
      { code: 'CLOG', name: 'Canon Log 设置', value: '关 (拍照关闭)', tip: '视频模式下可启用 Canon Log 3 获取高动态范围' },
    ],
  },
  'nikon-i': {
    title: 'Nikon 尼康 i 菜单模拟器（12 宫格）',
    subtitle: '按下机背右下方“i”键呼出半透明 12 格菜单，支持触屏与拨轮直接修改',
    items: [
      { code: 'QUAL', name: '图像品质', value: 'RAW+FINE*', tip: '尼康独有 NEF(RAW) 搭配 FINE* 高星级 JPEG' },
      { code: 'SIZE', name: '图像尺寸', value: 'L (24MP)', tip: '选择大中小像素尺寸（一般固定在 L）' },
      { code: 'WB', name: '白平衡', value: 'AUTO1 保留氛围', tip: 'AUTO0 白光优先、AUTO1 标准、AUTO2 保留暖光' },
      { code: 'PC', name: '优化校准', value: 'SD 标准 / PT 人像', tip: '尼康色彩配置 Picture Control，支持机身内置滤镜' },
      { code: 'AF', name: '对焦模式', value: 'AF-C', tip: '在 AF-S（静态）与 AF-C（动态）间切换' },
      { code: 'AREA', name: 'AF 区域模式', value: '3D 跟踪 / 广域', tip: '尼康经典 3D 跟踪，紧咬目标并在人/动物眼间切换' },
      { code: 'MTR', name: '测光', value: '矩阵测光', tip: '矩阵、中央重点、点测光以及保护高光的“亮部重点测光”' },
      { code: 'VR', name: '减震 (防抖)', value: '正常 / 运动', tip: '手持选“正常”，高速追随摇拍选“运动”' },
      { code: 'REL', name: '释放模式', value: '高速连拍延长', tip: '单张 S、低速 L、高速 H 与静音快门模式' },
      { code: 'SUBJ', name: 'AF 主体侦测', value: '自动 / 人物', tip: '尼康 Z 世代机身支持自动判别人物、宠物或交通工具' },
      { code: 'MON', name: '显示屏亮度', value: '0', tip: '户外反光或夜晚看片太刺眼时随时调节屏幕背光' },
      { code: 'SIL', name: '静音拍摄', value: '关', tip: '一键开启全电子静音快门（注意室内灯光可能产生频闪）' },
    ],
  },
};

export const BrandQuickMenuSim: React.FC<{ variant: 'sony-fn' | 'canon-q' | 'nikon-i' }> = ({ variant }) => {
  const data = BRAND_QUICK_MENUS[variant];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = data.items[selectedIdx] ?? data.items[0];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#131519] p-4 sm:p-5">
      <h4 className="text-sm font-bold text-white">{data.title}</h4>
      <p className="mt-1 text-xs text-[#A1A7B3]">{data.subtitle}</p>

      <div className="mt-4 rounded-xl border border-white/15 bg-[#090A0D] p-3">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {data.items.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.code + item.name}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-lg border p-2 text-left transition ${
                  active
                    ? 'border-[#FF5A1F] bg-[#FF5A1F]/18 text-white'
                    : 'border-white/10 bg-[#14171D] text-[#A1A7B3] hover:border-white/25 hover:text-white'
                }`}
              >
                <div className="font-mono-num text-[10px] font-bold text-[#FF5A1F]">{item.code}</div>
                <div className="mt-0.5 truncate text-[11px] font-semibold text-white">{item.name}</div>
                <div className="font-mono-num mt-0.5 truncate text-[10px] opacity-80">{item.value}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-white/8 bg-[#0D0E12] p-3 text-xs leading-relaxed text-[#D7DBE2]">
        <span className="font-bold text-white">{current.name}（{current.value}）：</span>
        {current.tip}
      </div>
    </div>
  );
};

/* 4. Video Frame Rate & 180-degree Shutter Calculator */
const FPS_OPTIONS = [
  { fps: 24, shutter: '1/48s 或 1/50s', use: '电影感标准帧率，轻微自然动态模糊', antiFlicker: '中国大陆 50Hz 灯光下建议设 1/50s 避免画面条纹闪烁' },
  { fps: 25, shutter: '1/50s', use: '中国大陆广播/电视与日常记录极佳选择', antiFlicker: '与国内 50Hz 交流电完美整数倍匹配，室内绝不频闪' },
  { fps: 30, shutter: '1/60s（室内可调 1/50s）', use: '网课、口播、短视频平台通用流畅帧率', antiFlicker: '国内室内 LED 灯下若发现横条纹，把快门调成 1/50s 或 1/100s' },
  { fps: 50, shutter: '1/100s', use: '流畅运动记录，剪辑进 25fps 时间线可做 2 倍慢动作', antiFlicker: '国内 50Hz 电网环境下拍慢动作的最稳帧率' },
  { fps: 60, shutter: '1/120s 或 1/125s', use: '流畅 Vlog / 运镜，放进 30fps 时间线做 2 倍升格慢动作', antiFlicker: '室内拍摄注意灯光是否频闪，必要时改 1/100s' },
  { fps: 120, shutter: '1/250s', use: '4–5 倍极度丝滑升格慢动作（水花、奔跑、产品特写）', antiFlicker: '需要充足光线，室内极易因高快门出现灯光频闪' },
];

export const VideoShutterCalc: React.FC = () => {
  const [fps, setFps] = useState(25);
  const current = FPS_OPTIONS.find((f) => f.fps === fps) ?? FPS_OPTIONS[1];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#131519] p-4 sm:p-5">
      <h4 className="text-sm font-bold text-white">视频帧率与 180° 快门速度速算器</h4>
      <p className="mt-1 text-xs text-[#A1A7B3]">选择你计划拍摄的视频帧率，立即匹配推荐快门速度</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {FPS_OPTIONS.map((item) => (
          <button
            key={item.fps}
            type="button"
            onClick={() => setFps(item.fps)}
            className={`font-mono-num rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              fps === item.fps
                ? 'bg-[#FF5A1F] text-white'
                : 'border border-white/10 bg-[#0D0E12] text-[#A1A7B3] hover:text-white'
            }`}
          >
            {item.fps} fps
          </button>
        ))}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-white/8 bg-[#0D0E12] p-3">
          <div className="text-[11px] text-[#A1A7B3]">推荐快门速度（180° 法则）</div>
          <div className="font-mono-num mt-1 text-base font-bold text-[#FF5A1F]">{current.shutter}</div>
          <p className="mt-1 text-xs text-[#C9CDD6]">{current.use}</p>
        </div>
        <div className="rounded-xl border border-white/8 bg-[#0D0E12] p-3">
          <div className="text-[11px] text-[#A1A7B3]">中国大陆 50Hz 灯光防频闪提示</div>
          <p className="mt-1 text-xs leading-relaxed text-[#D7DBE2]">{current.antiFlicker}</p>
        </div>
      </div>
    </div>
  );
};

export const InlineVisualRenderer: React.FC<{ id?: InlineVisualId }> = ({ id }) => {
  if (!id) return null;
  switch (id) {
    case 'sensor-compare':
      return <SensorSizeCompare />;
    case 'focal-length':
      return <FocalLengthVisualizer />;
    case 'camera-body':
      return <CameraBodyExplorer />;
    case 'camera-hud':
      return <CameraHudExplorer />;
    case 'exposure-sim':
      return <ExposureSimulator />;
    case 'video-shutter':
      return <VideoShutterCalc />;
    case 'sony-fn':
    case 'canon-q':
    case 'nikon-i':
      return <BrandQuickMenuSim variant={id} />;
    default:
      return null;
  }
};
