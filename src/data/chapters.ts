import type { ChapterId, ChapterMeta, PlayableChapterId } from '../types/codex';

export const BOOK_META = {
  title: 'The Folio of Satyank Shekhar',
  subtitle: 'Volume I — Systems, Code & Experiments',
  tagline: 'Every system starts with a question. Every project starts with curiosity.',
  author: 'Satyank Shekhar',
  role: 'M.Tech CSE at SVNIT Surat · Aspiring Software Engineer',
  welcomeText:
    "Welcome. This book is a simple record of what I've learned, built, and explored as a computer science engineer—from backend systems and AI agents to parallel computing and computer vision.",
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'about',
    navLabel: 'About',
    shortLabel: 'About',
    roman: 'I',
    pageRange: 'pp. 1–2',
    title: 'Where It Started',
    subtitle: 'About Me',
    placeholderSummary: '',
    plannedItems: [],
  },
  {
    id: 'skills',
    navLabel: 'Skills',
    shortLabel: 'Skills',
    roman: 'II',
    pageRange: 'pp. 3–4',
    title: 'Tools of the Craft',
    subtitle: 'Skills',
    placeholderSummary: '',
    plannedItems: [],
  },
  {
    id: 'projects',
    navLabel: 'Projects',
    shortLabel: 'Projects',
    roman: 'III',
    pageRange: 'pp. 5–6',
    title: "Things I've Built",
    subtitle: 'Projects',
    placeholderSummary: '',
    plannedItems: [],
  },
  {
    id: 'research-coding',
    navLabel: 'Research & Coding',
    shortLabel: 'Research & Coding',
    roman: 'IV',
    pageRange: 'pp. 7–8',
    title: 'Experiments & Logic',
    subtitle: 'Research & Problem Solving',
    placeholderSummary: '',
    plannedItems: [],
  },
  {
    id: 'notes',
    navLabel: 'Notes',
    shortLabel: 'Notes',
    roman: 'V',
    pageRange: 'pp. 9–10',
    title: 'Margin Notes',
    subtitle: 'Engineering Notes',
    placeholderSummary: '',
    plannedItems: [],
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    shortLabel: 'Contact',
    roman: 'VI',
    pageRange: 'pp. 11–12',
    title: 'The Unwritten Page',
    subtitle: 'Contact',
    placeholderSummary: '',
    plannedItems: [],
  },
];

export const CHAPTER_ORDER: ChapterId[] = [
  'cover',
  ...CHAPTERS.map((chapter) => chapter.id),
];

export const PLAYABLE_CHAPTER_IDS: PlayableChapterId[] = CHAPTERS.map(
  (chapter) => chapter.id as PlayableChapterId
);

export function getChapterById(id: ChapterId): ChapterMeta | undefined {
  return CHAPTERS.find((chapter) => chapter.id === id);
}

export function isPlayableChapterId(value: string | null): value is PlayableChapterId {
  if (!value) return false;
  return PLAYABLE_CHAPTER_IDS.includes(value as PlayableChapterId);
}
