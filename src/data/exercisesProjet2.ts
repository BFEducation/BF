import { LessonExercisesSuiteData } from './lessonExercisesGenerator';

// 1. Oral 1: Échanges d’arguments sous forme dialoguée
const EXERCISE_P2_ORAL_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Échanges d'arguments sous forme dialoguée à l'oral",
    titleAr: "قاعدة الدرس: تبادل الحجج في شكل حوار شفهي",
    icon: "record_voice_over",
    ruleExplanation: "Dans un débat oral sur le vivre-ensemble, on exprime son opinion de manière courtoise et on l'appuie avec des arguments solides précédés de formules de politesse et d'opinion.",
    ruleExplanationAr: "في نقاش شفهي حول العيش معاً بسلام، نعبر عن رأينا بأدب ونعززه بحجج قوية مسبوقة بعبارات اللباقة وأفعال الرأي.",
    examples: [
      { fr: "— Selon moi, la politesse est indispensable en classe.", ar: "— في رأيي، اللباقة ضرورية في الصف." },
      { fr: "— Je suis d'accord avec toi, car elle favorise le respect.", ar: "— أوافقك الرأي، لأنها تعزز الاحترام." }
    ],
    importantNote: {
      title: "Écoute active et courtoisie",
      titleAr: "الاستماع النشط واللباقة",
      contentFr: "Il faut toujours écouter son interlocuteur sans l'interrompre et employer des mots comme : « Je comprends ton point de vue, mais... ».",
      contentAr: "يجب دائماً الاستماع للمتحدث دون مقاطعته واستعمال عبارات مثل: «أفهم وجهة نظرك ولكن...».",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: تبادل الحجج في شكل حوار شفهي",
    simplifiedSummaryAr: "يتعلم التلميذ كيف يناقش زملائه شفهياً حول قيم التسامح والاحترام باستخدام عبارات التأدب والمحاججة.",
    keyVocabularyAr: [
      { wordFr: "Selon moi / À mon avis", wordAr: "في رأيي / حسب اعتقادي" },
      { wordFr: "Je suis d'accord", wordAr: "أنا موافق" },
      { wordFr: "La politesse", wordAr: "اللباقة والاحترام" },
      { wordFr: "Le respect mutuel", wordAr: "الاحترام المتبادل" }
    ],
    examplesAr: [
      { sentenceFr: "À mon avis, le dialogue évite les conflits.", sentenceAr: "حسب رأيي، الحوار يجنبنا النزاعات." }
    ],
    memoryTipAr: "💡 تذكر: الحوار الناجح يعتمد على الاحترام، الاستماع، والحجة الهادئة!"
  },
  quiz: [
    {
      id: 'q-p2o1-1',
      question: "Quelle expression permet de donner son avis avec politesse ?",
      questionAr: "أي عبارت تسمح بتقديم الرأي بلباقة؟",
      options: ["Selon moi...", "Taisez-vous !", "Tu as tort !", "C'est nul."],
      answerIndex: 0,
      explanation: "« Selon moi » (في رأيي) est une formule courtoise pour introduire son opinion."
    },
    {
      id: 'q-p2o1-2',
      question: "Que favorise la politesse entre les élèves ?",
      questionAr: "ماذا تعزز اللباقة بين التلاميذ؟",
      options: ["Le respect mutuel", "La bagarre", "Le bruit", "L'ignorance"],
      answerIndex: 0,
      explanation: "La politesse permet d'instaurer le respect et un bon climat de classe."
    },
    {
      id: 'q-p2o1-3',
      question: "Dans un échange oral, que doit-on faire quand un camarade parle ?",
      questionAr: "في تبادل شفهي، ماذا يجب أن نفعل عندما يتحدث زميل؟",
      options: ["L'écouter sans l'interrompre", "Crier plus fort", "Tourner le dos", "Sortir de la classe"],
      answerIndex: 0,
      explanation: "L'écoute active sans interruption est la base du dialogue courtois."
    },
    {
      id: 'q-p2o1-4',
      question: "Quel mot exprime l'accord avec l'interlocuteur ?",
      questionAr: "أي كلمة تعبر عن الموافقة مع المتحدث؟",
      options: ["Absolument", "Jamais", "Impossible", "Non"],
      answerIndex: 0,
      explanation: "« Absolument » marque une adhésion totale à ce qui vient d'être dit."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2o1-1', statement: "Un débat oral consiste à crier pour imposer son idée.", isTrue: false, explanation: "Faux ! Il faut discuter calmement avec des arguments." },
    { id: 'vf-p2o1-2', statement: "« Je partage ton avis » signifie qu'on est d'accord.", isTrue: true, explanation: "Vrai ! C'est une formule d'accord courtoise." },
    { id: 'vf-p2o1-3', statement: "La politesse est inutile pour bien vivre ensemble.", isTrue: false, explanation: "Faux ! Elle constitue le socle du vivre-ensemble." },
    { id: 'vf-p2o1-4', statement: "Dire « bonjour » et « merci » montre du respect envers autrui.", isTrue: true, explanation: "Vrai ! Ce sont des gestes quotidiens de civilité." }
  ],
  texteATrous: [
    { id: 'f-p2o1-1', before: "À mon ", after: ", la solidarité rend notre école meilleure.", correct: "avis", options: ["avis", "sac", "ciel", "nom"], translationAr: "في رأيي، التضامن يجعل مدرستنا أفضل." },
    { id: 'f-p2o1-2', before: "Je suis d'", after: " avec toi sur l'importance du respect.", correct: "accord", options: ["accord", "effort", "argent", "arbre"], translationAr: "أنا موافق معك حول أهمية الاحترام." },
    { id: 'f-p2o1-3', before: "Pour éviter la violence, il faut privilégier le ", after: " entre amis.", correct: "dialogue", options: ["dialogue", "bruit", "froid", "retard"], translationAr: "لتجنب العنف، يجب تفضيل الحوار بين الأصدقاء." },
    { id: 'f-p2o1-4', before: "Dire merci aux autres est une marque de ", after: " élémentaire.", correct: "politesse", options: ["politesse", "colère", "vitesse", "gourmandise"], translationAr: "قول شكراً للآخرين علامة لباقة أساسية." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'RESPECT', clueAr: 'احترام' },
      { id: 'w2', word: 'DIALOGUE', clueAr: 'حوار' },
      { id: 'w3', word: 'PAIX', clueAr: 'سلام' },
      { id: 'w4', word: 'POLITESSE', clueAr: 'لباقة' }
    ],
    grid: [
      ['R', 'E', 'S', 'P', 'E', 'C', 'T', 'A'],
      ['D', 'I', 'A', 'L', 'O', 'G', 'U', 'E'],
      ['P', 'O', 'L', 'I', 'T', 'E', 'S', 'S'],
      ['P', 'A', 'I', 'X', 'Y', 'Z', 'A', 'E'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'],
      ['U', 'V', 'W', 'X', 'Y', 'Z', 'A', 'B']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Échange de paroles entre deux personnes.", clueAr: "حوار", answer: "DIALOGUE" },
    { number: 2, direction: 'down', clueFr: "Attitude de considération envers autrui.", clueAr: "احترام", answer: "RESPECT" },
    { number: 3, direction: 'across', clueFr: "Absence de guerre et de conflit.", clueAr: "سلام", answer: "PAIX" },
    { number: 4, direction: 'down', clueFr: "Ensemble des règles de bonne conduite.", clueAr: "لباقة", answer: "POLITESSE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Selon moi", clueAr: "عبارة لإبداء الرأي", options: ["Expression d'opinion", "Temps", "Lieu", "Cause"], correctOption: "Expression d'opinion" },
    { id: 'b2', termFr: "Politesse", clueAr: "حسن السلوك والأدب", options: ["Valeur morale", "Sport", "Chiffre", "Couleur"], correctOption: "Valeur morale" },
    { id: 'b3', termFr: "Dialogue", clueAr: "محادثة بين شخصين أو أكثر", options: ["Échange verbal", "Silence", "Dessin", "Calcul"], correctOption: "Échange verbal" },
    { id: 'b4', termFr: "Respect", clueAr: "تقدير الآخرين ورعايتهم", options: ["Attitude positive", "Faute", "Objet", "Verbe"], correctOption: "Attitude positive" },
    { id: 'b5', termFr: "Je partage ton avis", clueAr: "عبارة للموافقة التامة", options: ["Formule d'accord", "Désaccord", "Question", "Refus"], correctOption: "Formule d'accord" },
    { id: 'b6', termFr: "Vivre ensemble", clueAr: "العيش المشترك بسلام", options: ["Principe de vie", "Jeu", "Météo", "Voyage"], correctOption: "Principe de vie" }
  ]
};

// 2. Oral 2: Comprendre et produire un argumentaire structuré à l'oral
const EXERCISE_P2_ORAL_2: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Argumentaire structuré à l'oral",
    titleAr: "قاعدة الدرس: تقديم حجج منظمة ومقنعة شفهياً",
    icon: "record_voice_over",
    ruleExplanation: "Pour structurer un discours oral, on enchaîne les arguments à l'aide de connecteurs d'énumération (Premièrement, Deuxièmement, Enfin) afin de convaincre clairement son auditoire.",
    ruleExplanationAr: "لتنظيم كلمة أو عرض شفهي، نربط بين الحجج باستخدام روابط الترتيب والتعداد (أولاً، ثانياً، أخيراً) لإقناع المستمعين.",
    examples: [
      { fr: "Premièrement, le respect évite les disputes.", ar: "أولاً، الاحترام يمنع الشجارات." },
      { fr: "Enfin, la solidarité renforce l'amitié.", ar: "أخيراً، التضامن يقوي الصداقة." }
    ],
    importantNote: {
      title: "Clarté de la voix",
      titleAr: "وضوح الصوت والنبرة",
      contentFr: "À l'oral, il faut parler distinctement avec un ton posé et regarder ses interlocuteurs.",
      contentAr: "شفهياً، يجب التحدث بوضوح ونبرة هادئة والنظر إلى المستمعين.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: تقديم حجج منظمة ومقنعة شفهياً",
    simplifiedSummaryAr: "كيف تقدم عرضاً شفهياً منظماً أمام زملائك مستعملاً أدوات الربط لترتيب أفكارك وحججك.",
    keyVocabularyAr: [
      { wordFr: "Premièrement / D'abord", wordAr: "أولاً / بدايةً" },
      { wordFr: "Deuxièmement / Ensuite", wordAr: "ثانياً / بعد ذلك" },
      { wordFr: "Enfin / En conclusion", wordAr: "أخيراً / في ختام القول" }
    ],
    examplesAr: [
      { sentenceFr: "Premièrement, nous devons nous respecter.", sentenceAr: "أولاً، يجب أن نحترم بعضنا البعض." }
    ],
    memoryTipAr: "💡 تذكر: الترتيب المنطقي للروابط جعل حججك أكثر إقناعاً للجمهور!"
  },
  quiz: [
    {
      id: 'q-p2o2-1',
      question: "Quel connecteur utilise-t-on pour annoncer le tout premier argument à l'oral ?",
      questionAr: "أي رابط نستخدمه للإعلان عن الحجة الأولى شفهياً؟",
      options: ["Premièrement", "Enfin", "C'est pourquoi", "Pourtant"],
      answerIndex: 0,
      explanation: "« Premièrement » sert à introduire la première idée de la liste."
    },
    {
      id: 'q-p2o2-2',
      question: "Que permet l'utilisation des connecteurs dans un exposé oral ?",
      questionAr: "ماذا يتيح استعمال روابط الترتيب في العرض الشفهي؟",
      options: ["D'organiser les idées clairement", "De chanter", "De parler sans arrêt", "D'oublier le sujet"],
      answerIndex: 0,
      explanation: "Les connecteurs guident l'auditeur et rendent le discours structuré."
    },
    {
      id: 'q-p2o2-3',
      question: "Quel connecteur annonce la fin de l'argumentation ?",
      questionAr: "أي رابط يعلن عن نهاية تقديم الحجج؟",
      options: ["Enfin", "D'abord", "Car", "Puisque"],
      answerIndex: 0,
      explanation: "« Enfin » introduit le dernier argument ou la conclusion."
    },
    {
      id: 'q-p2o2-4',
      question: "Combien d'arguments sont présentés avec : « D'abord..., De plus..., Enfin... » ?",
      questionAr: "كم عدد الحجج المعروضة بهذه الروابط الثلاثة؟",
      options: ["Trois arguments", "Un seul", "Dix arguments", "Aucun"],
      answerIndex: 0,
      explanation: "Chaque connecteur correspond à un argument (soit 3 arguments)."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2o2-1', statement: "Il est conseillé de mélanger les arguments sans ordre précis.", isTrue: false, explanation: "Faux ! Un discours ordonné est beaucoup plus convaincant." },
    { id: 'vf-p2o2-2', statement: "« Deuxièmement » vient après « Premièrement ».", isTrue: true, explanation: "Vrai ! C'est la suite logique du classement des arguments." },
    { id: 'vf-p2o2-3', statement: "Un argumentaire oral sert à convaincre ceux qui nous écoutent.", isTrue: true, explanation: "Vrai ! C'est le but principal de l'argumentation." },
    { id: 'vf-p2o2-4', statement: "« Enfin » s'emploie au tout début d'une présentation.", isTrue: false, explanation: "Faux ! « Enfin » s'emploie à la fin." }
  ],
  texteATrous: [
    { id: 'f-p2o2-1', before: "", after: ", nous devons préserver la paix dans la cour.", correct: "Premièrement", options: ["Premièrement", "Demain", "Hier", "Jamais"], translationAr: "أولاً، يجب أن نحافظ على السلام في الفناء." },
    { id: 'f-p2o2-2', before: "", after: ", la solidarité aide les camarades faibles.", correct: "Deuxièmement", options: ["Deuxièmement", "Jamais", "Pourtant", "Où"], translationAr: "ثانياً، التضامن يساعد الزملاء ضعاف الحال." },
    { id: 'f-p2o2-3', before: "", after: ", le dialogue est la seule solution.", correct: "Enfin", options: ["Enfin", "Aussi", "Car", "Mais"], translationAr: "أخيراً، الحوار هو الحل الوحيد." },
    { id: 'f-p2o2-4', before: "Pour convaincre, l'orateur doit ", after: " ses arguments.", correct: "structurer", options: ["structurer", "casser", "cacher", "oublier"], translationAr: "لإقناع الجمهور، يجب على المتحدث هيكلة حججه." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'PREMIEREMENT', clueAr: 'أولاً' },
      { id: 'w2', word: 'DEUXIEMEMENT', clueAr: 'ثانياً' },
      { id: 'w3', word: 'ENFIN', clueAr: 'أخيراً' },
      { id: 'w4', word: 'ARGUMENT', clueAr: 'حجة' }
    ],
    grid: [
      ['P', 'R', 'E', 'M', 'I', 'E', 'R', 'E', 'M', 'E', 'N', 'T'],
      ['D', 'E', 'U', 'X', 'I', 'E', 'M', 'E', 'M', 'E', 'N', 'T'],
      ['E', 'N', 'F', 'I', 'N', 'X', 'Y', 'Z', 'A', 'B', 'C', 'D'],
      ['A', 'R', 'G', 'U', 'M', 'E', 'N', 'T', 'E', 'F', 'G', 'H'],
      ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Premier connecteur d'énumération.", clueAr: "أولاً", answer: "PREMIEREMENT" },
    { number: 2, direction: 'down', clueFr: "Deuxième connecteur d'énumération.", clueAr: "ثانياً", answer: "DEUXIEMEMENT" },
    { number: 3, direction: 'across', clueFr: "Connecteur de conclusion.", clueAr: "أخيراً", answer: "ENFIN" },
    { number: 4, direction: 'down', clueFr: "Preuve ou raison donnée pour convaincre.", clueAr: "حجة", answer: "ARGUMENT" }
  ],
  bingo: [
    { id: 'b1', termFr: "Premièrement", clueAr: "رابط الحجة الأولى", options: ["Connecteur 1", "Fin", "Verbe", "Lieu"], correctOption: "Connecteur 1" },
    { id: 'b2', termFr: "Deuxièmement", clueAr: "رابط الحجة الثانية", options: ["Connecteur 2", "Debut", "Titre", "Nom"], correctOption: "Connecteur 2" },
    { id: 'b3', termFr: "Enfin", clueAr: "رابط الحجة الأخيرة والختام", options: ["Connecteur final", "Milieu", "Erreur", "Sujet"], correctOption: "Connecteur final" },
    { id: 'b4', termFr: "Argumentaire", clueAr: "مجموعة حجج مرتبة", options: ["Ensemble d'arguments", "Roman", "Poème", "Musique"], correctOption: "Ensemble d'arguments" },
    { id: 'b5', termFr: "Convaincre", clueAr: "إقناع المستمع بالرأي", options: ["Objectif de l'oral", "Dormir", "Partir", "Dessiner"], correctOption: "Objectif de l'oral" },
    { id: 'b6', termFr: "Auditoire", clueAr: "الجمهور أو الحاضرون المستمعون", options: ["Les écoutants", "Les acteurs", "Les livres", "Les murs"], correctOption: "Les écoutants" }
  ]
};

// 3. Écrit 1: Comprendre et produire des arguments dans un échange
const EXERCISE_P2_ECRIT_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : arguments dans un dialogue écrit",
    titleAr: "قاعدة الدرس: فهم وصياغة الحجج في الحوار المكتوب",
    icon: "edit_document",
    ruleExplanation: "Dans un texte argumentatif sous forme de dialogue, chaque personnage défend une position à l'aide d'arguments précis introduits par des connecteurs logiques.",
    ruleExplanationAr: "في النص الحجاجي ذي طابع الحوار المكتوب، كل شخصية تدافع عن رأيها بحجج دقيقة مسبوقة بروابط منطقية.",
    examples: [
      { fr: "— Amel : La diversité est une richesse car elle élargit notre esprit.", ar: "— أمل: التنوع ثروة لأنه يوسع آفاقنا." }
    ],
    importantNote: {
      title: "Structure du dialogue argumentatif",
      titleAr: "هيكلة الحوار الحجاجي",
      contentFr: "Le dialogue comprend une thèse initiale, des répliques argumentatives et une conclusion commune.",
      contentAr: "يتضمن الحوار أطروحة أولية، ردوداً حجاجية، وخاتمة مشتركة بين المتحدثين.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: فهم وصياغة الحجج في الحوار المكتوب",
    simplifiedSummaryAr: "كيف تقرأ وتكتب حواراً حجاجياً بين شخصيتين يتناول موضوع التسامح والقبول بالآخر.",
    keyVocabularyAr: [
      { wordFr: "La diversité", wordAr: "التنوع والتعددية" },
      { wordFr: "La tolérance", wordAr: "التسامح" },
      { wordFr: "La discrimination", wordAr: "التمييز والتفرقة" },
      { wordFr: "La réplique", wordAr: "الرد / كلام الشخصية" }
    ],
    examplesAr: [
      { sentenceFr: "Chaque homme a droit au respect.", sentenceAr: "لكل إنسان الحق في الاحترام." }
    ],
    memoryTipAr: "💡 تذكر: الحوار الناجح يقدم حججاً واضحة ويرد بأدب واحترام!"
  },
  quiz: [
    {
      id: 'q-p2e1-1',
      question: "Comment appelle-t-on la parole prononcée par un personnage dans un dialogue ?",
      questionAr: "ماذا نسمي الكلام الذي تقوله شخصية في الحوار؟",
      options: ["Une réplique", "Un poème", "Un titre", "Un paragraphe"],
      answerIndex: 0,
      explanation: "Chaque intervention d'un personnage s'appelle une réplique."
    },
    {
      id: 'q-p2e1-2',
      question: "Pourquoi Amel affirme-t-elle que la diversité est importante ?",
      questionAr: "لماذا تؤكد أمل أن التنوع مهم؟",
      options: ["Parce qu'elle enrichit notre culture", "Parce qu'elle est ennuyeuse", "Parce qu'elle est inutile", "Parce qu'elle coûte cher"],
      answerIndex: 0,
      explanation: "Selon le texte, la diversité culturellement enrichit notre esprit."
    },
    {
      id: 'q-p2e1-3',
      question: "Quel est le contraire de la tolérance ?",
      questionAr: "ما هو ضديد/عكس التسامح؟",
      options: ["L'intolérance / Le racisme", "L'amitié", "La paix", "La solidarité"],
      answerIndex: 0,
      explanation: "L'intolérance et le racisme sont l'opposé direct de la tolérance."
    },
    {
      id: 'q-p2e1-4',
      question: "Quel mot introduit la cause dans une réplique argumentative ?",
      questionAr: "أي كلمة تقدم السبب في الرد الحجاجي؟",
      options: ["Car / Parce que", "Donc", "Enfin", "Mais"],
      answerIndex: 0,
      explanation: "« Car » et « parce que » introduisent la justification d'un argument."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2e1-1', statement: "Un dialogue argumentatif oppose uniquement des insultes.", isTrue: false, explanation: "Faux ! Il oppose des idées et des arguments constructifs." },
    { id: 'vf-p2e1-2', statement: "Chaque être humain a droit à la dignité.", isTrue: true, explanation: "Vrai ! C'est le principe fondamental des droits de l'homme." },
    { id: 'vf-p2e1-3', statement: "La discrimination favorise la paix dans la société.", isTrue: false, explanation: "Faux ! La discrimination détruit le vivre-ensemble." },
    { id: 'vf-p2e1-4', statement: "Les connecteurs d'argumentation rendent le texte plus clair.", isTrue: true, explanation: "Vrai ! Ils lient les idées de façon explicite." }
  ],
  texteATrous: [
    { id: 'f-p2e1-1', before: "Le racisme et la discrimination n'ont pas de ", after: " à l'école.", correct: "place", options: ["place", "livre", "temps", "stylo"], translationAr: "العنصرية والتمييز لا مكان لهما في المدرسة." },
    { id: 'f-p2e1-2', before: "La diversité des cultures est une vraie ", after: " pour le pays.", correct: "richesse", options: ["richesse", "peur", "faute", "chute"], translationAr: "تنوع الثقافات هو ثروة حقيقية للبلاد." },
    { id: 'f-p2e1-3', before: "Pour convaincre son ami, Yacine utilise des ", after: " solides.", correct: "arguments", options: ["arguments", "mots-clés", "dessins", "bruits"], translationAr: "لإقناع صديقه، يستخدم ياسين حججاً قوية." },
    { id: 'f-p2e1-4', before: "Dans le dialogue, Amel répond avec ", after: " et clarté.", correct: "respect", options: ["respect", "colère", "honte", "douceur"], translationAr: "في الحوار، تجيب أمل باحترام ووضوح." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'TOLERANCE', clueAr: 'تسامح' },
      { id: 'w2', word: 'DIVERSITE', clueAr: 'تنوع' },
      { id: 'w3', word: 'REPLIQUE', clueAr: 'رد حواري' },
      { id: 'w4', word: 'DIGNITE', clueAr: 'كرامة' }
    ],
    grid: [
      ['T', 'O', 'L', 'E', 'R', 'A', 'N', 'C', 'E'],
      ['D', 'I', 'V', 'E', 'R', 'S', 'I', 'T', 'E'],
      ['R', 'E', 'P', 'L', 'I', 'Q', 'U', 'E', 'A'],
      ['D', 'I', 'G', 'N', 'I', 'T', 'E', 'X', 'B'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'C']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Acceptation du respect des opinions d'autrui.", clueAr: "تسامح", answer: "TOLERANCE" },
    { number: 2, direction: 'down', clueFr: "Caractère de ce qui est varié et différent.", clueAr: "تنوع", answer: "DIVERSITE" },
    { number: 3, direction: 'across', clueFr: "Chaque prise de parole dans un dialogue.", clueAr: "رد حواري", answer: "REPLIQUE" },
    { number: 4, direction: 'down', clueFr: "Respect que mérite chaque personne humaine.", clueAr: "كرامة", answer: "DIGNITE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Tolérance", clueAr: "قيمة قبول الآخر والتسامح مع الاختلاف", options: ["Valeur fondamentale", "Erreur", "Règle de calcul", "Animal"], correctOption: "Valeur fondamentale" },
    { id: 'b2', termFr: "Diversité", clueAr: "التنوع الثقافي والإنساني", options: ["Richesse sociale", "Inconvénient", "Défaut", "Verbe"], correctOption: "Richesse sociale" },
    { id: 'b3', termFr: "Réplique", clueAr: "عبارة تقال أثناء الحوار", options: ["Parole de personnage", "Livre", "Titre", "Image"], correctOption: "Parole de personnage" },
    { id: 'b4', termFr: "Discrimination", clueAr: "التفرقة العنصرية المرفوضة", options: ["Injustice à bannir", "Bonne action", "Jeu", "Chanson"], correctOption: "Injustice à bannir" },
    { id: 'b5', termFr: "Entraide", clueAr: "التعاون بين الأشخاص", options: ["Solidarité", "Solitude", "Tristesse", "Guerre"], correctOption: "Solidarité" },
    { id: 'b6', termFr: "Vivre en paix", clueAr: "العيش بسلام وانسجام", options: ["Objectif citoyen", "Voyage", "Exercice", "Météo"], correctOption: "Objectif citoyen" }
  ]
};

// 4. Vocabulaire 1: Champ lexical et mots de la même famille
const EXERCISE_P2_VOC_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Mots de la même famille et champ lexical",
    titleAr: "قاعدة الدرس: الكلمات من نفس العائلة والحقل الدلالي",
    icon: "translate",
    ruleExplanation: "• Mots de la même famille : mots formés à partir du même radical (ex: Paix -> Paisible -> Paisiblement).\n• Champ lexical : ensemble de mots se rapportant à une même idée (ex: La Paix : tolérance, fraternité, amitié, respect).",
    ruleExplanationAr: "• كلمات من نفس العائلة: كلمات تشترك في نفس الجذر (مثل: Paix -> Paisible).\n• الحقل الدلالي: مجموعة كلمات ترتبط بنفس المفهوم (مثل السلام: التسامح، الأخوة، الصداقة).",
    examples: [
      { fr: "Tolérer (verbe) -> Tolérance (nom) -> Tolérant (adjectif)", ar: "تسامح (فعل) -> تسامح (اسم) -> متسامح (صفة)" },
      { fr: "Mots de la même famille de Solidaire : Solidarité, Solidairement.", ar: "عائلة كلمة Solidaire: Solidarité, Solidairement." }
    ],
    importantNote: {
      title: "Radical commun",
      titleAr: "الجذر المشترك",
      contentFr: "Les mots d'une même famille ont un sens voisin et partagent le même radical.",
      contentAr: "تتشابه كلمات العائلة الواحدة في المعنى وتشترك في الجذر الأساسي.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: الكلمات من نفس العائلة والحقل الدلالي",
    simplifiedSummaryAr: "كيف تفرّق بين الكلمات التي لها نفس الجذر اللغوي والكلمات التي تنتمي لنفس المجال المفاهيمي (كالسلام والتضامن).",
    keyVocabularyAr: [
      { wordFr: "Radical", wordAr: "جذر الكلمة" },
      { wordFr: "Famille de mots", wordAr: "عائلة الكلمات" },
      { wordFr: "Champ lexical", wordAr: "الحقل الدلالي / المعجمي" }
    ],
    examplesAr: [
      { sentenceFr: "Égal -> Égalité -> Également.", sentenceAr: "مساوٍ -> مساواة -> بالتساوي." }
    ],
    memoryTipAr: "💡 احفظ المبدأ: نفس الجذر = نفس العائلة. نفس الموضوع = نفس الحقل الدلالي!"
  },
  quiz: [
    {
      id: 'q-p2v1-1',
      question: "Quel nom appartient à la même famille que le verbe « Tolérer » ?",
      questionAr: "أي اسم ينتمي إلى نفس عائلة الفعل « Tolérer »؟",
      options: ["Tolérance", "Table", "Téléphone", "Travail"],
      answerIndex: 0,
      explanation: "« Tolérance » partage le même radical (Tolér-) que « Tolérer »."
    },
    {
      id: 'q-p2v1-2',
      question: "Lequel de ces mots fait partie du champ lexical de la PAIX ?",
      questionAr: "أي من هذه الكلمات ينتمي إلى الحقل الدلالي لـ «السلام»؟",
      options: ["Fraternité", "Guerre", "Bagarre", "Arme"],
      answerIndex: 0,
      explanation: "« Fraternité » (الأخوة) est au cœur du thème de la paix."
    },
    {
      id: 'q-p2v1-3',
      question: "Trouve l'intrus parmi ces mots de la famille de « Solidaire » :",
      questionAr: "استخرج الكلمة الدخيلة من بين كلمات عائلة « Solidaire » :",
      options: ["Soleil", "Solidarité", "Solidairement", "Solidariser"],
      answerIndex: 0,
      explanation: "« Soleil » (الشمس) n'a aucun rapport avec la solidarité malgré la ressemblance."
    },
    {
      id: 'q-p2v1-4',
      question: "Quel adjectif dérive du nom « Paix » ?",
      questionAr: "أي صفة تشتق من اسم « Paix »؟",
      options: ["Paisible", "Pesant", "Pauvre", "Parent"],
      answerIndex: 0,
      explanation: "« Paisible » (هادئ/سالم) dérive directement de « Paix »."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2v1-1', statement: "Des mots de la même famille partagent obligatoirement un radical commun.", isTrue: true, explanation: "Vrai ! Le radical est la base commune de la famille." },
    { id: 'vf-p2v1-2', statement: "« Guerre » et « Paix » sont des mots de la même famille.", isTrue: false, explanation: "Faux ! Ce sont des antonymes, pas des mots de la même famille." },
    { id: 'vf-p2v1-3', statement: "« Égalité » et « Également » ont pour radical « Égal ».", isTrue: true, explanation: "Vrai ! Ils dérivent de l'adjectif « égal »." },
    { id: 'vf-p2v1-4', statement: "Le champ lexical regroupe des mots se rapportant à un même thème.", isTrue: true, explanation: "Vrai ! C'est la définition même du champ lexical." }
  ],
  texteATrous: [
    { id: 'f-p2v1-1', before: "Les citoyens agissent avec ", after: " pour s'entraider.", correct: "solidarité", options: ["solidarité", "colère", "soupe", "vent"], translationAr: "يتصرف المواطنون بتضامن لمساعدة بعضهم." },
    { id: 'f-p2v1-2', before: "Un village sans conflit est un endroit très ", after: ".", correct: "paisible", options: ["paisible", "brûlant", "triste", "mouillé"], translationAr: "القرية الخالية من النزاعات مكان هادئ جداً." },
    { id: 'f-p2v1-3', before: "L' ", after: " entre hommes et femmes est garantie par la loi.", correct: "égalité", options: ["égalité", "erreur", "école", "été"], translationAr: "المساواة بين الرجال والنساء مكفولة بالقانون." },
    { id: 'f-p2v1-4', before: "Il faut faire preuve de ", after: " envers les opinions différentes.", correct: "tolérance", options: ["tolérance", "violence", "peur", "fatigue"], translationAr: "يجب إظهار التسامح تجاه الآراء المختلفة." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'SOLIDARITE', clueAr: 'تضامن' },
      { id: 'w2', word: 'PAISIBLE', clueAr: 'هادئ / سالم' },
      { id: 'w3', word: 'EGALITE', clueAr: 'مساواة' },
      { id: 'w4', word: 'FRATERNITE', clueAr: 'أخوة' }
    ],
    grid: [
      ['S', 'O', 'L', 'I', 'D', 'A', 'R', 'I', 'T', 'E'],
      ['P', 'A', 'I', 'S', 'I', 'B', 'L', 'E', 'X', 'A'],
      ['E', 'G', 'A', 'L', 'I', 'T', 'E', 'Y', 'Z', 'B'],
      ['F', 'R', 'A', 'T', 'E', 'R', 'N', 'I', 'T', 'E'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Entraide mutuelle entre les membres d'un groupe.", clueAr: "تضامن", answer: "SOLIDARITE" },
    { number: 2, direction: 'down', clueFr: "Qualité de ce qui est calme et en paix.", clueAr: "هادئ", answer: "PAISIBLE" },
    { number: 3, direction: 'across', clueFr: "Principe selon lequel tous ont les mêmes droits.", clueAr: "مساواة", answer: "EGALITE" },
    { number: 4, direction: 'down', clueFr: "Lien de sympathie entre frères et camarades.", clueAr: "أخوة", answer: "FRATERNITE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Tolérance", clueAr: "اسم من عائلة Tolérer", options: ["Nom de famille", "Adverbe", "Pronom", "Chiffre"], correctOption: "Nom de famille" },
    { id: 'b2', termFr: "Solidarité", clueAr: "مفهوم ينتمي لحقل العيش معاً", options: ["Champ lexical Paix", "Désert", "Froid", "Temps"], correctOption: "Champ lexical Paix" },
    { id: 'b3', termFr: "Paisible", clueAr: "صفة مشتركة الجذر مع Paix", options: ["Adjectif dérivé", "Verbe", "Nom propre", "Lettre"], correctOption: "Adjectif dérivé" },
    { id: 'b4', termFr: "Fraternité", clueAr: "شعور الأخوة والمحبة", options: ["Valeur morale", "Faute", "Objet", "Lieu"], correctOption: "Valeur morale" },
    { id: 'b5', termFr: "Égalité", clueAr: "تساوي الحقوق والواجبات", options: ["Principe républicain", "Erreur", "Nombre", "Couleur"], correctOption: "Principe républicain" },
    { id: 'b6', termFr: "Radical", clueAr: "جذر الكلمة الثابت في العائلة", options: ["Base du mot", "Fin du mot", "Point", "Sujet"], correctOption: "Base du mot" }
  ]
};

// 5. Vocabulaire 2: Les signes typographiques dans un dialogue
const EXERCISE_P2_VOC_2: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : La ponctuation du dialogue",
    titleAr: "قاعدة الدرس: علامات الترقيم في الحوار المكتوب",
    icon: "translate",
    ruleExplanation: "Pour présenter un dialogue à l'écrit, on utilise des signes typographiques spécifiques :\n• Les deux-points (:) : annoncent le début du dialogue.\n• Les guillemets (« ») : encadrent l'ensemble des paroles rapportées.\n• Le tiret (—) : indique le changement de personne qui parle.",
    ruleExplanationAr: "لتنظيم حوار مكتوب، نستخدم علامات ترقيم خاصة:\n• النقطتان (:) للتمهيد لبدء الكلام.\n• المزدوجتان (« ») لإحاطة مجموع الكلام.\n• المطة (—) للإشارة إلى تغيير المتحدث.",
    examples: [
      { fr: "Le maître dit : « Respectez-vous ! »", ar: "قال المعلم: «احترموا بعضكم البعض!»" },
      { fr: "— Comment vas-tu ? \n— Très bien, merci.", ar: "— كيف حالك؟ \n— بخير، شكراً." }
    ],
    importantNote: {
      title: "Changement d'interlocuteur",
      titleAr: "تغيير المتحدث",
      contentFr: "Chaque nouvelle réplique commence par un tiret à la ligne.",
      contentAr: "تبدأ كل كلمة شخصية جديدة بمطة في بداية السطر.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: علامات الترقيم في الحوار المكتوب",
    simplifiedSummaryAr: "كيف تتذكر وتستعمل النقطتين والمزدوجتين والمطة عند كتابة حوار بين شخصيات.",
    keyVocabularyAr: [
      { wordFr: "Les deux-points (:)", wordAr: "النقطتان" },
      { wordFr: "Les guillemets (« »)", wordAr: "المزدوجتان" },
      { wordFr: "Le tiret (—)", wordAr: "المطة" }
    ],
    examplesAr: [
      { sentenceFr: "Il répond : « D'accord. »", sentenceAr: "أجاب: «موافق.»" }
    ],
    memoryTipAr: "💡 تذكر: (:) تفتح الحوار، (« ») تحيط بالكلام، و (—) تعلن متحدثاً جديداً!"
  },
  quiz: [
    {
      id: 'q-p2v2-1',
      question: "Quel signe annonce la prise de parole après un verbe de parole ?",
      questionAr: "أي علامة تمهد لبدء الكلام بعد فعل القول؟",
      options: ["Les deux-points (:)", "La virgule (,)", "Le point d'interrogation (?)", "La parenthèse ()"],
      answerIndex: 0,
      explanation: "Les deux-points introduisent le début des paroles rapportées."
    },
    {
      id: 'q-p2v2-2',
      question: "À quoi servent les guillemets (« ») dans un récit ?",
      questionAr: "فيما تستخدم المزدوجتان في النص؟",
      options: ["À encadrer le dialogue", "À effacer un mot", "À séparer les syllabes", "À compter les phrases"],
      answerIndex: 0,
      explanation: "Les guillemets s'ouvrent au début du dialogue et se ferment à la fin."
    },
    {
      id: 'q-p2v2-3',
      question: "Que marque le tiret (—) en début de ligne ?",
      questionAr: "ماذا تبين المطة في بداية السطر؟",
      options: ["Le changement d'interlocuteur", "Une faute d'orthographe", "La fin du texte", "Une question"],
      answerIndex: 0,
      explanation: "Le tiret signale qu'un autre personnage prend la parole."
    },
    {
      id: 'q-p2v2-4',
      question: "Où se placent les deux-points par rapport au verbe de parole ?",
      questionAr: "أين توضع النقطتان بالنسبة لفعل القول؟",
      options: ["Juste après le verbe de parole", "Avant le sujet", "À la fin de la page", "Nulle part"],
      answerIndex: 0,
      explanation: "Exemple : Il déclare : « ... » (Les deux-points viennent directement après)."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2v2-1', statement: "Les guillemets sont obligatoires pour encadrer un dialogue direct.", isTrue: true, explanation: "Vrai ! Ils délimitent le passage dialogué." },
    { id: 'vf-p2v2-2', statement: "Le tiret est utilisé pour remplacer un mot difficile.", isTrue: false, explanation: "Faux ! Le tiret indique un changement d'interlocuteur." },
    { id: 'vf-p2v2-3', statement: "On met deux-points juste avant de rapporter des paroles.", isTrue: true, explanation: "Vrai ! C'est la règle typographique habituelle." },
    { id: 'vf-p2v2-4', statement: "Un dialogue s'écrit comme un paragraphe ordinaire sans ponctuation.", isTrue: false, explanation: "Faux ! La ponctuation dialoguée est indispensable." }
  ],
  texteATrous: [
    { id: 'f-p2v2-1', before: "Ali s'exclame ", after: " « La paix est magnifique ! »", correct: ":", options: [":", ",", ".", ";"], translationAr: "هتف علي: «السلام رائع!»" },
    { id: 'f-p2v2-2', before: "Le professeur dit : ", after: " Soyez solidaires ! »", correct: "«", options: ["«", "—", "?", "!"], translationAr: "قال المعلم: «كونوا متضامنين!»" },
    { id: 'f-p2v2-3', before: "— Bonjour Yacine.\n", after: " Comment vas-tu ?", correct: "—", options: ["—", ":", "«", "."], translationAr: "— أهلاً ياسين. \n— كيف حالك؟" },
    { id: 'f-p2v2-4', before: "Chaque réplique du dialogue commence par un ", after: " à la ligne.", correct: "tiret", options: ["tiret", "carré", "chiffre", "dessin"], translationAr: "تبدأ كل جولة حوار جديدة بمطة في بداية السطر." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'GUILLEMETS', clueAr: 'المزدوجتان' },
      { id: 'w2', word: 'TIRET', clueAr: 'المطة' },
      { id: 'w3', word: 'POINTS', clueAr: 'نقاط' },
      { id: 'w4', word: 'DIALOGUE', clueAr: 'حوار' }
    ],
    grid: [
      ['G', 'U', 'I', 'L', 'L', 'E', 'M', 'E', 'T', 'S'],
      ['T', 'I', 'R', 'E', 'T', 'X', 'Y', 'Z', 'A', 'B'],
      ['P', 'O', 'I', 'N', 'T', 'S', 'C', 'D', 'E', 'F'],
      ['D', 'I', 'A', 'L', 'O', 'G', 'U', 'E', 'G', 'H'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Signes encadrant les paroles rapportées (« »).", clueAr: "المزدوجتان", answer: "GUILLEMETS" },
    { number: 2, direction: 'down', clueFr: "Trait horizontal marquant le changement de personne (—).", clueAr: "المطة", answer: "TIRET" },
    { number: 3, direction: 'across', clueFr: "Signe formé de deux cercles superposés (:).", clueAr: "النقطتان", answer: "POINTS" },
    { number: 4, direction: 'down', clueFr: "Ensemble des échanges verbaux entre personnages.", clueAr: "حوار", answer: "DIALOGUE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Deux-points (:)", clueAr: "علامة التمهيد لبدء الحديث", options: ["Signe d'introduction", "Fin de texte", "Météo", "Calcul"], correctOption: "Signe d'introduction" },
    { id: 'b2', termFr: "Guillemets (« »)", clueAr: "علامتا إحاطة كلام الشخصية", options: ["Encadrement du dialogue", "Nom", "Règle", "Sport"], correctOption: "Encadrement du dialogue" },
    { id: 'b3', termFr: "Tiret (—)", clueAr: "علامة السطر لتغيير المتحدث", options: ["Changement de réplique", "Question", "Lien", "Chiffre"], correctOption: "Changement de réplique" },
    { id: 'b4', termFr: "Réplique", clueAr: "كلام مفرد لشخصية في الحوار", options: ["Parole prononcée", "Livre", "Lettre", "Fête"], correctOption: "Parole prononcée" },
    { id: 'b5', termFr: "Style direct", clueAr: "إيراد الكلام كما قيل بحرفيته", options: ["Paroles exactes", "Raconter", "Cacher", "Traduire"], correctOption: "Paroles exactes" },
    { id: 'b6', termFr: "Ponctuation", clueAr: "مجموع علامات الترقيم", options: ["Signes du texte", "Couleurs", "Heures", "Dates"], correctOption: "Signes du texte" }
  ]
};

// 6. Grammaire 1: La proposition circonstancielle de But
const EXERCISE_P2_GRAM_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : La proposition circonstancielle de But",
    titleAr: "قاعدة الدرس: جملة الهدف والغاية (Le But)",
    icon: "rule",
    ruleExplanation: "L'expression du but indique l'intention ou l'objectif d'une action :\n• Pour / Afin de + Verbe à l'infinitif (quand le sujet est le même).\n• Pour que / Afin que + Verbe au Subjonctif (quand les sujets sont différents).",
    ruleExplanationAr: "تُبين جملة الغاية الهدف والنية من القيام بالفعل:\n• Pour / Afin de + فعل مجرد (عندما يكون الفاعل نفسه).\n• Pour que / Afin que + فعل منصوب في Subjonctif (عندما يختلف الفاعلان).",
    examples: [
      { fr: "Nous dialoguons POUR résoudre le conflit. (Sujet unique)", ar: "نتحاور من أجل حل النزاع." },
      { fr: "Il parle doucement POUR QUE tout le monde comprenne. (Sujets différents)", ar: "يتحدث بهدوء لكي يفهم الجميع." }
    ],
    importantNote: {
      title: "Attention au mode !",
      titleAr: "انتبه للصيغة الفعليه!",
      contentFr: "Après « pour que » et « afin que », le verbe est TOUJOURS au subjonctif présent.",
      contentAr: "بعد (pour que) و(afin que)، يكون الفعل دائماً في زمن Subjonctif.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: جملة الهدف والغاية (Le But)",
    simplifiedSummaryAr: "كيف تختار بين (Pour / Afin de) المتبوع بفعل في المصدر و (Pour que / Afin que) المتبوع بـ Subjonctif.",
    keyVocabularyAr: [
      { wordFr: "Pour / Afin de", wordAr: "من أجل / لـ (مع المصدر)" },
      { wordFr: "Pour que / Afin que", wordAr: "لكي / من أجل أن (مع Subjonctif)" },
      { wordFr: "Le but", wordAr: "الهدف / الغاية" }
    ],
    examplesAr: [
      { sentenceFr: "Il étudie afin de réussir.", sentenceAr: "يدرس من أجل النجاح." }
    ],
    memoryTipAr: "💡 تذكر: نفس الفاعل = Infinitif. فاعلان مختلفان = Subjonctif!"
  },
  quiz: [
    {
      id: 'q-p2g1-1',
      question: "Quel mot introduit un but suivi d'un verbe à l'INFINITIF ?",
      questionAr: "أي كلمة تقدم الهدف المتبوع بفعل في صيغة المصدر؟",
      options: ["Afin de", "Parce que", "Puisque", "Bien que"],
      answerIndex: 0,
      explanation: "« Afin de » et « Pour » sont suivis de l'infinitif."
    },
    {
      id: 'q-p2g1-2',
      question: "Quel mode emploie-t-on après la conjonction « pour que » ?",
      questionAr: "أي صيغة فعلية نستخدمها بعد « pour que »؟",
      options: ["Le subjonctif présent", "L'imparfait", "Le passé composé", "Le futur simple"],
      answerIndex: 0,
      explanation: "« Pour que » exige obligatoirement le subjonctif présent."
    },
    {
      id: 'q-p2g1-3',
      question: "Dans la phrase : « Ali s'entraîne pour être fort », quel est le rapport exprimé ?",
      questionAr: "في الجملة أعلاه، ما هي العلاقة المنطقية المعبر عنها؟",
      options: ["Le but", "La cause", "La conséquence", "L'opposition"],
      answerIndex: 0,
      explanation: "« Pour être fort » indique la fin ou l'objectif recherché (Le But)."
    },
    {
      id: 'q-p2g1-4',
      question: "Complete : « L'enseignant explique calmement afin que les élèves ...... bien. »",
      questionAr: "أكمل الجملة بالفعل المناسب:",
      options: ["comprennent (subjonctif)", "comprenaient", "comprendront", "compris"],
      answerIndex: 0,
      explanation: "Après « afin que », on utilise le subjonctif présent (comprennent)."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2g1-1', statement: "« Afin de » est suivi d'un verbe conjugué au futur.", isTrue: false, explanation: "Faux ! « Afin de » est suivi d'un verbe à l'infinitif." },
    { id: 'vf-p2g1-2', statement: "« Pour que » et « afin que » ont exactement le même sens.", isTrue: true, explanation: "Vrai ! Ce sont deux locutions synonymes exprimant le but." },
    { id: 'vf-p2g1-3', statement: "On utilise le subjonctif après « pour que ».", isTrue: true, explanation: "Vrai ! C'est la règle grammaticale du but avec sujet différent." },
    { id: 'vf-p2g1-4', statement: "La proposition de but indique la raison passée d'un événement.", isTrue: false, explanation: "Faux ! Elle indique l'objectif futur recherché." }
  ],
  texteATrous: [
    { id: 'f-p2g1-1', before: "Nous nous entraidons ", after: " de réussir tous ensemble.", correct: "afin", options: ["afin", "parce", "car", "donc"], translationAr: "نتعاون من أجل النجاح جميعاً." },
    { id: 'f-p2g1-2', before: "Il parle fort pour que tout le monde l'", after: " attentivement.", correct: "entende", options: ["entende", "entendre", "entendra", "entendu"], translationAr: "يتحدث بصوت عالٍ لكي يسمعه الجميع بإنصات." },
    { id: 'f-p2g1-3', before: "Elle s'excuse ", after: " préserver l'amitié.", correct: "pour", options: ["pour", "donc", "mais", "si"], translationAr: "تعتذر من أجل الحفاظ على الصداقة." },
    { id: 'f-p2g1-4', before: "Ils dialoguent afin ", after: " la paix règne.", correct: "que", options: ["que", "de", "car", "par"], translationAr: "يتحاورون لكي يسود السلام." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'OBJECTIF', clueAr: 'هدف' },
      { id: 'w2', word: 'SUBJONCTIF', clueAr: 'صيغة الشك / المنصوب' },
      { id: 'w3', word: 'INFINITIF', clueAr: 'مصدر الفعل' },
      { id: 'w4', word: 'POURQUE', clueAr: 'لكي / من أجل أن' }
    ],
    grid: [
      ['O', 'B', 'J', 'E', 'C', 'T', 'I', 'F', 'A'],
      ['S', 'U', 'B', 'J', 'O', 'N', 'C', 'T', 'I', 'F'],
      ['I', 'N', 'F', 'I', 'N', 'I', 'T', 'I', 'F', 'B'],
      ['P', 'O', 'U', 'R', 'Q', 'U', 'E', 'X', 'Y', 'Z'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Résultat futur que l'on cherche à atteindre.", clueAr: "هدف", answer: "OBJECTIF" },
    { number: 2, direction: 'down', clueFr: "Mode verbal utilisé après 'pour que'.", clueAr: "صيغة الشك والغاية", answer: "SUBJONCTIF" },
    { number: 3, direction: 'across', clueFr: "Forme non conjuguée du verbe.", clueAr: "المصدر", answer: "INFINITIF" },
    { number: 4, direction: 'down', clueFr: "Conjonction exprimant le but (2 mots).", clueAr: "لكي", answer: "POURQUE" }
  ],
  bingo: [
    { id: 'b1', termFr: "Pour + Infinitif", clueAr: "تركيبة الهدف مع الفاعل نفسه", options: ["Même sujet", "Sujets différents", "Futur", "Cause"], correctOption: "Même sujet" },
    { id: 'b2', termFr: "Pour que + Subjonctif", clueAr: "تركيبة الهدف مع فاعلين مختلفين", options: ["Sujets différents", "Même sujet", "Nom", "Lieu"], correctOption: "Sujets différents" },
    { id: 'b3', termFr: "Afin de", clueAr: "مرادف صريح لـ Pour + infinitif", options: ["Expression du but", "Cause", "Temps", "Calcul"], correctOption: "Expression du but" },
    { id: 'b4', termFr: "Afin que", clueAr: "مرادف صريح لـ Pour que + subjonctif", options: ["But avec subjonctif", "Conséquence", "Adverbe", "Chiffre"], correctOption: "But avec subjonctif" },
    { id: 'b5', termFr: "Intention", clueAr: "النية والغاية المنشودة", options: ["Objectif visé", "Passé", "Erreur", "Bruit"], correctOption: "Objectif visé" },
    { id: 'b6', termFr: "Le But", clueAr: "العلاقة المنطقية للدرس", options: ["Rapport logique", "Conjugaison", "Lettre", "Grammaire"], correctOption: "Rapport logique" }
  ]
};

// 7. Grammaire 2: Les verbes de parole au présent
const EXERCISE_P2_GRAM_2: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Les verbes de parole",
    titleAr: "قاعدة الدرس: أفعال القول والحديث",
    icon: "rule",
    ruleExplanation: "Les verbes de parole (dire, affirmer, déclarer, répondre, s'exclamer, chuchoter, questionner) introduisent les paroles rapportées et apportent des précisions sur le ton et l'intention du personnage.",
    ruleExplanationAr: "تُستعمل أفعال الكلام (قال، أكد، صرح، أجاب، هتف، همس، تساءل) للتمهيد للحديث المباشر وتوضيح نبرة المتحدث وقصده.",
    examples: [
      { fr: "« Soyons solidaires ! », S'EXCLAME l'élève.", ar: "«لنكن متضامنين!»، هتف التلميذ." },
      { fr: "Il CHUCHOTE : « Fais attention. »", ar: "همس قائلاً: «انتبه.»" }
    ],
    importantNote: {
      title: "Position du verbe de parole",
      titleAr: "موقع فعل القول",
      contentFr: "Le verbe de parole peut être placé avant les paroles (Il dit : « ... ») ou inversé après les paroles (« ... », dit-il).",
      contentAr: "يمكن أن يوضع فعل القول قبل الكلام أو مقلوباً بعده («...»، قال علي).",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: أفعال القول والحديث",
    simplifiedSummaryAr: "تنوع أفعال القول يثري الحوار ويعطي صورة دقيقة عن كيفية نطق الشخصية للعبارة (بهتاف، بهمس، بإجابة، بتصريح).",
    keyVocabularyAr: [
      { wordFr: "Dire / Déclarer", wordAr: "قال / صرّح" },
      { wordFr: "S'exclamer", wordAr: "هتف / تعجب صائحاً" },
      { wordFr: "Chuchoter / Murmurer", wordAr: "همس بصوت خافت" },
      { wordFr: "Répondre / Répliquer", wordAr: "أجاب / ردّ" }
    ],
    examplesAr: [
      { sentenceFr: "« Pourquoi ? », demande Yacine.", sentenceAr: "«لماذا؟»، تساءل ياسين." }
    ],
    memoryTipAr: "💡 تذكر: اختر فعل القول المناسب لنبرة الصوت (هتاف، همس، سؤال، إجابة)!"
  },
  quiz: [
    {
      id: 'q-p2g2-1',
      question: "Quel verbe de parole utilise-t-on pour parler très doucement à l'oreille ?",
      questionAr: "أي فعل قول نستخدمه للتحدث بصوت خافت جداً؟",
      options: ["Chuchoter", "Crier", "Déclarer", "Annoncer"],
      answerIndex: 0,
      explanation: "« Chuchoter » signifie parler à voix très basse."
    },
    {
      id: 'q-p2g2-2',
      question: "Quel verbe convient pour une phrase qui se termine par un point d'exclamation ( ! ) ?",
      questionAr: "أي فعل يناسب جملة تنتهي بعلامة تعجب ( ! )؟",
      options: ["S'exclamer", "Chuchoter", "Dormir", "Compter"],
      answerIndex: 0,
      explanation: "« S'exclamer » s'utilise pour une parole dite avec émotion ou enthousiasme."
    },
    {
      id: 'q-p2g2-3',
      question: "Quel verbe de parole sert à poser une question ?",
      questionAr: "أي فعل قول يُستعمل لطرح سؤال؟",
      options: ["Demander / Questionner", "Répondre", "Affirmer", "Conclure"],
      answerIndex: 0,
      explanation: "« Demander » ou « questionner » introduit une interrogation."
    },
    {
      id: 'q-p2g2-4',
      question: "Dans la phrase : « C'est vrai, dit-il », où se trouve le verbe de parole ?",
      questionAr: "في الجملة أعلاه، أين يقع فعل القول؟",
      options: ["En incise après les paroles", "Avant les paroles", "Tout au début", "À la ligne suivante"],
      answerIndex: 0,
      explanation: "Il est placé en incise après les paroles rapportées."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2g2-1', statement: "On doit toujours utiliser le verbe « dire » sans jamais changer.", isTrue: false, explanation: "Faux ! Varier les verbes de parole rend le récit dynamique." },
    { id: 'vf-p2g2-2', statement: "« Répondre » s'emploie pour donner une réplique suite à une question.", isTrue: true, explanation: "Vrai ! C'est le verbe de réaction orale par excellence." },
    { id: 'vf-p2g2-3', statement: "« Hurler » signifie parler calmement.", isTrue: false, explanation: "Faux ! Hurler signifie crier fort." },
    { id: 'vf-p2g2-4', statement: "Les verbes de parole donnent des indications sur le ton de la voix.", isTrue: true, explanation: "Vrai ! Ils précisent la manière de s'exprimer." }
  ],
  texteATrous: [
    { id: 'f-p2g2-1', before: "« Bravo ! », ", after: " le maître de classe.", correct: "s'exclame", options: ["s'exclame", "mange", "dort", "marche"], translationAr: "«أحسنت!»، هتف معلم الصف." },
    { id: 'f-p2g2-2', before: "Il ", after: " à voix basse pour ne pas réveiller le bébé.", correct: "chuchote", options: ["chuchote", "crie", "saute", "chante"], translationAr: "همس بصوت خافت حتى لا يوقظ الطفل." },
    { id: 'f-p2g2-3', before: "— Quelle heure est-il ?, ", after: " le voyageur.", correct: "demande", options: ["demande", "répond", "efface", "ferme"], translationAr: "— كم الساعة؟، تساءل المسافر." },
    { id: 'f-p2g2-4', before: "Nadir ", after: " avec conviction : « La paix triomphera. »", correct: "affirme", options: ["affirme", "doute", "pleure", "tombe"], translationAr: "أكد نادير بقناعة: «السلام سينتصر.»" }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'DECLARER', clueAr: 'صرح' },
      { id: 'w2', word: 'CHUCHOTER', clueAr: 'همس' },
      { id: 'w3', word: 'REPONDRE', clueAr: 'أجاب' },
      { id: 'w4', word: 'EXCLAMER', clueAr: 'هتف' }
    ],
    grid: [
      ['D', 'E', 'C', 'L', 'A', 'R', 'E', 'R', 'A'],
      ['C', 'H', 'U', 'C', 'H', 'O', 'T', 'E', 'R'],
      ['R', 'E', 'P', 'O', 'N', 'D', 'R', 'E', 'B'],
      ['E', 'X', 'C', 'L', 'A', 'M', 'E', 'R', 'C'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'D']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Affirmer officiellement une idée.", clueAr: "صرح", answer: "DECLARER" },
    { number: 2, direction: 'down', clueFr: "Parler très bas à l'oreille.", clueAr: "همس", answer: "CHUCHOTER" },
    { number: 3, direction: 'across', clueFr: "Donner une réplique à une question.", clueAr: "أجاب", answer: "REPONDRE" },
    { number: 4, direction: 'down', clueFr: "Crier sous le coup de l'émotion.", clueAr: "هتف", answer: "EXCLAMER" }
  ],
  bingo: [
    { id: 'b1', termFr: "S'exclamer", clueAr: "فعل التعبير عن التعجب وصياح الفرح", options: ["Verbe d'émotion", "Calcul", "Météo", "Sport"], correctOption: "Verbe d'émotion" },
    { id: 'b2', termFr: "Chuchoter", clueAr: "فعل الهمس الخافت", options: ["Voix basse", "Crier", "Dessiner", "Partir"], correctOption: "Voix basse" },
    { id: 'b3', termFr: "Répondre", clueAr: "إعطاء الإجابة", options: ["Réaction orale", "Question", "Lieu", "Chiffre"], correctOption: "Réaction orale" },
    { id: 'b4', termFr: "Demander", clueAr: "طرح السؤال", options: ["Interrogation", "Ordre", "Fin", "Titre"], correctOption: "Interrogation" },
    { id: 'b5', termFr: "Verbe de parole", clueAr: "أفعال تقديم وتأطير الكلام", options: ["Outil du dialogue", "Adjectif", "Article", "Nom propre"], correctOption: "Outil du dialogue" },
    { id: 'b6', termFr: "Phrase en incise", clueAr: "جملة فعل القول المقلوية في وسط أو نهاية الكلام", options: ["Proposition incise", "Titre", "Auteur", "Note"], correctOption: "Proposition incise" }
  ]
};

// 8. Conjugaison 1: Le présent du subjonctif
const EXERCISE_P2_CONJ_1: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Le présent du subjonctif",
    titleAr: "قاعدة الدرس: زمن الحاضر المنصوب / Subjonctif Présent",
    icon: "sync_alt",
    ruleExplanation: "Le subjonctif présent exprime l'obligation, la volonté, le doute ou le souhait. Il est souvent précédé de « que » (ex: Il faut que... / Je veux que...).\nTerminaisons générales : -e, -es, -e, -ions, -iez, -ent.",
    ruleExplanationAr: "يُعبر Subjonctif عن الوجوب، الرغبة، الشك، أو التمني. وغالباً ما يُسبق بـ (que).\nنهايات الأفعال العامة: -e, -es, -e, -ions, -iez, -ent.",
    examples: [
      { fr: "Il faut que nous SOYONS solidaires. (Verbe être)", ar: "يجب أن نكون متضامنين." },
      { fr: "Je veux que tu AIES du respect. (Verbe avoir)", ar: "أريد أن يكون لديك احترام." }
    ],
    importantNote: {
      title: "Verbes Être et Avoir au Subjonctif",
      titleAr: "تصريف Être و Avoir في Subjonctif",
      contentFr: "• Être : que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient.\n• Avoir : que j'aie, que tu aies, qu'il ait, que nous ayons, que vous ayez, qu'ils aient.",
      contentAr: "احفظ تصريف الفعلين الأساسيين Être و Avoir جيداً لكثرة استعمالهما!",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: زمن الحاضر المنصوب / Subjonctif Présent",
    simplifiedSummaryAr: "كيف تصرف الأفعال في Subjonctif بعد عبارات الوجوب والتمني مثل (Il faut que / Je souhaite que).",
    keyVocabularyAr: [
      { wordFr: "Il faut que", wordAr: "يجب أن ..." },
      { wordFr: "Je veux que", wordAr: "أريد أن ..." },
      { wordFr: "Subjonctif", wordAr: "صيغة الشك والوجوب" }
    ],
    examplesAr: [
      { sentenceFr: "Il faut que nous écoutions le maître.", sentenceAr: "يجب أن نستمع إلى المعلم." }
    ],
    memoryTipAr: "💡 تذكر: العبارات التي تنتهي بـ (que) تطلب غالباً تصريف الفعل في Subjonctif!"
  },
  quiz: [
    {
      id: 'q-p2c1-1',
      question: "Quelle est la forme correcte du verbe ÉTRE au subjonctif avec « nous » ?",
      questionAr: "ما هو التصريف الصحيح للفعل ÉTRE مع الضمير « nous » في subjonctif؟",
      options: ["que nous soyons", "que nous sommes", "que nous serons", "que nous étions"],
      answerIndex: 0,
      explanation: "Au subjonctif présent : que nous soyons."
    },
    {
      id: 'q-p2c1-2',
      question: "Complete : « Il faut que tu ...... poliment aux adultes. » (parler)",
      questionAr: "أكمل الجملة بالتصريف المناسب للفعل (parler) مع (tu) :",
      options: ["parles", "parles (indicatif)", "parlais", "parleras"],
      answerIndex: 0,
      explanation: "Au subjonctif avec « tu » : que tu parles (terminaison -es)."
    },
    {
      id: 'q-p2c1-3',
      question: "Quelle terminaison prend « ils » au subjonctif présent pour les verbes du 1er groupe ?",
      questionAr: "ما هي النهاية الخاصة بالضمير « ils » للأفعال المنتظمة؟",
      options: ["-ent", "-ons", "-ez", "-ait"],
      answerIndex: 0,
      explanation: "La terminaison de la 3ème personne du pluriel est « -ent »."
    },
    {
      id: 'q-p2c1-4',
      question: "Laquelle de ces phrases contient un verbe au SUBJONCTIF ?",
      questionAr: "أي من هذه الجمل تحتوي على فعل في subjonctif؟",
      options: ["Il faut que nous écoutions les conseils.", "Nous écoutons de la musique.", "Hier nous avons écouté.", "Demain nous écouterons."],
      answerIndex: 0,
      explanation: "« Il faut que nous écoutions » est au subjonctif présent."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2c1-1', statement: "Le subjonctif présent s'emploie généralement après la conjonction « que ».", isTrue: true, explanation: "Vrai ! La structure de base est que + subjonctif." },
    { id: 'vf-p2c1-2', statement: "« Que tu sois » est le verbe AVOIR au subjonctif.", isTrue: false, explanation: "Faux ! C'est le verbe ÊTRE." },
    { id: 'vf-p2c1-3', statement: "« Il faut que » exprime une obligation.", isTrue: true, explanation: "Vrai ! C'est la tournure impersonnelle d'obligation la plus fréquente." },
    { id: 'vf-p2c1-4', statement: "Au subjonctif, les terminaisons de « nous » et « vous » sont -ions et -iez.", isTrue: true, explanation: "Vrai ! Ce sont les terminaisons classiques du subjonctif." }
  ],
  texteATrous: [
    { id: 'f-p2c1-1', before: "Il faut que nous ", after: " respectueux envers tous.", correct: "soyons", options: ["soyons", "sommes", "serons", "été"], translationAr: "يجب أن نكون محترمين تجاه الجميع." },
    { id: 'f-p2c1-2', before: "Je souhaite que tu ", after: " de la patience.", correct: "aies", options: ["aies", "as", "auras", "avais"], translationAr: "أتمنى أن يكون لديك بعض الصبر." },
    { id: 'f-p2c1-3', before: "Il faut que les élèves ", after: " la charte du vivre-ensemble.", correct: "respectent", options: ["respectent", "respecterons", "respectaient", "respecté"], translationAr: "يجب أن يحترم التلاميذ ميثاق العيش معاً." },
    { id: 'f-p2c1-4', before: "Pour que la paix ", after: ", chacun doit faire un effort.", correct: "règne", options: ["règne", "régnera", "régnais", "règne (imparfait)"], translationAr: "لكي يسود السلام، يجب على كل شخص بذل جهد." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'SUBJONCTIF', clueAr: 'صيغة الشك والوجوب' },
      { id: 'w2', word: 'SOYONS', clueAr: 'نكون (Subjonctif)' },
      { id: 'w3', word: 'AYONS', clueAr: 'يمتلك (Subjonctif)' },
      { id: 'w4', word: 'OBLIGATION', clueAr: 'واجب / التزام' }
    ],
    grid: [
      ['S', 'U', 'B', 'J', 'O', 'N', 'C', 'T', 'I', 'F'],
      ['S', 'O', 'Y', 'O', 'N', 'S', 'X', 'Y', 'Z', 'A'],
      ['A', 'Y', 'O', 'N', 'S', 'B', 'C', 'D', 'E', 'F'],
      ['O', 'B', 'L', 'I', 'G', 'A', 'T', 'I', 'O', 'N'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Mode verbal exprimant la volonté ou l'obligation.", clueAr: "صيغة الشك والوجوب", answer: "SUBJONCTIF" },
    { number: 2, direction: 'down', clueFr: "Verbe être avec 'nous' au subjonctif.", clueAr: "نكون", answer: "SOYONS" },
    { number: 3, direction: 'across', clueFr: "Verbe avoir avec 'nous' au subjonctif.", clueAr: "لدينا / نملك", answer: "AYONS" },
    { number: 4, direction: 'down', clueFr: "Nécessité absolue d'accomplir une action.", clueAr: "واجب", answer: "OBLIGATION" }
  ],
  bingo: [
    { id: 'b1', termFr: "Que je sois", clueAr: "تصريف Être مع je في Subjonctif", options: ["Être subjonctif", "Avoir", "Futur", "Nom"], correctOption: "Être subjonctif" },
    { id: 'b2', termFr: "Que j'aie", clueAr: "تصريف Avoir مع je في Subjonctif", options: ["Avoir subjonctif", "Être", "Présent", "Lieu"], correctOption: "Avoir subjonctif" },
    { id: 'b3', termFr: "Il faut que", clueAr: "تركيبة الوجوب المتبوعة بـ Subjonctif", options: ["Tournure d'obligation", "Cause", "Temps", "Calcul"], correctOption: "Tournure d'obligation" },
    { id: 'b4', termFr: "-ions / -iez", clueAr: "نهايات nous و vous في Subjonctif", options: ["Terminaisons subjonctif", "Futur", "Passé", "Infinitif"], correctOption: "Terminaisons subjonctif" },
    { id: 'b5', termFr: "Souhait", clueAr: "التمني والرغبة", options: ["Valeur du subjonctif", "Ordre", "Certitude", "Doute"], correctOption: "Valeur du subjonctif" },
    { id: 'b6', termFr: "Présent du subjonctif", clueAr: "الزمن المصرف في الدرس", options: ["Temps étudié", "Météo", "Voyage", "Maths"], correctOption: "Temps étudié" }
  ]
};

// 9. Conjugaison 2: Du style direct au style indirect
const EXERCISE_P2_CONJ_2: LessonExercisesSuiteData = {
  lessonRule: {
    title: "Règle du cours : Le passage du style direct au style indirect",
    titleAr: "قاعدة الدرس: التحويل من الخطاب المباشر إلى الخطاب غير المباشر",
    icon: "sync_alt",
    ruleExplanation: "Pour passer du style direct au style indirect (quand le verbe de parole est au présent) :\n1. On supprime les deux-points (:) et les guillemets (« »).\n2. On ajoute la conjonction « que » (ou qu').\n3. On adapte les pronoms personnels et les adjectifs possessifs.",
    ruleExplanationAr: "للتحويل من الخطاب المباشر إلى غير المباشر (عندما يكون فعل القول في زمن الحاضر):\n1. نحذف النقطتين (:) والمزدوجتين (« »).\n2. نضيف كلمة (que / qu').\n3. نعدل الضمائر الشخصية وصفات الملكية حسب الفاعل.",
    examples: [
      { fr: "• Direct : Ali dit : « Je respecte mes camarades. »", ar: "• مباشر: قال علي: «أنا أحترم زملائي.»" },
      { fr: "• Indirect : Ali dit QU'IL respecte SES camarades.", ar: "• غير مباشر: يقول علي إنه يحترم زملاءه." }
    ],
    importantNote: {
      title: "Verbe de parole au présent",
      titleAr: "ثبات زمن الفعل",
      contentFr: "Si le verbe de parole est au présent, le temps du verbe de la phrase ne change pas.",
      contentAr: "إذا كان فعل القول في زمن الحاضر، يبقى زمن الفعل الرئيسي كما هو بدون تغيير.",
      type: "tip"
    }
  },
  arabicExplanation: {
    titleAr: "شرح درس: التحويل من الخطاب المباشر إلى الخطاب غير المباشر",
    simplifiedSummaryAr: "كيف تنقل كلام شخص آخر دون اقتباسه حرفياً وبإزالة علامات الترقيم (:) و (« ») وإضافة (que).",
    keyVocabularyAr: [
      { wordFr: "Style direct", wordAr: "الأسلوب المباشر (بالاقتباس)" },
      { wordFr: "Style indirect", wordAr: "الأسلوب غير المباشر (بالنقل)" },
      { wordFr: "Suppression des guillemets", wordAr: "حذف المزدوجتين" }
    ],
    examplesAr: [
      { sentenceFr: "Le maître affirme que la paix est essentielle.", sentenceAr: "يؤكد المعلم أن السلام أساسي." }
    ],
    memoryTipAr: "💡 احفظ خطوات التحويل: احذف (:) و (« »)، أضف (que)، وعدّل الضمير!"
  },
  quiz: [
    {
      id: 'q-p2c2-1',
      question: "Que doit-on supprimer lors du passage au style indirect ?",
      questionAr: "ماذا يجب أن نحذف عند التحويل إلى الأسلوب غير المباشر؟",
      options: ["Les deux-points et les guillemets", "Le verbe de parole", "Le sujet", "Le point final"],
      answerIndex: 0,
      explanation: "On enlève la ponctuation du dialogue direct (: et « »)."
    },
    {
      id: 'q-p2c2-2',
      question: "Transforme au style indirect : Yacine dit : « Je suis solidaire. »",
      questionAr: "حوّل للأسلوب غير المباشر:",
      options: ["Yacine dit qu'il est solidaire.", "Yacine dit je suis solidaire.", "Yacine dit que tu es solidaire.", "Yacine dit il est solidaire."],
      answerIndex: 0,
      explanation: "Le pronom « je » devient « il » et on ajoute « qu' »."
    },
    {
      id: 'q-p2c2-3',
      question: "Quel mot remplace les deux-points et les guillemets pour une phrase déclarative ?",
      questionAr: "أي كلمة تحل محل النقطتين والمزدوجتين للجملة الخبرية؟",
      options: ["Que / Qu'", "Car", "Donc", "Pourquoi"],
      answerIndex: 0,
      explanation: "On utilise la conjonction de subordination « que » (ou qu')."
    },
    {
      id: 'q-p2c2-4',
      question: "Dans « Amel affirme qu'elle aime la paix », de quel style s'agit-il ?",
      questionAr: "في الجملة أعلاه، ما هو نوع الأسلوب؟",
      options: ["Le style indirect", "Le style direct", "Le style poétique", "Le style interrogatif"],
      answerIndex: 0,
      explanation: "L'absence de guillemets et la présence de « qu' » indiquent le style indirect."
    }
  ],
  vraiFaux: [
    { id: 'vf-p2c2-1', statement: "Au style indirect, les guillemets sont conservés.", isTrue: false, explanation: "Faux ! On supprime toujours les guillemets au style indirect." },
    { id: 'vf-p2c2-2', statement: "« Je » se transforme souvent en « il » ou « elle » selon le sujet.", isTrue: true, explanation: "Vrai ! Les pronoms s'adaptent à la personne qui a parlé." },
    { id: 'vf-p2c2-3', statement: "Si le verbe d'introduction est au présent, le temps du verbe conjugué ne change pas.", isTrue: true, explanation: "Vrai ! Le verbe conserve son présent de l'indicatif." },
    { id: 'vf-p2c2-4', statement: "Le style indirect utilise toujours des tirets à chaque ligne.", isTrue: false, explanation: "Faux ! Il n'y a pas de tirets au style indirect." }
  ],
  texteATrous: [
    { id: 'f-p2c2-1', before: "Sarra déclare ", after: " la politesse est indispensable.", correct: "que", options: ["que", "car", "si", "mais"], translationAr: "تصرح سارة أن اللباقة ضرورية." },
    { id: 'f-p2c2-2', before: "Le professeur dit qu'", after: " faut respecter les règles.", correct: "il", options: ["il", "je", "tu", "nous"], translationAr: "يقول المعلم إنه يجب احترام القواعد." },
    { id: 'f-p2c2-3', before: "Anis affirme qu'il aide ", after: " camarades.", correct: "ses", options: ["ses", "mes", "tes", "nos"], translationAr: "يؤكد أنيس أنه يساعد زملائه." },
    { id: 'f-p2c2-4', before: "Au style indirect, on enchaîne la phrase avec le mot ", after: ".", correct: "que", options: ["que", "ou", "ni", "non"], translationAr: "في الأسلوب غير المباشر، نربط الجملة بكلمة que." }
  ],
  motsMeles: {
    words: [
      { id: 'w1', word: 'INDIRECT', clueAr: 'غير مباشر' },
      { id: 'w2', word: 'DIRECT', clueAr: 'مباشر' },
      { id: 'w3', word: 'CONJONCTION', clueAr: 'حرف ربط (Que)' },
      { id: 'w4', word: 'TRANSFORMATION', clueAr: 'تحويل' }
    ],
    grid: [
      ['I', 'N', 'D', 'I', 'R', 'E', 'C', 'T', 'A'],
      ['D', 'I', 'R', 'E', 'C', 'T', 'X', 'Y', 'Z'],
      ['C', 'O', 'N', 'J', 'O', 'N', 'C', 'T', 'I', 'O', 'N'],
      ['T', 'R', 'A', 'N', 'S', 'F', 'O', 'R', 'M', 'A', 'T', 'I', 'O', 'N'],
      ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U']
    ]
  },
  motsCroises: [
    { number: 1, direction: 'across', clueFr: "Style où les paroles sont rapportées sans guillemets.", clueAr: "غير مباشر", answer: "INDIRECT" },
    { number: 2, direction: 'down', clueFr: "Style avec guillemets et paroles exactes.", clueAr: "مباشر", answer: "DIRECT" },
    { number: 3, direction: 'across', clueFr: "Mot 'que' qui lient le verbe aux paroles.", clueAr: "حرف ربط", answer: "CONJONCTION" },
    { number: 4, direction: 'down', clueFr: "Changement de forme de la phrase.", clueAr: "تحويل", answer: "TRANSFORMATION" }
  ],
  bingo: [
    { id: 'b1', termFr: "Style indirect", clueAr: "نقل الكلام بدون مزدوجتين", options: ["Rapport de paroles", "Jeu", "Météo", "Calcul"], correctOption: "Rapport de paroles" },
    { id: 'b2', termFr: "Que / Qu'", clueAr: "أداة الربط بين فعل القول والجملة", options: ["Mot de liaison", "Verbe", "Nom propre", "Chiffre"], correctOption: "Mot de liaison" },
    { id: 'b3', termFr: "Suppression guillemets", clueAr: "خطوة أساسية في التحويل", options: ["Règle de passage", "Faute", "Titre", "Image"], correctOption: "Règle de passage" },
    { id: 'b4', termFr: "Changement de pronom", clueAr: "تحويل Je إلى Il/Elle", options: ["Adaptation du sujet", "Erreur", "Futur", "Dessin"], correctOption: "Adaptation du sujet" },
    { id: 'b5', termFr: "Verbe au présent", clueAr: "حفظ زمن الفعل دون تغيير", options: ["Maintien du temps", "Passé", "Futur", "Inconnu"], correctOption: "Maintien du temps" },
    { id: 'b6', termFr: "Style direct", clueAr: "الكلام بحرفيته بين مزدوجتين", options: ["Paroles exactes", "Roman", "Recette", "Lettre"], correctOption: "Paroles exactes" }
  ]
};

export const EXERCISES_PROJET_2: Record<string, LessonExercisesSuiteData> = {
  'p2-oral-1': EXERCISE_P2_ORAL_1,
  'p2-oral-2': EXERCISE_P2_ORAL_2,
  'p2-ecrit-1': EXERCISE_P2_ECRIT_1,
  'p2-voc-1': EXERCISE_P2_VOC_1,
  'p2-voc-2': EXERCISE_P2_VOC_2,
  'p2-gram-1': EXERCISE_P2_GRAM_1,
  'p2-gram-2': EXERCISE_P2_GRAM_2,
  'p2-conj-1': EXERCISE_P2_CONJ_1,
  'p2-conj-2': EXERCISE_P2_CONJ_2,
};
