/**
 * ============================================================================
 * HABIT CARD COMPONENT
 * ============================================================================
 * 
 * Individual habit card displayed in the dashboard grid.
 * Shows habit name, category, streak, progress, and completion status.
 * 
 * Design Decisions:
 * - Category-based color coding for visual organization
 * - Prominent streak counter for gamification motivation
 * - Large tap target for mobile usability
 * - Micro-animations for delightful interactions
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { useHabits } from '../context/HabitContext';
import { Habit, HabitStatus, CATEGORY_COLORS, CATEGORY_ICONS } from '../types';
import ConfirmModal from './ConfirmModal';
import './HabitCard.css';

interface HabitCardProps {
  habit: Habit;
  onEdit: (habit: Habit) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, onEdit }) => {
  const { completeHabitToday, uncompleteHabitToday, isHabitCompletedToday, toggleHabitStatus, deleteHabit } = useHabits();
  const [showMenu, setShowMenu] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showPauseConfirm, setShowPauseConfirm] = useState(false);

  const isCompleted = isHabitCompletedToday(habit.id);
  const isPaused = habit.status === HabitStatus.PAUSED;
  const categoryColor = CATEGORY_COLORS[habit.category];
  const categoryIcon = habit.customIcon || CATEGORY_ICONS[habit.category];

  // Handle completion toggle
  const handleToggleComplete = () => {
    if (isPaused) return;
    
    if (isCompleted) {
      uncompleteHabitToday(habit.id);
    } else {
      completeHabitToday(habit.id);
    }
  };

  // Handle pause/resume
  const handlePauseToggle = () => {
    if (!isPaused) {
      setShowPauseConfirm(true);
    } else {
      toggleHabitStatus(habit.id);
    }
    setShowMenu(false);
  };

  // Confirm pause
  const confirmPause = () => {
    toggleHabitStatus(habit.id);
    setShowPauseConfirm(false);
  };

  // Handle delete
  const handleDelete = () => {
    setShowDeleteConfirm(true);
    setShowMenu(false);
  };

  // Confirm delete
  const confirmDelete = () => {
    deleteHabit(habit.id);
    setShowDeleteConfirm(false);
  };

  // Calculate weekly progress (last 7 days)
  const getWeeklyProgress = (): boolean[] => {
    const result: boolean[] = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      result.push(habit.completedDates.includes(dateStr));
    }
    
    return result;
  };

  const weeklyProgress = getWeeklyProgress();
  const weeklyCompletions = weeklyProgress.filter(Boolean).length;

  return (
    <>
      <motion.div
        className={`habit-card ${isCompleted ? 'completed' : ''} ${isPaused ? 'paused' : ''}`}
        layout
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        whileHover={{ y: -4 }}
        style={{
          '--category-color': categoryColor.primary,
          '--category-light': categoryColor.light,
          '--category-gradient': categoryColor.gradient,
        } as React.CSSProperties}
      >
        {/* Category Badge */}
        <div className="habit-category-badge" style={{ background: categoryColor.gradient }}>
          <span className="category-icon">{categoryIcon}</span>
          <span className="category-name">{habit.category}</span>
        </div>

        {/* Menu Button */}
        <button className="habit-menu-btn" onClick={() => setShowMenu(!showMenu)}>
          ⋮
        </button>

        {/* Dropdown Menu */}
        <AnimatePresence>
          {showMenu && (
            <motion.div
              className="habit-menu"
              initial={{ opacity: 0, scale: 0.8, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -10 }}
            >
              <button onClick={() => { onEdit(habit); setShowMenu(false); }}>
                ✏️ Edit
              </button>
              <button onClick={handlePauseToggle}>
                {isPaused ? '▶️ Resume' : '⏸️ Pause'}
              </button>
              <button onClick={handleDelete} className="delete-btn">
                🗑️ Delete
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Click overlay to close menu */}
        {showMenu && <div className="menu-overlay" onClick={() => setShowMenu(false)} />}

        {/* Main Content */}
        <div className="habit-content">
          <h3 className="habit-name">{habit.name}</h3>
          {habit.description && (
            <p className="habit-description">{habit.description}</p>
          )}

          {/* Streak Display */}
          <div className="habit-streak">
            <motion.div
              className="streak-flame"
              animate={habit.currentStreak > 0 ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            >
              🔥
            </motion.div>
            <div className="streak-info">
              <span className="streak-count">{habit.currentStreak}</span>
              <span className="streak-label">day streak</span>
            </div>
            {habit.longestStreak > 0 && (
              <div className="best-streak">
                Best: {habit.longestStreak} 🏆
              </div>
            )}
          </div>

          {/* Weekly Progress Dots */}
          <div className="weekly-progress">
            <div className="progress-dots">
              {weeklyProgress.map((completed, index) => (
                <motion.div
                  key={index}
                  className={`progress-dot ${completed ? 'completed' : ''}`}
                  initial={false}
                  animate={completed ? { scale: [1, 1.3, 1] } : {}}
                  style={{
                    background: completed ? categoryColor.primary : 'rgba(255,255,255,0.2)',
                  }}
                />
              ))}
            </div>
            <span className="progress-label">{weeklyCompletions}/7 this week</span>
          </div>

          {/* Frequency Badge */}
          <div className="habit-frequency">
            📅 {habit.frequency}
          </div>
        </div>

        {/* Completion Button */}
        <motion.button
          className={`complete-btn ${isCompleted ? 'checked' : ''}`}
          onClick={handleToggleComplete}
          disabled={isPaused}
          whileHover={{ scale: isPaused ? 1 : 1.05 }}
          whileTap={{ scale: isPaused ? 1 : 0.95 }}
          style={{
            background: isCompleted ? categoryColor.gradient : 'transparent',
            borderColor: categoryColor.primary,
          }}
        >
          <motion.span
            className="check-icon"
            initial={false}
            animate={isCompleted ? { scale: [0, 1.2, 1], rotate: [0, 10, 0] } : { scale: 1 }}
          >
            {isCompleted ? '✓' : '+'}
          </motion.span>
          <span className="complete-text">
            {isPaused ? 'Paused' : isCompleted ? 'Done!' : 'Mark Complete'}
          </span>
        </motion.button>

        {/* Stats Footer */}
        <div className="habit-stats">
          <div className="stat">
            <span className="stat-value">{habit.totalCompletions}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-value">{format(new Date(habit.createdAt), 'MMM d')}</span>
            <span className="stat-label">Started</span>
          </div>
        </div>

        {/* Paused Overlay */}
        {isPaused && (
          <div className="paused-overlay">
            <span className="paused-icon">⏸️</span>
            <span className="paused-text">Paused</span>
          </div>
        )}
      </motion.div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteConfirm}
        title="Delete Habit"
        message={`Are you sure you want to delete "${habit.name}"? This action cannot be undone and all progress will be lost.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteConfirm(false)}
        variant="danger"
      />

      {/* Pause Confirmation Modal */}
      <ConfirmModal
        isOpen={showPauseConfirm}
        title="Pause Habit"
        message={`Pausing "${habit.name}" will temporarily stop tracking. Your streak will be preserved but won't grow. You can resume anytime.`}
        confirmText="Pause"
        cancelText="Cancel"
        onConfirm={confirmPause}
        onCancel={() => setShowPauseConfirm(false)}
        variant="warning"
      />
    </>
  );
};

export default HabitCard;
