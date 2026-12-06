import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { BookmarkItem, BrandId, RecentItem } from '../types';

const STORAGE_KEY = 'camera_academy_v1';

interface PersistedState {
  completedIds: string[];
  bookmarks: BookmarkItem[];
  recentHistory: RecentItem[];
  preferredBrand: BrandId | null;
}

const DEFAULT_STATE: PersistedState = {
  completedIds: [],
  bookmarks: [],
  recentHistory: [],
  preferredBrand: null,
};

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      recentHistory: Array.isArray(parsed.recentHistory) ? parsed.recentHistory : [],
      preferredBrand:
        parsed.preferredBrand === 'sony' ||
        parsed.preferredBrand === 'canon' ||
        parsed.preferredBrand === 'nikon'
          ? parsed.preferredBrand
          : null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface LearningContextValue extends PersistedState {
  toggleComplete: (id: string) => void;
  isCompleted: (id: string) => boolean;
  toggleBookmark: (item: Omit<BookmarkItem, 'savedAt'>) => void;
  isBookmarked: (id: string) => boolean;
  recordVisit: (item: Omit<RecentItem, 'visitedAt'>) => void;
  setPreferredBrand: (brand: BrandId | null) => void;
  clearHistory: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  const toggleComplete = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.completedIds.includes(id);
      return {
        ...prev,
        completedIds: exists
          ? prev.completedIds.filter((x) => x !== id)
          : [...prev.completedIds, id],
      };
    });
  }, []);

  const isCompleted = useCallback(
    (id: string) => state.completedIds.includes(id),
    [state.completedIds],
  );

  const toggleBookmark = useCallback((item: Omit<BookmarkItem, 'savedAt'>) => {
    setState((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === item.id);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((b) => b.id !== item.id)
          : [{ ...item, savedAt: Date.now() }, ...prev.bookmarks],
      };
    });
  }, []);

  const isBookmarked = useCallback(
    (id: string) => state.bookmarks.some((b) => b.id === id),
    [state.bookmarks],
  );

  const recordVisit = useCallback((item: Omit<RecentItem, 'visitedAt'>) => {
    setState((prev) => {
      const filtered = prev.recentHistory.filter((r) => r.id !== item.id);
      const next: RecentItem = { ...item, visitedAt: Date.now() };
      return {
        ...prev,
        recentHistory: [next, ...filtered].slice(0, 20),
      };
    });
  }, []);

  const setPreferredBrand = useCallback((brand: BrandId | null) => {
    setState((prev) => ({ ...prev, preferredBrand: brand }));
  }, []);

  const clearHistory = useCallback(() => {
    setState((prev) => ({ ...prev, recentHistory: [] }));
  }, []);

  return (
    <LearningContext.Provider
      value={{
        ...state,
        toggleComplete,
        isCompleted,
        toggleBookmark,
        isBookmarked,
        recordVisit,
        setPreferredBrand,
        clearHistory,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
};

export function useLearningStore(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearningStore must be used inside LearningProvider');
  }
  return ctx;
}
