import React, { useState } from 'react';
import { Goal, ProgressLog } from '../types';
import { formatDate, formatShortDate, formatNumber } from '../utils/formatters';
import { TrendingUp, Calendar } from 'lucide-react';

interface ProgressChartProps {
  goal: Goal;
  logs: ProgressLog[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ goal, logs }) => {
  const [hoveredPoint, setHoveredPoint] = useState<{
    x: number;
    y: number;
    val: number;
    date: string;
    note?: string;
  } | null>(null);

  // Filter logs for this goal and sort chronologically
  const goalLogs = logs
    .filter(l => l.goalId === goal.id)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  if (goalLogs.length === 0) {
    return (
      <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-8 text-center border border-slate-200/80 dark:border-slate-800">
        <TrendingUp className="w-8 h-8 mx-auto text-slate-400 mb-2" />
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No progress updates logged yet</p>
        <p className="text-xs text-slate-400 mt-1">Log updates to see your progress chart over time!</p>
      </div>
    );
  }

  // Construct dataset points
  // Start with initial state (createdAt, 0 or initial)
  const chartPoints: Array<{ date: string; value: number; note?: string }> = [
    {
      date: goal.createdAt,
      value: goalLogs.length > 0 ? Math.max(0, goalLogs[0].newValue - goalLogs[0].changeAmount) : 0,
      note: 'Goal created'
    },
    ...goalLogs.map(l => ({
      date: l.timestamp,
      value: l.newValue,
      note: l.note
    }))
  ];

  // SVG Chart Dimensions
  const width = 600;
  const height = 220;
  const paddingX = 40;
  const paddingY = 30;

  const maxVal = Math.max(goal.targetValue, ...chartPoints.map(p => p.value));
  const minVal = 0;

  // Coordinate mappers
  const getX = (index: number) => {
    if (chartPoints.length === 1) return width / 2;
    return paddingX + (index / (chartPoints.length - 1)) * (width - paddingX * 2);
  };

  const getY = (val: number) => {
    const range = maxVal - minVal || 1;
    return height - paddingY - ((val - minVal) / range) * (height - paddingY * 2);
  };

  // Generate SVG path commands
  const pathD = chartPoints.reduce((acc, pt, idx) => {
    const x = getX(idx);
    const y = getY(pt.value);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  // Fill path for gradient background below line
  const areaD = pathD
    ? `${pathD} L ${getX(chartPoints.length - 1)} ${height - paddingY} L ${getX(0)} ${height - paddingY} Z`
    : '';

  // Target goal horizontal line position
  const targetY = getY(goal.targetValue);

  return (
    <div className="bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 space-y-3">
      
      {/* Chart Title and Legend */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-indigo-500" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Progress Trajectory
          </h4>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />
            <span className="text-slate-600 dark:text-slate-400">Current</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-3 h-0.5 border-t-2 border-dashed border-emerald-500 inline-block" />
            <span className="text-slate-600 dark:text-slate-400">Target ({formatNumber(goal.targetValue)})</span>
          </div>
        </div>
      </div>

      {/* SVG Canvas Container */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
        >
          <defs>
            <linearGradient id={`gradient-${goal.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line
            x1={paddingX}
            y1={height - paddingY}
            x2={width - paddingX}
            y2={height - paddingY}
            stroke="currentColor"
            className="text-slate-200 dark:text-slate-700"
            strokeWidth="1"
          />

          {/* Target value dashed line */}
          {targetY >= paddingY && targetY <= height - paddingY && (
            <line
              x1={paddingX}
              y1={targetY}
              x2={width - paddingX}
              y2={targetY}
              stroke="#10b981"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          )}

          {/* Gradient area */}
          <path d={areaD} fill={`url(#gradient-${goal.id})`} />

          {/* Line path */}
          <path
            d={pathD}
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Data Points */}
          {chartPoints.map((pt, idx) => {
            const x = getX(idx);
            const y = getY(pt.value);
            const isHovered = hoveredPoint?.x === x && hoveredPoint?.y === y;

            return (
              <g key={idx} className="cursor-pointer">
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? '6' : '4'}
                  fill="#ffffff"
                  stroke="#6366f1"
                  strokeWidth="2.5"
                  className="transition-all duration-150"
                  onMouseEnter={() =>
                    setHoveredPoint({ x, y, val: pt.value, date: pt.date, note: pt.note })
                  }
                  onMouseLeave={() => setHoveredPoint(null)}
                />
              </g>
            );
          })}
        </svg>

        {/* Dynamic Hover Tooltip */}
        {hoveredPoint && (
          <div
            className="absolute z-20 pointer-events-none bg-slate-900 text-white text-xs rounded-xl p-2.5 shadow-xl border border-slate-700 -translate-x-1/2 -translate-y-full mb-2"
            style={{
              left: `${(hoveredPoint.x / width) * 100}%`,
              top: `${(hoveredPoint.y / height) * 100}%`
            }}
          >
            <div className="font-bold text-indigo-300">
              {formatNumber(hoveredPoint.val)} {goal.unit}
            </div>
            <div className="text-[10px] text-slate-400 flex items-center mt-0.5">
              <Calendar className="w-3 h-3 mr-1" />
              {formatDate(hoveredPoint.date)}
            </div>
            {hoveredPoint.note && (
              <div className="text-[11px] text-slate-200 mt-1 italic border-t border-slate-800 pt-1 line-clamp-2">
                "{hoveredPoint.note}"
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};
