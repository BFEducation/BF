import { LessonTopic, DisciplineCategory } from './curriculumData';
import { EXERCISES_PROJET_1 } from './exercisesProjet1';
import { EXERCISES_PROJET_2 } from './exercisesProjet2';
import { EXERCISES_PROJET_3 } from './exercisesProjet3';

export function cleanTopicTitle(title: string): string {
  if (!title) return '';
  return title
    .replace(/^(Leçon|Lesson|الدرس)\s*(\d+|[٠-٩]+)[\s\:\.\-]*\s*/i, '')
    .replace(/^(\d+|[٠-٩]+)[\.\-\)\:]\s*/, '')
    .trim();
}

export function cleanArabicTitle(titleAr?: string): string {
  if (!titleAr) return '';
  return titleAr
    .replace(/^(الدرس|درس)\s*(\d+|[٠-٩]+)[\s\:\.\-]*\s*/i, '')
    .replace(/^(\d+|[٠-٩]+)[\.\-\)\:]\s*/, '')
    .trim();
}

export interface LessonRuleExample {
  fr: string;
  ar?: string;
  highlight?: string;
}

export interface LessonRuleData {
  title: string;
  titleAr?: string;
  icon?: string;
  ruleExplanation: string;
  ruleExplanationAr?: string;
  examples: LessonRuleExample[];
  importantNote: {
    title: string;
    titleAr?: string;
    contentFr: string;
    contentAr?: string;
    type?: 'exception' | 'difference' | 'tip';
  };
}

export interface ArabicExplanationData {
  titleAr: string;
  simplifiedSummaryAr: string;
  keyVocabularyAr: { wordFr: string; wordAr: string; noteAr?: string }[];
  examplesAr: { sentenceFr: string; sentenceAr: string }[];
  memoryTipAr: string;
}

export interface QuizQuestionData {
  id: string;
  question: string;
  questionAr?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface VraiFauxItem {
  id: string;
  statement: string;
  statementAr?: string;
  isTrue: boolean;
  explanation: string;
}

export interface FillGapSentence {
  id: string;
  before: string;
  after: string;
  correct: string;
  options: string[];
  translationAr: string;
}

export interface WordSearchData {
  words: { id: string; word: string; clueAr: string }[];
  grid: string[][];
}

export interface CrosswordItem {
  number: number;
  direction: 'across' | 'down';
  clueFr: string;
  clueAr: string;
  answer: string;
}

export interface BingoSquare {
  id: string;
  termFr: string;
  clueAr: string;
  options: string[];
  correctOption: string;
}

export interface LessonExercisesSuiteData {
  lessonRule: LessonRuleData;
  arabicExplanation: ArabicExplanationData;
  quiz: QuizQuestionData[];
  vraiFaux: VraiFauxItem[];
  texteATrous: FillGapSentence[];
  motsMeles: WordSearchData;
  motsCroises: CrosswordItem[];
  bingo: BingoSquare[];
}

// ---------------------------------------------------------------------------
// HELPER: ARRAY SHUFFLERS (FOR RANDOMIZATION & VARIATION)
// ---------------------------------------------------------------------------
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleQuizQuestion(q: QuizQuestionData): QuizQuestionData {
  const correctAnswer = q.options[q.answerIndex];
  const shuffledOptions = shuffleArray(q.options);
  const newAnswerIndex = shuffledOptions.indexOf(correctAnswer);
  return {
    ...q,
    options: shuffledOptions,
    answerIndex: newAnswerIndex
  };
}

// ---------------------------------------------------------------------------
// DETECT THEMATIC TOPIC KEY
// ---------------------------------------------------------------------------
export type TopicThemeKey =
  | 'cause_consequence'
  | 'verbes_opinion'
  | 'point_de_vue_opinion'
  | 'connecteurs_enumeration'
  | 'arguments_structure'
  | 'conclusion'
  | 'description_localisation'
  | 'jugement_melioratif_depreciatif'
  | 'completive_relative'
  | 'present_indicatif'
  | 'present_narration'
  | 'dialogue_politesse'
  | 'mots_famille'
  | 'ponctuation_dialogue'
  | 'expression_but'
  | 'verbes_parole'
  | 'present_subjonctif'
  | 'style_direct_indirect'
  | 'sensibilisation_environnement'
  | 'synonymes_antonymes'
  | 'expression_condition'
  | 'expression_opposition'
  | 'modes_verbaux';

function detectTopicTheme(topic: LessonTopic): TopicThemeKey {
  const tId = topic.id.toLowerCase();
  const titleStr = (topic.title + " " + (topic.titleAr || "") + " " + topic.objective).toLowerCase();

  if (tId === 'p1-gram-3' || titleStr.includes('cause') || titleStr.includes('conséquence')) {
    return 'cause_consequence';
  }
  if (tId === 'p1-gram-1' || titleStr.includes('verbes d’opinion') || titleStr.includes('verbes d\'opinion')) {
    return 'verbes_opinion';
  }
  if (tId === 'p1-oral-1' || tId === 'p1-ecrit-1' || titleStr.includes('point de vue') || titleStr.includes('opinion')) {
    return 'point_de_vue_opinion';
  }
  if (tId === 'p1-voc-2' || titleStr.includes('connecteurs') || titleStr.includes('énumération')) {
    return 'connecteurs_enumeration';
  }
  if (tId === 'p1-oral-2' || tId === 'p1-ecrit-2' || tId === 'p2-oral-2' || titleStr.includes('arguments') || titleStr.includes('argumentaire')) {
    return 'arguments_structure';
  }
  if (tId === 'p1-oral-3' || titleStr.includes('conclusion') || titleStr.includes('clore')) {
    return 'conclusion';
  }
  if (tId === 'p1-voc-1' || titleStr.includes('description') || titleStr.includes('localisation')) {
    return 'description_localisation';
  }
  if (tId === 'p1-voc-3' || titleStr.includes('mélioratif') || titleStr.includes('dépréciatif') || titleStr.includes('jugement')) {
    return 'jugement_melioratif_depreciatif';
  }
  if (tId === 'p1-gram-2' || titleStr.includes('complétive') || titleStr.includes('relative')) {
    return 'completive_relative';
  }
  if (tId === 'p1-conj-1' || titleStr.includes('présent de l’indicatif') || titleStr.includes('présent de l\'indicatif')) {
    return 'present_indicatif';
  }
  if (tId === 'p1-conj-2' || titleStr.includes('narration')) {
    return 'present_narration';
  }
  if (tId === 'p2-oral-1' || tId === 'p2-ecrit-1' || titleStr.includes('échange') || titleStr.includes('dialoguée')) {
    return 'dialogue_politesse';
  }
  if (tId === 'p2-voc-1' || titleStr.includes('famille') || titleStr.includes('champ lexical')) {
    return 'mots_famille';
  }
  if (tId === 'p2-voc-2' || titleStr.includes('signes') || titleStr.includes('typographiques') || titleStr.includes('ponctuation')) {
    return 'ponctuation_dialogue';
  }
  if (tId === 'p2-gram-1' || titleStr.includes('but')) {
    return 'expression_but';
  }
  if (tId === 'p2-gram-2' || titleStr.includes('verbes de parole')) {
    return 'verbes_parole';
  }
  if (tId === 'p2-conj-1' || titleStr.includes('subjonctif')) {
    return 'present_subjonctif';
  }
  if (tId === 'p2-conj-2' || titleStr.includes('style direct') || titleStr.includes('indirect')) {
    return 'style_direct_indirect';
  }
  if (tId === 'p3-voc-1' || titleStr.includes('synonyme') || titleStr.includes('antonyme')) {
    return 'synonymes_antonymes';
  }
  if (tId === 'p3-gram-1' || titleStr.includes('condition')) {
    return 'expression_condition';
  }
  if (tId === 'p3-gram-2' || titleStr.includes('opposition')) {
    return 'expression_opposition';
  }
  if (tId === 'p3-conj-1' || titleStr.includes('modes verbaux') || titleStr.includes('indicatif, subjonctif')) {
    return 'modes_verbaux';
  }
  if (tId.includes('p3') || titleStr.includes('environnement') || titleStr.includes('nature') || titleStr.includes('sensibilisation')) {
    return 'sensibilisation_environnement';
  }

  return 'cause_consequence';
}

const TOPIC_TO_KEY_MAP: Record<string, string> = {
  'p1-oral-1': 'oral-point-de-vue',
  'p1-oral-2': 'oral-arguments',
  'p1-oral-3': 'oral-conclusion',
  'p1-ecrit-1': 'ecrit-point-de-vue',
  'p1-ecrit-2': 'ecrit-arguments',
  'p1-voc-1': 'vocab-description-localisation',
  'p1-voc-2': 'vocab-connecteurs-enumeration',
  'p1-voc-3': 'vocab-jugement-melioratif-depreciatif',
  'p1-gram-1': 'gram-verbes-d-opinion',
  'p1-gram-2': 'gram-completive-vs-relative',
  'p1-gram-3': 'gram-cause-consequence',
  'p1-conj-1': 'conj-present-de-l-indicatif',
  'p1-conj-2': 'conj-present-de-narration',
};

// ---------------------------------------------------------------------------
// MAIN EXERCISES SUITE GENERATOR
// ---------------------------------------------------------------------------
export function getLessonExercisesSuite(
  topic: LessonTopic,
  category: DisciplineCategory
): LessonExercisesSuiteData {
  const customKey = TOPIC_TO_KEY_MAP[topic.id];
  if (customKey && EXERCISES_PROJET_1[customKey]) {
    return EXERCISES_PROJET_1[customKey];
  }

  if (EXERCISES_PROJET_2[topic.id]) {
    return EXERCISES_PROJET_2[topic.id];
  }

  if (EXERCISES_PROJET_3[topic.id]) {
    return EXERCISES_PROJET_3[topic.id];
  }

  const theme = detectTopicTheme(topic);

  return {
    lessonRule: generateLessonRuleForTheme(topic, category, theme),
    arabicExplanation: generateArabicExplanationForTheme(topic, theme),
    quiz: generateQuizForTheme(topic, theme),
    vraiFaux: generateVraiFauxForTheme(theme),
    texteATrous: generateTexteATrousForTheme(topic, theme),
    motsMeles: generateMotsMelesForTheme(theme),
    motsCroises: generateMotsCroisesForTheme(theme),
    bingo: generateBingoForTheme(theme),
  };
}

// ---------------------------------------------------------------------------
// 1. LESSON RULE GENERATOR BY THEME
// ---------------------------------------------------------------------------
function generateLessonRuleForTheme(
  topic: LessonTopic,
  category: DisciplineCategory,
  theme: TopicThemeKey
): LessonRuleData {
  if (theme === 'cause_consequence') {
    return {
      title: "Règle du cours : La Cause et la Conséquence",
      titleAr: "قاعدة الدرس: السبب والنتيجة",
      icon: "alt_route",
      ruleExplanation: "Dans un texte argumentatif, la CAUSE explique la raison ou l'origine d'un fait (Pourquoi ?). La CONSÉQUENCE indique le résultat ou l'effet produit par ce fait (Quel résultat ?).",
      ruleExplanationAr: "في النص الحجاجي، السبب يعلل أصل وقوع الفعل (لماذا؟)، بينما النتيجة توضح الأثر أو النتيجة المترتبة عليه.",
      examples: [
        {
          fr: "Le match est annulé PARCE QU'il pleut.",
          ar: "تم إلغاء المباراة لأنها تمطر. (تعبير عن السبب)",
          highlight: "Parce qu'"
        },
        {
          fr: "Il pleut, DONC le match est annulé.",
          ar: "إنها تمطر، إذن تم إلغاء المباراة. (تعبير عن النتيجة)",
          highlight: "Donc"
        },
        {
          fr: "L'élève a réussi GRÂCE À ses efforts.",
          ar: "نجح التلميذ بفضل مجهوداته. (سبب إيجابي)",
          highlight: "Grâce à"
        }
      ],
      importantNote: {
        title: "Différence essentielle (فارق هام جداً)",
        titleAr: "الفرق بين السبب الإيجابي والسبب السلبي",
        contentFr: "« Grâce à » s'emploie UNIQUEMENT pour introduire une cause bénéfique ou positive (ex: Grâce à Dieu / Grâce à ton aide). En revanche, « À cause de » s'emploie pour une cause négative ou un problème (ex: À cause de la maladie) !",
        contentAr: "تُستعمل « Grâce à » فقط مع الأسباب الإيجابية (بفضل)، بينما تُستعمل « À cause de » عند الحديث عن أسباب سلبية أو مشاكل (بسبب).",
        type: "difference"
      }
    };
  }

  if (theme === 'verbes_opinion' || theme === 'point_de_vue_opinion') {
    return {
      title: "Règle du cours : Exprimer son point de vue",
      titleAr: "قاعدة الدرس: التعبير عن الرأي ووجهة النظر",
      icon: "rate_review",
      ruleExplanation: "Pour exprimer son avis ou sa thèse dans un texte argumentatif, on utilise des verbes d'opinion (penser que, croire que, trouver que, estimer que) ou des expressions d'opinion (selon moi, à mon avis, d'après moi).",
      ruleExplanationAr: "للتعبير عن الرأي الشخصي نستخدم أفعال الرأي (penser que, croire que, trouver que) أو العبارات التمهيدية (à mon avis, selon moi).",
      examples: [
        {
          fr: "Je PENSE QUE le patrimoine algérien est d'une grande valeur.",
          ar: "أعتقد أن التراث الجزائري ذو قيمة كبيرة.",
          highlight: "Pense que"
        },
        {
          fr: "À MON AVIS, préserver l'environnement est un devoir collectif.",
          ar: "في رأيي، الحفاظ على البيئة واجب جماعي.",
          highlight: "À mon avis"
        }
      ],
      importantNote: {
        title: "Exception grammaticale (استثناء هام في التصريف)",
        titleAr: "تأثير النفي والاستفهام على أفعال الرأي",
        contentFr: "À la forme affirmative, le verbe d'opinion est suivi de l'INDICATIF (ex: Je pense qu'il est capable). À la forme négative ou interrogative, il est suivi du SUBJONCTIF (ex: Je ne pense pas qu'il soit capable) !",
        contentAr: "في الإثبات يأتي بعد فعل الرأي صيغة Indicatif، أما عند النفي أو الاستفهام فيستلزم استعمال Subjonctif!",
        type: "exception"
      }
    };
  }

  if (theme === 'expression_but') {
    return {
      title: "Règle du cours : L'Expression du But",
      titleAr: "قاعدة الدرس: التعبير عن الهدف",
      icon: "ads_click",
      ruleExplanation: "Le BUT exprime l'intention ou l'objectif à atteindre. On utilise « pour / afin de » (+ infinitif) si les deux verbes ont le MÊME sujet. On utilise « pour que / afin que » (+ subjonctif) si les sujets sont DIFFÉRENTS.",
      ruleExplanationAr: "يعبر الهدف عن الغاية المرجوة. نستخدم (pour / afin de) عند اتحاد الفاعل، ونستخدم (pour que / afin que) عند اختلاف الفاعلين.",
      examples: [
        {
          fr: "Il révise ses leçons POUR réussir ses examens.",
          ar: "يطالع دروسه لكي ينجح في امتحاناته. (نفس الفاعل -> Infinitif)",
          highlight: "Pour"
        },
        {
          fr: "Le maître explique la leçon POUR QUE les élèves comprennent.",
          ar: "يشرح المعلم الدرس لكي يفهم التلاميذ. (فاعلان مختلفان -> Subjonctif)",
          highlight: "Pour que"
        }
      ],
      importantNote: {
        title: "Point clé (قاعدة إجبارية)",
        titleAr: "صيغة الفعل بعد Pour que / Afin que",
        contentFr: "Après « Pour que » et « Afin que », le verbe qui suit est OBLIGATOIREMENT conjugué au mode SUBJONCTIF (ex: pour qu'il puisse, pour que tu sois) !",
        contentAr: "بعد « Pour que » و « Afin que » يجب تصريف الفعل حتماً في صيغة Subjonctif دون استثناء.",
        type: "exception"
      }
    };
  }

  if (theme === 'expression_condition') {
    return {
      title: "Règle du cours : L'Expression de la Condition",
      titleAr: "قاعدة الدرس: التعبير عن الشرط",
      icon: "rule",
      ruleExplanation: "La CONDITION exprime un fait dont dépend la réalisation d'un autre. La structure la plus fréquente est introduite par « SI ». On peut aussi employer « à condition de » (+ infinitif) ou « à condition que » (+ subjonctif).",
      ruleExplanationAr: "يعبر الشرط عن أمر يتوقف عليه تحقق أمر آخر. وأشهر أداة هي (SI)، كما يمكن استخدام (à condition de / que).",
      examples: [
        {
          fr: "SI tu plantes des arbres, tu protègeras l'air pur.",
          ar: "إذا غرسـت الأشجار، فستحمي الهواء النقي.",
          highlight: "Si"
        },
        {
          fr: "On préservera la nature À CONDITION DE recycler les déchets.",
          ar: "سنحافظ على الطبيعة بشرط إعادة تدوير النفايات.",
          highlight: "À condition de"
        }
      ],
      importantNote: {
        title: "Conseil pratique & Piège classique (نصيحة عملية وتحذير)",
        titleAr: "الزمن الممنوع بعد Si الشرطية",
        contentFr: "Après la conjonction de condition « SI », le futur simple est STRICTEMENT INTERDIT ! On dit : « Si tu révises (présent), tu réussiras (futur) », et JAMAIS « Si tu réviseras... ».",
        contentAr: "بعد أداة الشرط « SI » يمنع إطلاقاً استعمال زمن المستقبل! بل نستخدم المضارع (Présent).",
        type: "tip"
      }
    };
  }

  if (theme === 'expression_opposition') {
    return {
      title: "Règle du cours : L'Expression de l'Opposition",
      titleAr: "قاعدة الدرس: التعبير عن التضاد والتعارض",
      icon: "compare_arrows",
      ruleExplanation: "L'OPPOSITION rapproche deux faits indépendants mais contradictoires. On emploie des connecteurs coordinatifs (mais), des adverbes (pourtant, cependant, en revanche) ou des conjonctions (bien que, quoique).",
      ruleExplanationAr: "التضاد يربط بين حقيقتين متعارضتين. نستخدم أدوات الربط (mais, pourtant, cependant) أو الأدوات التبعية (bien que).",
      examples: [
        {
          fr: "Il fait très chaud, CEPENDANT les bénévoles nettoient la plage.",
          ar: "الطقس حار جداً، ومع ذلك واصل المتطوعون تنظيف الشاطئ.",
          highlight: "Cependant"
        },
        {
          fr: "BIEN QU'il soit fatigué, il participe au reboisement.",
          ar: "رغم أنه متعب، إلا أنه يشارك في حملة التشجير.",
          highlight: "Bien qu'"
        }
      ],
      importantNote: {
        title: "Différence de mode verbal (فارق جوهري في تصريف الفعل)",
        titleAr: "الفرق بين Mais/Cependant و Bien que",
        contentFr: "« Mais » et « Cependant » sont suivis de l'INDICATIF. En revanche, « Bien que » et « Quoique » exigent TOUJOURS le mode SUBJONCTIF (ex: bien qu'il soit, bien qu'il fasse) !",
        contentAr: "بعد Mais و Cependant يأتي فعل مصرف في Indicatif، بينما بعد Bien que يجب إجبارياً استخدام Subjonctif!",
        type: "difference"
      }
    };
  }

  if (theme === 'connecteurs_enumeration' || theme === 'arguments_structure') {
    return {
      title: "Règle du cours : Structurer et énumérer les arguments",
      titleAr: "قاعدة الدرس: روابط التعداد وترتيب الحجج",
      icon: "format_list_numbered",
      ruleExplanation: "Pour organiser la progression d'un texte argumentatif, on classe les arguments dans un ordre logique grâce aux connecteurs d'énumération : D'abord / En premier lieu (1er), Ensuite / De plus / En outre (2ème), Enfin / En dernier lieu (dernier).",
      ruleExplanationAr: "لتنظيم تدرج الأفكار في النص الحجاجي نستخدم روابط التعداد حسب الترتيب: D'abord (أولاً)، Ensuite / De plus (ثانياً)، Enfin (أخيراً).",
      examples: [
        {
          fr: "D'ABORD, le sport fortifie le corps. ENSIUTE, il développe la discipline. ENFIN, il favorise l'amitié.",
          ar: "أولاً يضفي الرياضة القوة للجسم. ثانياً تنمي الانضباط. وأخيراً تعزز الصداقة.",
          highlight: "D'abord... Ensuite... Enfin"
        }
      ],
      importantNote: {
        title: "Conseil pratique de rédaction (نصيحة عملية في التحرير)",
        titleAr: "علامات الترقيم بعد أدوات التعداد",
        contentFr: "N'oubliez jamais de placer une VIRGULE juste après le connecteur d'énumération en début de phrase (ex: D'abord, ... Ensuite, ... Enfin, ...) pour structurer correctement vos paragraphes !",
        contentAr: "احرص دائماً على وضع فاصلة بعد رابط التعداد في بداية الجملة لتنظيم فقراتك بشكل سليم.",
        type: "tip"
      }
    };
  }

  if (theme === 'present_indicatif' || theme === 'present_subjonctif' || theme === 'modes_verbaux') {
    return {
      title: "Règle du cours : Indicatif vs Subjonctif",
      titleAr: "قاعدة الدرس: الفرق بين صيغتي Indicatif و Subjonctif",
      icon: "edit_calendar",
      ruleExplanation: "L'INDICATIF est le mode de la réalité, de la certitude et des faits réels. Le SUBJONCTIF est le mode de l'incertitude, du doute, du souhait, du but ou de l'obligation (ex: il faut que...).",
      ruleExplanationAr: "Indicatif هو صيغة الحقيقة واليقين والأفعال الواقعة. أما Subjonctif فهو صيغة الشك والأمل والواجب والهدف.",
      examples: [
        {
          fr: "Je sais qu'il EST présent. (Certitude -> Présent de l'indicatif)",
          ar: "أعلم أنه حاضر. (يقين وحقيقة مؤكدة)",
          highlight: "est"
        },
        {
          fr: "Il faut qu'il SOIT présent. (Obligation -> Présent du subjonctif)",
          ar: "يجب أن يكون حاضراً. (ضرورة وواجب)",
          highlight: "soit"
        }
      ],
      importantNote: {
        title: "Point clé à retenir (النقطة الأساسية في الدرس)",
        titleAr: "طريقة تمييز صيغة Subjonctif بسهولة",
        contentFr: "Le Subjonctif est presque toujours précédé de la conjonction « QUE » (ou « qu' »). Exemples indispensables : qu'il soit, qu'il ait, qu'il fasse, que nous soyons !",
        contentAr: "تسبق صيغة Subjonctif تقريباً دائماً بأداة « QUE ». احفظ تصريف أفعال Etre و Avoir و Faire في هذه الصيغة!",
        type: "difference"
      }
    };
  }

  // Fallback for any other theme
  const cleanTitleFr = cleanTopicTitle(topic.title);
  const cleanTitleAr = cleanArabicTitle(topic.titleAr || topic.title);

  return {
    title: `Règle du cours : ${cleanTitleFr}`,
    titleAr: `قاعدة الدرس: ${cleanTitleAr}`,
    icon: category.icon || "school",
    ruleExplanation: `Dans cette leçon, l'objectif est de : ${topic.objective}. La règle fondamentale consiste à retenir les termes clés et les appliquer correctement dans les phrases.`,
    ruleExplanationAr: `في هذا الدرس، الهدف هو: ${topic.objective}. والقاعدة الأساسية هي فهم المصطلحات وتطبيقها بدقة.`,
    examples: [
      {
        fr: `Exemple d'application pour « ${cleanTitleFr} ».`,
        ar: `مثال تطبيقي توضيحي لدرس « ${cleanTitleAr} ».`
      }
    ],
    importantNote: {
      title: "Point clé & Conseil pratique (نقطة هامة وملاحظة أساسية)",
      titleAr: "أهم ملاحظة في هذا الدرس",
      contentFr: `Pour réussir cette leçon « ${cleanTitleFr} », veillez à bien retenir l'objectif officiel : ${topic.objective}.`,
      contentAr: `لتحقيق العلامة الكاملة في هذا الدرس، احرص على فهم التطبيقات العملية والحل السليم للتمارين المرفقة.`,
      type: "tip"
    }
  };
}

// ---------------------------------------------------------------------------
// 2. ARABIC EXPLANATION GENERATOR BY THEME
// ---------------------------------------------------------------------------
function generateArabicExplanationForTheme(topic: LessonTopic, theme: TopicThemeKey): ArabicExplanationData {
  if (theme === 'cause_consequence') {
    return {
      titleAr: "شرح درس: السبب والنتيجة (Cause et Conséquence)",
      simplifiedSummaryAr: "في هذا الدرس من القواعد، نتعلم التمييز بين السبب (العلة التي أدت إلى وقوع الفعل) والنتيجة (الأثر المترتب عليه). السبب يجيب عن السؤال 'Pourquoi?' (لماذا؟)، والنتيجة تجيب عن السؤال 'Quel est le résultat?' (ما هي النتيجة؟).",
      keyVocabularyAr: [
        { wordFr: "La cause", wordAr: "السبب / العلة", noteAr: "Parce que, Car, En raison de" },
        { wordFr: "La conséquence", wordAr: "النتيجة / الأثر", noteAr: "Donc, C'est pourquoi, Par conséquent" },
        { wordFr: "Grâce à (+ nom)", wordAr: "بفضل (سبب إيجابي)", noteAr: "Grâce à son travail..." },
        { wordFr: "À cause de (+ nom)", wordAr: "بسبب (سبب سلبي)", noteAr: "À cause de la pluie..." }
      ],
      examplesAr: [
        {
          sentenceFr: "Les touristes visitent Tlemcen CAR la ville est magnifique. (Cause)",
          sentenceAr: "يزور السياح تلمسان لأن المدينة رائعة. (سبب)"
        },
        {
          sentenceFr: "La ville est magnifique, DONC les touristes la visitent. (Conséquence)",
          sentenceAr: "المدينة رائعة، إذن يزورها السياح. (نتيجة)"
        }
      ],
      memoryTipAr: "💡 قاعدة ذهبية: تذكر أن 'Parce que' و 'Car' تقدمان السبب (العلة)، بينما 'Donc' و 'C'est pourquoi' تقدمان النتيجة!"
    };
  }

  if (theme === 'verbes_opinion') {
    return {
      titleAr: "شرح درس: أفعال الرأي (Verbes d'opinion)",
      simplifiedSummaryAr: "أفعال الرأي هي أفعال تستعمل للتعبير عن موقف شخصي أو وجهة نظر تجاه موضوع معين. تمكنك من كتابة جمل حجاجية راقية وقوية.",
      keyVocabularyAr: [
        { wordFr: "Penser que", wordAr: "أعتقد / أظن أن", noteAr: "Je pense que l'Algérie est belle." },
        { wordFr: "Trouver que", wordAr: "أجد أن", noteAr: "Je trouve ce paysage sublime." },
        { wordFr: "Estimer que", wordAr: "أعتبر / أقدر أن", noteAr: "J'estime que c'est important." }
      ],
      examplesAr: [
        {
          sentenceFr: "Je pense que le patrimoine algérien est riche.",
          sentenceAr: "أعتقد أن التراث الجزائري غني جداً."
        },
        {
          sentenceFr: "Je trouve que la Casbah est un chef-d'œuvre.",
          sentenceAr: "أجد أن القصبة تحفة معمارية."
        }
      ],
      memoryTipAr: "💡 نصيحة: استخدم دائماً 'Je pense que...' أو 'Je trouve que...' في مقدمة نصك الحجاجي لإظهار وجهة نظرك للشخص الآخر!"
    };
  }

  const cleanTitleFr = cleanTopicTitle(topic.title);
  const cleanTitleAr = cleanArabicTitle(topic.titleAr || topic.title);

  return {
    titleAr: `شرح درس: ${cleanTitleAr}`,
    simplifiedSummaryAr: `في هذا الدرس (${cleanTitleAr})، نركز على ${topic.objective}. يهدف الدرس لإكسابك المفردات والصياغات اللغوية السليمة الخاصة بهذا العنوان بدقة.`,
    keyVocabularyAr: [
      { wordFr: cleanTitleFr, wordAr: cleanTitleAr, noteAr: "المفهوم الرئيسي للدرس" },
      { wordFr: "L'objectif", wordAr: "الهدف والغاية", noteAr: topic.objective }
    ],
    examplesAr: [
      {
        sentenceFr: `Exemple d'application sur : ${cleanTitleFr}`,
        sentenceAr: `مثال توضيحي لتطبيق درس: ${cleanTitleAr}`
      }
    ],
    memoryTipAr: `💡 نصيحة ممتازة: راجع أمثلة الدرس وتأكد من حفظ الكلمات المفتاحية لدرس (${cleanTitleAr}) لتحقيق العلامة الكاملة!`
  };
}

// ---------------------------------------------------------------------------
// 3. QUIZ GENERATOR BY THEME
// ---------------------------------------------------------------------------
function generateQuizForTheme(topic: LessonTopic, theme: TopicThemeKey): QuizQuestionData[] {
  let rawList: QuizQuestionData[] = [];

  if (theme === 'cause_consequence') {
    rawList = [
      {
        id: 'q-cc-1',
        question: "Quel mot permet d'introduire la CAUSE dans une phrase ?",
        questionAr: "ما هي الكلمة التي تُستعمل للتعبير عن السبب في الجملة؟",
        options: ["Parce que / Car", "Donc", "C'est pourquoi", "Par conséquent"],
        answerIndex: 0,
        explanation: "« Parce que » et « Car » répondent à la question « Pourquoi ? » et introduisent la cause."
      },
      {
        id: 'q-cc-2',
        question: "Que réprime le connecteur logique « DONC » ?",
        questionAr: "ماذا يفيد الرابط المنطقي DONC في الجملة؟",
        options: ["La conséquence", "La cause", "Le but", "L'opposition"],
        answerIndex: 0,
        explanation: "« Donc » indique le résultat ou la conséquence logique d'un fait."
      },
      {
        id: 'q-cc-3',
        question: "Dans « Le match est annulé PARCE QU'il pleut », la 2ème proposition est :",
        questionAr: "في هذه الجملة، ماذا تعبر العبارة الثانية؟",
        options: ["Une proposition de CAUSE", "Une proposition de CONSÉQUENCE", "Une proposition de BUT", "Une condition"],
        answerIndex: 0,
        explanation: "« Parce qu'il pleut » explique la raison ou la cause de l'annulation."
      },
      {
        id: 'q-cc-4',
        question: "Quel groupe prépositionnel introduit une cause POSITIVE ?",
        questionAr: "أي عبارة تُستعمل للتعبير عن سبب إيجابي (بفضل)؟",
        options: ["Grâce à", "À cause de", "Par conséquent", "Pour que"],
        answerIndex: 0,
        explanation: "« Grâce à » s'utilise pour exprimer une cause bénéfique ou positive."
      }
    ];
  } else if (theme === 'verbes_opinion') {
    rawList = [
      {
        id: 'q-vo-1',
        question: "Lequel de ces verbes est un VERBE D'OPINION ?",
        questionAr: "أي من هذه الأفعال يُعتبر فعل رأي؟",
        options: ["Penser que", "Manger", "Marcher", "Écrire"],
        answerIndex: 0,
        explanation: "« Penser que » permet d'exprimer son point de vue ou son avis."
      },
      {
        id: 'q-vo-2',
        question: "Dans « Je TROUVE QUE ce paysage est sublime », le verbe « trouve » exprime :",
        questionAr: "في هذه الجملة، ماذا يعبر الفعل trouve؟",
        options: ["Une opinion personnelle", "Une cause", "Une conséquence", "Un ordre"],
        answerIndex: 0,
        explanation: "« Trouver que » est un verbe d'opinion valorisant."
      },
      {
        id: 'q-vo-3',
        question: "Parmi ces expressions, laquelle introduit directement un point de vue ?",
        questionAr: "أي من هذه العبارات تُستعمل مباشرة للتعبير عن وجهة النظر؟",
        options: ["À mon avis", "D'abord", "Car", "Donc"],
        answerIndex: 0,
        explanation: "« À mon avis » est une formule d'opinion très répandue."
      }
    ];
  } else if (theme === 'connecteurs_enumeration') {
    rawList = [
      {
        id: 'q-ce-1',
        question: "Quel connecteur permet d'introduire le TOUT PREMIER argument ?",
        questionAr: "ما هو الرابط الذي يُستعمل لتقديم أول حجة؟",
        options: ["D'abord / En premier lieu", "Enfin", "C'est pourquoi", "Par conséquent"],
        answerIndex: 0,
        explanation: "« D'abord » commence l'énumération des arguments."
      },
      {
        id: 'q-ce-2',
        question: "Quel connecteur permet d'ajouter un DEUXIÈME argument ?",
        questionAr: "ما هو الرابط الذي يُستعمل لإضافة حجة ثانية؟",
        options: ["Ensuite / De plus", "D'abord", "En conclusion", "Pour conclure"],
        answerIndex: 0,
        explanation: "« Ensuite » ou « De plus » enchaîne le deuxième argument."
      },
      {
        id: 'q-ce-3',
        question: "Quel connecteur marque le DERNIER argument de la liste ?",
        questionAr: "ما هو الرابط الذي يختم قائمة الحجج؟",
        options: ["Enfin / En dernier lieu", "D'abord", "Car", "Parce que"],
        answerIndex: 0,
        explanation: "« Enfin » s'emploie pour clore la série d'arguments."
      }
    ];
  } else if (theme === 'description_localisation') {
    rawList = [
      {
        id: 'q-dl-1',
        question: "Quel mot est un indicateur de LOCALISATION ?",
        questionAr: "أي من هذه الكلمات تُحدد المكان؟",
        options: ["Au nord-ouest de", "Parce que", "Donc", "Hier"],
        answerIndex: 0,
        explanation: "« Au nord-ouest de » situe géographiquement un lieu."
      },
      {
        id: 'q-dl-2',
        question: "Quel adjectif valorisant convient pour décrire une mer magnifique ?",
        questionAr: "أي صفة إيجابية تُناسب وصف البحر الجميل؟",
        options: ["Turquoise", "Insalubre", "Bruyante", "Triste"],
        answerIndex: 0,
        explanation: "« Turquoise » décrit la couleur limpide et belle de l'eau."
      }
    ];
  } else if (theme === 'expression_but') {
    rawList = [
      {
        id: 'q-b-1',
        question: "Quelle préposition introduit un BUT suivi d'un verbe à l'INFINITIF ?",
        questionAr: "أي أداة تُعبر عن الهدف وتكون متبوعة بفعل غير مصرف؟",
        options: ["Pour / Afin de", "Parce que", "Donc", "Mais"],
        answerIndex: 0,
        explanation: "« Pour » et « Afin de » sont suivis d'un verbe à l'infinitif pour exprimer le but."
      },
      {
        id: 'q-b-2',
        question: "Quelle conjonction introduit un BUT suivi du SUBJONCTIF ?",
        questionAr: "أي عبارة تُعبر عن الهدف وتستلزم تصريف الفعل في Subjonctif؟",
        options: ["Pour que / Afin que", "Parce que", "Si bien que", "Même si"],
        answerIndex: 0,
        explanation: "« Pour que » exige un verbe conjugué au subjonctif."
      }
    ];
  } else if (theme === 'expression_condition') {
    rawList = [
      {
        id: 'q-c-1',
        question: "Dans « SI tu récycles, tu sauves la planète », la phrase exprime :",
        questionAr: "في هذه الجملة، ماذا تعبر الأداة SI؟",
        options: ["La condition", "La cause", "Le but", "L'opposition"],
        answerIndex: 0,
        explanation: "« Si + présent » introduit une condition dont dépend le résultat futur."
      },
      {
        id: 'q-c-2',
        question: "Si le verbe après « SI » est au présent, le verbe principal se met au :",
        questionAr: "إذا كان الفعل بعد SI في المضارع، كيف يصرف الفعل الرئيسي؟",
        options: ["Futur simple", "Imparfait", "Passé composé", "Plus-que-parfait"],
        answerIndex: 0,
        explanation: "Règle : Si + présent -> Futur simple."
      }
    ];
  } else if (theme === 'expression_opposition') {
    rawList = [
      {
        id: 'q-op-1',
        question: "Quelle conjonction d'OPPOSITION exige le mode SUBJONCTIF ?",
        questionAr: "أي رابط للتضاد يستلزم استعمال صيغة Subjonctif؟",
        options: ["Bien que", "Mais", "Pourtant", "Car"],
        answerIndex: 0,
        explanation: "« Bien que » est obligatoirement suivi du mode subjonctif."
      },
      {
        id: 'q-op-2',
        question: "Dans « Il fait chaud MAIS nous plantons des arbres », 'MAIS' exprime :",
        questionAr: "في هذه الجملة، ماذا تفيد الأداة MAIS؟",
        options: ["L'opposition", "La cause", "La conséquence", "Le but"],
        answerIndex: 0,
        explanation: "« Mais » relie deux idées opposées ou contrastées."
      }
    ];
  } else {
    // General fallback quiz
    const cleanTitleFr = cleanTopicTitle(topic.title);
    const cleanTitleAr = cleanArabicTitle(topic.titleAr || topic.title);

    rawList = [
      {
        id: 'q-gen-1',
        question: `Quel est l'objectif principal de la leçon « ${cleanTitleFr} » ?`,
        questionAr: `ما هو الهدف الرئيسي من درس « ${cleanTitleAr} »؟`,
        options: [topic.objective, "Mémoriser des mots sans sens", "Ignorer les règles", "Écrire sans ponctuation"],
        answerIndex: 0,
        explanation: `L'objectif officiel est : ${topic.objective}`
      },
      {
        id: 'q-gen-2',
        question: `Quelle notion étudie-t-on dans la leçon « ${cleanTitleFr} » ?`,
        questionAr: `ما المفهوم الذي ندرسه في درس « ${cleanTitleAr} »؟`,
        options: [cleanTitleFr, "Rien de particulier", "Les mathématiques", "Le dessin libre"],
        answerIndex: 0,
        explanation: `Le sujet traité est : ${cleanTitleFr}`
      }
    ];
  }

  // Shuffle option orders dynamically for variation
  return rawList.map(q => shuffleQuizQuestion(q));
}

// ---------------------------------------------------------------------------
// 4. VRAI OU FAUX GENERATOR BY THEME
// ---------------------------------------------------------------------------
function generateVraiFauxForTheme(theme: TopicThemeKey): VraiFauxItem[] {
  let list: VraiFauxItem[] = [];

  if (theme === 'cause_consequence') {
    list = [
      {
        id: 'vf-cc-1',
        statement: "« Car » et « Parce que » expriment la CAUSE d'un événement.",
        statementAr: "تُستعمل Car و Parce que للتعبير عن السبب.",
        isTrue: true,
        explanation: "C'est VRAI ! Ils expliquent la raison d'un fait (Pourquoi ?)."
      },
      {
        id: 'vf-cc-2',
        statement: "« Donc » et « Par conséquent » expriment la cause d'un événement.",
        statementAr: "تُستعمل Donc للتعبير عن سبب الحدث.",
        isTrue: false,
        explanation: "C'est FAUX ! « Donc » et « Par conséquent » expriment la CONSÉQUENCE (النتيجة)."
      },
      {
        id: 'vf-cc-3',
        statement: "« Grâce à » s'utilise pour introduire une cause bénéfique ou positive.",
        statementAr: "تُستعمل Grâce à للتعبير عن سبب إيجابي.",
        isTrue: true,
        explanation: "C'est VRAI ! On dit : Grâce à son travail (بفضل عمله)."
      }
    ];
  } else if (theme === 'verbes_opinion') {
    list = [
      {
        id: 'vf-vo-1',
        statement: "« Penser que » et « Estimer que » permettent d'exprimer son point de vue.",
        statementAr: "الأفعال Penser que و Estimer que تُستعمل للتعبير عن الرأي.",
        isTrue: true,
        explanation: "C'est VRAI ! Ce sont des verbes d'opinion essentiels."
      },
      {
        id: 'vf-vo-2',
        statement: "Les verbes d'opinion s'utilisent uniquement pour donner des ordres impératifs.",
        statementAr: "أفعال الرأي تُستعمل فقط لإعطاء الأوامر.",
        isTrue: false,
        explanation: "C'est FAUX ! Ils servent à donner son avis et argumenter."
      }
    ];
  } else if (theme === 'connecteurs_enumeration') {
    list = [
      {
        id: 'vf-ce-1',
        statement: "« D'abord » sert à introduire le tout premier argument.",
        statementAr: "نستعمل D'abord لتقديم أول حجة.",
        isTrue: true,
        explanation: "C'est VRAI ! Il commence la chaîne des arguments."
      },
      {
        id: 'vf-ce-2',
        statement: "« Enfin » s'emploie au tout début du premier paragraphe.",
        statementAr: "نستعمل Enfin في بداية الفقرة الأولى.",
        isTrue: false,
        explanation: "C'est FAUX ! « Enfin » s'utilise pour le DERNIER argument ou la conclusion."
      }
    ];
  } else if (theme === 'expression_but') {
    list = [
      {
        id: 'vf-b-1',
        statement: "« Pour que » et « Afin que » sont toujours suivis du mode subjonctif.",
        statementAr: "Pour que و Afin que متبوعان بـ Subjonctif.",
        isTrue: true,
        explanation: "C'est VRAI ! Ex : Pour que tu réussisses (Subjonctif)."
      },
      {
        id: 'vf-b-2',
        statement: "« Afin de » nécessite un verbe conjugué au passé simple.",
        statementAr: "Afin de تتطلب فعلاً مصرفاً في الماضي البسيط.",
        isTrue: false,
        explanation: "C'est FAUX ! « Afin de » est suivi d'un verbe à l'INFINITIF."
      }
    ];
  } else if (theme === 'expression_condition') {
    list = [
      {
        id: 'vf-c-1',
        statement: "La structure « Si + présent » exige un verbe au futur simple dans la principale.",
        statementAr: "تركيبة Si + présent تتبع بـ Futur simple.",
        isTrue: true,
        explanation: "C'est VRAI ! Ex : Si tu révises, tu réussiras."
      },
      {
        id: 'vf-c-2',
        statement: "« Si » sert à exprimer la cause d'un drame passé.",
        statementAr: "Si تُستعمل للتعبير عن سبب حادث ماضٍ.",
        isTrue: false,
        explanation: "C'est FAUX ! « Si » introduit une CONDITION ou une hypothèse."
      }
    ];
  } else {
    list = [
      {
        id: 'vf-g-1',
        statement: "Cette leçon permet d'améliorer la maîtrise de la langue française.",
        statementAr: "هذا الدرس يساعد في تحسين مستوى اللغة الفرنسية.",
        isTrue: true,
        explanation: "C'est VRAI ! C'est l'objectif du programme de 4AM."
      },
      {
        id: 'vf-g-2',
        statement: "Toutes les phrases écrites doivent respecter les règles de grammaire.",
        statementAr: "يجب احترام قواعد النحو في جميع الجمل.",
        isTrue: true,
        explanation: "C'est VRAI !"
      }
    ];
  }

  return shuffleArray(list);
}

// ---------------------------------------------------------------------------
// 5. TEXTE À TROUS GENERATOR BY THEME
// ---------------------------------------------------------------------------
function generateTexteATrousForTheme(topic: LessonTopic, theme: TopicThemeKey): FillGapSentence[] {
  if (theme === 'cause_consequence') {
    return [
      {
        id: 'fg-cc-1',
        before: "Le match de football est annulé ",
        after: " il pleut abondamment.",
        correct: "parce qu'",
        options: ["parce qu'", "donc", "pour"],
        translationAr: "ألغيت مباراة كرة القدم لأنها تمطر بغزارة."
      },
      {
        id: 'fg-cc-2',
        before: "L'élève a révisé sérieusement, ",
        after: " il a obtenu la meilleure note.",
        correct: "donc",
        options: ["donc", "car", "bien que"],
        translationAr: "راجع التلميذ بجدية، إذن تحصل على أعلى علامة."
      },
      {
        id: 'fg-cc-3',
        before: "L'équipe a remporté la victoire ",
        after: " son entraîneur très compétent.",
        correct: "grâce à",
        options: ["grâce à", "c'est pourquoi", "si"],
        translationAr: "فاز الفريق بالبطولة بفضل مدربه الكفء."
      }
    ];
  }

  if (theme === 'verbes_opinion') {
    return [
      {
        id: 'fg-vo-1',
        before: "Je ",
        after: " que le patrimoine culturel algérien est unique.",
        correct: "pense",
        options: ["pense", "mange", "dors"],
        translationAr: "أعتقد أن التراث الثقافي الجزائري فريد من نوعه."
      },
      {
        id: 'fg-vo-2',
        before: "À mon ",
        after: ", nous devons préserver les monuments de la Casbah.",
        correct: "avis",
        options: ["avis", "stylo", "cahier"],
        translationAr: "في رأيي، يجب علينا الحفاظ على معالم القصبة."
      }
    ];
  }

  if (theme === 'connecteurs_enumeration') {
    return [
      {
        id: 'fg-ce-1',
        before: "Pour commencer mon texte argumentatif, j'utilise : « ",
        after: " », l'Algérie possède un climat très agréable.",
        correct: "D'abord",
        options: ["D'abord", "Enfin", "Mais"],
        translationAr: "لبداية نصي الحجاجي، أستعمل: أولاً، الجزائر تتمتع بPlatform طقس لطيف."
      },
      {
        id: 'fg-ce-2',
        before: "______, la ville est propre. De plus, ses habitants sont très accueillants.",
        after: "",
        correct: "D'abord",
        options: ["D'abord", "Parce que", "Donc"],
        translationAr: "أولاً، المدينة نظيفة. بالإضافة إلى ذلك، سكانها مضيافون."
      }
    ];
  }

  if (theme === 'expression_but') {
    return [
      {
        id: 'fg-b-1',
        before: "Les bénévoles nettoient la plage ",
        after: " protéger la faune marine.",
        correct: "afin de",
        options: ["afin de", "parce que", "donc"],
        translationAr: "ينظف المتطوعون الشاطئ من أجل حماية الحيوانات البحرية."
      },
      {
        id: 'fg-b-2',
        before: "Le professeur explique la règle pour que tous les élèves ",
        after: " la leçon.",
        correct: "comprennent",
        options: ["comprennent", "comprenent", "comprendront"],
        translationAr: "يشرح المعلم القاعدة لكي يفهم جميع التلاميذ الدرس."
      }
    ];
  }

  if (theme === 'expression_condition') {
    return [
      {
        id: 'fg-c-1',
        before: "______ nous réduisons notre consommation de plastique, nous sauverons les océans.",
        after: "",
        correct: "Si",
        options: ["Si", "Car", "Donc"],
        translationAr: "إذا خفضنا استهلاك البلاستيك، فسننقذ المحيطات."
      },
      {
        id: 'fg-c-2',
        before: "Si tu révises régulièrement tes cours, tu ",
        after: " ton brevet avec mention.",
        correct: "obtiendras",
        options: ["obtiendras", "obtenais", "obtenu"],
        translationAr: "إذا راجعت دروسك بانتظام، فستتحصل على شهادتك بتفوق."
      }
    ];
  }

  const cleanTitleFr = cleanTopicTitle(topic.title);

  return [
    {
      id: 'fg-gen-1',
      before: `Dans cette leçon sur ${cleanTitleFr}, il faut `,
      after: " les règles présentées.",
      correct: "appliquer",
      options: ["appliquer", "oublier", "effacer"],
      translationAr: `في هذا الدرس، يجب تطبيق القواعد الموضحة.`
    }
  ];
}

// ---------------------------------------------------------------------------
// 6. MOTS MÊLÉS GENERATOR BY THEME
// ---------------------------------------------------------------------------
function generateMotsMelesForTheme(theme: TopicThemeKey): WordSearchData {
  if (theme === 'cause_consequence') {
    return {
      words: [
        { id: 'w1', word: 'CAUSE', clueAr: 'السبب والعلة' },
        { id: 'w2', word: 'EFFET', clueAr: 'النتيجة والأثر' },
        { id: 'w3', word: 'DONC', clueAr: 'إذن (نتيجة)' },
        { id: 'w4', word: 'CAR', clueAr: 'لأن (سبب)' }
      ],
      grid: [
        ['C', 'A', 'U', 'S', 'E', 'X', 'Y'],
        ['E', 'F', 'F', 'E', 'T', 'Z', 'A'],
        ['D', 'O', 'N', 'C', 'K', 'L', 'M'],
        ['C', 'A', 'R', 'P', 'Q', 'R', 'S']
      ]
    };
  }

  if (theme === 'verbes_opinion' || theme === 'point_de_vue_opinion') {
    return {
      words: [
        { id: 'w1', word: 'PENSER', clueAr: 'يعتقد / يظن' },
        { id: 'w2', word: 'CROIRE', clueAr: 'يعتقد' },
        { id: 'w3', word: 'AVIS', clueAr: 'رأي شخصي' },
        { id: 'w4', word: 'THESE', clueAr: 'الفكرة المحورية' }
      ],
      grid: [
        ['P', 'E', 'N', 'S', 'E', 'R', 'X'],
        ['C', 'R', 'O', 'I', 'R', 'E', 'Y'],
        ['A', 'V', 'I', 'S', 'Z', 'A', 'B'],
        ['T', 'H', 'E', 'S', 'E', 'K', 'L']
      ]
    };
  }

  if (theme === 'connecteurs_enumeration' || theme === 'arguments_structure') {
    return {
      words: [
        { id: 'w1', word: 'DABORD', clueAr: 'أولاً (بداية الحجج)' },
        { id: 'w2', word: 'ENSUITE', clueAr: 'ثانياً (تتابع الحجج)' },
        { id: 'w3', word: 'ENFIN', clueAr: 'أخيراً (خاتمة الحجج)' },
        { id: 'w4', word: 'ORDRE', clueAr: 'ترتيب وتسلسل' }
      ],
      grid: [
        ['D', 'A', 'B', 'O', 'R', 'D', 'X'],
        ['E', 'N', 'S', 'U', 'I', 'T', 'E'],
        ['E', 'N', 'F', 'I', 'N', 'Z', 'A'],
        ['O', 'R', 'D', 'R', 'E', 'K', 'L']
      ]
    };
  }

  if (theme === 'expression_but') {
    return {
      words: [
        { id: 'w1', word: 'BUT', clueAr: 'الهدف والغاية' },
        { id: 'w2', word: 'POUR', clueAr: 'من أجل' },
        { id: 'w3', word: 'AFIN', clueAr: 'بغية / بهدف' },
        { id: 'w4', word: 'VISER', clueAr: 'يهدف إلى' }
      ],
      grid: [
        ['B', 'U', 'T', 'X', 'Y', 'Z'],
        ['P', 'O', 'U', 'R', 'A', 'B'],
        ['A', 'F', 'I', 'N', 'C', 'D'],
        ['V', 'I', 'S', 'E', 'R', 'E']
      ]
    };
  }

  if (theme === 'expression_condition') {
    return {
      words: [
        { id: 'w1', word: 'CONDITION', clueAr: 'الشرط' },
        { id: 'w2', word: 'FUTUR', clueAr: 'زمن المستقبل' },
        { id: 'w3', word: 'PRESENT', clueAr: 'زمن الحاضر' },
        { id: 'w4', word: 'REGLE', clueAr: 'القاعدة' }
      ],
      grid: [
        ['C', 'O', 'N', 'D', 'I', 'T', 'I', 'O', 'N'],
        ['F', 'U', 'T', 'U', 'R', 'X', 'Y', 'Z', 'A'],
        ['P', 'R', 'E', 'S', 'E', 'N', 'T', 'B', 'C'],
        ['R', 'E', 'G', 'L', 'E', 'K', 'L', 'M', 'N']
      ]
    };
  }

  // Default grid
  return {
    words: [
      { id: 'w1', word: 'REGLE', clueAr: 'القاعدة' },
      { id: 'w2', word: 'LECON', clueAr: 'الدرس' },
      { id: 'w3', word: 'EXEMPLE', clueAr: 'مثال' },
      { id: 'w4', word: 'TEXTE', clueAr: 'النص' }
    ],
    grid: [
      ['R', 'E', 'G', 'L', 'E', 'X', 'Y'],
      ['L', 'E', 'C', 'O', 'N', 'Z', 'A'],
      ['E', 'X', 'E', 'M', 'P', 'L', 'E'],
      ['T', 'E', 'X', 'T', 'E', 'K', 'L']
    ]
  };
}

// ---------------------------------------------------------------------------
// 7. MOTS CROISÉS GENERATOR BY THEME
// ---------------------------------------------------------------------------
function generateMotsCroisesForTheme(theme: TopicThemeKey): CrosswordItem[] {
  if (theme === 'cause_consequence') {
    return [
      {
        number: 1,
        direction: 'across',
        clueFr: "Connecteur logique exprimant la cause en 3 lettres",
        clueAr: "أداة تعبر عن السبب من 3 أحرف (CAR)",
        answer: "CAR"
      },
      {
        number: 2,
        direction: 'down',
        clueFr: "Connecteur exprimant la conséquence en 4 lettres",
        clueAr: "أداة تعبر عن النتيجة من 4 أحرف (DONC)",
        answer: "DONC"
      }
    ];
  }

  if (theme === 'verbes_opinion' || theme === 'point_de_vue_opinion') {
    return [
      {
        number: 1,
        direction: 'across',
        clueFr: "Verbe d'opinion commençant par P (6 lettres)",
        clueAr: "فعل رأي يبدأ بـ P (PENSER)",
        answer: "PENSER"
      },
      {
        number: 2,
        direction: 'down',
        clueFr: "Synonyme d'opinion commençant par A (4 lettres)",
        clueAr: "مرادف كلمة رأي يبدأ بـ A (AVIS)",
        answer: "AVIS"
      }
    ];
  }

  if (theme === 'connecteurs_enumeration') {
    return [
      {
        number: 1,
        direction: 'across',
        clueFr: "Mot servant à introduire le premier argument (6 lettres)",
        clueAr: "كلمة لتقديم أول حجة (DABORD)",
        answer: "DABORD"
      },
      {
        number: 2,
        direction: 'down',
        clueFr: "Mot servant à introduire le tout dernier argument (5 lettres)",
        clueAr: "كلمة لتقديم آخر حجة (ENFIN)",
        answer: "ENFIN"
      }
    ];
  }

  if (theme === 'expression_but') {
    return [
      {
        number: 1,
        direction: 'across',
        clueFr: "Préposition de but en 4 lettres",
        clueAr: "حرف التعبير عن الهدف من 4 أحرف (POUR)",
        answer: "POUR"
      },
      {
        number: 2,
        direction: 'down',
        clueFr: "Résultat ou objectif recherché (3 lettres)",
        clueAr: "الهدف والغاية المراد تحقيقها (BUT)",
        answer: "BUT"
      }
    ];
  }

  return [
    {
      number: 1,
      direction: 'across',
      clueFr: "Formule ou exemple servant d'illustration (7 lettres)",
      clueAr: "مثال توضيحي (EXEMPLE)",
      answer: "EXEMPLE"
    },
    {
      number: 2,
      direction: 'down',
      clueFr: "Ensemble de normes gramaticales (5 lettres)",
      clueAr: "قاعدة نحوية (REGLE)",
      answer: "REGLE"
    }
  ];
}

// ---------------------------------------------------------------------------
// 8. BINGO GENERATOR BY THEME
// ---------------------------------------------------------------------------
function generateBingoForTheme(theme: TopicThemeKey): BingoSquare[] {
  let squares: BingoSquare[] = [];

  if (theme === 'cause_consequence') {
    squares = [
      { id: 'b1', termFr: "Parce que", clueAr: "أداة التعبير عن السبب", options: ["Parce que", "Donc", "Mais"], correctOption: "Parce que" },
      { id: 'b2', termFr: "Donc", clueAr: "أداة التعبير عن النتيجة", options: ["Donc", "Car", "Si"], correctOption: "Donc" },
      { id: 'b3', termFr: "Car", clueAr: "مرادف لـ Parce que (سبب)", options: ["Car", "C'est pourquoi", "Pour"], correctOption: "Car" },
      { id: 'b4', termFr: "C'est pourquoi", clueAr: "تعبير ينقل النتيجة", options: ["C'est pourquoi", "Parce que", "Afin de"], correctOption: "C'est pourquoi" },
      { id: 'b5', termFr: "Grâce à", clueAr: "سبب إيجابي (بفضل)", options: ["Grâce à", "À cause de", "Donc"], correctOption: "Grâce à" },
      { id: 'b6', termFr: "À cause de", clueAr: "سبب سلبي (بسبب)", options: ["À cause de", "Grâce à", "Pour que"], correctOption: "À cause de" },
      { id: 'b7', termFr: "Conséquence", clueAr: "النتيجة والأثر", options: ["Conséquence", "Cause", "But"], correctOption: "Conséquence" },
      { id: 'b8', termFr: "Cause", clueAr: "السبب والعلة", options: ["Cause", "Effet", "Opposition"], correctOption: "Cause" },
      { id: 'b9', termFr: "Par conséquent", clueAr: "وبالتالي (نتيجة)", options: ["Par conséquent", "Car", "Même si"], correctOption: "Par conséquent" }
    ];
  } else if (theme === 'verbes_opinion' || theme === 'point_de_vue_opinion') {
    squares = [
      { id: 'b1', termFr: "Penser que", clueAr: "أعتقد أن (فعل رأي)", options: ["Penser que", "Manger", "Courir"], correctOption: "Penser que" },
      { id: 'b2', termFr: "Croire que", clueAr: "أظن أن", options: ["Croire que", "Dormir", "Lire"], correctOption: "Croire que" },
      { id: 'b3', termFr: "À mon avis", clueAr: "في رأيي", options: ["À mon avis", "Car", "Donc"], correctOption: "À mon avis" },
      { id: 'b4', termFr: "Selon moi", clueAr: "حسب اعتقادي", options: ["Selon moi", "Parce que", "Enfin"], correctOption: "Selon moi" },
      { id: 'b5', termFr: "Thèse", clueAr: "الفكرة المحورية المنشودة", options: ["Thèse", "Titre", "Exercice"], correctOption: "Thèse" },
      { id: 'b6', termFr: "Trouver que", clueAr: "أجد أن", options: ["Trouver que", "Chercher", "Perdre"], correctOption: "Trouver que" },
      { id: 'b7', termFr: "Estimer que", clueAr: "أعتبر أن", options: ["Estimer que", "Compter", "Vendre"], correctOption: "Estimer que" },
      { id: 'b8', termFr: "Juger que", clueAr: "أحكم بأن", options: ["Juger que", "Jouer", "Courir"], correctOption: "Juger que" },
      { id: 'b9', termFr: "Opinion", clueAr: "وجهة نظر", options: ["Opinion", "Question", "Phrase"], correctOption: "Opinion" }
    ];
  } else if (theme === 'connecteurs_enumeration' || theme === 'arguments_structure') {
    squares = [
      { id: 'b1', termFr: "D'abord", clueAr: "أولاً (بداية الحجج)", options: ["D'abord", "Car", "Donc"], correctOption: "D'abord" },
      { id: 'b2', termFr: "Ensuite", clueAr: "ثانياً (تتابع الحجج)", options: ["Ensuite", "Si", "Mais"], correctOption: "Ensuite" },
      { id: 'b3', termFr: "Enfin", clueAr: "أخيراً (خاتمة الحجج)", options: ["Enfin", "Parce que", "Pour"], correctOption: "Enfin" },
      { id: 'b4', termFr: "De plus", clueAr: "بالإضافة إلى ذلك", options: ["De plus", "Moins", "Autant"], correctOption: "De plus" },
      { id: 'b5', termFr: "En outre", clueAr: "علاوة على ذلك", options: ["En outre", "D'abord", "Car"], correctOption: "En outre" },
      { id: 'b6', termFr: "Argument", clueAr: "حجة مقنعة", options: ["Argument", "Chapeau", "Cahier"], correctOption: "Argument" },
      { id: 'b7', termFr: "Exemple", clueAr: "مثال توضيحي", options: ["Exemple", "Règle", "Mot"], correctOption: "Exemple" },
      { id: 'b8', termFr: "En premier lieu", clueAr: "في المقام الأول", options: ["En premier lieu", "Enfin", "Mais"], correctOption: "En premier lieu" },
      { id: 'b9', termFr: "En conclusion", clueAr: "في الختام", options: ["En conclusion", "D'abord", "Car"], correctOption: "En conclusion" }
    ];
  } else if (theme === 'expression_but') {
    squares = [
      { id: 'b1', termFr: "Pour", clueAr: "من أجل (+ infinitif)", options: ["Pour", "Car", "Donc"], correctOption: "Pour" },
      { id: 'b2', termFr: "Afin de", clueAr: "بغية (+ infinitif)", options: ["Afin de", "Parce que", "Si"], correctOption: "Afin de" },
      { id: 'b3', termFr: "Pour que", clueAr: "لكي (+ subjonctif)", options: ["Pour que", "Mais", "Car"], correctOption: "Pour que" },
      { id: 'b4', termFr: "Afin que", clueAr: "حتى (+ subjonctif)", options: ["Afin que", "Donc", "Parce que"], correctOption: "Afin que" },
      { id: 'b5', termFr: "But", clueAr: "الهدف والغاية", options: ["But", "Cause", "Effet"], correctOption: "But" },
      { id: 'b6', termFr: "Intention", clueAr: "النية والقصد", options: ["Intention", "Problème", "Faute"], correctOption: "Intention" },
      { id: 'b7', termFr: "Objectif", clueAr: "المراد تحقيقه", options: ["Objectif", "Résultat", "Erreur"], correctOption: "Objectif" },
      { id: 'b8', termFr: "Subjonctif", clueAr: "الصيغة بعد Pour que", options: ["Subjonctif", "Passé simple", "Futur"], correctOption: "Subjonctif" },
      { id: 'b9', termFr: "Infinitif", clueAr: "الصيغة بعد Afin de", options: ["Infinitif", "Participe", "Imparfait"], correctOption: "Infinitif" }
    ];
  } else if (theme === 'expression_condition') {
    squares = [
      { id: 'b1', termFr: "Si + présent", clueAr: "تركيبة الشرط الحالية", options: ["Si + présent", "Car", "Donc"], correctOption: "Si + présent" },
      { id: 'b2', termFr: "Futur simple", clueAr: "زمن النتيجة في جملة Si", options: ["Futur simple", "Passé simple", "Imparfait"], correctOption: "Futur simple" },
      { id: 'b3', termFr: "Condition", clueAr: "الشرط", options: ["Condition", "Cause", "But"], correctOption: "Condition" },
      { id: 'b4', termFr: "À condition que", clueAr: "بشرط أن (+ subjonctif)", options: ["À condition que", "Parce que", "Mais"], correctOption: "À condition que" },
      { id: 'b5', termFr: "Hypothèse", clueAr: "الافتراض", options: ["Hypothèse", "Certitude", "Erreur"], correctOption: "Hypothèse" },
      { id: 'b6', termFr: "Réussite", clueAr: "النجاح المشروط", options: ["Réussite", "Échec", "Fuite"], correctOption: "Réussite" },
      { id: 'b7', termFr: "Présent", clueAr: "زمن فعل الشرط بعد Si", options: ["Présent", "Futur", "Passé"], correctOption: "Présent" },
      { id: 'b8', termFr: "Si", clueAr: "أداة الشرط الأساسية", options: ["Si", "Car", "Donc"], correctOption: "Si" },
      { id: 'b9', termFr: "Résultat", clueAr: "النتيجة المشروطة", options: ["Résultat", "Cause", "Mot"], correctOption: "Résultat" }
    ];
  } else {
    squares = [
      { id: 'b1', termFr: "Règle", clueAr: "القاعدة النحوية", options: ["Règle", "Exception", "Forte"], correctOption: "Règle" },
      { id: 'b2', termFr: "Exemple", clueAr: "المثال التوضيحي", options: ["Exemple", "Rien", "Texte"], correctOption: "Exemple" },
      { id: 'b3', termFr: "Objectif", clueAr: "هدف الدرس", options: ["Objectif", "Titre", "Mot"], correctOption: "Objectif" },
      { id: 'b4', termFr: "Exercice", clueAr: "التمرين والتطبيق", options: ["Exercice", "Repos", "Pause"], correctOption: "Exercice" },
      { id: 'b5', termFr: "Grammaire", clueAr: "القواعد والضوابط", options: ["Grammaire", "Dessin", "Sport"], correctOption: "Grammaire" },
      { id: 'b6', termFr: "Vocabulaire", clueAr: "المفردات والمعجم", options: ["Vocabulaire", "Calcul", "Note"], correctOption: "Vocabulaire" },
      { id: 'b7', termFr: "Conjugaison", clueAr: "تصريف الأفعال", options: ["Conjugaison", "Lecture", "Jeux"], correctOption: "Conjugaison" },
      { id: 'b8', termFr: "Niveau 4AM", clueAr: "مستوى الرابعة متوسط", options: ["Niveau 4AM", "1AM", "2AM"], correctOption: "Niveau 4AM" },
      { id: 'b9', termFr: "Réussite", clueAr: "النجاح والتفوق", options: ["Réussite", "Échec", "Oubli"], correctOption: "Réussite" }
    ];
  }

  // Shuffle options inside each square for variation
  return shuffleArray(squares).map(sq => {
    const shuffledOpts = shuffleArray(sq.options);
    return {
      ...sq,
      options: shuffledOpts
    };
  });
}
