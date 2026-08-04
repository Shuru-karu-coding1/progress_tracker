import { Goal, ProgressLog } from '../types';

const now = new Date();
const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000).toISOString();
const daysFuture = (days: number) => {
  const d = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  return d.toISOString().split('T')[0];
};

export const SAMPLE_GOALS: Goal[] = [
  {
    id: 'goal-1',
    title: 'Read "Dune" & Sci-Fi Classics',
    description: 'Complete reading target of 600 pages before the upcoming film premiere.',
    targetValue: 600,
    currentValue: 420,
    unit: 'pages',
    category: 'Learning & Reading',
    deadline: daysFuture(15),
    status: 'active',
    createdAt: daysAgo(30),
    updatedAt: daysAgo(1),
    color: '#6366f1' // Indigo
  },
  {
    id: 'goal-2',
    title: 'Marathon Training Run',
    description: 'Accumulate 150 km of total running distance for endurance conditioning.',
    targetValue: 150,
    currentValue: 85,
    unit: 'km',
    category: 'Health & Fitness',
    deadline: daysFuture(25),
    status: 'active',
    createdAt: daysAgo(40),
    updatedAt: daysAgo(2),
    color: '#10b981' // Emerald
  },
  {
    id: 'goal-3',
    title: 'Emergency Savings Fund',
    description: 'Build a rainy day reserve target of $5,000.',
    targetValue: 5000,
    currentValue: 1250,
    unit: '$',
    category: 'Finance',
    deadline: daysFuture(90),
    status: 'active',
    createdAt: daysAgo(60),
    updatedAt: daysAgo(4),
    color: '#f59e0b' // Amber
  },
  {
    id: 'goal-4',
    title: 'React & TypeScript Mastery',
    description: 'Solve 30 full-stack algorithmic & UI challenges.',
    targetValue: 30,
    currentValue: 30,
    unit: 'tasks',
    category: 'Career & Skills',
    deadline: daysFuture(5),
    status: 'completed',
    createdAt: daysAgo(50),
    updatedAt: daysAgo(3),
    color: '#ec4899' // Pink
  }
];

export const SAMPLE_LOGS: ProgressLog[] = [
  // Goal 1 Logs
  {
    id: 'log-1-1',
    goalId: 'goal-1',
    changeAmount: 100,
    newValue: 100,
    note: 'Started Chapter 1-5, hooked on Arrakis lore!',
    timestamp: daysAgo(25)
  },
  {
    id: 'log-1-2',
    goalId: 'goal-1',
    changeAmount: 150,
    newValue: 250,
    note: 'Weekend reading marathon during thunderstorm.',
    timestamp: daysAgo(14)
  },
  {
    id: 'log-1-3',
    goalId: 'goal-1',
    changeAmount: 120,
    newValue: 370,
    note: 'Read Paul\'s test of humanity section.',
    timestamp: daysAgo(5)
  },
  {
    id: 'log-1-4',
    goalId: 'goal-1',
    changeAmount: 50,
    newValue: 420,
    note: 'Late night reading session.',
    timestamp: daysAgo(1)
  },

  // Goal 2 Logs
  {
    id: 'log-2-1',
    goalId: 'goal-2',
    changeAmount: 10,
    newValue: 10,
    note: 'Easy morning warmup 10k run.',
    timestamp: daysAgo(35)
  },
  {
    id: 'log-2-2',
    goalId: 'goal-2',
    changeAmount: 25,
    newValue: 35,
    note: 'Long weekend trail run in the park.',
    timestamp: daysAgo(20)
  },
  {
    id: 'log-2-3',
    goalId: 'goal-2',
    changeAmount: 30,
    newValue: 65,
    note: 'Intervals & hill sprints session.',
    timestamp: daysAgo(10)
  },
  {
    id: 'log-2-4',
    goalId: 'goal-2',
    changeAmount: 20,
    newValue: 85,
    note: 'Smooth 20km steady pace run.',
    timestamp: daysAgo(2)
  },

  // Goal 3 Logs
  {
    id: 'log-3-1',
    goalId: 'goal-3',
    changeAmount: 500,
    newValue: 500,
    note: 'Initial deposit from monthly paycheck.',
    timestamp: daysAgo(55)
  },
  {
    id: 'log-3-2',
    goalId: 'goal-3',
    changeAmount: 750,
    newValue: 1250,
    note: 'Transferred freelance project payout.',
    timestamp: daysAgo(4)
  },

  // Goal 4 Logs
  {
    id: 'log-4-1',
    goalId: 'goal-4',
    changeAmount: 10,
    newValue: 10,
    note: 'Completed basic hook practice modules.',
    timestamp: daysAgo(45)
  },
  {
    id: 'log-4-2',
    goalId: 'goal-4',
    changeAmount: 10,
    newValue: 20,
    note: 'Built mini state management projects.',
    timestamp: daysAgo(20)
  },
  {
    id: 'log-4-3',
    goalId: 'goal-4',
    changeAmount: 10,
    newValue: 30,
    note: 'Completed full dashboard project! Goal achieved!',
    timestamp: daysAgo(3)
  }
];
