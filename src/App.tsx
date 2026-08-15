import React, { useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import { Task } from './types';

// ── Hooks ─────────────────────────────────────────────────────────────────────
import { useTasks } from './hooks/useTasks';
import { useFilter } from './hooks/useFilter';
import { useTheme } from './hooks/useTheme';

// ── UI primitives ─────────────────────────────────────────────────────────────
import { ToastContainer, useToast } from './components/ui/Toast';

// ── Layout ────────────────────────────────────────────────────────────────────
import { Header } from './components/layout/Header';

// ── Dashboard ─────────────────────────────────────────────────────────────────
import { HeroProgress } from './components/dashboard/HeroProgress';
import { StatCards } from './components/dashboard/StatCards';
import { WeeklyProgress } from './components/dashboard/WeeklyProgress';

// ── Controls ──────────────────────────────────────────────────────────────────
import { CategoryFilter } from './components/controls/CategoryFilter';
import { StatusFilterControl } from './components/controls/StatusFilter';
import { SearchBar } from './components/controls/SearchBar';
import { SortControl } from './components/controls/SortControl';

// ── Goals ─────────────────────────────────────────────────────────────────────
import { GoalForm } from './components/goals/GoalForm';
import { GoalList } from './components/goals/GoalList';
import { GoalModal } from './components/goals/GoalModal';

// ─────────────────────────────────────────────────────────────────────────────
// App Component
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  // ── Hooks ──────────────────────────────────────────────────────────────────
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    archiveTask,
    unarchiveTask,
    toggleTask,
    stats,
  } = useTasks();

  const {
    filteredTasks,
    activeCategory,
    activeStatus,
    searchQuery,
    sortOption,
    setCategory,
    setStatus,
    setSearchQuery,
    setSortOption,
  } = useFilter(tasks);

  const { theme, toggleTheme } = useTheme();
  const { toasts, addToast, removeToast } = useToast();

  // ── Modal & Edit State ─────────────────────────────────────────────────────
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // ── Handlers ───────────────────────────────────────────────────────────────

  const handleOpenAddModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleAddTask = (payload: Parameters<typeof addTask>[0]) => {
    addTask(payload);
    addToast('Focus goal added', 'success');
  };

  const handleUpdateTask = (id: string, payload: Parameters<typeof updateTask>[1]) => {
    updateTask(id, payload);
    addToast('Changes saved', 'success');
  };

  const handleDeleteTask = (id: string) => {
    deleteTask(id);
    addToast('Habit removed', 'info');
  };

  const handleArchiveTask = (id: string) => {
    archiveTask(id);
    addToast('Habit archived', 'info');
  };

  const handleUnarchiveTask = (id: string) => {
    unarchiveTask(id);
    addToast('Habit restored', 'success');
  };

  const handleToggleTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    toggleTask(id);
    if (task) {
      const willBeCompleted = !task.completed;
      addToast(
        willBeCompleted ? `✓ Completed "${task.text}"` : `Marked "${task.text}" pending`,
        willBeCompleted ? 'success' : 'info'
      );
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div
      className={`min-h-screen font-sans relative overflow-x-hidden ${
        theme === 'dark' ? 'bg-[#0B121E] text-slate-100' : 'bg-[#F5F7FA] text-slate-900'
      }`}
    >
      {/* Spatial Ambient Radial Glow Backdrop */}
      <div className="spatial-ambient-glow" aria-hidden />
      <div className="ambient-orb-1" aria-hidden />
      <div className="ambient-orb-2" aria-hidden />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Shared Modal / Mobile Bottom Sheet for Add & Edit */}
      <GoalModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        taskToEdit={editingTask}
        onAdd={handleAddTask}
        onUpdate={handleUpdateTask}
      />

      {/* ── 1. Minimal Header ─────────────────────────────────────────────── */}
      <Header theme={theme} onToggleTheme={toggleTheme} />

      {/* ── 2. Full-Width Main Workspace Dashboard ───────────────────────── */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 sm:space-y-10 relative z-10" id="main-workspace">
        
        {/* Hero Progress Ring Section */}
        <HeroProgress stats={stats} />

        {/* Quick Supporting Stats */}
        <StatCards stats={stats} />

        {/* Weekly Progress Trend Visualization & Momentum */}
        <WeeklyProgress currentPercentage={stats.completionPercentage} />

        {/* Unified Task Section Container */}
        <div className="surface-level-2 p-6 sm:p-8 rounded-3xl space-y-6">
          
          {/* Task Section Header & Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800/80">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 size={20} className="text-emerald-600 dark:text-emerald-400" />
                {activeStatus === 'archived' ? 'Archived Habits' : "Today's Habits"}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold mt-0.5">
                {activeStatus === 'archived'
                  ? 'Recover or manage your archived focus goals'
                  : 'Track consistency, log progress, and build your daily streak'}
              </p>
            </div>

            {/* Status Filter Toggle Group */}
            <div className="flex items-center gap-2 self-start md:self-auto flex-wrap">
              <span className="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400 font-bold">
                View:
              </span>
              <StatusFilterControl active={activeStatus} onChange={setStatus} />
            </div>
          </div>

          {/* Search Bar & Sort Dropdown Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <SortControl value={sortOption} onChange={setSortOption} />
          </div>

          {/* Category Filter Pills */}
          <CategoryFilter active={activeCategory} onChange={setCategory} />

          {/* Add Habit Action Inline Form */}
          {activeStatus !== 'archived' && (
            <GoalForm onAdd={handleAddTask} />
          )}

          {/* Task List */}
          <GoalList
            tasks={filteredTasks}
            totalTasksCount={tasks.length}
            activeStatus={activeStatus}
            hasSearchQuery={searchQuery.trim().length > 0}
            onToggle={handleToggleTask}
            onDelete={handleDeleteTask}
            onEdit={handleOpenEditModal}
            onArchive={handleArchiveTask}
            onUnarchive={handleUnarchiveTask}
          />
        </div>

      </main>

      {/* ── Mobile 56px Floating Action Button (FAB) ────────────────────── */}
      <button
        type="button"
        onClick={handleOpenAddModal}
        aria-label="Add new focus goal"
        title="Add new focus goal"
        className="sm:hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-400 text-white shadow-xl shadow-emerald-500/30 flex items-center justify-center border border-emerald-300/30 active:scale-95 transition-transform"
        id="mobile-fab-add"
      >
        <Plus size={24} />
      </button>

      {/* ── 3. Minimal Footer ───────────────────────────────────────────── */}
      <footer
        className="border-t border-slate-200/80 dark:border-slate-800/60 bg-white/60 dark:bg-slate-950/40 py-8 text-center mt-16 relative z-10"
        id="footer"
      >
        <p className="font-display text-sm text-slate-700 dark:text-slate-400 font-semibold">ProgressPulse</p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-500 font-medium">
          Calm Intelligence Productivity Workspace • © 2026 MIT
        </p>
      </footer>
    </div>
  );
}
