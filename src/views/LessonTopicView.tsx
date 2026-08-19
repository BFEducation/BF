import React, { useState } from 'react';
import { LessonTopic, DisciplineCategory, ProjectData } from '../data/curriculumData';
import { AiAudioPlayer } from '../components/AiAudioPlayer';
import { LessonRuleCard } from '../components/LessonRuleCard';
import { ArabicLessonExplainer } from '../components/ArabicLessonExplainer';
import { LessonExercisesSuite } from '../components/LessonExercisesSuite';
import { getLessonExercisesSuite, cleanTopicTitle, cleanArabicTitle } from '../data/lessonExercisesGenerator';
import { ActiveView } from '../types';
import { speakText } from '../lib/audio';

interface LessonTopicViewProps {
  project: ProjectData;
  category: DisciplineCategory;
  topic: LessonTopic;
  onBack: () => void;
  onNavigate: (view: ActiveView) => void;
}

export const LessonTopicView: React.FC<LessonTopicViewProps> = ({
  project,
  category,
  topic,
  onBack,
  onNavigate
}) => {
  // Generate rich mindmap, arabic explainer, and 6 exercises suite for this topic
  const exercisesSuite = getLessonExercisesSuite(topic, category);

  // States for quizzes & exercises
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});
  const [userWrittenAnswer, setUserWrittenAnswer] = useState<string>('');
  const [showSampleAnswer, setShowSampleAnswer] = useState<boolean>(false);
  const [fillGapUserWords, setFillGapUserWords] = useState<Record<number, string>>({});

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    setShowExplanations(prev => ({ ...prev, [questionId]: true }));
  };

  return (
    <div className="pt-20 pb-28 px-4 max-w-2xl mx-auto space-y-6">
      {/* Top Breadcrumb & Back */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-[#00666e] bg-[#eaefef] hover:bg-[#dfe3e3] px-3 py-1.5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Retour aux catégories</span>
        </button>
        <span className="text-xs font-label font-bold px-3 py-1 rounded-full bg-[#00666e]/10 text-[#00666e]">
          {project.code} • {category.title}
        </span>
      </div>

      {/* Lesson Header Banner */}
      <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-2">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl ${category.bgColor} ${category.color} flex items-center justify-center shrink-0 shadow-inner`}>
            <span className="material-symbols-outlined text-3xl ms-fill">
              {category.icon}
            </span>
          </div>
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-[#181c1d] leading-snug">
              {cleanTopicTitle(topic.title)}
            </h1>
            <p className="text-xs font-bold text-[#00666e] font-body" dir="rtl">
              {cleanArabicTitle(topic.titleAr)}
            </p>
          </div>
        </div>

        <div className="bg-[#f0f4f5] p-3 rounded-2xl border border-[#bdc9ca]/40 text-xs text-[#3e494a] flex items-start gap-2">
          <span className="material-symbols-outlined text-base text-[#00666e] shrink-0 mt-0.5">
            stars
          </span>
          <div>
            <strong className="text-[#181c1d]">Objectif : </strong>
            {topic.objective}
          </div>
        </div>
      </div>

      {/* 1. Lesson Rule & Explanation Card */}
      <LessonRuleCard data={exercisesSuite.lessonRule} />

      {/* 2. Arabic Lesson Explainer Button */}
      <ArabicLessonExplainer data={exercisesSuite.arabicExplanation} />

      {/* ============================================================ */}
      {/* DISCIPLINE 1: ORAL LESSON (Audio Text, Dialogue, Oral Quiz) */}
      {/* ============================================================ */}
      {category.id === 'oral' && (
        <div className="space-y-6">
          {/* AI Speech Voice Player */}
          {topic.audioText && (
            <AiAudioPlayer
              textToRead={topic.audioText}
              title="Écoute le texte oral (استمع للنطق)"
            />
          )}

          {/* Interactive Dialogue if available */}
          {topic.dialogue && topic.dialogue.length > 0 && (
            <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b pb-2 border-gray-100">
                <h3 className="font-display font-bold text-base text-[#181c1d] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#00666e]">
                    forum
                  </span>
                  <span>Dialogue oral (حوار)</span>
                </h3>
                <span className="text-xs font-label text-gray-500">
                  Cliquez pour écouter chaque réplique
                </span>
              </div>

              <div className="space-y-3">
                {topic.dialogue.map((line, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#eaefef] border border-[#dfe3e3] space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-xs text-[#00666e] uppercase tracking-wider">
                        🗣️ {line.speaker}
                      </span>
                      <button
                        onClick={() => speakText(line.textFr)}
                        className="text-xs bg-[#00666e] text-white px-2.5 py-1 rounded-full font-bold flex items-center gap-1 hover:bg-[#004f55] transition-colors shadow-sm"
                      >
                        <span className="material-symbols-outlined text-sm">volume_up</span>
                        <span>Écouter</span>
                      </button>
                    </div>
                    <p className="text-sm font-medium text-[#181c1d] font-body">
                      « {line.textFr} »
                    </p>
                    {line.textAr && (
                      <p className="text-xs text-[#545f6f] font-body" dir="rtl">
                        {line.textAr}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Oral Questions */}
          {topic.oralQuestions && topic.oralQuestions.length > 0 && (
            <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-4">
              <h3 className="font-display font-bold text-base text-[#181c1d] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00666e]">
                  quiz
                </span>
                <span>Compréhension de l'oral (أسئلة الفهم الشفهي)</span>
              </h3>

              <div className="space-y-4">
                {topic.oralQuestions.map((q) => {
                  const selected = selectedAnswers[q.id];
                  const isAnswered = selected !== undefined;

                  return (
                    <div key={q.id} className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] space-y-3">
                      <p className="font-display font-bold text-sm text-[#181c1d]">
                        {q.question}
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const isCorrect = optIdx === q.answerIndex;
                          const isSelected = selected === optIdx;

                          let btnStyle = "bg-white text-[#181c1d] border-[#dfe3e3] hover:border-[#00666e]";
                          if (isAnswered) {
                            if (isCorrect) {
                              btnStyle = "bg-emerald-100 text-emerald-900 border-emerald-500 font-bold";
                            } else if (isSelected) {
                              btnStyle = "bg-red-100 text-red-900 border-red-500 font-bold";
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectOption(q.id, optIdx)}
                              className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {isAnswered && isCorrect && (
                                <span className="material-symbols-outlined text-emerald-600 text-lg">check_circle</span>
                              )}
                              {isAnswered && isSelected && !isCorrect && (
                                <span className="material-symbols-outlined text-red-600 text-lg">cancel</span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {showExplanations[q.id] && (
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
        </div>
      )}

      {/* ============================================================ */}
      {/* DISCIPLINE 2: ÉCRIT LESSON (Reading Text, Questions, Production) */}
      {/* ============================================================ */}
      {category.id === 'ecrit' && topic.readingPassage && (
        <div className="space-y-6">
          {/* Main Reading Text Paragraph */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-[#dfe3e3] shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3 border-gray-100">
              <div>
                <span className="font-label text-[10px] font-bold text-[#00666e] uppercase tracking-wider block">
                  Texte de lecture et d'analyse (النص المكتوب)
                </span>
                <h2 className="font-display font-bold text-lg sm:text-xl text-[#181c1d]">
                  {topic.readingPassage.title}
                </h2>
                {topic.readingPassage.titleAr && (
                  <p className="text-xs text-gray-500 font-body" dir="rtl">
                    {topic.readingPassage.titleAr}
                  </p>
                )}
              </div>
              <button
                onClick={() => {
                  if (topic.readingPassage) {
                    speakText(topic.readingPassage.text);
                  }
                }}
                className="bg-[#00666e] text-white p-2.5 rounded-full hover:bg-[#004f55] transition-colors shadow-sm shrink-0"
                title="Écouter tout le texte"
              >
                <span className="material-symbols-outlined text-xl">volume_up</span>
              </button>
            </div>

            {/* Paragraph Box */}
            <div className="bg-[#f9fbfb] p-4 sm:p-5 rounded-2xl border border-[#dfe3e3] leading-relaxed text-sm sm:text-base text-[#181c1d] font-body whitespace-pre-line shadow-inner">
              {topic.readingPassage.text}
            </div>

            {/* Vocabulary Help Cards if available */}
            {topic.readingPassage.vocabularyList && topic.readingPassage.vocabularyList.length > 0 && (
              <div className="bg-[#eaefef] p-4 rounded-2xl space-y-2 border border-[#dfe3e3]">
                <h4 className="font-display font-bold text-xs text-[#00666e] uppercase tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm">menu_book</span>
                  <span>Aide au vocabulaire du texte (مساعدة لغوية)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {topic.readingPassage.vocabularyList.map((item, idx) => (
                    <div key={idx} className="bg-white p-2.5 rounded-xl border border-[#dfe3e3] text-xs space-y-0.5">
                      <div className="flex justify-between font-bold text-[#181c1d]">
                        <span>{item.wordFr}</span>
                        <span className="text-[#00666e]" dir="rtl">{item.wordAr}</span>
                      </div>
                      <p className="text-[11px] text-[#545f6f]">{item.meaningFr}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Comprehension Questions */}
          <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-4">
            <h3 className="font-display font-bold text-base text-[#181c1d] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#00666e]">
                analytics
              </span>
              <span>Compréhension et analyse du texte (أسئلة الفهم والتحليل)</span>
            </h3>

            <div className="space-y-4">
              {topic.readingPassage.questions.map((q) => {
                const selected = selectedAnswers[q.id];
                const isAnswered = selected !== undefined;

                return (
                  <div key={q.id} className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] space-y-3">
                    <p className="font-display font-bold text-sm text-[#181c1d]">
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isCorrect = optIdx === q.answerIndex;
                        const isSelected = selected === optIdx;

                        let btnStyle = "bg-white text-[#181c1d] border-[#dfe3e3] hover:border-[#00666e]";
                        if (isAnswered) {
                          if (isCorrect) {
                            btnStyle = "bg-emerald-100 text-emerald-900 border-emerald-500 font-bold";
                          } else if (isSelected) {
                            btnStyle = "bg-red-100 text-red-900 border-red-500 font-bold";
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {isAnswered && isCorrect && (
                              <span className="material-symbols-outlined text-emerald-600 text-lg">check_circle</span>
                            )}
                            {isAnswered && isSelected && !isCorrect && (
                              <span className="material-symbols-outlined text-red-600 text-lg">cancel</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {showExplanations[q.id] && (
                      <p className="text-xs bg-teal-50 text-[#00666e] p-3 rounded-xl border border-teal-200">
                        💡 <strong>Explication :</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Written Production Activity */}
          {topic.readingPassage.productionExercise && (
            <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-4">
              <h3 className="font-display font-bold text-base text-[#181c1d] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00666e]">
                  draw
                </span>
                <span>Production écrite (التعبير الكتابي)</span>
              </h3>

              <div className="bg-[#eaefef] p-4 rounded-2xl space-y-2 border border-[#dfe3e3]">
                <p className="text-xs sm:text-sm font-bold text-[#181c1d]">
                  {topic.readingPassage.productionExercise.prompt}
                </p>
                <p className="text-xs text-[#00666e]" dir="rtl">
                  {topic.readingPassage.productionExercise.promptAr}
                </p>
                <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded-xl border border-amber-200">
                  💡 <strong>Indice :</strong> {topic.readingPassage.productionExercise.hint}
                </p>
              </div>

              <textarea
                value={userWrittenAnswer}
                onChange={(e) => setUserWrittenAnswer(e.target.value)}
                placeholder="Rédige ta réponse ici..."
                rows={3}
                className="w-full p-3.5 rounded-2xl border-2 border-[#dfe3e3] focus:border-[#00666e] outline-none text-sm text-[#181c1d] font-body bg-[#f6fafa]"
              />

              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowSampleAnswer(!showSampleAnswer)}
                  className="text-xs font-bold text-[#00666e] underline hover:text-[#004f55]"
                >
                  {showSampleAnswer ? "Masquer la réponse modèle" : "Voir un exemple de réponse (نموذج إجابة)"}
                </button>
                {userWrittenAnswer.length > 5 && (
                  <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">check</span>
                    Bravo pour ton effort !
                  </span>
                )}
              </div>

              {showSampleAnswer && (
                <div className="bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200 text-xs text-emerald-900 space-y-1">
                  <p className="font-bold">Exemple de production modèle :</p>
                  <p className="italic font-body">« {topic.readingPassage.productionExercise.sampleAnswer} »</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* DISCIPLINE 3, 4, 5: VOCABULAIRE, GRAMMAIRE, CONJUGAISON */}
      {/* ============================================================ */}
      {(category.id === 'vocabulaire' || category.id === 'grammaire' || category.id === 'conjugaison') && (
        <div className="space-y-6">
          {/* Rules Summary Cards */}
          {topic.rules && topic.rules.length > 0 && (
            <div className="space-y-4">
              {topic.rules.map((rule, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-3">
                  <div className="flex items-center justify-between border-b pb-2 border-gray-100">
                    <h3 className="font-display font-bold text-base text-[#00666e]">
                      {rule.title}
                    </h3>
                    {rule.titleAr && (
                      <span className="text-xs font-bold text-gray-500" dir="rtl">
                        {rule.titleAr}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[#181c1d] leading-relaxed font-body whitespace-pre-line">
                    {rule.explanation}
                  </p>

                  <div className="bg-[#eaefef] p-3.5 rounded-2xl border border-[#dfe3e3] space-y-2">
                    <span className="text-[11px] font-bold text-[#00666e] uppercase tracking-wider block">
                      Exemples (أمثلة) :
                    </span>
                    <div className="space-y-1.5">
                      {rule.examples.map((ex, exIdx) => (
                        <div key={exIdx} className="bg-white p-2.5 rounded-xl border border-[#dfe3e3] text-xs">
                          <p className="font-bold text-[#181c1d]">« {ex.fr} »</p>
                          <p className="text-[#545f6f] mt-0.5" dir="rtl">{ex.ar}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Interactive Fill-Gap / Texte à trous Exercise */}
          {topic.fillGapExercise && (
            <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-4">
              <h3 className="font-display font-bold text-base text-[#181c1d] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00666e]">
                  edit_note
                </span>
                <span>Exercice d'application (تطبيق)</span>
              </h3>
              <p className="text-xs text-[#545f6f]">
                {topic.fillGapExercise.instruction}
              </p>

              <div className="space-y-4">
                {topic.fillGapExercise.sentences.map((sentence, sIdx) => {
                  const selectedWord = fillGapUserWords[sIdx];
                  const isCorrect = selectedWord === sentence.correctWord;

                  return (
                    <div key={sIdx} className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] space-y-2">
                      <p className="text-sm font-medium text-[#181c1d] leading-snug">
                        {sentence.textBefore}
                        <span className={`px-2 py-0.5 mx-1 rounded font-bold border ${
                          selectedWord
                            ? isCorrect
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-400'
                              : 'bg-red-100 text-red-800 border-red-400'
                            : 'bg-amber-100 text-amber-800 border-amber-300'
                        }`}>
                          {selectedWord || '...'}
                        </span>
                        {sentence.textAfter}
                      </p>
                      <p className="text-xs text-[#545f6f]" dir="rtl">
                        {sentence.translationAr}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {sentence.options.map((opt, optIdx) => (
                          <button
                            key={optIdx}
                            onClick={() => setFillGapUserWords(prev => ({ ...prev, [sIdx]: opt }))}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                              selectedWord === opt
                                ? 'bg-[#00666e] text-white border-[#00666e]'
                                : 'bg-white text-[#181c1d] border-[#dfe3e3] hover:border-[#00666e]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Interactive Quiz Questions if available */}
          {topic.quizQuestions && topic.quizQuestions.length > 0 && (
            <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-4">
              <h3 className="font-display font-bold text-base text-[#181c1d] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#00666e]">
                  extension
                </span>
                <span>Mini Quiz de vérification (اختبار قصير)</span>
              </h3>

              <div className="space-y-4">
                {topic.quizQuestions.map((q) => {
                  const selected = selectedAnswers[q.id];
                  const isAnswered = selected !== undefined;

                  return (
                    <div key={q.id} className="bg-[#f6fafa] p-4 rounded-2xl border border-[#dfe3e3] space-y-3">
                      <p className="font-display font-bold text-sm text-[#181c1d]">
                        {q.question}
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const isCorrect = optIdx === q.answerIndex;
                          const isSelected = selected === optIdx;

                          let btnStyle = "bg-white text-[#181c1d] border-[#dfe3e3] hover:border-[#00666e]";
                          if (isAnswered) {
                            if (isCorrect) {
                              btnStyle = "bg-emerald-100 text-emerald-900 border-emerald-500 font-bold";
                            } else if (isSelected) {
                              btnStyle = "bg-red-100 text-red-900 border-red-500 font-bold";
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectOption(q.id, optIdx)}
                              className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {isAnswered && isCorrect && (
                                <span className="material-symbols-outlined text-emerald-600 text-lg">check_circle</span>
                              )}
                              {isAnswered && isSelected && !isCorrect && (
                                <span className="material-symbols-outlined text-red-600 text-lg">cancel</span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {showExplanations[q.id] && (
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
        </div>
      )}

      {/* 3. Interactive 6 Exercise Types Suite */}
      <LessonExercisesSuite data={exercisesSuite} />

      {/* Footer Navigation Button to Assistant */}
      <div className="pt-2 text-center">
        <button
          onClick={() => onNavigate('assistant-intelligent')}
          className="w-full bg-gradient-to-r from-[#00666e] via-[#00818b] to-[#278087] text-white font-label font-bold p-4 rounded-2xl shadow-md hover:shadow-lg transition-all flex flex-col items-center justify-center gap-1.5 border-b-4 border-[#004f55] hover:brightness-105 active:translate-y-0.5"
        >
          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <span className="material-symbols-outlined text-xl ms-fill text-[#8ff2fd]">smart_toy</span>
            <span>Une question sur ce chapitre ? Demande à Bout de Ficelle AI !</span>
          </div>
          <p className="text-xs font-semibold text-[#f5feff]/90 font-arabic" dir="rtl">
            💡 لديك سؤال حول هذا الفصل؟ اسأل "Bout de Ficelle AI" الذكي!
          </p>
        </button>
      </div>
    </div>
  );
};
