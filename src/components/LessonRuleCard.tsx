import React from 'react';
import { LessonRuleData } from '../data/lessonExercisesGenerator';

interface LessonRuleCardProps {
  data: LessonRuleData;
}

export const LessonRuleCard: React.FC<LessonRuleCardProps> = ({ data }) => {
  // Determine note box styling based on note type
  let noteStyle = {
    bg: 'bg-amber-50/90 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800/50',
    titleColor: 'text-amber-900 dark:text-amber-300',
    badgeBg: 'bg-amber-500 text-white',
    icon: 'lightbulb'
  };

  if (data.importantNote.type === 'exception') {
    noteStyle = {
      bg: 'bg-rose-50/90 dark:bg-rose-950/30',
      border: 'border-rose-200 dark:border-rose-800/50',
      titleColor: 'text-rose-900 dark:text-rose-300',
      badgeBg: 'bg-rose-500 text-white',
      icon: 'priority_high'
    };
  } else if (data.importantNote.type === 'difference') {
    noteStyle = {
      bg: 'bg-indigo-50/90 dark:bg-indigo-950/30',
      border: 'border-indigo-200 dark:border-indigo-800/50',
      titleColor: 'text-indigo-900 dark:text-indigo-300',
      badgeBg: 'bg-indigo-600 text-white',
      icon: 'sync_alt'
    };
  }

  return (
    <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-4 relative overflow-hidden">
      {/* Top Header Banner */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#00666e] text-white flex items-center justify-center shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-xl ms-fill">
              {data.icon || 'menu_book'}
            </span>
          </div>
          <div>
            <h3 className="font-display font-extrabold text-base text-[#181c1d]">
              {data.title}
            </h3>
            {data.titleAr && (
              <p className="text-xs font-bold text-[#00666e] font-arabic" dir="rtl">
                {data.titleAr}
              </p>
            )}
          </div>
        </div>
        <span className="text-[10px] font-label font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#00666e]/10 text-[#00666e]">
          Règle du cours
        </span>
      </div>

      {/* 1. Concise Rule Explanation */}
      <div className="bg-[#f0f7f7] p-4 rounded-2xl border border-[#00666e]/20 space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#00666e] uppercase tracking-wider">
          <span className="material-symbols-outlined text-base">auto_stories</span>
          <span>Explication de la règle (شرح القاعدة) :</span>
        </div>
        <p className="text-sm font-medium text-[#181c1d] leading-relaxed font-body">
          {data.ruleExplanation}
        </p>
        {data.ruleExplanationAr && (
          <p className="text-xs text-[#545f6f] font-arabic font-bold pt-0.5" dir="rtl">
            {data.ruleExplanationAr}
          </p>
        )}
      </div>

      {/* 2. Concrete Examples */}
      {data.examples && data.examples.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-display font-bold text-xs text-[#00666e] uppercase tracking-wider flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm">fact_check</span>
            <span>Exemples d'illustration (أمثلة توضيحية) :</span>
          </h4>

          <div className="space-y-2">
            {data.examples.map((ex, idx) => (
              <div
                key={idx}
                className="bg-[#f6fafa] p-3 rounded-2xl border border-[#dfe3e3] space-y-1"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs sm:text-sm font-bold text-[#181c1d] font-body">
                    « {ex.fr} »
                  </p>
                  {ex.highlight && (
                    <span className="text-[10px] font-extrabold bg-[#00666e] text-white px-2 py-0.5 rounded-full shrink-0">
                      {ex.highlight}
                    </span>
                  )}
                </div>
                {ex.ar && (
                  <p className="text-xs text-[#545f6f] font-arabic" dir="rtl">
                    {ex.ar}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Important Note / Key Takeaway Card */}
      {data.importantNote && (
        <div className={`p-4 rounded-2xl border ${noteStyle.bg} ${noteStyle.border} space-y-2 shadow-2xs`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`w-7 h-7 rounded-xl ${noteStyle.badgeBg} flex items-center justify-center shrink-0 shadow-2xs`}>
                <span className="material-symbols-outlined text-base">
                  {noteStyle.icon}
                </span>
              </span>
              <h4 className={`font-display font-extrabold text-xs sm:text-sm ${noteStyle.titleColor}`}>
                {data.importantNote.title}
              </h4>
            </div>
            {data.importantNote.titleAr && (
              <span className="text-xs font-bold text-gray-600 font-arabic" dir="rtl">
                {data.importantNote.titleAr}
              </span>
            )}
          </div>

          <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-relaxed font-body">
            {data.importantNote.contentFr}
          </p>

          {data.importantNote.contentAr && (
            <p className="text-xs font-bold text-gray-700 font-arabic pt-1 border-t border-black/5" dir="rtl">
              {data.importantNote.contentAr}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
