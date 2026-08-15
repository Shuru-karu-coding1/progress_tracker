import { useState, useMemo } from 'react';
import { Task, CategoryFilterValue, StatusFilter, SortOption } from '../types';

export interface UseFilterReturn {
  activeCategory: CategoryFilterValue;
  activeStatus: StatusFilter;
  searchQuery: string;
  sortOption: SortOption;
  setCategory: (category: CategoryFilterValue) => void;
  setStatus: (status: StatusFilter) => void;
  setSearchQuery: (query: string) => void;
  setSortOption: (sort: SortOption) => void;
  filteredTasks: Task[];
  hasActiveFilters: boolean;
  clearFilters: () => void;
}

const difficultyWeight: Record<Task['difficulty'], number> = {
  hard: 3,
  medium: 2,
  easy: 1,
};

export function useFilter(tasks: Task[]): UseFilterReturn {
  const [activeCategory, setCategory] = useState<CategoryFilterValue>('all');
  const [activeStatus, setStatus] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('default');

  const hasActiveFilters = useMemo(() => {
    return (
      activeCategory !== 'all' ||
      activeStatus !== 'all' ||
      searchQuery.trim().length > 0 ||
      sortOption !== 'default'
    );
  }, [activeCategory, activeStatus, searchQuery, sortOption]);

  const clearFilters = () => {
    setCategory('all');
    setStatus('all');
    setSearchQuery('');
    setSortOption('default');
  };

  const filteredTasks = useMemo(() => {
    // 1. Filter by status (Archived vs Active daily tasks)
    let result = tasks.filter(task => {
      if (activeStatus === 'archived') {
        return !!task.archived;
      }
      // Non-archived tasks for all, pending, completed views
      if (task.archived) return false;

      if (activeStatus === 'completed') return task.completed;
      if (activeStatus === 'pending') return !task.completed;
      return true;
    });

    // 2. Filter by category
    if (activeCategory !== 'all') {
      result = result.filter(task => task.category === activeCategory);
    }

    // 3. Filter by search query
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      result = result.filter(task => task.text.toLowerCase().includes(query));
    }

    // 4. Sort
    if (sortOption !== 'default') {
      result = [...result].sort((a, b) => {
        switch (sortOption) {
          case 'recent': {
            const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return timeB - timeA;
          }
          case 'alphabetical':
            return a.text.localeCompare(b.text);
          case 'difficulty':
            return difficultyWeight[b.difficulty] - difficultyWeight[a.difficulty];
          case 'streak':
            return b.streak - a.streak;
          default:
            return 0;
        }
      });
    }

    return result;
  }, [tasks, activeCategory, activeStatus, searchQuery, sortOption]);

  return {
    activeCategory,
    activeStatus,
    searchQuery,
    sortOption,
    setCategory,
    setStatus,
    setSearchQuery,
    setSortOption,
    filteredTasks,
    hasActiveFilters,
    clearFilters,
  };
}
