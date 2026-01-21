# 🎮 Habit Quest - Gamified Productivity Tracker

<div align="center">

![Habit Quest Banner](https://via.placeholder.com/800x200/6366f1/ffffff?text=🎮+Habit+Quest+-+Level+Up+Your+Life!)

**A colorful, gamified personal habit tracker that helps you build better habits through achievements, streaks, and visual progress tracking.**

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

</div>

---

## 📖 Project Overview

**Habit Quest** is a web application designed to help users build and maintain positive habits through gamification. Unlike traditional habit trackers, Habit Quest turns your daily routines into an engaging game where you:

- 🏆 **Earn Achievements** for consistency and milestones
- 🔥 **Build Streaks** to stay motivated
- ⭐ **Level Up** as you accumulate points
- 📊 **Track Progress** with beautiful analytics

### Real-World Use Case

Perfect for anyone who wants to:
- Develop healthy habits (drinking water, exercise, meditation)
- Learn new skills (reading, studying, practicing instruments)
- Improve productivity (task completion, time management)
- Track personal goals (finance habits, social activities)

The gamified approach provides that extra motivation to stick with your habits, even on difficult days!

---

## ✨ Features

### 1. 📝 Add & Manage Habits
Create personalized habits with full customization:
- **Name & Description**: Give your habit a meaningful title
- **Categories**: Health, Learning, Productivity, Fitness, Mindfulness, Social, Creativity, Finance
- **Frequency**: Daily, Weekdays, Weekends, Weekly, or Custom
- **Custom Icons**: Choose from 24+ emoji icons
- **Color Coding**: Each category has its own vibrant color scheme

**Implementation**: Uses a modal form with validation, category color preview, and emoji picker. Data is managed through React Context and persisted to localStorage.

### 2. ✅ Update Habit Progress
Track your daily progress with a single tap:
- **One-Tap Completion**: Mark habits complete with satisfying animations
- **Streak Tracking**: Automatic streak calculation with visual fire indicators
- **Weekly Progress**: See your last 7 days at a glance
- **Undo Support**: Accidentally marked complete? Just tap again to undo

**Implementation**: Completion dates stored as ISO strings, streak calculation algorithm considers consecutive days, visual feedback through Framer Motion animations.

### 3. ⏸️ Delete or Pause Habits
Flexible habit management:
- **Pause Habits**: Temporarily stop tracking without losing data
- **Resume Anytime**: Pick up where you left off
- **Delete with Confirmation**: Safety dialog prevents accidental deletions
- **Visual Paused State**: Clearly shows which habits are paused

**Implementation**: Uses confirmation modals with variant styling (danger/warning), habit status enum controls active/paused state.

### 4. 📊 Habit Dashboard & Analytics
Comprehensive visualization of your progress:
- **Card Grid Layout**: Responsive grid adapts to screen size
- **Filter Options**: All, Active, Paused, or by Category
- **Sort Options**: Newest, Oldest, Highest Streak, Most Completions, Name
- **Search**: Find habits quickly by name
- **30-Day Trend Chart**: Area chart showing completion rates
- **Weekly Bar Chart**: Current week's completions
- **Category Distribution**: Pie chart of habit categories
- **Summary Cards**: Today's progress, weekly average, best streak

**Implementation**: Uses Recharts library for data visualization, custom filtering/sorting logic with useMemo for performance.

### 5. 🏅 Gamification & Achievements
Stay motivated with game-like rewards:
- **12 Achievements**: From "Getting Started" to "Centurion"
- **4 Rarity Tiers**: Common, Rare, Epic, Legendary
- **Point System**: Earn 5 points per completion, bonus for achievements
- **Level System**: 20 levels from "Novice" to "Infinite"
- **Progress Bars**: See how close you are to next achievement
- **Celebration Effects**: Confetti and animated popups on unlocks

**Implementation**: Achievement checking on every completion, progress calculation for locked achievements, automatic level-up based on point thresholds.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 16.x or higher (recommended: 18.x)
- **npm**: Comes with Node.js
- **Modern Browser**: Chrome, Firefox, Edge, or Safari

### Quick Start (Windows)

1. **Clone or Download** this repository
2. **Double-click** `start.bat`
3. Wait for dependencies to install (first run only)
4. The app will open automatically at `http://localhost:3000`

That's it! 🎉

### Manual Installation

If you prefer to run commands manually:

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

---

## 📁 Project Structure

```
habit-tracker-gamified/
├── public/
│   ├── index.html          # HTML template with Google Fonts
│   └── manifest.json       # PWA manifest
├── src/
│   ├── components/         # React components
│   │   ├── Header.tsx/css           # App header with stats
│   │   ├── NavigationTabs.tsx/css   # Tab navigation
│   │   ├── HabitDashboard.tsx/css   # Main habit grid
│   │   ├── HabitCard.tsx/css        # Individual habit card
│   │   ├── HabitFormModal.tsx/css   # Add/edit habit form
│   │   ├── ConfirmModal.tsx/css     # Confirmation dialogs
│   │   ├── AnalyticsPanel.tsx/css   # Charts and analytics
│   │   ├── AchievementsPanel.tsx/css # Achievements display
│   │   └── AchievementPopup.tsx/css  # Unlock celebration
│   ├── context/
│   │   └── HabitContext.tsx  # Global state management
│   ├── types/
│   │   └── index.ts          # TypeScript definitions
│   ├── App.tsx               # Root component
│   ├── App.css               # App-level styles
│   ├── index.tsx             # Entry point
│   └── index.css             # Global styles with design docs
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── start.bat                 # Windows startup script
└── README.md                 # This file
```

---

## 🎨 Design System

### Color Palette

| Category | Color | Hex | Meaning |
|----------|-------|-----|---------|
| Health | 💚 Green | `#22c55e` | Vitality, growth |
| Learning | 📘 Blue | `#3b82f6` | Wisdom, knowledge |
| Productivity | 💜 Purple | `#8b5cf6` | Ambition, efficiency |
| Fitness | 🧡 Orange | `#f97316` | Energy, strength |
| Mindfulness | 💎 Teal | `#14b8a6` | Calm, clarity |
| Social | 💗 Pink | `#ec4899` | Connection, warmth |
| Creativity | 💛 Yellow | `#eab308` | Inspiration |
| Finance | 💚 Emerald | `#10b981` | Prosperity |

### Typography

- **Display**: Fredoka One (playful, memorable)
- **Body**: Nunito (friendly, readable)

### Spacing

Based on 4px unit: 4, 8, 12, 16, 20, 24, 32, 48px

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| TypeScript | Type safety |
| Framer Motion | Animations |
| Recharts | Data visualization |
| date-fns | Date manipulation |
| react-confetti | Celebration effects |
| localStorage | Data persistence |

---

## 💾 Data Persistence

All data is stored in your browser's localStorage under the key `habit-quest-data`. This means:
- ✅ Data persists across browser sessions
- ✅ No account or server required
- ✅ Private - data stays on your device
- ⚠️ Clearing browser data will reset progress

---

## 🔧 Troubleshooting

### "npm is not recognized"
Install Node.js from [nodejs.org](https://nodejs.org/)

### "Port 3000 is in use"
Either close the other application using port 3000, or create a `.env` file with:
```
PORT=3001
```

### "Module not found"
Run `npm install` to ensure all dependencies are installed.

### Styles not loading
Clear your browser cache and reload the page.

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- Emoji icons for visual appeal
- Framer Motion for smooth animations
- The React community for excellent tools

---

<div align="center">

**Made with 💜 for productivity enthusiasts**

🎮 *Level Up Your Life with Habit Quest!* 🎮

</div>
