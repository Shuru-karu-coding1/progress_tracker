# ProgressPulse - Modern Daily Progress Tracker

A clean, responsive, and feature-packed React progress tracking web application for setting goals, logging progress updates with timestamps and notes, visualizing trajectory over time, and managing data backups.

![Progress Tracker Preview](https://img.shields.io/badge/React-19-blue.svg?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4.svg?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF.svg?logo=vite)

---

## 🌟 Key Features

### 🎯 Core Capabilities
- **Custom Goal Creation**:
  - Set custom goal titles, descriptions, target values, initial progress, target deadlines, and accent colors.
  - Flexible units (e.g. `pages`, `kg`, `km`, `$`, `tasks`, `hours`, `%`, `reps`).
  - Categorization into *Health & Fitness*, *Learning & Reading*, *Career & Skills*, *Finance*, *Personal Development*, or *Other*.

- **Dynamic Color-Coded Progress Indicators**:
  - **Red / Coral** (< 33% complete): Highlights goals needing focus.
  - **Yellow / Amber** (33% – 66% complete): Displays steady progress.
  - **Green / Emerald** (> 66% complete): Celebrates high progress and achievements (100%+ auto completion).

- **Progress Logging & History**:
  - Log additions (+ progress) or corrections (- progress) with optional notes and custom timestamps.
  - Quick-preset increment buttons (+1, +5, +10, +25) or custom numeric entry.
  - Real-time progress impact preview (old percentage vs new percentage).
  - Detailed chronological history table per goal with log entry deletion capabilities.

- **Goal Completion & Archiving**:
  - Quick status toggling between **Active**, **Completed**, and **Archived**.
  - Reopen or unarchive goals at any time.

- **Interactive Progress Trajectory Charts**:
  - Custom SVG line chart plotting cumulative goal progress over time.
  - Hover tooltips displaying exact date, logged value, and note comments.
  - Target value benchmark line.

- **Dashboard Controls (Filter, Search & Sort)**:
  - Live search bar filtering by goal title, description, or category.
  - Status filter tabs (*Active*, *Completed*, *Archived*, *All*).
  - Category filter pills.
  - Sorting options: *Recently Updated*, *Highest Progress %*, *Lowest Progress %*, *Closest Deadline*, and *Alphabetical*.

- **Theme & Data Management**:
  - **Dark / Light Mode Toggle**: Seamless dark mode support using standard Tailwind dark mode classes and `localStorage` persistence.
  - **Data Export**: Export goals and history to **JSON backup** (for restoring) or **CSV spreadsheet** (for Excel/Google Sheets).
  - **Data Import**: Upload JSON backup files with auto-validation.
  - **Demo Reset**: One-click reset to pre-seeded sample goals.

---

## 🚀 Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `yarn`

### Installation & Running

1. **Clone or navigate to the project repository**:
   ```bash
   cd build-progress-tracker-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Vite development server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Open your browser and navigate to `http://localhost:3000`.

---

## 📁 Project Structure

```
build-progress-tracker-app/
├── index.html                  # HTML entry point with Google Fonts & SEO tags
├── package.json                # npm dependencies and scripts
├── src/
│   ├── main.tsx                # React app root mount point
│   ├── App.tsx                 # Main layout, view orchestration, and modals
│   ├── index.css               # Tailwind CSS imports & keyframe animations
│   ├── types.ts                # TypeScript interfaces for Goal, ProgressLog, etc.
│   ├── hooks/
│   │   ├── useGoals.ts         # Custom state hook for goals & localStorage persistence
│   │   └── useDarkMode.ts      # Custom hook for theme state & DOM dark class toggling
│   ├── utils/
│   │   ├── formatters.ts       # Date, currency, percentage, and color helpers
│   │   ├── sampleData.ts       # Pre-seeded demo goals & log history
│   │   └── csvExport.ts        # JSON/CSV export and import parsing helpers
│   └── components/
│       ├── Header.tsx          # App header with branding, dark mode, & action triggers
│       ├── StatsOverview.tsx   # Dashboard summary stat cards
│       ├── FilterBar.tsx       # Search bar, category pills, status tabs, & sort selector
│       ├── GoalCard.tsx        # Goal card with color-coded progress bar
│       ├── GoalDetailModal.tsx # Detailed view modal with chart & log history
│       ├── LogProgressModal.tsx# Quick progress logging modal with preview
│       ├── GoalFormModal.tsx   # Create/Edit goal specifications form modal
│       ├── ExportImportModal.tsx# JSON/CSV export and file upload modal
│       └── ProgressChart.tsx   # SVG interactive trajectory line chart
└── README.md                   # Application documentation
```

---

## 🎨 Tech Stack & Libraries
- **React 19**
- **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Lucide React** (Icons)
- **Local Storage API** (State persistence)
