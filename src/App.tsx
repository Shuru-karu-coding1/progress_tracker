import React, { useState, useMemo, useEffect } from 'react';
import { useGoals } from './hooks/useGoals';
import { useDarkMode } from './hooks/useDarkMode';
import { useAuth } from './hooks/useAuth';
import { Goal, GoalCategory, CategoryFilter, StatusFilter, SortOption, TimeBlock } from './types';
import { Header } from './components/Header';
import { StatsOverview } from './components/StatsOverview';
import { FilterBar } from './components/FilterBar';
import { GoalCard } from './components/GoalCard';
import { LogProgressModal } from './components/LogProgressModal';
import { GoalDetailModal } from './components/GoalDetailModal';
import { GoalFormModal } from './components/GoalFormModal';
import { ExportImportModal } from './components/ExportImportModal';
import { ScheduleView } from './components/ScheduleView';
import { AllocateTimeModal } from './components/AllocateTimeModal';
import { LoginScreen } from './components/LoginScreen';
import { BottomNav } from './components/BottomNav';
import { InstallPWABanner } from './components/InstallPWABanner';
import { SMSConfigModal } from './components/SMSConfigModal';
import { INITIAL_SCHEDULE_BLOCKS } from './utils/sampleSchedule';
import { calculatePercentage } from './utils/formatters';
import { getSMSConfig, saveSMSConfig, SMSConfig } from './utils/smsService';
import { Plus, Target, Sparkles, LogOut, User } from 'lucide-react';

import { useTaskNotifications } from './hooks/useTaskNotifications';

const CATEGORIES: GoalCategory[] = [
  'Health & Fitness',
  'Learning & Reading',
  'Career & Skills',
  'Finance',
  'Personal Development',
  'Other'
];

const SCHEDULE_STORAGE_KEY = 'pt_schedule_v1';

export default function App() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { user, isLoading: isAuthLoading, isLoggedIn, login, logout, updateProfile } = useAuth();
  const {
    goals,
    logs,
    stats,
    addGoal,
    updateGoal,
    deleteGoal,
    logProgress,
    deleteLog,
    setGoalStatus,
    importData,
    resetToSampleData
  } = useGoals();

  // Active View Mode: Schedule (matching screenshot) vs Goals Grid
  const [activeView, setActiveView] = useState<'schedule' | 'goals'>('schedule');

  // Schedule Blocks State
  const [scheduleBlocks, setScheduleBlocks] = useState<TimeBlock[]>(() => {
    const saved = localStorage.getItem(SCHEDULE_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error('Failed to parse saved schedule', e);
      }
    }
    return INITIAL_SCHEDULE_BLOCKS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(scheduleBlocks));
    } catch (e) {
      console.warn('Failed to save schedule to local storage', e);
    }
  }, [scheduleBlocks]);

  // SMS Config State
  const [smsConfig, setSmsConfig] = useState<SMSConfig>(() => getSMSConfig());
  const [isSMSModalOpen, setIsSMSModalOpen] = useState(false);

  // Auto-initialize SMS config with user's phone number from login
  useEffect(() => {
    if (user && user.phoneNumber) {
      const currentConfig = getSMSConfig();
      // If phone number is empty or different from login, update it
      if (!currentConfig.phoneNumber || currentConfig.phoneNumber !== user.phoneNumber) {
        const updatedConfig: SMSConfig = {
          ...currentConfig,
          phoneNumber: user.phoneNumber,
          enabled: true
        };
        saveSMSConfig(updatedConfig);
        setSmsConfig(updatedConfig);
      }
    }
  }, [user]);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>('active');
  const [sortBy, setSortBy] = useState<SortOption>('recently_updated');

  // Modal State
  const [activeLogGoal, setActiveLogGoal] = useState<Goal | null>(null);
  const [activeDetailGoal, setActiveDetailGoal] = useState<Goal | null>(null);
  const [activeFormGoal, setActiveFormGoal] = useState<Goal | null | undefined>(undefined); // null = new, undefined = closed
  const [activeAllocateBlock, setActiveAllocateBlock] = useState<TimeBlock | null | undefined>(undefined);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Task Start Notifications Hook (Web & Mobile push alerts + sound chime + SMS)
  const {
    permission: notificationPermission,
    requestPermission: onRequestNotificationPermission,
    sendTestNotification
  } = useTaskNotifications(scheduleBlocks, showToast);

  // Schedule Handlers
  const handleToggleScheduleComplete = (id: string) => {
    setScheduleBlocks((prev) =>
      prev.map((block) => (block.id === id ? { ...block, completed: !block.completed } : block))
    );
  };

  const handleSaveTimeBlock = (newBlockData: Omit<TimeBlock, 'id' | 'completed'>) => {
    const newBlock: TimeBlock = {
      ...newBlockData,
      id: `block-${Date.now()}`,
      completed: false
    };

    setScheduleBlocks((prev) =>
      [...prev, newBlock].sort((a, b) => a.startTime.localeCompare(b.startTime))
    );

    showToast(`Allocated "${newBlock.title}" at ${newBlock.startTime}!`);
  };

  const handleUpdateTimeBlock = (id: string, updatedFields: Partial<TimeBlock>) => {
    setScheduleBlocks((prev) =>
      prev
        .map((block) => (block.id === id ? { ...block, ...updatedFields } : block))
        .sort((a, b) => a.startTime.localeCompare(b.startTime))
    );
    showToast('Task updated successfully!');
  };

  const handleDeleteTimeBlock = (id: string) => {
    setScheduleBlocks((prev) => prev.filter((b) => b.id !== id));
    showToast('Task removed from schedule.');
  };

  // Filtered & Sorted Goals computation
  const filteredGoals = useMemo(() => {
    return goals
      .filter((goal) => {
        if (selectedStatus !== 'all' && goal.status !== selectedStatus) return false;
        if (selectedCategory !== 'All' && goal.category !== selectedCategory) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = goal.title.toLowerCase().includes(q);
          const matchDesc = (goal.description || '').toLowerCase().includes(q);
          const matchCat = goal.category.toLowerCase().includes(q);
          return matchTitle || matchDesc || matchCat;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'recently_updated') {
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        }
        if (sortBy === 'progress_desc') {
          return calculatePercentage(b.currentValue, b.targetValue) - calculatePercentage(a.currentValue, a.targetValue);
        }
        if (sortBy === 'progress_asc') {
          return calculatePercentage(a.currentValue, a.targetValue) - calculatePercentage(b.currentValue, b.targetValue);
        }
        if (sortBy === 'deadline') {
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        }
        if (sortBy === 'title') {
          return a.title.localeCompare(b.title);
        }
        return 0;
      });
  }, [goals, selectedStatus, selectedCategory, searchQuery, sortBy]);

  // Handlers
  const handleSaveLog = (goalId: string, amount: number, note?: string, timestamp?: string) => {
    logProgress(goalId, amount, note, timestamp);
    const targetGoal = goals.find((g) => g.id === goalId);
    showToast(`Logged ${amount > 0 ? `+${amount}` : amount} ${targetGoal?.unit || 'units'}!`);
  };

  const handleSaveNewGoal = (goalData: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => {
    const created = addGoal(goalData);
    showToast(`Goal "${created.title}" created successfully!`);
  };

  const handleUpdateGoal = (id: string, updatedFields: Partial<Omit<Goal, 'id' | 'createdAt'>>) => {
    updateGoal(id, updatedFields);
    showToast('Goal updated!');
  };

  const handleDeleteGoal = (id: string) => {
    deleteGoal(id);
    showToast('Goal deleted.');
  };

  const handleSetStatus = (id: string, status: Goal['status']) => {
    setGoalStatus(id, status);
    if (status === 'completed') showToast('🎉 Goal marked as completed!');
    else if (status === 'archived') showToast('Goal archived.');
    else showToast('Goal reactivated!');
  };

  // Auth Loading State — brief splash
  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] flex items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 animate-pulse">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
      </div>
    );
  }

  // Login Gate — show login screen if not authenticated
  if (!isLoggedIn) {
    return <LoginScreen onLogin={login} />;
  }

  // Greeting helper
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#121214] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* App Header */}
      <Header
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
        onOpenNewGoalModal={() => setActiveFormGoal(null)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onResetData={() => {
          resetToSampleData();
          setScheduleBlocks(INITIAL_SCHEDULE_BLOCKS);
          showToast('Reset to default schedule & goals!');
        }}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* User Greeting Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex items-center justify-between bg-white dark:bg-[#1c1c1e] rounded-2xl px-5 py-3.5 border border-slate-200 dark:border-[#2c2c2e] shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-sm font-bold shadow-md shadow-indigo-600/20">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {getGreeting()}, {user?.name}! 👋
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                <User className="w-3 h-3" />
                <span>{user?.phoneNumber}</span>
                {smsConfig.enabled && (
                  <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/20 text-emerald-500 border border-emerald-500/30">
                    SMS ON
                  </span>
                )}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              if (confirm('Are you sure you want to log out?')) {
                logout();
              }
            }}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
            title="Log out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 sm:pb-6">
        
        {/* Top Summary Banner */}
        <StatsOverview stats={stats} />

        {/* View Switcher: Today's Schedule View vs Goals Grid View */}
        {activeView === 'schedule' ? (
          <div className="my-6">
            <ScheduleView
              blocks={scheduleBlocks}
              onToggleComplete={handleToggleScheduleComplete}
              onOpenAllocateModal={() => setActiveAllocateBlock(null)}
              onEditBlock={(block) => setActiveAllocateBlock(block)}
              notificationPermission={notificationPermission}
              onRequestPermission={onRequestNotificationPermission}
              onSendTestNotification={sendTestNotification}
              smsConfig={smsConfig}
              onOpenSMSModal={() => setIsSMSModalOpen(true)}
            />
          </div>
        ) : (
          <>
            {/* Filter and Search Bar */}
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              sortBy={sortBy}
              onSortChange={setSortBy}
              categories={CATEGORIES}
            />

            {/* Goals Grid Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white capitalize">
                  {selectedStatus} Goals
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {filteredGoals.length}
                </span>
              </div>

              {selectedStatus === 'archived' && (
                <span className="text-xs text-slate-400">
                  Archived goals stay preserved in your history
                </span>
              )}
            </div>

            {/* Goals Cards Grid */}
            {filteredGoals.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGoals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onLogProgress={(g) => setActiveLogGoal(g)}
                    onViewDetails={(g) => setActiveDetailGoal(g)}
                    onEdit={(g) => setActiveFormGoal(g)}
                    onDelete={handleDeleteGoal}
                    onSetStatus={handleSetStatus}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200/80 dark:border-slate-800 my-8 shadow-sm">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-500 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  No {selectedStatus !== 'all' ? selectedStatus : ''} goals found
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1.5 mb-6">
                  {searchQuery || selectedCategory !== 'All'
                    ? 'No goals match your active search filter criteria. Try clearing search filters.'
                    : selectedStatus === 'active'
                    ? stats.completedGoals > 0
                      ? 'All your active goals are marked as completed! You can view them in the Completed tab or create a new goal.'
                      : 'You currently have no active goals. Create one now or load sample demo goals to get started!'
                    : `No goals currently in ${selectedStatus} status.`}
                </p>

                {searchQuery || selectedCategory !== 'All' ? (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 transition-colors"
                  >
                    Clear Search & Filters
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => setActiveFormGoal(null)}
                      className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create New Goal</span>
                    </button>

                    {stats.completedGoals > 0 && selectedStatus === 'active' && (
                      <button
                        onClick={() => setSelectedStatus('completed')}
                        className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 transition-colors"
                      >
                        <span>View Completed ({stats.completedGoals})</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        resetToSampleData();
                        setSelectedStatus('active');
                        showToast('Loaded sample demo goals!');
                      }}
                      className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 transition-colors"
                    >
                      <span>Load Sample Goals</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}

      </main>

      {/* Modals Orchestration */}

      {/* SMS Config Modal */}
      {isSMSModalOpen && (
        <SMSConfigModal
          currentConfig={smsConfig}
          onClose={() => setIsSMSModalOpen(false)}
          onSave={(config) => {
            setSmsConfig(config);
            // Also update user profile phone number if changed
            if (config.phoneNumber && config.phoneNumber !== user?.phoneNumber) {
              updateProfile({ phoneNumber: config.phoneNumber });
            }
          }}
          onTriggerToast={showToast}
        />
      )}

      {/* Allocate Time Modal (Matching Image 2 & Edit Mode) */}
      {activeAllocateBlock !== undefined && (
        <AllocateTimeModal
          blockToEdit={activeAllocateBlock}
          goals={goals}
          onClose={() => setActiveAllocateBlock(undefined)}
          onSaveTimeBlock={handleSaveTimeBlock}
          onUpdateTimeBlock={handleUpdateTimeBlock}
          onDeleteTimeBlock={handleDeleteTimeBlock}
        />
      )}

      {/* Log Progress Modal */}
      {activeLogGoal && (
        <LogProgressModal
          goal={activeLogGoal}
          onClose={() => setActiveLogGoal(null)}
          onSaveLog={handleSaveLog}
        />
      )}

      {/* Goal Detail & Analytics History Modal */}
      {activeDetailGoal && (
        <GoalDetailModal
          goal={activeDetailGoal}
          logs={logs}
          onClose={() => setActiveDetailGoal(null)}
          onOpenLogModal={(g) => setActiveLogGoal(g)}
          onDeleteLog={(id) => {
            deleteLog(id);
            showToast('Log entry removed.');
          }}
        />
      )}

      {/* Goal Form Modal (New / Edit) */}
      {activeFormGoal !== undefined && (
        <GoalFormModal
          goalToEdit={activeFormGoal}
          categories={CATEGORIES}
          onClose={() => setActiveFormGoal(undefined)}
          onSave={handleSaveNewGoal}
          onUpdate={handleUpdateGoal}
        />
      )}

      {/* Export / Import Data Modal */}
      {isExportModalOpen && (
        <ExportImportModal
          goals={goals}
          logs={logs}
          onClose={() => setIsExportModalOpen(false)}
          onImportData={(importedGoals, importedLogs) => {
            importData(importedGoals, importedLogs);
            showToast('Data restored successfully!');
          }}
          onResetData={() => {
            resetToSampleData();
            setScheduleBlocks(INITIAL_SCHEDULE_BLOCKS);
            showToast('Reset to default schedule & goals!');
          }}
        />
      )}

      {/* Toast Notification Banner */}
      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeView={activeView}
        onViewChange={setActiveView}
        onOpenNewGoalModal={() => setActiveFormGoal(null)}
        onOpenSMSModal={() => setIsSMSModalOpen(true)}
      />

      {/* PWA Install Prompt */}
      <InstallPWABanner />

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 left-4 sm:left-auto z-50 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center space-x-2 animate-slideUp border border-slate-700/50 sm:max-w-sm">
          <Sparkles className="w-4 h-4 text-indigo-400 dark:text-indigo-600 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}
