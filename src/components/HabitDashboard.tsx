/**
 * HabitDashboard Component
 * 
 * Main dashboard for displaying and managing habits.
 * 
 * Features:
 * - Filter and sort controls
 * - Grid layout of habit cards
 * - Empty state with motivational message
 * - Responsive design
 * 
 * Filter Options:
 * - By category (All, Health, Learning, etc.)
 * - Sort by name, streak, or recent
 * - Toggle to show/hide paused habits
 */

import React from 'react';
import { Habit, FilterOptions, HabitCategory } from '../types';
import HabitCard from './HabitCard';
import { isCompletedToday } from '../utils/gamification';
import './HabitDashboard.css';

interface HabitDashboardProps {
  habits: Habit[];
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  onComplete: (habitId: string) => void;
  onPause: (habitId: string) => void;
  onDelete: (habitId: string) => void;
}

const CATEGORIES: (HabitCategory | 'All')[] = ['All', 'Health', 'Learning', 'Productivity', 'Fitness', 'Mindfulness', 'Social', 'Creative'];

const HabitDashboard: React.FC<HabitDashboardProps> = ({
  habits,
  filters,
  onFilterChange,
  onComplete,
  onPause,
  onDelete
}) => {
  // Filter habits based on current filters
  const filteredHabits = habits
    .filter(habit => {
      // Category filter
      if (filters.category !== 'All' && habit.category !== filters.category) {
        return false;
      }
      // Status filter (show paused or not)
      if (!filters.showPaused && habit.status === 'paused') {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      // Sort habits based on selected option
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'streak':
          return b.currentStreak - a.currentStreak;
        case 'recent':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

  return (
    <div className="habit-dashboard">
      {/* Filter Controls */}
      <div className="dashboard-controls">
        <div className="filter-section">
          <label className="filter-label">Category:</label>
          <div className="category-filters">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${filters.category === cat ? 'active' : ''}`}
                onClick={() => onFilterChange({ ...filters, category: cat })}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="sort-section">
          <label className="filter-label">Sort By:</label>
          <select
            className="sort-select"
            value={filters.sortBy}
            onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
          >
            <option value="recent">Recent</option>
            <option value="name">Name</option>
            <option value="streak">Streak</option>
          </select>

          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={filters.showPaused}
              onChange={(e) => onFilterChange({ ...filters, showPaused: e.target.checked })}
            />
            Show Paused
          </label>
        </div>
      </div>

      {/* Habit Count */}
      {habits.length > 0 && (
        <div className="habit-count">
          Showing {filteredHabits.length} of {habits.length} habits
        </div>
      )}

      {/* Habit Grid */}
      {filteredHabits.length > 0 ? (
        <div className="habits-grid">
          {filteredHabits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onComplete={onComplete}
              onPause={onPause}
              onDelete={onDelete}
              isCompletedToday={isCompletedToday(habit.completedDates)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          {habits.length === 0 ? (
            <>
              <div className="empty-icon">🌱</div>
              <h3 className="empty-title">No habits yet!</h3>
              <p className="empty-message">
                Start your journey by creating your first habit above.
              </p>
            </>
          ) : (
            <>
              <div className="empty-icon">🔍</div>
              <h3 className="empty-title">No habits match your filters</h3>
              <p className="empty-message">
                Try adjusting your filter settings.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default HabitDashboard;
