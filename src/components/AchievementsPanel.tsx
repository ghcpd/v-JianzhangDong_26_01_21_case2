/**
 * ============================================================================
 * ACHIEVEMENTS PANEL COMPONENT
 * ============================================================================
 * 
 * Displays user achievements, badges, and gamification progress.
 * Shows both unlocked and locked achievements for motivation.
 * 
 * Design Decisions:
 * - Rarity-based color coding for visual hierarchy
 * - Progress indicators for locked achievements
 * - Celebratory animations for recent unlocks
 * - Compact grid layout for achievement badges
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHabits } from '../context/HabitContext';
import {
  ACHIEVEMENTS,
  Achievement,
  AchievementType,
  RARITY_COLORS,
  getLevelTitle,
  getPointsForNextLevel,
  LEVEL_THRESHOLDS,
} from '../types';
import './AchievementsPanel.css';

const AchievementsPanel: React.FC = () => {
  const { state } = useHabits();
  const { userStats } = state;
  const [selectedType, setSelectedType] = useState<AchievementType | 'ALL'>('ALL');

  // Separate unlocked and locked achievements
  const unlockedAchievements = ACHIEVEMENTS.filter((a) =>
    userStats.achievementsUnlocked.includes(a.id)
  );
  const lockedAchievements = ACHIEVEMENTS.filter(
    (a) => !userStats.achievementsUnlocked.includes(a.id)
  );

  // Filter achievements by type
  const filterAchievements = (achievements: Achievement[]) => {
    if (selectedType === 'ALL') return achievements;
    return achievements.filter((a) => a.type === selectedType);
  };

  // Calculate progress for locked achievements
  const getAchievementProgress = (achievement: Achievement): number => {
    switch (achievement.type) {
      case AchievementType.STREAK:
        const maxStreak = Math.max(...state.habits.map((h) => h.currentStreak), 0);
        return Math.min(100, (maxStreak / achievement.requirement) * 100);
      case AchievementType.COMPLETION:
        return Math.min(100, (userStats.totalCompletions / achievement.requirement) * 100);
      case AchievementType.VARIETY:
        const uniqueCategories = new Set(state.habits.map((h) => h.category)).size;
        return Math.min(100, (uniqueCategories / achievement.requirement) * 100);
      case AchievementType.MILESTONE:
        return Math.min(100, (state.habits.length / achievement.requirement) * 100);
      default:
        return 0;
    }
  };

  // Calculate level progress
  const currentLevelPoints = userStats.currentLevel > 1 
    ? LEVEL_THRESHOLDS[userStats.currentLevel - 1] 
    : 0;
  const nextLevelPoints = getPointsForNextLevel(userStats.currentLevel);
  const levelProgress = ((userStats.totalPoints - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100;

  return (
    <div className="achievements-panel">
      {/* User Level Card */}
      <motion.div
        className="level-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="level-header">
          <div className="level-badge">
            <span className="level-number">Lv.{userStats.currentLevel}</span>
            <span className="level-title">{getLevelTitle(userStats.currentLevel)}</span>
          </div>
          <div className="level-stats">
            <div className="stat-item">
              <span className="stat-value">💎 {userStats.totalPoints}</span>
              <span className="stat-label">Total Points</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">🏆 {unlockedAchievements.length}</span>
              <span className="stat-label">Achievements</span>
            </div>
          </div>
        </div>

        <div className="level-progress-section">
          <div className="progress-header">
            <span>Progress to Level {userStats.currentLevel + 1}</span>
            <span>{userStats.totalPoints} / {nextLevelPoints} XP</span>
          </div>
          <div className="level-progress-bar">
            <motion.div
              className="level-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${levelProgress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </div>
        </div>

        <div className="quick-stats">
          <div className="quick-stat">
            <span className="quick-stat-icon">🔥</span>
            <span className="quick-stat-value">{userStats.longestStreak}</span>
            <span className="quick-stat-label">Best Streak</span>
          </div>
          <div className="quick-stat">
            <span className="quick-stat-icon">✅</span>
            <span className="quick-stat-value">{userStats.totalCompletions}</span>
            <span className="quick-stat-label">Completions</span>
          </div>
          <div className="quick-stat">
            <span className="quick-stat-icon">📋</span>
            <span className="quick-stat-value">{userStats.habitsCreated}</span>
            <span className="quick-stat-label">Habits Created</span>
          </div>
        </div>
      </motion.div>

      {/* Achievements Section */}
      <div className="achievements-section">
        <h3>🏅 Achievements</h3>

        {/* Type Filter */}
        <div className="type-filter">
          <button
            className={selectedType === 'ALL' ? 'active' : ''}
            onClick={() => setSelectedType('ALL')}
          >
            All
          </button>
          {Object.values(AchievementType).map((type) => (
            <button
              key={type}
              className={selectedType === type ? 'active' : ''}
              onClick={() => setSelectedType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Unlocked Achievements */}
        {filterAchievements(unlockedAchievements).length > 0 && (
          <div className="achievements-group">
            <h4>✨ Unlocked</h4>
            <div className="achievements-grid">
              <AnimatePresence>
                {filterAchievements(unlockedAchievements).map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    className={`achievement-badge unlocked ${achievement.rarity.toLowerCase()}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    style={{
                      '--rarity-color': RARITY_COLORS[achievement.rarity].primary,
                      '--rarity-gradient': RARITY_COLORS[achievement.rarity].gradient,
                    } as React.CSSProperties}
                  >
                    <div className="badge-glow" />
                    <span className="badge-icon">{achievement.icon}</span>
                    <div className="badge-content">
                      <span className="badge-name">{achievement.name}</span>
                      <span className="badge-description">{achievement.description}</span>
                    </div>
                    <div className="badge-points">+{achievement.points} pts</div>
                    <div className="badge-rarity">{achievement.rarity}</div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Locked Achievements */}
        {filterAchievements(lockedAchievements).length > 0 && (
          <div className="achievements-group">
            <h4>🔒 Locked</h4>
            <div className="achievements-grid">
              {filterAchievements(lockedAchievements).map((achievement) => {
                const progress = getAchievementProgress(achievement);
                return (
                  <motion.div
                    key={achievement.id}
                    className={`achievement-badge locked ${achievement.rarity.toLowerCase()}`}
                    whileHover={{ scale: 1.02 }}
                    style={{
                      '--rarity-color': RARITY_COLORS[achievement.rarity].primary,
                    } as React.CSSProperties}
                  >
                    <span className="badge-icon locked-icon">{achievement.icon}</span>
                    <div className="badge-content">
                      <span className="badge-name">{achievement.name}</span>
                      <span className="badge-description">{achievement.description}</span>
                      <div className="badge-progress">
                        <div
                          className="badge-progress-fill"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <span className="badge-progress-text">{Math.round(progress)}%</span>
                    </div>
                    <div className="badge-points">+{achievement.points} pts</div>
                    <div className="badge-rarity">{achievement.rarity}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filterAchievements(ACHIEVEMENTS).length === 0 && (
          <div className="empty-achievements">
            <p>No achievements in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AchievementsPanel;
