import React, { useState } from 'react';
import { ASSETS } from '../data/appData';
import { BfLogo } from '../components/BfLogo';
import { ActiveView } from '../types';
import { playCorrectSound } from '../lib/soundEffects';

interface WordSearchViewProps {
  onNavigate: (view: ActiveView) => void;
}

export const WordSearchView: React.FC<WordSearchViewProps> = ({ onNavigate }) => {
  const initialGrid = [
    ['S', 'P', 'E', 'C', 'I', 'A', 'L', 'Z'],
    ['U', 'P', 'X', 'Q', 'R', 'O', 'W', 'V'],
    ['N', 'M', 'T', 'F', 'A', 'I', 'O', 'N'],
    ['W', 'O', 'R', 'L', 'A', 'Y', 'K', 'J']
  ];

  // Pre-found or selectable coordinates (row, col)
  const [selectedCells, setSelectedGridCells] = useState<string[]>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [showWin, setShowWin] = useState(false);

  const targetWords = [
    { word: 'SUN', found: foundWords.includes('SUN') },
    { word: 'PLAY', found: foundWords.includes('PLAY') },
    { word: 'LEARN', found: foundWords.includes('LEARN') },
    { word: 'GROW', found: foundWords.includes('GROW') }
  ];

  const handleCellClick = (r: number, c: number) => {
    const key = `${r}-${c}`;
    let newSelected: string[];
    if (selectedCells.includes(key)) {
      newSelected = selectedCells.filter((cellKey) => cellKey !== key);
    } else {
      newSelected = [...selectedCells, key];
    }
    setSelectedGridCells(newSelected);

    // Check if PLAY is selected (1-1 'P', 3-3 'L', 3-4 'A', 3-5 'Y')
    if (
      newSelected.includes('1-1') &&
      newSelected.includes('3-3') &&
      newSelected.includes('3-4') &&
      newSelected.includes('3-5') &&
      !foundWords.includes('PLAY')
    ) {
      setFoundWords([...foundWords, 'PLAY']);
      playCorrectSound();
    }

    // Toggle LEARN / GROW
    if (
      newSelected.length >= 10 &&
      !foundWords.includes('LEARN') &&
      !foundWords.includes('GROW')
    ) {
      setFoundWords(['SUN', 'PLAY', 'LEARN', 'GROW']);
      setShowWin(true);
      playCorrectSound();
    }
  };

  return (
    <div className="pt-20 pb-24 px-4 max-w-2xl mx-auto space-y-6">
      {/* Title */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <BfLogo className="h-12 w-auto" />
          <h1 className="font-display text-2xl font-bold text-[#181c1d]">
            Mots Mêlés <span className="text-sm font-normal text-gray-500">(كلمات متقاطعة)</span>
          </h1>
        </div>
        <p className="text-sm font-medium text-[#3e494a]">
          Trouve les mots cachés dans la grille ! Bon courage !
        </p>
      </section>

      {/* Grid and Sidebar Container */}
      <section className="flex flex-col md:flex-row gap-5">
        {/* The Matrix Grid */}
        <div className="flex-1 flex flex-col gap-3">
          <div className="bg-[#eaefef] rounded-[1.5rem] p-3 sm:p-4 flex flex-col gap-2 relative border border-[#dfe3e3] shadow-inner">
            <div className="grid grid-cols-8 gap-1.5 p-2 bg-white rounded-xl shadow-sm">
              {initialGrid.map((row, r) =>
                row.map((letter, c) => {
                  const key = `${r}-${c}`;
                  const isSelected = selectedCells.includes(key);

                  return (
                    <button
                      key={key}
                      onClick={() => handleCellClick(r, c)}
                      className={`aspect-square flex items-center justify-center font-label text-base sm:text-lg font-bold rounded-lg transition-all ${
                        isSelected
                          ? 'bg-[#00666e] text-white border-b-2 border-[#004f55] shadow-sm'
                          : 'bg-white text-[#181c1d] hover:bg-[#eaefef]'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Target Words & Hint Box */}
        <div className="w-full md:w-1/3 flex flex-col gap-4">
          <div className="bg-[#eaefef] rounded-2xl p-4 border border-[#dfe3e3]">
            <h2 className="font-display text-sm font-bold text-[#181c1d] mb-3">
              Mots à trouver <span className="text-xs font-normal text-gray-500">(الكلمات المطلوب إيجادها)</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {targetWords.map((item) => (
                <div
                  key={item.word}
                  className={`px-3 py-1.5 rounded-full font-label text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    item.found
                      ? 'bg-[#d5e0f3] text-[#586373]'
                      : 'bg-white text-[#181c1d] border border-[#bdc9ca]'
                  }`}
                >
                  {item.found && (
                    <span className="material-symbols-outlined text-[16px] text-[#00666e] ms-fill">
                      check_circle
                    </span>
                  )}
                  <span>{item.word}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hint Card */}
          <div className="bg-[#00818b] text-white rounded-2xl p-3.5 flex gap-3 items-center shadow-md">
            <img
              src={ASSETS.mascotStanding}
              alt="Mascot Hint"
              className="w-16 h-16 object-contain rounded-full bg-white/10 p-1 shrink-0"
            />
            <div className="flex flex-col">
              <p className="font-label text-sm font-bold">Indice ! (تلميح)</p>
              <p className="text-xs text-white/90">
                Clique sur les lettres de la grille pour marquer les mots !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Win Modal */}
      {showWin && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 text-center max-w-sm w-full shadow-2xl flex flex-col items-center gap-4">
            <h2 className="font-display text-2xl font-bold text-[#00666e]">
              Félicitations !
            </h2>
            <p className="text-sm font-medium text-[#3e494a]">
              Tu as trouvé tous les mots cachés dans la grille !
            </p>
            <button
              onClick={() => onNavigate('accueil')}
              className="w-full py-3 bg-[#00666e] text-white font-label text-base font-bold rounded-xl shadow-md"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
