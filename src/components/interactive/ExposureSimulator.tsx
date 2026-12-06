import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, ChevronLeft, ChevronRight, RotateCcw, Sun } from 'lucide-react';

const APERTURE_STOPS = [1.4, 2.0, 2.8, 4.0, 5.6, 8.0, 11, 16];
const SHUTTER_STOPS: { label: string; sec: number }[] = [
  { label: '1/4000s', sec: 1 / 4000 },
  { label: '1/1000s', sec: 1 / 1000 },
  { label: '1/500s', sec: 1 / 500 },
  { label: '1/250s', sec: 1 / 250 },
  { label: '1/125s', sec: 1 / 125 },
  { label: '1/60s', sec: 1 / 60 },
  { label: '1/30s', sec: 1 / 30 },
  { label: '1/15s', sec: 1 / 15 },
  { label: '1/4s', sec: 1 / 4 },
];
const ISO_STOPS = [100, 200, 400, 800, 1600, 3200, 6400, 12800];

const ENVIRONMENTS = [
  { id: '14', label: '晴天户外', ev: 14, desc: '光线非常充足' },
  { id: '11', label: '阴天树荫', ev: 11, desc: '柔和自然光' },
  { id: '8', label: '室内咖啡馆', ev: 8, desc: '中等室内灯光' },
  { id: '5', label: '城市夜景', ev: 5, desc: '低照度暗光' },
];

type SimMode = 'M' | 'A' | 'S';

function closestIdx(arr: number[], target: number): number {
  let best = 0;
  let diff = Infinity;
  arr.forEach((v, i) => {
    const d = Math.abs(v - target);
    if (d < diff) {
      diff = d;
      best = i;
    }
  });
  return best;
}

export const ExposureSimulator: React.FC = () => {
  const [searchParams] = useSearchParams();

  const initF = Number(searchParams.get('f'));
  const initS = searchParams.get('s');
  const initIso = Number(searchParams.get('iso'));
  const initEnv = searchParams.get('env');

  const [mode, setMode] = useState<SimMode>('M');
  const [envEv, setEnvEv] = useState<number>(() => {
    const found = ENVIRONMENTS.find((e) => e.id === initEnv);
    return found ? found.ev : 11;
  });
  const [apIdx, setApIdx] = useState<number>(() =>
    initF > 0 ? closestIdx(APERTURE_STOPS, initF) : 2, // f/2.8
  );
  const [shIdx, setShIdx] = useState<number>(() => {
    const idx = SHUTTER_STOPS.findIndex((s) => s.label === initS);
    return idx >= 0 ? idx : 3; // 1/250s
  });
  const [isoIdx, setIsoIdx] = useState<number>(() =>
    initIso > 0 ? closestIdx(ISO_STOPS, initIso) : 0, // ISO 100
  );

  const aperture = APERTURE_STOPS[apIdx];
  const shutter = SHUTTER_STOPS[shIdx];
  const iso = ISO_STOPS[isoIdx];

  // Auto-balance shutter/aperture in A or S priority mode
  const effectiveIndices = useMemo(() => {
    let curAp = apIdx;
    let curSh = shIdx;
    const curIso = isoIdx;

    if (mode === 'A') {
      // Target EV = envEv => log2(N^2 / t) - log2(ISO/100) = envEv
      const n = APERTURE_STOPS[curAp];
      const isoVal = ISO_STOPS[curIso];
      const targetEv100 = envEv + Math.log2(isoVal / 100);
      const idealT = (n * n) / Math.pow(2, targetEv100);
      let best = 0;
      let minDiff = Infinity;
      SHUTTER_STOPS.forEach((s, i) => {
        const d = Math.abs(Math.log2(s.sec) - Math.log2(idealT));
        if (d < minDiff) {
          minDiff = d;
          best = i;
        }
      });
      curSh = best;
    } else if (mode === 'S') {
      const t = SHUTTER_STOPS[curSh].sec;
      const isoVal = ISO_STOPS[curIso];
      const targetEv100 = envEv + Math.log2(isoVal / 100);
      const idealN = Math.sqrt(t * Math.pow(2, targetEv100));
      curAp = closestIdx(APERTURE_STOPS, idealN);
    }

    return { curAp, curSh, curIso };
  }, [mode, apIdx, shIdx, isoIdx, envEv]);

  const activeAp = APERTURE_STOPS[effectiveIndices.curAp];
  const activeSh = SHUTTER_STOPS[effectiveIndices.curSh];
  const activeIso = ISO_STOPS[effectiveIndices.curIso];

  // Exposure math: positive evDelta means brighter than standard 0EV
  const cameraEv100 = Math.log2((activeAp * activeAp) / activeSh.sec) - Math.log2(activeIso / 100);
  const evDelta = Number((envEv - cameraEv100).toFixed(1));
  const clampedEv = Math.max(-3.5, Math.min(3.5, evDelta));

  // Visual simulation mappings
  const brightness = Math.max(0.18, Math.min(2.1, Math.pow(1.38, clampedEv)));
  const bgBlurPx = Math.max(0, Number((18 / Math.pow(activeAp, 1.08) - 0.5).toFixed(1)));
  const motionBlurFactor =
    activeSh.sec >= 1 / 60 ? Math.min(1, (activeSh.sec * 4) + 0.2) : activeSh.sec >= 1 / 125 ? 0.25 : 0;
  const handshakeRisk = activeSh.sec > 1 / 60;
  const noiseOpacity =
    activeIso <= 400 ? 0 : Math.min(0.46, Math.log2(activeIso / 400) * 0.085);

  // Aperture SVG inner radius ratio (smaller f-number = larger opening)
  const bladeHoleRadius = Math.max(10, Math.min(44, 52 / Math.sqrt(activeAp)));

  const diagnostic = useMemo(() => {
    const notes: string[] = [];
    if (evDelta > 1.0) notes.push('画面偏亮过曝，高光容易死白');
    else if (evDelta < -1.0) notes.push('画面偏暗欠曝，人物和暗部发黑');
    else notes.push('曝光亮度均衡准确');

    if (activeAp <= 2.8) notes.push('背景强烈虚化，主体立体感强');
    else if (activeAp >= 8) notes.push('前后景都清晰（大景深）');
    else notes.push('中等景深，背景适度柔和');

    if (activeSh.sec <= 1 / 500) notes.push('高速快门完全冻结行驶物体');
    else if (activeSh.sec >= 1 / 30) notes.push('慢速快门拉出动态拖影（手持易抖，建议上三脚架）');
    else notes.push('常规安全快门');

    if (activeIso >= 3200) notes.push('高感光度出现明显数字噪点颗粒');
    return notes;
  }, [evDelta, activeAp, activeSh.sec, activeIso]);

  const resetDefaults = () => {
    setMode('M');
    setEnvEv(11);
    setApIdx(2);
    setShIdx(3);
    setIsoIdx(0);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#131519] overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 px-4 py-3 sm:px-5">
        <div>
          <h3 className="text-sm font-bold text-white sm:text-base">
            摄影三要素实时参数模拟器
          </h3>
          <p className="text-xs text-[#A1A7B3]">
            拖动光圈、快门与 ISO，即时观察曝光、背景虚化、运动拖影与噪点变化
          </p>
        </div>
        <button
          type="button"
          onClick={resetDefaults}
          className="flex h-9 items-center gap-1.5 rounded-xl border border-white/12 bg-[#1B1E24] px-3 text-xs font-medium text-[#A1A7B3] hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>重置</span>
        </button>
      </div>

      {/* Live Simulated Viewfinder Canvas */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
        {/* Background Layer (Affected by Exposure + Aperture Blur) */}
        <img
          src="./images/sim-bg.jpg"
          alt="模拟城市黄昏背景"
          style={{
            filter: `brightness(${brightness}) blur(${bgBlurPx}px)`,
            transform: 'scale(1.08)',
          }}
          className="h-full w-full object-cover transition-[filter] duration-150"
        />

        {/* Moving Cyclist/Tram Element (Affected by Shutter Motion Blur + Exposure) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[22%] flex items-center justify-end pr-[12%]"
          style={{ filter: `brightness(${brightness})` }}
        >
          <div className="relative flex items-center">
            {motionBlurFactor > 0 && (
              <>
                <div
                  className="h-7 w-20 rounded-full bg-amber-400/35 blur-md -mr-14 transition-opacity"
                  style={{ opacity: motionBlurFactor }}
                />
                <div
                  className="h-5 w-14 rounded-full bg-white/30 blur-sm -mr-10 transition-opacity"
                  style={{ opacity: motionBlurFactor * 0.9 }}
                />
              </>
            )}
            <svg
              viewBox="0 0 120 70"
              className="h-14 w-24 sm:h-16 sm:w-28 drop-shadow-lg"
              style={{
                filter: motionBlurFactor > 0 ? `blur(${motionBlurFactor * 5}px)` : 'none',
              }}
            >
              {/* Crisp Rider Silhouette */}
              <circle cx="30" cy="50" r="14" fill="none" stroke="#F4F5F7" strokeWidth="3.5" />
              <circle cx="88" cy="50" r="14" fill="none" stroke="#F4F5F7" strokeWidth="3.5" />
              <path d="M30,50 L54,28 L76,28 L88,50 M54,28 L60,50 L30,50" fill="none" stroke="#FF5A1F" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="62" cy="14" r="6" fill="#F4F5F7" />
              <path d="M62,20 L54,32 L72,34" fill="none" stroke="#F4F5F7" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Foreground Focused Subject (Sharp plane unless handshake) */}
        <div
          className="pointer-events-none absolute bottom-0 left-[8%] sm:left-[12%]"
          style={{
            filter: `brightness(${brightness}) ${handshakeRisk ? 'blur(1.2px)' : ''}`,
          }}
        >
          <svg viewBox="0 0 160 190" className="h-36 w-32 sm:h-48 sm:w-40 drop-shadow-2xl">
            <defs>
              <linearGradient id="fgPerson" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#262A34" />
                <stop offset="100%" stopColor="#12141A" />
              </linearGradient>
            </defs>
            {/* Shoulders & Coat */}
            <path d="M18,190 C20,132 45,112 80,112 C115,112 140,132 142,190 Z" fill="url(#fgPerson)" stroke="#FF5A1F" strokeWidth="1.2" strokeOpacity="0.45" />
            {/* Head */}
            <circle cx="80" cy="70" r="28" fill="#1F232C" stroke="#FFE4C4" strokeWidth="1.2" strokeOpacity="0.4" />
            {/* Hair Rim Highlight */}
            <path d="M52,68 C52,42 74,34 94,40 C106,44 110,56 108,68" fill="none" stroke="#FFA86B" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
            {/* Camera held in hand */}
            <rect x="64" y="128" width="32" height="22" rx="4" fill="#0A0B0D" stroke="#A1A7B3" strokeWidth="1.5" />
            <circle cx="80" cy="139" r="7" fill="#1C2029" stroke="#FF5A1F" strokeWidth="1.5" />
          </svg>
        </div>

        {/* High-ISO Film/Digital Grain Overlay */}
        {noiseOpacity > 0 && (
          <div
            className="pointer-events-none absolute inset-0 mix-blend-overlay"
            style={{
              opacity: noiseOpacity,
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
          />
        )}

        {/* Top-Left Live Aperture Blade Indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-2 rounded-xl border border-white/15 bg-black/70 px-2.5 py-1.5 backdrop-blur-md">
          <svg viewBox="0 0 100 100" className="h-7 w-7">
            <circle cx="50" cy="50" r="46" fill="#14161A" stroke="#535B6B" strokeWidth="3" />
            <circle cx="50" cy="50" r={bladeHoleRadius} fill="#0A0B0D" stroke="#FF5A1F" strokeWidth="2.5" />
          </svg>
          <div className="text-[11px] leading-tight">
            <div className="font-mono-num font-bold text-white">f/{activeAp}</div>
            <div className="text-[10px] text-[#A1A7B3]">虚化 {bgBlurPx}px</div>
          </div>
        </div>

        {/* Top-Right Exposure Meter Readout */}
        <div className="absolute top-3 right-3 rounded-xl border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#A1A7B3]">测光表</span>
            <span
              className={`font-mono-num font-bold ${
                Math.abs(evDelta) <= 0.7
                  ? 'text-emerald-400'
                  : evDelta > 0.7
                  ? 'text-amber-300'
                  : 'text-sky-300'
              }`}
            >
              {evDelta > 0 ? `+${evDelta}` : evDelta} EV
            </span>
          </div>
          <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full w-2 rounded-full bg-[#FF5A1F] transition-all duration-150"
              style={{
                marginLeft: `${Math.max(0, Math.min(92, ((clampedEv + 3.5) / 7) * 92))}%`,
              }}
            />
          </div>
        </div>

        {/* Handshake Alert */}
        {handshakeRisk && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-black/80 px-2.5 py-1 text-[11px] text-amber-300 backdrop-blur-md">
            <AlertCircle className="h-3.5 w-3.5" />
            <span>快门慢于 1/60s · 手持易抖</span>
          </div>
        )}
      </div>

      {/* Mode & Lighting Environment Bar */}
      <div className="grid gap-3 border-t border-white/8 bg-[#0E1014] p-4 sm:grid-cols-2">
        <div>
          <span className="mb-1.5 block text-[11px] font-medium text-[#A1A7B3]">
            曝光模式联动
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'M' as SimMode, label: 'M 全手动' },
              { id: 'A' as SimMode, label: 'A 光圈优先' },
              { id: 'S' as SimMode, label: 'S 快门优先' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`h-9 rounded-lg text-xs font-semibold transition ${
                  mode === m.id
                    ? 'bg-[#FF5A1F] text-white'
                    : 'border border-white/10 bg-[#171A20] text-[#A1A7B3] hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="mb-1.5 flex items-center gap-1 text-[11px] font-medium text-[#A1A7B3]">
            <Sun className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <span>模拟现场光线</span>
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {ENVIRONMENTS.map((env) => (
              <button
                key={env.id}
                type="button"
                onClick={() => setEnvEv(env.ev)}
                className={`h-9 rounded-lg px-1 text-[11px] font-medium transition ${
                  envEv === env.ev
                    ? 'border border-[#FF5A1F] bg-[#FF5A1F]/18 text-white'
                    : 'border border-white/10 bg-[#171A20] text-[#A1A7B3] hover:text-white'
                }`}
              >
                {env.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sliders + Steppers */}
      <div className="space-y-4 border-t border-white/8 p-4 sm:p-5">
        {/* Aperture */}
        <div className={mode === 'S' ? 'opacity-60' : ''}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-white">
              光圈 Aperture {mode === 'S' && <span className="text-[11px] font-normal text-[#FF5A1F]">(S档自动匹配)</span>}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={mode === 'S' || effectiveIndices.curAp === 0}
                onClick={() => setApIdx((i) => Math.max(0, i - 1))}
                aria-label="开大光圈"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#1B1E24] text-white disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-num min-w-[60px] text-center text-sm font-bold text-[#FF5A1F]">
                f/{activeAp}
              </span>
              <button
                type="button"
                disabled={mode === 'S' || effectiveIndices.curAp === APERTURE_STOPS.length - 1}
                onClick={() => setApIdx((i) => Math.min(APERTURE_STOPS.length - 1, i + 1))}
                aria-label="缩小光圈"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#1B1E24] text-white disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={APERTURE_STOPS.length - 1}
            value={effectiveIndices.curAp}
            disabled={mode === 'S'}
            onChange={(e) => setApIdx(Number(e.target.value))}
            aria-label="调整光圈数值"
            className="w-full accent-[#FF5A1F] cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[10px] text-[#6C727F]">
            <span>f/1.4 大光圈 (进光多 · 背景很虚)</span>
            <span>f/16 小光圈 (进光少 · 全景清晰)</span>
          </div>
        </div>

        {/* Shutter Speed */}
        <div className={mode === 'A' ? 'opacity-60' : ''}>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-white">
              快门速度 Shutter {mode === 'A' && <span className="text-[11px] font-normal text-[#FF5A1F]">(A档自动匹配)</span>}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={mode === 'A' || effectiveIndices.curSh === 0}
                onClick={() => setShIdx((i) => Math.max(0, i - 1))}
                aria-label="加快快门"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#1B1E24] text-white disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-num min-w-[74px] text-center text-sm font-bold text-[#FF5A1F]">
                {activeSh.label}
              </span>
              <button
                type="button"
                disabled={mode === 'A' || effectiveIndices.curSh === SHUTTER_STOPS.length - 1}
                onClick={() => setShIdx((i) => Math.min(SHUTTER_STOPS.length - 1, i + 1))}
                aria-label="放慢快门"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#1B1E24] text-white disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={SHUTTER_STOPS.length - 1}
            value={effectiveIndices.curSh}
            disabled={mode === 'A'}
            onChange={(e) => setShIdx(Number(e.target.value))}
            aria-label="调整快门速度"
            className="w-full accent-[#FF5A1F] cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[10px] text-[#6C727F]">
            <span>1/4000s 极高速 (冻结骑行者)</span>
            <span>1/4s 慢门 (动态拖影)</span>
          </div>
        </div>

        {/* ISO */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-white">感光度 ISO</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={isoIdx === 0}
                onClick={() => setIsoIdx((i) => Math.max(0, i - 1))}
                aria-label="降低ISO"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#1B1E24] text-white disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-num min-w-[68px] text-center text-sm font-bold text-[#FF5A1F]">
                ISO {activeIso}
              </span>
              <button
                type="button"
                disabled={isoIdx === ISO_STOPS.length - 1}
                onClick={() => setIsoIdx((i) => Math.min(ISO_STOPS.length - 1, i + 1))}
                aria-label="提高ISO"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#1B1E24] text-white disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={ISO_STOPS.length - 1}
            value={isoIdx}
            onChange={(e) => setIsoIdx(Number(e.target.value))}
            aria-label="调整ISO感光度"
            className="w-full accent-[#FF5A1F] cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[10px] text-[#6C727F]">
            <span>ISO 100 画质最纯净</span>
            <span>ISO 12800 极亮但噪点多</span>
          </div>
        </div>

        {/* Live Diagnostic Summary */}
        <div className="rounded-xl border border-white/10 bg-[#0D0E12] p-3.5">
          <div className="mb-1.5 text-[11px] font-semibold text-[#A1A7B3]">当前画面诊断</div>
          <ul className="space-y-1">
            {diagnostic.map((line, i) => (
              <li key={i} className="flex items-center gap-2 text-xs text-[#E6E8EC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
