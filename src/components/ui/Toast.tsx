import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastData {
  id: string;
  message: string;
  type?: ToastType;
}

interface ToastItemProps {
  toast: ToastData;
  onDismiss: (id: string) => void;
}

const typeConfig: Record<ToastType, { icon: React.ReactNode; classes: string }> = {
  success: {
    icon: <CheckCircle2 size={15} />,
    classes: 'text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30 bg-white dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
  },
  error: {
    icon: <AlertCircle size={15} />,
    classes: 'text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30 bg-white dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
  },
  info: {
    icon: <Info size={15} />,
    classes: 'text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-500/30 bg-white dark:bg-slate-900/95 text-slate-900 dark:text-slate-100',
  },
};

const ToastItem: React.FC<ToastItemProps> = ({ toast, onDismiss }) => {
  const config = typeConfig[toast.type ?? 'info'];

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.94 }}
      transition={{ duration: 0.22, type: 'spring', stiffness: 400, damping: 28 }}
      role="status"
      aria-live="polite"
      className={[
        'flex items-center gap-3 px-4 py-3 rounded-xl border',
        'shadow-lg shadow-slate-900/10 dark:shadow-black/30 backdrop-blur-md text-sm font-semibold',
        config.classes,
      ].join(' ')}
    >
      <span className="shrink-0">{config.icon}</span>
      <span className="flex-1">{toast.message}</span>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="shrink-0 p-0.5 rounded text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
      >
        <X size={13} />
      </button>
    </motion.div>
  );
};

interface ToastContainerProps {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div
      aria-label="Notifications"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 w-72 max-w-[calc(100vw-3rem)]"
    >
      <AnimatePresence mode="sync">
        {toasts.map(toast => (
          <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
};

export interface UseToastReturn {
  toasts: ToastData[];
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

export function useToast(): UseToastReturn {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = (message: string, type: ToastType = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return { toasts, addToast, removeToast };
}
