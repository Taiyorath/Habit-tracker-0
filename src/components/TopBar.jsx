import React from 'react';
import {
  CheckCircle2,
  Grid3X3,
  Target,
  BarChart3,
  Plus,
  ChevronDown
} from 'lucide-react';
import { MONTH_NAMES } from '../constants';

const TOP_TABS = [
  { id: 'today', label: 'Today Focus', icon: CheckCircle2 },
  { id: 'matrix', label: 'Month Matrix', icon: Grid3X3 },
  { id: 'weekly', label: 'Weekly Goals', icon: Target },
  { id: 'insights', label: 'Insights', icon: BarChart3 }
];

export default function TopBar({
  activePage,
  setActivePage,
  currentYear,
  currentMonth,
  todayStats,
  currentUser,
  syncStatus,
  syncStatusText,
  onOpenAddHabit,
  onOpenMobileOptions
}) {
  const monthLabel = `${
    MONTH_NAMES[currentMonth].charAt(0) + MONTH_NAMES[currentMonth].slice(1).toLowerCase()
  } ${currentYear}`;

  const userLabel = currentUser?.displayName || currentUser?.email || 'Guest Mode';
  const avatarChar = userLabel.charAt(0).toUpperCase();

  return (
    <header className="app-topbar">
      {/* Mobile Brand + Month Trigger */}
      <button
        type="button"
        className="mobile-brand-mini mobile-period-trigger"
        onClick={onOpenMobileOptions}
        aria-label="Open period and account options"
      >
        <div className="brand-circle" style={{ width: 34, height: 34, fontSize: 16 }}>
          H
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <span style={{ fontFamily: 'var(--font-condensed)', fontSize: 18, fontWeight: 800, letterSpacing: 0.5 }}>
            HABITOS
          </span>
          <span style={{ fontSize: 11, color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
            {monthLabel} <ChevronDown size={11} />
          </span>
        </div>
      </button>

      {/* Desktop Top Capsule Navigation Pills */}
      <nav className="topbar-nav-pills" aria-label="Primary Views">
        {TOP_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={`top-capsule-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActivePage(tab.id)}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
              {tab.id === 'today' && (
                <span className="top-capsule-badge tabular-nums">
                  {todayStats.done}/{todayStats.goal}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Right Action + Profile Pill */}
      <div className="topbar-right">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={onOpenAddHabit}
        >
          <Plus size={15} />
          <span>New Habit</span>
        </button>

        <button
          type="button"
          className="profile-pill-btn"
          onClick={onOpenMobileOptions}
          title="Account, Sync & Period Options"
          aria-label="Account, Sync & Period Options"
        >
          <div className="profile-text">
            <span className="profile-name">{userLabel}</span>
            <span className="profile-sync">
              <span className={`sync-dot ${syncStatus}`} />
              {syncStatusText}
            </span>
          </div>
          <div className="profile-avatar">
            {avatarChar}
            <span className="avatar-notif-dot" />
          </div>
        </button>
      </div>
    </header>
  );
}
