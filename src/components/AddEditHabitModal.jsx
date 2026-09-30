import React, { useState, useEffect } from 'react';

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
      goal: parseInt(habitGoal, 10) || daysInMonth
    });
    onClose();
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-card">
        <div className="modal-header">
          <h3>{habitToEdit ? 'Edit Habit' : 'Add New Habit'}</h3>
          <button onClick={onClose} className="btn-close-modal" aria-label="Close modal">&times;</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label>Habit Name & Emoji</label>
              <input
                type="text"
                value={habitName}
                onChange={(e) => setHabitName(e.target.value)}
                placeholder="e.g., Drink enough water 💧"
                required
                autoFocus
              />
            </div>
            <div className="form-group">
              <label>Monthly Target Days Goal</label>
              <input
                type="number"
                min="1"
                max="31"
                value={habitGoal}
                onChange={(e) => setHabitGoal(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save Habit</button>
          </div>
        </form>
      </div>
    </div>
  );
}
