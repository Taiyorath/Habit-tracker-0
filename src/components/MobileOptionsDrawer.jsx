import React from 'react';
import { X, Save, RotateCcw, Sparkles, LogIn, LogOut, Calendar, Smartphone } from 'lucide-react';
import { MONTH_NAMES } from '../constants';

export default function MobileOptionsDrawer({
  isOpen,
  onClose,
  currentYear,
  setCurrentYear,
  currentMonth,
  setCurrentMonth,
  selectedDay,
  setSelectedDay,
  currentUser,
  syncStatus,
  syncStatusText,
  onSave,
  onPresetHabits,
  onOpenReset,
  onOpenAuth,
  onSignOut,
  isStandalone,
  onOpenInstallPrompt
}) {
  if (!isOpen) return null;

  const formattedMonth = String(currentMonth + 1).padStart(2, '0');
  const formattedDay = String(selectedDay).padStart(2, '0');
  const dateValue = `${currentYear}-${formattedMonth}-${formattedDay}`;

  const handleDateChange = (e) => {
    if (!e.target.value) return;
    const [y, m, d] = e.target.value.split('-').map((n) => parseInt(n, 10));
    setCurrentYear(y);
    setCurrentMonth(m - 1);
    setSelectedDay(d);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Options &amp; Period</h3>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close options"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Account & Sync */}
          <div className="user-account-card">
            <div className="user-avatar">
              {(currentUser?.displayName || currentUser?.email || 'G').charAt(0).toUpperCase()}
            </div>
            <div className="user-meta">
              <div className="user-name">
                {currentUser?.displayName || currentUser?.email || 'Guest Mode (Local)'}
              </div>
              <div className="user-sync-row">
                <span className={`sync-dot ${syncStatus}`} />
                <span>{syncStatusText}</span>
              </div>
            </div>
            {currentUser ? (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  onSignOut();
                  onClose();
                }}
              >
                <LogOut size={14} /> Sign Out
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
              >
                <LogIn size={14} /> Sign In
              </button>
            )}
          </div>

          {/* Date Controls */}
          <div className="form-field">
            <label htmlFor="mobile-date-picker">
              <Calendar size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Select Date
            </label>
            <input
              id="mobile-date-picker"
              type="date"
              className="form-input"
              value={dateValue}
              onChange={handleDateChange}
              style={{ colorScheme: 'dark' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: 10 }}>
            <div className="form-field">
              <label htmlFor="mobile-month-select">Month</label>
              <select
                id="mobile-month-select"
                className="form-input"
                value={currentMonth}
                onChange={(e) => setCurrentMonth(parseInt(e.target.value, 10))}
              >
                {MONTH_NAMES.map((name, idx) => (
                  <option key={idx} value={idx}>
                    {name.charAt(0) + name.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="mobile-year-select">Year</label>
              <select
                id="mobile-year-select"
                className="form-input"
                value={currentYear}
                onChange={(e) => setCurrentYear(parseInt(e.target.value, 10))}
              >
                {[2024, 2025, 2026, 2027, 2028].map((yr) => (
                  <option key={yr} value={yr}>{yr}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, paddingTop: 4 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                onSave();
                onClose();
              }}
            >
              <Save size={15} /> Save Now
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                onPresetHabits();
                onClose();
              }}
            >
              <Sparkles size={15} /> Load Presets
            </button>
          </div>

          {!isStandalone && (
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => {
                onClose();
                onOpenInstallPrompt();
              }}
            >
              <Smartphone size={15} /> Add to Home Screen
            </button>
          )}

          <button
            type="button"
            className="btn btn-danger-soft"
            style={{ width: '100%' }}
            onClick={() => {
              onClose();
              onOpenReset();
            }}
          >
            <RotateCcw size={15} /> Reset Current Month
          </button>

          <a
            href="https://www.linkedin.com/in/likhithmr/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 12,
              color: 'var(--text-muted)',
              textDecoration: 'none',
              textAlign: 'center',
              paddingTop: 4
            }}
          >
            Built by Likhith MR · LinkedIn ↗
          </a>
        </div>
      </div>
    </div>
  );
}
