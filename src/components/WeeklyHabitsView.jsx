import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { CalendarCheck, Award } from 'lucide-react';
import { DEFAULT_WEEKLY_HABITS, WEEK_COLORS } from '../constants';

export default function WeeklyHabitsView({
  weeklyChecks,
  monthKey,
  onToggleWeeklyHabit
}) {
  const [activeWeekFilter, setActiveWeekFilter] = useState('all');

  const chartWeeklyOverviewRef = useRef(null);
  const chartWeeklyOverviewInst = useRef(null);

  const weekDonutRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];
  const weekDonutInsts = useRef([null, null, null, null, null]);

  const currentMonthChecks = weeklyChecks[monthKey] || {};

  // Compute stats for 5 weeks
  const weekStats = [1, 2, 3, 4, 5].map((w) => {
    const checks = currentMonthChecks[w] || [];
    const done = checks.filter(Boolean).length;
    const goal = 10;
    const pct = Math.round((done / goal) * 100);
    return { week: w, done, goal, left: Math.max(0, goal - done), pct };
  });

  const totalWeeklyDone = weekStats.reduce((acc, curr) => acc + curr.done, 0);
  const totalWeeklyGoal = weekStats.reduce((acc, curr) => acc + curr.goal, 0);
  const overallWeeklyPct = totalWeeklyGoal > 0 ? Math.round((totalWeeklyDone / totalWeeklyGoal) * 100) : 0;

  // Render Overall Weekly Donut
  useEffect(() => {
    if (!chartWeeklyOverviewRef.current) return;
    if (chartWeeklyOverviewInst.current) chartWeeklyOverviewInst.current.destroy();

    chartWeeklyOverviewInst.current = new Chart(chartWeeklyOverviewRef.current, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [overallWeeklyPct, 100 - overallWeeklyPct],
          backgroundColor: ['#00b4d8', '#1c2033'],
          borderWidth: 0
        }]
      },
      options: {
        cutout: '75%',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { tooltip: { enabled: false }, legend: { display: false } }
      }
    });

    return () => {
      if (chartWeeklyOverviewInst.current) chartWeeklyOverviewInst.current.destroy();
    };
  }, [overallWeeklyPct]);

  // Render 5 Week Card Mini Donuts
  useEffect(() => {
    weekStats.forEach((ws, idx) => {
      const canvas = weekDonutRefs[idx].current;
      if (!canvas) return;
      if (weekDonutInsts.current[idx]) weekDonutInsts.current[idx].destroy();

      weekDonutInsts.current[idx] = new Chart(canvas, {
        type: 'doughnut',
        data: {
          datasets: [{
            data: [ws.pct, 100 - ws.pct],
            backgroundColor: [WEEK_COLORS[idx], '#1c2033'],
            borderWidth: 0
          }]
        },
        options: {
          cutout: '75%',
          responsive: true,
          maintainAspectRatio: false,
          plugins: { tooltip: { enabled: false }, legend: { display: false } }
        }
      });
    });

    return () => {
      weekDonutInsts.current.forEach((inst) => {
        if (inst) inst.destroy();
      });
    };
  }, [weekStats]);

  // Top 5 Weekly Habits
  const topWeeklyHabits = DEFAULT_WEEKLY_HABITS.slice(0, 5).map((name, idx) => {
    let checkedWeeks = 0;
    for (let w = 1; w <= 5; w++) {
      if (currentMonthChecks[w] && currentMonthChecks[w][idx]) checkedWeeks++;
    }
    const pct = Math.round((checkedWeeks / 5) * 100);
    return { name, pct };
  });

  return (
    <div className="weekly-layout">
      {/* Left Side: Weekly Analytics Panel */}
      <aside className="weekly-sidebar">
        <div className="card widget-weekly-overview">
          <div className="card-title">
            <CalendarCheck size={16} /> WEEKLY PROGRESS
          </div>
          <div className="weekly-overview-body">
            <div className="weekly-stat-donut">
              <canvas ref={chartWeeklyOverviewRef}></canvas>
              <div className="chart-center-text">{overallWeeklyPct}%</div>
            </div>
            <div className="weekly-stat-counts">
              <div className="weekly-stat-item">
                <span className="val">{totalWeeklyDone}</span>
                <span className="lbl">COMPLETED</span>
              </div>
              <div className="weekly-stat-item">
                <span className="val">{totalWeeklyGoal}</span>
                <span className="lbl">GOAL</span>
              </div>
            </div>
          </div>

          {/* Week Progress Bars */}
          <div className="week-progress-bars-list">
            {weekStats.map((ws, idx) => (
              <div key={ws.week} className="week-bar-item">
                <div className="week-bar-label">
                  <span>Week {ws.week}</span>
                  <span>{ws.pct}%</span>
                </div>
                <div className="week-bar-track">
                  <div
                    className="week-bar-fill"
                    style={{ width: `${ws.pct}%`, backgroundColor: WEEK_COLORS[idx] }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Weekly Habits Card */}
        <div className="card widget-top-weekly-habits">
          <div className="card-title">
            <Award size={16} /> TOP 5 WEEKLY HABITS ⭐
          </div>
          <ul className="top-habits-list">
            {topWeeklyHabits.map((h, idx) => (
              <li key={idx}>
                <span className="top-habit-name">{h.name}</span>
                <span className="top-habit-pct">{h.pct}%</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Right Side: 5 Week Interactive Cards Grid */}
      <div className="weekly-cards-wrapper">
        {/* Mobile Week Filter Nav */}
        <div className="weekly-mobile-nav">
          <button
            type="button"
            className={`weekly-nav-chip ${activeWeekFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveWeekFilter('all')}
          >
            All Weeks
          </button>
          {[1, 2, 3, 4, 5].map((w) => (
            <button
              key={w}
              type="button"
              className={`weekly-nav-chip ${activeWeekFilter === String(w) ? 'active' : ''}`}
              onClick={() => setActiveWeekFilter(String(w))}
            >
              Week {w}
            </button>
          ))}
        </div>

        <section className="weekly-cards-grid">
          {[1, 2, 3, 4, 5].map((w, idx) => {
            const isVisible = activeWeekFilter === 'all' || activeWeekFilter === String(w);
            if (!isVisible) return null;

            const ws = weekStats[idx];
            const checks = currentMonthChecks[w] || [];

            return (
              <div key={w} className={`week-card week-${w}-theme`} data-week={w}>
                <div className="week-card-header">
                  <h3>WEEK {w}</h3>
                  <div className="week-donut-wrap">
                    <canvas ref={weekDonutRefs[idx]}></canvas>
                    <span className="week-donut-pct">{ws.pct}%</span>
                  </div>
                </div>

                <div className="week-stats-row">
                  <div className="w-stat">
                    <span>{ws.done}</span>
                    <label>DONE</label>
                  </div>
                  <div className="w-stat">
                    <span>{ws.left}</span>
                    <label>LEFT</label>
                  </div>
                  <div className="w-stat">
                    <span>{ws.goal}</span>
                    <label>GOAL</label>
                  </div>
                </div>

                <ul className="weekly-habits-checklist">
                  {DEFAULT_WEEKLY_HABITS.slice(0, 10).map((habitName, habitIdx) => {
                    const isChecked = !!checks[habitIdx];

                    return (
                      <li
                        key={habitIdx}
                        className="weekly-habit-item"
                        onClick={() => onToggleWeeklyHabit(w, habitIdx)}
                      >
                        <input
                          type="checkbox"
                          className="weekly-habit-checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                        />
                        <span className={`weekly-habit-text ${isChecked ? 'completed' : ''}`}>
                          {habitName}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
