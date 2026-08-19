import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ASSETS, PROJECTS } from '../data/appData';
import { ActiveView, UserProfile } from '../types';
import { BfLogo } from '../components/BfLogo';

interface HomeViewProps {
  user: UserProfile;
  onNavigate: (view: ActiveView) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ user, onNavigate }) => {
  const [langAr, setLangAr] = useState(user.language === 'ar');

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f7fafb] text-[#181c1d] transition-colors duration-300">
      {/* Dynamic Bright Educational Background Decorative Layers */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Soft Pastel Ambient Light Glows */}
        <div className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-[#00818b]/10 blur-3xl" />
        <div className="absolute top-32 -right-20 w-80 h-80 rounded-full bg-[#f59e0b]/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#8ff2fd]/15 blur-3xl" />
        <div className="absolute bottom-10 -left-20 w-80 h-80 rounded-full bg-[#00666e]/8 blur-3xl" />

        {/* Crisp French Educational Light Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#00666e_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-10" />

        {/* Floating Pure French Educational Icons & Typography (Minimalist & Unframed) */}
        
        {/* 1. Eiffel Tower (Tour Eiffel) Icon */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-6 sm:right-12 text-[#00666e]/40 hover:text-[#00666e]/70 transition-colors select-none flex flex-col items-center gap-0.5 pointer-events-none"
        >
          <svg className="w-8 h-8 sm:w-10 sm:h-10 fill-current" viewBox="0 0 24 24">
            <path d="M11 2h2v3h-2V2zm1 4c.5 0 1 .4 1 1v2.1l2.8 9.9h1.2v2h-4v-3h-2v3H7v-2h1.2l2.8-9.9V7c0-.6.5-1 1-1zm-1 5.5l-2.1 7.5h4.2L11 11.5z" />
          </svg>
          <span className="text-[10px] font-bold tracking-widest uppercase font-display">Paris</span>
        </motion.div>

        {/* 2. French Alphabet & Accents (ABC / é à ç) */}
        <motion.div
          animate={{ y: [0, 12, 0], rotate: [4, -4, 4] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-16 left-5 sm:left-10 text-[#00818b]/40 select-none flex items-baseline gap-1 pointer-events-none"
        >
          <span className="font-display font-black text-2xl text-[#00666e]/50">ABC</span>
          <span className="font-serif italic font-extrabold text-sm text-[#f59e0b]/70">é, à, ç</span>
        </motion.div>

        {/* 3. Blackboard / Tableau (السبورة) */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-44 left-4 sm:left-8 text-[#00666e]/35 select-none flex items-center gap-1.5 pointer-events-none"
        >
          <span className="material-symbols-outlined text-3xl">cast_for_education</span>
          <span className="font-serif italic text-xs font-bold">Tableau</span>
        </motion.div>

        {/* 4. Speech Bubble / Chat Dialogue (Bonjour!) */}
        <motion.div
          animate={{ y: [0, 9, 0], rotate: [2, -2, 2] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-48 right-4 sm:right-10 text-[#278087]/45 select-none flex items-center gap-1 pointer-events-none"
        >
          <span className="material-symbols-outlined text-2xl">forum</span>
          <span className="font-label font-bold text-xs tracking-wide">Bonjour !</span>
        </motion.div>

        {/* 5. Open Book / Livre ouvert */}
        <motion.div
          animate={{ y: [0, -11, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-80 left-6 sm:left-14 text-[#00666e]/35 select-none flex items-center gap-1 pointer-events-none"
        >
          <span className="material-symbols-outlined text-4xl">menu_book</span>
        </motion.div>

        {/* 6. Digital Learning / Smart AI & Tablet */}
        <motion.div
          animate={{ y: [0, 10, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-84 right-5 sm:right-12 text-[#f59e0b]/45 select-none flex items-center gap-1 pointer-events-none"
        >
          <span className="material-symbols-outlined text-3xl">devices</span>
          <span className="material-symbols-outlined text-xl text-[#00818b]/40">smart_toy</span>
        </motion.div>

        {/* 7. Fountain Pen & Quill / Plume et Écriture */}
        <motion.div
          animate={{ y: [0, -9, 0], rotate: [5, -5, 5] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[27rem] left-5 sm:left-10 text-[#278087]/40 select-none flex items-center gap-1 pointer-events-none"
        >
          <span className="material-symbols-outlined text-3xl">edit_note</span>
          <span className="font-serif italic text-sm font-bold text-[#00666e]/40">Grammaire</span>
        </motion.div>

        {/* 8. French Quotation Marks (« ») */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[30rem] right-6 sm:right-16 text-[#00666e]/35 font-serif font-black text-3xl select-none pointer-events-none"
        >
          «&nbsp;»
        </motion.div>

        {/* 9. Palette & Creative Art / Art et Culture */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[36rem] left-4 sm:left-8 text-[#f59e0b]/45 select-none flex items-center gap-1 pointer-events-none"
        >
          <span className="material-symbols-outlined text-3xl">palette</span>
        </motion.div>

        {/* 10. Stack of Books / Bibliothèque */}
        <motion.div
          animate={{ y: [0, 11, 0] }}
          transition={{ duration: 7.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[39rem] right-4 sm:right-10 text-[#00818b]/40 select-none flex items-center gap-1 pointer-events-none"
        >
          <span className="material-symbols-outlined text-3xl">library_books</span>
        </motion.div>

        {/* 11. Graduation Cap & Medal / Succès & Diplôme */}
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [3, -3, 3] }}
          transition={{ duration: 6.7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-24 left-6 sm:left-14 text-[#f59e0b]/50 select-none flex items-center gap-1 pointer-events-none"
        >
          <span className="material-symbols-outlined text-4xl ms-fill">school</span>
        </motion.div>

        {/* 12. Sparkles & Star Badges */}
        <motion.div
          animate={{ y: [0, 9, 0], rotate: [-6, 6, -6] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 right-8 sm:right-14 text-[#00666e]/40 select-none flex items-center gap-1 pointer-events-none"
        >
          <span className="material-symbols-outlined text-3xl ms-fill text-[#8ff2fd]/80">auto_awesome</span>
          <span className="material-symbols-outlined text-2xl text-[#f59e0b]/50">verified</span>
        </motion.div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 pt-20 pb-24 px-4 max-w-2xl mx-auto space-y-6">
        {/* Creative Frameless Header / Welcoming Section */}
        <section className="flex flex-col items-center text-center gap-3 pt-2 pb-1 relative">
          {/* Logo with smooth entrance animation */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
            <BfLogo className="h-28 sm:h-36 md:h-40 w-auto filter drop-shadow-[0_8px_20px_rgba(0,102,110,0.2)]" />
          </motion.div>

          <div className="space-y-1.5 max-w-lg px-2 relative">
            {/* Soft Ambient White Glow behind title for high legibility over background icons */}
            <div className="absolute inset-0 bg-white/60 blur-xl rounded-full pointer-events-none -z-10" />

            {/* Main Welcoming Heading - Prominent Main Title Style */}
            <h1 className="text-3xl sm:text-4xl font-black font-display text-[#181c1d] tracking-tight leading-tight drop-shadow-[0_2px_4px_rgba(255,255,255,0.9)]">
              {langAr ? (
                <span className="font-arabic">
                  مرحباً، <span className="text-[#00666e] relative inline-block">
                    {user.firstName}
                    <span className="absolute bottom-1 left-0 right-0 h-2.5 bg-[#8ff2fd]/70 -z-10 rounded-full"></span>
                  </span> !
                </span>
              ) : (
                <span>
                  Bienvenue, <span className="text-[#00666e] relative inline-block">
                    {user.firstName}
                    <span className="absolute bottom-1 left-0 right-0 h-2.5 bg-[#8ff2fd]/70 -z-10 rounded-full"></span>
                  </span> !
                </span>
              )}
            </h1>

            {/* Subtitle - Crisp and Clear on a single line */}
            <p className="text-xs sm:text-base md:text-lg font-bold text-[#3e494a] leading-relaxed drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)] whitespace-nowrap overflow-hidden text-ellipsis max-w-full">
              {langAr ? 'إذاً، هل أنت مستعد لخوض تحدي BEM؟' : 'Alors, prêt(e) à relever le défi du BEM ?'}
            </p>
          </div>
        </section>

        {/* Level & XP Banner - Professional Pop-out Mascot with Live Animation */}
        <section className="mt-12 sm:mt-14 bg-gradient-to-r from-[#00666e] via-[#00818b] to-[#278087] text-white rounded-[1.75rem] p-4 sm:p-5 relative shadow-[0_10px_25px_rgba(0,102,110,0.2)] border-b-4 border-[#004f55]">
          {/* Soft backdrop glow behind mascot */}
          <div className="absolute right-2 bottom-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none z-0" />
          
          {/* Animated Mascot Character popping out above top card boundary - Floating Animation */}
          <div className="absolute right-2 sm:right-4 -top-8 sm:-top-10 bottom-0 w-28 sm:w-34 pointer-events-none z-20 flex items-end justify-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-full h-full flex items-end justify-center"
            >
              <img
                src={ASSETS.mascotStanding}
                alt="Mascotte Enseignant"
                className="w-full h-[125%] sm:h-[135%] object-contain object-bottom filter drop-shadow-[0_10px_16px_rgba(0,0,0,0.3)]"
              />
            </motion.div>
          </div>

          {/* Text and XP content with pr-28 padding to ensure NO overlap with mascot */}
          <div className="relative z-10 flex flex-col gap-2 pr-28 sm:pr-36">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#8ff2fd] text-[22px] ms-fill drop-shadow-sm">
                stars
              </span>
              <span className="font-label text-base font-bold text-white tracking-wide">
                Niveau 2
              </span>
            </div>
            <div className="w-full bg-white/25 rounded-full h-5 relative overflow-hidden shadow-inner border border-white/20">
              <div
                className="bg-[#8ff2fd] h-full rounded-full transition-all duration-1000 shadow-md"
                style={{ width: '65%' }}
              ></div>
              <div className="absolute right-2 top-0 bottom-0 flex items-center justify-end">
                <span className="material-symbols-outlined text-[#004f55] text-[14px] ms-fill">
                  military_tech
                </span>
              </div>
            </div>
            <p className="font-label text-xs text-[#f5feff] font-semibold">
              Encore 50XP pour le niveau 3 !
            </p>
          </div>
        </section>

        {/* Daily Quest Section - Graphic Pop-out Frame with Live Motion */}
        <section className="mt-4 bg-white/90 backdrop-blur-md rounded-[1.75rem] p-3 sm:p-4 shadow-[0_4px_20px_rgba(0,102,110,0.05)] flex items-center gap-3 relative border border-[#e2e9e9]">
          {/* Graphic Mascot Frame - Overflow Pop-out Style */}
          <div className="w-24 sm:w-28 h-28 relative shrink-0 flex items-center justify-center my-1">
            {/* Circular Backdrop Container */}
            <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#00666e]/15 via-[#278087]/25 to-[#00818b]/10 border-2 border-[#00666e]/20 shadow-inner absolute bottom-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-[#00666e]/15 text-5xl">auto_awesome</span>
            </div>
            {/* Animated Character popping out of circular frame */}
            <motion.img
              animate={{ y: [0, -6, 0], rotate: [0, 1.5, 0] }}
              transition={{
                duration: 3.8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              src={ASSETS.mascotTutor || ASSETS.mascotStanding}
              alt="Mascotte"
              className="h-36 sm:h-40 w-auto object-contain absolute -top-7 sm:-top-8 z-10 filter drop-shadow-[0_8px_14px_rgba(0,0,0,0.25)]"
            />
          </div>

          <div className="flex-1 flex flex-col justify-center gap-2 relative z-10 min-w-0">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[#278087] text-[20px] ms-fill">
                star
              </span>
              <h2 className="font-display text-base font-bold text-[#181c1d] truncate">
                Quête du jour <span className="text-xs font-normal text-gray-500">(مهمة اليوم)</span>
              </h2>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-label text-[#3e494a]">Complète 2 leçons</span>
                <span className="font-label font-bold text-[#00666e]">60%</span>
              </div>
              <div className="h-3 w-full bg-[#dfe3e3] rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-[#00666e] rounded-full w-[60%]"></div>
              </div>
            </div>
            <button
              onClick={() => onNavigate('projet-details')}
              className="mt-1 bg-[#00666e] text-white font-label text-xs py-1.5 px-3 rounded-xl shadow-sm active:translate-y-0.5 transition-transform w-max flex items-center gap-1 border-b-2 border-[#004f55]"
            >
              <span>Continuer</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </section>

        {/* Streak & Badges Stats */}
        <section className="grid grid-cols-2 gap-3">
          <div
            className="bg-white/90 backdrop-blur-md border border-[#e2e9e9] rounded-2xl p-3.5 shadow-[0_4px_16px_rgba(0,102,110,0.05)] flex flex-col items-center justify-center gap-1 text-center hover:bg-white transition-all cursor-pointer hover:-translate-y-0.5"
            onClick={() => onNavigate('profil-eleve')}
          >
            <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl ms-fill text-orange-500">
                local_fire_department
              </span>
            </div>
            <span className="font-display text-2xl font-bold text-[#181c1d]">12</span>
            <span className="font-label text-[11px] text-[#3e494a] uppercase tracking-wider">
              Jours consécutifs
            </span>
          </div>

          <div
            className="bg-white/90 backdrop-blur-md border border-[#e2e9e9] rounded-2xl p-3.5 shadow-[0_4px_16px_rgba(0,102,110,0.05)] flex flex-col items-center justify-center gap-1 text-center hover:bg-white transition-all cursor-pointer hover:-translate-y-0.5"
            onClick={() => onNavigate('profil-eleve')}
          >
            <div className="w-10 h-10 rounded-full bg-[#278087]/20 text-[#278087] flex items-center justify-center">
              <span className="material-symbols-outlined text-xl ms-fill text-[#278087]">
                workspace_premium
              </span>
            </div>
            <span className="font-display text-2xl font-bold text-[#181c1d]">4</span>
            <span className="font-label text-[11px] text-[#3e494a] uppercase tracking-wider">
              Badges
            </span>
          </div>
        </section>

        {/* Projects Section */}
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="font-display text-lg font-bold text-[#181c1d]">
              {langAr ? 'مشاريعك' : 'Tes Projets'}
            </h2>
            <button
              onClick={() => setLangAr(!langAr)}
              className="bg-white/90 backdrop-blur-md text-[#586373] border border-[#e2e9e9] px-3 py-1 rounded-lg font-label text-xs font-semibold flex items-center gap-1 shadow-xs hover:bg-white transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined text-[16px]">translate</span>
              <span>{langAr ? 'Français' : 'Arabe'}</span>
            </button>
          </div>

          <div className="space-y-3">
            {PROJECTS.map((p) => (
              <div key={p.id}>
                {p.unlocked ? (
                  <button
                    onClick={() => onNavigate('projet-details')}
                    className="w-full text-left rounded-[1.5rem] overflow-hidden relative shadow-md border-2 border-[#00666e]/30 hover:border-[#00666e] transition-all group active:translate-y-0.5 min-h-[110px] flex items-center p-4"
                  >
                    {p.bgImage && (
                      <img
                        src={p.bgImage}
                        alt={p.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/75 to-slate-900/50 backdrop-blur-[1px]" />

                    <div className="relative z-10 flex items-center gap-4 w-full">
                      <div className="w-14 h-14 rounded-2xl bg-[#00666e]/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-[30px] ms-fill text-[#8ff2fd]">
                          {p.icon}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-label text-xs font-extrabold text-[#8ff2fd] uppercase tracking-wider bg-[#00666e]/80 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/10">
                            {p.code}
                          </span>
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-bold text-white truncate drop-shadow-sm font-arabic">
                          {langAr ? p.titleAr : p.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-28 sm:w-32 bg-white/30 rounded-full h-2 overflow-hidden backdrop-blur-sm border border-white/10">
                            <div
                              className="bg-[#8ff2fd] h-full rounded-full shadow-sm"
                              style={{ width: `${p.progressPercent}%` }}
                            ></div>
                          </div>
                          <span className="text-[11px] font-bold text-[#8ff2fd]">{p.progressPercent}%</span>
                        </div>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#00666e] group-hover:text-white transition-all shrink-0 border border-white/30">
                        <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">
                          arrow_forward_ios
                        </span>
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="w-full text-left rounded-[1.5rem] overflow-hidden relative shadow-sm border-2 border-gray-300 min-h-[110px] flex items-center p-4 opacity-75 cursor-not-allowed">
                    {p.bgImage && (
                      <img
                        src={p.bgImage}
                        alt={p.title}
                        className="absolute inset-0 w-full h-full object-cover grayscale brightness-50"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute inset-0 bg-slate-950/80" />

                    <div className="relative z-10 flex items-center gap-4 w-full">
                      <div className="w-14 h-14 rounded-2xl bg-gray-800/80 border border-white/10 text-gray-400 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-[30px]">
                          {p.icon}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <span className="font-label text-xs font-bold text-gray-400 uppercase tracking-wider">
                          {p.code}
                        </span>
                        <h3 className="font-display text-base font-bold text-gray-200 truncate font-arabic">
                          {langAr ? p.titleAr : p.title}
                        </h3>
                      </div>
                      <span className="material-symbols-outlined text-gray-400">
                        lock
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
