import { BRAND_ACADEMIES } from './brands';
import { FOUNDATION_LESSONS } from './foundations';
import { GLOSSARY_ENTRIES } from './glossary';
import { PRACTICE_GUIDES } from './practice';
import { VIDEO_LESSONS } from './video';

export interface SearchDocument {
  id: string;
  kindLabel: string;
  title: string;
  subtitle: string;
  path: string;
  searchText: string;
}

export const SEARCH_INDEX: SearchDocument[] = [
  ...FOUNDATION_LESSONS.map((l) => ({
    id: `f-${l.id}`,
    kindLabel: '基础课程',
    title: `${l.lessonNumber} ${l.title}`,
    subtitle: `${l.chapterTitle} · ${l.subtitle}`,
    path: `/foundations/${l.id}`,
    searchText: `${l.title} ${l.subtitle} ${l.chapterTitle} ${l.content.whatIsIt} ${l.keyTakeaways.join(' ')}`.toLowerCase(),
  })),
  ...BRAND_ACADEMIES.flatMap((b) => [
    ...b.models.map((m) => ({
      id: `m-${m.id}`,
      kindLabel: `${b.name.split(' ')[0]}机型`,
      title: m.name,
      subtitle: `${m.series} · ${m.sensor} · ${m.targetUser}`,
      path: `/brands/${b.id}`,
      searchText: `${b.name} ${m.name} ${m.series} ${m.sensor} ${m.highlights.join(' ')} ${m.cautionNote}`.toLowerCase(),
    })),
    ...b.lessons.map((l) => ({
      id: `b-${l.id}`,
      kindLabel: b.name.split(' ')[0] + '指南',
      title: l.title,
      subtitle: `${l.applicableSeries} · ${l.subtitle}`,
      path: `/brands/${b.id}/${l.id}`,
      searchText: `${b.name} ${l.title} ${l.subtitle} ${l.applicableSeries} ${l.menuPath.join(' ')} ${l.content.whatIsIt}`.toLowerCase(),
    })),
  ]),
  ...PRACTICE_GUIDES.map((g) => ({
    id: `p-${g.id}`,
    kindLabel: '拍照实战',
    title: g.title,
    subtitle: `${g.category} · ${g.subtitle}`,
    path: `/practice/${g.id}`,
    searchText: `${g.category} ${g.title} ${g.subtitle} ${g.goal} ${g.subScenarios.map((s) => s.name).join(' ')}`.toLowerCase(),
  })),
  ...VIDEO_LESSONS.map((v) => ({
    id: `v-${v.id}`,
    kindLabel: '视频摄像',
    title: v.title,
    subtitle: `${v.chapter} · ${v.subtitle}`,
    path: `/video/${v.id}`,
    searchText: `${v.chapter} ${v.title} ${v.subtitle} ${v.content.whatIsIt}`.toLowerCase(),
  })),
  ...GLOSSARY_ENTRIES.map((e) => ({
    id: `g-${e.id}`,
    kindLabel: '知识速查',
    title: e.term + (e.englishTerm ? ` (${e.englishTerm})` : ''),
    subtitle: `${e.category} · ${e.shortDef}`,
    path: `/glossary/${e.id}`,
    searchText: `${e.category} ${e.term} ${e.englishTerm ?? ''} ${e.shortDef} ${e.plainExplanation}`.toLowerCase(),
  })),
];
