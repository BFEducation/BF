import { UserProfile, UserScoreRecord } from '../types';

const USERS_STORAGE_KEY = 'bf_education_saved_users';
const CURRENT_USER_ID_KEY = 'bf_education_active_user_id';

export function getUserKey(firstName: string, lastName: string, role: string = 'student'): string {
  const cleanFirst = firstName.trim().toLowerCase();
  const cleanLast = lastName.trim().toLowerCase();
  return `${role}_${cleanFirst}_${cleanLast}`;
}

export function getAllSavedUsers(): Record<string, UserProfile> {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load saved users', e);
    return {};
  }
}

export function saveUserProfile(user: UserProfile): void {
  try {
    if (!user.firstName) return;
    const users = getAllSavedUsers();
    const key = user.id || getUserKey(user.firstName, user.lastName, user.role);
    const updatedUser: UserProfile = { ...user, id: key };
    users[key] = updatedUser;
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    localStorage.setItem(CURRENT_USER_ID_KEY, key);
  } catch (e) {
    console.error('Failed to save user profile', e);
  }
}

export function loadUserProfile(
  firstName: string,
  lastName: string,
  role: 'student' | 'teacher' = 'student',
  gender: 'boy' | 'girl' = 'boy'
): UserProfile {
  const key = getUserKey(firstName, lastName, role);
  const users = getAllSavedUsers();
  const now = new Date().toISOString();

  if (users[key]) {
    // Return existing profile with accumulated progress, updating gender & login time
    const existing = users[key];
    const updated: UserProfile = {
      ...existing,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      role,
      gender: gender || existing.gender || 'boy',
      lastLoginDate: now,
      loginCount: (existing.loginCount || 0) + 1,
    };
    saveUserProfile(updated);
    return updated;
  }

  // Create a brand new user profile
  const newUser: UserProfile = {
    id: key,
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    role,
    gender,
    level: 1,
    xp: 20,
    nextLevelXp: 100,
    streakDays: 1,
    badgesCount: 1,
    language: 'fr',
    registeredAt: now,
    lastLoginDate: now,
    loginCount: 1,
    completedExercisesCount: 0,
    scoresHistory: [],
  };

  saveUserProfile(newUser);
  return newUser;
}

export function recordExerciseResult(
  userId: string,
  lessonTitle: string,
  score: number,
  maxScore: number
): void {
  try {
    const users = getAllSavedUsers();
    const user = users[userId];
    if (!user) return;

    const newRecord: UserScoreRecord = {
      id: `score_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      lessonTitle,
      score,
      maxScore,
      date: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const xpGained = Math.round((score / Math.max(1, maxScore)) * 30);
    const updatedXp = user.xp + xpGained;
    const newLevel = Math.floor(updatedXp / 100) + 1;

    const updatedUser: UserProfile = {
      ...user,
      xp: updatedXp,
      level: newLevel,
      nextLevelXp: newLevel * 100,
      completedExercisesCount: (user.completedExercisesCount || 0) + 1,
      scoresHistory: [newRecord, ...(user.scoresHistory || [])],
    };

    saveUserProfile(updatedUser);
  } catch (e) {
    console.error('Failed to record exercise result', e);
  }
}

export function seedSampleStudentsIfEmpty(): UserProfile[] {
  const users = getAllSavedUsers();
  const existingStudents = Object.values(users).filter((u) => u.role === 'student');

  if (existingStudents.length > 0) {
    return existingStudents;
  }

  // Seed realistic sample students so teacher dashboard has data to display if no real student logged in yet
  const sampleStudents: UserProfile[] = [
    {
      id: 'student_yassine_amrani',
      firstName: 'Yassine',
      lastName: 'Amrani',
      role: 'student',
      gender: 'boy',
      level: 3,
      xp: 280,
      nextLevelXp: 300,
      streakDays: 5,
      badgesCount: 4,
      language: 'fr',
      registeredAt: new Date(Date.now() - 86400000 * 4).toISOString(),
      lastLoginDate: new Date().toISOString(),
      loginCount: 8,
      completedExercisesCount: 12,
      scoresHistory: [
        { id: '1', lessonTitle: 'Vocabulaire : Adjectifs de description', score: 18, maxScore: 20, date: 'Aujourd\'hui 10:15' },
        { id: '2', lessonTitle: 'Quiz : Les Océans & Écosystèmes', score: 16, maxScore: 20, date: 'Hier 14:30' },
      ],
    },
    {
      id: 'student_amira_benali',
      firstName: 'Amira',
      lastName: 'Benali',
      role: 'student',
      gender: 'girl',
      level: 4,
      xp: 390,
      nextLevelXp: 400,
      streakDays: 7,
      badgesCount: 6,
      language: 'fr',
      registeredAt: new Date(Date.now() - 86400000 * 6).toISOString(),
      lastLoginDate: new Date(Date.now() - 3600000 * 2).toISOString(),
      loginCount: 14,
      completedExercisesCount: 18,
      scoresHistory: [
        { id: '3', lessonTitle: 'Texte à trous : Écologie', score: 20, maxScore: 20, date: 'Aujourd\'hui 09:00' },
        { id: '4', lessonTitle: 'Mots fléchés : BEM 4ème AM', score: 19, maxScore: 20, date: 'Aujourd\'hui 08:45' },
      ],
    },
    {
      id: 'student_karim_mansouri',
      firstName: 'Karim',
      lastName: 'Mansouri',
      role: 'student',
      gender: 'boy',
      level: 1,
      xp: 40,
      nextLevelXp: 100,
      streakDays: 1,
      badgesCount: 1,
      language: 'fr',
      registeredAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      lastLoginDate: new Date(Date.now() - 86400000).toISOString(),
      loginCount: 2,
      completedExercisesCount: 3,
      scoresHistory: [
        { id: '5', lessonTitle: 'Quiz : Les Océans & Écosystèmes', score: 8, maxScore: 20, date: 'Hier 16:20' },
      ],
    },
    {
      id: 'student_lina_kaddour',
      firstName: 'Lina',
      lastName: 'Kaddour',
      role: 'student',
      gender: 'girl',
      level: 2,
      xp: 150,
      nextLevelXp: 200,
      streakDays: 3,
      badgesCount: 3,
      language: 'fr',
      registeredAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      lastLoginDate: new Date(Date.now() - 3600000 * 5).toISOString(),
      loginCount: 5,
      completedExercisesCount: 7,
      scoresHistory: [
        { id: '6', lessonTitle: 'Vocabulaire : Adjectifs', score: 14, maxScore: 20, date: 'Hier 11:10' },
      ],
    },
  ];

  sampleStudents.forEach((st) => {
    saveUserProfile(st);
  });

  return sampleStudents;
}

export function getActiveUserFromStorage(): UserProfile | null {
  try {
    const activeKey = localStorage.getItem(CURRENT_USER_ID_KEY);
    if (!activeKey) return null;
    const users = getAllSavedUsers();
    return users[activeKey] || null;
  } catch (e) {
    return null;
  }
}

export function clearActiveUserSession(): void {
  try {
    localStorage.removeItem(CURRENT_USER_ID_KEY);
  } catch (e) {
    console.error('Failed to clear active session', e);
  }
}

export function clearAllUserData(): void {
  try {
    localStorage.removeItem(USERS_STORAGE_KEY);
    localStorage.removeItem(CURRENT_USER_ID_KEY);
  } catch (e) {
    console.error('Failed to clear all user data', e);
  }
}

