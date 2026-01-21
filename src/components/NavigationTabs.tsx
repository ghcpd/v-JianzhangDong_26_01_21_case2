/**
 * ============================================================================
 * NAVIGATION TABS COMPONENT
 * ============================================================================
 * 
 * Tab navigation for switching between Dashboard, Analytics, and Achievements views.
 * 
 * Design Decisions:
 * - Floating tab bar for modern look
 * - Active state with gradient indicator
 * - Mobile-friendly sizing
 */

import React from 'react';
import { motion } from 'framer-motion';
import './NavigationTabs.css';

export type TabType = 'dashboard' | 'analytics' | 'achievements';

interface NavigationTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs: { id: TabType; label: string; icon: string }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '🎯' },
  { id: 'analytics', label: 'Analytics', icon: '📊' },
  { id: 'achievements', label: 'Achievements', icon: '🏆' },
];

const NavigationTabs: React.FC<NavigationTabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="navigation-tabs">
      <div className="tabs-container">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                className="tab-indicator"
                layoutId="tab-indicator"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>
    </nav>
  );
};

export default NavigationTabs;
