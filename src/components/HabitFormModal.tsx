/**
 * ============================================================================
 * HABIT FORM MODAL COMPONENT
 * ============================================================================
 * 
 * Modal form for creating or editing habits.
 * Includes fields for name, description, category, frequency, and customization.
 * 
 * Design Decisions:
 * - Category selection with visual color previews
 * - Emoji picker for custom icons
 * - Form validation with helpful feedback
 * - Smooth animations for delightful UX
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Habit, HabitCategory, HabitFrequency, HabitFormData, CATEGORY_COLORS, CATEGORY_ICONS } from '../types';
import './HabitFormModal.css';

interface HabitFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: HabitFormData) => void;
  editingHabit?: Habit | null;
}

// Available emoji options for custom icons
const EMOJI_OPTIONS = [
  '💪', '🏃', '📚', '💧', '🥗', '🧘', '💤', '📝',
  '🎯', '⭐', '🌟', '✨', '🔥', '💎', '🎨', '🎵',
  '🏋️', '🚴', '🏊', '🧠', '💡', '🌱', '☕', '🍎',
];

const HabitFormModal: React.FC<HabitFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editingHabit,
}) => {
  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<HabitCategory>(HabitCategory.HEALTH);
  const [frequency, setFrequency] = useState<HabitFrequency>(HabitFrequency.DAILY);
  const [customIcon, setCustomIcon] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [errors, setErrors] = useState<{ name?: string }>({});

  // Reset form when modal opens/closes or editing habit changes
  useEffect(() => {
    if (isOpen) {
      if (editingHabit) {
        setName(editingHabit.name);
        setDescription(editingHabit.description || '');
        setCategory(editingHabit.category);
        setFrequency(editingHabit.frequency);
        setCustomIcon(editingHabit.customIcon || '');
      } else {
        resetForm();
      }
    }
  }, [isOpen, editingHabit]);

  const resetForm = () => {
    setName('');
    setDescription('');
    setCategory(HabitCategory.HEALTH);
    setFrequency(HabitFrequency.DAILY);
    setCustomIcon('');
    setErrors({});
  };

  // Validate form
  const validate = (): boolean => {
    const newErrors: { name?: string } = {};

    if (!name.trim()) {
      newErrors.name = 'Habit name is required';
    } else if (name.length > 50) {
      newErrors.name = 'Name must be 50 characters or less';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const formData: HabitFormData = {
      name: name.trim(),
      description: description.trim(),
      category,
      frequency,
      customIcon,
      customColor: '',
    };

    onSubmit(formData);
    onClose();
    resetForm();
  };

  // Handle emoji selection
  const selectEmoji = (emoji: string) => {
    setCustomIcon(emoji);
    setShowEmojiPicker(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="habit-form-modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
          >
            <div className="modal-header">
              <h2>{editingHabit ? '✏️ Edit Habit' : '✨ New Habit'}</h2>
              <button className="close-btn" onClick={onClose}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Name Field */}
              <div className="form-group">
                <label htmlFor="habit-name">Habit Name *</label>
                <input
                  id="habit-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Drink 8 glasses of water"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              {/* Description Field */}
              <div className="form-group">
                <label htmlFor="habit-description">Description (optional)</label>
                <textarea
                  id="habit-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add some notes about this habit..."
                  rows={2}
                />
              </div>

              {/* Category Selection */}
              <div className="form-group">
                <label>Category</label>
                <div className="category-grid">
                  {Object.values(HabitCategory).map((cat) => (
                    <motion.button
                      key={cat}
                      type="button"
                      className={`category-option ${category === cat ? 'selected' : ''}`}
                      onClick={() => setCategory(cat)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        borderColor: category === cat ? CATEGORY_COLORS[cat].primary : 'transparent',
                        background: category === cat ? `${CATEGORY_COLORS[cat].primary}20` : 'rgba(255,255,255,0.05)',
                      }}
                    >
                      <span className="category-icon">{CATEGORY_ICONS[cat]}</span>
                      <span className="category-name">{cat}</span>
                      <div
                        className="category-indicator"
                        style={{ background: CATEGORY_COLORS[cat].gradient }}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Frequency Selection */}
              <div className="form-group">
                <label>Frequency</label>
                <div className="frequency-options">
                  {Object.values(HabitFrequency).map((freq) => (
                    <motion.button
                      key={freq}
                      type="button"
                      className={`frequency-option ${frequency === freq ? 'selected' : ''}`}
                      onClick={() => setFrequency(freq)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {freq}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Custom Icon */}
              <div className="form-group">
                <label>Custom Icon (optional)</label>
                <div className="icon-selector">
                  <button
                    type="button"
                    className="icon-preview"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  >
                    {customIcon || CATEGORY_ICONS[category]}
                  </button>
                  <span className="icon-hint">Click to change icon</span>
                  
                  <AnimatePresence>
                    {showEmojiPicker && (
                      <motion.div
                        className="emoji-picker"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        {EMOJI_OPTIONS.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            className="emoji-option"
                            onClick={() => selectEmoji(emoji)}
                          >
                            {emoji}
                          </button>
                        ))}
                        <button
                          type="button"
                          className="emoji-option clear"
                          onClick={() => selectEmoji('')}
                        >
                          ✕
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Submit Button */}
              <div className="form-actions">
                <motion.button
                  type="button"
                  className="btn-cancel"
                  onClick={onClose}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="submit"
                  className="btn-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{ background: CATEGORY_COLORS[category].gradient }}
                >
                  {editingHabit ? 'Save Changes' : 'Create Habit'} 🚀
                </motion.button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HabitFormModal;
