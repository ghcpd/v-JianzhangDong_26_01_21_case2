/**
 * ============================================================================
 * HABIT CONTEXT - GLOBAL STATE MANAGEMENT
 * ============================================================================
 * 
 * This context provides centralized state management for:
 * - All habits and their data
 * - User statistics and achievements
 * - Gamification state (points, levels, unlocked achievements)
 * 
 * Uses React Context API with useReducer for predictable state updates
 * and localStorage for persistence.
 */

import React, { createContext, useContext, useReducer, useEffect, useCallback, ReactNode } from 'react';
import { format, isToday, parseISO, differenceInDays, startOfDay } from 'date-fns';
import {
  Habit,
  HabitFormData,
  HabitStatus,
  UserStats,
  Achievement,
  ACHIEVEMENTS,
  AchievementType,
  createHabit,
  calculateLevel,
  HabitCategory,
} from '../types';

// ============================================================================
// STATE INTERFACE
// ============================================================================

interface HabitState {
  habits: Habit[];
  userStats: UserStats;
  newlyUnlockedAchievement: Achievement | null;
  showConfetti: boolean;
}

// ============================================================================
// ACTION TYPES
// ============================================================================

type HabitAction =
  | { type: 'LOAD_STATE'; payload: Partial<HabitState> }
  | { type: 'ADD_HABIT'; payload: HabitFormData }
  | { type: 'UPDATE_HABIT'; payload: { id: string; data: Partial<Habit> } }
  | { type: 'DELETE_HABIT'; payload: string }
  | { type: 'TOGGLE_HABIT_STATUS'; payload: string }
  | { type: 'COMPLETE_HABIT_TODAY'; payload: string }
  | { type: 'UNCOMPLETE_HABIT_TODAY'; payload: string }
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: Achievement }
  | { type: 'DISMISS_ACHIEVEMENT' }
  | { type: 'HIDE_CONFETTI' }
  | { type: 'SHOW_CONFETTI' };

// ============================================================================
// INITIAL STATE
// ============================================================================

const initialState: HabitState = {
  habits: [],
  userStats: {
    totalPoints: 0,
    currentLevel: 1,
    totalCompletions: 0,
    longestStreak: 0,
    currentDailyStreak: 0,
    habitsCreated: 0,
    achievementsUnlocked: [],
  },
  newlyUnlockedAchievement: null,
  showConfetti: false,
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Calculate streak for a habit based on completed dates
 */
const calculateStreak = (completedDates: string[]): number => {
  if (completedDates.length === 0) return 0;

  const sortedDates = [...completedDates]
    .map(d => startOfDay(parseISO(d)))
    .sort((a, b) => b.getTime() - a.getTime());

  let streak = 0;
  let currentDate = startOfDay(new Date());

  // Check if today is completed
  const todayStr = format(currentDate, 'yyyy-MM-dd');
  if (!completedDates.includes(todayStr)) {
    // If today isn't completed, start from yesterday
    currentDate = new Date(currentDate.getTime() - 24 * 60 * 60 * 1000);
  }

  for (const date of sortedDates) {
    const diff = differenceInDays(currentDate, date);
    
    if (diff === 0) {
      streak++;
      currentDate = new Date(currentDate.getTime() - 24 * 60 * 60 * 1000);
    } else if (diff > 0) {
      break;
    }
  }

  return streak;
};

/**
 * Check for newly unlocked achievements based on current stats
 */
const checkForAchievements = (
  habits: Habit[],
  userStats: UserStats
): Achievement | null => {
  for (const achievement of ACHIEVEMENTS) {
    // Skip already unlocked
    if (userStats.achievementsUnlocked.includes(achievement.id)) continue;

    let isUnlocked = false;

    switch (achievement.type) {
      case AchievementType.STREAK:
        isUnlocked = habits.some(h => h.currentStreak >= achievement.requirement);
        break;
      case AchievementType.COMPLETION:
        isUnlocked = userStats.totalCompletions >= achievement.requirement;
        break;
      case AchievementType.VARIETY:
        const uniqueCategories = new Set(habits.map(h => h.category));
        isUnlocked = uniqueCategories.size >= achievement.requirement;
        break;
      case AchievementType.MILESTONE:
        isUnlocked = habits.length >= achievement.requirement;
        break;
    }

    if (isUnlocked) {
      return { ...achievement, unlockedAt: new Date() };
    }
  }

  return null;
};

// ============================================================================
// REDUCER
// ============================================================================

const habitReducer = (state: HabitState, action: HabitAction): HabitState => {
  switch (action.type) {
    case 'LOAD_STATE': {
      return {
        ...state,
        ...action.payload,
        habits: (action.payload.habits || []).map(h => ({
          ...h,
          createdAt: new Date(h.createdAt),
          updatedAt: new Date(h.updatedAt),
        })),
      };
    }

    case 'ADD_HABIT': {
      const newHabit = createHabit(action.payload);
      const newHabits = [...state.habits, newHabit];
      const newStats = {
        ...state.userStats,
        habitsCreated: state.userStats.habitsCreated + 1,
      };

      // Check for milestone achievements
      const newAchievement = checkForAchievements(newHabits, newStats);
      if (newAchievement) {
        newStats.achievementsUnlocked = [...newStats.achievementsUnlocked, newAchievement.id];
        newStats.totalPoints += newAchievement.points;
        newStats.currentLevel = calculateLevel(newStats.totalPoints);
      }

      return {
        ...state,
        habits: newHabits,
        userStats: newStats,
        newlyUnlockedAchievement: newAchievement,
        showConfetti: !!newAchievement,
      };
    }

    case 'UPDATE_HABIT': {
      return {
        ...state,
        habits: state.habits.map(h =>
          h.id === action.payload.id
            ? { ...h, ...action.payload.data, updatedAt: new Date() }
            : h
        ),
      };
    }

    case 'DELETE_HABIT': {
      return {
        ...state,
        habits: state.habits.filter(h => h.id !== action.payload),
      };
    }

    case 'TOGGLE_HABIT_STATUS': {
      return {
        ...state,
        habits: state.habits.map(h =>
          h.id === action.payload
            ? {
                ...h,
                status: h.status === HabitStatus.ACTIVE ? HabitStatus.PAUSED : HabitStatus.ACTIVE,
                updatedAt: new Date(),
              }
            : h
        ),
      };
    }

    case 'COMPLETE_HABIT_TODAY': {
      const today = format(new Date(), 'yyyy-MM-dd');
      let newAchievement: Achievement | null = null;

      const newHabits = state.habits.map(h => {
        if (h.id !== action.payload) return h;
        if (h.completedDates.includes(today)) return h;

        const newCompletedDates = [...h.completedDates, today];
        const newStreak = calculateStreak(newCompletedDates);

        return {
          ...h,
          completedDates: newCompletedDates,
          currentStreak: newStreak,
          longestStreak: Math.max(h.longestStreak, newStreak),
          totalCompletions: h.totalCompletions + 1,
          updatedAt: new Date(),
        };
      });

      // Calculate new user stats
      const totalCompletions = newHabits.reduce((sum, h) => sum + h.totalCompletions, 0);
      const longestStreak = Math.max(...newHabits.map(h => h.longestStreak), 0);

      let newStats = {
        ...state.userStats,
        totalCompletions,
        longestStreak,
        totalPoints: state.userStats.totalPoints + 5, // 5 points per completion
      };

      // Check for new achievements
      newAchievement = checkForAchievements(newHabits, newStats);
      if (newAchievement) {
        newStats.achievementsUnlocked = [...newStats.achievementsUnlocked, newAchievement.id];
        newStats.totalPoints += newAchievement.points;
      }

      newStats.currentLevel = calculateLevel(newStats.totalPoints);

      return {
        ...state,
        habits: newHabits,
        userStats: newStats,
        newlyUnlockedAchievement: newAchievement,
        showConfetti: !!newAchievement,
      };
    }

    case 'UNCOMPLETE_HABIT_TODAY': {
      const today = format(new Date(), 'yyyy-MM-dd');

      const newHabits = state.habits.map(h => {
        if (h.id !== action.payload) return h;
        if (!h.completedDates.includes(today)) return h;

        const newCompletedDates = h.completedDates.filter(d => d !== today);
        const newStreak = calculateStreak(newCompletedDates);

        return {
          ...h,
          completedDates: newCompletedDates,
          currentStreak: newStreak,
          totalCompletions: Math.max(0, h.totalCompletions - 1),
          updatedAt: new Date(),
        };
      });

      const totalCompletions = newHabits.reduce((sum, h) => sum + h.totalCompletions, 0);

      return {
        ...state,
        habits: newHabits,
        userStats: {
          ...state.userStats,
          totalCompletions,
          totalPoints: Math.max(0, state.userStats.totalPoints - 5),
        },
      };
    }

    case 'UNLOCK_ACHIEVEMENT': {
      return {
        ...state,
        userStats: {
          ...state.userStats,
          achievementsUnlocked: [...state.userStats.achievementsUnlocked, action.payload.id],
          totalPoints: state.userStats.totalPoints + action.payload.points,
        },
        newlyUnlockedAchievement: action.payload,
        showConfetti: true,
      };
    }

    case 'DISMISS_ACHIEVEMENT': {
      return {
        ...state,
        newlyUnlockedAchievement: null,
      };
    }

    case 'SHOW_CONFETTI': {
      return { ...state, showConfetti: true };
    }

    case 'HIDE_CONFETTI': {
      return { ...state, showConfetti: false };
    }

    default:
      return state;
  }
};

// ============================================================================
// CONTEXT DEFINITION
// ============================================================================

interface HabitContextType {
  state: HabitState;
  addHabit: (data: HabitFormData) => void;
  updateHabit: (id: string, data: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  toggleHabitStatus: (id: string) => void;
  completeHabitToday: (id: string) => void;
  uncompleteHabitToday: (id: string) => void;
  dismissAchievement: () => void;
  hideConfetti: () => void;
  isHabitCompletedToday: (id: string) => boolean;
  getHabitsByCategory: (category: HabitCategory) => Habit[];
  getActiveHabits: () => Habit[];
  getTodayCompletionRate: () => number;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

// ============================================================================
// STORAGE KEY
// ============================================================================

const STORAGE_KEY = 'habit-quest-data';

// ============================================================================
// PROVIDER COMPONENT
// ============================================================================

interface HabitProviderProps {
  children: ReactNode;
}

export const HabitProvider: React.FC<HabitProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(habitReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      } catch (error) {
        console.error('Failed to load saved data:', error);
      }
    }
  }, []);

  // Save state to localStorage on changes
  useEffect(() => {
    const dataToSave = {
      habits: state.habits,
      userStats: state.userStats,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  }, [state.habits, state.userStats]);

  // Action creators
  const addHabit = useCallback((data: HabitFormData) => {
    dispatch({ type: 'ADD_HABIT', payload: data });
  }, []);

  const updateHabit = useCallback((id: string, data: Partial<Habit>) => {
    dispatch({ type: 'UPDATE_HABIT', payload: { id, data } });
  }, []);

  const deleteHabit = useCallback((id: string) => {
    dispatch({ type: 'DELETE_HABIT', payload: id });
  }, []);

  const toggleHabitStatus = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_HABIT_STATUS', payload: id });
  }, []);

  const completeHabitToday = useCallback((id: string) => {
    dispatch({ type: 'COMPLETE_HABIT_TODAY', payload: id });
  }, []);

  const uncompleteHabitToday = useCallback((id: string) => {
    dispatch({ type: 'UNCOMPLETE_HABIT_TODAY', payload: id });
  }, []);

  const dismissAchievement = useCallback(() => {
    dispatch({ type: 'DISMISS_ACHIEVEMENT' });
  }, []);

  const hideConfetti = useCallback(() => {
    dispatch({ type: 'HIDE_CONFETTI' });
  }, []);

  // Helper functions
  const isHabitCompletedToday = useCallback((id: string): boolean => {
    const habit = state.habits.find(h => h.id === id);
    if (!habit) return false;
    const today = format(new Date(), 'yyyy-MM-dd');
    return habit.completedDates.includes(today);
  }, [state.habits]);

  const getHabitsByCategory = useCallback((category: HabitCategory): Habit[] => {
    return state.habits.filter(h => h.category === category);
  }, [state.habits]);

  const getActiveHabits = useCallback((): Habit[] => {
    return state.habits.filter(h => h.status === HabitStatus.ACTIVE);
  }, [state.habits]);

  const getTodayCompletionRate = useCallback((): number => {
    const activeHabits = state.habits.filter(h => h.status === HabitStatus.ACTIVE);
    if (activeHabits.length === 0) return 0;
    
    const today = format(new Date(), 'yyyy-MM-dd');
    const completedToday = activeHabits.filter(h => h.completedDates.includes(today)).length;
    
    return Math.round((completedToday / activeHabits.length) * 100);
  }, [state.habits]);

  const value: HabitContextType = {
    state,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitStatus,
    completeHabitToday,
    uncompleteHabitToday,
    dismissAchievement,
    hideConfetti,
    isHabitCompletedToday,
    getHabitsByCategory,
    getActiveHabits,
    getTodayCompletionRate,
  };

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>;
};

// ============================================================================
// CUSTOM HOOK
// ============================================================================

export const useHabits = (): HabitContextType => {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};

export default HabitContext;
