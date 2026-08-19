import React from 'react';
import { ASSETS, getStudentAvatar } from '../data/appData';
import { UserProfile } from '../types';
import { BfLogo } from '../components/BfLogo';

interface StudentProfileViewProps {
  user: UserProfile;
  onSwitchRole?: (role: 'student' | 'teacher') => void;
  onLogout?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export const StudentProfileView: React.FC<StudentProfileViewProps> = ({
  user,
  onSwitchRole,
  onLogout,
  isDarkMode = false,
  onToggleDarkMode
}) => {
  const avatarUrl = getStudentAvatar(user);
  const isBoy = user.gender === 'boy';

  return (
    <div className="pt-20 pb-24 px-4 max-w-2xl mx-auto space-y-6">
      {/* Header / Mascot Section */}
      <section className="relative pt-2 pb-4 bg-[#f6fafa] flex flex-col items-center">
        <div className="w-full flex justify-between items-center mb-4">
          <BfLogo className="h-10 sm:h-11 w-auto" />
          <div className="bg-[#00818b] px-3.5 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
            <span className="material-symbols-outlined text-white text-[16px] ms-fill">
              star
            </span>
            <span className="font-label text-xs text-white font-bold">
              Lvl {user.level}
            </span>
          </div>
        </div>

        {/* Profile Avatar & Name - Student Avatar according to gender */}
        <div className="flex flex-col items-center">
          <div className="relative group">
            {/* Avatar Circle with Student Avatar Image */}
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-gradient-to-tr from-[#004f55] via-[#00666e] to-[#278087] flex items-center justify-center relative overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <img
                src={avatarUrl}
                alt={isBoy ? "Tilmiz (Élève Garçon)" : "Tilmiza (Élève Fille)"}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Role Badge Tag on Avatar */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-[#00666e] text-white px-3 py-0.5 rounded-full border-2 border-white text-[10px] font-extrabold uppercase tracking-wider shadow-md flex items-center gap-1 font-label whitespace-nowrap">
              <span className="material-symbols-outlined text-[12px] text-amber-300 ms-fill">
                school
              </span>
              <span>{isBoy ? 'تلميذ (Garçon) 👦' : 'تلميذة (Fille) 👧'}</span>
            </div>
          </div>

          <h1 className="mt-6 font-display text-2xl font-black text-[#181c1d]">
            {user.firstName} {user.lastName}
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
              isBoy ? 'bg-teal-100 text-teal-800 border-teal-300' : 'bg-rose-100 text-rose-800 border-rose-300'
            }`}>
              {isBoy ? '🎓 Mode Élève - ذكر (Garçon)' : '🎓 Mode Élève - أنثى (Fille)'}
            </span>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 gap-3">
        {/* XP Card */}
        <div className="bg-white p-4 rounded-[1.5rem] shadow-sm flex flex-col items-center justify-center gap-1 border-b-2 border-[#dfe3e3] hover:-translate-y-0.5 transition-transform">
          <div className="w-11 h-11 rounded-full bg-[#d5e0f3] flex items-center justify-center">
            <span className="material-symbols-outlined text-[#586373] text-xl ms-fill">
              bolt
            </span>
          </div>
          <div className="text-center mt-1">
            <span className="block font-display text-lg font-bold text-[#181c1d]">
              {user.xp.toLocaleString()}
            </span>
            <span className="block font-label text-[10px] text-[#3e494a] uppercase tracking-wider">
              POINTS XP
            </span>
          </div>
        </div>

        {/* Streak Card */}
        <div className="bg-white p-4 rounded-[1.5rem] shadow-sm flex flex-col items-center justify-center gap-1 border-b-2 border-[#dfe3e3] hover:-translate-y-0.5 transition-transform">
          <div className="w-11 h-11 rounded-full bg-red-100 flex items-center justify-center">
            <span className="material-symbols-outlined text-red-600 text-xl ms-fill">
              local_fire_department
            </span>
          </div>
          <div className="text-center mt-1">
            <span className="block font-display text-lg font-bold text-[#181c1d]">
              {user.streakDays} Jours
            </span>
            <span className="block font-label text-[10px] text-[#3e494a] uppercase tracking-wider">
              SÉRIE
            </span>
          </div>
        </div>
      </section>

      {/* Theme Preference / Settings Section */}
      {onToggleDarkMode && (
        <section className="bg-white p-4 rounded-[1.5rem] shadow-sm border-b-2 border-[#dfe3e3] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-colors ${
              isDarkMode ? 'bg-amber-400/20 text-amber-400' : 'bg-slate-100 text-[#00666e]'
            }`}>
              <span className="material-symbols-outlined text-xl ms-fill">
                {isDarkMode ? 'dark_mode' : 'light_mode'}
              </span>
            </div>
            <div>
              <h3 className="font-display text-xs sm:text-sm font-bold text-[#181c1d]">
                Apparence du Thème (مظهر التطبيق)
              </h3>
              <p className="text-[11px] text-[#586373]">
                {isDarkMode ? 'الوضع الداكن مفعّل (Mode Sombre)' : 'الوضع العادي مفعّل (Mode Clair)'}
              </p>
            </div>
          </div>

          <button
            onClick={onToggleDarkMode}
            className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 relative focus:outline-none ${
              isDarkMode ? 'bg-[#00818b]' : 'bg-[#dfe3e3]'
            }`}
            aria-label="Toggle dark mode"
          >
            <div
              className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 flex items-center justify-center text-xs ${
                isDarkMode ? 'translate-x-6 text-amber-500' : 'translate-x-0 text-slate-600'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">
                {isDarkMode ? 'dark_mode' : 'light_mode'}
              </span>
            </div>
          </button>
        </section>
      )}

      {/* Progress Section */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[#181c1d]">
            Mon Parcours
          </h2>
          <button className="text-[#00666e] font-label text-xs uppercase tracking-wider flex items-center gap-0.5 hover:underline font-bold">
            <span>VOIR TOUT</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>

        <div className="bg-white p-4 rounded-[1.5rem] shadow-sm border-b-2 border-[#dfe3e3]">
          <div className="flex justify-between items-center mb-2">
            <span className="font-label text-sm font-bold text-[#181c1d]">
              Mathématiques - Niveau 4
            </span>
            <span className="font-label text-xs text-[#3e494a] font-semibold">
              75%
            </span>
          </div>
          <div className="w-full h-3.5 bg-[#278087]/20 rounded-full overflow-hidden relative">
            <div className="h-full bg-[#00666d] rounded-full w-3/4 transition-all duration-1000"></div>
          </div>
          <p className="font-label text-xs text-[#3e494a] mt-2.5 text-center">
            Plus que 260 XP pour le niveau 5 !
          </p>
        </div>
      </section>

      {/* Badges Section */}
      <section className="space-y-3">
        <h2 className="font-display text-sm font-bold text-[#181c1d]">
          Badges Gagnés
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          <div className="flex-shrink-0 w-24 flex flex-col items-center">
            <div className="w-18 h-18 bg-[#00818b] rounded-2xl rotate-2 shadow-sm flex items-center justify-center border-2 border-white relative">
              <span className="material-symbols-outlined text-3xl text-white ms-fill">
                workspace_premium
              </span>
            </div>
            <span className="mt-2 font-label text-xs text-[#181c1d] text-center font-semibold leading-tight">
              Génie des Nombres
            </span>
          </div>

          <div className="flex-shrink-0 w-24 flex flex-col items-center">
            <div className="w-18 h-18 bg-[#278087] rounded-2xl -rotate-2 shadow-sm flex items-center justify-center border-2 border-white relative">
              <span className="material-symbols-outlined text-3xl text-white ms-fill">
                emoji_events
              </span>
            </div>
            <span className="mt-2 font-label text-xs text-[#181c1d] text-center font-semibold leading-tight">
              Lecture Parfaite
            </span>
          </div>

          <div className="flex-shrink-0 w-24 flex flex-col items-center">
            <div className="w-18 h-18 bg-[#d5e0f3] rounded-2xl rotate-3 shadow-sm flex items-center justify-center border-2 border-white relative">
              <span className="material-symbols-outlined text-3xl text-[#586373] ms-fill">
                science
              </span>
            </div>
            <span className="mt-2 font-label text-xs text-[#181c1d] text-center font-semibold leading-tight">
              Petit Savant
            </span>
          </div>

          <div className="flex-shrink-0 w-24 flex flex-col items-center opacity-40">
            <div className="w-18 h-18 bg-[#dfe3e3] rounded-2xl shadow-sm flex items-center justify-center border-2 border-dashed border-[#bdc9ca]">
              <span className="material-symbols-outlined text-2xl text-[#6e797a]">
                lock
              </span>
            </div>
            <span className="mt-2 font-label text-xs text-[#181c1d] text-center font-semibold leading-tight">
              À débloquer
            </span>
          </div>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="space-y-3 pb-4">
        <h2 className="font-display text-sm font-bold text-[#181c1d]">
          Activité Récente
        </h2>
        <div className="bg-white rounded-[1.5rem] p-4 shadow-sm border-b-2 border-[#dfe3e3] flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#00818b]/20 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-[#00666e] text-lg ms-fill">
                check_circle
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-label text-xs font-bold text-[#181c1d] truncate">
                Quiz Fractions terminé
              </p>
              <p className="text-[11px] text-[#3e494a]">Il y a 2 heures</p>
            </div>
            <span className="font-label text-xs text-[#00666e] font-bold">+50 XP</span>
          </div>

          <div className="w-full h-[1px] bg-[#dfe3e3]"></div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#278087]/20 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-[#278087] text-lg ms-fill">
                menu_book
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-label text-xs font-bold text-[#181c1d] truncate">
                Chapitre Histoire lu
              </p>
              <p className="text-[11px] text-[#3e494a]">Hier</p>
            </div>
            <span className="font-label text-xs text-[#278087] font-bold">+20 XP</span>
          </div>
        </div>
      </section>

      {/* Logout Action Section */}
      {onLogout && (
        <section className="pt-2 pb-6 flex flex-col items-center gap-2">
          <button
            onClick={onLogout}
            className="w-full py-3.5 px-4 bg-red-50 hover:bg-red-100 text-red-700 border-2 border-red-200 rounded-2xl font-label text-sm sm:text-base font-bold shadow-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">logout</span>
            <span>Se déconnecter (تسجيل الخروج)</span>
          </button>
          <p className="text-[11px] font-semibold text-[#6e797a] text-center" dir="rtl">
            سيتم حفظ جميع نقاطك وإنجازاتك للعودة إليها في أي وقت عند تسجيل الدخول مجدداً.
          </p>
        </section>
      )}
    </div>
  );
};
