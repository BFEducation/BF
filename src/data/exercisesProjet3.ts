import { LessonExercisesSuiteData } from './lessonExercisesGenerator';

// 1. Oral 1: Message argumentatif de sensibilisation sur une cause publique
const EXERCISE_P3_ORAL_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Sensibilisation sur une cause publique à l'oral",
    titleAr: "قاعدة الدرس: رسالة حجاجية شفهية للتوعية بقضية عامة",
    icon: "record_voice_over",
    ruleExplanation: "Pour sensibiliser son auditoire à une cause publique (environnement, recyclage), l'orateur utilise des arguments alarmants et engageants, ainsi que des verbes de devoir et d'action.",
    ruleExplanationAr: "للتوعية بقضية عامة (كالبيئة وإعادة التدوير)، يستخدم المتحدث حججاً تحذيرية ومحفزة بالإضافة إلى أفعال الوجوب والعمل.",
    examples: [
      { fr: "Chers camarades, notre planète est en danger !", ar: "أيها الزملاء الأعزاء، كوكبنا في خطر!" },
      { fr: "Nous devons réduire le plastique pour sauver la mer.", ar: "يجب علينا تقليل البلاستيك لإنقاذ البحر." }
    ],
    importantNote: {
      title: "Ton engagé et conviction",
      titleAr: "نبرة التزام وقناعة",
      contentFr: "L'orateur s'adresse directement à son public (« Chers citoyens », « Nous devons ») pour susciter une prise de conscience.",
      contentAr: "يتوجه المتحدث مباشرة للجمهور («أيها المواطنون»، «يجب علينا») لإحداث وعي حقيقي.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: رسالة حجاجية شفهية للتوعية بقضية عامة",
    simplifiedSummaryAr: "كيف تلقي خطبة توعوية شفهية لإقناع الجمهور بضرورة حماية البيئة وتقليل التلوث.",
    keyVocabularyAr: [
      { wordFr: "Sensibiliser", wordAr: "توعية / تحسيس" },
      { wordFr: "Notre planète en danger", wordAr: "كوكبنا في خطر" },
      { wordFr: "Nous devons impérativement", wordAr: "يتوجب علينا حتماً" },
      { wordFr: "Le recyclage", wordAr: "إعادة التدوير" }
    ],
    examplesAr: [
      { sentenceFr: "Chaque geste compte pour sauvegarder la nature.", sentenceAr: "كل تصرف يفرق للحفاظ على الطبيعة." }
    ],
    memoryTipAr: "💡 تذكر: الخطاب التوعوي يخاطب العقل والشعور بحجج واضحة وعبارات موجهة!"
  },
  quiz: [
    {
      id: 'q-p3o1-1',
      question: "Quel est l'objectif principal d'un discours de sensibilisation ?",
      questionAr: "ما هو الهدف الرئيسي من خطاب التوعية؟",
      options: ["Faire prendre conscience d'un problème grave", "Vendre un produit", "Raconter une plaisanterie", "Dormir tranquille"],
      answerIndex: 0,
      explanation: "Sensibiliser signifie éveiller la conscience du public sur un danger ou une cause."
    },
    {
      id: 'q-p3o1-2',
      question: "Quelle action est recommandée pour réduire les déchets plastiques ?",
      questionAr: "أي عمل يُنصح به لتقليل النفايات البلاستيكية؟",
      options: ["Recycler les bouteilles et sachets", "Brûler le plastique", "Jeter le plastique par terre", "Acheter plus de sacs"],
      answerIndex: 0,
      explanation: "Le recyclage permet de revaloriser les déchets plastiques."
    },
    {
      id: 'q-p3o1-3',
      question: "Comment l'orateur interpelle-t-il son public ?",
      questionAr: "كيف ينادي المتحدث جمهوره؟",
      options: ["Chers camarades / Chers citoyens", "Hé toi là-bas !", "Personne...", "Messieurs les voleurs"],
      answerIndex: 0,
      explanation: "Des formules respectueuses comme « Chers camarades » instaurent la confiance."
    },
    {
      id: 'q-p3o1-4',
      question: "Quel verbe exprime l'obligation d'agir dans le message ?",
      questionAr: "أي فعل يعبر عن واجب العمل في الرسالة؟",
      options: ["Devoir (Nous devons)", "Jouer", "Dormir", "Rire"],
      answerIndex: 0,
      explanation: "« Devoir » marque l'urgence morale de protéger l'environnement."
    }
  ],
  vraiFaux: [
    { id: 'vf-p3o1-1', statement: "Un message de sensibilisation concerne un intérêt individuel privé.", isTrue: false, explanation: "Faux ! Il concerne une cause publique d'intérêt général." },
    { id: 'vf-p3o1-2', statement: "Planter des arbres aide à lutter contre le réchauffement climatique.", isTrue: true, explanation: "Vrai ! Les arbres absorbent le gaz carbonique et produisent de l'oxygène." },
    { id: 'vf-p3o1-3', statement: "La pollution des océans n'a aucun impact sur les animaux marins.", isTrue: false, explanation: "Faux ! Elle menace la vie de milliers d'espèces marines." },
    { id: 'vf-p3o1-4', statement: "Chaque éco-citoyen peut contribuer à préserver la planète.", isTrue: true, explanation: "Vrai ! Les petits gestes quotidiens font la différence." }
  ],
  texteATrous: [
    { id: 'f-p3o1-1', before: "Chers camarades, la planète Terre est en ", after: " !", correct: "danger", options: ["danger", "fête", "dormir", "paix"], translationAr: "أيها الزملاء الأعزاء، كوكب الأرض في خطر!" },
    { id: 'f-p3o1-2', before: "Nous devons impérativement réduire notre consommation de ", after: ".", correct: "plastique", options: ["plastique", "fleurs", "soleil", "vent"], translationAr: "يجب علينا حتماً تقليل استهلاك البلاستيك." },
    { id: 'f-p3o1-3', before: "Pour préserver l'air pur, il faut ", after: " des arbres.", correct: "planter", options: ["planter", "couper", "brûler", "cacher"], translationAr: "للحفاظ على الهواء النقي، يجب غرس الأشجار." },
    { id: 'f-p3o1-4', before: "Chaque geste éco-citoyen ", after: " pour l'avenir de nos enfants.", correct: "compte", options: ["compte", "mange", "fuit", "tombe"], translationAr: "كل تصرف بيئي يفرق لمستقبل أطفالنا." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'PLANETE', clueAr: 'كوكب' },
      { id: 'w2', word: 'RECYCLAGE', clueAr: 'إعادة التدوير' },
      { id: 'w3', word: 'DANGER', clueAr: 'خطر' },
      { id: 'w4', word: 'ARBRE', clueAr: 'شجرة' }
    ],
    grid: [
      ['P', 'L', 'A', 'N', 'E', 'T', 'E', 'A'],
      ['R', 'E', 'C', 'Y', 'C', 'L', 'A', 'G', 'E'],
      ['D', 'A', 'N', 'G', 'E', 'R', 'X', 'Y', 'Z'],
      ['A', 'R', 'B', 'R', 'E', 'B', 'C', 'D', 'E'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Notre astre habitat naturel (la Terre).", clueAr: "كوكب الأرض", answer: "PLANETE" },
    { number: 2, direction: 'down', clueFr: "Traitement des déchets pour les réutiliser.", clueAr: "إعادة التدوير", answer: "RECYCLAGE" },
    { number: 3, direction: 'across', clueFr: "Situation de menace grave.", clueAr: "خطر", answer: "DANGER" },
    { number: 4, direction: 'down', clueFr: "Végétal à tronc produisant de l'oxygène.", clueAr: "شجرة", answer: "ARBRE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Sensibiliser", clueAr: "توعية الجمهور بقضية بيئية", options: ["Objectif du discours", "Jeu", "Météo", "Calcul"], correctOption: "Objectif du discours" },
    { id: 'b2', termFr: "Cause publique", clueAr: "موضوع يهم جميع المواطنين", options: ["Enjeu collectif", "Secret", "Facture", "Nom"], correctOption: "Enjeu collectif" },
    { id: 'b3', termFr: "Éco-citoyen", clueAr: "مواطن مسؤول يحمي البيئة", options: ["Citoyen écologique", "Joueur", "Acteur", "Conducteur"], correctOption: "Citoyen écologique" },
    { id: 'b4', termFr: "Réchauffement", clueAr: "ارتفاع درجات الحرارة المناخية", options: ["Problème mondial", "Pluie", "Froid", "Sommeil"], correctOption: "Problème mondial" },
    { id: 'b5', termFr: "Plastique", clueAr: "مادة ملوثة يجب تقليلها", options: ["Polluant principal", "Arbre", "Eau", "Lumière"], correctOption: "Polluant principal" },
    { id: 'b6', termFr: "Reboisement", clueAr: "غرس أشجار جديدة في الغابات", options: ["Action écologique", "Inconvénient", "Défaut", "Verbe"], correctOption: "Action écologique" }
  ]
};

// 2. Oral 2: Message argumentatif qui incite à agir
const EXERCISE_P3_ORAL_2: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : L'appel à l'action écologiste",
    titleAr: "قاعدة الدرس: رسالة حجاجية شفهية تحث على المبادرة والعمل",
    icon: "record_voice_over",
    ruleExplanation: "Un message qui incite à agir utilise le mode impératif ou le présent de l'incitation, des phrases courtes et percutantes, et des mots d'urgence (Maintenant, Dès aujourd'hui, Agissons !).",
    ruleExplanationAr: "تستخدم الرسالة المحرضة على العمل صيغة الأمر أو الحاضر المحفز، وجصلاً قصيرة ومؤثرة، وكلمات تعبر عن الاستعجال (الآن، ابتداءً من اليوم، لنعمل!).",
    examples: [
      { fr: "N'attendons plus ! AGISSONS dès aujourd'hui !", ar: "لا ننتظر بعد الآن! لنعمل ابتداءً من اليوم!" },
      { fr: "NETTOYONS nos plages pour préserver la vie marine.", ar: "لننظف شواطئنا للحفاظ على الحياة البحرية." }
    ],
    importantNote: {
      title: "Utilisation de l'impératif",
      titleAr: "استعمال صيغة الأمر",
      contentFr: "L'impératif à la 1ère personne du pluriel (« Agissons », « Protégeons ») inclut l'orateur et son public.",
      contentAr: "صيغة الأمر مع (nous) تشرك المتحدث والجمهور في التزام موحد.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: رسالة حجاجية شفهية تحث على المبادرة والعمل",
    simplifiedSummaryAr: "كيف تطلق نداءً حماسياً لزملائك لتنظيف المدرسة أو الشاطئ باستخدام أفعال الأمر الجماعي (لنحمي، لننظف).",
    keyVocabularyAr: [
      { wordFr: "N'attendons plus !", wordAr: "لا ننتظر بعد الآن!" },
      { wordFr: "Agissons !", wordAr: "لنعمل / لنبادر!" },
      { wordFr: "Dès aujourd'hui", wordAr: "ابتداءً من اليوم" },
      { wordFr: "Nettoyons", wordAr: "لننظف" }
    ],
    examplesAr: [
      { sentenceFr: "Protégeons notre environnement sans tarder !", sentenceAr: "لنحمي بيئتنا دون تأخير!" }
    ],
    memoryTipAr: "💡 تذكر: أفعال الأمر الجماعية (Protégeons, Nettoyons) تخلق روح المبادرة العالية!"
  },
  quiz: [
    {
      id: 'q-p3o2-1',
      question: "Quel mode verbal est le plus efficace pour lancer un appel à l'action ?",
      questionAr: "أي صيغة فعلية هي الأكثر فاعلية لإطلاق نداء للعمل؟",
      options: ["L'impératif (Agissons !)", "Le conditionnel", "Le plus-que-parfait", "Le subjonctif passé"],
      answerIndex: 0,
      explanation: "L'impératif incite directement et énergiquement à passer à l'action."
    },
    {
      id: 'q-p3o2-2',
      question: "Que signifie l'expression « Dès aujourd'hui » dans un appel ?",
      questionAr: "ماذا تعني عبارة « ابتداءً من اليوم » في النداء؟",
      options: ["L'urgence d'agir immédiatement", "Attendre l'année prochaine", "Oublier le projet", "Dormir tard"],
      answerIndex: 0,
      explanation: "Cette formule exprime qu'il ne faut pas remettre l'action à plus tard."
    },
    {
      id: 'q-p3o2-3',
      question: "Complete le slogan : « ...... nos plages pour garder une mer propre ! »",
      questionAr: "أكمل الشعار بما يناسب:",
      options: ["Nettoyons", "Sallissons", "Oublions", "Brûlons"],
      answerIndex: 0,
      explanation: "« Nettoyons » est un verbe d'action écologique à l'impératif."
    },
    {
      id: 'q-p3o2-4',
      question: "Pourquoi l'orateur utilise-t-il la forme « Protégeons » (nous) ?",
      questionAr: "لماذا يستخدم المتحدث صيغة المتكلم الجمع « Protégeons »؟",
      options: ["Pour s'inclure avec le public dans l'action", "Pour donner des ordres sévères", "Pour se moquer", "Par erreur"],
      answerIndex: 0,
      explanation: "Le « nous » réunit tout le monde autour de la même cause."
    }
  ],
  vraiFaux: [
    { id: 'vf-p3o2-1', statement: "Un appel à l'action doit être long et ennuyeux.", isTrue: false, explanation: "Faux ! Il doit être court, vif et dynamique." },
    { id: 'vf-p3o2-2', statement: "« Mobilisons-nous » est un verbe à l'impératif.", isTrue: true, explanation: "Vrai ! C'est un appel à l'engagement collectif." },
    { id: 'vf-p3o2-3', statement: "Attendre le futur est la meilleure attitude pour la planète.", isTrue: false, explanation: "Faux ! Il faut agir immédiatement." },
    { id: 'vf-p3o2-4', statement: "Un slogan efficace se retient facilement.", isTrue: true, explanation: "Vrai ! C'est la force d'un bon slogan éco-citoyen." }
  ],
  texteATrous: [
    { id: 'f-p3o2-1', before: "N'attendons plus, ", after: " dès aujourd'hui pour la forêt !", correct: "agissons", options: ["agissons", "dormons", "partons", "pleurons"], translationAr: "لا ننتظر بعد الآن، لنبادر ابتداءً من اليوم من أجل الغابة!" },
    { id: 'f-p3o2-2', before: " ", after: " notre environnement contre les déchets !", correct: "Protégeons", options: ["Protégeons", "Jetons", "Cassons", "Fuyons"], translationAr: "لنحمي بيئتنا ضد النفايات!" },
    { id: 'f-p3o2-3', before: "Participez tous à la journée de ", after: " du quartier !", correct: "nettoyage", options: ["nettoyage", "bruit", "sommeil", "peinture"], translationAr: "شاركونا جميعاً في يوم تنظيف الحي!" },
    { id: 'f-p3o2-4', before: "Chaque petite action ", after: " la vie de notre planète.", correct: "sauve", options: ["sauve", "brûle", "perd", "salit"], translationAr: "كل حركة صغيرة تنقذ حياة كوكبنا." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'AGISSONS', clueAr: 'لنبادر / لنعمل' },
      { id: 'w2', word: 'NETTOYAGE', clueAr: 'تنظيف' },
      { id: 'w3', word: 'URGENCE', clueAr: 'استعجال' },
      { id: 'w4', word: 'SLOGAN', clueAr: 'شعار' }
    ],
    grid: [
      ['A', 'G', 'I', 'S', 'S', 'O', 'N', 'S', 'A'],
      ['N', 'E', 'T', 'T', 'O', 'Y', 'A', 'G', 'E'],
      ['U', 'R', 'G', 'E', 'N', 'C', 'E', 'X', 'Y'],
      ['S', 'L', 'O', 'G', 'A', 'N', 'B', 'C', 'D'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Verbe d'action à l'impératif (nous).", clueAr: "لنبادر", answer: "AGISSONS" },
    { number: 2, direction: 'down', clueFr: "Action d'assainir un lieu de ses ordures.", clueAr: "تنظيف", answer: "NETTOYAGE" },
    { number: 3, direction: 'across', clueFr: "Caractère de ce qui ne peut pas attendre.", clueAr: "استعجال", answer: "URGENCE" },
    { number: 4, direction: 'down', clueFr: "Formule courte et frappante pour marquer les esprits.", clueAr: "شعار", answer: "SLOGAN" }
  ],
  bingo: [
    { id: 'b1', termFr: "Agissons !", clueAr: "فعل أمر حماسي للعمل الجماعي", options: ["Appel à l'action", "Question", "Lieu", "Erreur"], correctOption: "Appel à l'action" },
    { id: 'b2', termFr: "Impératif", clueAr: "صيغة الفعل لإعطاء أصل أو تحفيز", options: ["Mode verbal dynamique", "Nom", "Article", "Chiffre"], correctOption: "Mode verbal dynamique" },
    { id: 'b3', termFr: "Slogan", clueAr: "جملة مكثفة ومؤثرة للتوعية", options: ["Phrase choc", "Roman", "Recette", "Date"], correctOption: "Phrase choc" },
    { id: 'b4', termFr: "Engagement", clueAr: "المشاركة الفعالة في حماية البيئة", options: ["Mobilisation", "Peur", "Sommeil", "Loisir"], correctOption: "Mobilisation" },
    { id: 'b5', termFr: "Dès aujourd'hui", clueAr: "ضرورة المبادرة دون تأخير", options: ["Notion d'urgence", "Futur lointain", "Passé", "Rien"], correctOption: "Notion d'urgence" },
    { id: 'b6', termFr: "Nettoyage", clueAr: "حملة تنظيف البيئة والشواطئ", options: ["Action écologique", "Calcul", "Météo", "Jeu"], correctOption: "Action écologique" }
  ]
};

// 3. Écrit 1: Message argumentatif de sensibilisation à l'écrit
const EXERCISE_P3_ECRIT_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Le texte argumentatif de sensibilisation",
    titleAr: "قاعدة الدرس: نص تحسيسي مكتوب للتوعية البيئية",
    icon: "edit_document",
    ruleExplanation: "Le texte engagé pour l'environnement comprend :\n1. Une thèse initiale présentant la cause à défendre.\n2. Des arguments expliquant l'importance de la biodiversité et les risques des incendies/déchets.\n3. Une conclusion avec un appel clair au reboisement et à la préservation.",
    ruleExplanationAr: "يتكون النص التحسيسي للبيئة من:\n1. أطروحة أولية تعرض القضية المحورية.\n2. حجج تشرح أهمية التنوع البيولوجي ومخاطر الحرائق والنفايات.\n3. خاتمة تتضمن نداءً صريحاً لإعادة التشجير والحفاظ على الطبيعة.",
    examples: [
      { fr: "La forêt est un patrimoine inestimable qu'il faut protéger.", ar: "الغابة ثروة لا تُقدر بثمن يجب حمايتها." },
      { fr: "Les arbres produisent l'oxygène indispensable à la vie.", ar: "تنتج الأشجار الأكسجين الضروري للحياة." }
    ],
    importantNote: {
      title: "Structure du texte engagé",
      titleAr: "هيكلة النص الملتزم",
      contentFr: "Utilise des connecteurs logiques (d'une part, d'autre part, en conclusion) pour lier tes arguments.",
      contentAr: "استخدم الروابط المنطقية لربط الحجج بشكل منظم ومقنع.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: نص تحسيسي مكتوب للتوعية البيئية",
    simplifiedSummaryAr: "كيف تكتب نصاً حجاجياً متكاملاً يدعو لحماية الغابة الجزائرية والمحافظة على مكوناتها الطبيعية.",
    keyVocabularyAr: [
      { wordFr: "Un patrimoine inestimable", wordAr: "ثروة / تراث لا يقدر بثمن" },
      { wordFr: "La déforestation", wordAr: "قطع الأشجار والإزالة الغابية" },
      { wordFr: "Les incendies", wordAr: "الحرائق" },
      { wordFr: "Le reboisement", wordAr: "إعادة التشجير" }
    ],
    examplesAr: [
      { sentenceFr: "Protégeons la forêt contre le feu !", sentenceAr: "لنحمي الغابة ضد الحريق!" }
    ],
    memoryTipAr: "💡 تذكر: النص التحسيسي الناجح يجمع بين العرض العلمي والنداء القلبي لحماية الطبيعة!"
  },
  quiz: [
    {
      id: 'q-p3e1-1',
      question: "Pourquoi la forêt est-elle qualifiée de « patrimoine inestimable » ?",
      questionAr: "لماذا تُوصف الغابة بـ «ثروة لا تقدر بثمن»؟",
      options: ["Parce qu'elle produit de l'oxygène et abrite des espèces", "Parce qu'elle est en bois", "Parce qu'on peut y construire des usines", "Parce qu'elle est vide"],
      answerIndex: 0,
      explanation: "La forêt est essentielle pour la respiration et la biodiversité."
    },
    {
      id: 'q-p3e1-2',
      question: "Quel danger majeur menace la forêt algérienne en été ?",
      questionAr: "ما هو الخطر الكبير الذي يهدد الغابات الجزائرية صيفاً؟",
      options: ["Les incendies de forêt", "La neige", "Le gel", "La pluie abondante"],
      answerIndex: 0,
      explanation: "Les incendies estivaux détruisent des milliers d'hectares de végétation."
    },
    {
      id: 'q-p3e1-3',
      question: "Que signifie l'action de « reboisement » ?",
      questionAr: "ماذا تعني عملية « إعادت التشجير »؟",
      options: ["Planter de nouveaux arbres dans des zones déboisées", "Couper tous les arbres", "Peindre les arbres en vert", "Vendre du bois"],
      answerIndex: 0,
      explanation: "Le reboisement restaure la forêt après un incendie ou une coupe."
    },
    {
      id: 'q-p3e1-4',
      question: "Quel connecteur permet d'introduire la conclusion d'un texte de sensibilisation ?",
      questionAr: "أي رابط يسمح بتقديم خاتمة النص التحسيسي؟",
      options: ["En conclusion / En somme", "D'abord", "Car", "Puisque"],
      answerIndex: 0,
      explanation: "« En conclusion » annonce le résumé final et l'appel à l'action."
    }
  ],
  vraiFaux: [
    { id: 'vf-p3e1-1', statement: "Jeter des détritus en forêt ne présente aucun risque d'incendie.", isTrue: false, explanation: "Faux ! Le verre abandonné peut provoquer des incendies par effet de loupe." },
    { id: 'vf-p3e1-2', statement: "Les arbres purifient l'air en absorbant le dioxyde de carbone.", isTrue: true, explanation: "Vrai ! C'est le poumon vert de la Terre." },
    { id: 'vf-p3e1-3', statement: "La déforestation favorise le maintien des animaux sauvages.", isTrue: false, explanation: "Faux ! Elle détruit leur habitat naturel." },
    { id: 'vf-p3e1-4', statement: "Participer au reboisement est un geste civique et écologique.", isTrue: true, explanation: "Vrai ! Cela aide à régénérer la nature." }
  ],
  texteATrous: [
    { id: 'f-p3e1-1', before: "La forêt est un ", after: " naturel qu'il faut préserver à tout prix.", correct: "patrimoine", options: ["patrimoine", "jouet", "bruit", "dessin"], translationAr: "الغابة ثروة طبيعية يجب الحفاظ عليها بكل ثمن." },
    { id: 'f-p3e1-2', before: "Les arbres produisent l'", after: " indispensable à la vie.", correct: "oxygène", options: ["oxygène", "huile", "fumée", "sucre"], translationAr: "تنتج الأشجار الأكسجين الضروري للحياة." },
    { id: 'f-p3e1-3', before: "Les ", after: " de forêt détruisent des milliers d'arbres.", correct: "incendies", options: ["incendies", "pluies", "fleurs", "oiseaux"], translationAr: "حرائق الغابات تدمر آلاف الأشجار." },
    { id: 'f-p3e1-4', before: "En conclusion, participons tous aux campagnes de ", after: ".", correct: "reboisement", options: ["reboisement", "vent", "soleil", "froid"], translationAr: "في الختام، لنشارك جميعاً في حملات إعادة التشجير." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'PATRIMOINE', clueAr: 'تراث / ثروة' },
      { id: 'w2', word: 'OXYGENE', clueAr: 'أكسجين' },
      { id: 'w3', word: 'INCENDIE', clueAr: 'حريق' },
      { id: 'w4', word: 'REBOISEMENT', clueAr: 'إعادة التشجير' }
    ],
    grid: [
      ['P', 'A', 'T', 'R', 'I', 'M', 'O', 'I', 'N', 'E'],
      ['O', 'X', 'Y', 'G', 'E', 'N', 'E', 'X', 'Y', 'A'],
      ['I', 'N', 'C', 'E', 'N', 'D', 'I', 'E', 'Z', 'B'],
      ['R', 'E', 'B', 'O', 'I', 'S', 'E', 'M', 'E', 'N', 'T'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Richesse naturelle héritée à protéger.", clueAr: "ثروة / تراث", answer: "PATRIMOINE" },
    { number: 2, direction: 'down', clueFr: "Gaz indispensable produit par la forêt.", clueAr: "أكسجين", answer: "OXYGENE" },
    { number: 3, direction: 'across', clueFr: "Feu incontrôlé ravageant la végétation.", clueAr: "حريق", answer: "INCENDIE" },
    { number: 4, direction: 'down', clueFr: "Plantation massive d'arbres nouveaux.", clueAr: "إعادة التشجير", answer: "REBOISEMENT" }
  ],
  bingo: [
    { id: 'b1', termFr: "Patrimoine naturel", clueAr: "الغابات والمحميات الطبيعية للبلاد", options: ["Richesse écologique", "Bâtiment", "Machine", "Argent"], correctOption: "Richesse écologique" },
    { id: 'b2', termFr: "Oxygène", clueAr: "الغاز الصافي المنبعث من الأشجار", options: ["Gaz vital", "Liquide", "Sol", "Poussière"], correctOption: "Gaz vital" },
    { id: 'b3', termFr: "Déforestation", clueAr: "القطع العشوائي للأشجار", options: ["Destruction d'arbres", "Construction", "Fête", "Jardin"], correctOption: "Destruction d'arbres" },
    { id: 'b4', termFr: "Reboisement", clueAr: "غرس الأشجار لإحياء الغابة", options: ["Régénération", "Brûlure", "Vente", "Peur"], correctOption: "Régénération" },
    { id: 'b5', termFr: "Incendie", clueAr: "الحرائق الصيفية الخطيرة", options: ["Sinistre naturel", "Pluie", "Froid", "Vent"], correctOption: "Sinistre naturel" },
    { id: 'b6', termFr: "Sensibilisation", clueAr: "الهدف الشامل للنص الكتابي", options: ["Prise de conscience", "Jeu", "Chanson", "Recette"], correctOption: "Prise de conscience" }
  ]
};

// 4. Vocabulaire 1: Synonymes et Antonymes
const EXERCISE_P3_VOC_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Synonymes et Antonymes de l'environnement",
    titleAr: "قاعدة الدرس: المرادفات والأضداد في مجال البيئة",
    icon: "translate",
    ruleExplanation: "• Les synonymes (=) sont des mots de même sens : Protéger = Préserver ; Déchet = Ordure ; Sublimer = Valoriser.\n• Les antonymes (≠) sont des mots de sens contraire : Propre ≠ Pollué ; Économiser ≠ Gaspiller ; Détruire ≠ Protéger.",
    ruleExplanationAr: "• المرادفات (=) كلمات لها نفس المعنى: (Protéger = Préserver)، (Déchet = Ordure).\n• الأضداد (≠) كلمات لها معنى معاكس: (Propre ≠ Pollué)، (Économiser ≠ Gaspiller).",
    examples: [
      { fr: "Protéger la nature = La préserver.", ar: "حماية الطبيعة = الحفاظ عليها." },
      { fr: "Une eau pure ≠ Une eau polluée.", ar: "ماء نقي عكس ماء ملوث." }
    ],
    importantNote: {
      title: "Nature grammaticale identique",
      titleAr: "تطابق الصنف النحوي",
      contentFr: "Le synonyme ou l'antonyme d'un verbe est un verbe, d'un nom est un nom, d'un adjectif est un adjectif.",
      contentAr: "مرادف أو ضد الفعل يكون فعلاً، والاسم اسماً، والصفة صفةً.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: المرادفات والأضداد في مجال البيئة",
    simplifiedSummaryAr: "كيف تثري رصيدك اللغوي في التعبير البيئي باستعمال الكلمات المترادفة والمتضادة بشكل صحيح.",
    keyVocabularyAr: [
      { wordFr: "Protéger / Préserver", wordAr: "حماية / الحفاظ على" },
      { wordFr: "Économiser / Gaspiller", wordAr: "ادخار وتوفير / تبذير" },
      { wordFr: "Propre / Pollué", wordAr: "نظيف / ملوث" }
    ],
    examplesAr: [
      { sentenceFr: "Économisons l'eau, ne la gaspillons pas !", sentenceAr: "لنقتصد في الماء ولا نبذره!" }
    ],
    memoryTipAr: "💡 تذكر: (+) مرادف = نفس المعنى. (-) ضد = المعنى المعاكس!"
  },
  quiz: [
    {
      id: 'q-p3v1-1',
      question: "Quel est le SYNONYME du verbe « Protéger » ?",
      questionAr: "ما هو مرادف الفعل « Protéger »؟",
      options: ["Préserver", "Détruire", "Polluer", "Casser"],
      answerIndex: 0,
      explanation: "« Préserver » a le même sens que « Protéger »."
    },
    {
      id: 'q-p3v1-2',
      question: "Quel est l'ANTONYME (contraire) de l'adjectif « Propre » ?",
      questionAr: "ما هو ضد الصفة « Propre »؟",
      options: ["Pollué / Sale", "Pur", "Beau", "Grand"],
      answerIndex: 0,
      explanation: "« Pollué » ou « Sale » est le contraire exact de « Propre »."
    },
    {
      id: 'q-p3v1-3',
      question: "Trouve le synonyme du nom « Déchet » :",
      questionAr: "جد مرادف الاسم « Déchet » :",
      options: ["Ordure / Detritus", "Arbre", "Eau", "Fleur"],
      answerIndex: 0,
      explanation: "« Ordure » désigne les déchets rejetés."
    },
    {
      id: 'q-p3v1-4',
      question: "Quel est le contraire de « Économiser » l'eau ?",
      questionAr: "ما هو عكس « Économiser » (الاقتصاد في الماء)؟",
      options: ["Gaspiller", "Garder", "Boire", "Nettoyer"],
      answerIndex: 0,
      explanation: "« Gaspiller » (تبذير) est l'antonyme d'« Économiser »."
    }
  ],
  vraiFaux: [
    { id: 'vf-p3v1-1', statement: "« Préserver » et « Protéger » sont des antonymes.", isTrue: false, explanation: "Faux ! Ce sont des synonymes de même sens." },
    { id: 'vf-p3v1-2', statement: "« Pure » et « Souillée » sont des mots de sens contraire.", isTrue: true, explanation: "Vrai ! L'un signifie propre et l'autre pollué." },
    { id: 'vf-p3v1-3', statement: "Le synonyme d'un verbe doit obligatoirement être un verbe.", isTrue: true, explanation: "Vrai ! La classe grammaticale est préservée." },
    { id: 'vf-p3v1-4', statement: "« Gaspillage » est le synonyme de « Économie ».", isTrue: false, explanation: "Faux ! Ce sont deux notions opposées." }
  ],
  texteATrous: [
    { id: 'f-p3v1-1', before: "Il faut ", after: " les forêts car les protéger est un devoir.", correct: "préserver", options: ["préserver", "brûler", "couper", "fuir"], translationAr: "يجب الحفاظ على الغابات لأن حمايتها واجب." },
    { id: 'f-p3v1-2', before: "Une plage ", after: " est dangereuse pour la santé des baigneurs.", correct: "polluée", options: ["polluée", "propre", "belle", "chaude"], translationAr: "الشاطئ الملوث خطير على صحة السباحين." },
    { id: 'f-p3v1-3', before: "Ne pas ", after: " l'eau permet de sauver cette ressource rare.", correct: "gaspiller", options: ["gaspiller", "boire", "toucher", "voir"], translationAr: "عدم تبذير الماء يتيح حفظ هذه الثروة النادرة." },
    { id: 'f-p3v1-4', before: "Jeter ses ", after: " dans la poubelle maintient la ville propre.", correct: "déchets", options: ["déchets", "fleurs", "livres", "habits"], translationAr: "رمي النفايات في السلة يترك المدينة نظيفة." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'PRESERVER', clueAr: 'حفاظ' },
      { id: 'w2', word: 'POLLUE', clueAr: 'ملوث' },
      { id: 'w3', word: 'GASPILLER', clueAr: 'تبذير' },
      { id: 'w4', word: 'ORDURE', clueAr: 'قمامة / نفايات' }
    ],
    grid: [
      ['P', 'R', 'E', 'S', 'E', 'R', 'V', 'E', 'R'],
      ['P', 'O', 'L', 'L', 'U', 'E', 'X', 'Y', 'A'],
      ['G', 'A', 'S', 'P', 'I', 'L', 'L', 'E', 'R'],
      ['O', 'R', 'D', 'U', 'R', 'E', 'B', 'C', 'D'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Synonyme de protéger.", clueAr: "الحفاظ على", answer: "PRESERVER" },
    { number: 2, direction: 'down', clueFr: "Antonyme de propre.", clueAr: "ملوث", answer: "POLLUE" },
    { number: 3, direction: 'across', clueFr: "Antonyme d'économiser.", clueAr: "تبذير", answer: "GASPILLER" },
    { number: 4, direction: 'down', clueFr: "Synonyme de déchet.", clueAr: "قمامة", answer: "ORDURE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Protéger = Préserver", clueAr: "علاقة ترادف بيئي", options: ["Synonymes", "Antonymes", "Nombres", "Lieux"], correctOption: "Synonymes" },
    { id: 'b2', termFr: "Propre ≠ Pollué", clueAr: "علاقة تضاد بيئي", options: ["Antonymes", "Synonymes", "Verbes", "Sujets"], correctOption: "Antonymes" },
    { id: 'b3', termFr: "Économiser ≠ Gaspiller", clueAr: "ضد التبذير والتوفير", options: ["Antonymes d'action", "Calcul", "Météo", "Pays"], correctOption: "Antonymes d'action" },
    { id: 'b4', termFr: "Déchet = Ordure", clueAr: "ترادف اسم النفايات", options: ["Synonymes de nom", "Adjectif", "Titre", "Auteur"], correctOption: "Synonymes de nom" },
    { id: 'b5', termFr: "Classe grammaticale", clueAr: "تطابق نوع الكلمات المترادفة", options: ["Règle de ترادف", "Faute", "Moyen", "Temps"], correctOption: "Règle de ترادف" },
    { id: 'b6', termFr: "Richesse lexicale", clueAr: "تنوع المفردات في النص", options: ["Vocabulaire riche", "Erreur", "Oubli", "Peur"], correctOption: "Vocabulaire riche" }
  ]
};

// 5. Vocabulaire 2: Champ thématique de l'environnement
const EXERCISE_P3_VOC_2: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Champ thématique de l'écologie",
    titleAr: "قاعدة الدرس: المجال الموضوعاتي للبيئة والطبيعة",
    icon: "translate",
    ruleExplanation: "Le vocabulaire écologique regroupe des notions techniques :\n• Le tri sélectif : séparer le verre, le papier et le plastique.\n• Le recyclage : transformer un déchet en nouvel objet.\n• La biodiversité : la variété des animaux et des plantes.\n• Les énergies renouvelables : solaire, éolienne.",
    ruleExplanationAr: "يضم معجم البيئة مصطلحات تقنية:\n• الفرز الانتقائي: فصل الزجاج والورق والبلاستيك.\n• إعادة التدوير: تحويل النفايات إلى منتجات جديدة.\n• التنوع البيولوجي: تنوع الكائنات الحية.\n• الطاقات المتجددة: الطاقة الشمسية والريحية.",
    examples: [
      { fr: "Le tri sélectif facilite le recyclage des ordures.", ar: "الفرز الانتقائي يسهل إعادة تدوير القمامة." },
      { fr: "L'énergie solaire est propre et inépuisable.", ar: "الطاقة الشمسية نظيفة ولا تنفد." }
    ],
    importantNote: {
      title: "Mots-clés écologiques",
      titleAr: "مصطلحات بيئية رئيسية",
      contentFr: "Utilise ces mots techniques dans tes productions écrites pour argumenter avec précision.",
      contentAr: "وظف هذه المصطلحات الدقيقة في تعبيرك الكتابي لجعل حججك احترافية.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: المجال الموضوعاتي للبيئة والطبيعة",
    simplifiedSummaryAr: "كيف تفهم وتستخدم المصطلحات العلمية والتقنية الخاصة بحماية الطبيعة وإعادة التدوير.",
    keyVocabularyAr: [
      { wordFr: "Le tri sélectif", wordAr: "الفرز الانتقائي للنفايات" },
      { wordFr: "Le recyclage", wordAr: "إعادة التدوير" },
      { wordFr: "La biodiversité", wordAr: "التنوع البيولوجي" },
      { wordFr: "L'énergie solaire", wordAr: "الطاقة الشمسية" }
    ],
    examplesAr: [
      { sentenceFr: "La biodiversité protège l'équilibre de la nature.", sentenceAr: "التنوع البيولوجي يحمي توازن الطبيعة." }
    ],
    memoryTipAr: "💡 تذكر: الفرز الانتقائي + إعادة التدوير = كوكب نظيف وموارد محمية!"
  },
  quiz: [
    {
      id: 'q-p3v2-1',
      question: "En quoi consiste « le tri sélectif » des ordures ?",
      questionAr: "فيما يتمثل «الفرز الانتقائي» للقمامة؟",
      options: ["Séparer les plastiques, papiers et verres dans des poubelles différentes", "Mélanger tous les déchets", "Jeter la poubelle dans la mer", "Brûler les poubelles"],
      answerIndex: 0,
      explanation: "Le tri sélectif sépare les matières pour pouvoir les recycler."
    },
    {
      id: 'q-p3v2-2',
      question: "Qu'est-ce que « la biodiversité » ?",
      questionAr: "ما هو «التنوع البيولوجي»؟",
      options: ["La variété de toutes les espèces vivantes (plantes et animaux)", "Une marque de voiture", "Un sport collectif", "Une usine de plastique"],
      answerIndex: 0,
      explanation: "La biodiversité englobe l'ensemble de la faune et de la flore."
    },
    {
      id: 'q-p3v2-3',
      question: "Lequel de ces choix est une « énergie renouvelable » ?",
      questionAr: "أي من هذه الخيارات يعتبر « طاقة متجددة »؟",
      options: ["L'énergie solaire / éolienne", "Le pétrole", "Le charbon", "Le gaz toxique"],
      answerIndex: 0,
      explanation: "Le soleil et le vent fournissent une énergie propre et inépuisable."
    },
    {
      id: 'q-p3v2-4',
      question: "Quel bac de tri utilise-t-on généralement pour le papier et le carton ?",
      questionAr: "أي سلة فرز تُستخدم عادة للورق والكرتون؟",
      options: ["Le bac bleu / jaune (selon les règles de tri)", "La poubelle ordinaire", "Le jardin", "La rivière"],
      answerIndex: 0,
      explanation: "Des bacs de couleurs spécifiques sont dédiés aux matières recyclables."
    }
  ],
  vraiFaux: [
    { id: 'vf-p3v2-1', statement: "Le recyclage permet de réduire la quantité de déchets accumulés.", isTrue: true, explanation: "Vrai ! Il réutilise les matières premières." },
    { id: 'vf-p3v2-2', statement: "Le pétrole est une énergie renouvelable non polluante.", isTrue: false, explanation: "Faux ! C'est une énergie fossile polluante." },
    { id: 'vf-p3v2-3', statement: "La biodiversité garantit l'équilibre écologique de la Terre.", isTrue: true, explanation: "Vrai ! Chaque espèce a son rôle dans l'écosystème." },
    { id: 'vf-p3v2-4', statement: "Le tri sélectif doit être fait directement à la maison.", isTrue: true, explanation: "Vrai ! Le tri commence dès le foyer." }
  ],
  texteATrous: [
    { id: 'f-p3v2-1', before: "Le ", after: " permet de transformer des bouteilles plastiques en nouveaux objets.", correct: "recyclage", options: ["recyclage", "bruit", "feu", "vol"], translationAr: "إعادة التدوير تتيح تحويل القارورات البلاستيكية إلى أشياء جديدة." },
    { id: 'f-p3v2-2', before: "Séparer le papier et le verre s'appelle le tri ", after: ".", correct: "sélectif", options: ["sélectif", "rapide", "dur", "froid"], translationAr: "فصل الورق والزجاج يسمى الفرز الانتقائي." },
    { id: 'f-p3v2-3', before: "L'énergie ", after: " utilise le rayonnement du soleil.", correct: "solaire", options: ["solaire", "noire", "triste", "lourde"], translationAr: "الطاقة الشمسية تستغل إشعاع الشمس." },
    { id: 'f-p3v2-4', before: "La disparition des abeilles menace la ", after: " végétale.", correct: "biodiversité", options: ["biodiversité", "vitesse", "musique", "peinture"], translationAr: "اختفاء النحل يهدد التنوع البيولوجي النباتي." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'RECYCLAGE', clueAr: 'إعادة التدوير' },
      { id: 'w2', word: 'SELECTIF', clueAr: 'انتقائي' },
      { id: 'w3', word: 'SOLAIRE', clueAr: 'شمسي' },
      { id: 'w4', word: 'FAUNE', clueAr: 'الحيوانات' }
    ],
    grid: [
      ['R', 'E', 'C', 'Y', 'C', 'L', 'A', 'G', 'E'],
      ['S', 'E', 'L', 'E', 'C', 'T', 'I', 'F', 'A'],
      ['S', 'O', 'L', 'A', 'I', 'R', 'E', 'X', 'B'],
      ['F', 'A', 'U', 'N', 'E', 'B', 'C', 'D', 'E'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Procédé de réutilisation des matériaux usagés.", clueAr: "إعادة التدوير", answer: "RECYCLAGE" },
    { number: 2, direction: 'down', clueFr: "Qualificatif du tri qui sépare les ordures.", clueAr: "انتقائي", answer: "SELECTIF" },
    { number: 3, direction: 'across', clueFr: "Énergie propre provenant du soleil.", clueAr: "شمسي", answer: "SOLAIRE" },
    { number: 4, direction: 'down', clueFr: "Ensemble des espèces animales d'une région.", clueAr: "الحيوانات", answer: "FAUNE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Tri sélectif", clueAr: "فصل القمامة حسب المادة", options: ["Geste écologiste", "Bruit", "Calcul", "Voyage"], correctOption: "Geste écologiste" },
    { id: 'b2', termFr: "Recyclage", clueAr: "إعادة تصنيع المواد المستخدمة", options: ["Revalorisation", "Pollution", "Perte", "Oubli"], correctOption: "Revalorisation" },
    { id: 'b3', termFr: "Énergie solaire", clueAr: "طاقة نظيفة من الشمس", options: ["Énergie renouvelable", "Pétrole", "Feu", "Glace"], correctOption: "Énergie renouvelable" },
    { id: 'b4', termFr: "Biodiversité", clueAr: "تنوع الكائنات الحية في الطبيعة", options: ["Variété du vivant", "Usine", "Route", "Ciel"], correctOption: "Variété du vivant" },
    { id: 'b5', termFr: "Énergie éolienne", clueAr: "طاقة الرياح النظيفة", options: ["Force du vent", "Charbon", "Pluie", "Terre"], correctOption: "Force du vent" },
    { id: 'b6', termFr: "Écosystème", clueAr: "الوسط الطبيعي وتوازن الكائنات", options: ["Milieu naturel", "Livre", "Objet", "Ville"], correctOption: "Milieu naturel" }
  ]
};

// 6. Grammaire 1: La proposition circonstancielle de Condition
const EXERCISE_P3_GRAM_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : La proposition circonstancielle de Condition",
    titleAr: "قاعدة الدرس: جملة الشرط (La Condition)",
    icon: "rule",
    ruleExplanation: "L'expression de la condition montre qu'une action dépend de la réalisation d'une autre :\n1. Si + Présent de l'indicatif -> Futur simple (ex: Si nous protégeons les arbres, la forêt SURVIVRA).\n2. À condition que + Subjonctif présent (ex: À condition que chacun FASSE un effort).",
    ruleExplanationAr: "تبين جملة الشرط أن حدوث الفعل يتوقف على تحقيق شرط آخر:\n1. Si + حاضر دلالي -> مستقبل بسيط (إذا حمينا الأشجار، ستعيش الغابة).\n2. À condition que + Subjonctif présent (بشرط أن يبذل الجميع جهداً).",
    examples: [
      { fr: "Si tu recycles tes déchets, tu SAUVERAS la planète.", ar: "إذا أعدت تدوير نفاياتك، ستنقذ الكوكب." },
      { fr: "Nous réussirons à condition que nous SOYONS unis.", ar: "سننجح بشرط أن نكون متحدين." }
    ],
    importantNote: {
      title: "Règle de concordance avec SI",
      titleAr: "قاعدة التناسق مع SI",
      contentFr: "Si + Présent -> Futur simple ! Ne mettez JAMAIS de futur directement après « si » (pas de : si tu recycleras).",
      contentAr: "بعد (si) يأتي زمن الحاضر دائماً، والجملة الثانية تكون في المستقبل البسيط!",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: جملة الشرط (La Condition)",
    simplifiedSummaryAr: "كيف تصاغ جملة الشرط في الفرنسية باستخدام (Si + Présent -> Futur) و (À condition que + Subjonctif).",
    keyVocabularyAr: [
      { wordFr: "Si + Présent -> Futur", wordAr: "إذا + حاضر -> مستقبل" },
      { wordFr: "À condition que + Subjonctif", wordAr: "بشرط أن + Subjonctif" },
      { wordFr: "La condition", wordAr: "الشرط" }
    ],
    examplesAr: [
      { sentenceFr: "Si nous plantons des arbres, la terre sera verte.", sentenceAr: "إذا غرسنا أشجاراً، ستصبح الأرض خضراء." }
    ],
    memoryTipAr: "💡 تذكر الصيغة الذهبية: SI + Présent = Futur Simple !"
  },
  quiz: [
    {
      id: 'q-p3g1-1',
      question: "Selon la règle de condition avec « SI », quel temps suit immédiatement « Si » ?",
      questionAr: "حسب قاعدة الشرط بـ « SI »، ما هو الزمن الذي يأتي مباشرة بعد « Si »؟",
      options: ["Le présent de l'indicatif", "Le futur simple", "L'imparfait", "Le passé composé"],
      answerIndex: 0,
      explanation: "La règle fondamentale est : Si + PRÉSENT de l'indicatif."
    },
    {
      id: 'q-p3g1-2',
      question: "Quel temps prend le verbe principal de la deuxième proposition ?",
      questionAr: "ما هو زمن الفعل الرئيسي في الجملة الثانية المترتبة عن الشرط؟",
      options: ["Le futur simple", "Le passé simple", "L'imparfait", "Le subjonctif"],
      answerIndex: 0,
      explanation: "Si + Présent donne un résultat au FUTUR SIMPLE."
    },
    {
      id: 'q-p3g1-3',
      question: "Complete : « Si vous évitez le gaspillage, l'eau ...... suffisante. » (être au futur)",
      questionAr: "أكمل الجملة بالتصريف المناسب للفعل dans le futur:",
      options: ["sera", "est", "était", "soit"],
      answerIndex: 0,
      explanation: "Le futur du verbe être avec « l'eau » (elle) est « sera »."
    },
    {
      id: 'q-p3g1-4',
      question: "Quel mode emploie-t-on après « à condition que » ?",
      questionAr: "أي صيغة فعلية نستخدمها بعد « à condition que »؟",
      options: ["Le subjonctif présent", "L'indicatif futur", "L'impératif", "L'infinitif"],
      answerIndex: 0,
      explanation: "« À condition que » exige le mode subjonctif présent."
    }
  ],
  vraiFaux: [
    { id: 'vf-p3g1-1', statement: "On peut écrire : « Si nous recyclerons nos papiers ». ", isTrue: false, explanation: "Faux ! On ne met jamais le futur directement après « si » (dire : Si nous recyclons)." },
    { id: 'vf-p3g1-2', statement: "« Si tu étudies, tu réussiras » respecte la règle de la condition.", isTrue: true, explanation: "Vrai ! Présent (étudies) suivi du futur (réussiras)." },
    { id: 'vf-p3g1-3', statement: "« À condition que » a le même rôle que « si » pour exprimer une condition.", isTrue: true, explanation: "Vrai ! Ce sont deux moyens d'exprimer la condition." },
    { id: 'vf-p3g1-4', statement: "La condition exprime une action garantie passée.", isTrue: false, explanation: "Faux ! Elle exprime une hypothèse soumise à condition." }
  ],
  texteATrous: [
    { id: 'f-p3g1-1', before: "Si nous ", after: " des arbres, l'air sera plus pur.", correct: "plantons", options: ["plantons", "planterons", "plantions", "plantés"], translationAr: "إذا غرسنا أشجاراً، سيصبح الهواء أكثر نقاءً." },
    { id: 'f-p3g1-2', before: "Si tu nettoies ta chambre, tu ", after: " jouer dehors.", correct: "pourras", options: ["pourras", "peux", "pouvais", "pu"], translationAr: "إذا نظفت غرفتك، ستستطيع اللعب في الخارج." },
    { id: 'f-p3g1-3', before: "La planète survivra à condition que chacun ", after: " son comportement.", correct: "change", options: ["change", "changera", "changeait", "changé"], translationAr: "سينجو الكوكب بشرط أن يغير كل شخص سلوكه." },
    { id: 'f-p3g1-4', before: "Si les citoyens réduisent le plastique, la mer ", after: " plus propre.", correct: "deviendra", options: ["deviendra", "devient", "devenait", "devenu"], translationAr: "إذا قلل المواطنون البلاستيك، ستصبح البحر أكثر نظافة." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'CONDITION', clueAr: 'شرط' },
      { id: 'w2', word: 'PRESENT', clueAr: 'حاضر' },
      { id: 'w3', word: 'FUTUR', clueAr: 'مستقبل' },
      { id: 'w4', word: 'HYPOT HESE', clueAr: 'فرضية' }
    ],
    grid: [
      ['C', 'O', 'N', 'D', 'I', 'T', 'I', 'O', 'N'],
      ['P', 'R', 'E', 'S', 'E', 'N', 'T', 'X', 'A'],
      ['F', 'U', 'T', 'U', 'R', 'Y', 'Z', 'B', 'C'],
      ['H', 'Y', 'P', 'O', 'T', 'H', 'E', 'S', 'E'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Exigence préalable pour qu'une action se réalise.", clueAr: "شرط", answer: "CONDITION" },
    { number: 2, direction: 'down', clueFr: "Temps du verbe après le mot 'Si'.", clueAr: "حاضر", answer: "PRESENT" },
    { number: 3, direction: 'across', clueFr: "Temps du verbe dans la deuxième proposition.", clueAr: "مستقبل", answer: "FUTUR" },
    { number: 4, direction: 'down', clueFr: "Supposition soumise à condition.", clueAr: "فرضية", answer: "HYPOTHESE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Si + Présent", clueAr: "بداية تركيب جملة الشرط الأساسية", options: ["Règle de condition", "Cause", "But", "Temps"], correctOption: "Règle de condition" },
    { id: 'b2', termFr: "Futur simple", clueAr: "زمن نتيجة الشرط في الجملة الثانية", options: ["Temps du résultat", "Passé", "Nom", "Verbe"], correctOption: "Temps du résultat" },
    { id: 'b3', termFr: "À condition que", clueAr: "أداة شرط متبوعة بـ Subjonctif", options: ["Condition subjonctif", "Cause", "But", "Fin"], correctOption: "Condition subjonctif" },
    { id: 'b4', termFr: "Hypothèse", clueAr: "احتمالية مشروطة بالشرط", options: ["Supposition", "Certitude", "Erreur", "Oubli"], correctOption: "Supposition" },
    { id: 'b5', termFr: "Interdiction du futur après SI", clueAr: "فاحذر وضع المستقبل مباشرة بعد SI", options: ["Piège à éviter", "Règle facile", "Calcul", "Météo"], correctOption: "Piège à éviter" },
    { id: 'b6', termFr: "Dépendance logique", clueAr: "ارتباط تحقق الفعل بالشرط", options: ["Rapport conditionnel", "Lettre", "Dessin", "Chanson"], correctOption: "Rapport conditionnel" }
  ]
};

// 7. Grammaire 2: La proposition circonstancielle d'Opposition
const EXERCISE_P3_GRAM_2: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : La proposition circonstancielle d'Opposition",
    titleAr: "قاعدة الدرس: جملة التضاد والتعارض (L'Opposition)",
    icon: "rule",
    ruleExplanation: "L'opposition réunit deux faits contraires ou inattendus :\n• Mais / Pourtant / Cependant + Indicatif (ex: Il fait chaud, MAIS les éco-citoyens travaillent).\n• Bien que / Quoique + Subjonctif présent (ex: BIEN QUE la tâche SOIT difficile, ils continuent).\n• Même si + Indicatif.",
    ruleExplanationAr: "تجمع جملة التعارض بين حدثين متضادين أو غير متوقعين:\n• Mais / Pourtant + صيغة الدلالة (الطقس حار، لكن المواطنين يعملون).\n• Bien que / Quoique + Subjonctif (رغم أن المهمة صعبة، إلا أنهم يواصلون).\n• Même si + صيغة الدلالة.",
    examples: [
      { fr: "BIEN QUE la forêt SOIT menacée, la nature résiste.", ar: "رغم أن الغابة مهددة، إلا أن الطبيعة تقاوم." },
      { fr: "Il pleut, POURTANT ils plantent des arbres.", ar: "المطر ينزل، ومع ذلك فهم يغرسون الأشجار." }
    ],
    importantNote: {
      title: "Attention au mode avec « Bien que »",
      titleAr: "انتبه للصيغة مع Bien que",
      contentFr: "La conjonction « bien que » exige OBLIGATOIREMENT le subjonctif !",
      contentAr: "أداة (bien que) تشترط استخدام صيغة Subjonctif المرفوقة مع الفعل!",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: جملة التضاد والتعارض (L'Opposition)",
    simplifiedSummaryAr: "كيف تعبر عن التضاد والتعارض بين فكرتين باستعمال (mais, pourtant, bien que, même si).",
    keyVocabularyAr: [
      { wordFr: "Mais / Pourtant", wordAr: "لكن / مع ذلك" },
      { wordFr: "Bien que + Subjonctif", wordAr: "رغم أن + Subjonctif" },
      { wordFr: "Même si + Indicatif", wordAr: "حتى لو / رغم أن + Indicatif" }
    ],
    examplesAr: [
      { sentenceFr: "Bien qu'il fasse chaud, nous nettoyons le parc.", sentenceAr: "رغم حرارة الطقس، ننظف الحديقة." }
    ],
    memoryTipAr: "💡 احفظ القاعدة: Bien que + Subjonctif | Mais / Pourtant + Indicatif !"
  },
  quiz: [
    {
      id: 'q-p3g2-1',
      question: "Quel mode emploie-t-on obligatoirement après la conjonction « bien que » ?",
      questionAr: "أي صيغة فعلية نستخدمها وجوباً بعد « bien que »؟",
      options: ["Le subjonctif présent", "Le futur simple", "L'imparfait", "Le passé composé"],
      answerIndex: 0,
      explanation: "« Bien que » est toujours suivi du subjonctif présent."
    },
    {
      id: 'q-p3g2-2',
      question: "Quel connecteur d'opposition s'utilise avec le mode INDICATIF ?",
      questionAr: "أي رابط تعارض يُستعمل مع صيغة Indicatif؟",
      options: ["Pourtant / Mais", "Afin que", "Pour que", "À condition que"],
      answerIndex: 0,
      explanation: "« Pourtant » et « Mais » s'utilisent à l'indicatif."
    },
    {
      id: 'q-p3g2-3',
      question: "Complete : « Bien que la pollution ...... grave, nous pouvons agir. » (verbe être au subjonctif)",
      questionAr: "أكمل الجملة بالتصريف المناسب للـ subjonctif:",
      options: ["soit", "est", "sera", "était"],
      answerIndex: 0,
      explanation: "Le subjonctif du verbe être avec la pollution (elle) est « soit »."
    },
    {
      id: 'q-p3g2-4',
      question: "Dans « Il fait froid, pourtant nous plantons des fleurs », quel est le rapport exprimé ?",
      questionAr: "في الجملة أعلاه، ما هي العلاقة المعبر عنها؟",
      options: ["L'opposition / la concession", "La cause", "La conséquence", "Le temps"],
      answerIndex: 0,
      explanation: "« Pourtant » exprime un contraste ou une opposition."
    }
  ],
  vraiFaux: [
    { id: 'vf-p3g2-1', statement: "« Bien que » est suivi du futur simple.", isTrue: false, explanation: "Faux ! « Bien que » est toujours suivi du subjonctif." },
    { id: 'vf-p3g2-2', statement: "« Pourtant » et « Cependant » sont des synonymes pour exprimer l'opposition.", isTrue: true, explanation: "Vrai ! Ce sont des adverbes d'opposition." },
    { id: 'vf-p3g2-3', statement: "L'opposition rapproche deux idées similaires.", isTrue: false, explanation: "Faux ! Elle oppose deux faits contraires ou inattendus." },
    { id: 'vf-p3g2-4', statement: "« Même si » est suivi de l'indicatif.", isTrue: true, explanation: "Vrai ! Ex: Même s'il pleut, nous sortons." }
  ],
  texteATrous: [
    { id: 'f-p3g2-1', before: "Il fait très chaud, ", after: " les éco-citoyens continuent le reboisement.", correct: "pourtant", options: ["pourtant", "car", "donc", "pour"], translationAr: "الطقس حار جداً، ومع ذلك يواصل المواطنون البيئيون إعادة التشجير." },
    { id: 'f-p3g2-2', before: "Bien que la forêt ", after: " menacée, nous gardons l'espoir.", correct: "soit", options: ["soit", "est", "sera", "été"], translationAr: "رغم أن الغابة مهددة، إلا أننا نحتفظ بالأمل." },
    { id: 'f-p3g2-3', before: "Nous protégeons les arbres ", after: " certains les coupent sans autorisation.", correct: "mais", options: ["mais", "donc", "afin", "si"], translationAr: "نحمي الأشجار ولكن البعض يقطعونها دون ترخيص." },
    { id: 'f-p3g2-4', before: "Même si le travail est dur, il ", after: " de nettoyer la plage.", correct: "décide", options: ["décide", "décidera", "décidait", "décidé"], translationAr: "حتى لو كان العمل شاقاً، فهو يقرر تنظيف الشاطئ." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'OPPOSITION', clueAr: 'تضاد / تعارض' },
      { id: 'w2', word: 'POURTANT', clueAr: 'مع ذلك' },
      { id: 'w3', word: 'BIENQUE', clueAr: 'رغم أن' },
      { id: 'w4', word: 'MAIS', clueAr: 'لكن' }
    ],
    grid: [
      ['O', 'P', 'P', 'O', 'S', 'I', 'T', 'I', 'O', 'N'],
      ['P', 'O', 'U', 'R', 'T', 'A', 'N', 'T', 'X', 'A'],
      ['B', 'I', 'E', 'N', 'Q', 'U', 'E', 'Y', 'Z', 'B'],
      ['M', 'A', 'I', 'S', 'B', 'C', 'D', 'E', 'F', 'G'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Rapport logique entre deux faits contraires.", clueAr: "تضاد / تعارض", answer: "OPPOSITION" },
    { number: 2, direction: 'down', clueFr: "Adverbe d'opposition (مع ذلك).", clueAr: "مع ذلك", answer: "POURTANT" },
    { number: 3, direction: 'across', clueFr: "Conjonction d'opposition suivie du subjonctif.", clueAr: "رغم أن", answer: "BIENQUE" },
    { number: 4, direction: 'down', clueFr: "Conjonction de coordination d'opposition très courante.", clueAr: "لكن", answer: "MAIS" }
  ],
  bingo: [
    { id: 'b1', termFr: "Bien que + Subjonctif", clueAr: "قاعدة التضاد الأساسية مع Subjonctif", options: ["Règle subjonctif", "Futur", "Cause", "But"], correctOption: "Règle subjonctif" },
    { id: 'b2', termFr: "Pourtant", clueAr: "رابط التعارض المفاجئ مع Indicatif", options: ["Adverbe d'opposition", "Temps", "Nom", "Verbe"], correctOption: "Adverbe d'opposition" },
    { id: 'b3', termFr: "Mais", clueAr: "أداة العطف الشهيرة للتعارض", options: ["Coordination d'opposition", "Chiffre", "Couleur", "Lieu"], correctOption: "Coordination d'opposition" },
    { id: 'b4', termFr: "Contraste", clueAr: "التباين بين حدثين", options: ["Effet d'opposition", "Erreur", "Oubli", "Peur"], correctOption: "Effet d'opposition" },
    { id: 'b5', termFr: "Même si", clueAr: "تركيبة التعارض المتبوعة بـ Indicatif", options: ["Opposition à l'indicatif", "Maths", "Jeu", "Chanson"], correctOption: "Opposition à l'indicatif" },
    { id: 'b6', termFr: "Concession", clueAr: "الموافق الجزئية والتعارض", options: ["Nuance grammaticale", "Faute", "Titre", "Auteur"], correctOption: "Nuance grammaticale" }
  ]
};

// 8. Conjugaison 1: Articuler Indicatif, Subjonctif et Conditionnel
const EXERCISE_P3_CONJ_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Articuler Indicatif, Subjonctif et Conditionnel",
    titleAr: "قاعدة الدرس: التنسيق بين صيغ الإخبار والشك والشرط",
    icon: "sync_alt",
    ruleExplanation: "Selon la nuance voulue dans la phrase, on choisit le bon mode verbal :\n1. Indicatif (Certitude, réalité) : Je SAYS que l'eau est précieuse.\n2. Subjonctif (Obligation, doute, but) : Il faut que nous PRÉSERVIONS la forêt.\n3. Conditionnel (Souhait, hypothèse, politesse) : J'AIMERAIS planter un arbre.",
    ruleExplanationAr: "حسب المعنى المراد في الجملة، نختار الصيغة الفعلية المناسبة:\n1. Indicatif (اليقين والواقع): أعلم أن الماء ثمين.\n2. Subjonctif (الوجوب والغاية): يجب أن نحافظ على الغابة.\n3. Conditionnel (التمني والشرط والتأدب): أودّ أن أغرس شجرة.",
    examples: [
      { fr: "Certitude (Indicatif) : Le soleil BRILLE aujourd'hui.", ar: "يقين: الشمس تشرق اليوم." },
      { fr: "Obligation (Subjonctif) : Il faut que tu FASSES attention.", ar: "وجوب: يجب أن تنتبه." },
      { fr: "Souhait (Conditionnel) : Nous VOUDRIONS un monde propre.", ar: "تمنٍّ: نودّ عالماً نظيفاً." }
    ],
    importantNote: {
      title: "Valeurs des 3 modes",
      titleAr: "معاني الصيغ الثلاث",
      contentFr: "• Indicatif = le réel certifié.\n• Subjonctif = le possible ou l'obligatoire.\n• Conditionnel = l'imaginé ou le souhaitable.",
      contentAr: "احفظ المعنى الذهني لكل صيغة لتختار التصريف الصحيح بسهولة!",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: التنسيق بين صيغ الإخبار والشك والشرط",
    simplifiedSummaryAr: "كيف تفرق وتختار بين الصيغ الثلاث (Indicatif, Subjonctif, Conditionnel) حسب دلالة الجملة.",
    keyVocabularyAr: [
      { wordFr: "Indicatif (Réalité / Certitude)", wordAr: "صيغة الإخبار والدلالة (واقع)" },
      { wordFr: "Subjonctif (Obligation / Doute)", wordAr: "صيغة الشك والوجوب" },
      { wordFr: "Conditionnel (Souhait / Hypothèse)", wordAr: "صيغة الشرط والتمني" }
    ],
    examplesAr: [
      { sentenceFr: "J'aimerais (Conditionnel) que la terre soit (Subjonctif) propre.", sentenceAr: "أودّ (شرطي) أن تكون (منصوب) الأرض نظيفة." }
    ],
    memoryTipAr: "💡 تذكر: واقع = Indicatif | واجب/غاية = Subjonctif | أمنية/شرط = Conditionnel!"
  },
  quiz: [
    {
      id: 'q-p3c1-1',
      question: "Quel mode emploie-t-on pour exprimer un fait REEL et CERTAIN ?",
      questionAr: "أي صيغة نستخدمها للتعبير عن حدث حقيقي وأكيد؟",
      options: ["L'indicatif", "Le subjonctif", "Le conditionnel", "L'impératif"],
      answerIndex: 0,
      explanation: "L'indicatif est le mode du réel et de la certitude."
    },
    {
      id: 'q-p3c1-2',
      question: "Dans la phrase : « J'aimerais visiter le Tassili », à quel mode est le verbe « aimerais » ?",
      questionAr: "في الجملة أعلاه، في أي صيغة يوجد الفعل « aimerais »؟",
      options: ["Au conditionnel présent", "À l'indicatif présent", "Au subjonctif", "À l'imparfait"],
      answerIndex: 0,
      explanation: "« J'aimerais » est au conditionnel présent (souhait exprimé avec politesse)."
    },
    {
      id: 'q-p3c1-3',
      question: "Complete : « Il faut absolument que nous ...... la nature. » (protéger)",
      questionAr: "أكمل الجملة بالتصريف المناسب للـ subjonctif d'obligation:",
      options: ["protégions", "protégerons", "protégions (imparfait)", "protégé"],
      answerIndex: 0,
      explanation: "Après « il faut que », on emploie le subjonctif présent (protégions)."
    },
    {
      id: 'q-p3c1-4',
      question: "Quel mode exprime une hypothèse ou un souhait ?",
      questionAr: "أي صيغة تعبر عن فرضية أو أمنية مستقبلية؟",
      options: ["Le conditionnel", "L'indicatif", "L'infinitif", "Le participe"],
      answerIndex: 0,
      explanation: "Le conditionnel exprime le souhait ou le résultat d'une hypothèse."
    }
  ],
  vraiFaux: [
    { id: 'vf-p3c1-1', statement: "L'indicatif s'emploie pour exprimer un doute incertain.", isTrue: false, explanation: "Faux ! L'indicatif exprime la certitude et le réel." },
    { id: 'vf-p3c1-2', statement: "« Il faut que nous soyons éco-citoyens » utilise le subjonctif.", isTrue: true, explanation: "Vrai ! L'obligation réclame le subjonctif." },
    { id: 'vf-p3c1-3', statement: "« Je voudrais » est au conditionnel de politesse.", isTrue: true, explanation: "Vrai ! C'est la forme polie de demande." },
    { id: 'vf-p3c1-4', statement: "Les trois modes verbaux s'utilisent indifféremment sans changer le sens.", isTrue: false, explanation: "Faux ! Chaque mode apporte une nuance de sens précise." }
  ],
  texteATrous: [
    { id: 'f-p3c1-1', before: "Je sais que la forêt ", after: " indispensable. (indicatif)", correct: "est", options: ["est", "soit", "serait", "été"], translationAr: "أعلم أن الغابة ضرورية." },
    { id: 'f-p3c1-2', before: "Il faut que tu ", after: " tes déchets. (subjonctif)", correct: "recycles", options: ["recycles", "recycleras", "recyclais", "recyclé"], translationAr: "يجب أن تعيد تدوير نفاياتك." },
    { id: 'f-p3c1-3', before: "Nous ", after: " habiter dans une ville verte. (conditionnel)", correct: "aimerions", options: ["aimerions", "aimons", "aimions", "aimer"], translationAr: "نودّ العيش في مدينة خضراء." },
    { id: 'f-p3c1-4', before: "Si la terre était propre, tout le monde ", after: " heureux.", correct: "serait", options: ["serait", "est", "soit", "été"], translationAr: "لو كانت الأرض نظيفة، لكان الجميع سعيداً." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'INDICATIF', clueAr: 'إخبار / واقع' },
      { id: 'w2', word: 'SUBJONCTIF', clueAr: 'شك / وجوب' },
      { id: 'w3', word: 'CONDITIONNEL', clueAr: 'شرط / تمنٍّ' },
      { id: 'w4', word: 'SOUHAIT', clueAr: 'أمنية' }
    ],
    grid: [
      ['I', 'N', 'D', 'I', 'C', 'A', 'T', 'I', 'F', 'A'],
      ['S', 'U', 'B', 'J', 'O', 'N', 'C', 'T', 'I', 'F'],
      ['C', 'O', 'N', 'D', 'I', 'T', 'I', 'O', 'N', 'N', 'E', 'L'],
      ['S', 'O', 'U', 'H', 'A', 'I', 'T', 'X', 'Y', 'Z'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Mode de la certitude et du réel.", clueAr: "صيغة الواقع والإخبار", answer: "INDICATIF" },
    { number: 2, direction: 'down', clueFr: "Mode de l'obligation et du doute.", clueAr: "صيغة الوجوب والشك", answer: "SUBJONCTIF" },
    { number: 3, direction: 'across', clueFr: "Mode du souhait et de l'hypothèse.", clueAr: "صيغة التمني والشرط", answer: "CONDITIONNEL" },
    { number: 4, direction: 'down', clueFr: "Désir ou aspiration d'une personne.", clueAr: "أمنية", answer: "SOUHAIT" }
  ],
  bingo: [
    { id: 'b1', termFr: "Indicatif", clueAr: "صيغة الواقع واليقين", options: ["Mode du réel", "Doute", "Rêve", "Faute"], correctOption: "Mode du réel" },
    { id: 'b2', termFr: "Subjonctif", clueAr: "صيغة الوجوب والتمني بـ que", options: ["Mode de l'obligation", "Vérité", "Passé", "Nom"], correctOption: "Mode de l'obligation" },
    { id: 'b3', termFr: "Conditionnel", clueAr: "صيغة التأدب والشرط والأمنية", options: ["Mode du souhait", "Chiffre", "Date", "Titre"], correctOption: "Mode du souhait" },
    { id: 'b4', termFr: "Politesse", clueAr: "استعمال Conditionnel للطلب الأدبي", options: ["Nuance du conditionnel", "Erreur", "Oubli", "Peur"], correctOption: "Nuance du conditionnel" },
    { id: 'b5', termFr: "Certitude", clueAr: "معنى Indicatif الرئيسي", options: ["Valeur de l'indicatif", "Doute", "Rien", "Calcul"], correctOption: "Valeur de l'indicatif" },
    { id: 'b6', termFr: "Concordance des modes", clueAr: "توافق الصيغ الفعلية في الجملة", options: ["Règle de conjugaison", "Sport", "Météo", "Dessin"], correctOption: "Règle de conjugaison" }
  ]
};

export const EXERCISES_PROJET_3: Record<string, LessonExercisesSuiteData> = {
  'p3-oral-1': EXERCISE_P3_ORAL_1,
  'p3-oral-2': EXERCISE_P3_ORAL_2,
  'p3-ecrit-1': EXERCISE_P3_ECRIT_1,
  'p3-voc-1': EXERCISE_P3_VOC_1,
  'p3-voc-2': EXERCISE_P3_VOC_2,
  'p3-gram-1': EXERCISE_P3_GRAM_1,
  'p3-gram-2': EXERCISE_P3_GRAM_2,
  'p3-conj-1': EXERCISE_P3_CONJ_1,
};
