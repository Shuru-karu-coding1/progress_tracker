import React from 'react';
import { Calendar, LayoutGrid, Plus, Smartphone } from 'lucide-react';

interface BottomNavProps {
  activeView: 'schedule' | 'goals';
  onViewChange: (view: 'schedule' | 'goals') => void;
  onOpenNewGoalModal: () => void;
  onOpenSMSModal: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeView,
  onViewChange,
  onOpenNewGoalModal,
  onOpenSMSModal
}) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/90 dark:bg-[#1c1c1e]/95 backdrop-blur-lg border-t border-slate-200 dark:border-[#2c2c2e] pb-safe safe-area-bottom">
      <div className="flex items-end justify-around px-2 pt-1.5 pb-1.5">

        {/* Schedule Tab */}
        <button
          onClick={() => onViewChange('schedule')}
          className={`flex flex-col items-center justify-center w-14 py-1 rounded-xl transition-colors ${
            activeView === 'schedule'
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Schedule</span>
        </button>

        {/* New Goal - Center Action */}
        <button
          onClick={onOpenNewGoalModal}
          className="flex flex-col items-center justify-center -mt-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 active:scale-95 transition-transform">
            <Plus className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">New</span>
        </button>

        {/* Goals Tab */}
        <button
          onClick={() => onViewChange('goals')}
          className={`flex flex-col items-center justify-center w-14 py-1 rounded-xl transition-colors ${
            activeView === 'goals'
              ? 'text-indigo-600 dark:text-indigo-400'
              : 'text-slate-400 dark:text-slate-500'
          }`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Goals</span>
        </button>

        {/* SMS Settings Tab */}
        <button
          onClick={onOpenSMSModal}
          className="flex flex-col items-center justify-center w-14 py-1 rounded-xl text-slate-400 dark:text-slate-500 transition-colors"
        >
          <Smartphone className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Alerts</span>
        </button>

      </div>
    </nav>
  );
};
