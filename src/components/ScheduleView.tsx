import React from 'react';
import { TimeBlock } from '../types';
import { SMSConfig } from '../utils/smsService';
import { formatTimeDisplay, calculateEndTime, formatDurationText } from '../utils/sampleSchedule';
import { Plus, CheckSquare, Square, Edit2, BellRing, Volume2, Smartphone } from 'lucide-react';

interface ScheduleViewProps {
  blocks: TimeBlock[];
  onToggleComplete: (id: string) => void;
  onOpenAllocateModal: () => void;
  onEditBlock: (block: TimeBlock) => void;
  notificationPermission: NotificationPermission;
  onRequestPermission: () => void;
  onSendTestNotification: () => void;
  smsConfig: SMSConfig;
  onOpenSMSModal: () => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  blocks,
  onToggleComplete,
  onOpenAllocateModal,
  onEditBlock,
  notificationPermission,
  onRequestPermission,
  onSendTestNotification,
  smsConfig,
  onOpenSMSModal
}) => {
  // Compute total allocated duration
  const totalAllocatedMins = blocks.reduce((sum, b) => sum + b.durationMinutes, 0);
  const plannedMins = 480; // 8 hours planned
  const allocatedPct = Math.min(100, (totalAllocatedMins / plannedMins) * 100);

  const getThemeStyles = (colorTheme: TimeBlock['colorTheme']) => {
    switch (colorTheme) {
      case 'green':
        return {
          bg: 'bg-[#0f2812]/90 hover:bg-[#133517]',
          border: 'border-l-4 border-emerald-500',
          title: 'text-emerald-400 font-semibold',
          sub: 'text-emerald-500/80',
          check: 'text-emerald-400'
        };
      case 'red':
        return {
          bg: 'bg-[#371116]/90 hover:bg-[#45161c]',
          border: 'border-l-4 border-rose-500',
          title: 'text-rose-400 font-semibold',
          sub: 'text-rose-400/80',
          check: 'text-rose-400'
        };
      case 'purple':
      case 'indigo':
      default:
        return {
          bg: 'bg-[#1a1738]/90 hover:bg-[#221f47]',
          border: 'border-l-4 border-indigo-500',
          title: 'text-indigo-300 font-semibold',
          sub: 'text-indigo-400/80',
          check: 'text-indigo-400'
        };
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-[#1c1c1e] text-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-[#2c2c2e] space-y-6">
      
      {/* Header Bar */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-display text-3xl font-extrabold text-white tracking-tight">
            Today's schedule
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenSMSModal}
              className="p-2.5 rounded-xl bg-[#2c2c2e] hover:bg-[#3a3a3c] text-indigo-400 hover:text-indigo-300 transition-colors flex items-center space-x-1"
              title="Configure Mobile Phone Number for SMS Alerts"
            >
              <Smartphone className="w-5 h-5" />
            </button>
            <button
              onClick={onOpenAllocateModal}
              className="p-2.5 rounded-xl bg-[#2c2c2e] hover:bg-[#3a3a3c] text-slate-300 hover:text-white transition-colors flex items-center space-x-1"
              title="Allocate time block"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Subtitle */}
        <p className="text-sm font-medium text-slate-400 mb-3">
          {formatDurationText(totalAllocatedMins)} allocated of 8h planned
        </p>

        {/* Blue / Dark Progress Track */}
        <div className="w-full h-1.5 bg-[#2c2c2e] rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-500"
            style={{ width: `${allocatedPct}%` }}
          />
        </div>
      </div>

      {/* Mobile & Web Notification Alert Bar */}
      <div className="p-4 bg-[#27272a] rounded-2xl border border-[#3f3f46] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center flex-shrink-0">
            <BellRing className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center space-x-1.5 flex-wrap gap-1">
              <span>Task Start Alerts</span>
              {notificationPermission === 'granted' ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Browser Active
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  Web Permission Required
                </span>
              )}

              {smsConfig.enabled && smsConfig.phoneNumber ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center">
                  <Smartphone className="w-3 h-3 mr-1" />
                  SMS: {smsConfig.phoneNumber}
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-700 text-slate-400">
                  SMS Disabled
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Receive sound chimes, web alerts & SMS text messages to your phone number
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-wrap gap-1">
          <button
            onClick={onOpenSMSModal}
            className="px-3 py-1.5 rounded-xl text-xs font-bold text-indigo-300 bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-800 transition-all flex items-center space-x-1 whitespace-nowrap"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile SMS</span>
          </button>

          {notificationPermission !== 'granted' ? (
            <button
              onClick={onRequestPermission}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 transition-all whitespace-nowrap"
            >
              Enable Web Alerts
            </button>
          ) : (
            <button
              onClick={onSendTestNotification}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#3f3f46] hover:bg-[#52525b] text-slate-200 transition-all flex items-center space-x-1.5 whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Test Chime</span>
            </button>
          )}
        </div>
      </div>

      {/* Schedule Items Timeline */}
      <div className="space-y-4">
        {blocks.map((block) => {
          const theme = getThemeStyles(block.colorTheme);
          const startFormatted = formatTimeDisplay(block.startTime);
          const endFormatted = calculateEndTime(block.startTime, block.durationMinutes);
          const durationFormatted = formatDurationText(block.durationMinutes);

          // Short time text for left timeline column
          const timeShort = startFormatted.replace(/ AM| PM/g, '');

          return (
            <div key={block.id} className="flex items-center space-x-4 group">
              
              {/* Left Timeline Time Marker */}
              <div className="w-12 text-right text-xs font-semibold text-slate-400 flex-shrink-0">
                {timeShort}
              </div>

              {/* Schedule Card Block */}
              <div
                className={`flex-1 ${theme.bg} ${theme.border} rounded-2xl p-4 flex items-center justify-between transition-all duration-200 transform group-hover:scale-[1.01]`}
              >
                <div
                  onClick={() => onToggleComplete(block.id)}
                  className="flex items-center space-x-3.5 flex-1 cursor-pointer"
                >
                  
                  {/* Checkbox Icon */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleComplete(block.id);
                    }}
                    className={`transition-colors ${theme.check}`}
                  >
                    {block.completed ? (
                      <CheckSquare className="w-5 h-5" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-500 hover:text-slate-300" />
                    )}
                  </button>

                  {/* Title and Time/Duration Subtitle */}
                  <div>
                    <h3 className={`text-base ${theme.title} ${block.completed ? 'line-through opacity-80' : ''}`}>
                      {block.title}
                    </h3>
                    <p className={`text-xs font-medium ${theme.sub} mt-0.5`}>
                      {startFormatted} - {endFormatted} · {durationFormatted}
                    </p>
                  </div>
                </div>

                {/* Edit Button */}
                <button
                  type="button"
                  onClick={() => onEditBlock(block)}
                  title="Edit task time or details"
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-black/30 transition-all ml-2"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
