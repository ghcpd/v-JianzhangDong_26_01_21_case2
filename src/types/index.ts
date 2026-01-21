/**
 * TypeScript Type Definitions for Habit Tracker
 * 
 * This file contains all the core types used throughout the application,
 * ensuring type safety and clear data structures.
 */

// Category types for habit classification
export type HabitCategory = 'Health' | 'Learning' | 'Productivity' | 'Fitness' | 'Mindfulness' | 'Social' | 'Creative';

// Frequency options for habit tracking
export type HabitFrequency = 'Daily' | 'Weekly' | '3x per week';

// Status for active or paused habits
export type HabitStatus = 'active' | 'paused';

/**
 * Habit Interface
 * Represents a single habit with all its properties
 */
export interface Habit {
  id: string;                    // Unique identifier
  name: string;                  // Habit name (e.g., "Morning Jog")
  category: HabitCategory;       // Classification category
  frequency: HabitFrequency;     // How often to perform
  color: string;                 // Visual accent color (hex code)
  icon: string;                  // Emoji icon for visual appeal
  status: HabitStatus;           // Active or paused
  createdAt: string;             // ISO date string
  completedDates: string[];      // Array of ISO date strings when completed
  currentStreak: number;         // Current consecutive days
  longestStreak: number;         // Best streak achieved
}

/**
 * Achievement Interface
 * Represents unlockable achievements for gamification
 */
export interface Achievement {
  id: string;                    // Unique identifier
  name: string;                  // Achievement name
  description: string;           // What the user accomplished
  icon: string;                  // Emoji icon
  unlockedAt?: string;           // ISO date when unlocked (undefined if locked)
  requirement: number;           // Number needed to unlock
}

/**
 * User Stats Interface
 * Tracks overall user progress and gamification metrics
 */
export interface UserStats {
  totalPoints: number;           // Accumulated points
  level: number;                 // Current user level
  habitsCompleted: number;       // Total habit completions
  achievements: Achievement[];   // All achievements (locked and unlocked)
}

/**
 * Filter Options for Dashboard
 * Allows users to sort and filter habits
 */
export interface FilterOptions {
  category: HabitCategory | 'All';
  sortBy: 'name' | 'streak' | 'recent';
  showPaused: boolean;
}
