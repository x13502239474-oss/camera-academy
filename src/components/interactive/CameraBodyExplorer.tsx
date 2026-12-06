import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Eye, MapPin, ZoomIn, ZoomOut } from 'lucide-react';

type BodyView = 'top' | 'back' | 'front' | 'side';

export interface CameraPart {
  id: string;
  num: string;
  name: string;
  view: BodyView;
  x: number; // 0..400 SVG coordinate
  y: number; // 0..240 SVG coordinate
  where: string;
  appearance: string;
  functionDesc: string;
  whenToUse: string;
  mistake: string;
}

export const CAMERA_PARTS: CameraPart[] = [
  {
    id: 'shutter-btn',
    num: '01',
    name: '快门按钮',
    view: 'top',
    x: 312,
    y: 162,
    where: '机身右前方手柄顶部斜坡处，右手食指自然搭放的位置。',
    appearance: '圆形金属按钮，中央微凹或光滑，外圈通常套着电源拨杆。',
    functionDesc: '采用“两段式”设计：半按触发自动对焦和测光，完全按下完成拍照（或视频模式中部分机型可设开始/停止录制）。',
    whenToUse: '每一张照片拍摄时都需要先半按对焦、确认合焦提示后再全按。',
    mistake: '直接一脚油门式“猛按到底”，相机来不及对焦或手腕用力过猛导致画面抖动模糊。',
  },
  {
    id: 'power-switch',
    num: '02',
    name: '电源开关',
    view: 'top',
    x: 334,
    y: 146,
    where: '大多数微单位于快门按钮外圈拨杆或机身顶部右侧；部分机型在模式转盘旁。',
    appearance: '标有 ON / OFF 字样的拨杆开关。',
    functionDesc: '控制相机供电开启与关闭；关机时部分微单会自动抖动传感器除尘或闭合机械快门帘（部分机型支持）。',
    whenToUse: '开始拍摄前开机；更换镜头、拔插存储卡与电池前务必先关机。',
    mistake: '不关机直接拔电池或换镜头，可能导致正在写入的照片损坏或传感器吸附灰尘。',
  },
  {
    id: 'mode-dial',
    num: '03',
    name: '模式转盘',
    view: 'top',
    x: 266,
    y: 92,
    where: '机身顶部右侧（或部分复古/入门机型在左肩），取景器右侧附近。',
    appearance: '刻有 AUTO、P、A(Av)、S(Tv)、M、视频图标及 C1/C2 等字样的圆形转盘。',
    functionDesc: '切换相机的曝光控制方式：全自动、光圈优先、快门优先、全手动或视频档位。',
    whenToUse: '根据拍摄题材切换曝光逻辑，例如拍人像拧到 A/Av，拍运动拧到 S/Tv。',
    mistake: '转盘被背包蹭歪到 M 档或 B 门却没察觉，导致拍出来全黑或全白。',
  },
  {
    id: 'front-dial',
    num: '04',
    name: '前拨轮',
    view: 'top',
    x: 332,
    y: 192,
    where: '右手手柄正前方、快门按钮下方（食指可轻松拨动）。',
    appearance: '横向半埋入机身外壳的锯齿滚轮。',
    functionDesc: '快速调整核心曝光参数之一（如 A 档调光圈，或 M 档分别配合后拨轮调光圈和快门）。',
    whenToUse: '拍摄时眼睛不用离开取景器，用食指盲操调整光圈或快门速度。',
    mistake: '无意中碰动前拨轮导致光圈从 f/2.8 变成 f/16，却不知道为什么画面突然变暗或变糊。',
  },
  {
    id: 'rear-dial',
    num: '05',
    name: '后拨轮',
    view: 'back',
    x: 318,
    y: 66,
    where: '机身背面右上方，右手大拇指自然悬停的区域。',
    appearance: '贴合机背边缘的锯齿滚轮（部分机型嵌入在背肩或方向转盘外圈）。',
    functionDesc: '与前拨轮分工控制第二个主要曝光参数（如快门速度、ISO 或菜单快速翻页）。',
    whenToUse: '在 M 手动模式下与前拨轮协同，单手一秒内同时调光圈和快门。',
    mistake: '不知道前后拨轮可以自定义互换方向与功能，导致操作非常别扭。',
  },
  {
    id: 'ev-dial',
    num: '06',
    name: '曝光补偿拨轮',
    view: 'top',
    x: 356,
    y: 92,
    where: '机身顶部最右侧边缘（部分佳能/尼康机型由自定义拨轮或按钮+拨轮代替）。',
    appearance: '标有 -3..0..+3 刻度的独立小转盘，通常带有防误触锁定键。',
    functionDesc: '在 P / A / S 半自动模式下，告诉相机“比你自动判断的再亮一点（+）或再暗一点（-）”。',
    whenToUse: '拍雪景/白衣服容易灰暗时往 + 拨；拍暗调静物或夜景怕过曝时往 - 拨。',
    mistake: '拍完强逆光人像加了 +1.7EV 忘记归零，第二天拍正常风景全照片惨白过曝。',
  },
  {
    id: 'iso-btn',
    num: '07',
    name: 'ISO 按钮',
    view: 'back',
    x: 312,
    y: 162,
    where: '常见于机背方向转盘右侧、机顶快门旁或专用快捷键区。',
    appearance: '印有 ISO 字符的小圆形按钮（部分机型集成在后转盘右键）。',
    functionDesc: '调出感光度设置界面，切换 AUTO 自动 ISO 或手动指定 ISO 100–12800+。',
    whenToUse: '进入室内/夜晚光线不足，或需要锁定最低 ISO 100 拍高清风景时。',
    mistake: '白天强光下依然锁死 ISO 6400 没改回来，导致晴天照片满屏粗糙噪点。',
  },
  {
    id: 'menu-btn',
    num: '08',
    name: 'MENU 菜单按钮',
    view: 'back',
    x: 96,
    y: 56,
    where: '机身背面左上方（通常在屏幕左上角上方或取景器左侧）。',
    appearance: '印有 MENU 字样的矩形或圆形物理按钮。',
    functionDesc: '打开相机的系统总菜单，设置照片格式、对焦逻辑、视频编码、格式化、日期和自定义按键。',
    whenToUse: '拍摄前做全局配置、格式化存储卡或调整不常用的深层功能。',
    mistake: '拍摄现场一想改个光圈或白平衡就进 MENU 翻半天，其实用 Fn / Q / i 快捷菜单 2 秒就能搞定。',
  },
  {
    id: 'disp-btn',
    num: '09',
    name: 'DISP 显示按钮',
    view: 'back',
    x: 274,
    y: 148,
    where: '机背方向盘上方键或附近独立按键（部分品牌标为 INFO）。',
    appearance: '印有 DISP 或 INFO 字样的按钮。',
    functionDesc: '循环切换屏幕/取景器显示的辅助信息：标准参数、纯画面无字、直方图、电子水平仪等。',
    whenToUse: '拍建筑风景想看水平仪、逆光怕过曝想看直方图，或只想干净构图时。',
    mistake: '不小心按到 DISP 把所有参数全隐藏了，以为相机坏了显示不出快门和光圈。',
  },
  {
    id: 'play-btn',
    num: '10',
    name: '回放按钮',
    view: 'back',
    x: 256,
    y: 198,
    where: '机身背面下方或左下方，靠近大拇指可触及的底部区域。',
    appearance: '印有三角形播放图标 ▶ 的按钮。',
    functionDesc: '进入照片/视频回看模式，配合拨轮放大检查眼睛是否合焦、曝光是否过曝。',
    whenToUse: '拍完重要几张照片后，立即回放并放大 100% 检查焦点是否清晰。',
    mistake: '回看时只看小屏幕觉得“好清晰”，回家电脑放大才发现焦点跑到了背景耳朵上。',
  },
  {
    id: 'delete-btn',
    num: '11',
    name: '删除按钮',
    view: 'back',
    x: 342,
    y: 204,
    where: '机身背面右下角（部分机型在回放状态下兼具自定义/C4功能）。',
    appearance: '印有垃圾桶图标的按钮。',
    functionDesc: '在回放模式下删除当前不需要的废片；拍摄模式下部分品牌将其复用为自定义快捷键。',
    whenToUse: '确定闭眼、严重模糊的废片当场删除以节省存储卡空间（注意重要拍摄建议回家电脑筛选）。',
    mistake: '在野外边走边删几十张照片时误点“全部删除”，导致未备份的珍贵素材丢失。',
  },
  {
    id: 'af-area-btn',
    num: '12',
    name: '对焦区域选择按钮',
    view: 'back',
    x: 332,
    y: 102,
    where: '机背右上方 AF-ON 附近，或通过 Fn / Q / i 快捷菜单及自定义键调用。',
    appearance: '印有虚线方框加十字准星图标，或标注 AF-ON / Focus Area。',
    functionDesc: '切换相机在画面中“盯住哪里”：单点小框、局部区域、广域全屏或追踪框。',
    whenToUse: '拍静物细节换“单点”，拍乱跑的宠物/小孩换“广域+追踪”。',
    mistake: '永远放在“广域全屏”，结果相机自作主张把焦点锁在前景路人或树枝上，主角反而糊了。',
  },
  {
    id: 'dpad-joystick',
    num: '13',
    name: '方向键与对焦摇杆',
    view: 'back',
    x: 280,
    y: 112,
    where: '机背右侧取景器下方，拇指最顺手的位置（摇杆在十字键上方）。',
    appearance: '小型凸起多向摇杆 + 四向环形方向转盘（中央为确认 OK/SET 键）。',
    functionDesc: '直接上下左右挪动对焦点位置；在菜单中移动光标与确认选项。',
    whenToUse: '把主角放在画面三分线位置时，用摇杆把对焦框精准移到主角眼睛上。',
    mistake: '不知道摇杆可以“垂直按下去”一键把跑偏的对焦点快速居中回位。',
  },
  {
    id: 'evf',
    num: '14',
    name: '电子取景器 (EVF)',
    view: 'back',
    x: 196,
    y: 52,
    where: '机背顶部中央（或旁轴造型微单的左上角），带黑色橡胶眼罩。',
    appearance: '凸起的目镜窗口，上方或下方有距离感应器（眼睛靠近自动点亮）。',
    functionDesc: '把眼睛贴上去看内部微型高分屏幕，所见即所得预览最终曝光亮度、景深与白平衡。',
    whenToUse: '大太阳户外屏幕反光看不清时、用长焦镜头需要三点稳固贴脸防抖时。',
    mistake: '没调节取景器旁边的“屈光度旋钮”，近视或远视用户看着模糊，误以为镜头没对上焦。',
  },
  {
    id: 'lcd-screen',
    num: '15',
    name: 'LCD 显示屏',
    view: 'back',
    x: 162,
    y: 146,
    where: '占据机身背面左中侧约三分之二面积。',
    appearance: '3.0 英寸左右彩色液晶触控屏，支持上翻、侧翻或四轴多角度翻转。',
    functionDesc: '实时取景构图、触屏点选对焦点、调出快捷菜单与回看照片。',
    whenToUse: '低角度仰拍、高角度举起过头拍、自拍 Vlog 或给模特展示成片时。',
    mistake: '正午阳光下把屏幕亮度调太低，误以为照片拍欠曝，不停加曝光导致最终过曝废片。',
  },
  {
    id: 'hot-shoe',
    num: '16',
    name: '热靴接口',
    view: 'top',
    x: 200,
    y: 108,
    where: '机身正顶部取景器上方。',
    appearance: '“U”形金属滑槽，内部带有多颗金属电子触点（平时插有黑色保护盖）。',
    functionDesc: '安装并供电/通信外接闪光灯、引闪器、机顶指向性麦克风或外接监视器。',
    whenToUse: '室内暗光补光、拍人像眼神光或录制需要高音质外接麦的视频时。',
    mistake: '丢掉热靴保护盖长期淋雨受潮，导致内部电子触点氧化短路报错。',
  },
  {
    id: 'lens-mount',
    num: '17',
    name: '镜头卡口',
    view: 'front',
    x: 200,
    y: 132,
    where: '机身正中央的大圆形金属法兰盘开口。',
    appearance: '银色高强度金属环，周围有一圈金色电子触点和红色/白色安装定位点，旁有镜头释放钮。',
    functionDesc: '连接不同焦段镜头，并通过电子触点传递光圈控制、对焦马达供电与防抖数据。',
    whenToUse: '安装或更换镜头时，对齐机身与镜头上的圆点旋转卡紧。',
    mistake: '没按住旁边的“镜头释放按钮”就硬拧镜头，或换镜头时卡口朝天导致灰尘落入 CMOS 传感器。',
  },
  {
    id: 'sd-slot',
    num: '18',
    name: '存储卡槽',
    view: 'side',
    x: 266,
    y: 120,
    where: '通常位于机身右侧手柄侧面的滑动保护盖内（部分入门机型与电池仓共用底部仓盖）。',
    appearance: '带弹簧卡扣的细长插槽，标有 Slot 1 / Slot 2 或 SD / CFexpress 标识。',
    functionDesc: '读写保存拍摄的照片与视频文件；双卡槽机型支持同时备份防丢。',
    whenToUse: '插入高速存储卡前注意防呆斜角方向，轻轻按压听到“咔哒”声锁定。',
    mistake: '把存储卡反着硬塞损坏卡槽针脚；或用老旧低速卡录 4K 视频导致录制几秒就报错中断。',
  },
  {
    id: 'battery-bay',
    num: '19',
    name: '电池仓',
    view: 'side',
    x: 130,
    y: 162,
    where: '相机底部右侧（手柄正下方），带有带锁扣的塑料仓门。',
    appearance: '方形深槽，内部有一个蓝色或橙色弹簧防脱落小拨片。',
    functionDesc: '容纳可充电锂电池为机身和镜头马达提供电力。',
    whenToUse: '电量低于 20% 时提前更换备用电池，或长期不用相机超过两周时取出电池存放。',
    mistake: '更换电池时忘了拨开防脱落小卡扣硬抠，或装了劣质非原厂电池导致相机死机或不显示电量百分比。',
  },
  {
    id: 'usb-port',
    num: '20',
    name: 'USB-C 接口',
    view: 'side',
    x: 112,
    y: 82,
    where: '机身左侧橡胶防尘盖内部。',
    appearance: '正反可盲插的椭圆形 Type-C 接口，旁边标有充电/数据传输符号。',
    functionDesc: '支持连接充电宝边充边拍（需支持 PD 协议）、高速导片到电脑/手机，或作为电脑摄像头推流。',
    whenToUse: '外出旅行忘记带座充时用充电宝补电，或直接连电脑导出 RAW 原片。',
    mistake: '用只有充电线芯的劣质线缆连接电脑，结果识别不到相机；或插着线拍摄时绊倒拉坏接口主板。',
  },
  {
    id: 'hdmi-port',
    num: '21',
    name: 'HDMI 接口',
    view: 'side',
    x: 112,
    y: 116,
    where: '机身左侧橡胶保护盖内，USB 接口附近。',
    appearance: '扁平梯形接口（常见为 Micro HDMI Type-D，高端视频机为标准全尺寸 HDMI Type-A）。',
    functionDesc: '输出无压缩或高画质实时视频画面给外接大屏幕监视器、采集卡直播或外部录机。',
    whenToUse: '商业拍摄、棚拍给客户监看大画面，或接电脑直播推流时。',
    mistake: 'Micro HDMI 接口非常脆弱，线材不加线夹固定直接晃动极易把主板接口掰断。',
  },
  {
    id: 'audio-ports',
    num: '22',
    name: '麦克风与耳机接口',
    view: 'side',
    x: 168,
    y: 78,
    where: '机身左侧接口区最上方与下方，通常用红色（麦克风）和绿色/黑色（耳机）标注。',
    appearance: '两个标准的 3.5mm 圆形插孔（MIC 图标为输入，耳机图标为监听输出）。',
    functionDesc: '红色 MIC 口接外接指向麦/无线领夹麦收音；耳机口插有线耳机实时监听人声是否破音或有风噪。',
    whenToUse: '拍摄人物采访、Vlog 口播或现场活动视频时必用，能极大提升声音清晰度。',
    mistake: '把外接麦克风误插进耳机监听孔，拍完整场采访才发现一点声音都没录进去！',
  },
];

const VIEW_TABS: { id: BodyView; label: string }[] = [
  { id: 'top', label: '顶部视图' },
  { id: 'back', label: '背面视图' },
  { id: 'front', label: '正面视图' },
  { id: 'side', label: '侧面与底仓' },
];

export const CameraBodyExplorer: React.FC = () => {
  const [view, setView] = useState<BodyView>('top');
  const [selectedId, setSelectedId] = useState<string>('shutter-btn');
  const [zoomed, setZoomed] = useState(false);

  const selectedPart = CAMERA_PARTS.find((p) => p.id === selectedId) ?? CAMERA_PARTS[0];
  const visibleMarkers = CAMERA_PARTS.filter((p) => p.view === view);

  const handleSelectPart = (part: CameraPart) => {
    setSelectedId(part.id);
    if (part.view !== view) {
      setView(part.view);
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#131519] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 px-4 py-3 sm:px-5">
        <div>
          <h3 className="text-sm font-bold text-white sm:text-base">
            互动微单相机机身拆解图（22 个核心部件）
          </h3>
          <p className="text-xs text-[#A1A7B3]">
            切换机身角度，点击编号圆点即可查看位置、用途与避坑指南
          </p>
        </div>
        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          className="flex h-9 items-center gap-1.5 rounded-xl border border-white/12 bg-[#1B1E24] px-3 text-xs font-medium text-white transition hover:border-white/25"
        >
          {zoomed ? <ZoomOut className="h-3.5 w-3.5 text-[#FF5A1F]" /> : <ZoomIn className="h-3.5 w-3.5 text-[#FF5A1F]" />}
          <span>{zoomed ? '还原视图' : '放大看细节'}</span>
        </button>
      </div>

      {/* View Switcher */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-white/8 bg-[#0D0E12] px-4 py-2.5 no-scrollbar">
        {VIEW_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setView(t.id);
              const firstInView = CAMERA_PARTS.find((p) => p.view === t.id);
              if (firstInView && selectedPart.view !== t.id) {
                setSelectedId(firstInView.id);
              }
            }}
            className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              view === t.id
                ? 'bg-[#FF5A1F] text-white'
                : 'bg-[#171A20] text-[#A1A7B3] hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Interactive SVG Canvas */}
      <div className="overflow-auto bg-[#0A0B0D] p-3 sm:p-5">
        <div
          className={`mx-auto transition-all duration-300 ${
            zoomed ? 'w-[580px] sm:w-[680px]' : 'w-full max-w-[520px]'
          }`}
        >
          <svg
            viewBox="0 0 400 240"
            className="w-full h-auto select-none rounded-xl border border-white/8 bg-[#0E1014]"
            role="img"
            aria-label={`微单相机${VIEW_TABS.find((t) => t.id === view)?.label}示意图`}
          >
            {/* Subtle Technical Grid */}
            <defs>
              <pattern id="techGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="400" height="240" fill="url(#techGrid)" />

            {view === 'top' && (
              <g>
                {/* Lens barrel top view */}
                <rect x="148" y="18" width="104" height="62" rx="6" fill="#181B22" stroke="#363B46" strokeWidth="1.5" />
                <line x1="152" y1="34" x2="248" y2="34" stroke="#2D313B" strokeWidth="2" />
                <line x1="152" y1="54" x2="248" y2="54" stroke="#FF5A1F" strokeWidth="1.2" opacity="0.6" />
                {/* Main Top Chassis */}
                <path
                  d="M65,80 L325,80 C345,80 365,98 365,126 L365,190 C365,204 352,212 338,212 L305,212 C295,212 292,190 280,188 L72,188 C60,188 55,176 55,164 L55,96 C55,86 58,80 65,80 Z"
                  fill="#1C1F26"
                  stroke="#424854"
                  strokeWidth="2"
                />
                {/* EVF Hump + Hot Shoe */}
                <rect x="172" y="84" width="56" height="58" rx="6" fill="#14171D" stroke="#3B404C" strokeWidth="1.5" />
                <rect x="184" y="92" width="32" height="32" rx="3" fill="#0B0C0F" stroke="#5A6270" strokeWidth="1.5" />
                {/* Mode Dial */}
                <circle cx="266" cy="92" r="20" fill="#111318" stroke="#646D7E" strokeWidth="2" />
                <circle cx="266" cy="92" r="14" fill="none" stroke="#303540" strokeDasharray="3 2" strokeWidth="1.5" />
                {/* EV Dial */}
                <circle cx="356" cy="92" r="14" fill="#111318" stroke="#646D7E" strokeWidth="1.8" />
                {/* Shutter + Power */}
                <ellipse cx="322" cy="154" rx="18" ry="15" fill="#13161C" stroke="#555D6D" strokeWidth="1.5" />
                <circle cx="312" cy="162" r="10" fill="#2A2F3A" stroke="#8C96A8" strokeWidth="1.5" />
                {/* Front Dial */}
                <rect x="318" y="188" width="28" height="9" rx="3" fill="#2B303B" stroke="#7A8496" strokeWidth="1.2" />
                <text x="16" y="228" fill="#6C727F" fontSize="10">俯视图 · 镜头朝上 · 手柄在右</text>
              </g>
            )}

            {view === 'back' && (
              <g>
                {/* EVF Eyecup */}
                <rect x="168" y="24" width="56" height="44" rx="8" fill="#161920" stroke="#454B58" strokeWidth="1.8" />
                <rect x="180" y="34" width="32" height="24" rx="4" fill="#090B0E" stroke="#6B7384" strokeWidth="1.2" />
                {/* Camera Back Body */}
                <rect x="52" y="48" width="296" height="172" rx="16" fill="#1C1F26" stroke="#424854" strokeWidth="2" />
                {/* LCD Screen */}
                <rect x="70" y="84" width="176" height="118" rx="6" fill="#0B0E14" stroke="#535B6B" strokeWidth="1.8" />
                <line x1="78" y1="96" x2="238" y2="96" stroke="#1E232D" strokeWidth="1" />
                <line x1="78" y1="190" x2="238" y2="190" stroke="#1E232D" strokeWidth="1" />
                <text x="158" y="146" textAnchor="middle" fill="#464E5C" fontSize="12" fontWeight="600">3.0" 翻转触控屏</text>
                {/* MENU button */}
                <rect x="80" y="54" width="34" height="16" rx="4" fill="#282C36" stroke="#687082" strokeWidth="1.2" />
                <text x="97" y="65" textAnchor="middle" fill="#D5D9E0" fontSize="8" fontWeight="700">MENU</text>
                {/* Rear Dial */}
                <rect x="302" y="56" width="32" height="14" rx="4" fill="#2B303B" stroke="#858FA1" strokeWidth="1.5" />
                {/* Joystick & AF Area */}
                <circle cx="280" cy="112" r="10" fill="#282C36" stroke="#7A8496" strokeWidth="1.4" />
                <circle cx="332" cy="102" r="9" fill="#282C36" stroke="#7A8496" strokeWidth="1.2" />
                {/* Control Wheel / D-Pad */}
                <circle cx="294" cy="162" r="24" fill="#14171D" stroke="#606878" strokeWidth="1.8" />
                <circle cx="294" cy="162" r="9" fill="#262B35" stroke="#7A8496" strokeWidth="1.2" />
                {/* Play & Delete */}
                <circle cx="256" cy="198" r="9" fill="#282C36" stroke="#6E7788" strokeWidth="1.2" />
                <circle cx="342" cy="204" r="9" fill="#282C36" stroke="#6E7788" strokeWidth="1.2" />
                <text x="16" y="234" fill="#6C727F" fontSize="10">背面视图 · 取景器、屏幕与右手按键区</text>
              </g>
            )}

            {view === 'front' && (
              <g>
                {/* EVF Top */}
                <path d="M164,52 L176,30 L224,30 L236,52 Z" fill="#191C23" stroke="#464C5A" strokeWidth="1.8" />
                {/* Front Body */}
                <rect x="52" y="52" width="296" height="162" rx="16" fill="#1C1F26" stroke="#424854" strokeWidth="2" />
                {/* Grip on viewer's left */}
                <rect x="56" y="64" width="46" height="144" rx="10" fill="#14171D" stroke="#363B46" strokeWidth="1.5" />
                {/* Lens Mount Flange */}
                <circle cx="200" cy="132" r="62" fill="#0B0D11" stroke="#B6BDCB" strokeWidth="5" />
                <circle cx="200" cy="132" r="50" fill="#07080B" stroke="#3D4350" strokeWidth="2" />
                {/* Sensor inside mount */}
                <rect x="172" y="114" width="56" height="36" rx="2" fill="#19283B" stroke="#4C6D96" strokeWidth="1.5" />
                <text x="200" y="135" textAnchor="middle" fill="#8DB3E2" fontSize="9" fontWeight="600">CMOS 传感器</text>
                {/* Mount Index Dot & Release */}
                <circle cx="200" cy="70" r="3" fill="#FF5A1F" />
                <circle cx="128" cy="158" r="8" fill="#282D37" stroke="#768092" strokeWidth="1.2" />
                <text x="16" y="232" fill="#6C727F" fontSize="10">正面视图 · 金属卡口与 CMOS 传感器位置</text>
              </g>
            )}

            {view === 'side' && (
              <g>
                {/* Left Side Profile (Ports) */}
                <g transform="translate(20,0)">
                  <rect x="44" y="34" width="128" height="168" rx="14" fill="#1C1F26" stroke="#424854" strokeWidth="2" />
                  <rect x="64" y="56" width="84" height="120" rx="8" fill="#12151B" stroke="#343944" strokeWidth="1.4" />
                  {/* Ports */}
                  <rect x="86" y="72" width="22" height="18" rx="6" fill="#0B0D10" stroke="#7A8496" strokeWidth="1.4" />
                  <rect x="86" y="106" width="24" height="16" rx="3" fill="#0B0D10" stroke="#7A8496" strokeWidth="1.4" />
                  <circle cx="136" cy="78" r="9" fill="#3B1A1A" stroke="#EF4444" strokeWidth="1.6" />
                  <circle cx="136" cy="114" r="9" fill="#162E22" stroke="#10B981" strokeWidth="1.6" />
                  <rect x="84" y="142" width="44" height="24" rx="4" fill="#1B222C" stroke="#5F6B7E" strokeWidth="1.4" />
                  <text x="108" y="220" textAnchor="middle" fill="#8C96A8" fontSize="10">机身左侧接口仓与底部电池仓</text>
                </g>

                {/* Right Side (Card Slot) */}
                <g transform="translate(200,0)">
                  <rect x="20" y="34" width="136" height="168" rx="18" fill="#1C1F26" stroke="#424854" strokeWidth="2" />
                  <rect x="42" y="64" width="52" height="112" rx="6" fill="#12151B" stroke="#535B6B" strokeWidth="1.5" />
                  <rect x="56" y="84" width="10" height="72" rx="2" fill="#08090C" stroke="#FF5A1F" strokeWidth="1.3" />
                  <rect x="74" y="84" width="10" height="72" rx="2" fill="#08090C" stroke="#5A6374" strokeWidth="1.3" />
                  <text x="88" y="220" textAnchor="middle" fill="#8C96A8" fontSize="10">机身右侧双存储卡槽</text>
                </g>
              </g>
            )}

            {/* Clickable Numbered Pins */}
            {visibleMarkers.map((part) => {
              const active = part.id === selectedPart.id;
              return (
                <g
                  key={part.id}
                  transform={`translate(${part.x}, ${part.y})`}
                  onClick={() => handleSelectPart(part)}
                  className="cursor-pointer"
                >
                  {active && (
                    <circle r="18" fill="#FF5A1F" opacity="0.24" />
                  )}
                  <circle
                    r="12"
                    fill={active ? '#FF5A1F' : '#181B22'}
                    stroke={active ? '#FFFFFF' : '#FF5A1F'}
                    strokeWidth={active ? '2' : '1.6'}
                  />
                  <text
                    textAnchor="middle"
                    dy="3.5"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontWeight="700"
                    className="font-mono-num"
                  >
                    {part.num}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Part 5-Point Detail Panel */}
      <div className="border-t border-white/10 bg-[#15181E] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono-num flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF5A1F] text-xs font-bold text-white">
              {selectedPart.num}
            </span>
            <h4 className="text-base font-bold text-white">{selectedPart.name}</h4>
          </div>
          <span className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1 text-[11px] text-[#A1A7B3]">
            {VIEW_TABS.find((t) => t.id === selectedPart.view)?.label}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/8 bg-[#0E1014] p-3">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#FF5A1F]">
              <MapPin className="h-3.5 w-3.5" />
              <span>1. 它在哪里</span>
            </div>
            <p className="text-xs leading-relaxed text-[#D7DBE2]">{selectedPart.where}</p>
          </div>

          <div className="rounded-xl border border-white/8 bg-[#0E1014] p-3">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-[#FF5A1F]">
              <Eye className="h-3.5 w-3.5" />
              <span>2. 它长什么样</span>
            </div>
            <p className="text-xs leading-relaxed text-[#D7DBE2]">{selectedPart.appearance}</p>
          </div>

          <div className="rounded-xl border border-white/8 bg-[#0E1014] p-3">
            <div className="mb-1 text-[11px] font-semibold text-white">3. 它有什么作用</div>
            <p className="text-xs leading-relaxed text-[#C9CDD6]">{selectedPart.functionDesc}</p>
          </div>

          <div className="rounded-xl border border-white/8 bg-[#0E1014] p-3">
            <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>4. 什么时候需要使用</span>
            </div>
            <p className="text-xs leading-relaxed text-[#C9CDD6]">{selectedPart.whenToUse}</p>
          </div>
        </div>

        <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>5. 新手最容易犯什么错误</span>
          </div>
          <p className="text-xs leading-relaxed text-amber-100/90">{selectedPart.mistake}</p>
        </div>

        {/* All 22 Quick Index Chips */}
        <div className="mt-4 pt-3 border-t border-white/8">
          <p className="mb-2 text-[11px] font-medium text-[#A1A7B3]">
            全部 22 个核心部件快速切换：
          </p>
          <div className="flex flex-wrap gap-1.5">
            {CAMERA_PARTS.map((p) => {
              const active = p.id === selectedPart.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPart(p)}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                    active
                      ? 'bg-[#FF5A1F] text-white'
                      : 'border border-white/10 bg-[#0E1014] text-[#A1A7B3] hover:text-white'
                  }`}
                >
                  <span className="font-mono-num mr-1 opacity-75">{p.num}</span>
                  {p.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
