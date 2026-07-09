export interface Task {
  id: string;
  text: string;
  category: 'mind' | 'body' | 'craft' | 'routine';
  completed: boolean;
  streak: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export type CategoryType = 'all' | 'mind' | 'body' | 'craft' | 'routine';
export type FilterType = 'all' | 'pending' | 'completed';

export interface BrandingColor {
  name: string;
  role: string;
  hex: string;
  className: string;
}
