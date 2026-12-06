import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, Check, Info, Sliders } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

interface ScenePreset {
  id: string;
  label: string;
  isVideo?: boolean;
  simEnv: string;
  simF: string;
  simS: string;
  simIso: string;
  mode: string;
  aperture: string;
  shutter: string;
  iso: string;
  afMode: string;
  afArea: string;
  metering: string;
  extra: string;
  reason: string;
  adjustTips: string[];
}

type LightCondition = 'bright' | 'indoor' | 'night';

const SCENES: { id: string; label: string }[] = [
  { id: 'portrait', label: '拍摄人像' },
  { id: 'landscape', label: '拍摄风景' },
  { id: 'pet', label: '拍摄宠物' },
  { id: 'sport', label: '拍摄运动' },
  { id: 'night', label: '拍摄夜景' },
  { id: 'stilllife', label: '静物/美食' },
  { id: 'vlog', label: '日常 Vlog 视频' },
  { id: 'interview', label: '人物采访视频' },
];

const LIGHTS: { id: LightCondition; label: string }[] = [
  { id: 'bright', label: '明亮户外' },
  { id: 'indoor', label: '室内普通光' },
  { id: 'night', label: '夜晚暗光' },
];

function buildRecommendation(sceneId: string, light: LightCondition): ScenePreset {
  const isoByLight =
    light === 'bright' ? 'ISO 100–200' : light === 'indoor' ? 'ISO 800–1600' : 'ISO 3200–6400';
  const simIso = light === 'bright' ? '100' : light === 'indoor' ? '800' : '3200';
  const simEnv = light === 'bright' ? '14' : light === 'indoor' ? '8' : '5';

  switch (sceneId) {
    case 'portrait':
      return {
        id: 'portrait',
        label: '人像拍摄',
        simEnv,
        simF: '2',
        simS: light === 'night' ? '1/125s' : '1/500s',
        simIso,
        mode: 'A / Av 光圈优先',
        aperture: 'f/1.8 – f/2.8',
        shutter: light === 'night' ? '不低于 1/125s' : '自动（通常 1/250s–1/1000s）',
        iso: isoByLight,
        afMode: 'AF-C / Servo（连续自动对焦）',
        afArea: '广域/区域 + 人眼识别开启',
        metering: '多重 / 评价测光（逆光加 +0.3~+0.7EV）',
        extra: '单张或低速连拍 · 3:2 RAW+JPEG',
        reason: '使用光圈优先锁定大光圈虚化背景，配合连续眼部追踪确保模特轻微晃动时眼睛依然锐利。',
        adjustTips: [
          '如果是多人合影，把光圈收到 f/4–f/5.6，避免后排的人脸模糊。',
          '大太阳下 f/1.8 太亮导致快门闪红报警时，确认开启电子静音快门或装 ND 减光镜。',
        ],
      };
    case 'landscape':
      return {
        id: 'landscape',
        label: '风景拍摄',
        simEnv,
        simF: '8',
        simS: light === 'night' ? '1/4s' : '1/125s',
        simIso: light === 'night' ? '100' : simIso,
        mode: 'A / Av 光圈优先（夜景长曝用 M 档）',
        aperture: 'f/8 – f/11',
        shutter: light === 'night' ? '上三脚架 2"–15" 慢门' : '自动（约 1/60s–1/250s）',
        iso: light === 'night' ? 'ISO 100（配合三脚架）' : 'ISO 100–400',
        afMode: 'AF-S / One Shot（单次对焦）',
        afArea: '单点对焦（对在画面下三分之一景物）',
        metering: '多重测光（日出日落建议 -0.3~-0.7EV 保天空高光）',
        extra: '务必拍 RAW 格式，关闭三脚架上的防抖',
        reason: 'f/8 左右是绝大多数镜头的最佳画质甜区，能让前景石头到远方雪山全部清晰。',
        adjustTips: [
          '逆光拍日出不要盯着太阳看曝光，看着天空别过曝，回家用 RAW 提亮暗部。',
          '有强风或快门低于 1/30s 时，务必用三脚架并开 2 秒自拍延时防止按快门手抖。',
        ],
      };
    case 'pet':
      return {
        id: 'pet',
        label: '宠物抓拍',
        simEnv,
        simF: '2.8',
        simS: '1/1000s',
        simIso,
        mode: 'S / Tv 快门优先（或 M 档配自动 ISO）',
        aperture: '相机自动（优先大光圈 f/2–f/4）',
        shutter: light === 'bright' ? '1/1000s – 1/2000s' : '1/500s 以上',
        iso: 'AUTO ISO（上限设 6400）',
        afMode: 'AF-C / Servo 连续对焦',
        afArea: '广域追踪 + 动物眼部识别',
        metering: '多重测光（黑猫/黑狗建议 -0.7EV，白猫建议 +0.7EV）',
        extra: '高速连拍 Hi + 蹲低到宠物视线高度',
        reason: '猫狗奔跑和甩头速度极快，必须先用高速快门保住不糊，再用动物眼部识别紧紧咬住焦点。',
        adjustTips: [
          '如果宠物只是安静趴着晒太阳，快门降到 1/250s 就能换来更纯净的低 ISO 画质。',
          '给纯黑毛发宠物拍照时相机容易自动提亮成灰狗，记得减曝光补偿。',
        ],
      };
    case 'sport':
      return {
        id: 'sport',
        label: '运动抓拍',
        simEnv,
        simF: '4',
        simS: '1/1000s',
        simIso,
        mode: 'S / Tv 快门优先',
        aperture: '相机自动（大光圈为主）',
        shutter: '1/1000s – 1/2000s',
        iso: 'AUTO ISO（室内体育馆可允许到 6400）',
        afMode: 'AF-C / Servo 连续对焦',
        afArea: '区域对焦 + 实时追踪',
        metering: '多重 / 评价测光',
        extra: '高速连拍 + 机械快门（避免高速横移果冻变形）',
        reason: '运动摄影第一原则是“拍清楚瞬间”，1/1000s 以上才能凝固球类飞行与运动员跳跃姿态。',
        adjustTips: [
          '如果想拍出赛车/骑行的速度动感，可以切换成“摇拍”：快门降到 1/60s，镜头跟着车同步平移。',
        ],
      };
    case 'night':
      return {
        id: 'night',
        label: '夜景摄影',
        simEnv: '5',
        simF: light === 'night' ? '8' : '2',
        simS: '1/4s',
        simIso: '200',
        mode: 'M 全手动（有脚架）或 A 档大光圈（手持）',
        aperture: '手持 f/1.8–f/2.8 · 脚架车轨 f/8–f/11',
        shutter: '手持 1/60s 以上 · 脚架车轨 4"–15"',
        iso: '脚架固定 ISO 100 · 手持 ISO 1600–3200',
        afMode: 'AF-S（暗光若拉风箱可改 MF 手动对焦）',
        afArea: '单点对焦（对在有灯光的建筑边缘）',
        metering: '多重测光（-0.7EV 让夜空更深邃）',
        extra: '三脚架拍摄请关防抖 + 开 2 秒延时快门',
        reason: '拍夜景要么靠大光圈+高 ISO 手持抢拍，要么靠三脚架小光圈+低 ISO 慢门拉出丝滑车轨与星芒。',
        adjustTips: [
          '千万别在纯黑天空上对焦，要找远处亮着的招牌或大楼轮廓对焦。',
        ],
      };
    case 'stilllife':
      return {
        id: 'stilllife',
        label: '静物与美食',
        simEnv,
        simF: '2.8',
        simS: '1/125s',
        simIso,
        mode: 'A / Av 光圈优先',
        aperture: 'f/2.8 – f/4（全桌俯拍用 f/5.6）',
        shutter: '自动（保持 1/100s 以上防手抖）',
        iso: light === 'bright' ? 'ISO 100–200' : 'ISO 400–800',
        afMode: 'AF-S 单次对焦',
        afArea: '单点对焦（精准点在食物最近一侧边缘）',
        metering: '多重测光（暗调高级感可减 -0.7EV）',
        extra: '靠窗侧逆光拍更有立体质感，避免手机或头顶灯光直射',
        reason: '美食与产品不需要 f/1.4 把整盘菜虚得只剩一颗豆子，f/2.8–f/4 既能虚化杂乱桌面，又能让主体看清纹理。',
        adjustTips: [
          '用 50mm 或 85mm 稍微退后一点拍，食物透视不会变形，画面显得更高级。',
        ],
      };
    case 'vlog':
      return {
        id: 'vlog',
        label: '日常 Vlog 视频',
        isVideo: true,
        simEnv,
        simF: '2.8',
        simS: '1/60s',
        simIso,
        mode: '视频 M 档或视频光圈优先',
        aperture: 'f/2.8 – f/4（边走边拍防止焦点丢）',
        shutter: '1/50s（25fps）或 1/60s（30fps）',
        iso: light === 'bright' ? 'ISO 100–200（户外需 ND 镜）' : isoByLight,
        afMode: 'AF-C 连续视频对焦',
        afArea: '广域 + 人脸/人眼识别（产品展示开启优先对焦）',
        metering: '多重测光 + 锁定白平衡（避免走动画面忽冷忽暖）',
        extra: '4K 25fps/30fps · 开启电子+机身防抖 · 外接领夹/指向麦',
        reason: '视频需要遵守 180° 快门法则（快门速度 ≈ 帧率倒数的两倍），动作才像电影般自然顺滑。',
        adjustTips: [
          '中国大陆室内日光灯/LED 屏在 50Hz 电网下，选 25fps + 1/50s 或 50fps + 1/100s 最不容易出现画面频闪条纹！',
        ],
      };
    default:
      return {
        id: 'interview',
        label: '人物采访视频',
        isVideo: true,
        simEnv,
        simF: '2.8',
        simS: '1/60s',
        simIso,
        mode: '视频 M 手动档',
        aperture: 'f/2.0 – f/2.8',
        shutter: '1/50s（25fps）',
        iso: '固定较低 ISO（如 ISO 100–800 保持统一噪点）',
        afMode: 'AF-C 连续对焦（放慢对焦切换速度显得自然）',
        afArea: '区域 / 人眼识别锁定受访者',
        metering: '手动锁定 K 值白平衡（如 5200K）与固定曝光',
        extra: '务必用三脚架 + 无线领夹麦 + 耳机监听收音',
        reason: '采访镜头是固定机位长时间录制，曝光和色温必须全程手动锁死，否则人物动一下背景就会一亮一暗。',
        adjustTips: [
          '收音音量表保持在 -12dB 到 -6dB 之间跳动最安全，绝对不能顶满变红破音。',
        ],
      };
  }
}

export const SceneAssistant: React.FC = () => {
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useLearningStore();
  const [sceneId, setSceneId] = useState<string>('portrait');
  const [light, setLight] = useState<LightCondition>('bright');

  const rec = useMemo(() => buildRecommendation(sceneId, light), [sceneId, light]);
  const recipeId = `recipe-${sceneId}-${light}`;
  const saved = isBookmarked(recipeId);

  const handleSaveRecipe = () => {
    toggleBookmark({
      id: recipeId,
      kind: 'recipe',
      title: `${rec.label}（${LIGHTS.find((l) => l.id === light)?.label}）`,
      subtitle: '场景参数助手配方',
      path: '/labs/assistant',
      paramsSummary: `${rec.mode} | ${rec.aperture} | ${rec.shutter} | ${rec.iso}`,
    });
  };

  const handleTryInSim = () => {
    navigate(
      `/labs/simulator?f=${encodeURIComponent(rec.simF)}&s=${encodeURIComponent(rec.simS)}&iso=${encodeURIComponent(rec.simIso)}&env=${encodeURIComponent(rec.simEnv)}`,
    );
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#131519] overflow-hidden">
      <div className="border-b border-white/8 px-4 py-3 sm:px-5">
        <h3 className="text-sm font-bold text-white sm:text-base">
          拍摄场景参数助手
        </h3>
        <p className="text-xs text-[#A1A7B3]">
          选择你要拍的题材和现场光线，立即生成初学者参数起点与调整逻辑
        </p>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* Scene Selector */}
        <div>
          <span className="mb-2 block text-[11px] font-semibold text-[#A1A7B3]">
            1. 选择拍摄场景
          </span>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SCENES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSceneId(s.id)}
                className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                  sceneId === s.id
                    ? 'bg-[#FF5A1F] text-white'
                    : 'border border-white/10 bg-[#0D0E12] text-[#C9CDD6] hover:border-white/25'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lighting Selector */}
        <div>
          <span className="mb-2 block text-[11px] font-semibold text-[#A1A7B3]">
            2. 选择现场光线
          </span>
          <div className="grid grid-cols-3 gap-2">
            {LIGHTS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLight(l.id)}
                className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                  light === l.id
                    ? 'border border-[#FF5A1F] bg-[#FF5A1F]/16 text-white'
                    : 'border border-white/10 bg-[#0D0E12] text-[#A1A7B3] hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Result Card */}
        <div className="rounded-2xl border border-white/12 bg-[#0A0B0D] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-white">
              {rec.label} · 推荐参数起点
            </h4>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSaveRecipe}
                className={`flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                  saved
                    ? 'border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF5A1F]'
                    : 'border-white/15 bg-[#15181E] text-white hover:border-white/30'
                }`}
              >
                {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                <span>{saved ? '已收藏配方' : '收藏参数'}</span>
              </button>
              <button
                type="button"
                onClick={handleTryInSim}
                className="flex h-9 items-center gap-1.5 rounded-xl bg-[#FF5A1F] px-3 text-xs font-semibold text-white transition hover:bg-[#FF6F3B]"
              >
                <Sliders className="h-3.5 w-3.5" />
                <span>去模拟器试拍</span>
              </button>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              { k: '曝光模式', v: rec.mode },
              { k: '光圈 Aperture', v: rec.aperture },
              { k: '快门 Shutter', v: rec.shutter },
              { k: '感光度 ISO', v: rec.iso },
              { k: '对焦模式', v: rec.afMode },
              { k: '对焦区域', v: rec.afArea },
              { k: '测光建议', v: rec.metering },
              { k: '附加要点', v: rec.extra },
            ].map((row) => (
              <div key={row.k} className="rounded-xl border border-white/8 bg-[#131519] px-3.5 py-2.5">
                <div className="text-[11px] text-[#A1A7B3]">{row.k}</div>
                <div className="font-mono-num mt-0.5 text-xs font-semibold text-white">
                  {row.v}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="rounded-xl border border-white/8 bg-[#131519] p-3 text-xs leading-relaxed text-[#D7DBE2]">
              <span className="font-semibold text-[#FF5A1F]">为什么这样设置：</span>
              {rec.reason}
            </div>
            <div className="rounded-xl border border-white/8 bg-[#131519] p-3 text-xs leading-relaxed text-[#C9CDD6]">
              <div className="mb-1 font-semibold text-white">现场微调技巧：</div>
              <ul className="space-y-1">
                {rec.adjustTips.map((t, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#FF5A1F]">•</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-3 py-2.5 text-[11px] leading-relaxed text-amber-200/90">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span>
              重要提醒：以上数值是帮助初学者快速上手的<strong>参考起点</strong>，实际拍摄时请务必根据现场光线强弱、你的镜头最大光圈和画面直方图/预览亮度灵活微调。
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
