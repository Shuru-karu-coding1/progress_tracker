import { TimeBlock } from '../types';

export const INITIAL_SCHEDULE_BLOCKS: TimeBlock[] = [
  {
    id: 'block-1',
    title: 'Morning run',
    startTime: '07:00',
    durationMinutes: 30,
    completed: true,
    colorTheme: 'green'
  },
  {
    id: 'block-2',
    title: 'Read 20 pages',
    startTime: '09:30',
    durationMinutes: 30,
    completed: true,
    colorTheme: 'green'
  },
  {
    id: 'block-3',
    title: 'Finish Q3 slide deck',
    startTime: '13:00',
    durationMinutes: 150, // 2h 30m
    completed: true,
    colorTheme: 'red'
  },
  {
    id: 'block-4',
    title: 'Meditate',
    startTime: '18:00',
    durationMinutes: 10,
    completed: false,
    colorTheme: 'purple'
  },
  {
    id: 'block-5',
    title: 'Journal',
    startTime: '21:00',
    durationMinutes: 15,
    completed: false,
    colorTheme: 'purple'
  }
];

export function formatTimeDisplay(time24: string): string {
  const [hours, minutes] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 === 0 ? 12 : hours % 12;
  const displayMinutes = minutes.toString().padStart(2, '0');
  return `${displayHours}:${displayMinutes} ${period}`;
}

export function calculateEndTime(startTime24: string, durationMinutes: number): string {
  const [hours, minutes] = startTime24.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes + durationMinutes;
  const endHours = Math.floor(totalMinutes / 60) % 24;
  const endMins = totalMinutes % 60;
  const strHours = endHours.toString().padStart(2, '0');
  const strMins = endMins.toString().padStart(2, '0');
  return formatTimeDisplay(`${strHours}:${strMins}`);
}

export function formatDurationText(mins: number): string {
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  if (remainingMins === 0) return `${hrs}h`;
  return `${hrs}h ${remainingMins}min`;
}
