export interface Task {
  id: string;          // uuid v4
  text: string;
  done: boolean;
  createdAt: string;   // ISO date string
}

export interface DayData {
  tasks: Task[];
}

export interface WeekData {
  weekKey: string;     // e.g. "2026-W24"
  focus: string;       // weekly focus goal
  reward: string;      // reward for completing the week
  affirmation: string; // motivational quote
  days: {
    monday: DayData;
    tuesday: DayData;
    wednesday: DayData;
    thursday: DayData;
    friday: DayData;
    saturday: DayData;
    sunday: DayData;
  };
}

export interface Habit {
  id: string;
  name: string;
  color: string;       // hex color e.g. "#f472b6"
  emoji: string;       // optional emoji icon
  logs: Record<string, boolean>;  // key: "2026-06-15", value: true/false
  createdAt: string;
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'system' | 'forest' | 'blossom' | 'dark-forest' | 'dark-blossom';
  colorScheme: 'default' | 'monochrome' | 'green';
  accentColor: string;    // hex
  fontSize: 'sm' | 'md' | 'lg';
  weekStartsOn: 0 | 1;   // 0 = Sunday, 1 = Monday
  displayName: string;
}

export interface WeekTickData {
  version: '1.0';
  settings: UserSettings;
  weeks: Record<string, WeekData>;   // key = weekKey
  habits: Habit[];
}

export const DEFAULT_DATA: WeekTickData = {
  version: '1.0',
  settings: {
    theme: 'system',
    colorScheme: 'default',
    accentColor: '#4f46e5',
    fontSize: 'md',
    weekStartsOn: 1,
    displayName: '',
  },
  weeks: {},
  habits: [],
};
