import React, { useState } from 'react';
import { ADJECTIVES, LOCATIONS, ASSETS } from '../data/appData';
import { ActiveView } from '../types';
import { speakText } from '../lib/audio';

interface VocabularyLessonViewProps {
  onNavigate: (view: ActiveView) => void;
}

export const VocabularyLessonView: React.FC<VocabularyLessonViewProps> = ({ onNavigate }) => {
  const [activeSpeaking, setActiveSpeaking] = useState<string | null>(null);

  const handleSpeak = (text: string) => {
    setActiveSpeaking(text);
    speakText(text, { lang: 'fr-FR' });
    setTimeout(() => {
      setActiveSpeaking(null);
    }, 1200);
  };

  return (
    <div className="pt-20 pb-24 px-4 max-w-2xl mx-auto space-y-6">
      {/* Lesson Header Card */}
      <div className="bg-[#eaefef] rounded-3xl p-5 text-center flex flex-col items-center gap-2 border border-[#dfe3e3]">
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#00666e] text-white shadow-md">
          <span className="material-symbols-outlined text-3xl ms-fill">menu_book</span>
        </span>
        <h1 className="text-2xl font-bold font-display text-[#00666e]">Vocabulaire</h1>
        <p className="text-xs sm:text-sm font-medium text-[#3e494a] max-w-xs">
          Apprenons à décrire les choses autour de nous !
        </p>
      </div>

      {/* Les Adjectifs */}
      <div>
        <h2 className="text-lg font-bold font-display text-[#00666e] mb-3 px-1">
          Les Adjectifs
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {ADJECTIVES.map((adj) => (
            <div
              key={adj.id}
              onClick={() => handleSpeak(adj.wordFr)}
              className={`bg-[#eaefef] rounded-2xl p-3 flex flex-col items-center gap-2 border-b-4 border-[#bdc9ca] hover:border-[#00666e] transition-all cursor-pointer active:translate-y-1 active:border-b-2 shadow-sm ${
                activeSpeaking === adj.wordFr ? 'ring-2 ring-[#00666e] bg-[#9ff0f7]/40' : ''
              }`}
            >
              <div className="w-18 h-18 bg-white rounded-xl flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[#00666e] text-4xl ms-fill">
                  {adj.icon}
                </span>
              </div>
              <div className="text-center w-full">
                <span className="font-label text-lg font-bold text-[#181c1d] block leading-tight">
                  {adj.wordFr}
                </span>
                <span className="text-xs font-medium text-[#3e494a] block" dir="rtl">
                  {adj.wordAr}
                </span>
              </div>
              <button
                type="button"
                className={`w-8 h-8 rounded-full bg-[#00818b] text-white flex items-center justify-center transition-transform ${
                  activeSpeaking === adj.wordFr ? 'scale-125 bg-[#00666e]' : ''
                }`}
                aria-label={`Écouter ${adj.wordFr}`}
              >
                <span className="material-symbols-outlined text-sm ms-fill">volume_up</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Où est-ce ? */}
      <div>
        <h2 className="text-lg font-bold font-display text-[#00666e] mb-3 px-1">
          Où est-ce ?
        </h2>
        <div className="bg-[#eaefef] rounded-3xl p-4 flex flex-col gap-3 shadow-sm border border-[#dfe3e3]">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              onClick={() => handleSpeak(loc.wordFr)}
              className={`flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border-b-2 border-[#bdc9ca] hover:border-[#00666e] active:translate-y-0.5 transition-all cursor-pointer ${
                activeSpeaking === loc.wordFr ? 'ring-2 ring-[#00666e] bg-[#9ff0f7]/30' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#d5e0f3] text-[#586373] rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined ms-fill text-xl">
                    {loc.icon}
                  </span>
                </div>
                <div>
                  <span className="font-label text-base font-bold text-[#181c1d] block">
                    {loc.wordFr}
                  </span>
                  <span className="text-xs text-[#3e494a] font-medium" dir="rtl">
                    {loc.wordAr}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="w-9 h-9 rounded-full bg-[#00818b] text-white flex items-center justify-center shadow-sm"
                aria-label={`Écouter ${loc.wordFr}`}
              >
                <span className="material-symbols-outlined text-base ms-fill">volume_up</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Mascot & Encouragement Speech Bubble */}
      <div className="pt-2 relative">
        <div className="flex items-end gap-3">
          <div className="w-28 h-40 shrink-0 relative">
            <img
              src={ASSETS.mascotStanding}
              alt="Mascot encouragement"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="bg-[#00818b] text-white p-3.5 rounded-2xl rounded-bl-none shadow-md mb-3 relative border-b-4 border-[#00666e]">
            <p className="font-label text-base font-bold">
              Tu te débrouilles super bien !
            </p>
            <p className="text-xs text-white/90 mt-0.5">
              Continue à pratiquer ces mots.
            </p>
            <svg
              className="absolute bottom-0 left-0 -ml-2.5 -mb-3.5 w-5 h-5 text-[#00818b]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M24 0L0 24V0H24Z"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* Next Action: Passer au Quiz */}
      <div>
        <button
          onClick={() => onNavigate('lecon-quiz')}
          className="w-full bg-[#00666e] text-white font-display text-base font-bold py-3.5 px-6 rounded-xl shadow-md border-b-4 border-[#004f55] active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 hover:bg-[#00818b]"
        >
          <span>Passer au Quiz</span>
          <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
