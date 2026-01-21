/**
 * ============================================================================
 * CONFIRM MODAL COMPONENT
 * ============================================================================
 * 
 * A reusable confirmation dialog for destructive or important actions.
 * Used for delete and pause confirmations.
 * 
 * Design Decisions:
 * - Backdrop blur for focus on the modal
 * - Variant-based styling (danger, warning, info)
 * - Clear action buttons with appropriate colors
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ConfirmModal.css';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: 'danger' | 'warning' | 'info';
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  title,
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel,
  variant = 'info',
}) => {
  // Get icon based on variant
  const getIcon = () => {
    switch (variant) {
      case 'danger':
        return '⚠️';
      case 'warning':
        return '⏸️';
      default:
        return 'ℹ️';
    }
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
            onClick={onCancel}
          />

          {/* Modal */}
          <motion.div
            className={`confirm-modal ${variant}`}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
          >
            <div className="modal-icon">{getIcon()}</div>
            <h2 className="modal-title">{title}</h2>
            <p className="modal-message">{message}</p>
            
            <div className="modal-actions">
              <button className="modal-btn cancel-btn" onClick={onCancel}>
                {cancelText}
              </button>
              <button className={`modal-btn confirm-btn ${variant}`} onClick={onConfirm}>
                {confirmText}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConfirmModal;
