import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const QUICK_EMOJIS = ['💧', '🏃‍♂️', '📖', '🧠', '🥗', '🧘', '🌙', '🎯', '✍️', '💪'];

export default function AddEditHabitModal({
  isOpen,
  onClose,
  onSave,
  habitToEdit,
  daysInMonth
}) {
  const [habitName, setHabitName] = useState('');
  const [habitGoal, setHabitGoal] = useState(28);

  useEffect(() => {
    if (habitToEdit) {
      setHabitName(habitToEdit.name || '');
      setHabitGoal(habitToEdit.goal || daysInMonth);
    } else {
      setHabitName('');
      setHabitGoal(daysInMonth);
    }
  }, [habitToEdit, daysInMonth, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!habitName.trim()) return;
    onSave({
      id: habitToEdit ? habitToEdit.id : Date.now(),
      name: habitName.trim(),
      goal: Math.max(1, Math.min(31, parseInt(habitGoal, 10) || daysInMonth))
    });
    onClose();
  };

  const appendEmoji = (emoji) => {
    setHabitName((prev) => {
      const trimmed = prev.trim();
      return trimmed ? `${trimmed} ${emoji}` : `${emoji} `;
    });
  };

  const presetGoals = [15, 21, 28, daysInMonth].filter((v, idx, arr) => arr.indexOf(v) === idx);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{habitToEdit ? 'Edit Habit' : 'Create New Habit'}</h3>
          <button
            type="button"
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-field">
              <label htmlFor="habit-name-input">Habit Name</label>
              <input
                id="habit-name-input"
                type="text"
                className="form-input"
                value={habitName}
                onChange={(e) => setHabitName(e.target.value)}
                placeholder="e.g., Drink 2L of water 💧"
                required
                autoFocus
              />
            </div>

            <div className="form-field">
              <label>Quick Emoji Tag</label>
              <div className="emoji-picker-row">
                {QUICK_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    className="emoji-chip"
                    onClick={() => appendEmoji(emoji)}
                    title={`Add ${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="habit-goal-input">Monthly Target Days</label>
              <div className="goal-presets-row" style={{ marginBottom: 6 }}>
                {presetGoals.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`goal-preset-btn ${Number(habitGoal) === preset ? 'active' : ''}`}
                    onClick={() => setHabitGoal(preset)}
                  >
                    {preset === daysInMonth ? `Every day (${preset}d)` : `${preset} days`}
                  </button>
                ))}
              </div>
              <input
                id="habit-goal-input"
                type="number"
                className="form-input"
                min="1"
                max="31"
                value={habitGoal}
                onChange={(e) => setHabitGoal(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {habitToEdit ? 'Save Changes' : 'Add Habit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
