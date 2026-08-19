import { 
  UserProfile, 
  Project, 
  AdjectiveCard, 
  LocationCard, 
  QuizQuestion, 
  StudentResult 
} from '../types';

import bfLogoImg from '../assets/images/bf_logo_1786723544145.jpg';
import projet1Img from '../assets/images/projet_1_algeria_1786723559931.jpg';
import projet2Img from '../assets/images/projet_2_paix_1786723576087.jpg';
import projet3Img from '../assets/images/projet_3_nature_1786723591568.jpg';
import studentGraduationAvatarImg from '../assets/images/student_graduation_avatar_1786747730560.jpg';
import studentBoyAvatarImg from '../assets/images/student_boy_avatar_1786829562296.jpg';
import studentGirlAvatarImg from '../assets/images/student_girl_avatar_1786829572201.jpg';

export const INITIAL_USER: UserProfile = {
  firstName: 'Amina',
  lastName: 'M.',
  gender: 'girl',
  role: 'student',
  level: 4,
  xp: 1240,
  nextLevelXp: 1500,
  streakDays: 5,
  badgesCount: 4,
  language: 'fr'
};

// High resolution assets matching user screenshots
export const ASSETS = {
  logo: bfLogoImg,
  bf3dLogo: bfLogoImg,
  studentGraduationAvatar: studentGirlAvatarImg,
  studentBoyAvatar: studentBoyAvatarImg,
  studentGirlAvatar: studentGirlAvatarImg,
  mascotStanding: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw_WWwbj__Srr6VlVtdd7M9olMKRn7tnZGazM4LLodcrMIVp2PM8VxXKcmmVUujNrokLjW3KbgUh56MW4GeW7wZsxDYevteqNK13IP66kduq3xAiJfm8uPVT0E7rTwZ-Rcyo32n0UXiqkcsABBBflPJX5jb5mG3xrIrAtr5btDyBniwvM1dK3uWSIc4T8y3GuWgLDXC8x6ju1Gw3fcY_n8xE6lhs2-2g-BuCoNMZGvGJSinSuqqtRLcsRKEDl13LtQag",
  mascotTutor: "https://lh3.googleusercontent.com/aida-public/AB6AXuB-xYM83huGVRKL0gGyAfj1yxfUL5OM02nK-juvDC-18Gccv5VD5QGTbU34Z9rUj619TLr6MvJ6Z2J3wIWkYbBicBAMg8MO-ndyBycHqHdc9_pOogkGW7MMh-gtYa8gTwwlaRKnq0c0bEDg33GRlyrqjMbvqcb9wouU1YQiN0qTKRdyB0koxnpFtp530vKZETM_J2XprK5UYmeoliVSrrxf0qT9bFkwSjB8AXARMs3syUcKZZA0F4Xp3DpXTQ93USNqXQ",
  mascotCelebrating: "https://lh3.googleusercontent.com/aida-public/AB6AXuCEvETWquXQ3R-UzuBP9E_LRCGTwlsIwwozd3Z3NqdY5GOz6GiOEDU2emIrddM8fzyO9pK0SXogypZqjByoCbN3CNbdePohITY4loaY6HAL4giEdtz8x7kIzpzV2EnOb6KkOVFazDF3RYtl02Yhas9Qwo7u4_EYZelChIMp33_WBFQaGXc-KKsIChlLZhFrmmEYgH-g7KGR3y4_exDf5TDcnfS4QffFz8swstkRmtzOJzLvla_nxPIDpuIyUBN0qT6XTw",
  mascotAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHtp1Vwj3S5JNdZmMw7FK-Cb1O6r_oqsV_f8lEZZDoqHLSVRX_rOMb9ADxYhd1bxcHkvqU-S25vZjFlU44zCUY_mP-4RhZd7UpSGDwnic5BA7lIW6MgZb5OeRAa7gQQ8uOlNehzOC1XvX7AEeESvSpZeoku0ltsO9xRoC4pS9rMA8MXiuMDeRd0kPXxRxpvvdFGQE_FCHP4yr7dAN3au4OUC_TDteoPLGxAYXxOp3M5R-rnXv6WAGH4-ToI-drtNDwPQ",
  butterfly: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8QoRugKTTb1FNnqHCLvu-xtxNdbdKS5qIl9wH_99LCk1qTU6ev1vopuNNa-VetCIItB81ZhVXEigONyXo3AYDn6TkxLjridWW4GgkiGSOApU9i0wnjEllN5QeHySxfokA05rt9q-ifpYRPLZjVMBKPudR2nbJrOmR9cHZ0tHsXkw4k9bAWIeuznmIQXY3jdUf__c6JfJw_7BLjGu-EwGEC9oCxZInTeauPnw_hJoT3ljcJLuuGwEp",
  blocks: "https://lh3.googleusercontent.com/aida-public/AB6AXuCl2JJPP7T0-uD2uWDZ7M_1i-eLbqlG5MLi8s73r59F0brdQue4dv1Mb7CaHUe0wdnEao4XdafVdSNv4gqV4j-xhys19K2iZobpJ2pjDgyXM2GlzCgSNkoEVoO286tXFI7DuPszieKe0rg-0qIsJ_U039lFY-YTJnX9rf3L5-SySYqH2GQ9VtQQketEArjWBCIf538udPb_s9OAUlEmzVX4yPqPnkc3T4Zf9gSoHbMrAMhskIz7i9ma"
};

export function getStudentAvatar(user?: Partial<UserProfile> | null): string {
  if (user?.gender === 'boy') {
    return studentBoyAvatarImg;
  }
  return studentGirlAvatarImg;
}

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    code: 'PROJET 01',
    title: "Découvrir l'Algérie",
    titleAr: "اكتشاف الجزائر",
    unlocked: true,
    progressPercent: 75,
    icon: 'map',
    bgImage: projet1Img,
    categories: [
      {
        id: 'oral',
        title: 'Oral',
        subtitle: 'Écoute et parle comme un vrai guide !',
        icon: 'record_voice_over',
        color: 'text-primary',
        bgColor: 'bg-primary-container',
        targetView: 'lecon-vocabulaire'
      },
      {
        id: 'ecrit',
        title: 'Écrit',
        subtitle: 'Lis et raconte de belles histoires.',
        icon: 'edit_document',
        color: 'text-tertiary',
        bgColor: 'bg-tertiary-container',
        targetView: 'lecon-texte-a-trous'
      },
      {
        id: 'vocabulaire',
        title: 'Vocabulaire',
        subtitle: 'Apprends de nouveaux mots magiques.',
        icon: 'translate',
        color: 'text-on-primary-fixed-variant',
        bgColor: 'bg-primary-fixed-dim',
        targetView: 'lecon-vocabulaire'
      },
      {
        id: 'grammaire',
        title: 'Grammaire',
        subtitle: 'Construis tes phrases comme un pro !',
        icon: 'rule',
        color: 'text-secondary',
        bgColor: 'bg-secondary-container',
        targetView: 'lecon-quiz'
      },
      {
        id: 'conjugaison',
        title: 'Conjugaison',
        subtitle: 'Joue avec les verbes dans le temps.',
        icon: 'sync_alt',
        color: 'text-on-tertiary-fixed-variant',
        bgColor: 'bg-tertiary-fixed-dim',
        targetView: 'lecon-mot-fleche'
      }
    ]
  },
  {
    id: 'p2',
    code: 'PROJET 02',
    title: 'Vivre ensemble en paix',
    titleAr: 'العيش معاً في سلام',
    unlocked: true,
    progressPercent: 30,
    icon: 'group',
    bgImage: projet2Img,
    categories: []
  },
  {
    id: 'p3',
    code: 'PROJET 03',
    title: 'Protégeons la Nature !',
    titleAr: 'حماية الطبيعة والبيئة',
    unlocked: true,
    progressPercent: 15,
    icon: 'nature',
    bgImage: projet3Img,
    categories: []
  }
];

export const ADJECTIVES: AdjectiveCard[] = [
  { id: 'a1', wordFr: 'Grand', wordAr: 'كبير', icon: 'zoom_in' },
  { id: 'a2', wordFr: 'Petit', wordAr: 'صغير', icon: 'zoom_out' },
  { id: 'a3', wordFr: 'Joli', wordAr: 'جميل', icon: 'sentiment_satisfied' },
  { id: 'a4', wordFr: 'Rapide', wordAr: 'سريع', icon: 'bolt' }
];

export const LOCATIONS: LocationCard[] = [
  { id: 'l1', wordFr: 'Sur', wordAr: 'على', icon: 'arrow_upward' },
  { id: 'l2', wordFr: 'Sous', wordAr: 'تحت', icon: 'arrow_downward' }
];

export const QUIZ_OCEANS: QuizQuestion = {
  id: 'q1',
  subject: 'Géographie',
  question: 'Quel est le plus grand océan de la Terre ?',
  explanation: "L'Océan Pacifique couvre environ un tiers de la surface de la Terre.",
  options: [
    { id: 'opt1', label: 'A', text: 'Océan Atlantique', isCorrect: false },
    { id: 'opt2', label: 'B', text: 'Océan Pacifique', isCorrect: true },
    { id: 'opt3', label: 'C', text: 'Océan Indien', isCorrect: false },
    { id: 'opt4', label: 'D', text: 'Océan Arctique', isCorrect: false }
  ]
};

export const TEACHER_STUDENTS: StudentResult[] = [
  {
    id: 's1',
    studentName: 'Léa Martin',
    initials: 'LM',
    subject: 'Mathématiques - Fractions',
    score: 18,
    maxScore: 20,
    date: "Aujourd'hui",
    statusColor: 'text-tertiary bg-tertiary-container/20'
  },
  {
    id: 's2',
    studentName: 'Thomas Dubois',
    initials: 'TD',
    subject: 'Grammaire - Passé Composé',
    score: 9,
    maxScore: 20,
    date: 'Hier',
    statusColor: 'text-red-600 bg-red-100'
  },
  {
    id: 's3',
    studentName: 'Chloé Leroux',
    initials: 'CL',
    subject: 'Sciences - Le Système Solaire',
    score: 15,
    maxScore: 20,
    date: 'Lun. 14',
    statusColor: 'text-secondary bg-secondary-container'
  },
  {
    id: 's4',
    studentName: 'Amina M.',
    initials: 'AM',
    subject: "Vocabulaire - Découvrir l'Algérie",
    score: 20,
    maxScore: 20,
    date: "Aujourd'hui",
    statusColor: 'text-primary bg-primary-container/20'
  }
];
