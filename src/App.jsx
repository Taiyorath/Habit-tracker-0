import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { auth, db, firebaseInitialized } from './firebase';
import { DEFAULT_DAILY_HABITS, MONTH_NAMES } from './constants';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import TodayView from './components/TodayView';
import MatrixView from './components/MatrixView';
import WeeklyHabitsView from './components/WeeklyHabitsView';
import AnalyticsView from './components/AnalyticsView';
import MobileBottomNav from './components/MobileBottomNav';
import MobileOptionsDrawer from './components/MobileOptionsDrawer';
import AuthModal from './components/AuthModal';
import AddEditHabitModal from './components/AddEditHabitModal';
import ResetModal from './components/ResetModal';
import InstallPromptBanner from './components/InstallPromptBanner';
import Toast from './components/Toast';

export default function App() {
  const today = new Date();

  // Date and Time State
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  // Habits and Checks State
  const [dailyHabits, setDailyHabits] = useState(DEFAULT_DAILY_HABITS);
  const [dailyChecks, setDailyChecks] = useState({});
  const [weeklyChecks, setWeeklyChecks] = useState({});

  // Navigation & UI State
  const [activePage, setActivePage] = useState('today'); // 'today' | 'matrix' | 'weekly' | 'insights'
  const [isMobileOptionsOpen, setIsMobileOptionsOpen] = useState(false);

  // Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [habitToEdit, setHabitToEdit] = useState(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);

  // PWA Add-to-Home-Screen State
  const [canNativeInstall, setCanNativeInstall] = useState(
    () => typeof window !== 'undefined' && !!window.__deferredInstallPrompt
  );
  const [isInstallBannerOpen, setIsInstallBannerOpen] = useState(false);

  const isStandalone = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  }, []);

  const isIOS = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    return /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  }, []);

  useEffect(() => {
    const onInstallAvailable = () => setCanNativeInstall(true);
    const onAppInstalled = () => {
      window.__deferredInstallPrompt = null;
      setCanNativeInstall(false);
      setIsInstallBannerOpen(false);
      localStorage.setItem('habitos_a2hs_seen', '1');
      showToast('HabitOS added to your Home Screen!');
    };
    window.addEventListener('habitos:install-available', onInstallAvailable);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('habitos:install-available', onInstallAvailable);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  // Suggest Add-to-Home-Screen on first visit once AuthModal is dismissed
  useEffect(() => {
    if (isStandalone || isAuthModalOpen) return;
    const alreadySeen = localStorage.getItem('habitos_a2hs_seen');
    if (alreadySeen) return;

    const timer = setTimeout(() => {
      setIsInstallBannerOpen(true);
    }, 900);
    return () => clearTimeout(timer);
  }, [isStandalone, isAuthModalOpen]);

  const handleDismissInstallBanner = () => {
    setIsInstallBannerOpen(false);
    localStorage.setItem('habitos_a2hs_seen', '1');
  };

  const handleTriggerNativeInstall = async () => {
    const promptEvent = window.__deferredInstallPrompt;
    if (!promptEvent) return;
    promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    window.__deferredInstallPrompt = null;
    setCanNativeInstall(false);
    setIsInstallBannerOpen(false);
    localStorage.setItem('habitos_a2hs_seen', '1');
    if (outcome === 'accepted') {
      showToast('Installing HabitOS to your Home Screen...');
    }
  };

  // Toast
  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimeoutRef = useRef(null);

  // Auth & Cloud Sync State
  const [currentUser, setCurrentUser] = useState(null);
  const [isGuestMode, setIsGuestMode] = useState(false);
  const [syncStatus, setSyncStatus] = useState('synced');
  const [syncStatusText, setSyncStatusText] = useState('Local Mode');

  const monthKey = `${currentYear}-${currentMonth}`;
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Clamp selectedDay if month changes to a shorter month
  useEffect(() => {
    if (selectedDay > daysInMonth) {
      setSelectedDay(daysInMonth);
    }
  }, [daysInMonth, selectedDay]);

  const showToast = useCallback((msg) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    setIsToastVisible(true);
    toastTimeoutRef.current = setTimeout(() => {
      setIsToastVisible(false);
    }, 3000);
  }, []);

  // 1. Load Initial State from LocalStorage
  useEffect(() => {
    const storageKey = currentUser ? `habit_tracker_${currentUser.uid}` : 'habit_tracker_guest';
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.dailyHabits) && parsed.dailyHabits.length > 0) {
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
          setSyncStatusText('Connecting...');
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

  // 3. Firestore Real-Time Listener
  useEffect(() => {
    if (!firebaseInitialized || !db || !currentUser) {
      if (isGuestMode) {
        setSyncStatus('synced');
        setSyncStatusText('Guest Mode');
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
          setSyncStatusText('Cloud Synced');
        } else {
          setSyncStatus('synced');
          setSyncStatusText('Cloud Ready');
        }
      },
      (err) => {
        console.error('Firestore listener error:', err);
        setSyncStatus('error');
        setSyncStatusText('Offline Saved');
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
        setSyncStatusText('Syncing...');
        db.doc(`habit_tracker_users/${currentUser.uid}`)
          .set(stateToSave, { merge: true })
          .then(() => {
            setSyncStatus('synced');
            setSyncStatusText('Cloud Synced');
          })
          .catch((err) => {
            console.error('Save to Firestore error:', err);
            setSyncStatus('error');
            setSyncStatusText('Offline Saved');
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

  // 6. Celebration Helper
  const checkCelebration = useCallback(
    (updatedChecks, dayChecked) => {
      const monthData = updatedChecks[monthKey] || {};
      let done = 0;
      dailyHabits.forEach((habit) => {
        if (monthData[habit.id] && monthData[habit.id][dayChecked]) {
          done++;
        }
      });

      if (done === dailyHabits.length && done > 0) {
        confetti({
          particleCount: 110,
          spread: 75,
          origin: { y: 0.65 }
        });
        showToast('All habits completed for the day! Outstanding!');
      }
    },
    [dailyHabits, monthKey, showToast]
  );

  // 7. Toggle Daily Habit (pure state update + explicit persist)
  const handleToggleHabit = useCallback(
    (habitId, day) => {
      const monthData = dailyChecks[monthKey] || {};
      const habitData = monthData[habitId] || {};
      const nextChecked = !habitData[day];
      const newChecks = {
        ...dailyChecks,
        [monthKey]: {
          ...monthData,
          [habitId]: { ...habitData, [day]: nextChecked }
        }
      };

      setDailyChecks(newChecks);
      persistState(dailyHabits, newChecks, weeklyChecks);
      if (nextChecked) {
        checkCelebration(newChecks, day);
      }
    },
    [dailyChecks, dailyHabits, weeklyChecks, monthKey, persistState, checkCelebration]
  );

  // 8. Toggle Weekly Habit
  const handleToggleWeeklyHabit = useCallback(
    (week, habitIdx) => {
      const monthWeeks = weeklyChecks[monthKey] || { 1: [], 2: [], 3: [], 4: [], 5: [] };
      const weekArr = [...(monthWeeks[week] || [])];
      weekArr[habitIdx] = !weekArr[habitIdx];
      const newWeeklyChecks = {
        ...weeklyChecks,
        [monthKey]: { ...monthWeeks, [week]: weekArr }
      };

      setWeeklyChecks(newWeeklyChecks);
      persistState(dailyHabits, dailyChecks, newWeeklyChecks);
    },
    [weeklyChecks, monthKey, dailyHabits, dailyChecks, persistState]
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
    showToast('Jumped to Today');
  };

  // 10. Save / Add / Edit / Delete / Reset Handlers
  const handleSaveHabit = (savedHabit) => {
    const exists = dailyHabits.some((h) => h.id === savedHabit.id);
    const updated = exists
      ? dailyHabits.map((h) => (h.id === savedHabit.id ? savedHabit : h))
      : [...dailyHabits, savedHabit];

    setDailyHabits(updated);
    persistState(updated, dailyChecks, weeklyChecks);
    showToast(exists ? 'Habit updated' : 'New habit added');
  };

  const handleDeleteHabit = (habitId) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      const updated = dailyHabits.filter((h) => h.id !== habitId);
      setDailyHabits(updated);
      persistState(updated, dailyChecks, weeklyChecks);
      showToast('Habit deleted');
    }
  };

  const handlePresetHabits = () => {
    const presets = [...DEFAULT_DAILY_HABITS];
    setDailyHabits(presets);
    persistState(presets, dailyChecks, weeklyChecks);
    showToast('Loaded 20 default habit presets');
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
    showToast('Month check-ins cleared');
  };

  const handleSignOut = () => {
    if (auth && currentUser) {
      auth.signOut();
    }
    setCurrentUser(null);
    setIsGuestMode(false);
    setIsAuthModalOpen(true);
    showToast('Signed out');
  };

  // 11. Memoized Analytics Calculations
  const {
    todayStats,
    overviewStats,
    dailyCompletionCounts,
    topHabits,
    bestOverallStreak
  } = useMemo(() => {
    const now = new Date();
    const effectiveDay =
      now.getFullYear() === currentYear && now.getMonth() === currentMonth
        ? now.getDate()
        : selectedDay;

    let todayDone = 0;
    const todayGoal = dailyHabits.length;
    let totalDoneInMonth = 0;
    let totalGoalInMonth = 0;
    let bestStreak = 0;
    const counts = new Array(daysInMonth + 1).fill(0);
    const stats = [];

    const monthData = dailyChecks[monthKey] || {};

    dailyHabits.forEach((habit) => {
      const habitGoal = daysInMonth;
      totalGoalInMonth += habitGoal;
      let habitDoneCount = 0;
      let tempStreak = 0;
      let maxHabitStreak = 0;
      const hChecks = monthData[habit.id] || {};

      for (let d = 1; d <= daysInMonth; d++) {
        if (hChecks[d]) {
          totalDoneInMonth++;
          habitDoneCount++;
          counts[d]++;
          tempStreak++;
          if (tempStreak > maxHabitStreak) maxHabitStreak = tempStreak;
          if (d === effectiveDay) todayDone++;
        } else {
          tempStreak = 0;
        }
      }

      if (maxHabitStreak > bestStreak) bestStreak = maxHabitStreak;

      const pct = habitGoal > 0 ? Math.round((habitDoneCount / habitGoal) * 100) : 0;
      stats.push({ name: habit.name, pct, done: habitDoneCount });
    });

    stats.sort((a, b) => b.pct - a.pct);

    const monthPct =
      totalGoalInMonth > 0 ? Math.round((totalDoneInMonth / totalGoalInMonth) * 100) : 0;
    const todayPct = todayGoal > 0 ? Math.round((todayDone / todayGoal) * 100) : 0;

    return {
      todayStats: { done: todayDone, goal: todayGoal, pct: todayPct },
      overviewStats: {
        done: totalDoneInMonth,
        pending: Math.max(0, totalGoalInMonth - totalDoneInMonth),
        goal: totalGoalInMonth,
        pct: monthPct
      },
      dailyCompletionCounts: counts,
      topHabits: stats.slice(0, 5),
      bestOverallStreak: bestStreak
    };
  }, [dailyHabits, dailyChecks, monthKey, daysInMonth, currentYear, currentMonth, selectedDay]);

  const pageHeadingMap = {
    today: 'TODAY FOCUS',
    matrix: 'MONTH MATRIX',
    weekly: 'WEEKLY GOALS',
    insights: 'INSIGHTS'
  };

  const formattedMonth = String(currentMonth + 1).padStart(2, '0');
  const formattedDay = String(selectedDay).padStart(2, '0');
  const datePickerValue = `${currentYear}-${formattedMonth}-${formattedDay}`;

  return (
    <div className="app-shell">
      {/* Desktop Left Icon Rail */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenAddHabit={() => {
          setHabitToEdit(null);
          setIsAddEditModalOpen(true);
        }}
        onSave={() => {
          persistState(dailyHabits, dailyChecks, weeklyChecks);
          showToast('Saved successfully');
        }}
        onOpenReset={() => setIsResetModalOpen(true)}
        onOpenOptions={() => setIsMobileOptionsOpen(true)}
      />

      {/* Main Content Stage */}
      <div className="app-main">
        <TopBar
          activePage={activePage}
          setActivePage={setActivePage}
          currentYear={currentYear}
          currentMonth={currentMonth}
          todayStats={todayStats}
          currentUser={currentUser}
          syncStatus={syncStatus}
          syncStatusText={syncStatusText}
          onOpenAddHabit={() => {
            setHabitToEdit(null);
            setIsAddEditModalOpen(true);
          }}
          onOpenMobileOptions={() => setIsMobileOptionsOpen(true)}
        />

        <main className="page-container">
          {/* Editorial Condensed Page Header + Capsule Selectors */}
          <div className="page-title-bar">
            <h1 className="page-display-title">{pageHeadingMap[activePage] || 'HABITOS'}</h1>

            <div className="page-filter-pills">
              <label className="pill-select-wrap">
                <span>Month:</span>
                <select
                  aria-label="Select Month"
                  value={currentMonth}
                  onChange={(e) => setCurrentMonth(parseInt(e.target.value, 10))}
                >
                  {MONTH_NAMES.map((name, idx) => (
                    <option key={idx} value={idx}>
                      {name.charAt(0) + name.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>
              </label>

              <label className="pill-select-wrap">
                <span>Year:</span>
                <select
                  aria-label="Select Year"
                  value={currentYear}
                  onChange={(e) => setCurrentYear(parseInt(e.target.value, 10))}
                >
                  {[2024, 2025, 2026, 2027, 2028].map((yr) => (
                    <option key={yr} value={yr}>{yr}</option>
                  ))}
                </select>
              </label>

              <label className="pill-select-wrap">
                <span>Date:</span>
                <input
                  type="date"
                  aria-label="Jump to Date"
                  value={datePickerValue}
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const [y, m, d] = e.target.value.split('-').map((n) => parseInt(n, 10));
                    setCurrentYear(y);
                    setCurrentMonth(m - 1);
                    setSelectedDay(d);
                  }}
                />
              </label>
            </div>
          </div>
          {activePage === 'today' && (
            <TodayView
              habits={dailyHabits}
              dailyChecks={dailyChecks}
              monthKey={monthKey}
              currentYear={currentYear}
              currentMonth={currentMonth}
              selectedDay={selectedDay}
              daysInMonth={daysInMonth}
              onSelectDay={setSelectedDay}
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
            />
          )}

          {activePage === 'matrix' && (
            <MatrixView
              habits={dailyHabits}
              dailyChecks={dailyChecks}
              monthKey={monthKey}
              currentYear={currentYear}
              currentMonth={currentMonth}
              selectedDay={selectedDay}
              daysInMonth={daysInMonth}
              onSelectDay={setSelectedDay}
              onToday={handleToday}
              onToggleHabit={handleToggleHabit}
              onEditHabit={(habit) => {
                setHabitToEdit(habit);
                setIsAddEditModalOpen(true);
              }}
              onDeleteHabit={handleDeleteHabit}
              onPresetHabits={handlePresetHabits}
            />
          )}

          {activePage === 'weekly' && (
            <WeeklyHabitsView
              weeklyChecks={weeklyChecks}
              monthKey={monthKey}
              onToggleWeeklyHabit={handleToggleWeeklyHabit}
            />
          )}

          {activePage === 'insights' && (
            <AnalyticsView
              todayStats={todayStats}
              overviewStats={overviewStats}
              dailyCompletionCounts={dailyCompletionCounts}
              daysInMonth={daysInMonth}
              totalHabitsCount={dailyHabits.length}
              topHabits={topHabits}
              bestOverallStreak={bestOverallStreak}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Tab Dock */}
      <MobileBottomNav
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenOptions={() => setIsMobileOptionsOpen(true)}
      />

      {/* Mobile Options Drawer */}
      <MobileOptionsDrawer
        isOpen={isMobileOptionsOpen}
        onClose={() => setIsMobileOptionsOpen(false)}
        currentYear={currentYear}
        setCurrentYear={setCurrentYear}
        currentMonth={currentMonth}
        setCurrentMonth={setCurrentMonth}
        selectedDay={selectedDay}
        setSelectedDay={setSelectedDay}
        currentUser={currentUser}
        syncStatus={syncStatus}
        syncStatusText={syncStatusText}
        onSave={() => {
          persistState(dailyHabits, dailyChecks, weeklyChecks);
          showToast('Saved successfully');
        }}
        onPresetHabits={handlePresetHabits}
        onOpenReset={() => setIsResetModalOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onSignOut={handleSignOut}
        isStandalone={isStandalone}
        onOpenInstallPrompt={() => setIsInstallBannerOpen(true)}
      />

      {/* Modals */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        canClose={isGuestMode || !!currentUser}
        onGuestLogin={() => {
          setIsGuestMode(true);
          setIsAuthModalOpen(false);
          setSyncStatus('synced');
          setSyncStatusText('Guest Mode');
          showToast('Entered Guest Mode');
        }}
        onSuccessLogin={(user) => {
          setCurrentUser(user);
          setIsGuestMode(false);
          setIsAuthModalOpen(false);
          showToast(`Welcome, ${user.displayName || user.email || 'Friend'}!`);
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

      <InstallPromptBanner
        isOpen={isInstallBannerOpen}
        onClose={handleDismissInstallBanner}
        canNativeInstall={canNativeInstall}
        isIOS={isIOS}
        onTriggerNativeInstall={handleTriggerNativeInstall}
      />

      <Toast message={toastMessage} isVisible={isToastVisible} />
    </div>
  );
}
