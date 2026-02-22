import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProgress } from '../types';
import { RANKS, ACCENT_COLORS } from '../types';

interface ThemeState {
  isDarkMode: boolean;
  accentIndex: number;
  toggleDarkMode: () => void;
  setAccentColor: (index: number) => void;
}

interface ProgressState extends UserProgress {
  addXP: (amount: number) => void;
  completeLesson: (id: number, score: number, xp: number) => void;
  unlockAchievement: (id: string) => void;
  getCurrentRank: () => typeof RANKS[0];
  getProgressPercentage: () => number;
  isLessonUnlocked: (lessonId: number) => boolean;
  isLessonCompleted: (lessonId: number) => boolean;
  resetProgress: () => void;
}

const defaultProgress: UserProgress = {
  level: 1,
  xp: 0,
  totalScore: 0,
  completedLessons: [],
  lessonScores: {},
  achievements: [],
  timeSpent: 0,
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      isDarkMode: true,
      accentIndex: 0,
      toggleDarkMode: () => {
        const newMode = !get().isDarkMode;
        set({ isDarkMode: newMode });
        applyTheme(newMode, get().accentIndex);
      },
      setAccentColor: (index: number) => {
        set({ accentIndex: index });
        applyTheme(get().isDarkMode, index);
      },
    }),
    {
      name: 'ddj-theme',
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.isDarkMode, state.accentIndex);
        }
      },
    }
  )
);

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...defaultProgress,

      addXP: (amount: number) => {
        const currentXP = get().xp + amount;
        const XP_PER_LEVEL = 1000;
        const newLevel = Math.floor(currentXP / XP_PER_LEVEL) + 1;

        set({
          xp: currentXP,
          level: newLevel,
          totalScore: get().totalScore + amount,
        });
      },

      completeLesson: (id: number, score: number, xp: number) => {
        const completed = get().completedLessons;
        if (!completed.includes(id)) {
          set({
            completedLessons: [...completed, id],
            lessonScores: { ...get().lessonScores, [id]: score },
          });
          get().addXP(xp);

          // Check achievements
          const newCompleted = [...completed, id];
          if (newCompleted.length === 1) {
            get().unlockAchievement('first-steps');
          }
          if (newCompleted.includes(5)) {
            get().unlockAchievement('beat-master');
          }
          if (newCompleted.includes(6)) {
            get().unlockAchievement('smooth-operator');
          }
          if (newCompleted.includes(8)) {
            get().unlockAchievement('fx-wizard');
          }
          if (newCompleted.includes(7) && newCompleted.includes(8) && newCompleted.includes(9)) {
            get().unlockAchievement('creative-dj');
          }
          if (newCompleted.length >= 6) {
            get().unlockAchievement('halfway-there');
          }
          if (newCompleted.length === 12) {
            get().unlockAchievement('dj-legend');
          }
        }
      },

      unlockAchievement: (id: string) => {
        const achievements = get().achievements;
        if (!achievements.includes(id)) {
          set({ achievements: [...achievements, id] });
        }
      },

      getCurrentRank: () => {
        const totalXP = get().totalScore;
        let currentRank = RANKS[0];
        for (const rank of RANKS) {
          if (totalXP >= rank.minXP) {
            currentRank = rank;
          }
        }
        return currentRank;
      },

      getProgressPercentage: () => {
        const xp = get().xp;
        const XP_PER_LEVEL = 1000;
        return ((xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100;
      },

      isLessonUnlocked: (lessonId: number) => {
        if (lessonId === 1) return true;
        return get().completedLessons.includes(lessonId - 1);
      },

      isLessonCompleted: (lessonId: number) => {
        return get().completedLessons.includes(lessonId);
      },

      resetProgress: () => {
        set(defaultProgress);
      },
    }),
    {
      name: 'ddj-progress',
    }
  )
);

function applyTheme(isDarkMode: boolean, accentIndex: number) {
  const root = document.documentElement;
  const accent = ACCENT_COLORS[accentIndex];

  root.style.setProperty('--accent-primary', accent.primary);
  root.style.setProperty('--accent-light', accent.light);
  root.style.setProperty('--accent-rgb', accent.rgb);

  if (isDarkMode) {
    root.style.setProperty('--bg-primary', '#0a0a0f');
    root.style.setProperty('--bg-secondary', '#12121a');
    root.style.setProperty('--bg-tertiary', '#1a1a25');
    root.style.setProperty('--bg-card', '#16161f');
    root.style.setProperty('--text-primary', '#ffffff');
    root.style.setProperty('--text-secondary', '#a0a0b0');
    root.style.setProperty('--text-muted', '#666680');
    root.style.setProperty('--border-color', '#2a2a3a');
    root.style.setProperty('--glow-color', accent.primary);
  } else {
    root.style.setProperty('--bg-primary', '#f0f0f5');
    root.style.setProperty('--bg-secondary', '#ffffff');
    root.style.setProperty('--bg-tertiary', '#e8e8f0');
    root.style.setProperty('--bg-card', '#ffffff');
    root.style.setProperty('--text-primary', '#1a1a2e');
    root.style.setProperty('--text-secondary', '#4a4a6a');
    root.style.setProperty('--text-muted', '#8888a0');
    root.style.setProperty('--border-color', '#d0d0e0');
    root.style.setProperty('--glow-color', accent.primary);
  }
}

// Initialize theme on load
if (typeof window !== 'undefined') {
  const stored = localStorage.getItem('ddj-theme');
  if (stored) {
    try {
      const { state } = JSON.parse(stored);
      applyTheme(state.isDarkMode, state.accentIndex);
    } catch {
      applyTheme(true, 0);
    }
  } else {
    applyTheme(true, 0);
  }
}
