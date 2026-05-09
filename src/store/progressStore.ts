import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface LessonProgress {
  lessonId: number;
  vocabularyLearned: string[];   // ID's of mastered vocabulary
  exercisesCompleted: string[];  // ID's of completed exercises
  testScore?: number;            // 0-100
  testCompleted: boolean;
  completed: boolean;
  lastVisited?: number;          // timestamp
}

export interface UserStats {
  totalCorrect: number;
  totalAttempts: number;
  totalMinutes: number;
  streak: number;
  lastStreakDate?: string;       // YYYY-MM-DD
  currentLessonId: number;
}

export interface Settings {
  speechRate: number;            // 0.5 - 1.0
  soundEnabled: boolean;
  fontSize: 'sm' | 'md' | 'lg';
}

interface ProgressState {
  lessons: Record<number, LessonProgress>;
  stats: UserStats;
  settings: Settings;
  initialized: boolean;

  // Actions
  init: () => Promise<void>;
  markVocabularyLearned: (lessonId: number, vocabId: string) => void;
  markExerciseCompleted: (lessonId: number, exerciseId: string) => void;
  setTestScore: (lessonId: number, score: number) => void;
  markLessonCompleted: (lessonId: number) => void;
  recordAnswer: (correct: boolean) => void;
  visitLesson: (lessonId: number) => void;
  updateSettings: (s: Partial<Settings>) => void;
  resetProgress: () => Promise<void>;
}

const STORAGE_KEY = '@mabdaul_qiroat_progress_v1';

const defaultStats: UserStats = {
  totalCorrect: 0,
  totalAttempts: 0,
  totalMinutes: 0,
  streak: 0,
  currentLessonId: 1,
};

const defaultSettings: Settings = {
  speechRate: 0.7,
  soundEnabled: true,
  fontSize: 'md',
};

export const useProgressStore = create<ProgressState>((set, get) => ({
  lessons: {},
  stats: defaultStats,
  settings: defaultSettings,
  initialized: false,

  init: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        set({
          lessons: parsed.lessons || {},
          stats: { ...defaultStats, ...(parsed.stats || {}) },
          settings: { ...defaultSettings, ...(parsed.settings || {}) },
          initialized: true,
        });
      } else {
        set({ initialized: true });
      }
    } catch (e) {
      console.warn('Failed to load progress:', e);
      set({ initialized: true });
    }
  },

  markVocabularyLearned: (lessonId, vocabId) => {
    set((state) => {
      const lp = state.lessons[lessonId] || {
        lessonId, vocabularyLearned: [], exercisesCompleted: [],
        testCompleted: false, completed: false,
      };
      if (!lp.vocabularyLearned.includes(vocabId)) {
        lp.vocabularyLearned = [...lp.vocabularyLearned, vocabId];
      }
      const newLessons = { ...state.lessons, [lessonId]: lp };
      persist({ ...state, lessons: newLessons });
      return { lessons: newLessons };
    });
  },

  markExerciseCompleted: (lessonId, exerciseId) => {
    set((state) => {
      const lp = state.lessons[lessonId] || {
        lessonId, vocabularyLearned: [], exercisesCompleted: [],
        testCompleted: false, completed: false,
      };
      if (!lp.exercisesCompleted.includes(exerciseId)) {
        lp.exercisesCompleted = [...lp.exercisesCompleted, exerciseId];
      }
      const newLessons = { ...state.lessons, [lessonId]: lp };
      persist({ ...state, lessons: newLessons });
      return { lessons: newLessons };
    });
  },

  setTestScore: (lessonId, score) => {
    set((state) => {
      const lp = state.lessons[lessonId] || {
        lessonId, vocabularyLearned: [], exercisesCompleted: [],
        testCompleted: false, completed: false,
      };
      lp.testScore = Math.max(score, lp.testScore || 0);
      lp.testCompleted = true;
      if (score >= 70) lp.completed = true;
      const newLessons = { ...state.lessons, [lessonId]: lp };
      persist({ ...state, lessons: newLessons });
      return { lessons: newLessons };
    });
  },

  markLessonCompleted: (lessonId) => {
    set((state) => {
      const lp = state.lessons[lessonId] || {
        lessonId, vocabularyLearned: [], exercisesCompleted: [],
        testCompleted: false, completed: false,
      };
      lp.completed = true;
      const newLessons = { ...state.lessons, [lessonId]: lp };
      const newStats = { ...state.stats, currentLessonId: Math.max(state.stats.currentLessonId, lessonId + 1) };
      persist({ ...state, lessons: newLessons, stats: newStats });
      return { lessons: newLessons, stats: newStats };
    });
  },

  recordAnswer: (correct) => {
    set((state) => {
      const newStats: UserStats = {
        ...state.stats,
        totalAttempts: state.stats.totalAttempts + 1,
        totalCorrect: state.stats.totalCorrect + (correct ? 1 : 0),
      };
      const today = new Date().toISOString().slice(0, 10);
      if (state.stats.lastStreakDate !== today) {
        const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        newStats.streak = state.stats.lastStreakDate === yest ? state.stats.streak + 1 : 1;
        newStats.lastStreakDate = today;
      }
      persist({ ...state, stats: newStats });
      return { stats: newStats };
    });
  },

  visitLesson: (lessonId) => {
    set((state) => {
      const lp = state.lessons[lessonId] || {
        lessonId, vocabularyLearned: [], exercisesCompleted: [],
        testCompleted: false, completed: false,
      };
      lp.lastVisited = Date.now();
      const newLessons = { ...state.lessons, [lessonId]: lp };
      persist({ ...state, lessons: newLessons });
      return { lessons: newLessons };
    });
  },

  updateSettings: (s) => {
    set((state) => {
      const newSettings = { ...state.settings, ...s };
      persist({ ...state, settings: newSettings });
      return { settings: newSettings };
    });
  },

  resetProgress: async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    set({ lessons: {}, stats: defaultStats, settings: defaultSettings });
  },
}));

async function persist(state: { lessons: Record<number, LessonProgress>; stats: UserStats; settings: Settings }) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      lessons: state.lessons,
      stats: state.stats,
      settings: state.settings,
    }));
  } catch (e) {
    console.warn('Failed to persist progress:', e);
  }
}
