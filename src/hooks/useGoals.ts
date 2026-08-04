import { useState, useEffect } from 'react';
import { Goal, ProgressLog, GoalStats, GoalCategory } from '../types';
import { SAMPLE_GOALS, SAMPLE_LOGS } from '../utils/sampleData';

const GOALS_STORAGE_KEY = 'pt_goals_v1';
const LOGS_STORAGE_KEY = 'pt_logs_v1';

export function useGoals() {
  // Load goals from local storage or sample data
  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem(GOALS_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved goals', e);
      }
    }
    return SAMPLE_GOALS;
  });

  // Load progress logs from local storage or sample data
  const [logs, setLogs] = useState<ProgressLog[]>(() => {
    const saved = localStorage.getItem(LOGS_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved logs', e);
      }
    }
    return SAMPLE_LOGS;
  });

  // Persist goals to local storage whenever changed
  useEffect(() => {
    try {
      localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(goals));
    } catch (e) {
      console.warn('Unable to persist goals to local storage', e);
    }
  }, [goals]);

  // Persist logs to local storage whenever changed
  useEffect(() => {
    try {
      localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs));
    } catch (e) {
      console.warn('Unable to persist logs to local storage', e);
    }
  }, [logs]);

  // Add a new goal
  const addGoal = (newGoalData: Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newGoal: Goal = {
      ...newGoalData,
      id: `goal-${Date.now()}`,
      createdAt: now,
      updatedAt: now
    };

    setGoals(prev => [newGoal, ...prev]);

    // If initial progress > 0, log an initial progress entry
    if (newGoal.currentValue > 0) {
      const initialLog: ProgressLog = {
        id: `log-${Date.now()}`,
        goalId: newGoal.id,
        changeAmount: newGoal.currentValue,
        newValue: newGoal.currentValue,
        note: 'Initial progress logged upon creation',
        timestamp: now
      };
      setLogs(prev => [initialLog, ...prev]);
    }
    return newGoal;
  };

  // Edit existing goal details
  const updateGoal = (id: string, updatedFields: Partial<Omit<Goal, 'id' | 'createdAt'>>) => {
    const now = new Date().toISOString();
    setGoals(prev =>
      prev.map(g => {
        if (g.id === id) {
          const updated = { ...g, ...updatedFields, updatedAt: now };
          // Auto check if completed
          if (updated.currentValue >= updated.targetValue && updated.status === 'active') {
            updated.status = 'completed';
          }
          return updated;
        }
        return g;
      })
    );
  };

  // Delete a goal and all associated logs
  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
    setLogs(prev => prev.filter(l => l.goalId !== id));
  };

  // Log a progress update (add/subtract value with optional note)
  const logProgress = (goalId: string, changeAmount: number, note?: string, timestamp?: string) => {
    const targetGoal = goals.find(g => g.id === goalId);
    if (!targetGoal) return;

    const newCurrentValue = Math.max(0, targetGoal.currentValue + changeAmount);
    const now = timestamp || new Date().toISOString();

    const newLog: ProgressLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      goalId,
      changeAmount,
      newValue: newCurrentValue,
      note,
      timestamp: now
    };

    setLogs(prev => [newLog, ...prev]);

    // Update parent goal current value, updatedAt timestamp, and auto complete if target reached
    setGoals(prev =>
      prev.map(g => {
        if (g.id === goalId) {
          const isNowCompleted = newCurrentValue >= g.targetValue;
          return {
            ...g,
            currentValue: newCurrentValue,
            updatedAt: now,
            status: isNowCompleted && g.status === 'active' ? 'completed' : g.status
          };
        }
        return g;
      })
    );

    return newLog;
  };

  // Delete a single progress log entry
  const deleteLog = (logId: string) => {
    const logToDelete = logs.find(l => l.id === logId);
    if (!logToDelete) return;

    // Filter out log
    setLogs(prev => prev.filter(l => l.id !== logId));

    // Recalculate goal current value
    const goalId = logToDelete.goalId;
    setGoals(prev =>
      prev.map(g => {
        if (g.id === goalId) {
          const newCurrentValue = Math.max(0, g.currentValue - logToDelete.changeAmount);
          return {
            ...g,
            currentValue: newCurrentValue,
            updatedAt: new Date().toISOString()
          };
        }
        return g;
      })
    );
  };

  // Toggle goal status between active, completed, archived
  const setGoalStatus = (goalId: string, status: Goal['status']) => {
    setGoals(prev =>
      prev.map(g => (g.id === goalId ? { ...g, status, updatedAt: new Date().toISOString() } : g))
    );
  };

  // Import whole goals & logs state
  const importData = (newGoals: Goal[], newLogs: ProgressLog[]) => {
    setGoals(newGoals);
    setLogs(newLogs);
  };

  // Reset to initial sample data
  const resetToSampleData = () => {
    setGoals(SAMPLE_GOALS);
    setLogs(SAMPLE_LOGS);
  };

  // Clear all data
  const clearAllData = () => {
    setGoals([]);
    setLogs([]);
  };

  // Calculate high level aggregate statistics
  const activeGoals = goals.filter(g => g.status === 'active');
  const completedGoals = goals.filter(g => g.status === 'completed');
  const archivedGoals = goals.filter(g => g.status === 'archived');

  const todayStr = new Date().toISOString().split('T')[0];
  const totalLogsToday = logs.filter(l => l.timestamp.startsWith(todayStr)).length;

  const totalActivePctSum = activeGoals.reduce((sum, g) => {
    const pct = g.targetValue > 0 ? (g.currentValue / g.targetValue) * 100 : 0;
    return sum + Math.min(pct, 100);
  }, 0);

  const overallProgressPercent =
    activeGoals.length > 0 ? Math.round((totalActivePctSum / activeGoals.length) * 10) / 10 : 0;

  const stats: GoalStats = {
    totalGoals: goals.length,
    activeGoals: activeGoals.length,
    completedGoals: completedGoals.length,
    archivedGoals: archivedGoals.length,
    overallProgressPercent,
    totalLogsToday
  };

  return {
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
    resetToSampleData,
    clearAllData
  };
}
