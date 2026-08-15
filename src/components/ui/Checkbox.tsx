import React from 'react';
import { Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  id?: string;
  'aria-label'?: string;
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  id,
  'aria-label': ariaLabel,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={ariaLabel ?? (checked ? 'Mark as incomplete' : 'Mark as complete')}
      id={id}
      onClick={onChange}
      disabled={disabled}
      className={[
        'w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0',
        'transition-all duration-150 cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        checked
          ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 border-transparent text-white shadow-md shadow-emerald-500/25'
          : 'border-slate-700 hover:border-emerald-500/60 bg-slate-950/80',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <AnimatePresence initial={false} mode="wait">
        {checked && (
          <motion.span
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.12, type: 'spring', stiffness: 500, damping: 25 }}
          >
            <Check size={13} strokeWidth={3} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
};
