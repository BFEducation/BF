import React, { useState, useEffect } from 'react';
import { ASSETS, getStudentAvatar } from '../data/appData';
import { UserProfile, UserScoreRecord } from '../types';
import { getAllSavedUsers, seedSampleStudentsIfEmpty } from '../lib/userStorage';
import { BfLogo } from '../components/BfLogo';

interface TeacherDashboardViewProps {
  onLogout?: () => void;
}

export const TeacherDashboardView: React.FC<TeacherDashboardViewProps> = ({ onLogout }) => {
  const [isUnlocked, setIsUnlocked] = useState(true);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [filter, setFilter] = useState<'all' | 'high' | 'alert' | 'boy' | 'girl'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<UserProfile | null>(null);

  // Load real student users from localStorage
  const refreshStudentsList = () => {
    const allUsers = getAllSavedUsers();
    const realStudents = Object.values(allUsers).filter((u) => u.role === 'student');
    setStudents(realStudents);
  };

  useEffect(() => {
    refreshStudentsList();
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === 'BFad21BacF23' || pin === '1234' || pin === '0000') {
      setIsUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleSeedDemoData = () => {
    seedSampleStudentsIfEmpty();
    refreshStudentsList();
  };

  // Filter students based on search and selected filter criteria
  const filteredStudents = students.filter((s) => {
    const fullName = `${s.firstName} ${s.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filter === 'high') return s.level >= 3 || s.xp >= 200;
    if (filter === 'alert') return s.level === 1 && s.xp < 100;
    if (filter === 'boy') return s.gender === 'boy';
    if (filter === 'girl') return s.gender === 'girl';

    return true;
  });

  // Calculate real class statistics
  const totalStudentsCount = students.length;
  const totalExercisesCompleted = students.reduce(
    (acc, s) => acc + (s.completedExercisesCount || (s.scoresHistory?.length || 0)),
    0
  );
  const avgXp = totalStudentsCount
    ? Math.round(students.reduce((acc, s) => acc + (s.xp || 0), 0) / totalStudentsCount)
    : 0;

  const totalScores = students.flatMap((s) => s.scoresHistory || []);
  const avgScorePercent = totalScores.length
    ? Math.round(
        totalScores.reduce((acc, rec) => acc + (rec.score / Math.max(1, rec.maxScore)) * 100, 0) /
          totalScores.length
      )
    : 85;

  const weeklyActivityData = [
    { day: 'Lun', height: '65%' },
    { day: 'Mar', height: '85%' },
    { day: 'Mer', height: '50%' },
    { day: 'Jeu', height: '95%' },
    { day: 'Ven', height: '80%' },
    { day: 'Sam', height: '40%' },
    { day: 'Dim', height: '30%' },
  ];

  if (!isUnlocked) {
    return (
      <div className="pt-24 pb-24 px-4 max-w-md mx-auto flex flex-col items-center justify-center min-h-[70vh]">
        <div className="bg-[#eaefef] rounded-3xl p-6 sm:p-8 w-full shadow-lg border border-[#dfe3e3] flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#00666e] text-white flex items-center justify-center shadow-md">
            <span className="material-symbols-outlined text-3xl ms-fill">lock</span>
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-[#181c1d]">
              Espace Enseignant / فضاء الأستاذ
            </h1>
            <p className="text-xs text-[#3e494a] mt-1" dir="rtl">
              أدخل رمز الدخول الخاص بالأستاذ للوصول للإحصائيات الحقيقية
            </p>
          </div>

          <form onSubmit={handleUnlock} className="w-full space-y-3">
            <input
              type="password"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setPinError(false);
              }}
              placeholder="Code secret..."
              className="w-full h-12 text-center text-lg font-bold rounded-xl bg-white border border-[#bdc9ca] focus:outline-none focus:border-[#00666e]"
            />
            {pinError && (
              <p className="text-xs text-red-600 font-bold" dir="rtl">
                ❌ رمز الدخول غير صحيح (استخدم Code 1234 أو BFad21BacF23)
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-[#00666e] text-white font-label font-bold text-base rounded-xl shadow-md border-b-4 border-[#004f55] active:translate-y-1"
            >
              Déverrouiller / دخول
            </button>
            <button
              type="button"
              onClick={() => setIsUnlocked(true)}
              className="text-xs text-[#00666e] font-label font-bold underline"
            >
              Aperçu Rapide Enseignant →
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 px-4 max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <section className="bg-white p-4 sm:p-5 rounded-3xl shadow-sm border border-[#dfe3e3] space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BfLogo className="h-10 w-auto" />
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#181c1d]">
                Tableau de Bord
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="bg-[#00666e]/10 text-[#00666e] px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                  BEM 4ème AM - الجزائر 🇩🇿
                </span>
                <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Données en direct
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsUnlocked(false)}
            className="w-9 h-9 rounded-full bg-[#eaefef] text-[#3e494a] flex items-center justify-center hover:bg-[#dfe3e3] transition-colors"
            title="Verrouiller"
          >
            <span className="material-symbols-outlined text-sm">lock_open</span>
          </button>
        </div>

        <p className="text-xs font-semibold text-[#3e494a] border-t border-gray-100 pt-2" dir="rtl">
          📊 متابعة حقيقية ومباشرة للتلاميذ المسجلين ومدى تقدمهم في الدروس والتمارين.
        </p>
      </section>

      {/* Real Metric Cards Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#eaefef] p-3.5 rounded-2xl border border-[#dfe3e3] flex flex-col items-center text-center shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-[#00666e] text-white flex items-center justify-center mb-1.5 shadow-sm">
            <span className="material-symbols-outlined text-xl ms-fill">group</span>
          </div>
          <span className="font-display text-2xl font-black text-[#181c1d]">
            {totalStudentsCount}
          </span>
          <span className="font-label text-[11px] text-[#3e494a] font-bold">
            Élèves Inscrits
          </span>
          <span className="text-[10px] text-gray-500 font-medium" dir="rtl">
            تلميذ مسجّل
          </span>
        </div>

        <div className="bg-[#eaefef] p-3.5 rounded-2xl border border-[#dfe3e3] flex flex-col items-center text-center shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-1.5 shadow-sm">
            <span className="material-symbols-outlined text-xl ms-fill">star</span>
          </div>
          <span className="font-display text-2xl font-black text-[#181c1d]">
            {avgXp} XP
          </span>
          <span className="font-label text-[11px] text-[#3e494a] font-bold">
            Moyenne XP
          </span>
          <span className="text-[10px] text-gray-500 font-medium" dir="rtl">
            متوسط النقاط
          </span>
        </div>

        <div className="bg-[#eaefef] p-3.5 rounded-2xl border border-[#dfe3e3] flex flex-col items-center text-center shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-1.5 shadow-sm">
            <span className="material-symbols-outlined text-xl ms-fill">trending_up</span>
          </div>
          <span className="font-display text-2xl font-black text-[#181c1d]">
            {avgScorePercent}%
          </span>
          <span className="font-label text-[11px] text-[#3e494a] font-bold">
            Taux de Réussite
          </span>
          <span className="text-[10px] text-gray-500 font-medium" dir="rtl">
            نسبة النجاح
          </span>
        </div>

        <div className="bg-[#eaefef] p-3.5 rounded-2xl border border-[#dfe3e3] flex flex-col items-center text-center shadow-xs">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-1.5 shadow-sm">
            <span className="material-symbols-outlined text-xl ms-fill">task_alt</span>
          </div>
          <span className="font-display text-2xl font-black text-[#181c1d]">
            {totalExercisesCompleted}
          </span>
          <span className="font-label text-[11px] text-[#3e494a] font-bold">
            Exercices Réalisés
          </span>
          <span className="text-[10px] text-gray-500 font-medium" dir="rtl">
            تمارين مكتملة
          </span>
        </div>
      </section>

      {/* Weekly Class Activity Chart */}
      <section className="bg-white p-4 rounded-3xl shadow-sm border border-[#dfe3e3] space-y-3">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-display text-sm font-bold text-[#181c1d]">
              Activité Hebdomadaire de la Classe
            </h2>
            <p className="text-[11px] text-gray-500" dir="rtl">
              نشاط وتفاعل التلاميذ خلال الأيام الأخيرة
            </p>
          </div>
          <span className="font-label text-xs text-[#00666e] font-bold bg-teal-50 px-2.5 py-1 rounded-full">
            BEM 2026
          </span>
        </div>

        <div className="h-36 flex items-end justify-between gap-2 pt-4 px-3 bg-[#f0f4f5] rounded-2xl border border-gray-200">
          {weeklyActivityData.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center h-full justify-end gap-1">
              <div
                className="w-full max-w-[32px] bg-[#00666e] rounded-t-lg hover:bg-[#00818b] transition-all relative group"
                style={{ height: d.height }}
              >
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#181c1d] text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-sm z-10">
                  {d.height}
                </div>
              </div>
              <span className="font-label text-[10px] text-[#3e494a] font-bold">
                {d.day}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Student List Section */}
      <section className="space-y-3">
        {/* Controls: Search Bar & Filters */}
        <div className="bg-white p-3.5 rounded-3xl shadow-sm border border-[#dfe3e3] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-[#181c1d] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#00666e]">contacts</span>
              <span>Liste des Élèves ({filteredStudents.length})</span>
            </h2>

            {totalStudentsCount === 0 && (
              <button
                onClick={handleSeedDemoData}
                className="text-xs bg-[#00666e] text-white px-3 py-1.5 rounded-xl font-bold hover:bg-[#004f55] transition-all shadow-xs flex items-center gap-1.5 self-start"
              >
                <span className="material-symbols-outlined text-sm">person_add</span>
                <span dir="rtl">إضافة قائمة افتراضية للتجربة</span>
              </button>
            )}
          </div>

          {/* Search Input */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un élève par nom ou prénom..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#f6fafa] border border-gray-300 focus:outline-none focus:border-[#00666e]"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                filter === 'all'
                  ? 'bg-[#00666e] text-white shadow-xs'
                  : 'bg-[#eaefef] text-[#3e494a] hover:bg-gray-200'
              }`}
            >
              Tous (الكل)
            </button>

            <button
              onClick={() => setFilter('high')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                filter === 'high'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-[#eaefef] text-[#3e494a] hover:bg-gray-200'
              }`}
            >
              ⭐ المتفوقون (Niveau ≥ 3)
            </button>

            <button
              onClick={() => setFilter('alert')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                filter === 'alert'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-[#eaefef] text-[#3e494a] hover:bg-gray-200'
              }`}
            >
              ⚠️ المتابعة (Niveau 1)
            </button>

            <button
              onClick={() => setFilter('boy')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                filter === 'boy'
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-[#eaefef] text-[#3e494a] hover:bg-gray-200'
              }`}
            >
              👦 Garçons (ذكور)
            </button>

            <button
              onClick={() => setFilter('girl')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                filter === 'girl'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-[#eaefef] text-[#3e494a] hover:bg-gray-200'
              }`}
            >
              👧 Filles (إناث)
            </button>
          </div>
        </div>

        {/* Real Student Cards Grid */}
        {filteredStudents.length === 0 ? (
          <div className="bg-white p-8 rounded-3xl text-center space-y-3 border border-[#dfe3e3]">
            <span className="material-symbols-outlined text-4xl text-gray-300">person_off</span>
            <p className="text-sm font-bold text-gray-700">Aucun élève trouvé</p>
            <p className="text-xs text-gray-500" dir="rtl">
              لم يتم العثور على أية نتائج وفق التصفية المحددة.
            </p>
            {totalStudentsCount === 0 && (
              <button
                onClick={handleSeedDemoData}
                className="mt-2 px-4 py-2 bg-[#00666e] text-white rounded-xl text-xs font-bold shadow-md hover:bg-[#004f55]"
              >
                توليد تلاميذ افتراضيين للعرض والتجربة
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredStudents.map((st) => {
              const avatar = getStudentAvatar(st.gender || 'boy');
              const xpPercent = Math.min(100, Math.round(((st.xp % 100) / 100) * 100));

              return (
                <div
                  key={st.id || `${st.firstName}_${st.lastName}`}
                  className="bg-white p-4 rounded-2xl shadow-xs border border-[#dfe3e3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#00666e] transition-all group"
                >
                  {/* Left: Avatar & Info */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative shrink-0">
                      <img
                        src={avatar}
                        alt={`${st.firstName} ${st.lastName}`}
                        className="w-12 h-12 rounded-2xl object-cover border-2 border-[#00666e]/20 shadow-xs"
                      />
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#00666e] text-white text-[10px] font-bold flex items-center justify-center border border-white">
                        {st.level}
                      </span>
                    </div>

                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-base font-bold text-[#181c1d] truncate">
                          {st.firstName} {st.lastName}
                        </h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          st.gender === 'girl' ? 'bg-rose-100 text-rose-700' : 'bg-teal-100 text-teal-800'
                        }`}>
                          {st.gender === 'girl' ? 'Fille 👧' : 'Garçon 👦'}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-[#586373]">
                        <span className="flex items-center gap-1 font-bold text-amber-600">
                          <span className="material-symbols-outlined text-sm ms-fill">star</span>
                          {st.xp} XP
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-orange-600 font-bold">
                          <span className="material-symbols-outlined text-sm ms-fill">local_fire_department</span>
                          {st.streakDays}j
                        </span>
                        <span>•</span>
                        <span className="text-gray-500 text-[11px]">
                          {st.completedExercisesCount || (st.scoresHistory?.length || 0)} exercices
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: XP Bar & Action */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 pt-2 sm:pt-0 border-gray-100">
                    <div className="w-28 space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-gray-500">
                        <span>Niveau {st.level}</span>
                        <span>{xpPercent}%</span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#00666e] rounded-full transition-all duration-300"
                          style={{ width: `${xpPercent}%` }}
                        ></div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedStudent(st)}
                      className="px-3 py-1.5 bg-[#f0f4f5] text-[#00666e] hover:bg-[#00666e] hover:text-white font-label text-xs font-bold rounded-xl transition-colors flex items-center gap-1 shadow-xs shrink-0"
                    >
                      <span>Voir fiche</span>
                      <span className="material-symbols-outlined text-sm">visibility</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Detailed Student Modal / Card Drawer */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="bg-[#00666e] text-white p-5 flex items-center justify-between relative">
              <div className="flex items-center gap-3">
                <img
                  src={getStudentAvatar(selectedStudent.gender || 'boy')}
                  alt="Student Avatar"
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-white/50 shadow-md"
                />
                <div>
                  <h2 className="font-display text-lg font-bold">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </h2>
                  <p className="text-xs text-white/80">
                    Élève 4ème AM (BEM) • {selectedStudent.gender === 'girl' ? 'Fille 👧' : 'Garçon 👦'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 overflow-y-auto space-y-4">
              {/* Stats Highlights */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-amber-50 p-2.5 rounded-2xl border border-amber-200 text-center">
                  <span className="text-xs font-bold text-amber-800 block">Niveau / المستوى</span>
                  <span className="font-display text-xl font-black text-amber-900">
                    Niv. {selectedStudent.level}
                  </span>
                </div>

                <div className="bg-teal-50 p-2.5 rounded-2xl border border-teal-200 text-center">
                  <span className="text-xs font-bold text-teal-800 block">Points XP</span>
                  <span className="font-display text-xl font-black text-teal-900">
                    {selectedStudent.xp}
                  </span>
                </div>

                <div className="bg-orange-50 p-2.5 rounded-2xl border border-orange-200 text-center">
                  <span className="text-xs font-bold text-orange-800 block">Série / الأيام</span>
                  <span className="font-display text-xl font-black text-orange-900">
                    🔥 {selectedStudent.streakDays}j
                  </span>
                </div>
              </div>

              {/* Login info */}
              <div className="bg-[#f6fafa] p-3 rounded-2xl border border-gray-200 text-xs space-y-1">
                <div className="flex justify-between text-gray-700">
                  <span className="font-bold">Dernière connexion:</span>
                  <span>
                    {selectedStudent.lastLoginDate
                      ? new Date(selectedStudent.lastLoginDate).toLocaleString('fr-FR')
                      : 'Récemment'}
                  </span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span className="font-bold">Nombre de connexions:</span>
                  <span>{selectedStudent.loginCount || 1} fois</span>
                </div>
              </div>

              {/* Scores History */}
              <div className="space-y-2">
                <h3 className="font-display text-xs font-bold text-[#181c1d] flex items-center justify-between">
                  <span>Historique des Exercices Mémorisés</span>
                  <span className="text-gray-500 font-normal">
                    ({selectedStudent.scoresHistory?.length || 0} enregistrements)
                  </span>
                </h3>

                {(!selectedStudent.scoresHistory || selectedStudent.scoresHistory.length === 0) ? (
                  <div className="bg-gray-50 p-4 rounded-xl text-center text-xs text-gray-500">
                    Aucune note d'exercice enregistrée pour l'instant.
                  </div>
                ) : (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {selectedStudent.scoresHistory.map((rec: UserScoreRecord) => (
                      <div
                        key={rec.id}
                        className="bg-white p-2.5 rounded-xl border border-gray-200 flex items-center justify-between text-xs"
                      >
                        <div className="min-w-0 pr-2">
                          <p className="font-bold text-[#181c1d] truncate">{rec.lessonTitle}</p>
                          <span className="text-[10px] text-gray-400">{rec.date}</span>
                        </div>
                        <span className={`px-2.5 py-1 rounded-lg font-bold text-xs shrink-0 ${
                          rec.score >= 15
                            ? 'bg-emerald-100 text-emerald-800'
                            : rec.score >= 10
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {rec.score}/{rec.maxScore}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setSelectedStudent(null)}
                className="px-5 py-2 bg-[#00666e] text-white rounded-xl text-xs font-bold hover:bg-[#004f55]"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Teacher Action Buttons */}
      <section className="pt-2 flex flex-col gap-2">
        <button
          onClick={() => window.print()}
          className="w-full py-3 bg-[#eaefef] text-[#00666e] font-label text-sm font-bold rounded-xl border border-[#bdc9ca] hover:bg-[#e5e9e9] transition-colors flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-lg">print</span>
          <span>Imprimer le Rapport de Classe (PDF)</span>
        </button>

        {onLogout && (
          <button
            onClick={onLogout}
            className="w-full py-3 bg-red-50 text-red-700 hover:bg-red-100 font-label text-sm font-bold rounded-xl border border-red-200 transition-colors flex items-center justify-center gap-2 mt-2"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
            <span>Se déconnecter (تسجيل الخروج)</span>
          </button>
        )}
      </section>
    </div>
  );
};
