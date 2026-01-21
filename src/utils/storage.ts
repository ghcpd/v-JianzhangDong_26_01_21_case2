/**
 * Local Storage Utility Functions
 * 
 * Handles persistence of habits and user stats to browser's localStorage.
 * This allows data to persist across browser sessions.
 */

import { Habit, UserStats } from '../types';

// Storage keys for localStorage
const HABITS_KEY = 'habit-tracker-habits';
const STATS_KEY = 'habit-tracker-stats';

/**
 * Save habits array to localStorage
 */
export const saveHabits = (habits: Habit[]): void => {
  try {
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error('Error saving habits to localStorage:', error);
  }
};

/**
 * Load habits array from localStorage
 * Returns empty array if no data found
 */
export const loadHabits = (): Habit[] => {
  try {
    const stored = localStorage.getItem(HABITS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading habits from localStorage:', error);
    return [];
  }
};

/**
 * Save user stats to localStorage
 */
export const saveStats = (stats: UserStats): void => {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Error saving stats to localStorage:', error);
  }
};

/**
 * Load user stats from localStorage
 * Returns default stats if no data found
 */
export const loadStats = (): UserStats => {
  try {
    const stored = localStorage.getItem(STATS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading stats from localStorage:', error);
  }
  
  // Return default stats if nothing stored
  return {
    totalPoints: 0,
    level: 1,
    habitsCompleted: 0,
    achievements: []
  };
};

/**
 * Clear all data from localStorage (useful for reset)
 */
export const clearAllData = (): void => {
  try {
    localStorage.removeItem(HABITS_KEY);
    localStorage.removeItem(STATS_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};
