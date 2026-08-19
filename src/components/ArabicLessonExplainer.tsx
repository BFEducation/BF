import React, { useState } from 'react';
import { ArabicExplanationData } from '../data/lessonExercisesGenerator';

interface ArabicLessonExplainerProps {
  data: ArabicExplanationData;
}

export const ArabicLessonExplainer: React.FC<ArabicLessonExplainerProps> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full space-y-3">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-3.5 px-5 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-label font-extrabold text-sm rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-between group active:scale-[0.99]"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-xl">translate</span>
          </div>
          <div className="text-left">
            <span className="block text-sm font-bold" dir="rtl">
              🌍 اشرح لي بالعربية (Explication en arabe)
            </span>
            <span className="block text-[11px] text-amber-100 font-medium">
              تبسيط كامل للقاعدة مع أمثلة ومفردات مفسرة
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-xl text-xs font-bold">
          <span>{isOpen ? 'إخفاء' : 'عرض الشرح'}</span>
          <span className={`material-symbols-outlined text-lg transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            keyboard_arrow_down
          </span>
        </div>
      </button>

      {/* Expanded Arabic Explanation Card */}
      {isOpen && (
        <div className="bg-gradient-to-br from-amber-50/90 via-orange-50/60 to-amber-50 rounded-3xl p-5 sm:p-6 border-2 border-amber-300/80 shadow-md space-y-4 animate-fadeIn" dir="rtl">
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-3 border-amber-200">
            <div className="flex items-center gap-2">
              <span className="text-2xl">💡</span>
              <h3 className="font-display font-bold text-base text-amber-900">
                {data.titleAr}
              </h3>
            </div>
            <span className="bg-amber-200 text-amber-900 text-[10px] font-bold px-2.5 py-1 rounded-full">
              شرح مبسط
            </span>
          </div>

          {/* Simplified Summary */}
          <div className="bg-white p-4 rounded-2xl border border-amber-200/80 shadow-2xs space-y-2">
            <h4 className="font-bold text-xs text-amber-800 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">info</span>
              <span>الملخص التوضيحي للدرس:</span>
            </h4>
            <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-body">
              {data.simplifiedSummaryAr}
            </p>
          </div>

          {/* Key Vocabulary Table */}
          {data.keyVocabularyAr && data.keyVocabularyAr.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-bold text-xs text-amber-800 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">menu_book</span>
                <span>المفردات والأدوات الأساسية للدرس:</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {data.keyVocabularyAr.map((item, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-amber-200 text-xs space-y-1">
                    <div className="flex justify-between items-center font-bold text-gray-900">
                      <span dir="ltr" className="text-[#00666e] bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                        {item.wordFr}
                      </span>
                      <span className="text-amber-900">{item.wordAr}</span>
                    </div>
                    {item.noteAr && (
                      <p className="text-[11px] text-gray-600">{item.noteAr}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Examples Section */}
          {data.examplesAr && data.examplesAr.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-bold text-xs text-amber-800 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base">forum</span>
                <span>أمثلة توضيحية جملة بجملة:</span>
              </h4>
              <div className="space-y-2">
                {data.examplesAr.map((ex, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-amber-200 text-xs space-y-1">
                    <p dir="ltr" className="font-bold text-[#181c1d] font-body">
                      « {ex.sentenceFr} »
                    </p>
                    <p className="text-amber-900 font-medium">
                      👈 {ex.sentenceAr}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Memory Tip Box */}
          {data.memoryTipAr && (
            <div className="bg-amber-100/80 p-3.5 rounded-2xl border border-amber-300 text-xs text-amber-900 font-medium flex items-start gap-2">
              <span className="text-lg shrink-0">⭐</span>
              <p>{data.memoryTipAr}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
