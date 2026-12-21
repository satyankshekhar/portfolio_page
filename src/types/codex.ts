export type ThemeMode = 'candlelight' | 'midnight';

export type ChapterId =
  | 'cover'
  | 'about'
  | 'skills'
  | 'projects'
  | 'research-coding'
  | 'notes'
  | 'contact';

export type PlayableChapterId = Exclude<ChapterId, 'cover'>;

export interface ChapterMeta {
  id: ChapterId;
  navLabel: string;
  shortLabel: string;
  roman: string;
  pageRange: string;
  title: string;
  subtitle: string;
  placeholderSummary: string;
  plannedItems: Array<{
    label: string;
    detail: string;
  }>;
}
