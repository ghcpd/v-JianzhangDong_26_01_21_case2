/**
 * ============================================================================
 * MAIN APP COMPONENT
 * ============================================================================
 * 
 * Root component that orchestrates the entire Habit Quest application.
 * Manages navigation state and integrates all major features.
 * 
 * Application Architecture:
 * - Header: User stats, level progress, add habit button
 * - Navigation: Tab switching between Dashboard, Analytics, Achievements
 * - Content: Dynamic view based on selected tab
 * - Modals: Habit form, achievement popups
 * - Confetti: Celebration effect for achievements
 */

import React, { useState, useEffect, useCallback } from 'react';
import Confetti from 'react-confetti';
import { HabitProvider, useHabits } from './context/HabitContext';
import Header from './components/Header';
import NavigationTabs, { TabType } from './components/NavigationTabs';
import HabitDashboard from './components/HabitDashboard';
import AnalyticsPanel from './components/AnalyticsPanel';
import AchievementsPanel from './components/AchievementsPanel';
import HabitFormModal from './components/HabitFormModal';
import AchievementPopup from './components/AchievementPopup';
import { Habit, HabitFormData } from './types';
import './App.css';

/**
 * Main application content (wrapped in HabitProvider)
 */
const AppContent: React.FC = () => {
  // Navigation state
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  // Window dimensions for confetti
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // Get context methods
  const { state, addHabit, updateHabit, dismissAchievement, hideConfetti } = useHabits();

  // Update window size on resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle confetti duration
  useEffect(() => {
    if (state.showConfetti) {
      const timer = setTimeout(hideConfetti, 3000);
      return () => clearTimeout(timer);
    }
  }, [state.showConfetti, hideConfetti]);

  // Open form for new habit
  const handleAddHabit = useCallback(() => {
    setEditingHabit(null);
    setIsFormOpen(true);
  }, []);

  // Open form for editing
  const handleEditHabit = useCallback((habit: Habit) => {
    setEditingHabit(habit);
    setIsFormOpen(true);
  }, []);

  // Handle form submission
  const handleFormSubmit = useCallback((data: HabitFormData) => {
    if (editingHabit) {
      updateHabit(editingHabit.id, {
        name: data.name,
        description: data.description,
        category: data.category,
        frequency: data.frequency,
        customIcon: data.customIcon,
        customColor: data.customColor,
      });
    } else {
      addHabit(data);
    }
    setIsFormOpen(false);
    setEditingHabit(null);
  }, [editingHabit, addHabit, updateHabit]);

  // Close form modal
  const handleFormClose = useCallback(() => {
    setIsFormOpen(false);
    setEditingHabit(null);
  }, []);

  // Render active tab content
  const renderContent = () => {
    switch (activeTab) {
      case 'analytics':
        return <AnalyticsPanel />;
      case 'achievements':
        return <AchievementsPanel />;
      case 'dashboard':
      default:
        return <HabitDashboard onEditHabit={handleEditHabit} />;
    }
  };

  return (
    <div className="app">
      {/* Confetti Effect */}
      {state.showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={200}
          gravity={0.3}
          colors={['#6366f1', '#8b5cf6', '#a855f7', '#ec4899', '#f59e0b', '#22c55e']}
        />
      )}

      {/* Header */}
      <Header onAddHabit={handleAddHabit} />

      {/* Navigation */}
      <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="main-content">
        {renderContent()}
      </main>

      {/* Habit Form Modal */}
      <HabitFormModal
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        editingHabit={editingHabit}
      />

      {/* Achievement Popup */}
      <AchievementPopup
        achievement={state.newlyUnlockedAchievement}
        onDismiss={dismissAchievement}
      />

      {/* Footer */}
      <footer className="app-footer">
        <p>🎮 Habit Quest v1.0 • Level Up Your Life!</p>
      </footer>
    </div>
  );
};

/**
 * Root App component with provider wrapper
 */
const App: React.FC = () => {
  return (
    <HabitProvider>
      <AppContent />
    </HabitProvider>
  );
};

export default App;
