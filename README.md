# 🌟 Daily & Weekly Habit Tracker

> **A modern, aesthetic, spreadsheet-inspired productivity engine designed to build positive habits, maintain discipline, and unlock your best self — both on desktop and on mobile devices.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565?style=for-the-badge&logo=feather&logoColor=white)](https://lucide.dev/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://habit-main.vercel.app)
[![Mobile Responsive](https://img.shields.io/badge/Mobile-Responsive%20100%25-00b4d8?style=for-the-badge&logo=apple&logoColor=white)](#-mobile-first-experience)

---

## 💬 The Story Behind This Project: A Personal Transformation Journey

> *"I didn't build this habit tracker just to write another piece of code. I built it for myself — to save my own health, conquer discipline, and transform my big fatty body into my strongest, fittest, and healthiest self. If you are fighting your own battle, whatever it may be, I built this for you too."*

### Why I Created This
For a long time, I struggled with consistency, weight, lethargy, and the mental trap of starting over every single week. I realized that you cannot fix your body without first fixing your daily habits. No amount of short-term motivation lasts unless you actively track what you do every day:
- **Drinking enough clean water** 💧
- **Moving your body, cardio, and lifting** 🏃‍♂️
- **Eating balanced, nutritious meals** 🥗
- **Practicing deep focus, reading, and mindfulness** 🧠
- **Going to bed on time and waking up without snooze** ⏰

I needed a personal tracker that wasn't bloated with advertisements or locked behind expensive monthly subscriptions. A tracker that felt like an ultra-fast spreadsheet, but worked like a native mobile app on my phone so I could check off habits in seconds right after a workout or before going to sleep.

### A Message to You: Use This for Your Greater Cause!
If you are reading this:
- **Use this tool for your greater cause.** Whether you want to lose weight, shed stubborn fat, build muscle, master a new skill, launch a company, or simply reclaim control over your time and health — **please use it, fork it, and make it your own**.
- **I wholeheartedly recommend this journey.** Consistency beats talent and willpower every single day. When you watch your streak hit 7 days, 14 days, 30 days, your self-image permanently changes. You stop hoping for results and start expecting them.
- **You are not alone.** Every day you check off these boxes, remember that someone else built this while fighting the exact same fight against laziness, excess fat, and self-doubt. Stay disciplined and win the day! 🔥

---

## 📸 Real Application Screenshots & Visual Showcase

> **100% Real Live Screenshots captured directly from the production application running on Desktop & Mobile.**

### 🖥️ Desktop Master Dashboard
![Daily Habits Master Dashboard](pics/real_desktop_dashboard.png)
*Full 31-day spreadsheet matrix with sticky headers, live Chart.js daily area curve, today's completion donut, weekly comparison bar chart, and top 5 habits leaderboard.*

---

### 📅 Weekly Macro Habits & Goals Dashboard
![Desktop Weekly Habits View](pics/real_desktop_weekly.png)
*Dedicated 5-week tracking grid with overall monthly completion donut, week-by-week progress bars, and top weekly habits.*

---

### ⚙️ Modals & Authentication Overlay
| ➕ Add / Edit Habit Modal | 🔐 Authentication & Cloud Sync |
| :---: | :---: |
| ![Add Habit Modal](pics/real_desktop_modal.png) | ![Auth Screen](pics/real_desktop_auth.png) |

---

![Daily & Weekly Habit Tracker Cover](pics/The_daily_weekly_habit_tracker_by_smart_kit_designs.webp)

The **Daily & Weekly Habit Tracker** blends the precision of modern spreadsheets with the elegance, reactivity, and mobile responsiveness of a cutting-edge **React + Vite** web application. Track habits daily, zoom out for weekly goals, analyze monthly completion trends with Chart.js, and store your data seamlessly using local persistence or real-time Firebase cloud synchronization.

---

## 📑 Table of Contents

- [The Story Behind This Project](#-the-story-behind-this-project-a-personal-transformation-journey)
- [Real Application Screenshots & Visual Showcase](#-real-application-screenshots--visual-showcase)
- [Key Features](#-key-features)
- [Visual Feature Walkthrough (All Pics)](#-visual-feature-walkthrough)
  - [1. Unlock Your Best Self](#1-unlock-your-best-self)
  - [2. The Ultimate Daily & Weekly Planner](#2-the-ultimate-daily--weekly-planner)
  - [3. Simplify Your Daily Routine](#3-simplify-your-daily-routine)
  - [4. Visual Insights & Analytics](#4-visual-insights--analytics)
  - [5. Zoom Out with Weekly Habits](#5-zoom-out-with-weekly-habits)
  - [6. Month-After-Month Reusability (Reset Engine)](#6-month-after-month-reusability-reset-engine)
  - [7. Pressure-Free Consistency](#7-pressure-free-consistency)
  - [8. Quick Start & Setup Guide](#8-quick-start--setup-guide)
- [📱 Mobile-First Experience](#-mobile-first-experience)
- [🛠️ Tech Stack](#️-tech-stack)
- [📂 Project Directory Structure](#-project-directory-structure)
- [🚀 Quickstart & Local Setup](#-quickstart--local-setup)
- [☁️ Firebase Cloud Sync Configuration](#️-firebase-cloud-sync-configuration)
- [🌐 Vercel Deployment](#-vercel-deployment)
- [📜 MIT License](#-mit-license)

---

## ✨ Key Features

- **Dual Daily Modes for Mobile & Desktop**:
  - 📱 **Mobile Day Checklist View**: Single-tap habit checkoffs, streak counters, day navigation, and progress ratio.
  - 📊 **Spreadsheet Matrix View**: 31-day master spreadsheet grid with sticky headers, sticky habit names, and week-by-week color coding.
- **Weekly Macro Habit Tracking**:
  - Dedicated weekly cards for Weeks 1 to 5 with separate mini-donuts and habit checklist items.
  - Filter by individual weeks on mobile via interactive chips.
- **Interactive Analytics Dashboard**:
  - **Today's Progress Donut**: Real-time completion percentage for the current day.
  - **Daily Area Trendline**: 31-day trajectory curve powered by Chart.js.
  - **Monthly Overview Donut**: Month-to-date completion vs. pending targets.
  - **Weekly Comparison Bar Chart**: Color-coded progress across each week of the month.
  - **Top 5 Habits Ranking**: Automatic leaderboard of your most consistent habits.
- **Reusability & Reset Feature**:
  - Month-after-month reusability with a dedicated confirmation modal that clears checkmarks while preserving your habit templates.
- **Dual Authentication Modes**:
  - **Instant Guest Mode (Demo)**: Works offline immediately via `localStorage` with zero setup.
  - **Firebase Cloud Sync**: Authenticate with Email/Password or Google Sign-In for multi-device real-time sync via Cloud Firestore.
- **Confetti Celebration**:
  - Visual particle celebration upon completing 100% of your habits for the day.

---

## 🖼️ Visual Feature Walkthrough

### 1. Unlock Your Best Self
![Unlock Your Best Self](pics/The_only_habit_tracker_you_ll_ever_need_to_unlock_your_best_self.webp)
> Build daily discipline without overwhelming complexity. Clear checkoffs and immediate feedback turn small steps into permanent lifestyle improvements.

---

### 2. The Ultimate Daily & Weekly Planner
![The Ultimate Planner](pics/The_Ultimate_Daily_and_Weekly_Planner_by_Smart_Kit_Designs.webp)
> An all-in-one spreadsheet dashboard engineered with a sleek dark neon theme (`#0c0f1a`), glassmorphic overlays, and carefully chosen accent colors for Weeks 1–5.

---

### 3. Simplify Your Daily Routine
![Simplify Your Routine](pics/All_you_need_to_simplify_your_routine.webp)
> Easily customize, edit, and reorganize habits. Comes pre-packaged with 20 science-backed default habits for hydration, fitness, focus, reading, gratitude, and sleep hygiene.

---

### 4. Visual Insights & Analytics
![Visual Insights and Analytics](pics/Reach_your_monthly_goals_with_clear_tracking_and_visual_insights.webp)
> Real-time charts dynamically update with every checkbox click. Monitor your consistency trends, identify drop-off days, and keep streaks alive.

---

### 5. Zoom Out with Weekly Habits
![Weekly Habits Features](pics/Weekly_habits_features_to_zoom_out_and_track_habits_that_don_t_need_daily_check-ins.webp)
> Not every habit needs a daily check-in. Weekly habits let you track laundry, budget reviews, family check-ins, deep cleaning, and weekly workouts across 5 interactive weekly cards.

---

### 6. Month-After-Month Reusability (Reset Engine)
![Month After Month Reset Feature](pics/Reuse_the_habit_tracker_month_after_month_with_the_reset_feature.webp)
> Transition smoothly into each new month. Use the **RESET 🔄** button to clear checkmarks for the active month while keeping your established habits and previous month records intact.

---

### 7. Pressure-Free Consistency
![Build Habits Without Pressure](pics/Build_habits_without_pressure_see_progress_instantly_and_stay_consistent.webp)
> Low friction, instant saving, and rewarding celebrations. Watch your daily completion bar climb toward 100% and trigger the confetti celebration.

---

### 8. Quick Start & Setup Guide
![How to purchase and download](pics/How_to_purchase_and_download_your_habit_tracker.webp)
> Built with React and Vite for blazing fast development, instant HMR, and effortless one-click deployment to Vercel.

---

## 📱 Mobile-First Experience

This web application has been meticulously engineered for smartphone and tablet screens (tested across iPhone, iPad, Pixel, and Galaxy viewports):

### 📲 Real Mobile Interface Screenshots

| 1. Mobile Day Checklist View | 2. Mobile Weekly Habits View |
| :---: | :---: |
| ![Mobile Day View](pics/real_mobile_dashboard.png) | ![Mobile Weekly Habits](pics/real_mobile_weekly.png) |
| *Touch checklist with day navigator & live completion track* | *Week filter chips, mini donuts & weekly checklists* |

| 3. Mobile Analytics Dashboard | 4. Mobile Controls Drawer |
| :---: | :---: |
| ![Mobile Analytics](pics/real_mobile_charts.png) | ![Mobile Options Drawer](pics/real_mobile_options.png) |
| *Collapsible charts with donut & area trendlines* | *Quick date/month picker & Save/Reset buttons* |

---

### 🌟 Responsive Mobile Highlights

| Mobile Feature | Description |
| :--- | :--- |
| **Day Checklist View** | Touch-friendly cards with large 24px tap-target checkboxes, streak indicators (`🔥 5d`), multi-line wrapped habit titles, and direct edit/delete controls. |
| **Day Navigator** | Fast `< Prev Day` and `Next Day >` buttons with a **Today** quick button and real-time completion bar. |
| **View Switcher** | 1-tap toggle between **Day View** and the full 31-day **Sheet View**. |
| **Sticky Spreadsheet Matrix** | Habit Name and Edit Action columns remain locked in place while swiping horizontally through days 1–31. |
| **Collapsible Controls Drawer** | Keeps the mobile header clean by neatly collapsing Date, Year, Month, Save, and Reset selectors behind an **Options** button. |
| **Bottom Navigation Bar** | Sleek glassmorphic bottom bar providing instant switching between **Daily**, **Weekly**, **Charts**, and **Options**. |
| **Weekly Filter Chips** | Horizontal scrollable filter chips (`All Weeks`, `Week 1`, `Week 2`...) to focus on a single week without endless scrolling. |
| **iOS Safari Optimized** | Form inputs scaled to `16px` to prevent unwanted auto-zooming on iPhone devices. Safe-area bottom padding prevents overlap with home indicator bars. |

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts & Data Visualization**: [Chart.js 4](https://www.chartjs.org/)
- **Micro-Interactions**: [Canvas Confetti](https://www.kirilv.com/canvas-confetti/)
- **Database & Auth**: [Firebase v10 Compat SDK](https://firebase.google.com/docs/web/setup) (Authentication & Cloud Firestore)
- **Styling**: Vanilla CSS3 with Custom Properties, CSS Grid, Flexbox, and mobile-first media queries
- **Typography**: Google Fonts ([Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [Inter](https://fonts.google.com/specimen/Inter))
- **Deployment**: [Vercel](https://vercel.com/) via `vercel.json`

---

## 📂 Project Directory Structure

```text
habit-main/
├── LICENSE          # Official MIT License
├── README.md        # Comprehensive documentation & personal story
├── index.html       # Vite root HTML entry
├── vite.config.js   # Vite configuration with code splitting
├── package.json     # Project dependencies & scripts
├── vercel.json      # Production deployment configuration
├── public/          # Static assets & webp walkthrough images
│   └── pics/
├── pics/            # Official visual walkthrough assets
└── src/
    ├── main.jsx     # React DOM entry point
    ├── App.jsx      # Core application logic & state machine
    ├── firebase.js  # Firebase authentication & Firestore sync
    ├── constants.js # Default habits, week colors, and month names
    ├── styles.css   # Full stylesheet & responsive design system
    └── components/
        ├── Header.jsx               # Header bar & desktop/mobile controls
        ├── AnalyticsRow.jsx         # Chart.js metrics & top habits
        ├── DailyHabitsView.jsx      # Daily view controller & switcher
        ├── DayChecklistView.jsx     # Mobile touch-friendly checklist
        ├── SpreadsheetTableView.jsx # 31-day master spreadsheet grid
        ├── WeeklyHabitsView.jsx     # 5-week cards & weekly metrics
        ├── AuthModal.jsx            # Sign in / Sign up / Google / Guest
        ├── AddEditHabitModal.jsx    # Habit creation & editing dialog
        ├── ResetModal.jsx           # Month reset confirmation dialog
        ├── MobileBottomNav.jsx      # Fixed mobile bottom navigation
        └── Toast.jsx                # Toast alerts
```

---

## 🚀 Quickstart & Local Setup

### 1. Clone or Download
```bash
git clone https://github.com/your-username/habit-tracker.git
cd habit-tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
```
The optimized bundle will be created in `dist/`.

---

## ☁️ Firebase Cloud Sync Configuration

The project is pre-configured with a Firebase project (`habit-c3394`). If you wish to connect your own Firebase project:

1. Create a project at the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Email/Password** and **Google** under **Authentication -> Sign-in method**.
3. Create a **Cloud Firestore** database.
4. Replace the credentials in `src/firebase.js`:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```
5. Set Firestore security rules to allow authenticated users to read and write their own data:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /habit_tracker_users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## 🌐 Vercel Deployment

Deploy in seconds with the [Vercel CLI](https://vercel.com/cli):

```bash
# Deploy to Vercel
vercel --prod
```

The included `vercel.json` configures the Vite build and SPA routing:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 📜 MIT License

```text
MIT License

Copyright (c) 2026 Taiyorath (likhithvijaya@gmail.com)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
