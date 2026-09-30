import React from 'react';
import { ListChecks, CheckCircle2, Table, Target, Plus, Sparkles } from 'lucide-react';
import DayChecklistView from './DayChecklistView';
import SpreadsheetTableView from './SpreadsheetTableView';

export default function DailyHabitsView({
  habits,
  dailyChecks,
  monthKey,
  currentYear,
  currentMonth,
  selectedDay,
  daysInMonth,
  dailyViewMode,
  setDailyViewMode,
  onPrevDay,
  onNextDay,
  onToday,
  onToggleHabit,
  onEditHabit,
  onDeleteHabit,
  onOpenAddHabit,
  onPresetHabits,
  onJumpToToday,
  tableContainerRef
}) {
  return (
    <section className="habits-grid-section card">
      {/* Grid Controls Bar */}
      <div className="grid-controls-bar">
        <div className="grid-title-group">
          <div className="grid-title">
            <ListChecks size={18} /> DAILY HABITS
            <span className="habit-count-badge" id="habit-count-display">
              {habits.length} / 20
            </span>
          </div>

          {/* View Mode Switcher */}
          <div className="view-mode-switch" id="view-mode-switch">
            <button
              type="button"
              className={`btn-mode-toggle ${dailyViewMode === 'day' ? 'active' : ''}`}
              onClick={() => setDailyViewMode('day')}
              title="Day Checklist View"
            >
              <CheckCircle2 size={14} /> <span>Day View</span>
            </button>
            <button
              type="button"
              className={`btn-mode-toggle ${dailyViewMode === 'sheet' ? 'active' : ''}`}
              onClick={() => setDailyViewMode('sheet')}
              title="Full Month Spreadsheet Matrix"
            >
              <Table size={14} /> <span>Sheet View</span>
            </button>
          </div>
        </div>

        <div className="grid-actions">
          <button
            type="button"
            className="btn-sm btn-outline btn-jump-today"
            onClick={onJumpToToday}
            title="Jump to Today's Column"
          >
            <Target size={14} /> Today
          </button>
          <button
            type="button"
            className="btn-sm"
            onClick={onOpenAddHabit}
          >
            <Plus size={14} /> Add Habit
          </button>
          <button
            type="button"
            className="btn-sm btn-outline"
            onClick={onPresetHabits}
          >
            <Sparkles size={14} /> Preset Habits
          </button>
        </div>
      </div>

      {/* Conditionally render Day View or Spreadsheet Matrix View */}
      {dailyViewMode === 'day' ? (
        <DayChecklistView
          habits={habits}
          dailyChecks={dailyChecks}
          monthKey={monthKey}
          currentYear={currentYear}
          currentMonth={currentMonth}
          selectedDay={selectedDay}
          onPrevDay={onPrevDay}
          onNextDay={onNextDay}
          onToday={onToday}
          onToggleHabit={onToggleHabit}
          onEditHabit={onEditHabit}
          onDeleteHabit={onDeleteHabit}
          onOpenAddHabit={onOpenAddHabit}
        />
      ) : (
        <SpreadsheetTableView
          habits={habits}
          dailyChecks={dailyChecks}
          monthKey={monthKey}
          currentYear={currentYear}
          currentMonth={currentMonth}
          selectedDay={selectedDay}
          daysInMonth={daysInMonth}
          onToggleHabit={onToggleHabit}
          onEditHabit={onEditHabit}
          onDeleteHabit={onDeleteHabit}
          tableContainerRef={tableContainerRef}
        />
      )}
    </section>
  );
}
