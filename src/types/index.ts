/**
 * ============================================================================
 * HABIT TRACKER - TYPE DEFINITIONS
 * ============================================================================
 * 
 * This file contains all TypeScript interfaces and types used throughout
 * the gamified habit tracking application.
 * 
 * Design Philosophy:
 * - Strong typing for all data structures
 * - Enum-based categories for type safety
 * - Separate types for UI state vs data state
 */

import { v4 as uuidv4 } from 'uuid';

// ============================================================================
// CATEGORY DEFINITIONS
// ============================================================================

/**
 * HabitCategory represents the different categories a habit can belong to.
 * Each category has an associated color and icon for visual distinction.
 */
export enum HabitCategory {
  HEALTH = 'Health',
  LEARNING = 'Learning',
  PRODUCTIVITY = 'Productivity',
  FITNESS = 'Fitness',
  MINDFULNESS = 'Mindfulness',
  SOCIAL = 'Social',
  CREATIVITY = 'Creativity',
  FINANCE = 'Finance',
}

/**
 * Frequency options for habit tracking
 */
export enum HabitFrequency {
  DAILY = 'Daily',
  WEEKDAYS = 'Weekdays',
  WEEKENDS = 'Weekends',
  WEEKLY = 'Weekly',
  CUSTOM = 'Custom',
}

/**
 * Status of a habit
 */
export enum HabitStatus {
  ACTIVE = 'Active',
  PAUSED = 'Paused',
  COMPLETED = 'Completed',
}

// ============================================================================
// CATEGORY COLOR MAPPING
// ============================================================================

/**
 * Color palette for each habit category
 * These are vibrant, playful colors designed to motivate users
 * 
 * Color Psychology:
 * - Health: Green (vitality, growth)
 * - Learning: Blue (wisdom, trust)
 * - Productivity: Purple (ambition, creativity)
 * - Fitness: Orange (energy, enthusiasm)
 * - Mindfulness: Teal (calm, clarity)
 * - Social: Pink (connection, warmth)
 * - Creativity: Yellow (inspiration, optimism)
 * - Finance: Emerald (prosperity, stability)
 */
export const CATEGORY_COLORS: Record<HabitCategory, { primary: string; light: string; gradient: string }> = {
  [HabitCategory.HEALTH]: {
    primary: '#22c55e',
    light: '#dcfce7',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
  },
  [HabitCategory.LEARNING]: {
    primary: '#3b82f6',
    light: '#dbeafe',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
  },
  [HabitCategory.PRODUCTIVITY]: {
    primary: '#8b5cf6',
    light: '#ede9fe',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
  },
  [HabitCategory.FITNESS]: {
    primary: '#f97316',
    light: '#ffedd5',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
  },
  [HabitCategory.MINDFULNESS]: {
    primary: '#14b8a6',
    light: '#ccfbf1',
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
  },
  [HabitCategory.SOCIAL]: {
    primary: '#ec4899',
    light: '#fce7f3',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
  },
  [HabitCategory.CREATIVITY]: {
    primary: '#eab308',
    light: '#fef9c3',
    gradient: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
  },
  [HabitCategory.FINANCE]: {
    primary: '#10b981',
    light: '#d1fae5',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
  },
};

/**
 * Icons for each category (using emoji for simplicity)
 */
export const CATEGORY_ICONS: Record<HabitCategory, string> = {
  [HabitCategory.HEALTH]: '💚',
  [HabitCategory.LEARNING]: '📚',
  [HabitCategory.PRODUCTIVITY]: '⚡',
  [HabitCategory.FITNESS]: '💪',
  [HabitCategory.MINDFULNESS]: '🧘',
  [HabitCategory.SOCIAL]: '👥',
  [HabitCategory.CREATIVITY]: '🎨',
  [HabitCategory.FINANCE]: '💰',
};

// ============================================================================
// HABIT DATA STRUCTURES
// ============================================================================

/**
 * Represents a single habit entry
 */
export interface Habit {
  id: string;
  name: string;
  description?: string;
  category: HabitCategory;
  frequency: HabitFrequency;
  status: HabitStatus;
  customIcon?: string;
  customColor?: string;
  createdAt: Date;
  updatedAt: Date;
  // Tracking data
  completedDates: string[]; // ISO date strings
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
}

/**
 * Form data for creating/editing a habit
 */
export interface HabitFormData {
  name: string;
  description: string;
  category: HabitCategory;
  frequency: HabitFrequency;
  customIcon: string;
  customColor: string;
}

/**
 * Factory function to create a new habit with defaults
 */
export const createHabit = (data: HabitFormData): Habit => ({
  id: uuidv4(),
  name: data.name,
  description: data.description || undefined,
  category: data.category,
  frequency: data.frequency,
  status: HabitStatus.ACTIVE,
  customIcon: data.customIcon || undefined,
  customColor: data.customColor || undefined,
  createdAt: new Date(),
  updatedAt: new Date(),
  completedDates: [],
  currentStreak: 0,
  longestStreak: 0,
  totalCompletions: 0,
});

// ============================================================================
// ACHIEVEMENT SYSTEM
// ============================================================================

/**
 * Achievement types for gamification
 */
export enum AchievementType {
  STREAK = 'Streak',
  COMPLETION = 'Completion',
  VARIETY = 'Variety',
  CONSISTENCY = 'Consistency',
  MILESTONE = 'Milestone',
}

/**
 * Rarity levels for achievements (affects visual styling)
 */
export enum AchievementRarity {
  COMMON = 'Common',
  RARE = 'Rare',
  EPIC = 'Epic',
  LEGENDARY = 'Legendary',
}

/**
 * Achievement definition
 */
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: AchievementType;
  rarity: AchievementRarity;
  requirement: number;
  points: number;
  unlockedAt?: Date;
}

/**
 * Rarity colors for achievement badges
 */
export const RARITY_COLORS: Record<AchievementRarity, { primary: string; gradient: string }> = {
  [AchievementRarity.COMMON]: {
    primary: '#9ca3af',
    gradient: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
  },
  [AchievementRarity.RARE]: {
    primary: '#3b82f6',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
  },
  [AchievementRarity.EPIC]: {
    primary: '#a855f7',
    gradient: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
  },
  [AchievementRarity.LEGENDARY]: {
    primary: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  },
};

/**
 * Predefined achievements for the system
 */
export const ACHIEVEMENTS: Achievement[] = [
  // Streak Achievements
  {
    id: 'streak-3',
    name: 'Getting Started',
    description: 'Complete a habit for 3 days in a row',
    icon: '🔥',
    type: AchievementType.STREAK,
    rarity: AchievementRarity.COMMON,
    requirement: 3,
    points: 10,
  },
  {
    id: 'streak-7',
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '⚔️',
    type: AchievementType.STREAK,
    rarity: AchievementRarity.RARE,
    requirement: 7,
    points: 25,
  },
  {
    id: 'streak-30',
    name: 'Monthly Master',
    description: 'Achieve a 30-day streak',
    icon: '👑',
    type: AchievementType.STREAK,
    rarity: AchievementRarity.EPIC,
    requirement: 30,
    points: 100,
  },
  {
    id: 'streak-100',
    name: 'Centurion',
    description: 'Reach a 100-day streak',
    icon: '🏆',
    type: AchievementType.STREAK,
    rarity: AchievementRarity.LEGENDARY,
    requirement: 100,
    points: 500,
  },
  // Completion Achievements
  {
    id: 'complete-10',
    name: 'First Steps',
    description: 'Complete habits 10 times',
    icon: '👟',
    type: AchievementType.COMPLETION,
    rarity: AchievementRarity.COMMON,
    requirement: 10,
    points: 15,
  },
  {
    id: 'complete-50',
    name: 'Habit Builder',
    description: 'Complete habits 50 times',
    icon: '🏗️',
    type: AchievementType.COMPLETION,
    rarity: AchievementRarity.RARE,
    requirement: 50,
    points: 50,
  },
  {
    id: 'complete-200',
    name: 'Habit Champion',
    description: 'Complete habits 200 times',
    icon: '🎖️',
    type: AchievementType.COMPLETION,
    rarity: AchievementRarity.EPIC,
    requirement: 200,
    points: 150,
  },
  {
    id: 'complete-500',
    name: 'Habit Legend',
    description: 'Complete habits 500 times',
    icon: '⭐',
    type: AchievementType.COMPLETION,
    rarity: AchievementRarity.LEGENDARY,
    requirement: 500,
    points: 300,
  },
  // Variety Achievements
  {
    id: 'variety-3',
    name: 'Curious Mind',
    description: 'Track habits in 3 different categories',
    icon: '🌈',
    type: AchievementType.VARIETY,
    rarity: AchievementRarity.COMMON,
    requirement: 3,
    points: 20,
  },
  {
    id: 'variety-6',
    name: 'Renaissance Soul',
    description: 'Track habits in 6 different categories',
    icon: '🎭',
    type: AchievementType.VARIETY,
    rarity: AchievementRarity.EPIC,
    requirement: 6,
    points: 75,
  },
  // Milestone Achievements
  {
    id: 'habits-5',
    name: 'Habit Collector',
    description: 'Create 5 different habits',
    icon: '📋',
    type: AchievementType.MILESTONE,
    rarity: AchievementRarity.RARE,
    requirement: 5,
    points: 30,
  },
  {
    id: 'habits-10',
    name: 'Life Designer',
    description: 'Create 10 different habits',
    icon: '✨',
    type: AchievementType.MILESTONE,
    rarity: AchievementRarity.EPIC,
    requirement: 10,
    points: 100,
  },
];

// ============================================================================
// USER PROGRESS & STATS
// ============================================================================

/**
 * User level thresholds (points required for each level)
 */
export const LEVEL_THRESHOLDS = [
  0, 50, 150, 300, 500, 750, 1000, 1500, 2000, 3000, 
  4000, 5500, 7000, 9000, 11000, 14000, 17000, 21000, 25000, 30000,
];

/**
 * Level titles for gamification
 */
export const LEVEL_TITLES = [
  'Novice', 'Apprentice', 'Initiate', 'Practitioner', 'Adept',
  'Expert', 'Master', 'Grandmaster', 'Champion', 'Legend',
  'Mythic', 'Divine', 'Transcendent', 'Immortal', 'Cosmic',
  'Universal', 'Ethereal', 'Omniscient', 'Absolute', 'Infinite',
];

/**
 * User statistics and progress
 */
export interface UserStats {
  totalPoints: number;
  currentLevel: number;
  totalCompletions: number;
  longestStreak: number;
  currentDailyStreak: number;
  habitsCreated: number;
  achievementsUnlocked: string[]; // Achievement IDs
}

/**
 * Calculate user level from points
 */
export const calculateLevel = (points: number): number => {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (points >= LEVEL_THRESHOLDS[i]) {
      return i + 1;
    }
  }
  return 1;
};

/**
 * Get points needed for next level
 */
export const getPointsForNextLevel = (currentLevel: number): number => {
  if (currentLevel >= LEVEL_THRESHOLDS.length) {
    return LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  }
  return LEVEL_THRESHOLDS[currentLevel];
};

/**
 * Get level title
 */
export const getLevelTitle = (level: number): string => {
  return LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)] || 'Infinite';
};

// ============================================================================
// FILTER & SORT OPTIONS
// ============================================================================

/**
 * Filter options for habit dashboard
 */
export enum FilterOption {
  ALL = 'All',
  ACTIVE = 'Active',
  PAUSED = 'Paused',
  BY_CATEGORY = 'By Category',
}

/**
 * Sort options for habit dashboard
 */
export enum SortOption {
  NEWEST = 'Newest',
  OLDEST = 'Oldest',
  STREAK = 'Highest Streak',
  COMPLETIONS = 'Most Completions',
  NAME = 'Name A-Z',
}

// ============================================================================
// ANALYTICS DATA STRUCTURES
// ============================================================================

/**
 * Data point for charts and graphs
 */
export interface DataPoint {
  date: string;
  value: number;
  label?: string;
}

/**
 * Weekly summary data
 */
export interface WeeklySummary {
  weekStart: Date;
  weekEnd: Date;
  completionRate: number;
  totalCompletions: number;
  bestDay: string;
  worstDay: string;
}
