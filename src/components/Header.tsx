/**
 * ============================================================================
 * HEADER COMPONENT
 * ============================================================================
 * 
 * The main header/navigation bar for the Habit Quest application.
 * Displays the app logo, user level, points, and navigation.
 * 
 * Design Decisions:
 * - Gradient background for visual appeal
 * - User stats prominently displayed for gamification motivation
 * - Responsive design with mobile considerations
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import { getLevelTitle, getPointsForNextLevel } from '../types';
import './Header.css';

interface HeaderProps {
  onAddHabit: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddHabit }) => {
  const { state, getTodayCompletionRate } = useHabits();
  const { userStats } = state;

  // Calculate progress to next level
  const currentLevelPoints = userStats.currentLevel > 1 
    ? getPointsForNextLevel(userStats.currentLevel - 1) 
    : 0;
  const nextLevelPoints = getPointsForNextLevel(userStats.currentLevel);
  const progressToNextLevel = Math.min(
    100,
    ((userStats.totalPoints - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100
  );

  const completionRate = getTodayCompletionRate();

  return (
    <header className="header">
      <div className="header-content">
        {/* Logo Section */}
        <div className="header-logo">
          <motion.div
            className="logo-icon"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            🎮
          </motion.div>
          <div className="logo-text">
            <h1>Habit Quest</h1>
            <span className="logo-tagline">Level Up Your Life</span>
          </div>
        </div>

        {/* Stats Section */}
        <div className="header-stats">
          {/* Level Badge */}
          <motion.div
            className="stat-badge level-badge"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="badge-icon">⭐</div>
            <div className="badge-content">
              <span className="badge-label">Level {userStats.currentLevel}</span>
              <span className="badge-value">{getLevelTitle(userStats.currentLevel)}</span>
            </div>
          </motion.div>

          {/* Points Badge */}
          <motion.div
            className="stat-badge points-badge"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="badge-icon">💎</div>
            <div className="badge-content">
              <span className="badge-label">Points</span>
              <span className="badge-value">{userStats.totalPoints.toLocaleString()}</span>
            </div>
          </motion.div>

          {/* Today's Progress */}
          <motion.div
            className="stat-badge progress-badge"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="badge-icon">📊</div>
            <div className="badge-content">
              <span className="badge-label">Today</span>
              <span className="badge-value">{completionRate}%</span>
            </div>
          </motion.div>
        </div>

        {/* Level Progress Bar */}
        <div className="level-progress-container">
          <div className="level-progress-bar">
            <motion.div
              className="level-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progressToNextLevel}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="level-progress-text">
            {userStats.totalPoints} / {nextLevelPoints} XP
          </span>
        </div>

        {/* Add Habit Button */}
        <motion.button
          className="add-habit-btn"
          onClick={onAddHabit}
          whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="btn-icon">+</span>
          <span className="btn-text">New Habit</span>
        </motion.button>
      </div>
    </header>
  );
};

export default Header;
