import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { auth, db, firebaseInitialized } from './firebase';
import { DEFAULT_DAILY_HABITS, DEFAULT_WEEKLY_HABITS } from './constants';
import Header from './components/Header';
import AnalyticsRow from './components/AnalyticsRow';
import DailyHabitsView from './components/DailyHabitsView';
import WeeklyHabitsView from './components/WeeklyHabitsView';
import AuthModal from './components/AuthModal';
import AddEditHabitModal from './components/AddEditHabitModal';
import ResetModal from './components/ResetModal';
import MobileBottomNav from './components/MobileBottomNav';
import Toast from './components/Toast';

export default function App() {
  const today = new Date();

  // Date and Time State
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth()); // 0-11
  const [selectedDay, setSelectedDay] = useState(today.getDate()); // 1-31

  // Habits and Checks State
  const [dailyHabits, setDailyHabits] = useState(DEFAULT_DAILY_HABITS);
  const [dailyChecks, setDailyChecks] = useState({});
  const [weeklyChecks, setWeeklyChecks] = useState({});

  // UI State
  const [activeTab, setActiveTab] = useState('daily'); // 'daily' or 'weekly'
  const [dailyViewMode, setDailyViewMode] = useState(() => (window.innerWidth <= 768 ? 'day' : 'sheet'));
  const [isMobileControlsOpen, setIsMobileControlsOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);

  // Modals & Popups
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [habitToEdit, setHabitToEdit] = useState(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimeoutRef = useRef(null);

  // Auth & Cloud Sync State
  const [currentUser, setCurrentUser] = useState(null);
  const [isGuestMode, setIsGuestMode] = useState(false);
  const [syncStatus, setSyncStatus] = useState('syncing');
  const [syncStatusText, setSyncStatusText] = useState('Local Mode');

  const tableContainerRef = useRef(null);

  const monthKey = `${currentYear}-${currentMonth}`;
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const showToast = useCallback((msg) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    setIsToastVisible(true);
    toastTimeoutRef.current = setTimeout(() => {
      setIsToastVisible(false);
    }, 3200);
  }, []);

  // 1. Initial State Loading from LocalStorage
  useEffect(() => {
    const storageKey = currentUser ? `habit_tracker_${currentUser.uid}` : 'habit_tracker_guest';
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.dailyHabits && parsed.dailyHabits.length > 0) {
          setDailyHabits(parsed.dailyHabits);
        }
        if (parsed.dailyChecks) setDailyChecks(parsed.dailyChecks);
        if (parsed.weeklyChecks) setWeeklyChecks(parsed.weeklyChecks);
        if (parsed.currentYear) setCurrentYear(parsed.currentYear);
        if (parsed.currentMonth !== undefined) setCurrentMonth(parsed.currentMonth);
        if (parsed.selectedDay) setSelectedDay(parsed.selectedDay);
      } catch (e) {
        console.error('Error parsing local storage:', e);
      }
    }
  }, [currentUser]);

  // 2. Firebase Auth State Listener
  useEffect(() => {
    if (firebaseInitialized && auth) {
      const unsubscribe = auth.onAuthStateChanged((user) => {
        if (user) {
          setCurrentUser(user);
          setIsGuestMode(false);
          setIsAuthModalOpen(false);
          setSyncStatus('syncing');
          setSyncStatusText('Connecting Cloud...');
        } else if (!isGuestMode) {
          setCurrentUser(null);
          setIsAuthModalOpen(true);
          setSyncStatus('synced');
          setSyncStatusText('Sign In Required');
        }
      });
      return () => unsubscribe();
    } else {
      setIsAuthModalOpen(true);
    }
  }, [isGuestMode]);

  // 3. Firestore Cloud Real-Time Listener
  useEffect(() => {
    if (!firebaseInitialized || !db || !currentUser) {
      if (isGuestMode) {
        setSyncStatus('synced');
        setSyncStatusText('Guest Mode (Local)');
      }
      return;
    }

    const docRef = db.doc(`habit_tracker_users/${currentUser.uid}`);
    const unsubscribe = docRef.onSnapshot(
      (docSnap) => {
        if (docSnap.exists) {
          const data = docSnap.data();
          if (data) {
            if (data.dailyHabits) setDailyHabits(data.dailyHabits);
            if (data.dailyChecks) setDailyChecks(data.dailyChecks);
            if (data.weeklyChecks) setWeeklyChecks(data.weeklyChecks);
          }
          setSyncStatus('synced');
          setSyncStatusText('Cloud Synced ✅');
        } else {
          setSyncStatus('synced');
          setSyncStatusText('Cloud Ready');
        }
      },
      (err) => {
        console.error('Firestore listener error:', err);
        setSyncStatus('error');
        setSyncStatusText('Cloud Offline');
      }
    );

    return () => unsubscribe();
  }, [currentUser, isGuestMode]);

  // 4. Persistence Helper
  const persistState = useCallback(
    (newDailyHabits, newDailyChecks, newWeeklyChecks) => {
      const stateToSave = {
        currentYear,
        currentMonth,
        selectedDay,
        dailyHabits: newDailyHabits,
        dailyChecks: newDailyChecks,
        weeklyChecks: newWeeklyChecks
      };

      const storageKey = currentUser ? `habit_tracker_${currentUser.uid}` : 'habit_tracker_guest';
      localStorage.setItem(storageKey, JSON.stringify(stateToSave));

      if (firebaseInitialized && db && currentUser) {
        setSyncStatus('syncing');
        setSyncStatusText('Syncing to Cloud...');
        db.doc(`habit_tracker_users/${currentUser.uid}`)
          .set(stateToSave, { merge: true })
          .then(() => {
            setSyncStatus('synced');
            setSyncStatusText('Cloud Synced ✅');
          })
          .catch((err) => {
            console.error('Save to Firestore error:', err);
            setSyncStatus('error');
            setSyncStatusText('Local Saved (Offline)');
          });
      }
    },
    [currentYear, currentMonth, selectedDay, currentUser]
  );

  // 5. Ensure Month State Initialized
  useEffect(() => {
    setDailyChecks((prev) => {
      if (!prev[monthKey]) {
        const initialMonth = {};
        dailyHabits.forEach((h) => {
          initialMonth[h.id] = {};
        });
        return { ...prev, [monthKey]: initialMonth };
      }
      return prev;
    });

    setWeeklyChecks((prev) => {
      if (!prev[monthKey]) {
        return {
          ...prev,
          [monthKey]: { 1: [], 2: [], 3: [], 4: [], 5: [] }
        };
      }
      return prev;
    });
  }, [monthKey, dailyHabits]);

  // 6. Confetti Celebration Trigger
  const checkCelebration = useCallback(
    (updatedChecks) => {
      const todayNum = new Date().getDate();
      let todayDone = 0;
      dailyHabits.forEach((habit) => {
        if (
          updatedChecks[monthKey] &&
          updatedChecks[monthKey][habit.id] &&
          updatedChecks[monthKey][habit.id][todayNum]
        ) {
          todayDone++;
        }
      });

      if (todayDone === dailyHabits.length && todayDone > 0) {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
        showToast('🎉 All habits completed for today! Outstanding job!');
      }
    },
    [dailyHabits, monthKey, showToast]
  );

  // 7. Toggle Daily Habit Checkmark
  const handleToggleHabit = useCallback(
    (habitId, day) => {
      setDailyChecks((prev) => {
        const monthData = prev[monthKey] || {};
        const habitData = monthData[habitId] || {};
        const isCurrentChecked = !!habitData[day];
        const newHabitData = { ...habitData, [day]: !isCurrentChecked };
        const newMonthData = { ...monthData, [habitId]: newHabitData };
        const newChecks = { ...prev, [monthKey]: newMonthData };

        persistState(dailyHabits, newChecks, weeklyChecks);
        checkCelebration(newChecks);
        return newChecks;
      });
    },
    [monthKey, dailyHabits, weeklyChecks, persistState, checkCelebration]
  );

  // 8. Toggle Weekly Habit Checkmark
  const handleToggleWeeklyHabit = useCallback(
    (week, habitIdx) => {
      setWeeklyChecks((prev) => {
        const monthWeeks = prev[monthKey] || { 1: [], 2: [], 3: [], 4: [], 5: [] };
        const weekArr = [...(monthWeeks[week] || [])];
        weekArr[habitIdx] = !weekArr[habitIdx];
        const newMonthWeeks = { ...monthWeeks, [week]: weekArr };
        const newWeeklyChecks = { ...prev, [monthKey]: newMonthWeeks };

        persistState(dailyHabits, dailyChecks, newWeeklyChecks);
        return newWeeklyChecks;
      });
    },
    [monthKey, dailyHabits, dailyChecks, persistState]
  );

  // 9. Day Navigation Handlers
  const handlePrevDay = () => {
    if (selectedDay > 1) {
      setSelectedDay((prev) => prev - 1);
    } else {
      if (currentMonth > 0) {
        setCurrentMonth((prev) => prev - 1);
      } else {
        setCurrentYear((prev) => prev - 1);
        setCurrentMonth(11);
      }
      const prevDays = new Date(currentYear, currentMonth, 0).getDate();
      setSelectedDay(prevDays);
    }
  };

  const handleNextDay = () => {
    if (selectedDay < daysInMonth) {
      setSelectedDay((prev) => prev + 1);
    } else {
      if (currentMonth < 11) {
        setCurrentMonth((prev) => prev + 1);
      } else {
        setCurrentYear((prev) => prev + 1);
        setCurrentMonth(0);
      }
      setSelectedDay(1);
    }
  };

  const handleToday = () => {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    setCurrentMonth(now.getMonth());
    setSelectedDay(now.getDate());
    showToast('Jumped to Today 📅');
  };

  const handleJumpToToday = () => {
    setDailyViewMode('sheet');
    setTimeout(() => {
      const todayCol = document.querySelector('.day-header-cell.today-col');
      if (todayCol && tableContainerRef.current) {
        todayCol.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        showToast('Scrolled to Today 🎯');
      }
    }, 100);
  };

  // 10. Save and Add/Edit/Delete Habit Handlers
  const handleSaveHabit = (savedHabit) => {
    let updated;
    const exists = dailyHabits.find((h) => h.id === savedHabit.id);
    if (exists) {
      updated = dailyHabits.map((h) => (h.id === savedHabit.id ? savedHabit : h));
      showToast('Habit updated ✏️');
    } else {
      updated = [...dailyHabits, savedHabit];
      showToast('New habit added ➕');
    }
    setDailyHabits(updated);
    persistState(updated, dailyChecks, weeklyChecks);
  };

  const handleDeleteHabit = (habitId) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      const updated = dailyHabits.filter((h) => h.id !== habitId);
      setDailyHabits(updated);
      persistState(updated, dailyChecks, weeklyChecks);
      showToast('Habit deleted 🗑️');
    }
  };

  const handlePresetHabits = () => {
    setDailyHabits([...DEFAULT_DAILY_HABITS]);
    persistState([...DEFAULT_DAILY_HABITS], dailyChecks, weeklyChecks);
    showToast('Loaded Default Habit Preset! ✨');
  };

  const handleResetMonth = () => {
    const emptyDaily = {};
    dailyHabits.forEach((h) => {
      emptyDaily[h.id] = {};
    });

    const newDaily = { ...dailyChecks, [monthKey]: emptyDaily };
    const newWeekly = {
      ...weeklyChecks,
      [monthKey]: { 1: [], 2: [], 3: [], 4: [], 5: [] }
    };

    setDailyChecks(newDaily);
    setWeeklyChecks(newWeekly);
    persistState(dailyHabits, newDaily, newWeekly);
    showToast('Month reset completed! 🔄');
  };

  const handleSignOut = () => {
    if (auth && currentUser) {
      auth.signOut();
    }
    setCurrentUser(null);
    setIsGuestMode(false);
    setIsAuthModalOpen(true);
    showToast('Signed out successfully.');
  };

  // 11. Analytics Calculations
  const todayNum = new Date().getDate();
  let todayDone = 0;
  const todayGoal = dailyHabits.length;

  let totalDoneInMonth = 0;
  let totalGoalInMonth = 0;
  const dailyCompletionCounts = new Array(daysInMonth + 1).fill(0);
  const habitStats = [];

  dailyHabits.forEach((habit) => {
    const habitGoal = daysInMonth;
    totalGoalInMonth += habitGoal;
    let habitDoneCount = 0;

    for (let d = 1; d <= daysInMonth; d++) {
      if (
        dailyChecks[monthKey] &&
        dailyChecks[monthKey][habit.id] &&
        dailyChecks[monthKey][habit.id][d]
      ) {
        totalDoneInMonth++;
        habitDoneCount++;
        dailyCompletionCounts[d]++;

        if (
          d === todayNum &&
          currentYear === today.getFullYear() &&
          currentMonth === today.getMonth()
        ) {
          todayDone++;
        }
      }
    }

    const pct = habitGoal > 0 ? Math.round((habitDoneCount / habitGoal) * 100) : 0;
    habitStats.push({ name: habit.name, pct, done: habitDoneCount });
  });

  habitStats.sort((a, b) => b.pct - a.pct);
  const topHabits = habitStats.slice(0, 5);

  const monthPct = totalGoalInMonth > 0 ? Math.round((totalDoneInMonth / totalGoalInMonth) * 100) : 0;
  const todayPct = todayGoal > 0 ? Math.round((todayDone / todayGoal) * 100) : 0;

  const todayStats = { done: todayDone, goal: todayGoal, pct: todayPct };
  const overviewStats = {
    done: totalDoneInMonth,
    pending: Math.max(0, totalGoalInMonth - totalDoneInMonth),
    goal: totalGoalInMonth,
    pct: monthPct
  };

  return (
    <div className="sheet-container">
      {/* Header Bar */}
      <Header
        currentYear={currentYear}
        setCurrentYear={setCurrentYear}
        currentMonth={currentMonth}
        setCurrentMonth={setCurrentMonth}
        selectedDay={selectedDay}
        setSelectedDay={setSelectedDay}
        syncStatus={syncStatus}
        syncStatusText={syncStatusText}
        currentUser={currentUser}
        onSignOut={handleSignOut}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSave={() => {
          persistState(dailyHabits, dailyChecks, weeklyChecks);
          showToast('Data Saved Successfully! 💾');
        }}
        onOpenReset={() => setIsResetModalOpen(true)}
        isMobileControlsOpen={isMobileControlsOpen}
        setIsMobileControlsOpen={setIsMobileControlsOpen}
      />

      {/* Main Tab 1: Daily Habits View */}
      {activeTab === 'daily' && (
        <main className="tab-content active" id="view-daily-habits">
          {/* Analytics Widgets Dashboard */}
          <AnalyticsRow
            todayStats={todayStats}
            overviewStats={overviewStats}
            dailyCompletionCounts={dailyCompletionCounts}
            daysInMonth={daysInMonth}
            totalHabitsCount={dailyHabits.length}
            topHabits={topHabits}
            isAnalyticsOpen={isAnalyticsOpen}
            setIsAnalyticsOpen={setIsAnalyticsOpen}
          />

          {/* Daily Habits Master View (Day Checklist or Sheet Matrix) */}
          <DailyHabitsView
            habits={dailyHabits}
            dailyChecks={dailyChecks}
            monthKey={monthKey}
            currentYear={currentYear}
            currentMonth={currentMonth}
            selectedDay={selectedDay}
            daysInMonth={daysInMonth}
            dailyViewMode={dailyViewMode}
            setDailyViewMode={setDailyViewMode}
            onPrevDay={handlePrevDay}
            onNextDay={handleNextDay}
            onToday={handleToday}
            onToggleHabit={handleToggleHabit}
            onEditHabit={(habit) => {
              setHabitToEdit(habit);
              setIsAddEditModalOpen(true);
            }}
            onDeleteHabit={handleDeleteHabit}
            onOpenAddHabit={() => {
              setHabitToEdit(null);
              setIsAddEditModalOpen(true);
            }}
            onPresetHabits={handlePresetHabits}
            onJumpToToday={handleJumpToToday}
            tableContainerRef={tableContainerRef}
          />
        </main>
      )}

      {/* Main Tab 2: Weekly Habits View */}
      {activeTab === 'weekly' && (
        <main className="tab-content active" id="view-weekly-habits">
          <WeeklyHabitsView
            weeklyChecks={weeklyChecks}
            monthKey={monthKey}
            onToggleWeeklyHabit={handleToggleWeeklyHabit}
          />
        </main>
      )}

      {/* Fixed Mobile Bottom Navigation */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onToggleCharts={() => {
          setActiveTab('daily');
          setIsAnalyticsOpen((prev) => !prev);
        }}
        onToggleControls={() => {
          setIsMobileControlsOpen((prev) => !prev);
        }}
      />

      {/* Modals & Dialogs */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onGuestLogin={() => {
          setIsGuestMode(true);
          setIsAuthModalOpen(false);
          setSyncStatus('synced');
          setSyncStatusText('Guest Mode (Local)');
          showToast('Logged in as Guest! ⚡');
        }}
        onSuccessLogin={(user) => {
          setCurrentUser(user);
          setIsGuestMode(false);
          setIsAuthModalOpen(false);
          showToast(`Welcome back, ${user.displayName || user.email || 'Friend'}! 👋`);
        }}
      />

      <AddEditHabitModal
        isOpen={isAddEditModalOpen}
        onClose={() => setIsAddEditModalOpen(false)}
        onSave={handleSaveHabit}
        habitToEdit={habitToEdit}
        daysInMonth={daysInMonth}
      />

      <ResetModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirmReset={handleResetMonth}
        currentYear={currentYear}
        currentMonth={currentMonth}
      />

      {/* Toast Alert */}
      <Toast message={toastMessage} isVisible={isToastVisible} />
    </div>
  );
}
