import { useCallback, useEffect, useState } from 'react';
import { isPlayableChapterId } from '../data/chapters';
import type { ChapterId, PlayableChapterId, ThemeMode } from '../types/codex';

const STORAGE_KEYS = {
  theme: 'codex_book_theme',
  visited: 'codex_book_visited',
  lastChapter: 'codex_book_last_chapter',
} as const;

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'midnight' || saved === 'candlelight') return saved;
  } catch {
    // Storage unavailable
  }
  return 'candlelight';
}

function readInitialVisited(): PlayableChapterId[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.visited);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const unique = new Set<PlayableChapterId>();
    for (const item of parsed) {
      if (typeof item === 'string' && isPlayableChapterId(item)) {
        unique.add(item);
      }
    }
    return Array.from(unique);
  } catch {
    return [];
  }
}

function readInitialLastChapter(): PlayableChapterId | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.lastChapter);
    if (isPlayableChapterId(saved)) {
      return saved;
    }
  } catch {
    // Storage unavailable
  }
  return null;
}

export function useCodexStorage() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [visitedChapters, setVisitedChapters] = useState<PlayableChapterId[]>(readInitialVisited);
  const [returnTarget, setReturnTarget] = useState<PlayableChapterId | null>(readInitialLastChapter);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore write failures
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'candlelight' ? 'midnight' : 'candlelight'));
  }, []);

  const recordChapterVisit = useCallback((chapterId: ChapterId) => {
    if (chapterId === 'cover') {
      try {
        window.localStorage.removeItem(STORAGE_KEYS.lastChapter);
      } catch {
        // Ignore write failures
      }
      return;
    }

    setVisitedChapters((prev) => {
      if (prev.includes(chapterId)) return prev;
      const next = [...prev, chapterId];
      try {
        window.localStorage.setItem(STORAGE_KEYS.visited, JSON.stringify(next));
      } catch {
        // Ignore write failures
      }
      return next;
    });

    try {
      window.localStorage.setItem(STORAGE_KEYS.lastChapter, chapterId);
    } catch {
      // Ignore write failures
    }
  }, []);

  const dismissReturnToast = useCallback((clearSaved = false) => {
    setReturnTarget(null);
    if (clearSaved) {
      try {
        window.localStorage.removeItem(STORAGE_KEYS.lastChapter);
      } catch {
        // Ignore write failures
      }
    }
  }, []);

  return {
    theme,
    toggleTheme,
    visitedChapters,
    recordChapterVisit,
    returnTarget,
    dismissReturnToast,
  };
}
