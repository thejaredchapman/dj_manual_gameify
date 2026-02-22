export interface LessonStep {
  title: string;
  content: string;
  image?: string;
  highlightParts?: string[];
  tips?: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  category: string;
  xp: number;
  steps: LessonStep[];
  quiz?: QuizQuestion[];
}

export interface UserProgress {
  level: number;
  xp: number;
  totalScore: number;
  completedLessons: number[];
  lessonScores: { [key: number]: number };
  achievements: string[];
  timeSpent: number;
}

export interface Rank {
  name: string;
  minXP: number;
  icon: string;
}

export const RANKS: Rank[] = [
  { name: 'Bedroom DJ', minXP: 0, icon: '🎧' },
  { name: 'Opening Act', minXP: 1000, icon: '🎤' },
  { name: 'Club Regular', minXP: 2500, icon: '🎵' },
  { name: 'Resident DJ', minXP: 5000, icon: '🎹' },
  { name: 'Headliner', minXP: 8000, icon: '⭐' },
  { name: 'Festival Star', minXP: 12000, icon: '🌟' },
  { name: 'DJ Legend', minXP: 15000, icon: '👑' },
];

export const ACHIEVEMENTS = [
  { id: 'first-steps', name: 'First Steps', description: 'Complete your first lesson', icon: '🎯' },
  { id: 'beat-master', name: 'Beat Master', description: 'Complete beatmatching basics', icon: '🥁' },
  { id: 'smooth-operator', name: 'Smooth Operator', description: 'Complete your first transition', icon: '🎚️' },
  { id: 'fx-wizard', name: 'FX Wizard', description: 'Complete the Effects & FX lesson', icon: '✨' },
  { id: 'creative-dj', name: 'Creative DJ', description: 'Complete all Creative Techniques lessons', icon: '🎨' },
  { id: 'halfway-there', name: 'Halfway There', description: 'Complete 6 lessons', icon: '🏔️' },
  { id: 'dj-legend', name: 'DJ Legend', description: 'Complete all lessons', icon: '👑' },
];

export const ACCENT_COLORS = [
  { name: 'Neon Pink', primary: '#ff00ff', light: '#ff66ff', rgb: '255, 0, 255' },
  { name: 'Electric Purple', primary: '#8b5cf6', light: '#a78bfa', rgb: '139, 92, 246' },
  { name: 'Cyber Blue', primary: '#00d4ff', light: '#66e0ff', rgb: '0, 212, 255' },
  { name: 'Laser Green', primary: '#00ff88', light: '#66ffaa', rgb: '0, 255, 136' },
  { name: 'Fire Orange', primary: '#ff6b00', light: '#ff9500', rgb: '255, 107, 0' },
  { name: 'Blood Red', primary: '#ff0055', light: '#ff4488', rgb: '255, 0, 85' },
  { name: 'Teal Wave', primary: '#00ffcc', light: '#66ffdd', rgb: '0, 255, 204' },
  { name: 'Deep Indigo', primary: '#6366f1', light: '#818cf8', rgb: '99, 102, 241' },
];
