import React from 'react';
import { ChevronLeft, ChevronRight, Zap, PlusCircle } from 'lucide-react';
import { DAY_NAMES, MONTH_NAMES } from '../constants';

export default function DayChecklistView({
  habits,
  dailyChecks,
  monthKey,
  currentYear,
  currentMonth,
  selectedDay,
  onPrevDay,
  onNextDay,
  onToday,
  onToggleHabit,
  onEditHabit,
  onDeleteHabit,
  onOpenAddHabit
}) {
  const dt = new Date(currentYear, currentMonth, selectedDay);
  const dayName = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][dt.getDay()];
  const monthName = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][currentMonth];

  // Calculate day completion
  let dayDoneCount = 0;
  habits.forEach((habit) => {
    if (dailyChecks[monthKey] && dailyChecks[monthKey][habit.id] && dailyChecks[monthKey][habit.id][selectedDay]) {
      dayDoneCount++;
    }
  });

  const totalHabits = habits.length;
  const dayPct = totalHabits > 0 ? Math.round((dayDoneCount / totalHabits) * 100) : 0;

  return (
    <div className="mobile-day-container active">
      {/* Day Navigator Bar */}
      <div className="day-nav-bar">
        <button onClick={onPrevDay} className="day-nav-btn" aria-label="Previous Day">
          <ChevronLeft size={18} />
        </button>
        <div className="day-nav-center">
          <span className="day-nav-title">{dayName}, {monthName} {selectedDay}, {currentYear}</span>
          <button onClick={onToday} className="btn-quick-today">Today</button>
        </div>
        <button onClick={onNextDay} className="day-nav-btn" aria-label="Next Day">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day Completion Progress Card */}
      <div className="day-progress-bar-card">
        <div className="day-progress-header">
          <span className="day-progress-label">
            <Zap size={14} /> Day Progress
          </span>
          <span className="day-progress-val">
            {dayDoneCount} / {totalHabits} Completed ({dayPct}%)
          </span>
        </div>
        <div className="day-progress-track">
          <div className="day-progress-fill" style={{ width: `${dayPct}%` }}></div>
        </div>
      </div>

      {/* Habits List */}
      <div className="mobile-habits-list">
        {habits.map((habit) => {
          const isChecked = !!(dailyChecks[monthKey] && dailyChecks[monthKey][habit.id] && dailyChecks[monthKey][habit.id][selectedDay]);

          // Streak calculation up to selectedDay
          let streak = 0;
          for (let d = selectedDay; d >= 1; d--) {
            if (dailyChecks[monthKey] && dailyChecks[monthKey][habit.id] && dailyChecks[monthKey][habit.id][d]) {
              streak++;
            } else {
              break;
            }
          }

          return (
            <div
              key={habit.id}
              className={`mobile-habit-card ${isChecked ? 'completed' : ''}`}
              onClick={() => onToggleHabit(habit.id, selectedDay)}
            >
              <div className="mobile-habit-left">
                <input
                  type="checkbox"
                  className="mobile-habit-checkbox"
                  checked={isChecked}
                  onChange={() => {}} // handeled by card click
                  aria-label={`Check ${habit.name}`}
                />
                <div className="mobile-habit-info">
                  <span className="mobile-habit-title">{habit.name}</span>
                  <div className="mobile-habit-meta">
                    <span>Goal: {habit.goal}d</span>
                    {streak > 0 && (
                      <span className="mobile-streak-chip">🔥 {streak}d streak</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mobile-habit-actions" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="btn-mobile-action"
                  title="Edit Habit"
                  onClick={() => onEditHabit(habit)}
                >
                  ✏️
                </button>
                <button
                  type="button"
                  className="btn-mobile-action btn-del"
                  title="Delete Habit"
                  onClick={() => onDeleteHabit(habit.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Add Habit Button */}
      <div className="mobile-day-footer">
        <button onClick={onOpenAddHabit} className="btn-mobile-add">
          <PlusCircle size={16} /> Add New Habit
        </button>
      </div>
    </div>
  );
}
