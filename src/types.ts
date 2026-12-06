export type BrandId = 'sony' | 'canon' | 'nikon';

export type ContentKind =
  | 'foundation'
  | 'brand'
  | 'practice'
  | 'video'
  | 'glossary'
  | 'recipe';

export interface ParamBadge {
  label: string;
  value: string;
  note?: string;
}

export interface SixPartSection {
  whatIsIt: string;
  whatDoesItDo: string;
  whyLearnIt: string;
  howToOperate: string[];
  realWorldUse: string;
  commonMistakes: string[];
}

export type InlineVisualId =
  | 'sensor-compare'
  | 'focal-length'
  | 'camera-body'
  | 'camera-hud'
  | 'exposure-sim'
  | 'video-shutter'
  | 'sony-fn'
  | 'canon-q'
  | 'nikon-i';

export interface FoundationLesson {
  id: string;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  lessonNumber: string;
  title: string;
  subtitle: string;
  readMinutes: number;
  difficulty: '零基础' | '入门' | '核心';
  coverImage?: string;
  coverCaption?: string;
  inlineVisual?: InlineVisualId;
  content: SixPartSection;
  keyTakeaways: string[];
  recommendedParams?: ParamBadge[];
  relatedGlossaryIds: string[];
}

export interface FoundationChapter {
  id: string;
  number: number;
  title: string;
  summary: string;
  coverImage?: string;
}

export interface CameraModelSpec {
  id: string;
  brandId: BrandId;
  name: string;
  series: string;
  sensor: string;
  targetUser: string;
  menuStyle: string;
  highlights: string[];
  cautionNote: string;
}

export interface BrandLesson {
  id: string;
  brandId: BrandId;
  category: '机身与菜单' | '对焦与追踪' | '曝光与色彩' | '视频与自定义';
  title: string;
  subtitle: string;
  applicableSeries: string;
  menuPath: string[];
  inlineVisual?: InlineVisualId;
  content: SixPartSection;
  modelDifferences: string;
  manualCheckNote: string;
  relatedGlossaryIds: string[];
}

export interface BrandAcademy {
  id: BrandId;
  name: string;
  englishName: string;
  tagline: string;
  accentHex: string;
  quickMenuName: string;
  quickMenuDesc: string;
  dialLogicSummary: string;
  seriesList: string[];
  models: CameraModelSpec[];
  lessons: BrandLesson[];
}

export interface SubScenario {
  name: string;
  params: string;
  tips: string;
}

export interface PracticeGuide {
  id: string;
  category: '人像' | '风景' | '街头' | '静物产品' | '夜景星空';
  title: string;
  subtitle: string;
  coverImage: string;
  coverCaption: string;
  goal: string;
  preparation: string[];
  recommendedGear: string;
  startingParams: ParamBadge[];
  whyTheseParams: string;
  whenToAdjust: string[];
  steps: string[];
  commonIssues: { problem: string; fix: string }[];
  subScenarios: SubScenario[];
  relatedGlossaryIds: string[];
}

export interface VideoLesson {
  id: string;
  chapter: '第一章：视频拍摄基础' | '第二章：实际视频拍摄' | '第三章：视频参数与品牌实战';
  title: string;
  subtitle: string;
  coverImage?: string;
  inlineVisual?: InlineVisualId;
  content: SixPartSection;
  startingParams?: ParamBadge[];
  brandNotes?: { brand: string; path: string; note: string }[];
  relatedGlossaryIds: string[];
}

export type GlossaryCategory =
  | '摄影术语词典'
  | '相机参数词典'
  | '镜头焦段指南'
  | '常见相机按键'
  | '对焦模式对照'
  | '曝光速查表'
  | '视频帧率速查'
  | '摄影构图方式'
  | '常见问题排查'
  | '清洁与保养'
  | '存储卡指南'
  | '电池使用维护'
  | 'RAW与后期基础';

export interface GlossaryEntry {
  id: string;
  category: GlossaryCategory;
  term: string;
  englishTerm?: string;
  shortDef: string;
  plainExplanation: string;
  practicalTip: string;
  quickTable?: { label: string; value: string; note: string }[];
  relatedIds: string[];
}

export interface BookmarkItem {
  id: string;
  kind: ContentKind;
  title: string;
  subtitle: string;
  path: string;
  paramsSummary?: string;
  savedAt: number;
}

export interface RecentItem {
  id: string;
  kind: ContentKind;
  title: string;
  subtitle: string;
  path: string;
  visitedAt: number;
}
