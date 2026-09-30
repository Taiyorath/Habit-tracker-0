import React from 'react';
import { Cloud, LogOut, SlidersHorizontal, Save, RotateCcw, Calendar, CheckSquare } from 'lucide-react';
import { MONTH_NAMES } from '../constants';

export default function Header({
  currentYear,
  setCurrentYear,
  currentMonth,
  setCurrentMonth,
  selectedDay,
  setSelectedDay,
  syncStatus,
  syncStatusText,
  currentUser,
  onSignOut,
  activeTab,
  setActiveTab,
  onSave,
  onOpenReset,
  isMobileControlsOpen,
  setIsMobileControlsOpen
}) {
  const formattedMonth = String(currentMonth + 1).padStart(2, '0');
  const formattedDay = String(selectedDay).padStart(2, '0');
  const dateValue = `${currentYear}-${formattedMonth}-${formattedDay}`;

  const handleDateChange = (e) => {
    if (e.target.value) {
      const parts = e.target.value.split('-');
      setCurrentYear(parseInt(parts[0], 10));
      setCurrentMonth(parseInt(parts[1], 10) - 1);
      setSelectedDay(parseInt(parts[2], 10));
    }
  };

  return (
    <header className="sheet-header">
      <div className="header-left">
        <div className="branding">
          <h1 id="header-date-title">{MONTH_NAMES[currentMonth]} {currentYear}</h1>
          <span className="sheet-subtitle">HABIT TRACKER</span>
        </div>
        <div className="header-status-group">
          <div id="sync-status" className={`sync-badge ${syncStatus}`}>
            <Cloud size={14} /> <span>{syncStatusText}</span>
          </div>
          {currentUser && (
            <div id="user-profile-badge" className="user-profile-badge">
              <span>{currentUser.email || 'User'}</span>
              <button onClick={onSignOut} className="btn-sm btn-outline" title="Sign Out">
                <LogOut size={14} />
              </button>
            </div>
          )}
        </div>
        <button
          className={`btn-mobile-controls-toggle ${isMobileControlsOpen ? 'active' : ''}`}
          onClick={() => setIsMobileControlsOpen(!isMobileControlsOpen)}
          aria-label="Toggle Date & Filter Controls"
        >
          <SlidersHorizontal size={16} />
          <span>Options</span>
        </button>
      </div>

      <div className={`header-center controls-group ${isMobileControlsOpen ? 'mobile-open' : ''}`}>
        <div className="selector-box">
          <label htmlFor="date-select">SELECT DATE 📅</label>
          <input
            type="date"
            id="date-select"
            value={dateValue}
            onChange={handleDateChange}
          />
        </div>

        <div className="selector-box">
          <label htmlFor="year-select">YEAR</label>
          <select
            id="year-select"
            value={currentYear}
            onChange={(e) => setCurrentYear(parseInt(e.target.value, 10))}
          >
            <option value="2025">2025</option>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
            <option value="2028">2028</option>
          </select>
        </div>

        <div className="selector-box">
          <label htmlFor="month-select">MONTH</label>
          <select
            id="month-select"
            value={currentMonth}
            onChange={(e) => setCurrentMonth(parseInt(e.target.value, 10))}
          >
            {MONTH_NAMES.map((name, idx) => (
              <option key={idx} value={idx}>{name.charAt(0) + name.slice(1).toLowerCase()}</option>
            ))}
          </select>
        </div>

        <div className="header-action-buttons">
          <button onClick={onSave} className="btn-save">
            <Save size={14} /> SAVE 💾
          </button>
          <button onClick={onOpenReset} className="btn-reset" title="Reset Month Data">
            <RotateCcw size={14} /> RESET 🔄
          </button>
        </div>
      </div>

      <div className="header-right nav-tabs">
        <button
          onClick={() => setActiveTab('daily')}
          className={`tab-btn ${activeTab === 'daily' ? 'active' : ''}`}
        >
          <Calendar size={16} /> HABITS
        </button>
        <button
          onClick={() => setActiveTab('weekly')}
          className={`tab-btn ${activeTab === 'weekly' ? 'active' : ''}`}
        >
          <CheckSquare size={16} /> GOALS & WEEKLY
        </button>
      </div>
    </header>
  );
}
