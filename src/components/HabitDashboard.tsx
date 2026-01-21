/**
 * ============================================================================
 * HABIT DASHBOARD COMPONENT
 * ============================================================================
 * 
 * Main dashboard displaying all habits in a responsive grid layout.
 * Includes filtering, sorting, and analytics summary.
 * 
 * Design Decisions:
 * - Card grid layout that adapts to screen size
 * - Filter/sort bar for easy habit management
 * - Empty state with motivational messaging
 * - Smooth animations for habit cards
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import { Habit, HabitStatus, HabitCategory, FilterOption, SortOption } from '../types';
import HabitCard from './HabitCard';
import './HabitDashboard.css';

interface HabitDashboardProps {
  onEditHabit: (habit: Habit) => void;
}

const HabitDashboard: React.FC<HabitDashboardProps> = ({ onEditHabit }) => {
  const { state } = useHabits();
  const [filter, setFilter] = useState<FilterOption>(FilterOption.ALL);
  const [sort, setSort] = useState<SortOption>(SortOption.NEWEST);
  const [categoryFilter, setCategoryFilter] = useState<HabitCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter and sort habits
  const filteredHabits = useMemo(() => {
    let habits = [...state.habits];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      habits = habits.filter(
        (h) =>
          h.name.toLowerCase().includes(query) ||
          h.description?.toLowerCase().includes(query) ||
          h.category.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    switch (filter) {
      case FilterOption.ACTIVE:
        habits = habits.filter((h) => h.status === HabitStatus.ACTIVE);
        break;
      case FilterOption.PAUSED:
        habits = habits.filter((h) => h.status === HabitStatus.PAUSED);
        break;
      case FilterOption.BY_CATEGORY:
        if (categoryFilter) {
          habits = habits.filter((h) => h.category === categoryFilter);
        }
        break;
    }

    // Apply sorting
    switch (sort) {
      case SortOption.NEWEST:
        habits.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case SortOption.OLDEST:
        habits.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case SortOption.STREAK:
        habits.sort((a, b) => b.currentStreak - a.currentStreak);
        break;
      case SortOption.COMPLETIONS:
        habits.sort((a, b) => b.totalCompletions - a.totalCompletions);
        break;
      case SortOption.NAME:
        habits.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return habits;
  }, [state.habits, filter, sort, categoryFilter, searchQuery]);

  // Get unique categories for filter dropdown
  const availableCategories = useMemo(() => {
    return [...new Set(state.habits.map((h) => h.category))];
  }, [state.habits]);

  return (
    <div className="habit-dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h2>🎯 Your Habits</h2>
          <span className="habit-count">{state.habits.length} habits</span>
        </div>

        {/* Search Bar */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search habits..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Filter and Sort Bar */}
      <div className="filter-bar">
        {/* Filter Options */}
        <div className="filter-group">
          <label>Filter:</label>
          <select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value as FilterOption);
              if (e.target.value !== FilterOption.BY_CATEGORY) {
                setCategoryFilter(null);
              }
            }}
          >
            {Object.values(FilterOption).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          {/* Category sub-filter */}
          {filter === FilterOption.BY_CATEGORY && (
            <select
              value={categoryFilter || ''}
              onChange={(e) => setCategoryFilter(e.target.value as HabitCategory)}
            >
              <option value="">All Categories</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Sort Options */}
        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)}>
            {Object.values(SortOption).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Habits Grid */}
      {filteredHabits.length > 0 ? (
        <motion.div className="habits-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredHabits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} onEdit={onEditHabit} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* Empty State */
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {state.habits.length === 0 ? (
            <>
              <div className="empty-icon">🌱</div>
              <h3>Start Your Journey!</h3>
              <p>
                Create your first habit and begin building the life you want.
                <br />
                Every great achievement starts with a single step.
              </p>
            </>
          ) : (
            <>
              <div className="empty-icon">🔍</div>
              <h3>No habits found</h3>
              <p>Try adjusting your filters or search query.</p>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default HabitDashboard;
