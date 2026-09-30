import React from 'react';
import { MONTH_NAMES } from '../constants';

export default function ResetModal({
  isOpen,
  onClose,
  onConfirmReset,
  currentYear,
  currentMonth
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay active">
      <div className="modal-card">
        <div className="modal-header">
          <h3>Reset Habit Tracker</h3>
          <button onClick={onClose} className="btn-close-modal" aria-label="Close modal">&times;</button>
        </div>

        <div className="modal-body">
          <p>
            Are you sure you want to reset this habit tracker? This will clear all habit checkmarks for <strong>{MONTH_NAMES[currentMonth]} {currentYear}</strong>.
          </p>
          <p style={{ marginTop: '8px', fontSize: '12px', color: 'var(--text-dim)' }}>
            Your habit list and other months will stay intact.
          </p>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          <button
            type="button"
            onClick={() => {
              onConfirmReset();
              onClose();
            }}
            className="btn-danger"
          >
            Yes, Reset Month
          </button>
        </div>
      </div>
    </div>
  );
}
