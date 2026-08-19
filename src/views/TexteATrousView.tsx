import React, { useState } from 'react';
import { ASSETS } from '../data/appData';
import { ActiveView } from '../types';
import { BfLogo } from '../components/BfLogo';
import { playCorrectSound, playWrongSound } from '../lib/soundEffects';
import { getActiveUserFromStorage, recordExerciseResult } from '../lib/userStorage';

interface BlankState {
  id: string;
  correctAnswer: string;
  filledWord: string | null;
  isCorrect?: boolean;
}

export const TexteATrousView: React.FC<ActiveViewProps> = ({ onNavigate }) => {
  const [wordBank, setWordBank] = useState<string[]>(['Sahara', 'Alger', 'Dinar', 'Timgad']);
  const [blanks, setBlanks] = useState<BlankState[]>([
    { id: 'b1', correctAnswer: 'Alger', filledWord: null },
    { id: 'b2', correctAnswer: 'Sahara', filledWord: null },
    { id: 'b3', correctAnswer: 'Timgad', filledWord: null },
    { id: 'b4', correctAnswer: 'Dinar', filledWord: null },
  ]);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [validated, setValidated] = useState(false);

  const filledCount = blanks.filter((b) => b.filledWord !== null).length;
  const progressPercent = (filledCount / blanks.length) * 100;

  const handleSelectWordFromBank = (word: string) => {
    // Find first empty blank
    const emptyIndex = blanks.findIndex((b) => b.filledWord === null);
    if (emptyIndex === -1) return;

    const newBlanks = [...blanks];
    newBlanks[emptyIndex].filledWord = word;
    setBlanks(newBlanks);

    setWordBank(wordBank.filter((w) => w !== word));
  };

  const handleRemoveWordFromBlank = (blankId: string) => {
    const blank = blanks.find((b) => b.id === blankId);
    if (!blank || !blank.filledWord) return;

    const wordToReturn = blank.filledWord;
    const newBlanks = blanks.map((b) =>
      b.id === blankId ? { ...b, filledWord: null, isCorrect: undefined } : b
    );
    setBlanks(newBlanks);
    setWordBank([...wordBank, wordToReturn]);
    setValidated(false);
  };

  const handleValidate = () => {
    let allRight = true;
    const updated = blanks.map((b) => {
      const correct = b.filledWord === b.correctAnswer;
      if (!correct) allRight = false;
      return { ...b, isCorrect: correct };
    });

    setBlanks(updated);
    setValidated(true);

    const correctCount = updated.filter((b) => b.isCorrect).length;
    const activeUser = getActiveUserFromStorage();
    if (activeUser?.id) {
      recordExerciseResult(
        activeUser.id,
        'Texte à trous : Découvrons l\'Algérie',
        correctCount * 5,
        20
      );
    }

    if (allRight) {
      playCorrectSound();
      setTimeout(() => {
        setShowSuccessModal(true);
      }, 400);
    } else {
      playWrongSound();
    }
  };

  return (
    <div className="pt-20 pb-24 px-4 max-w-2xl mx-auto space-y-6 relative">
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-2">
        <BfLogo className="h-16 w-auto" />
        <h1 className="font-display text-xl sm:text-2xl font-bold text-[#181c1d]">
          Découvrons l'Algérie !
        </h1>
        <p className="text-xs sm:text-sm text-[#3e494a] max-w-xs">
          Glisse ou clique sur les bons mots pour compléter l'histoire de ce pays fascinant.
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="w-full max-w-sm mx-auto flex items-center gap-2 px-2">
        <span className="font-label text-xs font-bold text-[#00666e]">
          {filledCount}/4
        </span>
        <div className="flex-grow h-3 bg-[#dfe3e3] rounded-full overflow-hidden relative">
          <div
            className="h-full bg-[#00666e] rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        <span className="material-symbols-outlined text-[#00666e] text-lg ms-fill">
          star
        </span>
      </div>

      {/* Story Box with Blanks */}
      <div className="bg-[#eaefef] rounded-2xl p-5 shadow-md border border-[#dfe3e3] relative">
        <div className="absolute -top-3 -right-2 w-8 h-8 bg-[#00666d] text-white rounded-full flex items-center justify-center shadow-md rotate-12">
          <span className="material-symbols-outlined text-sm">edit_note</span>
        </div>

        <p className="font-body text-sm sm:text-base text-[#181c1d] leading-loose text-justify">
          L'Algérie est le plus grand pays d'Afrique. Sa capitale,{' '}
          <BlankSlot
            blank={blanks[0]}
            onRemove={() => handleRemoveWordFromBlank('b1')}
          />
          , est surnommée "la Blanche". Au sud s'étend le majestueux désert du{' '}
          <BlankSlot
            blank={blanks[1]}
            onRemove={() => handleRemoveWordFromBlank('b2')}
          />
          , célèbre pour ses dunes dorées. On y trouve aussi des ruines romaines magnifiques, comme celles de{' '}
          <BlankSlot
            blank={blanks[2]}
            onRemove={() => handleRemoveWordFromBlank('b3')}
          />
          . La monnaie locale est le{' '}
          <BlankSlot
            blank={blanks[3]}
            onRemove={() => handleRemoveWordFromBlank('b4')}
          />{' '}
          algérien.
        </p>
      </div>

      {/* Word Bank */}
      <div className="space-y-2">
        <h2 className="font-label text-xs font-semibold text-[#3e494a]">
          Mots à placer :
        </h2>
        <div className="flex flex-wrap justify-center gap-2">
          {wordBank.map((word) => (
            <button
              key={word}
              onClick={() => handleSelectWordFromBank(word)}
              className="px-4 py-2 bg-[#00818b] text-white font-label text-sm font-bold rounded-lg shadow-sm border-b-4 border-[#004f55] hover:-translate-y-0.5 active:translate-y-0.5 transition-transform"
            >
              {word}
            </button>
          ))}
          {wordBank.length === 0 && (
            <span className="text-xs text-[#6e797a] italic">
              Tous les mots sont placés !
            </span>
          )}
        </div>
      </div>

      {/* Validate Button */}
      {filledCount === 4 && (
        <div className="pt-2 flex justify-center">
          <button
            onClick={handleValidate}
            className="w-full max-w-xs py-3.5 bg-[#00666d] text-white font-label text-base font-bold rounded-xl shadow-md border-b-4 border-[#004f54] active:translate-y-1 active:border-b-0 transition-transform flex items-center justify-center gap-2 animate-pulse"
          >
            <span>Vérifier !</span>
            <span className="material-symbols-outlined text-lg">check_circle</span>
          </button>
        </div>
      )}

      {/* Navigation Shortcut to Word Search */}
      <div className="pt-2 text-center">
        <button
          onClick={() => onNavigate('lecon-mot-fleche')}
          className="text-xs font-label text-[#00666e] hover:underline font-bold"
        >
          Essayer le jeu de Mots Mêlés →
        </button>
      </div>

      {/* Mascot Footer */}
      <div className="flex justify-center pt-2 opacity-90">
        <div className="w-28 h-36 relative">
          <img
            src={ASSETS.mascotStanding}
            alt="Mascot"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex flex-col items-center justify-center px-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 text-center max-w-sm w-full shadow-2xl flex flex-col items-center gap-4">
            <div className="w-24 h-28 relative">
              <img
                src={ASSETS.mascotCelebrating}
                alt="Celebration"
                className="w-full h-full object-contain"
              />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#00666e]">
              Bravo ! 🎉
            </h2>
            <p className="font-body text-sm text-[#3e494a]">
              Tu connais très bien l'histoire et la géographie de l'Algérie !
            </p>
            <button
              onClick={() => {
                setShowSuccessModal(false);
                onNavigate('lecon-mot-fleche');
              }}
              className="w-full py-3 bg-[#00666e] text-white font-label text-base font-bold rounded-xl shadow-md border-b-4 border-[#004f55] active:translate-y-1"
            >
              Jeu suivant
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

interface ActiveViewProps {
  onNavigate: (view: ActiveView) => void;
}

const BlankSlot: React.FC<{
  blank: BlankState;
  onRemove: () => void;
}> = ({ blank, onRemove }) => {
  if (!blank.filledWord) {
    return (
      <span className="inline-block w-24 h-8 bg-[#dfe3e3] rounded-md shadow-inner border-2 border-dashed border-[#bdc9ca] align-middle mx-1" />
    );
  }

  const isCorrect = blank.isCorrect;

  return (
    <button
      onClick={onRemove}
      className={`inline-flex items-center justify-center px-3 py-1 rounded-md font-bold font-label text-xs sm:text-sm mx-1 shadow-sm transition-all border-b-2 ${
        isCorrect === true
          ? 'bg-[#9ff0f7] text-[#002022] border-[#00666d]'
          : isCorrect === false
          ? 'bg-red-100 text-red-700 border-red-500'
          : 'bg-[#00818b] text-white border-[#004f55]'
      }`}
    >
      <span>{blank.filledWord}</span>
      <span className="material-symbols-outlined text-[14px] ml-1">close</span>
    </button>
  );
};
