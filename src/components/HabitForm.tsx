/**
 * HabitForm Component
 * 
 * Form for adding and editing habits.
 * Includes fields for name, category, frequency, color, and icon selection.
 * 
 * Design Features:
 * - Colorful category badges
 * - Emoji icon picker
 * - Vibrant color palette selector
 * - Real-time preview
 */

import React, { useState } from 'react';
import { Habit, HabitCategory, HabitFrequency } from '../types';
import './HabitForm.css';

interface HabitFormProps {
  onSubmit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates' | 'currentStreak' | 'longestStreak' | 'status'>) => void;
  onCancel: () => void;
}

// Predefined color palette for habits (vibrant and playful)
const COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#FFA07A', // Orange
  '#98D8C8', // Mint
  '#6C5CE7', // Purple
  '#FDCB6E', // Yellow
  '#FF85A2', // Pink
  '#A29BFE', // Lavender
  '#55EFC4'  // Green
];

// Emoji icons for different categories
const ICONS = ['💪', '📚', '💻', '🏃', '🧘', '🎨', '🎯', '⭐', '🔥', '✨', '🌟', '🎉'];

const CATEGORIES: HabitCategory[] = ['Health', 'Learning', 'Productivity', 'Fitness', 'Mindfulness', 'Social', 'Creative'];
const FREQUENCIES: HabitFrequency[] = ['Daily', 'Weekly', '3x per week'];

const HabitForm: React.FC<HabitFormProps> = ({ onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<HabitCategory>('Health');
  const [frequency, setFrequency] = useState<HabitFrequency>('Daily');
  const [color, setColor] = useState(COLORS[0]);
  const [icon, setIcon] = useState(ICONS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('Please enter a habit name');
      return;
    }

    onSubmit({
      name: name.trim(),
      category,
      frequency,
      color,
      icon
    });

    // Reset form
    setName('');
    setCategory('Health');
    setFrequency('Daily');
    setColor(COLORS[0]);
    setIcon(ICONS[0]);
  };

  return (
    <div className="habit-form-container">
      <form className="habit-form" onSubmit={handleSubmit}>
        <h2 className="habit-form-title">✨ Create New Habit</h2>
        
        {/* Habit Name Input */}
        <div className="form-group">
          <label className="form-label">Habit Name</label>
          <input
            type="text"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Morning Meditation"
            maxLength={50}
          />
        </div>

        {/* Category Selection */}
        <div className="form-group">
          <label className="form-label">Category</label>
          <div className="category-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Frequency Selection */}
        <div className="form-group">
          <label className="form-label">Frequency</label>
          <div className="frequency-group">
            {FREQUENCIES.map((freq) => (
              <button
                key={freq}
                type="button"
                className={`frequency-btn ${frequency === freq ? 'active' : ''}`}
                onClick={() => setFrequency(freq)}
              >
                {freq}
              </button>
            ))}
          </div>
        </div>

        {/* Color Picker */}
        <div className="form-group">
          <label className="form-label">Color</label>
          <div className="color-picker">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`color-btn ${color === c ? 'active' : ''}`}
                style={{ backgroundColor: c }}
                onClick={() => setColor(c)}
                aria-label={`Select color ${c}`}
              />
            ))}
          </div>
        </div>

        {/* Icon Picker */}
        <div className="form-group">
          <label className="form-label">Icon</label>
          <div className="icon-picker">
            {ICONS.map((i) => (
              <button
                key={i}
                type="button"
                className={`icon-btn ${icon === i ? 'active' : ''}`}
                onClick={() => setIcon(i)}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div className="habit-preview" style={{ backgroundColor: color }}>
          <span className="preview-icon">{icon}</span>
          <span className="preview-name">{name || 'Your Habit'}</span>
        </div>

        {/* Action Buttons */}
        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn-submit">
            Create Habit
          </button>
        </div>
      </form>
    </div>
  );
};

export default HabitForm;
