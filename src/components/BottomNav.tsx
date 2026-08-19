import React from 'react';
import { ActiveView, UserProfile } from '../types';

interface BottomNavProps {
  currentView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  user?: UserProfile;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate, user }) => {
  const allTabs: { id: ActiveView; label: string; icon: string; teacherOnly?: boolean }[] = [
    { id: 'accueil', label: 'Accueil', icon: 'home' },
    { id: 'projet-details', label: 'Projets', icon: 'folder_open' },
    { id: 'assistant-intelligent', label: 'IA', icon: 'smart_toy' },
    { id: 'tableau-de-bord-enseignant', label: 'Enseignant', icon: 'dashboard', teacherOnly: true },
    { id: 'profil-eleve', label: 'Profil', icon: 'person' },
  ];

  const tabs = allTabs.filter(tab => !tab.teacherOnly || user?.role === 'teacher');

  const isTabActive = (tabId: ActiveView) => {
    if (tabId === 'accueil' && currentView === 'accueil') return true;
    if (tabId === 'projet-details' && (currentView === 'projet-details' || currentView.startsWith('lecon'))) return true;
    if (tabId === 'assistant-intelligent' && currentView === 'assistant-intelligent') return true;
    if (tabId === 'tableau-de-bord-enseignant' && currentView === 'tableau-de-bord-enseignant') return true;
    if (tabId === 'profil-eleve' && currentView === 'profil-eleve') return true;
    return false;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#f6fafa]/95 backdrop-blur-xl border-t border-[#dfe3e3]/60 shadow-[0_-1px_8px_rgba(0,0,0,0.04)]">
      <div className="max-w-2xl mx-auto flex justify-around items-center h-16 px-2">
        {tabs.map((tab) => {
          const active = isTabActive(tab.id);
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-all duration-200 ${
                active
                  ? 'text-[#00666e] font-bold scale-105'
                  : 'text-[#586373] hover:text-[#00666e]'
              }`}
            >
              <span className={`material-symbols-outlined text-[22px] ${active ? 'ms-fill' : ''}`}>
                {tab.icon}
              </span>
              <span className="font-label text-[11px] uppercase tracking-wider font-semibold">
                {tab.label}
              </span>
              {active && (
                <span className="w-1.5 h-1.5 bg-[#00666e] rounded-full mt-0.5"></span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
