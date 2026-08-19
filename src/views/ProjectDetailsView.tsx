import React, { useState } from 'react';
import { CURRICULUM_PROJECTS, ProjectData, DisciplineCategory, LessonTopic } from '../data/curriculumData';
import { LessonTopicView } from './LessonTopicView';
import { ActiveView } from '../types';
import { ASSETS } from '../data/appData';
import { BfLogo } from '../components/BfLogo';

interface ProjectDetailsViewProps {
  onNavigate: (view: ActiveView) => void;
}

export const ProjectDetailsView: React.FC<ProjectDetailsViewProps> = ({ onNavigate }) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>('p1');
  const [selectedCategory, setSelectedCategory] = useState<DisciplineCategory | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<LessonTopic | null>(null);

  const currentProject = CURRICULUM_PROJECTS.find(p => p.id === selectedProjectId) || CURRICULUM_PROJECTS[0];

  // If a topic is selected, render the dedicated LessonTopicView!
  if (selectedCategory && selectedTopic) {
    return (
      <LessonTopicView
        project={currentProject}
        category={selectedCategory}
        topic={selectedTopic}
        onBack={() => setSelectedTopic(null)}
        onNavigate={onNavigate}
      />
    );
  }

  return (
    <div className="pt-20 pb-28 px-4 max-w-2xl mx-auto space-y-6">
      {/* 3D App Title */}
      <div className="flex flex-col items-center justify-center text-center pt-2">
        <BfLogo className="h-20 w-auto drop-shadow-md" />
        <h1 className="text-xl sm:text-2xl font-bold font-display text-[#00666e] mt-1.5 leading-snug max-w-md">
          Une plateforme pédagogique basée sur le programme officiel annuel du BEM
        </h1>
        <div className="mt-2 space-y-0.5 max-w-lg">
          <p className="text-xs sm:text-sm font-semibold text-[#3e494a] leading-normal">
            Commence par le Projet 01, puis enchaîne avec le Projet 02 et enfin le Projet 03 dans l'ordre.
          </p>
          <p className="text-xs font-bold text-[#00666e] font-arabic" dir="rtl">
            (ابدأ بالمشروع 01، ثم واصل مع المشروع 02 وأخيراً المشروع 03 بالترتيب)
          </p>
        </div>
      </div>

      {/* Project Selector Tabs (Projet 01, Projet 02, Projet 03) */}
      <div className="flex p-1.5 bg-[#eaefef] rounded-2xl border border-[#dfe3e3] gap-1 shadow-inner">
        {CURRICULUM_PROJECTS.map((proj) => {
          const isActive = proj.id === selectedProjectId;

          return (
            <button
              key={proj.id}
              onClick={() => {
                setSelectedProjectId(proj.id);
                setSelectedCategory(null);
                setSelectedTopic(null);
              }}
              className={`flex-1 py-2.5 px-2 rounded-xl text-center transition-all flex flex-col items-center justify-center font-display ${
                isActive
                  ? 'bg-[#00666e] text-white shadow-sm font-bold'
                  : 'text-[#3e494a] hover:bg-white/50 font-semibold'
              }`}
            >
              <span className="text-xs uppercase tracking-wider">{proj.code}</span>
              <span className="text-[11px] truncate max-w-[120px] font-normal" dir="rtl">
                {proj.titleAr}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Project Card Callout */}
      <div className="bg-white rounded-3xl p-5 border-2 border-[#dfe3e3] shadow-sm space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#00666e]/10 text-[#00666e] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-3xl">
              {currentProject.icon}
            </span>
          </div>
          <div>
            <span className="text-xs font-bold text-[#00666e] font-label uppercase tracking-wider">
              {currentProject.code}
            </span>
            <h2 className="text-xl font-bold font-display text-[#181c1d]">
              {currentProject.title}
            </h2>
            <p className="text-xs text-[#545f6f] font-bold" dir="rtl">
              {currentProject.titleAr}
            </p>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[#3e494a] leading-relaxed font-body">
          {currentProject.description}
        </p>

        {/* Progress Bar */}
        <div className="space-y-1 pt-1">
          <div className="flex justify-between text-xs font-bold text-[#3e494a]">
            <span>Progression du projet</span>
            <span className="text-[#00666e]">{currentProject.progressPercent}%</span>
          </div>
          <div className="h-2.5 w-full bg-[#dfe3e3] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#00666e] transition-all duration-500 rounded-full"
              style={{ width: `${currentProject.progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Category List or Category Topic Expansion */}
      {!selectedCategory ? (
        <div className="space-y-3">
          <h3 className="font-display font-bold text-sm text-[#181c1d] uppercase tracking-wider px-1">
            Disciplines d'apprentissage (المواد والمحاور)
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {currentProject.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat)}
                className="group relative flex items-center justify-between bg-white rounded-2xl p-4 text-left transition-all active:translate-y-0.5 shadow-sm hover:shadow-md border-2 border-[#dfe3e3] hover:border-[#00666e]"
              >
                <div className="flex items-center gap-3.5">
                  <div className={`w-12 h-12 rounded-2xl ${cat.bgColor} ${cat.color} flex items-center justify-center shrink-0 shadow-inner`}>
                    <span className="material-symbols-outlined text-2xl ms-fill">
                      {cat.icon}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold font-display text-[#181c1d]">
                        {cat.title}
                      </h4>
                      <span className="text-xs text-[#00666e] font-bold" dir="rtl">
                        ({cat.titleAr})
                      </span>
                    </div>
                    <p className="text-xs text-[#545f6f] mt-0.5 font-label">
                      {cat.topics.length} leçon{cat.topics.length > 1 ? 's' : ''} disponible{cat.topics.length > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full bg-[#eaefef] flex items-center justify-center group-hover:bg-[#00666e] group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Selected Category Topic List */
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-[#eaefef] p-3 rounded-2xl border border-[#dfe3e3]">
            <div className="flex items-center gap-2.5">
              <div className={`w-9 h-9 rounded-xl ${selectedCategory.bgColor} ${selectedCategory.color} flex items-center justify-center`}>
                <span className="material-symbols-outlined text-xl">
                  {selectedCategory.icon}
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[#181c1d]">
                  {selectedCategory.title}
                </h3>
                <span className="text-xs text-[#00666e] font-bold" dir="rtl">
                  {selectedCategory.titleAr}
                </span>
              </div>
            </div>
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-xs font-bold text-[#00666e] hover:underline"
            >
              Changer de discipline
            </button>
          </div>

          <div className="space-y-3">
            {selectedCategory.topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className="w-full bg-white rounded-2xl p-4 text-left border-2 border-[#dfe3e3] hover:border-[#00666e] transition-all shadow-sm hover:shadow-md space-y-2 group"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display font-bold text-sm text-[#181c1d] group-hover:text-[#00666e] transition-colors leading-snug">
                    {topic.title}
                  </h4>
                  <span className="material-symbols-outlined text-[#00666e] text-lg shrink-0">
                    arrow_forward
                  </span>
                </div>
                <p className="text-xs font-bold text-[#00666e] font-body" dir="rtl">
                  {topic.titleAr}
                </p>
                <p className="text-xs text-[#545f6f] font-body">
                  {topic.objective}
                </p>

                <div className="flex items-center gap-2 pt-1 text-[11px] text-[#00666e] font-label font-bold">
                  {selectedCategory.id === 'oral' && (
                    <span className="inline-flex items-center gap-1 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                      <span className="material-symbols-outlined text-xs">volume_up</span> Audio IA
                    </span>
                  )}
                  {selectedCategory.id === 'ecrit' && (
                    <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 px-2 py-0.5 rounded-md border border-amber-200">
                      <span className="material-symbols-outlined text-xs">article</span> Texte de lecture
                    </span>
                  )}
                  <span className="text-gray-400">• Cliquez pour démarrer la leçon</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
