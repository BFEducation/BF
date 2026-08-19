import React, { useState } from 'react';
import {
  LessonExercisesSuiteData,
  BingoSquare
} from '../data/lessonExercisesGenerator';
import { playCorrectSound, playWrongSound } from '../lib/soundEffects';

interface LessonExercisesSuiteProps {
  data: LessonExercisesSuiteData;
}

type ExerciseType = 'quiz' | 'vraiFaux' | 'texteATrous' | 'motsMeles' | 'motsCroises' | 'bingo';

export const LessonExercisesSuite: React.FC<LessonExercisesSuiteProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<ExerciseType>('quiz');

  // Exercise 1: Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [validatedQuiz, setValidatedQuiz] = useState<Record<string, boolean>>({});

  // Exercise 2: Vrai/Faux state
  const [vfAnswers, setVfAnswers] = useState<Record<string, boolean>>({});
  const [validatedVf, setValidatedVf] = useState<boolean>(false);

  // Exercise 3: Texte à trous state
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [validatedFill, setValidatedFill] = useState<boolean>(false);

  // Exercise 4: Mots mêlés state
  const [selectedGridCells, setSelectedGridCells] = useState<string[]>([]);
  const [foundWords, setFoundWords] = useState<Record<string, boolean>>({});
  const [foundCells, setFoundCells] = useState<string[]>([]);
  const [motsMelesFeedback, setMotsMelesFeedback] = useState<string | null>(null);

  // Exercise 5: Mots croisés state
  const [crosswordUserInputs, setCrosswordUserInputs] = useState<Record<number, string>>({});
  const [validatedCrossword, setValidatedCrossword] = useState<boolean>(false);

  // Exercise 6: Bingo state
  const [markedBingoSquares, setMarkedBingoSquares] = useState<Record<string, boolean>>({});
  const [activeBingoSquare, setActiveBingoSquare] = useState<BingoSquare | null>(null);
  const [selectedBingoOption, setSelectedBingoOption] = useState<string>('');
  const [bingoFeedback, setBingoFeedback] = useState<string | null>(null);

  const tabs: { id: ExerciseType; label: string; icon: string; count: number }[] = [
    { id: 'quiz', label: 'Quiz', icon: 'quiz', count: data.quiz.length },
    { id: 'vraiFaux', label: 'Vrai ou Faux', icon: 'flaky', count: data.vraiFaux.length },
    { id: 'texteATrous', label: 'Texte à trous', icon: 'edit_note', count: data.texteATrous.length },
    { id: 'motsMeles', label: 'Mots mêlés', icon: 'grid_view', count: data.motsMeles.words.length },
    { id: 'motsCroises', label: 'Mots croisés', icon: 'extension', count: data.motsCroises.length },
    { id: 'bingo', label: 'Bingo', icon: 'casino', count: data.bingo.length },
  ];

  // Helper for Mots Mêlés cell selection (supports all directions: L->R, R->L, T->B, B->T, Diagonals)
  const handleCellClick = (r: number, c: number) => {
    const key = `${r}-${c}`;
    setMotsMelesFeedback(null);

    // If exactly 1 cell is currently selected and user clicks a different cell, check if they form a line
    if (selectedGridCells.length === 1 && selectedGridCells[0] !== key) {
      const [r1, c1] = selectedGridCells[0].split('-').map(Number);
      const dr = r - r1;
      const dc = c - c1;

      const isHorizontal = dr === 0 && dc !== 0;
      const isVertical = dc === 0 && dr !== 0;
      const isDiagonal = Math.abs(dr) === Math.abs(dc) && dr !== 0;

      if (isHorizontal || isVertical || isDiagonal) {
        const stepR = dr === 0 ? 0 : dr > 0 ? 1 : -1;
        const stepC = dc === 0 ? 0 : dc > 0 ? 1 : -1;
        const steps = Math.max(Math.abs(dr), Math.abs(dc));

        const lineCells: string[] = [];
        for (let i = 0; i <= steps; i++) {
          const currR = r1 + i * stepR;
          const currC = c1 + i * stepC;
          lineCells.push(`${currR}-${currC}`);
        }
        setSelectedGridCells(lineCells);
        return;
      }
    }

    if (selectedGridCells.includes(key)) {
      setSelectedGridCells(selectedGridCells.filter((k) => k !== key));
    } else {
      setSelectedGridCells([...selectedGridCells, key]);
    }
  };

  // Crossword letter box helpers
  const handleCrosswordLetterChange = (
    itemNum: number,
    letterIdx: number,
    val: string,
    answerLength: number
  ) => {
    const char = val.slice(-1).toUpperCase();
    const currentStr = crosswordUserInputs[itemNum] || '';
    const strArray = Array.from({ length: answerLength }, (_, i) => currentStr[i] || '');

    strArray[letterIdx] = char;
    const newStr = strArray.join('');

    setCrosswordUserInputs((prev) => ({ ...prev, [itemNum]: newStr }));
    setValidatedCrossword(false);

    if (char && letterIdx < answerLength - 1) {
      const nextInput = document.getElementById(`cw-input-${itemNum}-${letterIdx + 1}`);
      if (nextInput) {
        (nextInput as HTMLInputElement).focus();
        (nextInput as HTMLInputElement).select();
      }
    }
  };

  const handleCrosswordKeyDown = (
    itemNum: number,
    letterIdx: number,
    e: React.KeyboardEvent<HTMLInputElement>,
    answerLength: number
  ) => {
    const currentStr = crosswordUserInputs[itemNum] || '';
    const currentChar = currentStr[letterIdx] || '';

    if (e.key === 'Backspace') {
      if (!currentChar && letterIdx > 0) {
        e.preventDefault();
        const prevInput = document.getElementById(`cw-input-${itemNum}-${letterIdx - 1}`);
        if (prevInput) {
          (prevInput as HTMLInputElement).focus();
        }
        const strArray = Array.from({ length: answerLength }, (_, i) => currentStr[i] || '');
        strArray[letterIdx - 1] = '';
        setCrosswordUserInputs((prev) => ({ ...prev, [itemNum]: strArray.join('') }));
        setValidatedCrossword(false);
      } else if (currentChar) {
        e.preventDefault();
        const strArray = Array.from({ length: answerLength }, (_, i) => currentStr[i] || '');
        strArray[letterIdx] = '';
        setCrosswordUserInputs((prev) => ({ ...prev, [itemNum]: strArray.join('') }));
        setValidatedCrossword(false);
      }
    } else if (e.key === 'ArrowLeft' && letterIdx > 0) {
      e.preventDefault();
      const prevInput = document.getElementById(`cw-input-${itemNum}-${letterIdx - 1}`);
      if (prevInput) {
        (prevInput as HTMLInputElement).focus();
      }
    } else if (e.key === 'ArrowRight' && letterIdx < answerLength - 1) {
      e.preventDefault();
      const nextInput = document.getElementById(`cw-input-${itemNum}-${letterIdx + 1}`);
      if (nextInput) {
        (nextInput as HTMLInputElement).focus();
      }
    }
  };

  const handleCrosswordPaste = (
    itemNum: number,
    startIdx: number,
    e: React.ClipboardEvent<HTMLInputElement>,
    answerLength: number
  ) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text').toUpperCase().replace(/[^A-Z]/g, '');
    if (!pastedText) return;

    const currentStr = crosswordUserInputs[itemNum] || '';
    const strArray = Array.from({ length: answerLength }, (_, i) => currentStr[i] || '');

    for (let i = 0; i < pastedText.length && (startIdx + i) < answerLength; i++) {
      strArray[startIdx + i] = pastedText[i];
    }

    const newStr = strArray.join('');
    setCrosswordUserInputs((prev) => ({ ...prev, [itemNum]: newStr }));
    setValidatedCrossword(false);

    const focusTargetIdx = Math.min(startIdx + pastedText.length, answerLength - 1);
    const nextInput = document.getElementById(`cw-input-${itemNum}-${focusTargetIdx}`);
    if (nextInput) {
      (nextInput as HTMLInputElement).focus();
    }
  };

  // Helper to validate selected word in Mots Mêlés
  const handleValidateMotsMeles = () => {
    if (selectedGridCells.length === 0) return;

    // Construct string from selected cells in order
    let wordStr = '';
    selectedGridCells.forEach((cellKey) => {
      const [r, c] = cellKey.split('-').map(Number);
      if (data.motsMeles.grid[r] && data.motsMeles.grid[r][c]) {
        wordStr += data.motsMeles.grid[r][c];
      }
    });

    const cleanWord = wordStr.trim().toUpperCase();
    const reverseWord = cleanWord.split('').reverse().join('');

    // Check against word list
    const matched = data.motsMeles.words.find(
      (w) => w.word.toUpperCase() === cleanWord || w.word.toUpperCase() === reverseWord
    );

    if (matched) {
      setFoundWords((prev) => ({ ...prev, [matched.id]: true }));
      setFoundCells((prev) => Array.from(new Set([...prev, ...selectedGridCells])));
      setSelectedGridCells([]);
      setMotsMelesFeedback(`🎉 Bravo ! Vous avez trouvé le mot : « ${matched.word} » !`);
    } else {
      setMotsMelesFeedback(`❌ « ${cleanWord} » ne correspond à aucun mot. Réessayez !`);
    }
  };

  // Helper for Bingo validation
  const handleValidateBingoOption = () => {
    if (!activeBingoSquare || !selectedBingoOption) return;

    if (selectedBingoOption === activeBingoSquare.correctOption) {
      setMarkedBingoSquares((prev) => ({ ...prev, [activeBingoSquare.id]: true }));
      setBingoFeedback('🎉 Exact ! Case Bingo validée avec succès !');
      setTimeout(() => {
        setActiveBingoSquare(null);
        setSelectedBingoOption('');
        setBingoFeedback(null);
      }, 1500);
    } else {
      setBingoFeedback('❌ Mauvaise option. Réessayez !');
    }
  };

  // Check Bingo completion lines (3x3 grid)
  const isBingoLineAchieved = () => {
    const keys = data.bingo.map((s) => s.id);
    if (keys.length < 9) return false;

    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];

    return lines.some((line) => line.every((idx) => markedBingoSquares[keys[idx]]));
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-[#dfe3e3] shadow-md space-y-6">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-4 border-gray-100">
        <div>
          <h3 className="font-display font-bold text-lg text-[#181c1d] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00666e] text-2xl">fitness_center</span>
            <span>6 Trophées & Exercices d'Entraînement</span>
          </h3>
          <p className="text-xs text-[#545f6f] mt-0.5" dir="rtl">
            اختر نوع التمرين أدناه لاختبار معلوماتك وتجميع نقاط XP!
          </p>
        </div>
        <div className="flex items-center gap-1.5 self-start sm:self-auto bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-extrabold border border-amber-300">
          <span className="material-symbols-outlined text-base text-amber-700 ms-fill">workspace_premium</span>
          <span>6/6 Exercices Prêts</span>
        </div>
      </div>

      {/* 6 Tabs Grid Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 bg-[#eaefef] p-1.5 rounded-2xl border border-[#dfe3e3]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 text-center ${
                isActive
                  ? 'bg-[#00666e] text-white shadow-md scale-[1.02]'
                  : 'text-[#3e494a] hover:bg-white/60 hover:text-[#181c1d]'
              }`}
            >
              <span className={`material-symbols-outlined text-lg ${isActive ? 'ms-fill' : ''}`}>
                {tab.icon}
              </span>
              <span className="leading-tight text-[11px] font-label">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT AREA */}
      <div className="pt-2">
        {/* ============================================================ */}
        {/* TAB 1: QUIZ */}
        {/* ============================================================ */}
        {activeTab === 'quiz' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between bg-teal-50 p-3 rounded-2xl border border-teal-200">
              <span className="text-xs font-bold text-[#00666e]">
                ❓ Quiz à Choix Multiples ({data.quiz.length} Questions)
              </span>
              <span className="text-[11px] font-bold text-teal-800" dir="rtl">
                اختر الإجابة ثم اضغط على "تصحيح"
              </span>
            </div>

            <div className="space-y-4">
              {data.quiz.map((q) => {
                const selected = quizAnswers[q.id];
                const isValidated = validatedQuiz[q.id];

                return (
                  <div key={q.id} className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] space-y-3">
                    <div>
                      <p className="font-display font-bold text-sm text-[#181c1d]">
                        {q.question}
                      </p>
                      {q.questionAr && (
                        <p className="text-xs text-[#545f6f] mt-1 font-semibold" dir="rtl">
                          💡 الترجمة: {q.questionAr}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = optIdx === q.answerIndex;
                        const isSelected = selected === optIdx;

                        let btnStyle = "bg-white text-[#181c1d] border-[#dfe3e3] hover:border-[#00666e]";

                        if (isSelected && !isValidated) {
                          btnStyle = "bg-blue-50 text-blue-900 border-[#00666e] font-bold shadow-xs";
                        }

                        if (isValidated) {
                          if (isCorrect) {
                            btnStyle = "bg-emerald-100 text-emerald-900 border-emerald-500 font-bold";
                          } else if (isSelected) {
                            btnStyle = "bg-red-100 text-red-900 border-red-500 font-bold";
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => {
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                              setValidatedQuiz((prev) => ({ ...prev, [q.id]: false }));
                            }}
                            className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isValidated && isCorrect && (
                              <span className="material-symbols-outlined text-emerald-600 text-lg">check_circle</span>
                            )}
                            {isValidated && isSelected && !isCorrect && (
                              <span className="material-symbols-outlined text-red-600 text-lg">cancel</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selected !== undefined && !isValidated && (
                      <button
                        onClick={() => {
                          setValidatedQuiz((prev) => ({ ...prev, [q.id]: true }));
                          if (selected === q.answerIndex) {
                            playCorrectSound();
                          } else {
                            playWrongSound();
                          }
                        }}
                        className="w-full py-2 bg-[#00666e] text-white rounded-xl text-xs font-bold hover:bg-[#00818b] transition-all flex items-center justify-center gap-1.5"
                      >
                        <span className="material-symbols-outlined text-base">check</span>
                        <span>Vérifier la réponse (تصحيح)</span>
                      </button>
                    )}

                    {isValidated && (
                      <p className="text-xs bg-teal-50 text-[#00666e] p-3 rounded-xl border border-teal-200">
                        💡 <strong>Explication :</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: VRAI OU FAUX */}
        {/* ============================================================ */}
        {activeTab === 'vraiFaux' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between bg-[#eaefef] p-3 rounded-2xl border border-[#dfe3e3]">
              <span className="text-xs font-bold text-[#00666e]">
                ✅❌ Vrai ou Faux ({data.vraiFaux.length} Affirmations)
              </span>
              <span className="text-[11px] font-bold text-[#3e494a]" dir="rtl">
                حدد إجاباتك ثم انقر على "تصحيح الإجابات"
              </span>
            </div>

            <div className="space-y-3">
              {data.vraiFaux.map((item) => {
                const userVal = vfAnswers[item.id];
                const isCorrect = userVal === item.isTrue;

                return (
                  <div key={item.id} className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] space-y-3">
                    <div>
                      <p className="font-bold text-sm text-[#181c1d]">« {item.statement} »</p>
                      {item.statementAr && (
                        <p className="text-xs text-[#545f6f] mt-0.5" dir="rtl">
                          {item.statementAr}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setVfAnswers((prev) => ({ ...prev, [item.id]: true }));
                          setValidatedVf(false);
                        }}
                        className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                          userVal === true
                            ? validatedVf
                              ? item.isTrue
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-red-600 text-white border-red-600'
                              : 'bg-blue-100 text-blue-900 border-[#00666e]'
                            : 'bg-white text-[#181c1d] border-[#dfe3e3] hover:border-emerald-600'
                        }`}
                      >
                        <span className="material-symbols-outlined text-base">check_circle</span>
                        <span>VRAI (صحيح)</span>
                      </button>

                      <button
                        onClick={() => {
                          setVfAnswers((prev) => ({ ...prev, [item.id]: false }));
                          setValidatedVf(false);
                        }}
                        className={`flex-1 py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                          userVal === false
                            ? validatedVf
                              ? !item.isTrue
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : 'bg-red-600 text-white border-red-600'
                              : 'bg-blue-100 text-blue-900 border-[#00666e]'
                            : 'bg-white text-[#181c1d] border-[#dfe3e3] hover:border-red-600'
                        }`}
                      >
                        <span className="material-symbols-outlined text-base">cancel</span>
                        <span>FAUX (خطأ)</span>
                      </button>
                    </div>

                    {validatedVf && userVal !== undefined && (
                      <div className={`p-3 rounded-xl text-xs border ${
                        isCorrect ? 'bg-emerald-50 text-emerald-900 border-emerald-200' : 'bg-red-50 text-red-900 border-red-200'
                      }`}>
                        <p className="font-bold">
                          {isCorrect ? '👏 Bravo ! Bonne réponse.' : '❌ Oups ! Ce n\'est pas tout à fait ça.'}
                        </p>
                        <p className="mt-0.5">{item.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                setValidatedVf(true);
                const allCorrect = data.vraiFaux.every((item) => vfAnswers[item.id] === item.isTrue);
                if (allCorrect) {
                  playCorrectSound();
                } else {
                  playWrongSound();
                }
              }}
              className="w-full py-3 bg-[#00666e] text-white rounded-xl text-xs font-bold hover:bg-[#00818b] shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">verified</span>
              <span>Vérifier mes réponses (تصحيح الإجابات)</span>
            </button>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: TEXTE À TROUS */}
        {/* ============================================================ */}
        {activeTab === 'texteATrous' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between bg-blue-50 p-3 rounded-2xl border border-blue-200">
              <span className="text-xs font-bold text-blue-900">
                📝 Texte à trous ({data.texteATrous.length} Phrases à compléter)
              </span>
              <span className="text-[11px] font-bold text-blue-800" dir="rtl">
                اختر الكلمة المناسبة ثم اضغط على "تصحيح النص"
              </span>
            </div>

            <div className="space-y-4">
              {data.texteATrous.map((sentence) => {
                const userChoice = fillAnswers[sentence.id];
                const isCorrect = userChoice === sentence.correct;

                return (
                  <div key={sentence.id} className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] space-y-2.5">
                    <p className="text-sm font-bold text-[#181c1d] leading-relaxed">
                      {sentence.before}
                      <span className={`px-2.5 py-0.5 mx-1 rounded-lg font-extrabold border ${
                        userChoice
                          ? validatedFill
                            ? isCorrect
                              ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                              : 'bg-red-100 text-red-900 border-red-400'
                            : 'bg-blue-100 text-blue-900 border-[#00666e]'
                          : 'bg-amber-100 text-amber-900 border-amber-300'
                      }`}>
                        {userChoice || ' [ ... ] '}
                      </span>
                      {sentence.after}
                    </p>
                    <p className="text-xs text-[#545f6f]" dir="rtl">
                      {sentence.translationAr}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {sentence.options.map((opt, optIdx) => (
                        <button
                          key={optIdx}
                          onClick={() => {
                            setFillAnswers((prev) => ({ ...prev, [sentence.id]: opt }));
                            setValidatedFill(false);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                            userChoice === opt
                              ? 'bg-[#00666e] text-white border-[#00666e] shadow-sm'
                              : 'bg-white text-[#181c1d] border-[#dfe3e3] hover:border-[#00666e]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {validatedFill && userChoice && (
                      <p className={`text-xs p-2 rounded-xl border ${
                        isCorrect ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-800 border-red-200'
                      }`}>
                        {isCorrect ? '✅ Parfait ! La réponse est exacte.' : `❌ Faux. La réponse correcte était : « ${sentence.correct} »`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                setValidatedFill(true);
                const allCorrect = data.texteATrous.every((sentence) => fillAnswers[sentence.id] === sentence.correct);
                if (allCorrect) {
                  playCorrectSound();
                } else {
                  playWrongSound();
                }
              }}
              className="w-full py-3 bg-[#00666e] text-white rounded-xl text-xs font-bold hover:bg-[#00818b] shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">check_circle</span>
              <span>Vérifier le texte à trous (تصحيح النص)</span>
            </button>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 4: MOTS MÊLÉS */}
        {/* ============================================================ */}
        {activeTab === 'motsMeles' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between bg-purple-50 p-3 rounded-2xl border border-purple-200">
              <span className="text-xs font-bold text-purple-900">
                🔍 Mots Mêlés Interactifs ({data.motsMeles.words.length} Mots cachés)
              </span>
              <span className="text-[11px] font-bold text-purple-800" dir="rtl">
                التحديد متاح في جميع الاتجاهات (يمين، يسار، أعلى، أسفل). انقر على بداية ونهاية الكلمة لتحديدها!
              </span>
            </div>

            {/* Word List Tracker */}
            <div className="bg-[#eaefef] p-3 rounded-2xl border border-[#dfe3e3] space-y-2">
              <span className="text-xs font-bold text-[#00666e] uppercase tracking-wider block">
                Liste des mots à trouver :
              </span>
              <div className="flex flex-wrap gap-2">
                {data.motsMeles.words.map((w) => {
                  const isFound = foundWords[w.id];
                  return (
                    <div
                      key={w.id}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border flex items-center gap-1.5 transition-all ${
                        isFound
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'bg-white text-[#181c1d] border-[#dfe3e3]'
                      }`}
                    >
                      <span>{w.word}</span>
                      <span className="text-[10px] text-gray-500 font-normal" dir="rtl">({w.clueAr})</span>
                      {isFound && <span className="material-symbols-outlined text-sm">check_circle</span>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selection Controls & Feedback */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-teal-50 p-3 rounded-xl border border-teal-200">
              <div className="text-xs font-bold text-[#00666e]">
                <span>Mot sélectionné : </span>
                <span className="font-mono text-sm uppercase bg-white px-2 py-0.5 rounded border border-teal-300">
                  {selectedGridCells.map((key) => {
                    const [r, c] = key.split('-').map(Number);
                    return data.motsMeles.grid[r]?.[c] || '';
                  }).join('') || '...'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleValidateMotsMeles}
                  disabled={selectedGridCells.length === 0}
                  className="px-3 py-1.5 bg-[#00666e] text-white rounded-lg text-xs font-bold hover:bg-[#00818b] disabled:opacity-50 transition-all flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">check</span>
                  <span>Valider (تأكيد)</span>
                </button>
                <button
                  onClick={() => setSelectedGridCells([])}
                  disabled={selectedGridCells.length === 0}
                  className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-lg text-xs font-bold hover:bg-gray-300 disabled:opacity-50 transition-all"
                >
                  Effacer
                </button>
              </div>
            </div>

            {motsMelesFeedback && (
              <p className={`text-xs p-2.5 rounded-xl font-bold ${
                motsMelesFeedback.includes('Bravo') ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-red-100 text-red-900 border border-red-300'
              }`}>
                {motsMelesFeedback}
              </p>
            )}

            {/* Interactive Letters Grid */}
            <div className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] flex flex-col items-center gap-1.5 overflow-x-auto">
              {data.motsMeles.grid.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-1.5">
                  {row.map((cell, cIdx) => {
                    const cellKey = `${rIdx}-${cIdx}`;
                    const isSelected = selectedGridCells.includes(cellKey);
                    const isFoundCell = foundCells.includes(cellKey);

                    let cellStyle = "bg-white text-[#181c1d] border-[#dfe3e3] hover:bg-teal-50 hover:border-[#00666e]";

                    if (isFoundCell) {
                      cellStyle = "bg-emerald-600 text-white border-emerald-700 font-extrabold shadow-xs";
                    } else if (isSelected) {
                      cellStyle = "bg-[#00666e] text-white border-[#004f55] font-extrabold scale-105 shadow-sm";
                    }

                    return (
                      <button
                        key={cIdx}
                        onClick={() => handleCellClick(rIdx, cIdx)}
                        className={`w-7 h-7 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center font-display text-xs sm:text-sm shadow-2xs select-none transition-all ${cellStyle}`}
                      >
                        {cell}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 5: MOTS CROISÉS */}
        {/* ============================================================ */}
        {activeTab === 'motsCroises' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between bg-indigo-50 p-3 rounded-2xl border border-indigo-200">
              <span className="text-xs font-bold text-indigo-900">
                🧩 Mots Croisés ({data.motsCroises.length} Définitions)
              </span>
              <span className="text-[11px] font-bold text-indigo-800" dir="rtl">
                اكتب الكلمة لكل تعريف ثم اضغط على "تصحيح"
              </span>
            </div>

            <div className="space-y-3">
              {data.motsCroises.map((item) => {
                const userVal = (crosswordUserInputs[item.number] || '').toUpperCase();
                const isCorrect = userVal === item.answer;

                return (
                  <div key={item.number} className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#00666e] text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {item.number}
                        </span>
                        <div>
                          <p className="font-bold text-xs sm:text-sm text-[#181c1d]">
                            {item.clueFr}
                          </p>
                          <p className="text-xs text-[#545f6f]" dir="rtl">
                            {item.clueAr}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200">
                          {item.answer.length} lettres (حروف)
                        </span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">
                          {item.direction}
                        </span>
                      </div>
                    </div>

                    {/* Letter Boxes Row */}
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-2">
                      {Array.from({ length: item.answer.length }).map((_, letterIdx) => {
                        const currentWord = (crosswordUserInputs[item.number] || '').toUpperCase();
                        const char = currentWord[letterIdx] || '';

                        let boxStyle = "bg-white text-[#181c1d] border-[#dfe3e3] focus:border-[#00666e] focus:bg-teal-50/80";

                        if (validatedCrossword && userVal) {
                          if (isCorrect) {
                            boxStyle = "bg-emerald-100 text-emerald-900 border-emerald-500 font-extrabold shadow-xs";
                          } else {
                            boxStyle = "bg-red-100 text-red-900 border-red-400 font-extrabold shadow-xs";
                          }
                        }

                        return (
                          <input
                            key={letterIdx}
                            id={`cw-input-${item.number}-${letterIdx}`}
                            type="text"
                            value={char}
                            onChange={(e) => handleCrosswordLetterChange(item.number, letterIdx, e.target.value, item.answer.length)}
                            onKeyDown={(e) => handleCrosswordKeyDown(item.number, letterIdx, e, item.answer.length)}
                            onPaste={(e) => handleCrosswordPaste(item.number, letterIdx, e, item.answer.length)}
                            className={`w-8 h-9 sm:w-10 sm:h-11 rounded-xl border-2 outline-none text-center font-display font-extrabold text-sm sm:text-base uppercase shadow-2xs transition-all ${boxStyle}`}
                          />
                        );
                      })}

                      {validatedCrossword && userVal && (
                        <span className={`px-3 py-1.5 rounded-xl text-xs font-extrabold text-white ms-auto ${
                          isCorrect ? 'bg-emerald-600' : 'bg-red-500'
                        }`}>
                          {isCorrect ? 'Exact !' : 'Incorrect'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setValidatedCrossword(true)}
              className="w-full py-3 bg-[#00666e] text-white rounded-xl text-xs font-bold hover:bg-[#00818b] shadow-md transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-base">task_alt</span>
              <span>Vérifier les mots croisés (تصحيح الكلمات المتقاطعة)</span>
            </button>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 6: BINGO */}
        {/* ============================================================ */}
        {activeTab === 'bingo' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between bg-amber-50 p-3 rounded-2xl border border-amber-200">
              <span className="text-xs font-bold text-amber-900">
                🎯 Jeu de Bingo Éducatif (Grille 3x3)
              </span>
              <span className="text-[11px] font-bold text-amber-800" dir="rtl">
                انقر على المربع، اختر الإجابة ثم اضغط على "تأكيد"
              </span>
            </div>

            {isBingoLineAchieved() && (
              <div className="p-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-2xl shadow-lg border border-amber-300 text-center animate-bounce flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-2xl text-amber-200">workspace_premium</span>
                <span className="font-display font-extrabold text-sm sm:text-base">
                  🎉 BINGO RÉUSSI ! Vous avez complété une ligne entière ! +50 XP
                </span>
              </div>
            )}

            {/* 3x3 Grid */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {data.bingo.map((sq, idx) => {
                const isMarked = markedBingoSquares[sq.id];

                return (
                  <button
                    key={sq.id}
                    onClick={() => {
                      setActiveBingoSquare(sq);
                      setSelectedBingoOption('');
                      setBingoFeedback(null);
                    }}
                    className={`p-3 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-center gap-1.5 h-24 sm:h-28 shadow-sm ${
                      isMarked
                        ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white border-amber-600 scale-[1.02]'
                        : 'bg-white text-[#181c1d] border-[#dfe3e3] hover:border-amber-400 hover:bg-amber-50/50'
                    }`}
                  >
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-black/10">
                      Case {idx + 1}
                    </span>
                    <span className="font-display font-bold text-xs sm:text-sm leading-tight">
                      {sq.termFr}
                    </span>
                    {isMarked ? (
                      <span className="material-symbols-outlined text-xl text-white">check_circle</span>
                    ) : (
                      <span className="text-[10px] text-gray-500 truncate max-w-full" dir="rtl">{sq.clueAr}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Modal / Card for answering selected Bingo square */}
            {activeBingoSquare && (
              <div className="p-4 bg-amber-50 rounded-2xl border-2 border-amber-300 space-y-3 animate-fadeIn">
                <div className="flex justify-between items-center border-b pb-2 border-amber-200">
                  <h4 className="font-bold text-xs sm:text-sm text-amber-900">
                    🎯 Question Bingo : {activeBingoSquare.termFr}
                  </h4>
                  <button
                    onClick={() => setActiveBingoSquare(null)}
                    className="text-amber-800 hover:text-amber-950 font-bold text-xs bg-amber-200 px-2 py-1 rounded-lg"
                  >
                    Fermer ✕
                  </button>
                </div>

                <p className="text-xs text-amber-900 font-semibold" dir="rtl">
                  💡 الشرح: {activeBingoSquare.clueAr}. ما هي الإجابة المطابقة؟
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeBingoSquare.options.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => {
                        setSelectedBingoOption(opt);
                        setBingoFeedback(null);
                      }}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                        selectedBingoOption === opt
                          ? 'bg-[#00666e] text-white border-[#00666e] shadow-sm'
                          : 'bg-white text-[#181c1d] border-amber-200 hover:border-amber-400'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {selectedBingoOption && (
                  <button
                    onClick={handleValidateBingoOption}
                    className="w-full py-2.5 bg-amber-600 text-white font-bold text-xs rounded-xl hover:bg-amber-700 shadow-sm transition-all flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-base">verified</span>
                    <span>Valider cette case (تأكيد الإجابة)</span>
                  </button>
                )}

                {bingoFeedback && (
                  <p className={`text-xs font-bold p-2.5 rounded-xl ${
                    bingoFeedback.includes('Exact') ? 'text-emerald-900 bg-emerald-100 border border-emerald-300' : 'text-red-900 bg-red-100 border border-red-300'
                  }`}>
                    {bingoFeedback}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
