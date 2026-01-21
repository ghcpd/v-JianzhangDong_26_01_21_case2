/**
 * AchievementsBadge Component
 * 
 * Displays gamification elements:
 * - User level and progress bar
 * - Total points
 * - Achievement badges (locked and unlocked)
 * - Visual celebrations for unlocked achievements
 * 
 * Design Features:
 * - Colorful gradient backgrounds
 * - Animated unlock effects
 * - Grid layout for achievement badges
 * - Clear visual distinction between locked/unlocked
 */

import React from 'react';
import { UserStats } from '../types';
import { calculateLevelProgress } from '../utils/gamification';
import './AchievementsBadge.css';

interface AchievementsBadgeProps {
  stats: UserStats;
}

const AchievementsBadge: React.FC<AchievementsBadgeProps> = ({ stats }) => {
  const levelProgress = calculateLevelProgress(stats.totalPoints);
  const unlockedCount = stats.achievements.filter(a => a.unlockedAt).length;

  return (
    <div className="achievements-container">
      {/* User Level Card */}
      <div className="level-card">
        <div className="level-header">
          <div className="level-info">
            <span className="level-icon">⭐</span>
            <div>
              <h3 className="level-title">Level {stats.level}</h3>
              <p className="level-points">{stats.totalPoints} Points</p>
            </div>
          </div>
          <div className="stats-mini">
            <div className="stat-mini-item">
              <span className="stat-mini-value">{stats.habitsCompleted}</span>
              <span className="stat-mini-label">Completed</span>
            </div>
          </div>
        </div>
        
        {/* Level Progress Bar */}
        <div className="level-progress-container">
          <div className="level-progress-label">
            <span>Progress to Level {stats.level + 1}</span>
            <span>{Math.round(levelProgress)}%</span>
          </div>
          <div className="level-progress-bar">
            <div 
              className="level-progress-fill" 
              style={{ width: `${levelProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="achievements-section">
        <div className="achievements-header">
          <h3 className="achievements-title">🏆 Achievements</h3>
          <span className="achievements-count">
            {unlockedCount} / {stats.achievements.length} Unlocked
          </span>
        </div>

        {/* Achievement Grid */}
        <div className="achievements-grid">
          {stats.achievements.map((achievement) => (
            <div 
              key={achievement.id}
              className={`achievement-badge ${achievement.unlockedAt ? 'unlocked' : 'locked'}`}
              title={achievement.description}
            >
              <div className="achievement-icon">{achievement.icon}</div>
              <div className="achievement-info">
                <div className="achievement-name">{achievement.name}</div>
                <div className="achievement-desc">{achievement.description}</div>
                {!achievement.unlockedAt && (
                  <div className="achievement-requirement">
                    Requirement: {achievement.requirement}
                  </div>
                )}
                {achievement.unlockedAt && (
                  <div className="achievement-unlocked">
                    ✓ Unlocked
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Motivational Message */}
        {unlockedCount === 0 && (
          <div className="motivation-message">
            <p>🌟 Start completing habits to unlock achievements!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AchievementsBadge;
