import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sparkles, CheckCircle2, Flame, Trophy } from 'lucide-react';
import { TaskStats } from '../../types';

interface HeroProgressProps {
  stats: TaskStats;
}

export const HeroProgress: React.FC<HeroProgressProps> = ({ stats }) => {
  const { completionPercentage, completed, total, maxStreak } = stats;
  const containerRef = useRef<HTMLDivElement>(null);

  // ── Mouse Pointer Parallax (Spatial 3D Tilt) ──────────────────────────────
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2.5, 2.5]), { stiffness: 200, damping: 25 });
  const moveX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 25 });
  const moveY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined') {
      if (
        window.matchMedia('(pointer: coarse)').matches ||
        window.matchMedia('(hover: none)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
    }

    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Contextual motivation message
  let motivationMessage = "Set your intentions for today.";
  let badgeText = "DAILY FOCUS";
  let badgeIcon = <Sparkles size={13} className="text-emerald-600 dark:text-emerald-400" />;

  if (total > 0) {
    if (completionPercentage === 100) {
      motivationMessage = "Perfect score achieved! Outstanding consistency.";
      badgeText = "PERFECT DAY";
      badgeIcon = <Trophy size={13} className="text-amber-600 dark:text-amber-400" />;
    } else if (completionPercentage >= 70) {
      motivationMessage = "Outstanding momentum! You're almost there.";
      badgeText = "PEAK MOMENTUM";
      badgeIcon = <Flame size={13} className="text-amber-600 dark:text-amber-400" />;
    } else if (completionPercentage >= 40) {
      motivationMessage = "Making strong progress step by step.";
      badgeText = "IN PROGRESS";
      badgeIcon = <CheckCircle2 size={13} className="text-emerald-600 dark:text-emerald-400" />;
    } else if (completed > 0) {
      motivationMessage = "Great start! Keep pushing forward.";
    }
  }

  // SVG Ring Calculations (4 Spatial Layers)
  const radius = 64;
  const strokeWidth = 11;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionPercentage / 100) * circumference;

  return (
    <motion.section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Today's progress overview"
      style={{
        rotateX,
        rotateY,
        x: moveX,
        y: moveY,
        transformStyle: 'preserve-3d',
      }}
      className="surface-hero p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-xl relative overflow-hidden transition-shadow duration-300"
    >
      {/* Layer 1: Radial Ambient Glow Backdrop (Restrained glow in light mode) */}
      <div
        className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none transition-all duration-700 ${
          completionPercentage === 100
            ? 'bg-amber-500/10 dark:bg-gradient-to-br dark:from-amber-500/15 dark:via-amber-500/5 dark:to-transparent'
            : 'bg-emerald-500/8 dark:bg-gradient-to-br dark:from-emerald-500/15 dark:via-emerald-500/5 dark:to-transparent'
        }`}
        aria-hidden
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left Content */}
        <div className="space-y-4 max-w-xl text-center md:text-left">
          <motion.div
            layout
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-semibold tracking-wide transition-colors ${
              completionPercentage === 100
                ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300'
                : 'bg-emerald-50 dark:bg-slate-900/80 border-emerald-200/80 dark:border-slate-800 text-emerald-800 dark:text-slate-300'
            }`}
          >
            {badgeIcon}
            <span>{badgeText}</span>
          </motion.div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Today's Progress
            </h2>
            <div className="flex items-baseline justify-center md:justify-start gap-3">
              {/* Primary Visual Hero Percentage Number - High Contrast Navy in Light Mode */}
              <motion.span
                key={completionPercentage}
                initial={{ scale: 0.95, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-hero-number text-slate-900 dark:text-white font-extrabold tracking-tight"
              >
                {completionPercentage}%
              </motion.span>
              {/* Clean Supporting Text */}
              <span className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-semibold">
                {completed} of {total} habits
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
            "{motivationMessage}"
          </p>

          {/* Streak Callout */}
          {maxStreak > 0 && (
            <div className="pt-1 flex items-center justify-center md:justify-start gap-2">
              <span className="text-xs font-semibold text-amber-800 dark:text-amber-400/95 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-sm">
                <Flame size={14} className="text-amber-600 dark:text-amber-400 fill-amber-500/30 dark:fill-amber-400" />
                <span>Peak streak: {maxStreak} days active</span>
              </span>
            </div>
          )}
        </div>

        {/* Right Multi-Layered SVG Progress Ring */}
        <div className="relative shrink-0 flex items-center justify-center p-2">
          {/* Layer Glow */}
          <div
            className={`absolute inset-0 rounded-full blur-2xl transition-all duration-700 pointer-events-none ${
              completionPercentage === 100 ? 'bg-amber-500/10 dark:bg-amber-500/20' : 'bg-emerald-500/10 dark:bg-emerald-500/18'
            }`}
            style={{ opacity: completionPercentage > 0 ? (completionPercentage / 100) * 0.6 : 0.05 }}
          />

          <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
            <svg
              className="w-full h-full transform -rotate-90 drop-shadow-sm"
              viewBox="0 0 160 160"
            >
              <defs>
                {/* Emerald Gradient */}
                <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>

                {/* Gold Gradient */}
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#D97706" />
                </linearGradient>

                {/* Glow Filter */}
                <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Layer 1: Deep Outer & Inner Track Lines */}
              <circle
                cx="80"
                cy="80"
                r={radius + 6}
                fill="none"
                className="stroke-slate-200/60 dark:stroke-white/5"
                strokeWidth="1"
              />
              <circle
                cx="80"
                cy="80"
                r={radius - 7}
                fill="none"
                className="stroke-slate-200/60 dark:stroke-white/5"
                strokeWidth="1"
              />

              {/* Layer 2: Deep Background Track Ring */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                className="stroke-slate-200 dark:stroke-white/10"
                strokeWidth={strokeWidth}
              />

              {/* Layer 3: Main Animated Progress Ring */}
              <motion.circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={completionPercentage === 100 ? 'url(#goldGradient)' : 'url(#emeraldGradient)'}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                filter="url(#ringGlow)"
              />

              {/* Layer 4: Highlight Arc */}
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.35)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={`${circumference * 0.15} ${circumference * 0.85}`}
                strokeDashoffset={-circumference * 0.1}
                pointerEvents="none"
              />
            </svg>

            {/* Inner Ring Center Metric Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <motion.span
                key={completed}
                initial={{ scale: 0.9, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight"
              >
                {completed}<span className="text-slate-400 dark:text-slate-500 font-medium text-lg sm:text-xl">/{total}</span>
              </motion.span>
              <span className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5 font-bold">
                Done
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
