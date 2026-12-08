import React, { useState, useMemo } from 'react';
import { Check } from 'lucide-react';
import { DEFAULT_WEEKLY_HABITS, WEEK_COLORS } from '../constants';
import ProgressRing from './ProgressRing';

export default function WeeklyHabitsView({
  weeklyChecks,
  monthKey,
  onToggleWeeklyHabit
}) {
  const [activeWeekFilter, setActiveWeekFilter] = useState('all');

  const currentMonthChecks = weeklyChecks[monthKey] || {};
  const weeklyHabitsList = DEFAULT_WEEKLY_HABITS.slice(0, 10);
  const goalPerWeek = weeklyHabitsList.length;

  const weekStats = useMemo(() => {
    return [1, 2, 3, 4, 5].map((w) => {
      const checks = currentMonthChecks[w] || [];
      const done = checks.filter(Boolean).length;
      const pct = goalPerWeek > 0 ? Math.round((done / goalPerWeek) * 100) : 0;
      return {
        week: w,
        done,
        goal: goalPerWeek,
        left: Math.max(0, goalPerWeek - done),
        pct
      };
    });
  }, [currentMonthChecks, goalPerWeek]);

  const totalWeeklyDone = weekStats.reduce((acc, curr) => acc + curr.done, 0);
  const totalWeeklyGoal = weekStats.reduce((acc, curr) => acc + curr.goal, 0);
  const totalWeeklyLeft = Math.max(0, totalWeeklyGoal - totalWeeklyDone);
  const overallWeeklyPct =
    totalWeeklyGoal > 0 ? Math.round((totalWeeklyDone / totalWeeklyGoal) * 100) : 0;

  return (
    <>
      {/* Top 2-Card Bento Summary */}
      <section className="weekly-bento-top">
        <div className="bento-card">
          <div className="bento-card-head">
            <span className="bento-title">WEEKLY SUMMARY</span>
            <span className="bento-dots">•••</span>
          </div>

          <div className="today-ring-row">
            <div className="dual-metric-row" style={{ flex: 1 }}>
              <div className="metric-block">
                <span className="delta-tri up" />
                <span className="metric-big tabular-nums">{totalWeeklyDone}</span>
                <span className="metric-cap">Completed</span>
              </div>
              <div className="metric-block">
                <span className="delta-tri down" />
                <span className="metric-big tabular-nums">{totalWeeklyLeft}</span>
                <span className="metric-cap">Remaining</span>
              </div>
            </div>

            <ProgressRing
              percentage={overallWeeklyPct}
              size={84}
              strokeWidth={8}
              color="#b4f469"
              sublabel="MONTH"
            />
          </div>
        </div>

        {/* Vertical Dual-Capsule Week Comparison */}
        <div className="bento-card">
          <div className="bento-card-head">
            <span className="bento-title">WEEK-BY-WEEK CAPSULES</span>
            <span className="bento-dots">•••</span>
          </div>

          <div
            className="stem-chart"
            style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}
          >
            {weekStats.map((ws, idx) => {
              const doneH = Math.max(26, Math.round((ws.done / goalPerWeek) * 68));
              const leftH = Math.max(24, Math.round((ws.left / goalPerWeek) * 58));
              const topTone = idx % 2 === 0 ? 'lime' : 'white';
              return (
                <div key={ws.week} className="stem-col">
                  <div className="stem-track">
                    <div
                      className={`stem-pill ${topTone} tabular-nums`}
                      style={{ height: `${doneH}px` }}
                      title={`Week ${ws.week}: ${ws.done} done`}
                    >
                      {ws.done}
                    </div>
                    <span className="stem-dot-mid" />
                    <div
                      className="stem-pill orange tabular-nums"
                      style={{ height: `${leftH}px` }}
                      title={`Week ${ws.week}: ${ws.left} left`}
                    >
                      {ws.left}
                    </div>
                  </div>
                  <span className="stem-label">W{ws.week}</span>
                </div>
              );
            })}
          </div>

          <div className="legend-row">
            <div className="legend-items">
              <span className="legend-item">
                <span className="legend-ring" style={{ borderColor: '#b4f469' }} /> Done
              </span>
              <span className="legend-item">
                <span className="legend-ring" style={{ borderColor: '#ff9533' }} /> Remaining
              </span>
            </div>
            <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }} className="tabular-nums">
              Total Goal: {totalWeeklyGoal}
            </span>
          </div>
        </div>
      </section>

      {/* Week Filter Pills */}
      <div className="week-filter-pills" role="tablist" aria-label="Filter Weeks">
        <button
          type="button"
          className={`week-pill ${activeWeekFilter === 'all' ? 'active' : ''}`}
          style={
            activeWeekFilter === 'all'
              ? { backgroundColor: '#b4f469', borderColor: '#b4f469', color: '#0b0c0e' }
              : undefined
          }
          onClick={() => setActiveWeekFilter('all')}
        >
          All Weeks
        </button>
        {[1, 2, 3, 4, 5].map((w, idx) => {
          const isSelected = activeWeekFilter === String(w);
          const color = WEEK_COLORS[idx];
          return (
            <button
              key={w}
              type="button"
              className={`week-pill ${isSelected ? 'active' : ''}`}
              style={
                isSelected
                  ? { backgroundColor: color, borderColor: color, color: '#0b0c0e' }
                  : undefined
              }
              onClick={() => setActiveWeekFilter(String(w))}
            >
              <span
                className="week-pill-dot"
                style={{ backgroundColor: isSelected ? '#0b0c0e' : color }}
              />
              Week {w}
            </button>
          );
        })}
      </div>

      {/* 5-Week Interactive Cards Grid */}
      <section className="weekly-grid">
        {[1, 2, 3, 4, 5].map((w, idx) => {
          if (activeWeekFilter !== 'all' && activeWeekFilter !== String(w)) return null;

          const ws = weekStats[idx];
          const checks = currentMonthChecks[w] || [];
          const color = WEEK_COLORS[idx];

          return (
            <div key={w} className="week-planner-card">
              <div className="week-card-top">
                <div>
                  <h3 className="week-card-title" style={{ color }}>
                    WEEK {w}
                  </h3>
                  <div className="week-card-kpis">
                    <span className="week-kpi-chip tabular-nums">{ws.done} done</span>
                    <span className="week-kpi-chip tabular-nums">{ws.left} left</span>
                  </div>
                </div>

                <ProgressRing
                  percentage={ws.pct}
                  size={60}
                  strokeWidth={6}
                  color={color}
                />
              </div>

              <ul className="weekly-checklist">
                {weeklyHabitsList.map((habitName, habitIdx) => {
                  const isChecked = !!checks[habitIdx];
                  return (
                    <li
                      key={habitIdx}
                      role="button"
                      tabIndex={0}
                      className={`weekly-check-row ${isChecked ? 'done' : ''}`}
                      onClick={() => onToggleWeeklyHabit(w, habitIdx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onToggleWeeklyHabit(w, habitIdx);
                        }
                      }}
                    >
                      <span
                        className="weekly-check-box"
                        style={
                          isChecked
                            ? { backgroundColor: color, borderColor: color, color: '#0b0c0e' }
                            : undefined
                        }
                        aria-hidden="true"
                      >
                        <Check size={13} strokeWidth={3} />
                      </span>
                      <span className="weekly-check-label">{habitName}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </section>
    </>
  );
}
