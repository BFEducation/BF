import React, { useState } from 'react';
import { ASSETS } from '../data/appData';
import { UserProfile } from '../types';
import { BfLogo } from '../components/BfLogo';

interface LoginViewProps {
  user: UserProfile;
  onLogin: (firstName: string, lastName: string, role: 'student' | 'teacher', gender: 'boy' | 'girl') => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ user, onLogin }) => {
  const [firstName, setFirstName] = useState(user.firstName || '');
  const [lastName, setLastName] = useState(user.lastName || '');
  const [role, setRole] = useState<'student' | 'teacher'>(user.role || 'student');
  const [gender, setGender] = useState<'boy' | 'girl'>(user.gender || 'boy');
  const [teacherPassword, setTeacherPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) return;

    if (role === 'teacher') {
      if (teacherPassword !== 'BFad21BacF23') {
        setPasswordError(true);
        return;
      }
    }

    setPasswordError(false);
    setLoading(true);
    setTimeout(() => {
      onLogin(firstName.trim(), lastName.trim(), role, gender);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#f6fafa] flex flex-col justify-center items-center px-4 py-8 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#00818b]/15 rounded-full blur-[90px] pointer-events-none"></div>
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-[#278087]/15 rounded-full blur-[90px] pointer-events-none"></div>
      <div className="absolute -bottom-32 left-1/4 w-[500px] h-[500px] bg-[#d5e0f3]/30 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md mx-auto flex flex-col items-center relative z-10">
        {/* Logo */}
        <div className="mb-6 flex justify-center w-full animate-bounce-subtle">
          <BfLogo className="w-52 h-auto drop-shadow-md" />
        </div>

        {/* Card */}
        <div className="bg-[#eaefef] rounded-[2rem] p-6 sm:p-8 shadow-xl w-full flex flex-col gap-5 border border-white/60 relative">
          {/* Mascot Header Decoration */}
          <div className="absolute -top-16 right-4 w-28 h-28 hidden sm:block">
            <img
              src={ASSETS.mascotStanding}
              alt="Mascot"
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>

          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#181c1d]">
              Bienvenue
            </h1>
            <p className="text-sm font-medium text-[#3e494a] mt-1" dir="rtl">
              أدخل معلوماتك للبدء
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Role Selection */}
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-xs font-semibold text-[#3e494a] flex justify-between">
                <span>Profil / الصفة</span>
                <span dir="rtl">اختر الصفة</span>
              </label>
              <div className="grid grid-cols-2 gap-2 bg-white/80 p-1 rounded-xl border border-[#bdc9ca]">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    role === 'student'
                      ? 'bg-[#00666e] text-white shadow-sm'
                      : 'text-[#586373] hover:text-[#181c1d]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">school</span>
                  <span>Élève / تلميذ</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole('teacher');
                    setPasswordError(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    role === 'teacher'
                      ? 'bg-[#00666e] text-white shadow-sm'
                      : 'text-[#586373] hover:text-[#181c1d]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
                  <span>Enseignant / أستاذ</span>
                </button>
              </div>
            </div>

            {/* Teacher Password Field */}
            {role === 'teacher' && (
              <div className="flex flex-col gap-1.5 bg-amber-50/80 p-3 rounded-2xl border border-amber-200">
                <label htmlFor="teacherPass" className="font-label text-xs font-bold text-amber-900 flex justify-between">
                  <span>Code d'accès Enseignant</span>
                  <span dir="rtl">رمز الدخول الخاص بالأستاذ</span>
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-700">
                    key
                  </span>
                  <input
                    id="teacherPass"
                    type="password"
                    value={teacherPassword}
                    onChange={(e) => {
                      setTeacherPassword(e.target.value);
                      setPasswordError(false);
                    }}
                    placeholder="••••••••••••"
                    required
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-white text-[#181c1d] font-medium shadow-xs border border-amber-300 focus:outline-none focus:border-[#00666e] focus:ring-2 focus:ring-[#00666e]/20 transition-all placeholder:text-gray-300 text-sm"
                  />
                </div>
                {passwordError && (
                  <span className="text-xs font-bold text-red-600 mt-0.5 flex items-center gap-1" dir="rtl">
                    <span className="material-symbols-outlined text-sm">error</span>
                    <span>رمز الدخول غير صحيح / Code d'accès incorrect</span>
                  </span>
                )}
              </div>
            )}

            {/* Gender Selection (for Student) */}
            {role === 'student' && (
              <div className="flex flex-col gap-1.5">
                <label className="font-label text-xs font-semibold text-[#3e494a] flex justify-between">
                  <span>Genre / الجنس</span>
                  <span dir="rtl">تحديد الجنس</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGender('boy')}
                    className={`py-2 px-3 rounded-xl border-2 transition-all flex items-center gap-2.5 ${
                      gender === 'boy'
                        ? 'bg-teal-50/90 border-[#00666e] text-[#00666e] ring-2 ring-[#00666e]/20 font-extrabold shadow-sm'
                        : 'bg-white border-[#bdc9ca] text-[#586373] hover:border-teal-400'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-teal-300">
                      <img src={ASSETS.studentBoyAvatar} alt="Garçon" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-bold">Garçon</span>
                      <span className="text-[10px] font-bold" dir="rtl">ذكر 👦</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGender('girl')}
                    className={`py-2 px-3 rounded-xl border-2 transition-all flex items-center gap-2.5 ${
                      gender === 'girl'
                        ? 'bg-rose-50/90 border-rose-500 text-rose-700 ring-2 ring-rose-400/20 font-extrabold shadow-sm'
                        : 'bg-white border-[#bdc9ca] text-[#586373] hover:border-rose-300'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-rose-300">
                      <img src={ASSETS.studentGirlAvatar} alt="Fille" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-bold">Fille</span>
                      <span className="text-[10px] font-bold" dir="rtl">أنثى 👧</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Prénom field */}
            <div className="flex flex-col gap-1 relative group">
              <label htmlFor="prenom" className="font-label text-xs font-semibold text-[#3e494a] flex justify-between">
                <span>Prénom</span>
                <span dir="rtl">الاسم</span>
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e797a] group-focus-within:text-[#00666e]">
                  person
                </span>
                <input
                  id="prenom"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Votre prénom"
                  required
                  className="w-full h-13 pl-11 pr-4 rounded-xl bg-white text-[#181c1d] font-medium shadow-sm border border-[#bdc9ca] focus:outline-none focus:border-[#00666e] focus:ring-2 focus:ring-[#00666e]/20 transition-all placeholder:text-[#bdc9ca]"
                />
              </div>
            </div>

            {/* Nom field */}
            <div className="flex flex-col gap-1 relative group">
              <label htmlFor="nom" className="font-label text-xs font-semibold text-[#3e494a] flex justify-between">
                <span>Nom</span>
                <span dir="rtl">اللقب</span>
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e797a] group-focus-within:text-[#00666e]">
                  badge
                </span>
                <input
                  id="nom"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Votre nom"
                  className="w-full h-13 pl-11 pr-4 rounded-xl bg-white text-[#181c1d] font-medium shadow-sm border border-[#bdc9ca] focus:outline-none focus:border-[#00666e] focus:ring-2 focus:ring-[#00666e]/20 transition-all placeholder:text-[#bdc9ca]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full h-13 bg-[#00666e] text-white font-label text-lg font-bold rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_0_0_#004f55] active:shadow-none active:translate-y-1 transition-all hover:bg-[#00818b] hover:-translate-y-0.5"
            >
              {loading ? (
                <span className="material-symbols-outlined animate-spin">progress_activity</span>
              ) : (
                <>
                  <span>Entrer</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </>
              )}
            </button>

            <div className="text-center">
              <p className="font-label text-xs text-[#6e797a]" dir="rtl">
                دخول
              </p>
            </div>
          </form>
        </div>

        {/* Mobile Mascot */}
        <div className="mt-6 w-28 h-28 sm:hidden">
          <img
            src={ASSETS.mascotStanding}
            alt="Mascot"
            className="w-full h-full object-contain drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};
