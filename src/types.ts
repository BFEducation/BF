export type NavigationTab = 
  | 'accueil' 
  | 'mes-projets' 
  | 'assistant-intelligent' 
  | 'tableau-de-bord-enseignant' 
  | 'profil-eleve';

export type ActiveView = 
  | 'login'
  | 'accueil'
  | 'projet-details'
  | 'lecon-vocabulaire'
  | 'lecon-quiz'
  | 'lecon-texte-a-trous'
  | 'lecon-mot-fleche'
  | 'assistant-intelligent'
  | 'tableau-de-bord-enseignant'
  | 'profil-eleve';

export interface UserScoreRecord {
  id: string;
  lessonTitle: string;
  score: number;
  maxScore: number;
  date: string;
}

export interface UserProfile {
  id?: string;
  firstName: string;
  lastName: string;
  gender?: 'boy' | 'girl';
  role: 'student' | 'teacher';
  level: number;
  xp: number;
  nextLevelXp: number;
  streakDays: number;
  badgesCount: number;
  language: 'fr' | 'ar';
  lastLoginDate?: string;
  registeredAt?: string;
  loginCount?: number;
  completedExercisesCount?: number;
  scoresHistory?: UserScoreRecord[];
}

export interface ProjectCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  bgColor: string;
  targetView?: ActiveView;
}

export interface Project {
  id: string;
  code: string;
  title: string;
  titleAr?: string;
  unlocked: boolean;
  progressPercent: number;
  icon: string;
  bgImage?: string;
  categories: ProjectCategory[];
}

export interface AdjectiveCard {
  id: string;
  wordFr: string;
  wordAr: string;
  icon: string;
  phonetic?: string;
}

export interface LocationCard {
  id: string;
  wordFr: string;
  wordAr: string;
  icon: string;
}

export interface QuizOption {
  id: string;
  label: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  explanation: string;
  subject: string;
}

export interface WordSearchGrid {
  grid: string[][];
  wordsToFind: { id: string; word: string; found: boolean }[];
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time?: string;
  quiz?: {
    question: string;
    options: { key: string; text: string; isCorrect?: boolean }[];
  };
}

export interface StudentResult {
  id: string;
  studentName: string;
  initials: string;
  subject: string;
  score: number;
  maxScore: number;
  date: string;
  statusColor: string;
}
