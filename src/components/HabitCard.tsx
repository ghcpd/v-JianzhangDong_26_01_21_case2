/**
 * HabitCard Component
 * 
 * Individual habit card displaying:
 * - Habit information (name, icon, category)
 * - Progress bar showing completion percentage
 * - Streak counter with fire emoji
 * - Action buttons (complete, pause, delete)
 * 
 * Visual Design:
 * - Colorful card with habit's custom color
 * - Interactive hover effects
 * - Animated progress bar
 * - Status badges
 */

import React from 'react';
import { Habit } from '../types';
import './HabitCard.css';

interface HabitCardProps {
  habit: Habit;
  onComplete: (habitId: string) => void;
  onPause: (habitId: string) => void;
  onDelete: (habitId: string) => void;
  isCompletedToday: boolean;
}

const HabitCard: React.FC<HabitCardProps> = ({ 
  habit, 
  onComplete, 
  onPause, 
  onDelete,
  isCompletedToday 
}) => {
  // Calculate completion percentage (based on last 30 days)
  const completionPercentage = Math.min(
    (habit.completedDates.length / 30) * 100,
    100
  );

  return (
    <div 
      className={`habit-card ${habit.status === 'paused' ? 'paused' : ''}`}
      style={{ borderLeftColor: habit.color }}
    >
      {/* Header */}
      <div className="habit-card-header">
        <div className="habit-info">
          <span className="habit-icon">{habit.icon}</span>
          <div>
            <h3 className="habit-name">{habit.name}</h3>
            <span className="habit-category">{habit.category}</span>
          </div>
        </div>
        {habit.status === 'paused' && (
          <span className="paused-badge">⏸️ Paused</span>
        )}
      </div>

      {/* Stats */}
      <div className="habit-stats">
        <div className="stat-item">
          <span className="stat-icon">🔥</span>
          <div>
            <div className="stat-value">{habit.currentStreak}</div>
            <div className="stat-label">Day Streak</div>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">🏆</span>
          <div>
            <div className="stat-value">{habit.longestStreak}</div>
            <div className="stat-label">Best Streak</div>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">✅</span>
          <div>
            <div className="stat-value">{habit.completedDates.length}</div>
            <div className="stat-label">Total</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-label">
          <span>Progress (30 days)</span>
          <span>{Math.round(completionPercentage)}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${completionPercentage}%`,
              backgroundColor: habit.color 
            }}
          />
        </div>
      </div>

      {/* Frequency Badge */}
      <div className="frequency-badge">{habit.frequency}</div>

      {/* Actions */}
      <div className="habit-actions">
        <button
          className={`action-btn complete-btn ${isCompletedToday ? 'completed' : ''}`}
          onClick={() => onComplete(habit.id)}
          disabled={habit.status === 'paused' || isCompletedToday}
          style={{ 
            backgroundColor: isCompletedToday ? habit.color : undefined,
            opacity: habit.status === 'paused' ? 0.5 : 1
          }}
        >
          {isCompletedToday ? '✓ Completed Today' : '✓ Complete'}
        </button>
        <button
          className="action-btn pause-btn"
          onClick={() => onPause(habit.id)}
        >
          {habit.status === 'paused' ? '▶️ Resume' : '⏸️ Pause'}
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(habit.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default HabitCard;
