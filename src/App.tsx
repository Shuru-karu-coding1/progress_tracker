import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Flame,
  Sparkles,
  Calendar,
  TrendingUp,
  Plus,
  Check,
  Trash2,
  Copy,
  ExternalLink,
  Download,
  Info,
  Layers,
  Palette,
  Monitor,
  Smartphone,
  User,
  RefreshCw,
  Sliders,
  Sun,
  Moon,
  CheckCircle2,
  CheckSquare
} from 'lucide-react';
import { Task, CategoryType, FilterType, BrandingColor } from './types';

// Root-relative path to the generated image
const logoPath = '/src/assets/images/premium_arrows_logo_1783605061683.jpg';

const initialTasks: Task[] = [
  { id: '1', text: 'Meditate for 15 minutes', category: 'mind', completed: true, streak: 8, difficulty: 'easy' },
  { id: '2', text: 'Run 5 kilometers', category: 'body', completed: false, streak: 3, difficulty: 'hard' },
  { id: '3', text: 'Design the logo presentation screen', category: 'craft', completed: true, streak: 12, difficulty: 'medium' },
  { id: '4', text: 'Refactor state logic and typescript interfaces', category: 'craft', completed: false, streak: 0, difficulty: 'medium' },
  { id: '5', text: 'Read 10 pages of my book', category: 'mind', completed: true, streak: 15, difficulty: 'easy' },
  { id: '6', text: 'Plan tomorrow\'s focus goals', category: 'routine', completed: false, streak: 21, difficulty: 'easy' }
];

const brandingColors: BrandingColor[] = [
  { name: 'Champagne Gold', role: 'Premium Accent / Prestige', hex: '#D4B26F', className: 'bg-[#D4B26F]' },
  { name: 'Deep Emerald', role: 'Progress State / Vitality', hex: '#10B981', className: 'bg-[#10B981]' },
  { name: 'Obsidian Slate', role: 'Solid Foundation / Canvas', hex: '#0F172A', className: 'bg-[#0F172A]' },
  { name: 'Platinum Silver', role: 'Interactive Detail / Sleek', hex: '#94A3B8', className: 'bg-[#94A3B8]' }
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<Task['category']>('mind');
  const [newTaskDifficulty, setNewTaskDifficulty] = useState<Task['difficulty']>('medium');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<CategoryType>('all');
  const [activeStatusFilter, setActiveStatusFilter] = useState<FilterType>('all');
  
  // Theme state specifically for the mock tracker workspace preview
  const [previewTheme, setPreviewTheme] = useState<'dark' | 'light'>('dark');
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Auto-dismiss notifications
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Copy helper
  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setNotification(`Copied ${hex} to clipboard!`);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  // Add task handler
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: newTaskText.trim(),
      category: newTaskCategory,
      completed: false,
      streak: 0,
      difficulty: newTaskDifficulty
    };

    setTasks([newTask, ...tasks]);
    setNewTaskText('');
    setNotification('Task added successfully!');
  };

  // Toggle complete
  const handleToggleComplete = (id: string) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const nextCompleted = !task.completed;
        return {
          ...task,
          completed: nextCompleted,
          streak: nextCompleted ? task.streak + 1 : Math.max(0, task.streak - 1)
        };
      }
      return task;
    }));
  };

  // Delete task
  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
    setNotification('Task deleted.');
  };

  // Stats selectors
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const maxStreak = tasks.length > 0 ? Math.max(...tasks.map(t => t.streak)) : 0;

  // Filter implementation
  const filteredTasks = tasks.filter(task => {
    const matchesCategory = activeCategoryFilter === 'all' || task.category === activeCategoryFilter;
    const matchesStatus = 
      activeStatusFilter === 'all' || 
      (activeStatusFilter === 'completed' && task.completed) ||
      (activeStatusFilter === 'pending' && !task.completed);
    return matchesCategory && matchesStatus;
  });

  const getCategoryIcon = (category: Task['category'], size = 16) => {
    switch (category) {
      case 'mind': return <Brain size={size} />;
      case 'body': return <Flame size={size} />;
      case 'craft': return <Sparkles size={size} />;
      case 'routine': return <Calendar size={size} />;
    }
  };

  const getCategoryColor = (category: Task['category']) => {
    switch (category) {
      case 'mind': return 'text-violet-400 bg-violet-500/10 border-violet-500/20';
      case 'body': return 'text-pink-400 bg-pink-500/10 border-pink-500/20';
      case 'craft': return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
      case 'routine': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-pink-500/30 overflow-x-hidden bg-grid-pattern">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-slate-900 border border-pink-500/30 text-white px-4 py-3 rounded-xl shadow-2xl shadow-pink-500/10 text-sm backdrop-blur-md"
            id="toast-notification"
          >
            <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md sticky top-0 z-40" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-700/80 bg-slate-800 flex items-center justify-center p-0.5 shadow-md shadow-amber-500/10">
              <img
                src={logoPath}
                alt="Daily Progress Tracker Logo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-lg"
                id="header-app-logo"
              />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold tracking-tight text-white flex items-center gap-2">
                Daily Progress Tracker <span className="text-xs font-mono font-normal bg-gradient-to-r from-amber-400 to-emerald-400 text-transparent bg-clip-text border border-amber-500/20 px-1.5 py-0.5 rounded">v1.0</span>
              </h1>
              <p className="text-xs text-slate-400">Premium & Minimalist Identity Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={logoPath}
              download="Daily_Progress_Tracker_Logo.jpg"
              className="flex items-center gap-2 text-xs bg-slate-800 hover:bg-slate-700 text-white font-medium px-3 py-2 rounded-lg border border-slate-700 transition duration-150"
              id="download-logo-header-btn"
            >
              <Download size={14} />
              <span>Download Logo</span>
            </a>
            <span className="text-xs text-slate-500 font-mono hidden md:inline">2026 Release</span>
          </div>
        </div>
      </header>

      {/* Core Workspace Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="main-workspace">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SECTION: BRANDING & LOGO INSPECTOR (5 COLS) */}
          <section className="lg:col-span-5 space-y-6" id="branding-section">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden" id="logo-branding-card">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-600/5 via-emerald-600/5 to-transparent rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-amber-400 font-display font-medium text-sm uppercase tracking-wider">
                  <Palette size={16} />
                  <span>Interactive Brand Asset</span>
                </div>
                <span className="text-xs text-slate-500 font-mono">1:1 Flat Design</span>
              </div>

              <h2 className="text-2xl font-display font-bold text-white mb-2">The Generated Logo</h2>
              <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                We've designed an extremely premium, sophisticated vector logo featuring minimalist stacked arrows. It conveys continuous upward momentum, daily progress, and professional discipline with a luxurious aesthetic.
              </p>

              {/* Main Logo Container */}
              <div className="flex flex-col items-center justify-center bg-slate-950 rounded-xl p-8 border border-slate-800 shadow-inner mb-6 group relative">
                <div className="w-48 h-48 rounded-2xl overflow-hidden border-2 border-slate-800 group-hover:border-amber-500/50 transition-all duration-300 shadow-2xl relative">
                  <img
                    src={logoPath}
                    alt="Main App Logo Design"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    id="large-preview-logo"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <a
                      href={logoPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all"
                    >
                      <ExternalLink size={14} />
                      View High-Res
                    </a>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-xs font-mono text-slate-400 font-medium">premium_arrows_logo.jpg</p>
                  <p className="text-[10px] text-slate-500 mt-1">Click image overlay to inspect original resolution</p>
                </div>
              </div>

              {/* Color Palette Tokens */}
              <div className="space-y-3">
                <h3 className="text-xs font-display font-bold text-slate-400 uppercase tracking-wider">Visual Color Tokens</h3>
                <div className="grid grid-cols-2 gap-2">
                  {brandingColors.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => handleCopyHex(color.hex)}
                      className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-950/60 border border-slate-800/60 hover:border-slate-700 text-left transition group active:scale-[0.98]"
                      title="Click to copy HEX code"
                    >
                      <div className={`w-6 h-6 rounded-md ${color.className} shrink-0 shadow-sm border border-white/10`} />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">{color.name}</p>
                        <p className="text-[10px] font-mono text-slate-400 group-hover:text-amber-400 flex items-center gap-1 transition">
                          <span>{color.hex}</span>
                          <Copy size={8} />
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Design Spec & Rationale */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl" id="design-tokens-card">
              <h2 className="text-base font-display font-bold text-white mb-4 flex items-center gap-2">
                <Sliders className="text-amber-400" size={18} />
                <span>Modern Minimalist Spec</span>
              </h2>
              
              <div className="space-y-4 text-xs">
                <div className="border-l-2 border-amber-500 pl-3">
                  <p className="font-semibold text-slate-200">The Chevron Iconography</p>
                  <p className="text-slate-400 mt-1">
                    Two clean, minimalist chevron-style arrows pointing upwards, stacked perfectly one above the other. They represent a compound streak of daily progress, upward momentum, and high-prestige consistency.
                  </p>
                </div>

                <div className="border-l-2 border-emerald-500 pl-3">
                  <p className="font-semibold text-slate-200">The Premium Prestige Palette</p>
                  <p className="text-slate-400 mt-1">
                    The intersection of luxurious Champagne Gold, Deep Emerald, and rich Obsidian Slate represents peak professional achievement, vitality, and refined style. Set against a dark, contrasting background, it creates an elegant visual glow.
                  </p>
                </div>

                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                  <div className="flex items-center gap-2 text-slate-400 mb-1.5 font-medium">
                    <Info size={12} className="text-amber-400" />
                    <span>Generation Prompt Details</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-400 font-mono bg-slate-950 p-2 rounded border border-slate-900 overflow-y-auto max-h-24">
                    "An extremely premium, sophisticated vector logo icon for a 'Daily Progress Tracker' web app. It features two elegant, minimalist chevron-style arrows pointing upwards, stacked perfectly one above the other..."
                  </p>
                </div>
              </div>
            </div>

            {/* Responsive Mockups Preview */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl" id="mockups-card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-display font-bold text-white flex items-center gap-2">
                  <Layers className="text-violet-400" size={18} />
                  <span>Logo Responsive Placements</span>
                </h2>
                <div className="flex bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setPreviewTheme('dark')}
                    className={`p-1 rounded text-xs transition ${previewTheme === 'dark' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                    title="Preview in Dark Mode Context"
                  >
                    <Moon size={12} />
                  </button>
                  <button
                    onClick={() => setPreviewTheme('light')}
                    className={`p-1 rounded text-xs transition ${previewTheme === 'light' ? 'bg-slate-200 text-slate-900' : 'text-slate-400 hover:text-white'}`}
                    title="Preview in Light Mode Context"
                  >
                    <Sun size={12} />
                  </button>
                </div>
              </div>

              <div className={`p-4 rounded-xl border transition-colors duration-300 ${previewTheme === 'dark' ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
                <div className="space-y-4">
                  
                  {/* Smartphone Icon App mockup */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-slate-900/10 border border-slate-500/10 flex items-center justify-center text-xs font-mono font-medium">
                      <Smartphone size={14} className="text-pink-500" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold font-display">Mobile Screen Launch Icon</p>
                      <p className="text-[10px] text-slate-500">How your customers see it on their phones</p>
                    </div>
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-700/50 shadow bg-slate-900 p-0.5 flex items-center justify-center shrink-0">
                      <img
                        src={logoPath}
                        alt="Mobile app icon mockup"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  </div>

                  {/* Top Bar Header placement mockup */}
                  <div className="border-t border-slate-800/10 pt-3">
                    <p className="text-xs font-bold font-display mb-2">Web Navbar Placement</p>
                    <div className={`p-2 rounded-lg border flex items-center gap-2 ${previewTheme === 'dark' ? 'bg-[#0F172A] border-slate-800' : 'bg-white border-slate-200'}`}>
                      <div className="w-5 h-5 rounded overflow-hidden border border-slate-700/50 p-px">
                        <img
                          src={logoPath}
                          alt="Web navbar icon mockup"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                      <span className="text-[11px] font-bold tracking-tight">Daily Tracker</span>
                      <div className="ml-auto flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                        <span className="text-[8px] text-slate-400 font-mono">Live</span>
                      </div>
                    </div>
                  </div>

                  {/* Circular Avatar mockup */}
                  <div className="border-t border-slate-800/10 pt-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold font-display">User Avatar Circle</p>
                      <p className="text-[10px] text-slate-500">Corporate profile or community forum</p>
                    </div>
                    <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-violet-500/50 p-px shadow-md">
                      <img
                        src={logoPath}
                        alt="Circular user avatar mockup"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </section>

          {/* RIGHT SECTION: FUNCTIONAL PROGRESS TRACKER (7 COLS) */}
          <section className="lg:col-span-7 space-y-6 animate-fade-in" id="tracker-section">
            
            {/* Realtime Stats Header Cards */}
            <div className="grid grid-cols-3 gap-4">
              
              {/* Daily Progress Ring/Percentage */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col justify-between hover:border-pink-500/20 transition-all group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-display font-medium text-slate-400">Day Progress</span>
                  <div className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400 group-hover:scale-110 transition-transform">
                    <TrendingUp size={14} />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-display font-bold text-white tracking-tight">{completionPercentage}%</span>
                    <span className="text-xs font-mono text-slate-400">done</span>
                  </div>
                  {/* Small progress meter indicator line */}
                  <div className="w-full h-1 bg-slate-800 rounded-full mt-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full transition-all duration-500" 
                      style={{ width: `${completionPercentage}%` }} 
                    />
                  </div>
                </div>
              </div>

              {/* Tasks Met */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col justify-between hover:border-violet-500/20 transition-all group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-display font-medium text-slate-400">Daily Volume</span>
                  <div className="p-1.5 rounded-lg bg-violet-500/10 text-violet-400 group-hover:scale-110 transition-transform">
                    <CheckSquare size={14} />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-display font-bold text-white tracking-tight">{completedTasks}</span>
                    <span className="text-xs font-mono text-slate-400">/ {totalTasks} habits</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-3 font-mono">
                    {totalTasks - completedTasks} remaining today
                  </p>
                </div>
              </div>

              {/* Streak Keeper */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col justify-between hover:border-cyan-500/20 transition-all group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-display font-medium text-slate-400">Peak Streak</span>
                  <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
                    <Flame size={14} className="animate-pulse" />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-display font-bold text-white tracking-tight">{maxStreak}</span>
                    <span className="text-xs font-mono text-slate-400">days</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-3 font-mono">
                    Keep momentum going!
                  </p>
                </div>
              </div>

            </div>

            {/* Interactive Daily Progress Tracker Area */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6" id="progress-tracker-card">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
                <div>
                  <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="text-violet-400" size={20} />
                    <span>My Daily Habits</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">Toggle completed habits, add custom items, and watch your metrics soar</p>
                </div>

                {/* Filter Widgets */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono font-semibold uppercase text-slate-500 mr-1">Status:</span>
                  {(['all', 'pending', 'completed'] as FilterType[]).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveStatusFilter(filter)}
                      className={`text-[10px] font-mono px-2 py-1 rounded transition capitalize ${activeStatusFilter === filter ? 'bg-pink-500/20 text-pink-400 border border-pink-500/30' : 'bg-slate-950 text-slate-400 hover:text-white border border-transparent'}`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                <button
                  onClick={() => setActiveCategoryFilter('all')}
                  className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-xl border transition shrink-0 ${activeCategoryFilter === 'all' ? 'bg-white text-slate-900 border-white font-semibold' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'}`}
                >
                  <Layers size={12} />
                  <span>All Categories</span>
                </button>
                {(['mind', 'body', 'craft', 'routine'] as Task['category'][]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategoryFilter(cat)}
                    className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-xl border transition shrink-0 capitalize ${activeCategoryFilter === cat ? 'bg-slate-800 text-white border-slate-700 font-semibold' : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'}`}
                  >
                    {getCategoryIcon(cat, 12)}
                    <span>{cat}</span>
                  </button>
                ))}
              </div>

              {/* Add New Task Form */}
              <form onSubmit={handleAddTask} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
                  <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="E.g., Practice web designs, stretch, code in Typescript..."
                    className="flex-1 bg-slate-900 text-sm border border-slate-800 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500/50 transition"
                    id="new-habit-input"
                  />
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white font-medium text-sm px-5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shrink-0 transition active:scale-95 shadow-lg shadow-pink-500/10 cursor-pointer"
                    id="add-habit-btn"
                  >
                    <Plus size={16} />
                    <span>Add Habit</span>
                  </button>
                </div>

                {/* Task Config Attributes */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-800/20 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-medium">Category:</span>
                    <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                      {(['mind', 'body', 'craft', 'routine'] as Task['category'][]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setNewTaskCategory(cat)}
                          className={`px-2 py-1 rounded-md text-[10px] capitalize transition font-medium flex items-center gap-1 ${newTaskCategory === cat ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                          {getCategoryIcon(cat, 10)}
                          <span>{cat}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-medium">Load:</span>
                    <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                      {(['easy', 'medium', 'hard'] as Task['difficulty'][]).map((diff) => (
                        <button
                          key={diff}
                          type="button"
                          onClick={() => setNewTaskDifficulty(diff)}
                          className={`px-2 py-1 rounded-md text-[10px] capitalize transition font-medium ${newTaskDifficulty === diff ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}
                        >
                          {diff}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </form>

              {/* Task List */}
              <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {filteredTasks.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-12 bg-slate-950/20 border border-dashed border-slate-800 rounded-xl"
                    >
                      <Layers className="mx-auto text-slate-600 mb-2" size={24} />
                      <p className="text-sm font-display text-slate-400 font-semibold">No habits found</p>
                      <p className="text-xs text-slate-500 mt-1">Try relaxing filters or add your first task above!</p>
                    </motion.div>
                  ) : (
                    filteredTasks.map((task) => {
                      const catColor = getCategoryColor(task.category);
                      return (
                        <motion.div
                          key={task.id}
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${task.completed ? 'bg-slate-950/30 border-slate-900 text-slate-400' : 'bg-slate-900/50 border-slate-800 hover:border-slate-700 text-slate-200'}`}
                          id={`task-item-${task.id}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {/* Checkbox Trigger */}
                            <button
                              type="button"
                              onClick={() => handleToggleComplete(task.id)}
                              className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all ${task.completed ? 'bg-gradient-to-br from-violet-500 to-pink-500 border-transparent text-white' : 'border-slate-700 hover:border-pink-500/50 bg-slate-950'}`}
                              id={`checkbox-btn-${task.id}`}
                            >
                              {task.completed && <Check size={14} className="stroke-[3]" />}
                            </button>

                            {/* Habit details */}
                            <div className="min-w-0">
                              <p className={`text-sm font-medium leading-tight truncate ${task.completed ? 'line-through text-slate-500 font-normal' : 'text-slate-100'}`}>
                                {task.text}
                              </p>
                              
                              <div className="flex items-center gap-2 mt-1.5">
                                {/* Category Badge */}
                                <span className={`flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border ${catColor}`}>
                                  {getCategoryIcon(task.category, 8)}
                                  <span>{task.category}</span>
                                </span>

                                {/* Difficulty Badge */}
                                <span className="text-[9px] font-mono bg-slate-950 border border-slate-800 text-slate-400 px-1 py-0.2 rounded uppercase">
                                  {task.difficulty}
                                </span>

                                {/* Current Streak */}
                                {task.streak > 0 && (
                                  <span className="flex items-center gap-0.5 text-[9px] font-mono text-pink-400 bg-pink-500/5 px-1 py-0.2 rounded font-semibold border border-pink-500/10">
                                    <Flame size={10} className="text-pink-500 fill-pink-500" />
                                    <span>{task.streak}d streak</span>
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Action Items */}
                          <button
                            onClick={() => handleDeleteTask(task.id)}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-500/5 transition shrink-0"
                            title="Delete habit"
                            id={`delete-btn-${task.id}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </motion.div>
                      );
                    })
                  )}
                </AnimatePresence>
              </div>

            </div>

            {/* Design System Stats & Corporate Usage */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl" id="system-metadata-card">
              <h2 className="text-base font-display font-bold text-white mb-2 flex items-center gap-2">
                <Info className="text-cyan-400" size={18} />
                <span>Branding Package Deployment Guide</span>
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                The modern style designed for this web app is built with extreme portability. Follow the instructions below to export the graphics configuration parameters into your production web assets or mobile wrappers:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[9px] font-mono text-pink-400 uppercase tracking-wider font-semibold block mb-1">Tailwind Configuration</span>
                  <p className="text-[10px] text-slate-300 font-mono leading-relaxed bg-slate-900 p-2 rounded select-all border border-slate-850">
                    {`theme: {\n  extend: {\n    colors: {\n      brandViolet: '#8B5CF6',\n      brandPink: '#EC4899',\n      brandCyan: '#06B6D4'\n    }\n  }\n}`}
                  </p>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider font-semibold block mb-1">Web Icon Placement</span>
                  <p className="text-[10px] text-slate-300 font-mono leading-relaxed bg-slate-900 p-2 rounded select-all border border-slate-850">
                    {`<link rel="icon"\n  type="image/jpeg"\n  href="${logoPath}" />`}
                  </p>
                </div>
              </div>
            </div>

          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/60 py-8 text-center text-xs text-slate-500 mt-12" id="footer">
        <p className="font-display">Daily Progress Tracker Design Suite</p>
        <p className="mt-1 font-mono text-[10px]">© 2026 Daily Progress Tracker. Standard MIT License.</p>
      </footer>
    </div>
  );
}
