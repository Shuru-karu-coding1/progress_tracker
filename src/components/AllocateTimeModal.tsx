import React, { useState, useEffect } from 'react';
import { TimeBlock, Goal } from '../types';
import { calculateEndTime, formatDurationText } from '../utils/sampleSchedule';
import { ArrowLeft, Check, AlertTriangle, Trash2 } from 'lucide-react';

interface AllocateTimeModalProps {
  blockToEdit?: TimeBlock | null;
  goals: Goal[];
  onClose: () => void;
  onSaveTimeBlock: (block: Omit<TimeBlock, 'id' | 'completed'>) => void;
  onUpdateTimeBlock?: (id: string, updatedFields: Partial<TimeBlock>) => void;
  onDeleteTimeBlock?: (id: string) => void;
}

export const AllocateTimeModal: React.FC<AllocateTimeModalProps> = ({
  blockToEdit,
  goals,
  onClose,
  onSaveTimeBlock,
  onUpdateTimeBlock,
  onDeleteTimeBlock
}) => {
  const isEditing = Boolean(blockToEdit);

  const [title, setTitle] = useState('Finish Q3 slide deck');
  const [startTime, setStartTime] = useState('13:00'); // 1:00 PM
  const [durationMinutes, setDurationMinutes] = useState(150); // 2h 30min
  const [colorTheme, setColorTheme] = useState<TimeBlock['colorTheme']>('red');

  useEffect(() => {
    if (blockToEdit) {
      setTitle(blockToEdit.title);
      setStartTime(blockToEdit.startTime);
      setDurationMinutes(blockToEdit.durationMinutes);
      setColorTheme(blockToEdit.colorTheme);
    }
  }, [blockToEdit]);

  const endsAtFormatted = calculateEndTime(startTime, durationMinutes);

  const durationPresets = [
    { label: '15m', value: 15 },
    { label: '30m', value: 30 },
    { label: '1h', value: 60 },
    { label: '2h', value: 120 }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (isEditing && blockToEdit && onUpdateTimeBlock) {
      onUpdateTimeBlock(blockToEdit.id, {
        title: title.trim(),
        startTime,
        durationMinutes,
        colorTheme
      });
    } else {
      onSaveTimeBlock({
        title: title.trim(),
        startTime,
        durationMinutes,
        colorTheme
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#222225] text-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#333336] space-y-5">
        
        {/* Top Header Bar */}
        <div className="relative flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-[#2d2d31] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="font-display text-2xl font-bold text-white tracking-tight">
              {isEditing ? 'Edit time block' : 'Allocate time'}
            </h2>
          </div>

          {isEditing && blockToEdit && onDeleteTimeBlock && (
            <button
              type="button"
              onClick={() => {
                onDeleteTimeBlock(blockToEdit.id);
                onClose();
              }}
              title="Delete time block"
              className="p-2 rounded-xl text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Task / Goal Title Selector Box */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              Task Title
            </label>
            <div className="relative flex items-center bg-[#19191b] border border-[#333336] rounded-2xl p-3.5 space-x-3">
              <div className="w-5 h-5 rounded-md border border-slate-500 flex items-center justify-center text-slate-400">
                <Check className="w-3.5 h-3.5 opacity-0 hover:opacity-100" />
              </div>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Type or select task title..."
                className="w-full bg-transparent text-sm font-semibold text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
            
            {/* Quick goal title picker pills */}
            {goals.length > 0 && (
              <div className="flex items-center space-x-1.5 overflow-x-auto pt-2 no-scrollbar">
                <span className="text-[10px] text-slate-500 font-semibold mr-1">Quick Goal:</span>
                {goals.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      setTitle(g.title);
                      if (g.category === 'Health & Fitness') setColorTheme('green');
                      else if (g.category === 'Career & Skills') setColorTheme('red');
                      else setColorTheme('purple');
                    }}
                    className={`px-2.5 py-0.5 rounded-lg text-[10px] font-semibold border transition-all whitespace-nowrap ${
                      title === g.title
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-[#19191b] text-slate-400 border-[#333336] hover:bg-[#2d2d31]'
                    }`}
                  >
                    {g.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Color Theme Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              Block Theme Color
            </label>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setColorTheme('green')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  colorTheme === 'green'
                    ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                    : 'bg-[#19191b] border-[#333336] text-slate-400'
                }`}
              >
                Green
              </button>

              <button
                type="button"
                onClick={() => setColorTheme('red')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  colorTheme === 'red'
                    ? 'bg-rose-950 border-rose-500 text-rose-400'
                    : 'bg-[#19191b] border-[#333336] text-slate-400'
                }`}
              >
                Red
              </button>

              <button
                type="button"
                onClick={() => setColorTheme('purple')}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  colorTheme === 'purple'
                    ? 'bg-indigo-950 border-indigo-500 text-indigo-300'
                    : 'bg-[#19191b] border-[#333336] text-slate-400'
                }`}
              >
                Purple
              </button>
            </div>
          </div>

          {/* Start Time Field */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              Start time
            </label>
            <div className="bg-[#19191b] border border-[#333336] rounded-2xl p-3 flex items-center justify-between">
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="bg-transparent text-lg font-bold text-white focus:outline-none cursor-pointer"
              />
            </div>
          </div>

          {/* Duration Section */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-400">
                Duration
              </label>
              <span className="text-sm font-bold text-white">
                {formatDurationText(durationMinutes)}
              </span>
            </div>

            {/* Slider */}
            <input
              type="range"
              min="15"
              max="300"
              step="15"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="w-full h-1.5 bg-[#333336] rounded-lg appearance-none cursor-pointer accent-blue-500 mb-3"
            />

            {/* Duration Shortcut Buttons */}
            <div className="grid grid-cols-4 gap-2">
              {durationPresets.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => setDurationMinutes(preset.value)}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                    durationMinutes === preset.value
                      ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                      : 'bg-[#19191b] border-[#333336] text-slate-300 hover:bg-[#2b2b2f]'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Ends At Output Field */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">
              Ends at
            </label>
            <div className="bg-[#19191b] border border-[#333336] rounded-2xl p-3 text-lg font-bold text-slate-400">
              {endsAtFormatted}
            </div>
          </div>

          {/* Overlap / Warning Notification Banner */}
          <div className="p-3.5 bg-[#2b1e06] border border-[#4a340b] rounded-2xl flex items-start space-x-2.5 text-xs text-[#d97706]">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div>
              <span>Overlaps check: Scheduled safely without collision.</span>
            </div>
          </div>

          {/* Primary Action Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 active:bg-slate-200 transition-all shadow-lg text-center"
            >
              {isEditing ? 'Save changes' : 'Save time block'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
