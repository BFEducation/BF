import React, { useState } from 'react';
import { QUIZ_OCEANS, ASSETS } from '../data/appData';
import { ActiveView } from '../types';
import { playCorrectSound, playWrongSound } from '../lib/soundEffects';
import { getActiveUserFromStorage, recordExerciseResult } from '../lib/userStorage';

interface QuizLessonViewProps {
  onNavigate: (view: ActiveView) => void;
}

export const QuizLessonView: React.FC<QuizLessonViewProps> = ({ onNavigate }) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState<boolean>(false);

  const handleSelectOption = (optionId: string) => {
    setSelectedOptionId(optionId);
    setIsChecked(false);
  };

  const handleVerify = () => {
    if (selectedOptionId) {
      setIsChecked(true);
      const isCorrect = selectedOptionId === 'opt2';
      if (isCorrect) {
        playCorrectSound();
      } else {
        playWrongSound();
      }

      const activeUser = getActiveUserFromStorage();
      if (activeUser?.id) {
        recordExerciseResult(
          activeUser.id,
          'Quiz : Les Océans & Écosystèmes',
          isCorrect ? 20 : 8,
          20
        );
      }
    }
  };

  const isCorrectSelected = selectedOptionId === 'opt2';

  return (
    <div className="pt-20 pb-24 px-4 max-w-2xl mx-auto space-y-5">
      {/* Progress Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('projet-details')}
          className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full bg-[#eaefef] hover:bg-[#e5e9e9] transition-colors text-[#3e494a]"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="flex-grow h-4 bg-[#278087]/20 rounded-full overflow-hidden relative">
          <div className="h-full bg-[#00666e] w-2/3 rounded-full relative transition-all duration-500">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-2 border-[#00666e] shadow-sm flex items-center justify-center translate-x-1/2">
              <span className="material-symbols-outlined text-[14px] text-[#00666e] ms-fill">
                star
              </span>
            </div>
          </div>
        </div>

        <div className="w-10 flex-shrink-0 text-right">
          <span className="font-label text-base font-bold text-[#00666e]">2/3</span>
        </div>
      </div>

      {/* Question Header & Card */}
      <div className="flex flex-col items-center text-center gap-3 relative">
        <div className="relative w-full max-w-sm mx-auto">
          <div className="absolute -top-3 -right-2 w-10 h-10 bg-[#9ff0f7] text-[#002022] rounded-full flex items-center justify-center shadow-md rotate-12 z-10 border-2 border-[#00666d]">
            <span className="material-symbols-outlined ms-fill text-lg">
              psychology_alt
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-md border-2 border-[#bdc9ca] relative z-0">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#181c1d]">
              {QUIZ_OCEANS.question}
            </h2>
            <p className="text-xs text-[#545f6f] mt-1.5 font-semibold" dir="rtl">
              💡 الترجمة: ما هو أكبر محيط على وجه الأرض؟
            </p>
          </div>
        </div>
      </div>

      {/* Options List */}
      <div className="flex flex-col gap-2.5 mt-2">
        {QUIZ_OCEANS.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          const isCorrect = opt.isCorrect;

          let optionStyle = "bg-[#eaefef] border-2 border-[#bdc9ca] hover:-translate-y-0.5 border-b-4";
          if (isSelected) {
            optionStyle = "bg-blue-50 border-2 border-[#00666e] font-bold shadow-sm";
          }

          if (isChecked) {
            if (isCorrect) {
              optionStyle = "bg-emerald-100 border-2 border-emerald-600 font-bold text-emerald-950";
            } else if (isSelected && !isCorrect) {
              optionStyle = "bg-red-100 border-2 border-red-500 font-bold text-red-950";
            }
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleSelectOption(opt.id)}
              className={`w-full text-left p-4 rounded-[1.5rem] flex items-center gap-3 transition-all ${optionStyle}`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-label font-bold text-sm shrink-0 ${
                  isChecked && isCorrect
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : isChecked && isSelected && !isCorrect
                    ? 'bg-red-600 text-white'
                    : isSelected
                    ? 'bg-[#00666e] text-white'
                    : 'bg-[#e5e9e9] border border-[#bdc9ca] text-[#3e494a]'
                }`}
              >
                {isChecked && isCorrect ? (
                  <span className="material-symbols-outlined text-base ms-fill">check</span>
                ) : isChecked && isSelected && !isCorrect ? (
                  <span className="material-symbols-outlined text-base">close</span>
                ) : (
                  opt.label
                )}
              </div>

              <span className={`font-body text-base flex-grow ${isSelected ? 'font-bold text-[#002022]' : 'text-[#181c1d]'}`}>
                {opt.text}
              </span>

              {isChecked && isCorrect && (
                <span className="material-symbols-outlined text-emerald-600 text-2xl animate-bounce ms-fill">
                  stars
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Verify Button */}
      {selectedOptionId && !isChecked && (
        <div className="pt-2">
          <button
            onClick={handleVerify}
            className="w-full bg-[#00666e] text-white font-display text-base font-bold py-3.5 px-6 rounded-[1.5rem] shadow-md hover:bg-[#00818b] border-b-4 border-[#004f55] active:translate-y-1 transition-all flex items-center justify-center gap-2"
          >
            <span>Vérifier la réponse (تصحيح)</span>
            <span className="material-symbols-outlined text-lg">check_circle</span>
          </button>
        </div>
      )}

      {/* Instant Feedback Banner */}
      {isChecked && (
        <div className={`mt-4 rounded-[1.5rem] p-4 flex items-end gap-3 shadow-lg border-2 relative overflow-hidden animate-fadeIn ${
          isCorrectSelected
            ? 'bg-[#278087] border-[#00666d] text-white'
            : 'bg-red-700 border-red-900 text-white'
        }`}>
          <div className="flex-grow z-10">
            <h3 className="font-display text-lg font-bold mb-1 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-2xl ms-fill">
                {isCorrectSelected ? 'mood' : 'sentiment_dissatisfied'}
              </span>
              {isCorrectSelected ? 'Bravo ! Bonne réponse' : 'Oups ! Mauvaise réponse'}
            </h3>
            <p className="font-body text-xs sm:text-sm text-white/95 leading-relaxed">
              {QUIZ_OCEANS.explanation}
            </p>
          </div>

          <img
            src={ASSETS.mascotCelebrating}
            alt="Mascot"
            className="w-20 h-28 object-cover rounded-xl shadow-md z-10 border-2 border-white/30 shrink-0"
          />
        </div>
      )}

      {/* Bottom Action */}
      {isChecked && (
        <div className="pt-2">
          <button
            onClick={() => onNavigate('lecon-texte-a-trous')}
            className="w-full bg-[#00666e] text-white font-display text-base font-bold py-4 px-6 rounded-[1.5rem] shadow-md hover:shadow-lg border-b-4 border-[#004f55] active:translate-y-1 active:border-b-0 transition-all flex items-center justify-center gap-2"
          >
            <span>Continuer</span>
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
        </div>
      )}
    </div>
  );
};
