import React from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { MONTH_NAMES } from '../constants';

export default function ResetModal({
  isOpen,
  onClose,
  onConfirmReset,
  currentYear,
  currentMonth
}) {
  if (!isOpen) return null;

  const monthLabel = MONTH_NAMES[currentMonth].charAt(0) + MONTH_NAMES[currentMonth].slice(1).toLowerCase();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AlertTriangle size={18} color="#fb7185" />
            <h3>Reset Month Check-ins</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--text-primary)' }}>
            Are you sure you want to clear all daily and weekly checkmarks for{' '}
            <strong>{monthLabel} {currentYear}</strong>?
          </p>
          <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            Your habit list and records from other months will remain untouched.
          </p>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={onClose} className="btn btn-ghost">
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirmReset();
              onClose();
            }}
            className="btn btn-danger"
          >
            Reset Month
          </button>
        </div>
      </div>
    </div>
  );
}
