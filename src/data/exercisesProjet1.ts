import { LessonExercisesSuiteData } from './lessonExercisesGenerator';
import { EXERCISES_PROJET_1_PART1 } from './exercisesProjet1_part1';
import { EXERCISES_PROJET_1_PART2 } from './exercisesProjet1_part2';

// 7. Vocabulaire: Description et Localisation
const EXERCISE_VOCAB_DESCRIPTION_LOCALISATION: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Vocabulaire de la description et de la localisation",
    titleAr: "قاعدة الدرس: معجم الوصف والتحديد المكاني",
    icon: "place",
    ruleExplanation: "Pour décrire et situer un lieu ou un monument en Algérie, on emploie des adjectifs valorisants (magnifique, splendide), des adjectifs de couleur (turquoise, ocre) et des indicateurs de lieu (au nord de, au cœur de, près de).",
    ruleExplanationAr: "لوصف وتحديد موقع مكان أو معلم في الجزائر، نستخدم صفات نعتية واستحسانية وصفات الألوان ومؤشرات المكان.",
    examples: [
      { fr: "Oran est située AU NORD-OUEST de l'Algérie.", ar: "تقع وهران في الشمال الغربي للجزائر." },
      { fr: "La mer TURQUOISE borde la côte ROCHEUSE de Béjaïa.", ar: "البحر التراكوازي يحاذي الساحل الصخري لبجاية." }
    ],
    importantNote: {
      title: "Accord des adjectifs de couleur",
      titleAr: "مطابقة صفات الألوان",
      contentFr: "L'adjectif de couleur s'accorde en genre et en nombre avec le nom qu'il qualifie (ex: des dunes dorées).",
      contentAr: "تتطابق صفة اللون في الجنس والعدد مع الاسم الذي توصفه.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: معجم الوصف والتحديد المكاني",
    simplifiedSummaryAr: "لوصف منطقة سياحية في الجزائر بشكل جذاب، ندمج بين صفات الوصف الجمالية ومؤشرات تحديد الموقع الجغرافي.",
    keyVocabularyAr: [
      { wordFr: "Au nord de", wordAr: "شمال ..." },
      { wordFr: "Au cœur de", wordAr: "في قلب / وسط ..." },
      { wordFr: "Magnifique / Splendide", wordAr: "رائع / بديع" },
      { wordFr: "Pittoresque", wordAr: "خلاب / جميل كالثورة" }
    ],
    examplesAr: [
      { sentenceFr: "Ghardaïa se trouve au cœur du M'Zab.", sentenceAr: "تقع غرداية في قلب وادي مزاب." }
    ],
    memoryTipAr: "💡 تذكر: (Au nord / Au sud / À l'est / À l'ouest) هي الاتجاهات الأربعة الرئيسية لتحديد المواقع!"
  },
  quiz: [
    {
      id: 'q-desc-1',
      question: "Quel indicateur de lieu permet de situer la ville de Constantine ?",
      questionAr: "أي مؤشر مكان يُستعمل لتحديد موقع مدينة قسنطينة؟",
      options: ["Dans l'est de l'Algérie", "Hier soir", "Parce que", "Très vite"],
      answerIndex: 0,
      explanation: "« Dans l'est de l'Algérie » est un indicateur de localisation géographique."
    },
    {
      id: 'q-desc-2',
      question: "Dans la phrase : « Des dunes dorées s'étendent à l'infini », quel est l'adjectif de couleur ?",
      questionAr: "في الجملة أعلاه، ما هي صفة اللون؟",
      options: ["Dorées", "Dunes", "S'étendent", "Infini"],
      answerIndex: 0,
      explanation: "« Dorées » (ذهبية) est un adjectif de couleur qualifiant les dunes."
    },
    {
      id: 'q-desc-3',
      question: "L'expression « au cœur de la ville » signifie :",
      questionAr: "عبارة « au cœur de la ville » تعني:",
      options: ["Au centre de la ville", "Loin de la ville", "Derrière la ville", "Sans la ville"],
      answerIndex: 0,
      explanation: "« Au cœur de » signifie au centre d'un endroit."
    },
    {
      id: 'q-desc-4',
      question: "Quel adjectif valorisant convient pour décrire le paysage du Hoggar ?",
      questionAr: "أي صفة إيجابية تناسب وصف مناظر الهقار؟",
      options: ["Somptueux", "Laid", "Sombre", "Sale"],
      answerIndex: 0,
      explanation: "« Somptueux » (باهر/فخم) est un adjectif valorisant pour décrire la beauté."
    }
  ],
  vraiFaux: [
    { id: 'vf-desc-1', statement: "« Au sud-ouest » est un indicateur de temps.", isTrue: false, explanation: "Faux ! C'est un indicateur de lieu et de localisation géographique." },
    { id: 'vf-desc-2', statement: "Les adjectifs qualificatifs enrichissent la description d'un paysage.", isTrue: true, explanation: "Vrai ! Ils apportent des précisions sur les qualités du lieu." },
    { id: 'vf-desc-3', statement: "« En face de » sert à exprimer une cause logique.", isTrue: false, explanation: "Faux ! C'est un indicateur de position dans l'espace." },
    { id: 'vf-desc-4', statement: "On peut utiliser « bordé par » pour décrire une ville côtière.", isTrue: true, explanation: "Vrai ! Ex: Alger est bordée par la Méditerranée." }
  ],
  texteATrous: [
    { id: 'f-desc-1', before: "La ville de Tamanghasset est située au ", after: " de l'Algérie.", correct: "sud", options: ["sud", "hier", "car", "donc"], translationAr: "تقع مدينة تمنراست في جنوب الجزائر." },
    { id: 'f-desc-2', before: "Le Jardin d'Essai se trouve au ", after: " d'Alger.", correct: "cœur", options: ["cœur", "dos", "pied", "bras"], translationAr: "يقع حديقة التجارب في قلب الجزائر العاصمة." },
    { id: 'f-desc-3', before: "Les montagnes du Djurdjura sont recouvertes d'une neige ", after: " en hiver.", correct: "blanche", options: ["blanche", "noire", "jaune", "verte"], translationAr: "جبال جرجرة مغطاة بثلوج بيضاء في الشتاء." },
    { id: 'f-desc-4', before: "Tipaza est une ville côtière célèbre pour ses ruines ", after: " antiques.", correct: "romaines", options: ["romaines", "volantes", "chaudes", "tristes"], translationAr: "تيبازة مدينة ساحلية مشهورة بآثارها الرومانية القديمة." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'PAYSAGE', clueAr: 'منظر طبيعي' },
      { id: 'w2', word: 'SUD', clueAr: 'جنوب' },
      { id: 'w3', word: 'COSTE', clueAr: 'ساحل' },
      { id: 'w4', word: 'NORD', clueAr: 'شمال' }
    ],
    grid: [
      ['P', 'A', 'Y', 'S', 'A', 'G', 'E', 'A'],
      ['S', 'U', 'D', 'X', 'Y', 'Z', 'B', 'V'],
      ['N', 'O', 'R', 'D', 'E', 'R', 'T', 'I'],
      ['C', 'O', 'S', 'T', 'E', 'R', 'Y', 'S'],
      ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R'],
      ['S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Point cardinal opposé au Nord.", clueAr: "الجنوب", answer: "SUD" },
    { number: 2, direction: 'down', clueFr: "Vue d'ensemble d'un site naturel.", clueAr: "منظر طبيعي", answer: "PAYSAGE" },
    { number: 3, direction: 'across', clueFr: "Point cardinal opposé au Sud.", clueAr: "الشمال", answer: "NORD" },
    { number: 4, direction: 'down', clueFr: "Zone située près de la mer.", clueAr: "ساحل / شاطئ", answer: "COTE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Au nord de", clueAr: "تحديد موقع شمالاً", options: ["Localisation", "Temps", "Cause", "But"], correctOption: "Localisation" },
    { id: 'b2', termFr: "Turquoise", clueAr: "لون البحر الصافي", options: ["Couleur", "Verbe", "Nombre", "Lieu"], correctOption: "Couleur" },
    { id: 'b3', termFr: "Au cœur de", clueAr: "في وسط / قلب المكان", options: ["Localisation", "Conclusion", "Opposition", "Temps"], correctOption: "Localisation" },
    { id: 'b4', termFr: "Pittoresque", clueAr: "وصف جمال المكان", options: ["Adjectif valorisant", "Chiffre", "Verbe", "Nom propre"], correctOption: "Adjectif valorisant" },
    { id: 'b5', termFr: "Littoral", clueAr: "المنطقة الساحلية البحرية", options: ["Zone côtière", "Désert", "Forêt", "Ciel"], correctOption: "Zone côtière" },
    { id: 'b6', termFr: "Sud saharien", clueAr: "الجنوب الصحراوي الكبير", options: ["Région du Sud", "Nord", "Est", "Ouest"], correctOption: "Région du Sud" }
  ]
};

// 14. Conjugaison: Présent de narration
const EXERCISE_CONJ_PRESENT_DE_NARRATION: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Le présent de narration",
    titleAr: "قاعدة الدرس: حاضر السرد والقص",
    icon: "auto_stories",
    ruleExplanation: "Le présent de narration s'emploie dans un récit au passé pour rendre les actions plus vivantes, soudaines et dramatiques, comme si elles se déroulaient sous les yeux du lecteur.",
    ruleExplanationAr: "يُستعمل حاضر السرد في قصة جرت أحداثها في الماضي لجعل الأحداث أكثر حيوية وتشويقاً وكأنها تقع الآن.",
    examples: [
      { fr: "L'explorateur marchait dans le désert. Soudain, il APERÇOIT une oasis verdoyante.", ar: "كان المستكشف يمشي في الصحراء. فجأة، يلمح واحة خضراء." }
    ],
    importantNote: {
      title: "Effet de vivacité",
      titleAr: "تأثير الحيوية والمفاجأة",
      contentFr: "Le présent de narration est souvent introduit par des adverbes de soudaineté : tout à coup, soudain, brusquement.",
      contentAr: "غالباً ما يُسبق حاضر السرد بظروف المفاجأة مثل (سودان / فجأة).",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: حاضر السرد والقص",
    simplifiedSummaryAr: "عندما تسرد حكاية تاريخية أو رحلة استكشافية، تحول الفعل فجأة إلى زمن الحاضر لإعطاء شعور بالحماس والمفاجأة للمستمع.",
    keyVocabularyAr: [
      { wordFr: "Soudain / Tout à coup", wordAr: "فجأة / على غفلة" },
      { wordFr: "Présent de narration", wordAr: "حاضر السرد" },
      { wordFr: "Action vivante", wordAr: "حدث حي ومباشر" }
    ],
    examplesAr: [
      { sentenceFr: "Soudain, la tempête se lève sur les dunes.", sentenceAr: "فجأة، تهب العاصفة على الكثبان." }
    ],
    memoryTipAr: "💡 احفظ المفهوم: حاضر السرد = حكاية من الماضي تحكى بالحاضر لتشويق القارئ!"
  },
  quiz: [
    {
      id: 'q-narr-1',
      question: "Pourquoi emploie-t-on le présent de narration dans un récit ?",
      questionAr: "لماذا نستخدم حاضر السرد في القصة؟",
      options: ["Pour rendre l'action vivante et présente", "Pour indiquer le futur lointain", "Pour donner un ordre", "Pour poser une question"],
      answerIndex: 0,
      explanation: "Le présent de narration rend l'action vivante comme si elle se déroulait actuellement."
    },
    {
      id: 'q-narr-2',
      question: "Dans la phrase : « Il marchait tranquillement. Tout à coup, un cri retentit », quel est le verbe au présent de narration ?",
      questionAr: "في الجملة أعلاه، ما هو الفعل في حاضر السرد؟",
      options: ["Retentit", "Marchait", "Tranquillement", "Tout à coup"],
      answerIndex: 0,
      explanation: "« Retentit » est au présent de l'indicatif (présent de narration)."
    },
    {
      id: 'q-narr-3',
      question: "Quel mot introduit souvent une action au présent de narration ?",
      questionAr: "أي كلمة تقدم غالباً حدثاً بحاضر السرد؟",
      options: ["Soudain", "Toujours", "Hier", "Autrefois"],
      answerIndex: 0,
      explanation: "« Soudain » annonce un événement brusque rapporté au présent."
    },
    {
      id: 'q-narr-4',
      question: "Le présent de narration s'utilise dans un contexte général de récit au :",
      questionAr: "يُستعمل حاضر السرد عادةً ضمن نص سردي أصله في زمن:",
      options: ["Passé", "Futur", "Conditionnel", "Subjonctif"],
      answerIndex: 0,
      explanation: "Il s'insère dans un récit au passé pour faire surgir l'action."
    }
  ],
  vraiFaux: [
    { id: 'vf-narr-1', statement: "Le présent de narration sert uniquement à donner des conseils.", isTrue: false, explanation: "Faux ! Il sert à rendre une action narrative vivante." },
    { id: 'vf-narr-2', statement: "« Tout à coup, le soleil apparaît » contient un présent de narration.", isTrue: true, explanation: "Vrai ! L'action soudaine est mise au présent." },
    { id: 'vf-narr-3', statement: "Le présent de narration s'emploie avec des verbes conjugués au futur simple.", isTrue: false, explanation: "Faux ! Les verbes sont conjugués au présent de l'indicatif." },
    { id: 'vf-narr-4', statement: "Il permet au lecteur d'avoir l'impression d'assister à la scène.", isTrue: true, explanation: "Vrai ! C'est un procédé de style très efficace." }
  ],
  texteATrous: [
    { id: 'f-narr-1', before: "Les voyageurs dormaient. ", after: ", un bruit réveille tout le campement.", correct: "Soudain", options: ["Soudain", "Hier", "Jamais", "Pour"], translationAr: "كان المسافرون نائمين. فجأة، ضجيج يوقظ كل المخيم." },
    { id: 'f-narr-2', before: "Le caravanier avançait lentement. Tout à coup, il ", after: " le sommet de la montagne.", correct: "voit", options: ["voit", "voyait", "verra", "vit"], translationAr: "كان صاحب القافلة يتقدم ببطء. فجأة، يرى قمة الجبل." },
    { id: 'f-narr-3', before: "Le vent soufflait fort. Brusquement, la pluie ", after: " de tomber.", correct: "cesse", options: ["cesse", "cessait", "cessera", "cessé"], translationAr: "كانت الريح تهب بشدة. فجأة، يتوقف المطر عن الهطول." },
    { id: 'f-narr-4', before: "Nous observions le paysage. Soudain, un aigle ", after: " dans le ciel.", correct: "surgit", options: ["surgit", "surgissait", "surgira", "surgi"], translationAr: "كنا نراقب المنظر. فجأة، ينبثق نسر في السماء." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'NARRATION', clueAr: 'سرد / قص' },
      { id: 'w2', word: 'SOUDAIN', clueAr: 'فجأة' },
      { id: 'w3', word: 'RECIT', clueAr: 'قليلة / حكاية' },
      { id: 'w4', word: 'PRESENT', clueAr: 'حاضر' }
    ],
    grid: [
      ['N', 'A', 'R', 'R', 'A', 'T', 'I', 'O', 'N'],
      ['S', 'O', 'U', 'D', 'A', 'I', 'N', 'X', 'Z'],
      ['P', 'R', 'E', 'S', 'E', 'N', 'T', 'B', 'V'],
      ['R', 'E', 'C', 'I', 'T', 'R', 'Y', 'S', 'T'],
      ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Action de raconter une histoire.", clueAr: "السرد", answer: "NARRATION" },
    { number: 2, direction: 'down', clueFr: "Temps du verbe qui exprime le moment actuel.", clueAr: "الحاضر", answer: "PRESENT" },
    { number: 3, direction: 'across', clueFr: "Adverbe signifiant 'tout à coup'.", clueAr: "فجأة", answer: "SOUDAIN" },
    { number: 4, direction: 'down', clueFr: "Histoire ou narration d'événements.", clueAr: "قصة / نص سردي", answer: "RECIT" }
  ],
  bingo: [
    { id: 'b1', termFr: "Présent de narration", clueAr: "زمن الحاضر المستعمل في السرد", options: ["Style narrative", "Chiffre", "Nom", "Règle"], correctOption: "Style narrative" },
    { id: 'b2', termFr: "Soudain", clueAr: "مؤشر المفاجأة والسرد الحاضر", options: ["Adverbe de soudaineté", "Nom", "Cause", "But"], correctOption: "Adverbe de soudaineté" },
    { id: 'b3', termFr: "Récit au passé", clueAr: "السياق الأصلي للقصة", options: ["Cadre de la narration", "Futur", "Tableau", "Lettre"], correctOption: "Cadre de la narration" },
    { id: 'b4', termFr: "Rendre vivant", clueAr: "الهدف البلاغي لحاضر السرد", options: ["Effet du présent de narration", "Erreur", "Option 3", "Option 4"], correctOption: "Effet du présent de narration" },
    { id: 'b5', termFr: "Tout à coup", clueAr: "مرادف صريح لـ Soudain", options: ["Soudaineté", "Fin", "Cause", "Calcul"], correctOption: "Soudaineté" },
    { id: 'b6', termFr: "Action dramatique", clueAr: "الحدث المفاجئ في القصة", options: ["Événement clé", "Rien", "Note", "Titre"], correctOption: "Événement clé" }
  ]
};

export const EXERCISES_PROJET_1: Record<string, LessonExercisesSuiteData> = {
  ...EXERCISES_PROJET_1_PART1,
  'vocab-description-localisation': EXERCISE_VOCAB_DESCRIPTION_LOCALISATION,
  ...EXERCISES_PROJET_1_PART2,
  'conj-present-de-narration': EXERCISE_CONJ_PRESENT_DE_NARRATION
};
