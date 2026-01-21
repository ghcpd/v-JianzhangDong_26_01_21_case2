/**
 * Main App Component
 * 
 * Root component that orchestrates the entire application.
 * 
 * State Management:
 * - Manages habits array
 * - Tracks user stats (points, level, achievements)
 * - Handles filter options
 * - Controls form visibility
 * 
 * Features:
 * - Add new habits
 * - Complete habits (with streak tracking)
 * - Pause/resume habits
 * - Delete habits (with confirmation)
 * - Filter and sort habits
 * - Track achievements and gamification
 * 
 * Data Persistence:
 * - All data is saved to localStorage
 * - Data is loaded on app initialization
 */

import React, { useState, useEffect } from 'react';
import { Habit, UserStats, FilterOptions } from './types';
import { saveHabits, loadHabits, saveStats, loadStats } from './utils/storage';
import {
  calculatePoints,
  calculateLevel,
  initializeAchievements,
  checkAchievements,
  calculateStreak
} from './utils/gamification';
import HabitForm from './components/HabitForm';
import HabitDashboard from './components/HabitDashboard';
import AchievementsBadge from './components/AchievementsBadge';
import ConfirmDialog from './components/ConfirmDialog';
import './App.css';

const App: React.FC = () => {
  // State management
  const [habits, setHabits] = useState<Habit[]>([]);
  const [stats, setStats] = useState<UserStats>({
    totalPoints: 0,
    level: 1,
    habitsCompleted: 0,
    achievements: initializeAchievements()
  });
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    category: 'All',
    sortBy: 'recent',
    showPaused: true
  });
  const [deleteConfirm, setDeleteConfirm] = useState<{ isOpen: boolean; habitId: string | null }>({
    isOpen: false,
    habitId: null
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const loadedHabits = loadHabits();
    const loadedStats = loadStats();
    
    // Initialize achievements if not present
    if (loadedStats.achievements.length === 0) {
      loadedStats.achievements = initializeAchievements();
    }
    
    setHabits(loadedHabits);
    setStats(loadedStats);
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (habits.length > 0 || stats.habitsCompleted > 0) {
      saveHabits(habits);
      saveStats(stats);
    }
  }, [habits, stats]);

  /**
   * Add a new habit
   */
  const handleAddHabit = (habitData: Omit<Habit, 'id' | 'createdAt' | 'completedDates' | 'currentStreak' | 'longestStreak' | 'status'>) => {
    const newHabit: Habit = {
      ...habitData,
      id: `habit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      completedDates: [],
      currentStreak: 0,
      longestStreak: 0,
      status: 'active'
    };

    const updatedHabits = [...habits, newHabit];
    setHabits(updatedHabits);
    setShowForm(false);

    // Check for achievements (like "first habit")
    const updatedAchievements = checkAchievements(stats, updatedHabits);
    setStats({ ...stats, achievements: updatedAchievements });
  };

  /**
   * Mark a habit as completed for today
   */
  const handleCompleteHabit = (habitId: string) => {
    const today = new Date().toISOString();

    setHabits(prevHabits => {
      const updatedHabits = prevHabits.map(habit => {
        if (habit.id === habitId) {
          const updatedCompletedDates = [...habit.completedDates, today];
          const newStreak = calculateStreak(updatedCompletedDates);
          const newLongestStreak = Math.max(habit.longestStreak, newStreak);

          return {
            ...habit,
            completedDates: updatedCompletedDates,
            currentStreak: newStreak,
            longestStreak: newLongestStreak
          };
        }
        return habit;
      });

      // Update stats (points, level, achievements)
      const habit = prevHabits.find(h => h.id === habitId)!;
      const pointsEarned = calculatePoints(habit);
      const newTotalPoints = stats.totalPoints + pointsEarned;
      const newLevel = calculateLevel(newTotalPoints);
      const newHabitsCompleted = stats.habitsCompleted + 1;

      const updatedStats: UserStats = {
        totalPoints: newTotalPoints,
        level: newLevel,
        habitsCompleted: newHabitsCompleted,
        achievements: checkAchievements(
          { ...stats, totalPoints: newTotalPoints, level: newLevel, habitsCompleted: newHabitsCompleted },
          updatedHabits
        )
      };

      setStats(updatedStats);

      return updatedHabits;
    });
  };

  /**
   * Toggle pause status of a habit
   */
  const handlePauseHabit = (habitId: string) => {
    setHabits(prevHabits =>
      prevHabits.map(habit =>
        habit.id === habitId
          ? { ...habit, status: habit.status === 'active' ? 'paused' : 'active' }
          : habit
      )
    );
  };

  /**
   * Delete a habit (with confirmation)
   */
  const handleDeleteHabit = (habitId: string) => {
    setDeleteConfirm({ isOpen: true, habitId });
  };

  const confirmDelete = () => {
    if (deleteConfirm.habitId) {
      setHabits(prevHabits => prevHabits.filter(habit => habit.id !== deleteConfirm.habitId));
    }
    setDeleteConfirm({ isOpen: false, habitId: null });
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">🎯</span>
            Habit Tracker
          </h1>
          <p className="app-subtitle">Level up your life, one habit at a time!</p>
        </div>
        <button
          className="add-habit-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? '✕ Close' : '+ New Habit'}
        </button>
      </header>

      <div className="app-container">
        {/* Gamification Section */}
        <AchievementsBadge stats={stats} />

        {/* Habit Form */}
        {showForm && (
          <HabitForm
            onSubmit={handleAddHabit}
            onCancel={() => setShowForm(false)}
          />
        )}

        {/* Habit Dashboard */}
        <HabitDashboard
          habits={habits}
          filters={filters}
          onFilterChange={setFilters}
          onComplete={handleCompleteHabit}
          onPause={handlePauseHabit}
          onDelete={handleDeleteHabit}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title="Delete Habit?"
        message="Are you sure you want to delete this habit? This action cannot be undone and all progress will be lost."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false, habitId: null })}
      />

      {/* Footer */}
      <footer className="app-footer">
        <p>Made with ❤️ for building better habits</p>
      </footer>
    </div>
  );
};

export default App;
