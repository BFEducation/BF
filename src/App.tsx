import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActiveView, UserProfile } from './types';
import { INITIAL_USER } from './data/appData';
import { 
  loadUserProfile, 
  saveUserProfile, 
  getActiveUserFromStorage, 
  clearActiveUserSession 
} from './lib/userStorage';
import { playClickSound } from './lib/soundEffects';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { LoginView } from './views/LoginView';
import { HomeView } from './views/HomeView';
import { ProjectDetailsView } from './views/ProjectDetailsView';
import { VocabularyLessonView } from './views/VocabularyLessonView';
import { QuizLessonView } from './views/QuizLessonView';
import { TexteATrousView } from './views/TexteATrousView';
import { WordSearchView } from './views/WordSearchView';
import { AiAssistantView } from './views/AiAssistantView';
import { StudentProfileView } from './views/StudentProfileView';
import { TeacherDashboardView } from './views/TeacherDashboardView';

const FALLBACK_EMPTY_USER: UserProfile = {
  id: '',
  firstName: '',
  lastName: '',
  role: 'student',
  gender: 'boy',
  level: 1,
  xp: 0,
  nextLevelXp: 100,
  streakDays: 1,
  badgesCount: 0,
  language: 'fr'
};

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(() => {
    return getActiveUserFromStorage();
  });

  const [currentView, setCurrentView] = useState<ActiveView>(() => {
    const active = getActiveUserFromStorage();
    return active ? 'accueil' : 'login';
  });

  const [viewHistory, setViewHistory] = useState<ActiveView[]>(() => {
    const active = getActiveUserFromStorage();
    return [active ? 'accueil' : 'login'];
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // Global click sound effect listener
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactiveEl = target.closest('button, a, [role="button"], input[type="submit"], input[type="button"]');
      if (interactiveEl) {
        playClickSound();
      }
    };

    window.addEventListener('click', handleGlobalClick, { capture: true });
    return () => {
      window.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Persist user changes automatically
  React.useEffect(() => {
    if (user && user.firstName) {
      saveUserProfile(user);
    }
  }, [user]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  const handleNavigate = (newView: ActiveView) => {
    if (newView === currentView) return;
    setViewHistory((prev) => [...prev, newView]);
    setCurrentView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (viewHistory.length > 1) {
      const newHistory = [...viewHistory];
      newHistory.pop();
      const prevView = newHistory[newHistory.length - 1];
      setViewHistory(newHistory);
      setCurrentView(prevView);
    } else {
      setCurrentView(user ? 'accueil' : 'login');
    }
  };

  const handleLogin = (
    firstName: string, 
    lastName: string, 
    role: 'student' | 'teacher' = 'student',
    gender: 'boy' | 'girl' = 'boy'
  ) => {
    const loaded = loadUserProfile(firstName, lastName, role, gender);
    setUser(loaded);
    setCurrentView('accueil');
    setViewHistory(['accueil']);
  };

  const handleLogout = () => {
    clearActiveUserSession();
    setUser(null);
    setCurrentView('login');
    setViewHistory(['login']);
  };

  // View title helper for Header
  const getHeaderTitle = (view: ActiveView): string => {
    switch (view) {
      case 'accueil':
        return 'BF Education';
      case 'projet-details':
        return "Projet 01 - Découvrir l'Algérie";
      case 'lecon-vocabulaire':
        return 'Vocabulaire';
      case 'lecon-quiz':
        return 'Quiz Océans';
      case 'lecon-texte-a-trous':
        return "Texte à Trous - L'Algérie";
      case 'lecon-mot-fleche':
        return 'Mots Mêlés';
      case 'assistant-intelligent':
        return 'Bout de Ficelle AI';
      case 'tableau-de-bord-enseignant':
        return 'Espace Enseignant';
      case 'profil-eleve':
        return 'Profil Élève';
      default:
        return 'BF Education';
    }
  };

  const currentUser = user || FALLBACK_EMPTY_USER;

  if (currentView === 'login' || !user) {
    return <LoginView user={currentUser} onLogin={handleLogin} />;
  }

  const showHeaderBack = currentView !== 'accueil' && viewHistory.length > 1;

  return (
    <div className="min-h-screen bg-[#f6fafa] text-[#181c1d] flex flex-col font-['Montserrat',sans-serif] selection:bg-[#00666e] selection:text-white">
      {/* Top Header */}
      <Header
        currentView={currentView}
        title={getHeaderTitle(currentView)}
        user={currentUser}
        showBack={showHeaderBack}
        onBack={handleBack}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        isDarkMode={isDarkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      {/* Main View Area with Motion Transitions */}
      <main className="flex-1 w-full max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full"
          >
            {currentView === 'accueil' && (
              <HomeView user={currentUser} onNavigate={handleNavigate} />
            )}
            {currentView === 'projet-details' && (
              <ProjectDetailsView onNavigate={handleNavigate} />
            )}
            {currentView === 'lecon-vocabulaire' && (
              <VocabularyLessonView onNavigate={handleNavigate} />
            )}
            {currentView === 'lecon-quiz' && (
              <QuizLessonView onNavigate={handleNavigate} />
            )}
            {currentView === 'lecon-texte-a-trous' && (
              <TexteATrousView onNavigate={handleNavigate} />
            )}
            {currentView === 'lecon-mot-fleche' && (
              <WordSearchView onNavigate={handleNavigate} />
            )}
            {currentView === 'assistant-intelligent' && (
              <AiAssistantView />
            )}
            {currentView === 'tableau-de-bord-enseignant' && (
              currentUser.role === 'teacher' ? (
                <TeacherDashboardView onLogout={handleLogout} />
              ) : (
                <div className="p-6 text-center flex flex-col items-center justify-center min-h-[60vh] gap-4">
                  <div className="w-20 h-20 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl">lock</span>
                  </div>
                  <h2 className="text-xl font-bold font-display text-[#181c1d]">Espace Enseignant Réservé</h2>
                  <p className="text-sm text-[#586373] max-w-sm" dir="rtl">
                    صفحة الأستاذ محجوبة بالنسبة للتلاميذ. هذه الصفحة متاحة فقط عند تسجيل الدخول كأستاذ.
                  </p>
                  <div className="flex gap-3 mt-2">
                    <button
                      onClick={() => handleNavigate('accueil')}
                      className="px-5 py-2.5 rounded-xl bg-[#dfe3e3] font-semibold text-sm hover:bg-[#c1c7c8] transition"
                    >
                      Retour à l'accueil
                    </button>
                    <button
                      onClick={() => handleNavigate('login')}
                      className="px-5 py-2.5 rounded-xl bg-[#00666e] text-white font-semibold text-sm hover:bg-[#00818b] transition"
                    >
                      Connexion Enseignant
                    </button>
                  </div>
                </div>
              )
            )}
            {currentView === 'profil-eleve' && (
              <StudentProfileView
                user={currentUser}
                onSwitchRole={(newRole) => setUser((u) => u ? ({ ...u, role: newRole }) : null)}
                onLogout={handleLogout}
                isDarkMode={isDarkMode}
                onToggleDarkMode={toggleDarkMode}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentView={currentView} onNavigate={handleNavigate} user={currentUser} />
    </div>
  );
}
