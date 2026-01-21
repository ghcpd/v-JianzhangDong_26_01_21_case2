/**
 * ============================================================================
 * ACHIEVEMENT POPUP COMPONENT
 * ============================================================================
 * 
 * Celebratory popup that appears when a user unlocks a new achievement.
 * Designed to provide positive reinforcement and gamification feedback.
 * 
 * Design Decisions:
 * - Large, centered modal for maximum visibility
 * - Rarity-based styling and animations
 * - Auto-dismiss with manual close option
 * - Confetti effect for celebration
 */

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Achievement, RARITY_COLORS } from '../types';
import './AchievementPopup.css';

interface AchievementPopupProps {
  achievement: Achievement | null;
  onDismiss: () => void;
}

const AchievementPopup: React.FC<AchievementPopupProps> = ({ achievement, onDismiss }) => {
  // Auto-dismiss after 5 seconds
  useEffect(() => {
    if (achievement) {
      const timer = setTimeout(onDismiss, 5000);
      return () => clearTimeout(timer);
    }
  }, [achievement, onDismiss]);

  if (!achievement) return null;

  const rarityColors = RARITY_COLORS[achievement.rarity];

  return (
    <AnimatePresence>
      {achievement && (
        <>
          {/* Backdrop */}
          <motion.div
            className="achievement-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onDismiss}
          />

          {/* Popup */}
          <motion.div
            className={`achievement-popup ${achievement.rarity.toLowerCase()}`}
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            style={{
              '--rarity-color': rarityColors.primary,
              '--rarity-gradient': rarityColors.gradient,
            } as React.CSSProperties}
          >
            {/* Glow Effect */}
            <div className="popup-glow" />

            {/* Content */}
            <div className="popup-content">
              <motion.div
                className="popup-label"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                🎉 Achievement Unlocked!
              </motion.div>

              <motion.div
                className="popup-icon"
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
                transition={{ delay: 0.3, type: 'spring' }}
              >
                {achievement.icon}
              </motion.div>

              <motion.h2
                className="popup-name"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {achievement.name}
              </motion.h2>

              <motion.p
                className="popup-description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {achievement.description}
              </motion.p>

              <motion.div
                className="popup-reward"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <span className="reward-icon">💎</span>
                <span className="reward-points">+{achievement.points} Points</span>
              </motion.div>

              <motion.div
                className="popup-rarity"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                {achievement.rarity}
              </motion.div>
            </div>

            {/* Close Button */}
            <button className="popup-close" onClick={onDismiss}>
              Awesome! ✨
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AchievementPopup;
