import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { Zap, TrendingUp, PieChart, BarChart2, Star } from 'lucide-react';
import { WEEK_COLORS } from '../constants';

export default function AnalyticsRow({
  todayStats,
  overviewStats,
  dailyCompletionCounts,
  daysInMonth,
  totalHabitsCount,
  topHabits,
  isAnalyticsOpen,
  setIsAnalyticsOpen
}) {
  const chartTodayRef = useRef(null);
  const chartDailyLineRef = useRef(null);
  const chartOverviewRef = useRef(null);
  const chartWeeklyBarsRef = useRef(null);

  const chartTodayInst = useRef(null);
  const chartDailyLineInst = useRef(null);
  const chartOverviewInst = useRef(null);
  const chartWeeklyBarsInst = useRef(null);

  // 1. Today's Donut Chart
  useEffect(() => {
    if (!chartTodayRef.current) return;
    if (chartTodayInst.current) chartTodayInst.current.destroy();

    const pct = todayStats.pct;
    chartTodayInst.current = new Chart(chartTodayRef.current, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [pct, 100 - pct],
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
      if (chartTodayInst.current) chartTodayInst.current.destroy();
    };
  }, [todayStats.pct]);

  // 2. Daily Line Chart
  useEffect(() => {
    if (!chartDailyLineRef.current) return;
    if (chartDailyLineInst.current) chartDailyLineInst.current.destroy();

    const ctx = chartDailyLineRef.current.getContext('2d');
    const labels = [];
    const data = [];
    const divisor = Math.max(1, totalHabitsCount);

    for (let d = 1; d <= daysInMonth; d++) {
      labels.push(d);
      data.push(Math.round(((dailyCompletionCounts[d] || 0) / divisor) * 100));
    }

    const gradient = ctx.createLinearGradient(0, 0, 0, 120);
    gradient.addColorStop(0, 'rgba(0, 180, 216, 0.4)');
    gradient.addColorStop(1, 'rgba(0, 180, 216, 0.0)');

    chartDailyLineInst.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Completion %',
          data: data,
          borderColor: '#00b4d8',
          borderWidth: 2,
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          pointRadius: 2,
          pointBackgroundColor: '#00b4d8'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 9 } } },
          y: { min: 0, max: 100, grid: { color: '#23273c' }, ticks: { color: '#64748b', font: { size: 9 } } }
        },
        plugins: { legend: { display: false } }
      }
    });

    return () => {
      if (chartDailyLineInst.current) chartDailyLineInst.current.destroy();
    };
  }, [dailyCompletionCounts, daysInMonth, totalHabitsCount]);

  // 3. Daily Overview Donut
  useEffect(() => {
    if (!chartOverviewRef.current) return;
    if (chartOverviewInst.current) chartOverviewInst.current.destroy();

    const pct = overviewStats.pct;
    chartOverviewInst.current = new Chart(chartOverviewRef.current, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [pct, 100 - pct],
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
      if (chartOverviewInst.current) chartOverviewInst.current.destroy();
    };
  }, [overviewStats.pct]);

  // 4. Weekly Bars Chart
  useEffect(() => {
    if (!chartWeeklyBarsRef.current) return;
    if (chartWeeklyBarsInst.current) chartWeeklyBarsInst.current.destroy();

    const divisor = Math.max(1, totalHabitsCount);
    const labels = [];
    const data = [];
    const barBackgrounds = [];

    for (let d = 1; d <= daysInMonth; d++) {
      labels.push(`D${d}`);
      const pct = Math.round(((dailyCompletionCounts[d] || 0) / divisor) * 100);
      data.push(pct);
      const weekIdx = d <= 7 ? 0 : d <= 14 ? 1 : d <= 21 ? 2 : d <= 28 ? 3 : 4;
      barBackgrounds.push(WEEK_COLORS[weekIdx]);
    }

    chartWeeklyBarsInst.current = new Chart(chartWeeklyBarsRef.current, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: barBackgrounds,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 9 } } },
          y: { min: 0, max: 100, grid: { color: '#23273c' }, ticks: { color: '#64748b', font: { size: 9 } } }
        },
        plugins: { legend: { display: false } }
      }
    });

    return () => {
      if (chartWeeklyBarsInst.current) chartWeeklyBarsInst.current.destroy();
    };
  }, [dailyCompletionCounts, daysInMonth, totalHabitsCount]);

  return (
    <>
      {/* Mobile Quick Analytics Summary Bar */}
      <div className="mobile-analytics-toggle-bar">
        <div className="mobile-analytics-info">
          <span className="mobile-stat-badge">
            ⚡ Today: <strong>{todayStats.done}/{todayStats.goal} ({todayStats.pct}%)</strong>
          </span>
          <span className="mobile-stat-badge">
            📅 Month: <strong>{overviewStats.done}/{overviewStats.goal} ({overviewStats.pct}%)</strong>
          </span>
        </div>
        <button
          type="button"
          className="btn-toggle-analytics"
          onClick={() => setIsAnalyticsOpen(!isAnalyticsOpen)}
          aria-expanded={isAnalyticsOpen}
        >
          <PieChart size={14} /> <span>{isAnalyticsOpen ? 'Hide Charts' : 'View Charts'}</span>
        </button>
      </div>

      {/* Analytics Dashboard Grid (Collapsible on mobile) */}
      <div id="analytics-section-wrapper" className={`analytics-wrapper ${isAnalyticsOpen ? 'open' : ''}`}>
        <section className="analytics-row">
          {/* Today's Progress Widget */}
          <div className="card widget-today-progress">
            <div className="card-title"><Zap size={16} /> TODAY'S PROGRESS</div>
            <div className="today-body">
              <div className="today-stats">
                <div className="stat-number main-completed">{todayStats.done}</div>
                <div className="stat-label">COMPLETED</div>
                <div className="stat-divider"></div>
                <div className="stat-number main-goal">{todayStats.goal}</div>
                <div className="stat-label">GOAL</div>
              </div>
              <div className="today-chart-wrap">
                <canvas ref={chartTodayRef}></canvas>
                <div className="chart-center-text">{todayStats.pct}%</div>
              </div>
            </div>
          </div>

          {/* Daily Progress Area Line Chart */}
          <div className="card widget-daily-line">
            <div className="card-title"><TrendingUp size={16} /> DAILY PROGRESS</div>
            <div className="line-chart-container">
              <canvas ref={chartDailyLineRef}></canvas>
            </div>
          </div>

          {/* Daily Overview Donut */}
          <div className="card widget-daily-overview">
            <div className="card-title"><PieChart size={16} /> DAILY OVERVIEW</div>
            <div className="overview-body">
              <div className="overview-badges">
                <div className="badge badge-done">
                  <span className="badge-num">{overviewStats.done}</span>
                  <span className="badge-lbl">DONE</span>
                </div>
                <div className="badge badge-pending">
                  <span className="badge-num">{overviewStats.pending}</span>
                  <span className="badge-lbl">PENDING</span>
                </div>
                <div className="badge badge-goal">
                  <span className="badge-num">{overviewStats.goal}</span>
                  <span className="badge-lbl">GOAL</span>
                </div>
              </div>
              <div className="overview-chart-wrap">
                <canvas ref={chartOverviewRef}></canvas>
                <div className="chart-center-text">{overviewStats.pct}%</div>
              </div>
            </div>
          </div>
        </section>

        {/* Second Analytics Row */}
        <section className="analytics-row-secondary">
          <div className="card widget-weekly-bars">
            <div className="card-title"><BarChart2 size={16} /> PROGRESS BY WEEK & DAY</div>
            <div className="bar-chart-container">
              <canvas ref={chartWeeklyBarsRef}></canvas>
            </div>
          </div>

          <div className="card widget-top-habits">
            <div className="card-title"><Star size={16} /> TOP 5 DAILY HABITS ⭐</div>
            <ul className="top-habits-list">
              {topHabits.map((h, idx) => (
                <li key={idx}>
                  <span className="top-habit-name">{h.name}</span>
                  <span className="top-habit-pct">{h.pct}%</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
