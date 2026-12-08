import React from 'react';
import {
  CheckCircle2,
  Grid3X3,
  Target,
  BarChart3,
  Plus,
  Save,
  RotateCcw,
  SlidersHorizontal
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'today', label: 'Today Focus', icon: CheckCircle2 },
  { id: 'matrix', label: 'Month Matrix', icon: Grid3X3 },
  { id: 'weekly', label: 'Weekly Goals', icon: Target },
  { id: 'insights', label: 'Insights', icon: BarChart3 }
];

export default function Sidebar({
  activePage,
  setActivePage,
  onOpenAddHabit,
  onSave,
  onOpenReset,
  onOpenOptions
}) {
  return (
    <aside className="icon-rail" aria-label="Quick Navigation Rail">
      {/* Top White Circle Brand Mark */}
      <button
        type="button"
        className="brand-circle"
        onClick={() => setActivePage('today')}
        title="HabitOS — Today Focus"
      >
        H
      </button>

      {/* Middle Circular Icon Nav */}
      <div className="rail-middle">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`rail-icon-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
              title={item.label}
              aria-label={item.label}
            >
              <Icon size={18} />
            </button>
          );
        })}

        <button
          type="button"
          className="rail-icon-btn"
          onClick={onOpenOptions}
          title="Period, Account & Settings"
          aria-label="Period, Account & Settings"
        >
          <SlidersHorizontal size={17} />
        </button>
      </div>

      {/* Bottom Quick Actions + Circular '+' Add Habit */}
      <div className="rail-bottom">
        <button
          type="button"
          className="rail-icon-btn"
          onClick={onSave}
          title="Save Progress"
          aria-label="Save Progress"
        >
          <Save size={16} />
        </button>
        <button
          type="button"
          className="rail-icon-btn"
          onClick={onOpenReset}
          title="Reset Month"
          aria-label="Reset Month"
        >
          <RotateCcw size={16} />
        </button>
        <button
          type="button"
          className="rail-add-btn"
          onClick={onOpenAddHabit}
          title="Create New Habit"
          aria-label="Create New Habit"
        >
          <Plus size={20} />
        </button>
      </div>
    </aside>
  );
}
