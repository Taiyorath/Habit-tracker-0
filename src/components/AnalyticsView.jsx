import React, { useEffect, useRef, useMemo } from 'react';
import Chart from 'chart.js/auto';
import { Flame, CheckCircle2 } from 'lucide-react';

export default function AnalyticsView({
  todayStats,
  overviewStats,
  dailyCompletionCounts,
  daysInMonth,
  totalHabitsCount,
  topHabits,
  bestOverallStreak
}) {
  const sparkCanvasRef = useRef(null);
  const sparkInstRef = useRef(null);

  // Dual-line sparkline chart (Volt Lime + Tangerine Orange, matching reference top-left card)
  useEffect(() => {
    if (!sparkCanvasRef.current) return;
    if (sparkInstRef.current) sparkInstRef.current.destroy();

    const ctx = sparkCanvasRef.current.getContext('2d');
    const divisor = Math.max(1, totalHabitsCount);
    const labels = [];
    const dailyData = [];
    const targetData = [];

    for (let d = 1; d <= daysInMonth; d++) {
      labels.push(d);
      const pct = Math.round(((dailyCompletionCounts[d] || 0) / divisor) * 100);
      dailyData.push(pct);
      // Rolling baseline for comparison curve
      const prev1 = d > 1 ? Math.round(((dailyCompletionCounts[d - 1] || 0) / divisor) * 100) : pct;
      const prev2 = d > 2 ? Math.round(((dailyCompletionCounts[d - 2] || 0) / divisor) * 100) : prev1;
      targetData.push(Math.round((pct + prev1 + prev2) / 3));
    }

    sparkInstRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Daily %',
            data: dailyData,
            borderColor: '#b4f469',
            borderWidth: 2,
            tension: 0.35,
            pointRadius: 0,
            pointHoverRadius: 4
          },
          {
            label: '3-Day Avg %',
            data: targetData,
            borderColor: '#ff9533',
            borderWidth: 1.8,
            tension: 0.35,
            pointRadius: 0,
            pointHoverRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { display: false },
          y: { display: false, min: 0, max: 105 }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#16171b',
            borderColor: 'rgba(180, 244, 105, 0.35)',
            borderWidth: 1,
            titleColor: '#ffffff',
            bodyColor: '#b4f469',
            callbacks: {
              title: (items) => `Day ${items[0].label}`
            }
          }
        }
      }
    });

    return () => {
      if (sparkInstRef.current) sparkInstRef.current.destroy();
    };
  }, [dailyCompletionCounts, daysInMonth, totalHabitsCount]);

  // 15-column Dot-Matrix Equalizer across the month (2-day buckets)
  const equalizerBuckets = useMemo(() => {
    const divisor = Math.max(1, totalHabitsCount);
    const buckets = [];
    for (let start = 1; start <= daysInMonth; start += 2) {
      const end = Math.min(daysInMonth, start + 1);
      let sum = 0;
      let count = 0;
      for (let d = start; d <= end; d++) {
        sum += ((dailyCompletionCounts[d] || 0) / divisor) * 100;
        count++;
      }
      const avgPct = count > 0 ? Math.round(sum / count) : 0;
      buckets.push({ label: start, pct: avgPct });
    }
    return buckets;
  }, [dailyCompletionCounts, daysInMonth, totalHabitsCount]);

  // 5-Week Vertical Capsule Comparison
  const weekBuckets = useMemo(() => {
    const divisor = Math.max(1, totalHabitsCount);
    return [1, 2, 3, 4, 5].map((w) => {
      const start = (w - 1) * 7 + 1;
      const end = Math.min(daysInMonth, w * 7);
      let done = 0;
      let possible = 0;
      for (let d = start; d <= end; d++) {
        done += dailyCompletionCounts[d] || 0;
        possible += divisor;
      }
      const pct = possible > 0 ? Math.round((done / possible) * 100) : 0;
      const leftPct = Math.max(0, 100 - pct);
      return { week: w, done, pct, leftPct };
    });
  }, [dailyCompletionCounts, daysInMonth, totalHabitsCount]);

  const capsuleTones = ['lime', 'orange', 'white', 'lime', 'orange'];

  return (
    <section className="insights-bento-layout">
      {/* LEFT COLUMN: 2 Top Metric Cards + Bottom Vertical Capsule Chart */}
      <div className="insights-left-col">
        <div className="insights-top-pair">
          {/* Card 1: Completion Rate + Dual Sparkline */}
          <div className="bento-card">
            <div className="bento-card-head">
              <span className="bento-title">COMPLETION</span>
              <span className="bento-dots">•••</span>
            </div>

            <div className="dual-metric-row">
              <div className="metric-block">
                <span className="delta-tri up" />
                <span className="metric-big tabular-nums">{todayStats.pct}%</span>
                <span className="metric-cap">Today Focus</span>
              </div>
              <div className="metric-block">
                <span className="delta-tri down" />
                <span className="metric-big tabular-nums">{overviewStats.pct}%</span>
                <span className="metric-cap">Month Rate</span>
              </div>
            </div>

            <div className="spark-canvas-wrap">
              <canvas ref={sparkCanvasRef} />
            </div>
          </div>

          {/* Card 2: Monthly Pulse Dot-Matrix Equalizer */}
          <div className="bento-card">
            <div className="bento-card-head">
              <span className="bento-title">CONSISTENCY</span>
              <span className="bento-dots">•••</span>
            </div>

            <div className="dual-metric-row">
              <div className="metric-block">
                <span className="delta-tri up" />
                <span className="metric-big tabular-nums">{overviewStats.done}</span>
                <span className="metric-cap">Check-ins</span>
              </div>
              <div className="metric-block">
                <span className="delta-tri down" />
                <span className="metric-big tabular-nums">{bestOverallStreak}d</span>
                <span className="metric-cap">Best Streak</span>
              </div>
            </div>

            <div
              className="dot-equalizer"
              style={{ gridTemplateColumns: `repeat(${equalizerBuckets.length}, 1fr)` }}
            >
              {equalizerBuckets.map((b) => {
                const filledDots = Math.round((b.pct / 100) * 6);
                return (
                  <div
                    key={b.label}
                    className="dot-eq-col"
                    style={{ cursor: 'default' }}
                    title={`Day ${b.label}: ${b.pct}%`}
                  >
                    {[1, 2, 3, 4, 5, 6].map((lvl) => {
                      let cls = '';
                      if (lvl <= filledDots) {
                        cls = b.pct >= 75 ? 'lime' : b.pct >= 40 ? 'orange' : 'white';
                      }
                      return <span key={lvl} className={`eq-dot ${cls}`} />;
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Left Wide Card: Weekly Stem-and-Capsule Breakdown */}
        <div className="bento-card">
          <div className="bento-card-head">
            <span className="bento-title">WEEKLY OUTPUT</span>
            <span className="bento-dots">•••</span>
          </div>

          <div className="stem-chart" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
            {weekBuckets.map((wb, idx) => {
              const topHeight = Math.max(26, Math.round((wb.pct / 100) * 74));
              const botHeight = Math.max(24, Math.round((wb.leftPct / 100) * 60));
              const topTone = idx === 0 || idx === 3 ? 'lime' : idx === 2 ? 'white' : 'orange';
              const botTone = topTone === 'lime' ? 'orange' : topTone === 'orange' ? 'lime' : 'orange';

              return (
                <div key={wb.week} className="stem-col">
                  <div className="stem-track">
                    <div
                      className={`stem-pill ${topTone} tabular-nums`}
                      style={{ height: `${topHeight}px` }}
                      title={`Week ${wb.week}: ${wb.pct}% completed`}
                    >
                      {wb.pct}%
                    </div>
                    <span className="stem-dot-mid" />
                    <div
                      className={`stem-pill ${botTone} tabular-nums`}
                      style={{ height: `${botHeight}px` }}
                      title={`Week ${wb.week}: ${wb.done} check-ins`}
                    >
                      {wb.done}
                    </div>
                  </div>
                  <span className="stem-label">W{wb.week}</span>
                </div>
              );
            })}
          </div>

          <div className="legend-row">
            <div className="legend-items">
              <span className="legend-item">
                <span className="legend-ring" style={{ borderColor: '#ffffff' }} /> Peak
              </span>
              <span className="legend-item">
                <span className="legend-ring" style={{ borderColor: '#b4f469' }} /> Rate %
              </span>
              <span className="legend-item">
                <span className="legend-ring" style={{ borderColor: '#ff9533' }} /> Count
              </span>
            </div>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 700 }} className="tabular-nums">
              Total: {overviewStats.done}
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Tall Habits Timeline (Capsule Gantt inspired by PROJECTS TIMELINE) */}
      <div className="bento-card" style={{ justifyContent: 'space-between' }}>
        <div className="bento-card-head">
          <span className="bento-title">HABITS TIMELINE</span>
          <span className="bento-dots">•••</span>
        </div>

        <div className="timeline-chart">
          <div className="timeline-grid-lines">
            {topHabits.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                No habits tracked yet for this month.
              </p>
            ) : (
              topHabits.map((h, idx) => {
                const widthPct = Math.max(16, Math.min(100, Math.round((h.done / Math.max(1, daysInMonth)) * 100)));
                const tone = capsuleTones[idx % capsuleTones.length];
                const offsetPct = Math.min(20, idx * 4);
                const clampedWidth = Math.min(100 - offsetPct, widthPct);

                return (
                  <div key={idx} className="timeline-row">
                    <span className="timeline-label" title={h.name}>
                      {h.name}
                    </span>
                    <div className="timeline-track">
                      <div
                        className={`timeline-capsule ${tone}`}
                        style={{
                          marginLeft: `${offsetPct}%`,
                          width: `${clampedWidth}%`
                        }}
                        title={`${h.name}: ${h.done} days (${h.pct}%)`}
                      >
                        <span className="capsule-icon-badge">
                          {idx === 0 ? <Flame size={11} /> : <CheckCircle2 size={11} />}
                        </span>
                        <span className="tabular-nums">{h.done}d</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="timeline-axis">
            <span />
            <div className="timeline-axis-nums tabular-nums">
              <span>0</span>
              <span>5</span>
              <span>10</span>
              <span>15</span>
              <span>20</span>
              <span>25</span>
              <span>{daysInMonth}</span>
            </div>
          </div>
        </div>

        <div className="legend-row">
          <div className="legend-items">
            <span className="legend-item">
              <span className="legend-ring" style={{ borderColor: '#b4f469' }} /> Leader
            </span>
            <span className="legend-item">
              <span className="legend-ring" style={{ borderColor: '#ff9533' }} /> Strong
            </span>
            <span className="legend-item">
              <span className="legend-ring" style={{ borderColor: '#ffffff' }} /> Consistent
            </span>
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 700 }} className="tabular-nums">
            Goal: {overviewStats.goal}
          </span>
        </div>
      </div>
    </section>
  );
}
