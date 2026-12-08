# HabitOS — Personal Daily & Weekly Habit Tracker

> **A personal, zero-subscription, distraction-free habit tracking workspace built for everyday discipline — designed to run seamlessly on both Desktop (Web) and Mobile.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![PWA Ready](https://img.shields.io/badge/PWA-Add%20to%20Home%20Screen-B4F469?style=for-the-badge&logo=pwa&logoColor=black)](#-install-on-your-home-screen-pwa)
[![Firebase](https://img.shields.io/badge/Firebase-Cloud%20Sync-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](LICENSE)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Likhith%20MR-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/likhithmr/)

---

## 💬 Built for Personal Use & Daily Consistency

**HabitOS** was built as a personal productivity system — no ads, no paywalls, and no bloated social feeds. Whether you are tracking hydration, workouts, deep work, reading, sleep hygiene, or weekly life admin, everything is organized around a fast daily check-in loop and clear visual feedback.

### Why Use This Personally?
- **100% Private & Yours**: Run offline in **Guest Mode** (`localStorage` on your device) or connect your own **Firebase** account for instant real-time sync across your laptop and phone.
- **Zero Friction Check-ins**: Open on your phone in the morning or before bed, tap off your habits in seconds, and watch your streaks and completion ring climb.
- **Month-After-Month Reusable**: Reset check-ins for a new month in one click while preserving your custom habit templates and past monthly history.
- **Single-Command Local Launch**: Start the app anytime on port `5999` with `./start.sh`.

---

## 📑 Table of Contents

- [Web (Desktop) Screenshots](#-web-desktop-screenshots)
- [Mobile Screenshots](#-mobile-screenshots)
- [Install on Your Home Screen (PWA)](#-install-on-your-home-screen-pwa)
- [Core Pages & Personal Workflow](#-core-pages--personal-workflow)
- [Quickstart (`./start.sh` & Manual Setup)](#-quickstart--local-setup)
- [Personal Data Storage & Firebase Sync](#-personal-data-storage--firebase-sync)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Author & Connect](#-author--connect)
- [MIT License](#-mit-license)

---

## 🖥️ Web (Desktop) Screenshots

> Matte obsidian (`#0b0c0e` / `#16171b`), volt-lime (`#b4f469`), and tangerine (`#ff9533`) bento workspace featuring a slim left icon rail, top capsule navigation pills, live progress rings, contribution matrix boards, and interactive visualizations.

### 1. Today Focus Dashboard
![Desktop Today Focus Dashboard](pics/real_desktop_dashboard.png)
*Today Progress ring, 7-Day Pulse dot equalizer, Streak Timeline capsules, and interactive daily habit cards.*

### 2. Full Month Matrix Board
![Desktop Full Month Matrix](pics/real_desktop_matrix.png)
*All 31 days per habit rendered cleanly across one horizontal strip with color-coded weeks and streak badges.*

### 3. Weekly Goals & Capsule Breakdown
![Desktop Weekly Habits View](pics/real_desktop_weekly.png)
*Weekly summary ring, Week-by-Week dual-capsule stem chart, week filter pills, and 5 weekly goal cards.*

### 4. Insights & Habits Timeline
![Desktop Insights View](pics/real_desktop_insights.png)
*Dual-line completion sparkline, monthly dot-matrix equalizer, weekly output stems, and capsule Habits Timeline.*

### 5. Habit Editor & Cloud Sign-In
| Add / Edit Habit Modal | Authentication & Guest Mode |
| :---: | :---: |
| ![Add Habit Modal](pics/real_desktop_modal.png) | ![Auth Screen](pics/real_desktop_auth.png) |

---

## 📱 Mobile Screenshots

> Mobile-first layout (`< 1024px`) with a floating 5-tab bottom pill dock, safe-area padding, bottom-sheet modals, and zero horizontal overflow.

| Today Focus (Mobile) | Month Matrix — Week View |
| :---: | :---: |
| ![Mobile Today Focus](pics/real_mobile_dashboard.png) | ![Mobile Month Matrix](pics/real_mobile_matrix.png) |
| *Today progress ring, 7-day pulse & streak capsules* | *Full habit names & 7 tappable day tiles with zero horizontal scroll* |

| Mobile Weekly Goals | Mobile Insights & Analytics |
| :---: | :---: |
| ![Mobile Weekly View](pics/real_mobile_weekly.png) | ![Mobile Insights](pics/real_mobile_charts.png) |
| *Week filter pills & interactive weekly checklists* | *Responsive sparklines, dot equalizer & stem capsules* |

| Mobile Options, Period & PWA Install Drawer |
| :---: |
| ![Mobile Options Drawer](pics/real_mobile_options.png) |
| *Account sync, date/month/year switcher, Add to Home Screen & Reset* |

---

## 📲 Install on Your Home Screen (PWA)

<img src="public/icons/icon-192.png" alt="HabitOS App Icon" width="76" align="right" />

HabitOS ships as an installable Progressive Web App (`manifest.webmanifest` + `sw.js` + custom icons in `public/icons/`):
- **First-Time Install Prompt**: On your first visit after signing in or entering Guest Mode, HabitOS automatically suggests **Add to Home Screen**.
- **Android / Desktop Chrome / Edge**: Tap **Add to Home Screen** to launch the native browser install dialog (`beforeinstallprompt`).
- **iPhone / iPad (Safari)**: Automatically guides you through **Share → Add to Home Screen** (`apple-touch-icon.png`, standalone full-screen mode).
- **Anytime Access**: Also available under **Options → Add to Home Screen** on mobile.

---

## ✨ Core Pages & Personal Workflow

HabitOS features a matte obsidian (`#0b0c0e` / `#16171b`), volt-lime (`#b4f469`), tangerine (`#ff9533`), and crisp-white bento UI across **4 focused pages**, accessible from the **Desktop Top Capsule Bar / Left Icon Rail** or the **Mobile Floating Bottom Dock**:

1. **Today Focus (`TodayView`)**
   - 3-card bento header: **Today Progress** (`▲ Completed` / `▼ Remaining` + SVG ring), **7-Day Pulse** (interactive dot-matrix equalizer), and **Streak Timeline** (horizontal capsule bars).
   - Quick date stepper (`<`, `Today`, `>`) and a **7-day interactive strip** with per-day completion bars.
   - Instant habit search, status filters (`All`, `Left`, `Done`), streak badges (`🔥 Xd`), and 7-day trend dots on every card.
   - Confetti celebration when you reach 100% for the day.

2. **Month Matrix (`MatrixView`)**
   - **Week View**: Color-coded week pills (`W1`–`W5`) displaying full habit names alongside 7 interactive day tiles (aligned columns on desktop, zero-scroll full-width cards on mobile).
   - **Full Month**: Contribution board showing every day (`1–31`) per habit — a single horizontal strip on wide desktops and a clean 7-column mini-calendar on phones.

3. **Weekly Goals (`WeeklyHabitsView`)**
   - Top bento summary + **Week-by-Week Capsules** vertical stem-and-bubble chart (`Done` vs `Remaining`).
   - Color-coded week filter pills (`All Weeks`, `Week 1`–`Week 5`) and 5 weekly goal cards with SVG progress rings.

4. **Insights & Analytics (`AnalyticsView`)**
   - **Completion**: Today & Monthly rate deltas with a Chart.js dual-line sparkline.
   - **Consistency**: Total check-ins, best streak, and a 15-column dot-matrix equalizer across the month.
   - **Weekly Output**: Vertical stem-and-capsule breakdown across Weeks 1–5.
   - **Habits Timeline**: Horizontal capsule Gantt chart against dashed day gridlines (`0` to `30`).

---

## 🚀 Quickstart & Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended) and `npm`

### 1. Clone the Repository
```bash
git clone https://github.com/Taiyorath/Habit-tracker-0.git
cd Habit-tracker-0
```

### 2. Single-Command Launch (Recommended)
Run the included launcher script to install missing dependencies, start any optional local `backend/` or `server/` directory, and launch the frontend on port **`5999`**:

```bash
./start.sh
```

Then open in your browser:
- **Desktop:** `http://localhost:5999/`
- **Mobile (same Wi-Fi):** `http://<your-local-ip>:5999/`

### 3. Manual npm Commands
```bash
# Install dependencies
npm install

# Start Vite dev server (configured on port 5999)
npm run dev

# Build optimized production bundle into dist/
npm run build

# Preview production bundle locally on port 5999
npm run preview
```

---

## ☁️ Personal Data Storage & Firebase Sync

HabitOS supports two modes out of the box:

1. **Guest Mode (Local-First / Offline)**
   - Saves your habits, daily check-ins, and weekly goals directly in your browser's `localStorage` (`habit_tracker_guest`).
   - Requires zero account setup.

2. **Cloud Sync (Firebase Auth + Firestore)**
   - Sign in with **Email/Password** or **Google** to sync your data in real time under `habit_tracker_users/{uid}` in Cloud Firestore while keeping a local cache (`habit_tracker_{uid}`).
   - To point to your own personal Firebase project, replace `firebaseConfig` in `src/firebase.js`:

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

Recommended Firestore security rules for personal use:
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

## 📂 Project Structure

```text
habit-main/
├── LICENSE          # MIT License
├── README.md        # Project documentation & visual showcase
├── start.sh         # Single-command launcher (port 5999 + optional backend)
├── index.html       # Vite HTML entry
├── vite.config.js   # Vite config (port 5999, manual chunking)
├── package.json     # Dependencies & scripts
├── vercel.json      # Vercel SPA rewrite configuration
├── pics/            # Desktop & mobile screenshots
├── public/
│   ├── manifest.webmanifest # PWA install manifest
│   ├── sw.js                # Service worker for offline/home-screen support
│   ├── icons/               # 192x192, 512x512 & 180x180 Apple touch PNG icons
│   └── pics/                # Public static assets
└── src/
    ├── main.jsx     # React DOM entry, PWA install capture & SW registration
    ├── App.jsx      # State management, persistence & page router
    ├── firebase.js  # Firebase Auth & Cloud Firestore initialization
    ├── constants.js # Default daily/weekly habits & week theme palette
    ├── styles.css   # Obsidian, volt-lime & tangerine responsive design system
    └── components/
        ├── Sidebar.jsx             # Slim left icon rail & quick '+' creator
        ├── TopBar.jsx              # Top capsule navigation pills & profile pill
        ├── TodayView.jsx           # Daily focus bento, equalizer & checklist
        ├── MatrixView.jsx          # Responsive Week & Full Month matrix board
        ├── WeeklyHabitsView.jsx    # 5-week goal cards & stem-capsule summary
        ├── AnalyticsView.jsx       # Bento insights, dot equalizer & timeline Gantt
        ├── ProgressRing.jsx        # Reusable SVG progress ring
        ├── InstallPromptBanner.jsx # First-time Add to Home Screen install banner
        ├── AuthModal.jsx           # Sign In / Sign Up / Google / Guest modal
        ├── AddEditHabitModal.jsx   # Create & edit habit modal / bottom sheet
        ├── ResetModal.jsx          # Month reset confirmation dialog
        ├── MobileBottomNav.jsx     # Floating 5-tab mobile bottom pill dock
        ├── MobileOptionsDrawer.jsx # Mobile options, period & install drawer
        └── Toast.jsx               # Non-blocking status toast
```

---

## 🛠️ Tech Stack

- **UI & Build**: [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Chart.js 4](https://www.chartjs.org/)
- **Celebrations**: [Canvas Confetti](https://www.kirilv.com/canvas-confetti/)
- **Auth & Database**: [Firebase v10 Compat SDK](https://firebase.google.com/) (Auth & Cloud Firestore)
- **Styling**: Custom CSS3 design system with CSS Grid, Flexbox, safe-area insets, and responsive breakpoints

---

## 👤 Author & Connect

- **Creator:** Likhith MR
- **LinkedIn:** [https://www.linkedin.com/in/likhithmr/](https://www.linkedin.com/in/likhithmr/)

---

## 📜 MIT License

Licensed under the [MIT License](LICENSE).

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
