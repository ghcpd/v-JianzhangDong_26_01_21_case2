/**
 * Gamification Logic and Achievement System
 * 
 * This module handles all gamification mechanics including:
 * - Points calculation
 * - Level progression
 * - Achievement unlocking
 * - Streak calculations
 */

import { Habit, Achievement, UserStats } from '../types';

/**
 * Points awarded for completing a habit
 */
const POINTS_PER_COMPLETION = 10;

/**
 * Bonus points for maintaining streaks
 */
const STREAK_BONUS_MULTIPLIER = 2;

/**
 * Points required per level (increases with each level)
 */
const POINTS_PER_LEVEL = 100;

/**
 * Calculate points earned from completing a habit
 * Includes bonus for streaks
 */
export const calculatePoints = (habit: Habit): number => {
  let points = POINTS_PER_COMPLETION;
  
  // Bonus points for streaks (every 7 days adds bonus)
  if (habit.currentStreak > 0 && habit.currentStreak % 7 === 0) {
    points += habit.currentStreak * STREAK_BONUS_MULTIPLIER;
  }
  
  return points;
};

/**
 * Calculate user level based on total points
 */
export const calculateLevel = (totalPoints: number): number => {
  return Math.floor(totalPoints / POINTS_PER_LEVEL) + 1;
};

/**
 * Calculate progress to next level (0-100%)
 */
export const calculateLevelProgress = (totalPoints: number): number => {
  const currentLevelPoints = totalPoints % POINTS_PER_LEVEL;
  return (currentLevelPoints / POINTS_PER_LEVEL) * 100;
};

/**
 * Define all available achievements
 * These unlock based on user actions and milestones
 */
export const initializeAchievements = (): Achievement[] => {
  return [
    {
      id: 'first-habit',
      name: 'Getting Started',
      description: 'Create your first habit',
      icon: '🌱',
      requirement: 1
    },
    {
      id: 'habit-master',
      name: 'Habit Master',
      description: 'Create 10 habits',
      icon: '👑',
      requirement: 10
    },
    {
      id: 'first-week',
      name: 'Week Warrior',
      description: 'Maintain a 7-day streak',
      icon: '🔥',
      requirement: 7
    },
    {
      id: 'consistency-king',
      name: 'Consistency King',
      description: 'Maintain a 30-day streak',
      icon: '💎',
      requirement: 30
    },
    {
      id: 'century-club',
      name: 'Century Club',
      description: 'Complete 100 habits',
      icon: '💯',
      requirement: 100
    },
    {
      id: 'dedicated',
      name: 'Dedicated',
      description: 'Complete 500 habits',
      icon: '⭐',
      requirement: 500
    },
    {
      id: 'level-5',
      name: 'Rising Star',
      description: 'Reach level 5',
      icon: '🌟',
      requirement: 5
    },
    {
      id: 'level-10',
      name: 'Champion',
      description: 'Reach level 10',
      icon: '🏆',
      requirement: 10
    }
  ];
};

/**
 * Check and unlock achievements based on current stats
 * Returns updated achievements array with newly unlocked achievements
 */
export const checkAchievements = (
  stats: UserStats,
  habits: Habit[]
): Achievement[] => {
  const now = new Date().toISOString();
  const totalHabits = habits.length;
  const maxStreak = Math.max(...habits.map(h => h.longestStreak), 0);
  
  return stats.achievements.map(achievement => {
    // Skip if already unlocked
    if (achievement.unlockedAt) {
      return achievement;
    }
    
    // Check unlock conditions
    let shouldUnlock = false;
    
    switch (achievement.id) {
      case 'first-habit':
        shouldUnlock = totalHabits >= 1;
        break;
      case 'habit-master':
        shouldUnlock = totalHabits >= 10;
        break;
      case 'first-week':
        shouldUnlock = maxStreak >= 7;
        break;
      case 'consistency-king':
        shouldUnlock = maxStreak >= 30;
        break;
      case 'century-club':
        shouldUnlock = stats.habitsCompleted >= 100;
        break;
      case 'dedicated':
        shouldUnlock = stats.habitsCompleted >= 500;
        break;
      case 'level-5':
        shouldUnlock = stats.level >= 5;
        break;
      case 'level-10':
        shouldUnlock = stats.level >= 10;
        break;
    }
    
    // Unlock if conditions met
    if (shouldUnlock) {
      return { ...achievement, unlockedAt: now };
    }
    
    return achievement;
  });
};

/**
 * Calculate current streak for a habit
 * Checks if habit was completed yesterday and counts consecutive days
 */
export const calculateStreak = (completedDates: string[]): number => {
  if (completedDates.length === 0) return 0;
  
  // Sort dates in descending order
  const sortedDates = [...completedDates].sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  let streak = 0;
  let checkDate = new Date(today);
  
  // Check if completed today
  const lastCompleted = new Date(sortedDates[0]);
  lastCompleted.setHours(0, 0, 0, 0);
  
  if (lastCompleted.getTime() === today.getTime()) {
    streak = 1;
    checkDate.setDate(checkDate.getDate() - 1);
  } else if (lastCompleted.getTime() < today.getTime() - 86400000) {
    // If last completion was before yesterday, streak is broken
    return 0;
  } else {
    // Completed yesterday
    streak = 1;
    checkDate = new Date(lastCompleted);
    checkDate.setDate(checkDate.getDate() - 1);
  }
  
  // Count consecutive days
  for (let i = (lastCompleted.getTime() === today.getTime() ? 1 : 0); i < sortedDates.length; i++) {
    const date = new Date(sortedDates[i]);
    date.setHours(0, 0, 0, 0);
    
    if (date.getTime() === checkDate.getTime()) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
};

/**
 * Check if habit was completed today
 */
export const isCompletedToday = (completedDates: string[]): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return completedDates.some(dateStr => {
    const date = new Date(dateStr);
    date.setHours(0, 0, 0, 0);
    return date.getTime() === today.getTime();
  });
};
