import React, { useState, useEffect } from 'react';
import {
  Check,
  Target,
  Sparkles,
  Pencil,
  Trash2,
  Flame,
  CalendarDays,
  LayoutGrid
} from 'lucide-react';
import { DAY_NAMES, WEEK_COLORS } from '../constants';

export default function MatrixView({
  habits,
  dailyChecks,
  monthKey,
  currentYear,
  currentMonth,
  selectedDay,
  daysInMonth,
  onSelectDay,
  onToday,
  onToggleHabit,
  onEditHabit,
  onDeleteHabit,
  onPresetHabits
}) {
  const [matrixMode, setMatrixMode] = useState('week');
  const [activeWeek, setActiveWeek] = useState(() =>
    Math.min(5, Math.floor((selectedDay - 1) / 7) + 1)
  );

  useEffect(() => {
    setActiveWeek(Math.min(5, Math.floor((selectedDay - 1) / 7) + 1));
  }, [selectedDay]);

  const now = new Date();
  const isCurrentMonth =
    now.getFullYear() === currentYear && now.getMonth() === currentMonth;

  const isTodayDate = (d) => isCurrentMonth && now.getDate() === d;

  const getDayShort = (d) => {
    const dt = new Date(currentYear, currentMonth, d);
    return DAY_NAMES[dt.getDay()];
  };

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const monthChecks = dailyChecks[monthKey] || {};

  const weeks = [1, 2, 3, 4, 5]
    .map((w) => {
      const start = (w - 1) * 7 + 1;
      const end = Math.min(daysInMonth, w * 7);
      if (start > daysInMonth) return null;
      const days = [];
      for (let d = start; d <= end; d++) days.push(d);
      return { week: w, start, end, days, color: WEEK_COLORS[w - 1] };
    })
    .filter(Boolean);

  const currentWeekObj = weeks.find((w) => w.week === activeWeek) || weeks[0];

  const getHabitStats = (habit) => {
    const habitChecks = monthChecks[habit.id] || {};
    let checkedCount = 0;
    let maxStreak = 0;
    let tempStreak = 0;

    daysArray.forEach((d) => {
      if (habitChecks[d]) {
        checkedCount++;
        tempStreak++;
        if (tempStreak > maxStreak) maxStreak = tempStreak;
      } else {
        tempStreak = 0;
      }
    });

    const pct = habit.goal > 0 ? Math.round((checkedCount / habit.goal) * 100) : 0;
    return { habitChecks, checkedCount, maxStreak, pct };
  };

  const handleJumpToday = () => {
    onToday();
    const targetDay = isCurrentMonth ? now.getDate() : 1;
    setActiveWeek(Math.min(5, Math.floor((targetDay - 1) / 7) + 1));
  };

  const totalChecks = habits.reduce(
    (sum, h) => sum + daysArray.filter((d) => !!(monthChecks[h.id] && monthChecks[h.id][d])).length,
    0
  );
  const totalGoal = habits.length * daysInMonth;
  const overallPct = totalGoal > 0 ? Math.round((totalChecks / totalGoal) * 100) : 0;

  return (
    <section className="matrix-board">
      {/* Top Control Header */}
      <div className="bento-card matrix-top-bar">
        <div className="matrix-top-left">
          <div className="filter-segmented matrix-mode-tabs" role="tablist" aria-label="Matrix view mode">
            <button
              type="button"
              className={`filter-chip ${matrixMode === 'week' ? 'active' : ''}`}
              onClick={() => setMatrixMode('week')}
            >
              <CalendarDays size={14} /> Week View
            </button>
            <button
              type="button"
              className={`filter-chip ${matrixMode === 'month' ? 'active' : ''}`}
              onClick={() => setMatrixMode('month')}
            >
              <LayoutGrid size={14} /> Full Month
            </button>
          </div>

          <span className="matrix-summary-pill tabular-nums">
            {totalChecks}/{totalGoal} ({overallPct}%)
          </span>
        </div>

        <div className="matrix-top-actions">
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleJumpToday}>
            <Target size={14} /> Today
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onPresetHabits}>
            <Sparkles size={14} /> Presets
          </button>
        </div>
      </div>

      {/* VIEW 1: WEEK MATRIX */}
      {matrixMode === 'week' && currentWeekObj && (
        <div className="matrix-week-section">
          <div className="week-filter-pills" role="tablist" aria-label="Select Week">
            {weeks.map((wObj) => {
              const isSelected = activeWeek === wObj.week;
              return (
                <button
                  key={wObj.week}
                  type="button"
                  className={`week-pill ${isSelected ? 'active' : ''}`}
                  style={
                    isSelected
                      ? { backgroundColor: wObj.color, borderColor: wObj.color, color: '#0b0c0e' }
                      : undefined
                  }
                  onClick={() => setActiveWeek(wObj.week)}
                >
                  <span
                    className="week-pill-dot"
                    style={{ backgroundColor: isSelected ? '#0b0c0e' : wObj.color }}
                  />
                  W{wObj.week} · {wObj.start}–{wObj.end}
                </button>
              );
            })}
          </div>

          {/* Desktop Column Header */}
          <div className="matrix-desktop-col-head bento-card">
            <div className="mdch-label">Habit ({habits.length})</div>
            <div
              className="mdch-days"
              style={{
                gridTemplateColumns: `repeat(${currentWeekObj.days.length}, minmax(0, 1fr))`
              }}
            >
              {currentWeekObj.days.map((d) => {
                const isTod = isTodayDate(d);
                const isSel = d === selectedDay;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => onSelectDay(d)}
                    className={`mdch-day-btn ${isTod ? 'is-today' : ''} ${
                      isSel ? 'is-selected' : ''
                    }`}
                  >
                    <span className="mdch-dow">{getDayShort(d)}</span>
                    <span className="mdch-num tabular-nums">{d}</span>
                  </button>
                );
              })}
            </div>
            <div className="mdch-stat">Month</div>
          </div>

          {/* Habit Matrix Rows */}
          <div className="matrix-rows-stack">
            {habits.map((habit) => {
              const { habitChecks, checkedCount, maxStreak, pct } = getHabitStats(habit);

              return (
                <div key={habit.id} className="bento-card matrix-habit-row">
                  <div className="mhr-info">
                    <div className="mhr-title-wrap">
                      <span className="mhr-title">{habit.name}</span>
                      <div className="mhr-badges">
                        <span className="meta-pill tabular-nums">
                          {checkedCount}/{habit.goal}d · {pct}%
                        </span>
                        {maxStreak > 0 && (
                          <span className="meta-pill streak tabular-nums">
                            <Flame size={10} /> {maxStreak}d
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mhr-actions">
                      <button
                        type="button"
                        className="icon-action-btn"
                        onClick={() => onEditHabit(habit)}
                        aria-label={`Edit ${habit.name}`}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        className="icon-action-btn delete"
                        onClick={() => onDeleteHabit(habit.id)}
                        aria-label={`Delete ${habit.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  <div
                    className="mhr-days-grid"
                    style={{
                      gridTemplateColumns: `repeat(${currentWeekObj.days.length}, minmax(0, 1fr))`
                    }}
                  >
                    {currentWeekObj.days.map((d) => {
                      const isChecked = !!habitChecks[d];
                      const isTod = isTodayDate(d);
                      const isSel = d === selectedDay;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => onToggleHabit(habit.id, d)}
                          className={`mhr-day-tile ${isChecked ? 'checked' : ''} ${
                            isTod ? 'is-today' : ''
                          } ${isSel ? 'is-selected' : ''}`}
                          style={
                            isChecked
                              ? {
                                  backgroundColor: currentWeekObj.color,
                                  borderColor: currentWeekObj.color,
                                  color: '#0b0c0e'
                                }
                              : undefined
                          }
                          aria-label={`${habit.name}, ${getDayShort(d)} ${d}, ${
                            isChecked ? 'completed' : 'not completed'
                          }`}
                        >
                          <span className="tile-dow-mobile">{getDayShort(d).slice(0, 2)}</span>
                          <span className="tile-center">
                            {isChecked ? (
                              <Check size={15} strokeWidth={3} />
                            ) : (
                              <span className="tile-num tabular-nums">{d}</span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mhr-desktop-stat">
                    <div className="matrix-pct-bar" style={{ width: '100%' }}>
                      <div
                        className="matrix-pct-fill"
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                    </div>
                    <span className="tabular-nums" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: FULL MONTH CONTRIBUTION MATRIX */}
      {matrixMode === 'month' && (
        <div className="month-board-list">
          {habits.map((habit) => {
            const { habitChecks, checkedCount, maxStreak, pct } = getHabitStats(habit);

            return (
              <div key={habit.id} className="bento-card month-board-card">
                <div className="mhr-info" style={{ width: '100%' }}>
                  <div className="mhr-title-wrap">
                    <span className="mhr-title">{habit.name}</span>
                    <div className="mhr-badges">
                      <span className="meta-pill tabular-nums">
                        {checkedCount}/{habit.goal}d · {pct}%
                      </span>
                      {maxStreak > 0 && (
                        <span className="meta-pill streak tabular-nums">
                          <Flame size={10} /> {maxStreak}d
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mhr-actions">
                    <button
                      type="button"
                      className="icon-action-btn"
                      onClick={() => onEditHabit(habit)}
                      aria-label={`Edit ${habit.name}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className="icon-action-btn delete"
                      onClick={() => onDeleteHabit(habit.id)}
                      aria-label={`Delete ${habit.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="month-board-progress-track">
                  <div
                    className="month-board-progress-fill"
                    style={{ width: `${Math.min(100, pct)}%` }}
                  />
                </div>

                <div
                  className="month-board-days-grid"
                  style={{ '--days-count': daysInMonth }}
                >
                  {daysArray.map((d) => {
                    const weekIdx = d <= 7 ? 0 : d <= 14 ? 1 : d <= 21 ? 2 : d <= 28 ? 3 : 4;
                    const isChecked = !!habitChecks[d];
                    const isTod = isTodayDate(d);
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => onToggleHabit(habit.id, d)}
                        className={`month-day-cell ${isChecked ? 'checked' : ''} ${
                          isTod ? 'is-today' : ''
                        }`}
                        style={
                          isChecked
                            ? {
                                backgroundColor: WEEK_COLORS[weekIdx],
                                borderColor: WEEK_COLORS[weekIdx],
                                color: '#0b0c0e'
                              }
                            : undefined
                        }
                        title={`${habit.name} — ${getDayShort(d)} ${d}`}
                      >
                        <span className="tabular-nums">{d}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
