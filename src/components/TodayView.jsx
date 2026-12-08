import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Flame,
  Pencil,
  Trash2,
  Search,
  Plus,
  Sparkles
} from 'lucide-react';
import ProgressRing from './ProgressRing';
import { DAY_NAMES } from '../constants';

const FULL_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function TodayView({
  habits,
  dailyChecks,
  monthKey,
  currentYear,
  currentMonth,
  selectedDay,
  daysInMonth,
  onSelectDay,
  onPrevDay,
  onNextDay,
  onToday,
  onToggleHabit,
  onEditHabit,
  onDeleteHabit,
  onOpenAddHabit,
  onPresetHabits
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all');

  const monthChecks = dailyChecks[monthKey] || {};
  const dt = new Date(currentYear, currentMonth, selectedDay);
  const fullDayName = FULL_DAYS[dt.getDay()];
  const shortMonth = SHORT_MONTHS[currentMonth];

  const todayNow = new Date();
  const isViewingActualToday =
    todayNow.getFullYear() === currentYear &&
    todayNow.getMonth() === currentMonth &&
    todayNow.getDate() === selectedDay;

  const { dayDoneCount, dayPct, dayLeftCount } = useMemo(() => {
    let done = 0;
    habits.forEach((h) => {
      if (monthChecks[h.id] && monthChecks[h.id][selectedDay]) done++;
    });
    const pct = habits.length > 0 ? Math.round((done / habits.length) * 100) : 0;
    return {
      dayDoneCount: done,
      dayPct: pct,
      dayLeftCount: Math.max(0, habits.length - done)
    };
  }, [habits, monthChecks, selectedDay]);

  // 7-day sliding window centered around selectedDay
  const stripDays = useMemo(() => {
    const start = Math.max(1, Math.min(daysInMonth - 6, selectedDay - 3));
    const end = Math.min(daysInMonth, start + 6);
    const list = [];
    for (let d = start; d <= end; d++) {
      const dateObj = new Date(currentYear, currentMonth, d);
      let completed = 0;
      habits.forEach((h) => {
        if (monthChecks[h.id] && monthChecks[h.id][d]) completed++;
      });
      const pct = habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0;
      const isToday =
        todayNow.getFullYear() === currentYear &&
        todayNow.getMonth() === currentMonth &&
        todayNow.getDate() === d;
      list.push({
        day: d,
        dow: DAY_NAMES[dateObj.getDay()],
        pct,
        completed,
        isToday
      });
    }
    return list;
  }, [currentYear, currentMonth, daysInMonth, selectedDay, habits, monthChecks, todayNow]);

  // Top 3 streaks up to selectedDay for mini capsule timeline
  const topStreakLeaders = useMemo(() => {
    const leaders = habits.map((h) => {
      const hChecks = monthChecks[h.id] || {};
      let streak = 0;
      for (let d = selectedDay; d >= 1; d--) {
        if (hChecks[d]) streak++;
        else break;
      }
      let monthDone = 0;
      for (let d = 1; d <= daysInMonth; d++) {
        if (hChecks[d]) monthDone++;
      }
      return { id: h.id, name: h.name, streak, monthDone };
    });
    leaders.sort((a, b) => b.streak - a.streak || b.monthDone - a.monthDone);
    return leaders.slice(0, 3);
  }, [habits, monthChecks, selectedDay, daysInMonth]);

  const filteredHabits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return habits.filter((h) => {
      const isDone = !!(monthChecks[h.id] && monthChecks[h.id][selectedDay]);
      if (filterMode === 'pending' && isDone) return false;
      if (filterMode === 'done' && !isDone) return false;
      if (q && !h.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [habits, monthChecks, selectedDay, filterMode, searchQuery]);

  const capsuleTones = ['lime', 'orange', 'white'];

  return (
    <>
      {/* Top 3-Card Bento Dashboard Row */}
      <section className="today-bento-top">
        {/* Card 1: Selected Day Progress & Deltas */}
        <div className="bento-card today-date-card">
          <div className="bento-card-head">
            <span className="bento-title">TODAY PROGRESS</span>
            {!isViewingActualToday ? (
              <button type="button" className="btn btn-primary btn-sm" style={{ minHeight: 26, padding: '2px 10px', fontSize: 11 }} onClick={onToday}>
                Today
              </button>
            ) : (
              <span className="bento-dots">•••</span>
            )}
          </div>

          <div className="date-stepper-row">
            <button
              type="button"
              className="circle-step-btn"
              onClick={onPrevDay}
              aria-label="Previous Day"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="today-date-heading">
              {fullDayName.slice(0, 3)}, {shortMonth} {selectedDay}
            </div>

            <button
              type="button"
              className="circle-step-btn"
              onClick={onNextDay}
              aria-label="Next Day"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="today-ring-row">
            <div className="dual-metric-row" style={{ flex: 1 }}>
              <div className="metric-block">
                <span className="delta-tri up" />
                <span className="metric-big tabular-nums">{dayDoneCount}</span>
                <span className="metric-cap">Completed</span>
              </div>
              <div className="metric-block">
                <span className="delta-tri down" />
                <span className="metric-big tabular-nums">{dayLeftCount}</span>
                <span className="metric-cap">Remaining</span>
              </div>
            </div>

            <ProgressRing
              percentage={dayPct}
              size={84}
              strokeWidth={8}
              color={dayPct >= 50 ? '#b4f469' : '#ff9533'}
              sublabel="DONE"
            />
          </div>
        </div>

        {/* Card 2: 7-Day Dot-Matrix Equalizer (inspired by reference PRODUCT dot matrix) */}
        <div className="bento-card">
          <div className="bento-card-head">
            <span className="bento-title">7-DAY PULSE</span>
            <span className="bento-dots">•••</span>
          </div>

          <div className="dual-metric-row">
            <div className="metric-block">
              <span className="delta-tri up" />
              <span className="metric-big tabular-nums">{dayPct}%</span>
              <span className="metric-cap">Day Score</span>
            </div>
            <div className="metric-block">
              <span className="delta-tri down" />
              <span className="metric-big tabular-nums">{habits.length}</span>
              <span className="metric-cap">Active Habits</span>
            </div>
          </div>

          <div
            className="dot-equalizer"
            style={{ gridTemplateColumns: `repeat(${stripDays.length}, 1fr)` }}
          >
            {stripDays.map((item) => {
              const filledDots = Math.round((item.pct / 100) * 5);
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => onSelectDay(item.day)}
                  className={`dot-eq-col ${item.day === selectedDay ? 'selected' : ''}`}
                  title={`${item.dow} ${item.day}: ${item.pct}%`}
                >
                  <span className="eq-col-label tabular-nums">{item.day}</span>
                  {[1, 2, 3, 4, 5].map((lvl) => {
                    let cls = '';
                    if (lvl <= filledDots) {
                      cls = item.pct >= 80 ? 'lime' : item.pct >= 40 ? 'orange' : 'white';
                    }
                    return <span key={lvl} className={`eq-dot ${cls}`} />;
                  })}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card 3: Streak Capsule Leaders (inspired by reference PROJECTS TIMELINE) */}
        <div className="bento-card">
          <div className="bento-card-head">
            <span className="bento-title">STREAK TIMELINE</span>
            <span className="bento-dots">•••</span>
          </div>

          <div className="timeline-grid-lines">
            {topStreakLeaders.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: 12.5 }}>
                Check off habits to build streak capsules.
              </p>
            ) : (
              topStreakLeaders.map((item, idx) => {
                const maxRef = Math.max(7, daysInMonth);
                const val = item.streak > 0 ? item.streak : item.monthDone;
                const widthPct = Math.max(18, Math.min(100, Math.round((val / maxRef) * 100)));
                const tone = capsuleTones[idx % capsuleTones.length];
                return (
                  <div key={item.id} className="timeline-row">
                    <span className="timeline-label" title={item.name}>
                      {item.name}
                    </span>
                    <div className="timeline-track">
                      <div
                        className={`timeline-capsule ${tone}`}
                        style={{ width: `${widthPct}%` }}
                      >
                        <span className="capsule-icon-badge">
                          <Flame size={11} />
                        </span>
                        <span className="tabular-nums">{val}d</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="legend-row">
            <div className="legend-items">
              <span className="legend-item">
                <span className="legend-ring" style={{ borderColor: '#b4f469' }} /> Top Streak
              </span>
              <span className="legend-item">
                <span className="legend-ring" style={{ borderColor: '#ff9533' }} /> Runner-Up
              </span>
              <span className="legend-item">
                <span className="legend-ring" style={{ borderColor: '#ffffff' }} /> Active
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Day Interactive Strip */}
      <section className="week-strip" aria-label="Quick Day Switcher">
        {stripDays.map((item) => (
          <button
            key={item.day}
            type="button"
            onClick={() => onSelectDay(item.day)}
            className={`week-strip-day ${item.day === selectedDay ? 'selected' : ''} ${
              item.isToday ? 'is-today' : ''
            }`}
          >
            <span className="strip-dow">{item.dow}</span>
            <span className="strip-num tabular-nums">{item.day}</span>
            <span className="strip-dot">
              <span className="strip-dot-fill" style={{ width: `${item.pct}%` }} />
            </span>
          </button>
        ))}
      </section>

      {/* Filter & Search Bar */}
      <div className="habits-toolbar">
        <div className="search-box">
          <Search size={15} />
          <input
            type="text"
            className="search-input"
            placeholder="Search habits..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="toolbar-right-actions">
          <div className="filter-segmented" role="tablist" aria-label="Habit filter">
            <button
              type="button"
              className={`filter-chip ${filterMode === 'all' ? 'active' : ''}`}
              onClick={() => setFilterMode('all')}
            >
              All ({habits.length})
            </button>
            <button
              type="button"
              className={`filter-chip ${filterMode === 'pending' ? 'active' : ''}`}
              onClick={() => setFilterMode('pending')}
            >
              Left ({dayLeftCount})
            </button>
            <button
              type="button"
              className={`filter-chip ${filterMode === 'done' ? 'active' : ''}`}
              onClick={() => setFilterMode('done')}
            >
              Done ({dayDoneCount})
            </button>
          </div>

          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onPresetHabits}
            title="Restore default 20 habit presets"
          >
            <Sparkles size={14} /> Presets
          </button>
        </div>
      </div>

      {/* Habit Cards */}
      <section className="habits-cards-grid">
        {filteredHabits.length === 0 ? (
          <div className="bento-card empty-state-card">
            <p style={{ color: 'var(--text-secondary)' }}>
              {habits.length === 0
                ? 'No habits yet. Create one or load the starter presets!'
                : 'No habits match your current search or filter.'}
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={onOpenAddHabit}>
                <Plus size={15} /> Add Habit
              </button>
              {habits.length === 0 && (
                <button type="button" className="btn btn-secondary btn-sm" onClick={onPresetHabits}>
                  <Sparkles size={15} /> Load Presets
                </button>
              )}
            </div>
          </div>
        ) : (
          filteredHabits.map((habit) => {
            const hChecks = monthChecks[habit.id] || {};
            const isChecked = !!hChecks[selectedDay];

            let streak = 0;
            for (let d = selectedDay; d >= 1; d--) {
              if (hChecks[d]) streak++;
              else break;
            }

            let monthDone = 0;
            for (let d = 1; d <= daysInMonth; d++) {
              if (hChecks[d]) monthDone++;
            }

            const sparkStart = Math.max(1, selectedDay - 6);
            const sparkDots = [];
            for (let d = sparkStart; d <= selectedDay; d++) {
              sparkDots.push({ day: d, done: !!hChecks[d] });
            }

            return (
              <div
                key={habit.id}
                role="button"
                tabIndex={0}
                className={`habit-item-card ${isChecked ? 'completed' : ''}`}
                onClick={() => onToggleHabit(habit.id, selectedDay)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onToggleHabit(habit.id, selectedDay);
                  }
                }}
              >
                <span className="custom-check-btn" aria-hidden="true">
                  <Check size={15} strokeWidth={3} />
                </span>

                <div className="habit-card-body">
                  <div className="habit-card-title">{habit.name}</div>
                  <div className="habit-card-meta">
                    <span className="meta-pill tabular-nums">
                      {monthDone}/{habit.goal}d
                    </span>
                    {streak > 0 && (
                      <span className="meta-pill streak tabular-nums">
                        <Flame size={11} /> {streak}d
                      </span>
                    )}
                    <span className="mini-spark-dots" title="Recent 7-day trend">
                      {sparkDots.map((dot) => (
                        <span
                          key={dot.day}
                          className={`spark-dot ${dot.done ? 'done' : ''}`}
                        />
                      ))}
                    </span>
                  </div>
                </div>

                <div className="habit-card-actions" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="icon-action-btn"
                    title="Edit Habit"
                    aria-label={`Edit ${habit.name}`}
                    onClick={() => onEditHabit(habit)}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="icon-action-btn delete"
                    title="Delete Habit"
                    aria-label={`Delete ${habit.name}`}
                    onClick={() => onDeleteHabit(habit.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </section>
    </>
  );
}
