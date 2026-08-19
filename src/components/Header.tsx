import React from 'react';
import { ActiveView, UserProfile } from '../types';
import { getStudentAvatar } from '../data/appData';
import { BfLogo } from './BfLogo';

interface HeaderProps {
  currentView: ActiveView;
  title: string;
  user?: UserProfile;
  showBack?: boolean;
  onBack?: () => void;
  onNavigate: (view: ActiveView) => void;
  onLogout?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  title,
  user,
  showBack = false,
  onBack,
  onNavigate,
  onLogout,
  isDarkMode = false,
  onToggleDarkMode
}) => {
  const avatarUrl = getStudentAvatar(user);
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#f6fafa]/90 backdrop-blur-xl border-b border-[#dfe3e3]/50 shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-16 px-4 max-w-2xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {showBack && onBack ? (
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#dfe3e3]/60 text-[#3e494a] transition-colors active:scale-95"
              aria-label="Retour"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
          ) : null}

          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('accueil')}>
            <BfLogo className="h-9 w-auto" />
            <span className="font-label text-lg font-bold text-[#00666e] tracking-tight">
              {title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Dark Mode Toggle Button */}
          {onToggleDarkMode && (
            <button
              onClick={onToggleDarkMode}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 active:scale-90 ${
                isDarkMode
                  ? 'bg-amber-400/20 text-amber-300 hover:bg-amber-400/30 ring-1 ring-amber-400/40'
                  : 'text-[#3e494a] hover:bg-[#dfe3e3]/60'
              }`}
              title={isDarkMode ? 'الوضع العادي (Passer en mode clair)' : 'الوضع الداكن (Passer en mode sombre)'}
              aria-label="Changer le thème"
            >
              <span className={`material-symbols-outlined text-[22px] transition-transform duration-300 ${isDarkMode ? 'rotate-[360deg] text-amber-400 ms-fill' : ''}`}>
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
          )}

          <button 
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#3e494a] hover:bg-[#dfe3e3]/50 transition-colors relative"
            aria-label="Notifications"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#00666e] rounded-full ring-2 ring-white"></span>
          </button>

          <button
            onClick={() => onNavigate('profil-eleve')}
            className="w-9 h-9 rounded-full border-2 border-[#8ff2fd] shadow-sm overflow-hidden active:scale-95 transition-transform hover:brightness-110 bg-[#00666e]"
            aria-label="Voir le profil"
            title="Profil Élève"
          >
            <img
              src={avatarUrl}
              alt="Profil Élève"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </button>

          {onLogout && (
            <button
              onClick={onLogout}
              className="w-9 h-9 rounded-full flex items-center justify-center text-red-600 hover:bg-red-50 transition-colors"
              title="Se déconnecter (تسجيل الخروج)"
              aria-label="Se déconnecter"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
