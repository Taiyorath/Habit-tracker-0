import React, { useRef } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { DAY_NAMES } from '../constants';

export default function SpreadsheetTableView({
  habits,
  dailyChecks,
  monthKey,
  currentYear,
  currentMonth,
  selectedDay,
  daysInMonth,
  onToggleHabit,
  onEditHabit,
  onDeleteHabit,
  tableContainerRef
}) {
  const isTodayDate = (d) => {
    const now = new Date();
    return (
      now.getFullYear() === currentYear &&
      now.getMonth() === currentMonth &&
      now.getDate() === d
    );
  };

  const getDayName = (d) => {
    const dt = new Date(currentYear, currentMonth, d);
    return DAY_NAMES[dt.getDay()];
  };

  const week1Span = Math.min(7, daysInMonth);
  const week2Span = Math.max(0, Math.min(7, daysInMonth - 7));
  const week3Span = Math.max(0, Math.min(7, daysInMonth - 14));
  const week4Span = Math.max(0, Math.min(7, daysInMonth - 21));
  const week5Span = Math.max(0, daysInMonth - 28);

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <div className="table-scroll-container active" ref={tableContainerRef} id="table-scroll-container">
      <div className="table-mobile-hint">
        <ArrowLeftRight size={14} />
        <span>Swipe horizontally to view all days • Or use <strong>Day View</strong> for quick mobile checking</span>
      </div>

      <table className="habit-sheet-table" id="daily-habits-table">
        <thead>
          <tr className="header-row-weeks">
            <th className="col-habit-name" rowSpan="2">HABIT NAME</th>
            <th className="col-habit-actions" rowSpan="2">EDIT ⚙️</th>
            <th className="col-habit-goal" rowSpan="2">GOAL</th>

            <th className="week-header week-1" colSpan={week1Span}>Week 1</th>
            {week2Span > 0 && <th className="week-header week-2" colSpan={week2Span}>Week 2</th>}
            {week3Span > 0 && <th className="week-header week-3" colSpan={week3Span}>Week 3</th>}
            {week4Span > 0 && <th className="week-header week-4" colSpan={week4Span}>Week 4</th>}
            {week5Span > 0 && <th className="week-header week-5" colSpan={week5Span}>Week 5</th>}

            <th className="col-stat" rowSpan="2">%</th>
            <th className="col-stat" rowSpan="2">PROGRESS</th>
            <th className="col-stat" rowSpan="2">COUNT</th>
            <th className="col-stat" rowSpan="2">STREAK</th>
          </tr>

          <tr className="header-row-days">
            {daysArray.map((d) => {
              const isSel = (d === selectedDay);
              const isTod = isTodayDate(d);
              const highlightClass = isSel ? 'today-col selected-col' : isTod ? 'today-col' : '';

              return (
                <th key={d} className={`day-header-cell ${highlightClass}`}>
                  <span className="day-name">{getDayName(d)}</span>
                  <span className="day-num">{d}</span>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody id="daily-habits-tbody">
          {habits.map((habit) => {
            let checkedCount = 0;
            let currentStreak = 0;
            let maxStreak = 0;
            let tempStreak = 0;

            const habitChecks = (dailyChecks[monthKey] && dailyChecks[monthKey][habit.id]) || {};

            daysArray.forEach((d) => {
              const isChecked = !!habitChecks[d];
              if (isChecked) {
                checkedCount++;
                tempStreak++;
                if (tempStreak > maxStreak) maxStreak = tempStreak;
              } else {
                tempStreak = 0;
              }

              if (d <= selectedDay && isChecked) {
                currentStreak++;
              } else if (d <= selectedDay && !isChecked) {
                currentStreak = 0;
              }
            });

            const pct = habit.goal > 0 ? Math.round((checkedCount / habit.goal) * 100) : 0;

            return (
              <tr key={habit.id} className="habit-row">
                <td className="habit-name-cell">{habit.name}</td>
                <td className="col-habit-actions">
                  <button
                    type="button"
                    className="btn-row-action btn-edit"
                    title="Edit Habit"
                    onClick={() => onEditHabit(habit)}
                  >
                    ✏️
                  </button>
                  <button
                    type="button"
                    className="btn-row-action btn-del"
                    title="Delete Habit"
                    onClick={() => onDeleteHabit(habit.id)}
                  >
                    🗑️
                  </button>
                </td>
                <td className="habit-goal-cell">{habit.goal}</td>

                {daysArray.map((d) => {
                  const weekNum = d <= 7 ? 1 : d <= 14 ? 2 : d <= 21 ? 3 : d <= 28 ? 4 : 5;
                  const isChecked = !!habitChecks[d];
                  const isSel = (d === selectedDay);
                  const isTod = isTodayDate(d);
                  const highlightClass = isSel ? 'today-col selected-col' : isTod ? 'today-col' : '';

                  return (
                    <td
                      key={d}
                      className={`check-cell ${highlightClass}`}
                      data-week={weekNum}
                      onClick={() => onToggleHabit(habit.id, d)}
                    >
                      <input
                        type="checkbox"
                        className="habit-checkbox"
                        checked={isChecked}
                        onChange={() => {}} // parent td onClick handles toggle
                      />
                    </td>
                  );
                })}

                <td className="stat-pct-cell">
                  <div className="pct-bar-wrap" title={`${pct}%`}>
                    <div className="pct-bar-fill" style={{ width: `${Math.min(100, pct)}%` }}></div>
                  </div>
                </td>
                <td className="stat-progress-cell">{checkedCount}/{habit.goal}</td>
                <td className="stat-count-cell">{checkedCount}</td>
                <td className="stat-streak-cell">{maxStreak > 0 ? `🔥 ${maxStreak}` : `0`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
