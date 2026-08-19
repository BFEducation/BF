import { LessonExercisesSuiteData } from './lessonExercisesGenerator';

export const EXERCISES_PROJET_1_PART2: Record<string, LessonExercisesSuiteData> = {
  // 8. Connecteurs d'énumération
  'vocab-connecteurs-enumeration': {
    lessonRule: {
      title: "Règle du cours : Les connecteurs d'énumération",
      titleAr: "قاعدة الدرس: روابط التعداد والترتيب",
      icon: "format_list_numbered",
      ruleExplanation: "Pour ordonner des arguments dans un texte, on utilise des connecteurs d'énumération chronologiques ou logiques : D'abord / En premier lieu (1er), Ensuite / De plus / En outre (2ème), Enfin / En dernier lieu (dernier).",
      ruleExplanationAr: "لتنظيم الحجج في النص، نستخدم روابط التعداد مرتبة: D'abord (أولاً)، Ensuite (ثانياً)، Enfin (أخيراً).",
      examples: [
        { fr: "D'ABORD, Alger est une capitale d'une histoire riche. ENSIUTE, ses musées sont passionnants. ENFIN, la baie offre une vue magnifique.", ar: "أولاً، الجزائر العاصمة ذات تاريخ غني. ثانياً، متاحفها مشوقة. أخيراً، خليجها يقدم منظراً رائعاً." }
      ],
      importantNote: {
        title: "Ponctuation indispensable",
        titleAr: "الترقيم الإجباري",
        contentFr: "Chaque connecteur d'énumération placé en début de phrase est immédiatement suivi d'une VIRGULE.",
        contentAr: "كل رابط تعداد في بداية الجملة تتبعه فاصلة إجبارياً.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: روابط التعداد وتنظيم الأفكار",
      simplifiedSummaryAr: "تساعد روابط التعداد على جعل تعبيرك الكتابي والشفهي منظماً وممتعاً للقراءة. استخدم الترتيب الثلاثي: D'abord (1), Ensuite (2), Enfin (3).",
      keyVocabularyAr: [
        { wordFr: "D'abord", wordAr: "أولاً / بدايةً" },
        { wordFr: "En premier lieu", wordAr: "في المقام الأول" },
        { wordFr: "Ensuite / De plus", wordAr: "ثانياً / علاوة على ذلك" },
        { wordFr: "Enfin / En dernier lieu", wordAr: "أخيراً / في الأخير" }
      ],
      examplesAr: [
        { sentenceFr: "En premier lieu, le Sahara algérien est immense.", sentenceAr: "في المقام الأول، الصحراء الجزائرية شاسعة." }
      ],
      memoryTipAr: "💡 تذكر أن عدم وضع الفاصلة بعد الرابط يُعد خطأ في الترقيم!"
    },
    quiz: [
      {
        id: 'q-ce-1',
        question: "Quel connecteur emploie-t-on pour introduire le PREMIER argument ?",
        questionAr: "أي رابط نستخدم لتقديم الحجة الأولى؟",
        options: ["D'abord", "Enfin", "Cependant", "Par conséquent"],
        answerIndex: 0,
        explanation: "« D'abord » ou « En premier lieu » inaugure la série d'arguments."
      },
      {
        id: 'q-ce-2',
        question: "Quel est le rôle des connecteurs d'énumération ?",
        questionAr: "ما هو دور روابط التعداد؟",
        options: ["Classer et organiser les arguments de manière logique", "Raconter une devinette", "Remplacer les verbes", "Traduire en espagnol"],
        answerIndex: 0,
        explanation: "Ils structurent la progression du texte argumentatif."
      },
      {
        id: 'q-ce-3',
        question: "Par quel connecteur peut-on remplacer « De plus » ?",
        questionAr: "بأي رابط يمكن تعويض De plus؟",
        options: ["En outre", "D'abord", "Car", "Pourtant"],
        answerIndex: 0,
        explanation: "« En outre » est un synonyme parfait de « De plus »."
      },
      {
        id: 'q-ce-4',
        question: "Dans une liste de trois arguments, quel connecteur clôt l'énumération ?",
        questionAr: "في قائمة من ثلاث حجج، أي رابط يختم التعداد؟",
        options: ["Enfin", "D'abord", "Aujourd'hui", "Puisque"],
        answerIndex: 0,
        explanation: "« Enfin » annonce le dernier argument."
      }
    ],
    vraiFaux: [
      { id: 'vf-ce-1', statement: "« Enfin » s'utilise au tout début du texte argumentatif.", isTrue: false, explanation: "Faux ! « Enfin » s'emploie pour le dernier argument." },
      { id: 'vf-ce-2', statement: "« D'une part » s'emploie en paire avec « D'autre part ».", isTrue: true, explanation: "Vrai ! Ce sont des connecteurs corrélatifs d'énumération." },
      { id: 'vf-ce-3', statement: "On met toujours une virgule après le connecteur en début de phrase.", isTrue: true, explanation: "Vrai ! La règle de ponctuation l'exige." },
      { id: 'vf-ce-4', statement: "« Car » est un connecteur d'énumération.", isTrue: false, explanation: "Faux ! « Car » est un connecteur de cause." }
    ],
    texteATrous: [
      { id: 'f-ce-1', before: "« ", after: ", la ville de Skikda possède des plages splendides. »", correct: "D'abord", options: ["D'abord", "Enfin", "Donc", "Mais"], translationAr: "أولاً، مدينة سكيكدة تمتلك شواطئ رائعة." },
      { id: 'f-ce-2', before: "« ", after: ", ses fraises sont réputées dans tout le pays. »", correct: "Ensuite", options: ["Ensuite", "D'abord", "Car", "Parce que"], translationAr: "ثانياً، فراولتها مشهورة في كل البلاد." },
      { id: 'f-ce-3', before: "« ", after: ", son port commercial joue un rôle économique majeur. »", correct: "Enfin", options: ["Enfin", "Car", "Si", "Bien que"], translationAr: "أخيراً، ميناؤها التجاري يلعب دوراً اقتصادياً بارزاً." },
      { id: 'f-ce-4', before: "« ", after: ", la sympathie des habitants rend le séjour inoubliable. »", correct: "En outre", options: ["En outre", "Mais", "Car", "Si"], translationAr: "زيادة على ذلك، طيبة السكان تجعل الإقامة لا تُنسى." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'DABORD', clueAr: 'أولاً' },
        { id: 'w2', word: 'ENSUITE', clueAr: 'ثانياً' },
        { id: 'w3', word: 'ENFIN', clueAr: 'أخيراً' },
        { id: 'w4', word: 'OUTRE', clueAr: 'زيادة على' }
      ],
      grid: [
        ['D', 'A', 'B', 'O', 'R', 'D', 'A', 'B'],
        ['E', 'N', 'S', 'U', 'I', 'T', 'E', 'C'],
        ['E', 'N', 'F', 'I', 'N', 'D', 'E', 'F'],
        ['O', 'U', 'T', 'R', 'E', 'G', 'H', 'I'],
        ['J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Premier connecteur de la liste.", clueAr: "أول رابط في القائمة", answer: "DABORD" },
      { number: 2, direction: 'down', clueFr: "Deuxième connecteur de la liste.", clueAr: "ثاني رابط في القائمة", answer: "ENSUITE" },
      { number: 3, direction: 'across', clueFr: "Dernier connecteur d'énumération.", clueAr: "آخر رابط تعداد", answer: "ENFIN" },
      { number: 4, direction: 'down', clueFr: "Synonyme d'ajout dans 'En ...'.", clueAr: "كلمة إضافة في En ...", answer: "OUTRE" }
    ],
    bingo: [
      { id: 'b1', termFr: "D'abord", clueAr: "رابط الحجة الأولى", options: ["Ordre 1", "Fin", "Cause", "Date"], correctOption: "Ordre 1" },
      { id: 'b2', termFr: "Ensuite", clueAr: "رابط الحجة الثانية", options: ["Ordre 2", "Debut", "Titre", "Mot"], correctOption: "Ordre 2" },
      { id: 'b3', termFr: "Enfin", clueAr: "رابط الحجة الأخيرة", options: ["Ordre final", "Introduction", "Page", "Dessin"], correctOption: "Ordre final" },
      { id: 'b4', termFr: "En premier lieu", clueAr: "مرادف لـ D'abord", options: ["Ordre 1", "Fin", "Lieu", "Peur"], correctOption: "Ordre 1" },
      { id: 'b5', termFr: "En outre", clueAr: "مرادف لـ De plus", options: ["Ajout", "Négation", "Temps", "Calcul"], correctOption: "Ajout" },
      { id: 'b6', termFr: "Virgule", clueAr: "توضع بعد رابط التعداد", options: ["Ponctuating", "Erreur", "Lettre", "Ligne"], correctOption: "Ponctuating" }
    ]
  },

  // 9. Expression du jugement : mélioratif / dépréciatif
  'vocab-jugement-melioratif-depreciatif': {
    lessonRule: {
      title: "Règle du cours : Vocabulaire mélioratif et dépréciatif",
      titleAr: "قاعدة الدرس: المفردات الإيجابية (المدح) والسلبية (الذم)",
      icon: "thumbs_up_down",
      ruleExplanation: "Le vocabulaire MÉLIORATIF (ou valorisant) exprime un jugement positif, élogieux ou favorable (ex: splendide, féerique, captivant). Le vocabulaire DÉPRÉCIATIF (ou dévalorisant) exprime un jugement négatif ou critique (ex: négligé, dégradé, ennuyeux).",
      ruleExplanationAr: "المفردات الإيجابية (Mélioratif) تعبر عن الثناء والمدح، بينما المفردات السلبية (Dépréciatif) تعبر عن النقد والذم.",
      examples: [
        { fr: "Mélioratif : La Casbah est un chef-d'œuvre FASCINANT de l'architecture.", ar: "إيجابي: القصبة تحفة معمارية ساحرة." },
        { fr: "Dépréciatif : Ce bâtiment abandonné est devenu DÉGRADÉ et insalubre.", ar: "سلبي: هذا المبنى المهجور أصبح متدهوراً وغير صحي." }
      ],
      importantNote: {
        title: "Emploi dans la description valorisante",
        titleAr: "الاستعمال في النص الوصف الحجاجي",
        contentFr: "Dans le Projet 1 (Découvrir l'Algérie), on privilégie le vocabulaire mélioratif pour vanter la beauté du pays.",
        contentAr: "في المشروع الأول، نفضل استخدام المفردات الإيجابية لإبراز جمال الجزائر ورقي تراثها.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: كلمات المدح والذم في التعبير",
      simplifiedSummaryAr: "لكتابة نص حجاجي مشجع حول السياحة في الجزائر، يجب اختيار كلمات مدح (Mélioratif) مثل (Merveilleux, Inoubliable, Sublime) وتجنب الكلمات السلبية إلا في حالة انتقاد الإهمال.",
      keyVocabularyAr: [
        { wordFr: "Mélioratif / Valorisant", wordAr: "إيجابي / إشادي" },
        { wordFr: "Dépréciatif / Dévalorisant", wordAr: "سلبي / نقدي" },
        { wordFr: "Fascinant", wordAr: "مبهر / ساحر" },
        { wordFr: "Somptueux", wordAr: "فخم / فاخر" }
      ],
      examplesAr: [
        { sentenceFr: "Un séjour merveilleux dans l'oasis de Timimoun.", sentenceAr: "إقامة رائعة في واحة تيميمون." }
      ],
      memoryTipAr: "💡 الكلمات الإيجابية تجعل النص الحجاجي جذاباً ومقنعاً جداً!"
    },
    quiz: [
      {
        id: 'q-jmd-1',
        question: "Quel mot appartient au vocabulaire MÉLIORATIF (positif) ?",
        questionAr: "أي كلمة تنتمي إلى المفردات الإيجابية (المدح)؟",
        options: ["Splendide", "Dégradé", "Laid", "Ennuyeux"],
        answerIndex: 0,
        explanation: "« Splendide » exprime une très grande beauté."
      },
      {
        id: 'q-jmd-2',
        question: "Quel mot appartient au vocabulaire DÉPRÉCIATIF (négatif) ?",
        questionAr: "أي كلمة تنتمي إلى المفردات السلبية (الذم)؟",
        options: ["Négligé", "Fascinant", "Merveilleux", "Sublime"],
        answerIndex: 0,
        explanation: "« Négligé » exprime un manque d'entretien et un jugement défavorable."
      },
      {
        id: 'q-jmd-3',
        question: "Dans : « L'Algérie possède des paysages extraordinaires », le mot 'extraordinaires' est :",
        questionAr: "في الجملة أعلاه، كلمة extraordinaires هي:",
        options: ["Mélioratif", "Dépréciatif", "Neutre sans valeur", "Un verbe d'action"],
        answerIndex: 0,
        explanation: "« Extraordinaires » met en valeur la beauté des paysages."
      },
      {
        id: 'q-jmd-4',
        question: "Quel terme dépréciatif désigne un site archéologique mal entretenu ?",
        questionAr: "أي مصطلح سلبي يصف موقعاً أثرياً غير مهتم به؟",
        options: ["Dégradé", "Somptueux", "Inoubliable", "Prestigieux"],
        answerIndex: 0,
        explanation: "« Dégradé » indique une détérioration."
      }
    ],
    vraiFaux: [
      { id: 'vf-jmd-1', statement: "Le vocabulaire mélioratif sert à critiquer sévèrement un lieu.", isTrue: false, explanation: "Faux ! Le vocabulaire mélioratif sert à faire des éloges." },
      { id: 'vf-jmd-2', statement: "« Captivant » et « Féerique » sont des termes mélioratifs.", isTrue: true, explanation: "Vrai ! Ils expriment une grande admiration." },
      { id: 'vf-jmd-3', statement: "Le vocabulaire dépréciatif valorise l'image d'une ville.", isTrue: false, explanation: "Faux ! Il la dévalorise." },
      { id: 'vf-jmd-4', statement: "Un texte de promotion touristique utilise principalement du vocabulaire mélioratif.", isTrue: true, explanation: "Vrai ! Pour inciter à la visite." }
    ],
    texteATrous: [
      { id: 'f-jmd-1', before: "Le port de Tipaza offre un coucher de soleil ", after: " qui émerveille les yeux.", correct: "sublime", options: ["sublime", "moche", "sale", "triste"], translationAr: "ميناء تيبازة يقدم غروب شمس رائعاً يبهر العيون." },
      { id: 'f-jmd-2', before: "Ce monument historique est malheureusement dans un état ", after: " .", correct: "dégradé", options: ["dégradé", "magnifique", "parfait", "riche"], translationAr: "هذا المعلم التاريخي للأسف في حالة متدهورة." },
      { id: 'f-jmd-3', before: "Les tapis du M'Zab sont d'une beauté ", after: " .", correct: "extraordinaire", options: ["extraordinaire", "mauvaise", "pauvre", "triste"], translationAr: "زرابي وادي ميزاب ذات جمال خارق للعادة." },
      { id: 'f-jmd-4', before: "Le guide nous a présenté un récit ", after: " sur la révolution.", correct: "captivant", options: ["captivant", "ennuyeux", "faible", "faux"], translationAr: "قدم لنا المرشد قصصاً مشوقة عن الثورة." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'SUBLIME', clueAr: 'رائع / بليغ' },
        { id: 'w2', word: 'FEERIQUE', clueAr: 'ساحر' },
        { id: 'w3', word: 'DEGRADE', clueAr: 'متدهور (سلبي)' },
        { id: 'w4', word: 'ELOGE', clueAr: 'مدح / إشادة' }
      ],
      grid: [
        ['S', 'U', 'B', 'L', 'I', 'M', 'E', 'A'],
        ['F', 'E', 'E', 'R', 'I', 'Q', 'U', 'E'],
        ['D', 'E', 'G', 'R', 'A', 'D', 'E', 'B'],
        ['E', 'L', 'O', 'G', 'E', 'C', 'D', 'E'],
        ['F', 'G', 'H', 'I', 'J', 'K', 'L', 'M']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Très beau, parfait (Mélioratif).", clueAr: "جميل جداً ورائع", answer: "SUBLIME" },
      { number: 2, direction: 'down', clueFr: "Magique comme un conte de fées.", clueAr: "ساحر كالقصص الخيالية", answer: "FEERIQUE" },
      { number: 3, direction: 'across', clueFr: "En mauvais état (Dépréciatif).", clueAr: "في حالة سيئة أو متدهورة", answer: "DEGRADE" },
      { number: 4, direction: 'down', clueFr: "Discours positif pour louer la beauté.", clueAr: "خطاب مدح وثناء", answer: "ELOGE" }
    ],
    bingo: [
      { id: 'b1', termFr: "Sublime", clueAr: "كلمة مدح إيجابية", options: ["Mélioratif", "Dépréciatif", "Neutre", "Nom"], correctOption: "Mélioratif" },
      { id: 'b2', termFr: "Dégradé", clueAr: "كلمة ذم سلبية", options: ["Dépréciatif", "Mélioratif", "Chiffre", "Ville"], correctOption: "Dépréciatif" },
      { id: 'b3', termFr: "Fascinant", clueAr: "صفة إيجابية تعبر عن الإعجاب", options: ["Mélioratif", "Négatif", "Inutile", "Lieu"], correctOption: "Mélioratif" },
      { id: 'b4', termFr: "Insalubre", clueAr: "صفة سلبية للمكان غير الصحي", options: ["Dépréciatif", "Positif", "Couleur", "Saison"], correctOption: "Dépréciatif" },
      { id: 'b5', termFr: "Grandioce", clueAr: "عظيم وفاخر", options: ["Mélioratif", "Triste", "Zero", "Fin"], correctOption: "Mélioratif" },
      { id: 'b6', termFr: "Éloge", clueAr: "تقديم ثناء وفخر بالوطن", options: ["Mélioratif", "Plainte", "Bruit", "Oubli"], correctOption: "Mélioratif" }
    ]
  },

  // 10. Verbes d'opinion
  'gramm-verbes-opinion': {
    lessonRule: {
      title: "Règle du cours : Les verbes d'opinion",
      titleAr: "قاعدة الدرس: أفعال الرأي وتأثيرها على التصريف",
      icon: "psychology",
      ruleExplanation: "Les verbes d'opinion (penser, croire, trouver, estimer, juger) expriment un point de vue. À la forme affirmative, ils sont suivis de l'INDICATIF. À la forme négative ou interrogative, ils exigent le SUBJONCTIF.",
      ruleExplanationAr: "تُستعمل أفعال الرأي للتعبير عن وجهة النظر. في الإثبات تليها صيغة Indicatif، بينما في النفي والاستفهام تليها صيغة Subjonctif.",
      examples: [
        { fr: "Affirmatif : Je pense qu'il EST (indicatif) présent.", ar: "إثبات: أعتقد أنه حاضر." },
        { fr: "Négatif : Je ne pense pas qu'il SOIT (subjonctif) présent.", ar: "نفي: لا أعتقد أنه حاضر." }
      ],
      importantNote: {
        title: "Piege du Subjonctif",
        titleAr: "فخ صيغة Subjonctif",
        contentFr: "N'oubliez pas que la négation du verbe d'opinion exige le subjonctif dans la complétive (ex: Je ne crois pas qu'il vienne) !",
        contentAr: "تذكر دائماً أن نفي فعل الرأي يحول تصريف الجملة التابعة إلى صيغة Subjonctif.",
        type: "exception"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: أفعال الرأي وتصريف الجملة التابعة",
      simplifiedSummaryAr: "أفعال الرأي (Penser, Croire, Estimer, Trouver) هي المحرك الأساسي لإبداء وجهة النظر. احفظ القاعدة: في الجملة العادية المؤكدة نستخدم Indicatif، أما إذا كانت مسكوبة بالنفي (Ne...pas) نستخدم Subjonctif.",
      keyVocabularyAr: [
        { wordFr: "Penser que", wordAr: "يعتقد أن" },
        { wordFr: "Croire que", wordAr: "يظن أن" },
        { wordFr: "Trouver que", wordAr: "يرى/يجد أن" },
        { wordFr: "Estimer que", wordAr: "يعتبر أن" }
      ],
      examplesAr: [
        { sentenceFr: "Je trouve que la nature algérienne est généreuse.", sentenceAr: "أرى أن الطبيعة الجزائرية معطاءة." }
      ],
      memoryTipAr: "💡 الرمز السري: Affirmation = Indicatif / Négation = Subjonctif!"
    },
    quiz: [
      {
        id: 'q-vo-1',
        question: "Quel verbe est un VERBE D'OPINION ?",
        questionAr: "أي فعل من الأفعال التالية هو فعل رأي؟",
        options: ["Penser", "Manger", "Courir", "Dormir"],
        answerIndex: 0,
        explanation: "« Penser » exprime une réflexion ou une opinion."
      },
      {
        id: 'q-vo-2',
        question: "À la forme affirmative, le verbe d'opinion est suivi du mode :",
        questionAr: "في صيغة الإثبات، يتبع فعل الرأي بـ:",
        options: ["Indicatif", "Subjonctif", "Impératif", "Participe passé"],
        answerIndex: 0,
        explanation: "La forme affirmative exprime la certitude -> Indicatif."
      },
      {
        id: 'q-vo-3',
        question: "À la forme négative : « Je ne crois pas qu'il ... », le verbe s'incrit au :",
        questionAr: "في النفي: Je ne crois pas qu'il ... يصرف الفعل في:",
        options: ["Subjonctif", "Indicatif", "Futur simple", "Passé simple"],
        answerIndex: 0,
        explanation: "La négation apporte le doute -> Subjonctif."
      },
      {
        id: 'q-vo-4',
        question: "Dans : « Je trouve que ce paysage est féerique », le verbe d'opinion est :",
        questionAr: "حدد فعل الرأي في الجملة أعلاه:",
        options: ["Trouve", "Est", "Paysage", "Féerique"],
        answerIndex: 0,
        explanation: "« Trouver que » exprime l'appréciation personnelle."
      }
    ],
    vraiFaux: [
      { id: 'vf-vo-1', statement: "« Manger » est un verbe d'opinion très courant.", isTrue: false, explanation: "Faux ! Manger est un verbe d'action physique." },
      { id: 'vf-vo-2', statement: "« Estimer que » est suivi de l'indicatif à la forme affirmative.", isTrue: true, explanation: "Vrai ! C'est la règle de l'affirmation." },
      { id: 'vf-vo-3', statement: "« Je ne pense pas qu'il soit là » contient un subjonctif.", isTrue: true, explanation: "Vrai ! 'Soit' est le subjonctif d'être." },
      { id: 'vf-vo-4', statement: "Les verbes d'opinion ne servent qu'à poser des questions de grammaire.", isTrue: false, explanation: "Faux ! Ils servent à exprimer sa thèse." }
    ],
    texteATrous: [
      { id: 'f-vo-1', before: "Je ", after: " que la préservation des forêts est une priorité.", correct: "pense", options: ["pense", "mange", "lit", "saute"], translationAr: "أعتقد أن حماية الغابات أولوية." },
      { id: 'f-vo-2', before: "Nous ", after: " que le Sahara algérien est unique au monde.", correct: "estimons", options: ["estimons", "marchons", "buvons", "dormons"], translationAr: "نعتبر أن الصحراء الجزائرية فريدة في العالم." },
      { id: 'f-vo-3', before: "Je ne crois pas qu'il ", after: " conscience de la richesse du patrimoine.", correct: "ait", options: ["ait", "a", "aura", "avait"], translationAr: "لا أظن أنه مدرك لغنى التراث. (Subjonctif)" },
      { id: 'f-vo-4', before: "Ils ", after: " que Tlemcen mérite son titre de capitale culturelle.", correct: "trouvent", options: ["trouvent", "courent", "chassent", "vendent"], translationAr: "يرون أن تلمسان تستحق لقبها كعاصمة ثقتفية." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'PENSER', clueAr: 'يعتقد' },
        { id: 'w2', word: 'CROIRE', clueAr: 'يظن' },
        { id: 'w3', word: 'ESTIMER', clueAr: 'يعتبر' },
        { id: 'w4', word: 'JUGER', clueAr: 'يحكم على' }
      ],
      grid: [
        ['P', 'E', 'N', 'S', 'E', 'R', 'A', 'B'],
        ['C', 'R', 'O', 'I', 'R', 'E', 'C', 'D'],
        ['E', 'S', 'T', 'I', 'M', 'E', 'R', 'E'],
        ['J', 'U', 'G', 'E', 'R', 'F', 'G', 'H'],
        ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'P']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Avoir une idée en tête sur un sujet.", clueAr: "فعل التفكير والاعتقاد", answer: "PENSER" },
      { number: 2, direction: 'down', clueFr: "Donner sa foi ou son avis.", clueAr: "فعل الظن والاعتقاد", answer: "CROIRE" },
      { number: 3, direction: 'across', clueFr: "Évaluer la valeur de quelque chose.", clueAr: "فعل التقدير والاعتبار", answer: "ESTIMER" },
      { number: 4, direction: 'down', clueFr: "Emettre un jugement d'opinion.", clueAr: "فعل الحكم بالرأي", answer: "JUGER" }
    ],
    bingo: [
      { id: 'b1', termFr: "Je pense que", clueAr: "فعل رأي في الإثبات", options: ["Indicatif", "Subjonctif", "Nom", "Lieu"], correctOption: "Indicatif" },
      { id: 'b2', termFr: "Je ne crois pas que", clueAr: "فعل رأي منفياً", options: ["Subjonctif", "Futur", "Past", "Zero"], correctOption: "Subjonctif" },
      { id: 'b3', termFr: "Estimer que", clueAr: "فعل رأي راقٍ", options: ["Verbe d'opinion", "Action", "Sport", "Chiffre"], correctOption: "Verbe d'opinion" },
      { id: 'b4', termFr: "Trouver que", clueAr: "إبداء إعجاب أو رأي", options: ["Verbe d'opinion", "Négation", "Question", "Nom"], correctOption: "Verbe d'opinion" },
      { id: 'b5', termFr: "Juger que", clueAr: "إصدار حكم رأي", options: ["Opinion", "Couleur", "Prix", "Poids"], correctOption: "Opinion" },
      { id: 'b6', termFr: "Forme affirmative", clueAr: "حالة استلزام الـ Indicatif", options: ["Regle de certitude", "Doute", "Négation", "Fin"], correctOption: "Regle de certitude" }
    ]
  },

  // 11. Proposition complétive « que » vs relative « qui/que »
  'gramm-completive-relative': {
    lessonRule: {
      title: "Règle du cours : Subordonnée complétive vs relative",
      titleAr: "قاعدة الدرس: الجملة الموصولة (Relative) والجملة المكملة (Complétive)",
      icon: "account_tree",
      ruleExplanation: "La proposition subordonnée COMPLÉTIVE complète un VERBE (ex: Je pense QUE L'ALGÉRIE EST BELLE). La proposition subordonnée RELATIVE complète un NOM appelé antécédent (ex: Le pays QUE JE VISITE est l'Algérie).",
      ruleExplanationAr: "الجملة المكملة (Complétive) تكمل فعلاً. أما الجملة الموصولة (Relative) فتكمل اسماً يسمى (Antécédent).",
      examples: [
        { fr: "Complétive : Je sais [QUE la Casbah est ancienne]. ('sais' est un verbe)", ar: "مكملة: أعلم أن القصبة قديمة. (تكمل الفعل 'أعلم')" },
        { fr: "Relative : La ville [QUE je préfère] est Oran. ('ville' est un nom)", ar: "موصولة: المدينة التي أفضلها هي وهران. (تكمل الاسم 'المدينة')" }
      ],
      importantNote: {
        title: "Test infaillible de distinction",
        titleAr: "اختبار التمييز القاطع",
        contentFr: "Regardez le mot situé juste AVANT 'que' : Si c'est un VERBE -> Complétive ! Si c'est un NOM -> Relative !",
        contentAr: "انظر للكلمة الواقعة قبل 'que' مباشرة: إذا كانت فعلاً فهي Complétive، وإذا كانت اسماً فهي Relative!",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: التمييز بين Complétive و Relative",
      simplifiedSummaryAr: "هذا الدرس الجوهري في قواعد الـ 4AM يختبر قدرتك على التفريق بين نوعين من الجمل التابعة المسبوقة بـ QUE. السر كله في الكلمة السابقة لـ QUE!",
      keyVocabularyAr: [
        { wordFr: "Un antécédent", wordAr: "الاسم الموصوف السابق للـ Relative" },
        { wordFr: "Un verbe principal", wordAr: "الفعل الرئيسي المتبوع بـ Complétive" },
        { wordFr: "Pronom relatif", wordAr: "الاسم الموصول (Qui, Que, Où)" }
      ],
      examplesAr: [
        { sentenceFr: "Le monument qu'on admire se dresse fièrement.", sentenceAr: "المعلم الذي نعجب به ينتصب بفكار." }
      ],
      memoryTipAr: "💡 احفظ القاعدة: Nom + QUE = Relative / Verbe + QUE = Complétive!"
    },
    quiz: [
      {
        id: 'q-cr-1',
        question: "Dans : « Je pense que Constantine est féerique », la proposition soulignée est :",
        questionAr: "في الجملة أعلاه، الجملة التابعة هي:",
        options: ["Une subordonnée complétive", "Une subordonnée relative", "Une proposition de cause", "Un groupe nominal isolé"],
        answerIndex: 0,
        explanation: "Elle suit le verbe 'pense', c'est donc une complétive."
      },
      {
        id: 'q-cr-2',
        question: "Dans : « Le guide montre le monument que nous visitons », la proposition est :",
        questionAr: "في الجملة أعلاه، الجملة التابعة هي:",
        options: ["Une subordonnée relative", "Une subordonnée complétive", "Une proposition de but", "Une proposition d'opposition"],
        answerIndex: 0,
        explanation: "Elle suit le nom 'monument', c'est donc une relative."
      },
      {
        id: 'q-cr-3',
        question: "Comment appelle-t-on le nom complété par une proposition relative ?",
        questionAr: "ماذا نسمي الاسم الذي تكمله الجملة الموصولة؟",
        options: ["L'antécédent", "Le verbe d'opinion", "L'adverbe", "Le pronom personnel"],
        answerIndex: 0,
        explanation: "L'antécédent est le nom placé avant le pronom relatif."
      },
      {
        id: 'q-cr-4',
        question: "Quel pronom relatif remplace un sujet dans la relative ?",
        questionAr: "أي اسم موصول يحل محل الفاعل في الجملة الموصولة؟",
        options: ["Qui", "Que", "Où", "Dont"],
        answerIndex: 0,
        explanation: "« Qui » est pronom relatif sujet (ex: L'homme qui parle)."
      }
    ],
    vraiFaux: [
      { id: 'vf-cr-1', statement: "Une complétive complète toujours un nom.", isTrue: false, explanation: "Faux ! La complétive complète un verbe." },
      { id: 'vf-cr-2', statement: "Une relative est introduite par un pronom relatif comme 'qui' ou 'que'.", isTrue: true, explanation: "Vrai ! Il reprend l'antécédent." },
      { id: 'vf-cr-3', statement: "Dans 'Je veux que tu viennes', 'que tu viennes' est une relative.", isTrue: false, explanation: "Faux ! 'Veux' est un verbe, c'est une complétive." },
      { id: 'vf-cr-4', statement: "L'antécédent est toujours situé juste après le pronom relatif.", isTrue: false, explanation: "Faux ! Il est situé AVANT le pronom relatif." }
    ],
    texteATrous: [
      { id: 'f-cr-1', before: "L'Algérie est un pays ", after: " possède des paysages extraordinaires.", correct: "qui", options: ["qui", "que", "dont", "où"], translationAr: "الجزائر بلد يمتلك مناظر خارقة للعادة." },
      { id: 'f-cr-2', before: "Je sais ", after: " la préservation de notre histoire est importante.", correct: "que", options: ["que", "qui", "où", "dont"], translationAr: "أعلم أن الحفاظ على تاريخنا مهم." },
      { id: 'f-cr-3', before: "Le musée ", after: " nous avons visité à Sétif est riche en mosaïques.", correct: "que", options: ["que", "qui", "car", "donc"], translationAr: "المتحف الذي زرناه في سطيف غني بالفسيفساء." },
      { id: 'f-cr-4', before: "Il estime ", after: " ce patrimoine doit être protégé.", correct: "que", options: ["que", "qui", "où", "si"], translationAr: "يعتبر أن هذا التراث يجب حمايته." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'RELATIVE', clueAr: 'جملة موصولة' },
        { id: 'w2', word: 'COMPLETIVE', clueAr: 'جملة مكملة' },
        { id: 'w3', word: 'ANTECEDENT', clueAr: 'اسم موصوف' },
        { id: 'w4', word: 'VERBE', clueAr: 'فعل' }
      ],
      grid: [
        ['R', 'E', 'L', 'A', 'T', 'I', 'V', 'E', 'A'],
        ['C', 'O', 'M', 'P', 'L', 'E', 'T', 'I', 'V'],
        ['A', 'N', 'T', 'E', 'C', 'E', 'D', 'E', 'N'],
        ['V', 'E', 'R', 'B', 'E', 'B', 'C', 'D', 'E'],
        ['F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Proposition qui complète un nom.", clueAr: "الجملة التي تكمل اسماً", answer: "RELATIVE" },
      { number: 2, direction: 'down', clueFr: "Proposition qui complète un verbe.", clueAr: "الجملة التي تكمل فعلاً", answer: "COMPLETIVE" },
      { number: 3, direction: 'across', clueFr: "Nom placé avant le pronom relatif.", clueAr: "الاسم الواقع قبل الاسم الموصول", answer: "ANTECEDENT" },
      { number: 4, direction: 'down', clueFr: "Mot complété par la complétive.", clueAr: "الكلمة التي تكملها Complétive", answer: "VERBE" }
    ],
    bingo: [
      { id: 'b1', termFr: "Verbe + Que", clueAr: "تركيبة الجملة المكملة", options: ["Complétive", "Relative", "Nom", "Lieu"], correctOption: "Complétive" },
      { id: 'b2', termFr: "Nom + Que", clueAr: "تركيبة الجملة الموصولة", options: ["Relative", "Complétive", "Cause", "But"], correctOption: "Relative" },
      { id: 'b3', termFr: "Antécédent", clueAr: "الاسم الذي يعود عليه الموصول", options: ["Nom précèdant Relative", "Verbe", "Chiffre", "Fin"], correctOption: "Nom précèdant Relative" },
      { id: 'b4', termFr: "Qui", clueAr: "اسم موصول للفاعل", options: ["Pronom relatif", "Adverbe", "Verbe", "Titre"], correctOption: "Pronom relatif" },
      { id: 'b5', termFr: "Je pense que...", clueAr: "مثال صريح للجملة المكملة", options: ["Complétive", "Relative", "Zero", "Date"], correctOption: "Complétive" },
      { id: 'b6', termFr: "La ville que...", clueAr: "مثال صريح للجملة الموصولة", options: ["Relative", "Complétive", "Cause", "Fin"], correctOption: "Relative" }
    ]
  },

  // 12. Rapport logique cause / conséquence
  'gramm-cause-consequence': {
    lessonRule: {
      title: "Règle du cours : La Cause et la Conséquence",
      titleAr: "قاعدة الدرس: علاقة السبب والنتيجة",
      icon: "alt_route",
      ruleExplanation: "La CAUSE indique la raison d'un fait (Pourquoi ? -> car, parce que, grâce à, à cause de). La CONSÉQUENCE indique le résultat produit (Quel résultat ? -> donc, c'est pourquoi, par conséquent, si bien que).",
      ruleExplanationAr: "السبب يعلل وقوع الفعل (car, parce que, grâce à). بينما النتيجة تبين الأثر المترتب عليه (donc, c'est pourquoi, par conséquent).",
      examples: [
        { fr: "Cause : Tlemcen attire les touristes PARCE QU'elle est riche en histoire.", ar: "سبب: تلمسان تجذب السياح لأنها غنية بالتاريخ." },
        { fr: "Conséquence : Tlemcen est riche en histoire, DONC elle attire les touristes.", ar: "نتيجة: تلمسان غنية بالتاريخ، إذن تجذب السياح." }
      ],
      importantNote: {
        title: "Grâce à vs À cause de",
        titleAr: "الفرق بين Grâce à و À cause de",
        contentFr: "« Grâce à » s'emploie pour une cause positive (bénéfique). « À cause de » s'emploie pour une cause négative (problème).",
        contentAr: "تُستعمل Grâce à للأسباب الإيجابية (بفضل)، بينما تُستعمل À cause de للأسباب السلبية (بسبب).",
        type: "difference"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: روابط السبب والنتيجة",
      simplifiedSummaryAr: "في النص الحجاجي، للتعليل نستخدم أدوات السبب (Parce que, Car, Grâce à). ولإبراز النتيجة والأثر نستخدم أدوات النتيجة (Donc, Par conséquent, C'est pourquoi).",
      keyVocabularyAr: [
        { wordFr: "La cause", wordAr: "السبب / العلة" },
        { wordFr: "La conséquence", wordAr: "النتيجة / الأثر" },
        { wordFr: "Grâce à", wordAr: "بفضل (سبب إيجابي)" },
        { wordFr: "À cause de", wordAr: "بسبب (سبب سلبي)" }
      ],
      examplesAr: [
        { sentenceFr: "Il a réussi grâce à ses efforts.", sentenceAr: "نجح بفضل مجهوداته." }
      ],
      memoryTipAr: "💡 تذكر: Parce que = السبب / Donc = النتيجة!"
    },
    quiz: [
      {
        id: 'q-cc-1',
        question: "Quel mot introduit la CAUSE dans une phrase ?",
        questionAr: "ما هي الكلمة التي تقدم السبب؟",
        options: ["Parce que", "Donc", "Par conséquent", "C'est pourquoi"],
        answerIndex: 0,
        explanation: "« Parce que » répond à la question « Pourquoi ? » et introduis la cause."
      },
      {
        id: 'q-cc-2',
        question: "Quel mot introduit la CONSÉQUENCE dans une phrase ?",
        questionAr: "ما هي الكلمة التي تقدم النتيجة؟",
        options: ["Donc", "Car", "Parce que", "Grâce à"],
        answerIndex: 0,
        explanation: "« Donc » indique le résultat logique."
      },
      {
        id: 'q-cc-3',
        question: "Pour exprimer une cause POSITIVE, on utilise :",
        questionAr: "للتعبير عن سبب إيجابي، نستخدم:",
        options: ["Grâce à", "À cause de", "Par conséquent", "Mais"],
        answerIndex: 0,
        explanation: "« Grâce à » s'emploie pour un facteur bénéfique."
      },
      {
        id: 'q-cc-4',
        question: "Dans : « Il pleut, PAR CONSÉQUENT la sortie est annulée », la 2ème proposition est :",
        questionAr: "في الجملة أعلاه، ما نوع الجملة الثانية؟",
        options: ["Une conséquence", "Une cause", "Un but", "Une opposition"],
        answerIndex: 0,
        explanation: "« Par conséquent » introduit la conséquence."
      }
    ],
    vraiFaux: [
      { id: 'vf-cc-1', statement: "« Car » et « Donc » ont exactement le même sens.", isTrue: false, explanation: "Faux ! Car exprime la cause, Donc exprime la conséquence." },
      { id: 'vf-cc-2', statement: "« À cause de la pluie » exprime un problème négatif.", isTrue: true, explanation: "Vrai ! À cause de s'emploie pour les causes négatives." },
      { id: 'vf-cc-3', statement: "« Si bien que » introduit une conséquence.", isTrue: true, explanation: "Vrai ! C'est une conjonction de conséquence." },
      { id: 'vf-cc-4', statement: "On peut utiliser 'Grâce à la maladie' sans faute de sens.", isTrue: false, explanation: "Faux ! La maladie est négative, il faut utiliser 'À cause de'." }
    ],
    texteATrous: [
      { id: 'f-cc-1', before: "Les touristes aiment l'Algérie ", after: " elle possède des paysages somptueux.", correct: "parce qu'", options: ["parce qu'", "donc", "par conséquent", "enfin"], translationAr: "السياح يحبون الجزائر لأنها تمتلك مناظر فخمة." },
      { id: 'f-cc-2', before: "Le Sahara est féerique, ", after: " de nombreux voyageurs y passent l'hiver.", correct: "c'est pourquoi", options: ["c'est pourquoi", "car", "parce que", "grâce à"], translationAr: "الصحراء ساحرة، لهذا السبب يقضي الكثيرون الشتاء فيها." },
      { id: 'f-cc-3', before: "Nous avons réussi la restauration de la Casbah ", after: " aux efforts des artisans.", correct: "grâce", options: ["grâce", "à cause", "donc", "mais"], translationAr: "نجحنا في ترميم القصبة بفضل مجهودات الحرفيين." },
      { id: 'f-cc-4', before: "Le match a été reporté ", after: " de la tempête de neige.", correct: "à cause", options: ["à cause", "grâce", "donc", "car"], translationAr: "تم تأجيل المباراة بسبب العاصفة الثلجية." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'CAUSE', clueAr: 'سبب' },
        { id: 'w2', word: 'DONC', clueAr: 'إذن (نتيجة)' },
        { id: 'w3', word: 'GRACE', clueAr: 'بفضل' },
        { id: 'w4', word: 'EFFET', clueAr: 'أثر / نتيجة' }
      ],
      grid: [
        ['C', 'A', 'U', 'S', 'E', 'A', 'B', 'C'],
        ['D', 'O', 'N', 'C', 'D', 'E', 'F', 'G'],
        ['G', 'R', 'A', 'C', 'E', 'H', 'I', 'J'],
        ['E', 'F', 'F', 'E', 'T', 'K', 'L', 'M'],
        ['N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Raison d'un événement.", clueAr: "سبب وقوع الحدث", answer: "CAUSE" },
      { number: 2, direction: 'down', clueFr: "Connecteur de conséquence en 4 lettres.", clueAr: "رابط نتيجة من 4 أسباب", answer: "DONC" },
      { number: 3, direction: 'across', clueFr: "Mot de '... à' pour cause positive.", clueAr: "كلمة بفضل الإيجابية", answer: "GRACE" },
      { number: 4, direction: 'down', clueFr: "Résultat ou conséquence d'une action.", clueAr: "أثر أو نتيجة الأكشن", answer: "EFFET" }
    ],
    bingo: [
      { id: 'b1', termFr: "Parce que", clueAr: "تقديم السبب والعلة", options: ["Cause", "Conséquence", "But", "Nom"], correctOption: "Cause" },
      { id: 'b2', termFr: "Donc", clueAr: "تقديم النتيجة والأثر", options: ["Conséquence", "Cause", "Temps", "Lieu"], correctOption: "Conséquence" },
      { id: 'b3', termFr: "Grâce à", clueAr: "سبب إيجابي نافع", options: ["Cause positive", "Problème", "Doute", "Fin"], correctOption: "Cause positive" },
      { id: 'b4', termFr: "À cause de", clueAr: "سبب سلبي مشكلة", options: ["Cause négative", "Joie", "Prix", "Chiffre"], correctOption: "Cause négative" },
      { id: 'b5', termFr: "Par conséquent", clueAr: "رابط نتيجة رسمية", options: ["Conséquence", "Origine", "Titre", "Dessin"], correctOption: "Conséquence" },
      { id: 'b6', termFr: "Car", clueAr: "مرادف لـ Parce que", options: ["Cause", "Fin", "Chiffre", "Note"], correctOption: "Cause" }
    ]
  },

  // 13. Présent de l'indicatif
  'conj-present-indicatif': {
    lessonRule: {
      title: "Règle du cours : Le Présent de l'indicatif",
      titleAr: "قاعدة الدرس: زمن المضارع (Présent de l'indicatif)",
      icon: "history_edu",
      ruleExplanation: "Le présent de l'indicatif exprime des faits actuels, des vérités générales ou des habitudes. Les terminaisons sont : 1er groupe (-e, -es, -e, -ons, -ez, -ent), 2ème groupe (-is, -is, -it, -issons, -issez, -issent).",
      ruleExplanationAr: "يعبر المضارع عن أفعال واقعة الآن أو حقائق عامة. نهايات المجموعة 1: (-e, -es, -e, -ons, -ez, -ent). والمجموعة 2: (-is, -is, -it, -issons, -issez, -issent).",
      examples: [
        { fr: "1er groupe : L'Algérie PROTÈGE (protéger) son patrimoine.", ar: "المجموعة الأولى: الجزائر تحمي تراثها." },
        { fr: "2ème groupe : Nous FINISSONS (finir) la visite du musée.", ar: "المجموعة الثانية: ننهي زيارة المتحف." }
      ],
      importantNote: {
        title: "Verbes indispensables du 3ème groupe",
        titleAr: "أهم أفعال المجموعة الثالثة",
        contentFr: "Révisez soigneusement les verbes ÊTRE (suis, es, est, sommes, êtes, sont) et AVOIR (ai, as, a, avons, avez, ont) !",
        contentAr: "احفظ جيداً تصريف فعلي الكينونة والملكية (Etre & Avoir) في المضارع.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: تصريف الأفعال في المضارع",
      simplifiedSummaryAr: "المضارع (Présent) هو زمن الحاضر الأساسي في قواعد اللغة الفرنسية للـ 4AM. احفظ نهايات المجموعة الأولى والثانية وتصريف أهم الأفعال الشائعة.",
      keyVocabularyAr: [
        { wordFr: "1er groupe (-er)", wordAr: "المجموعة الأولى" },
        { wordFr: "2ème groupe (-ir)", wordAr: "المجموعة الثانية" },
        { wordFr: "Auxiliaire Être", wordAr: "فعل الكينونة" },
        { wordFr: "Auxiliaire Avoir", wordAr: "فعل الملكية" }
      ],
      examplesAr: [
        { sentenceFr: "Les touristes admirent le coucher de soleil.", sentenceAr: "السياح يعجبون بغروب الشمس." }
      ],
      memoryTipAr: "💡 تذكر: مع Nous نضيف دائماً -ons ومع Ils/Elles نضيف -ent!"
    },
    quiz: [
      {
        id: 'q-pi-1',
        question: "Quelle est la terminaison du verbe « visiter » avec NOUS au présent ?",
        questionAr: "ما هي نهاية الفعل visiter مع الضمير NOUS في المضارع؟",
        options: ["-ons (visitons)", "-ez", "-ent", "-onses"],
        answerIndex: 0,
        explanation: "Avec Nous, les verbes du 1er groupe prennent -ons."
      },
      {
        id: 'q-pi-2',
        question: "Conjuguez le verbe « choisir » (2ème groupe) avec ILS au présent :",
        questionAr: "صرف الفعل choisir مع الضمير ILS في المضارع:",
        options: ["Choisissent", "Choisient", "Choisit", "Choisons"],
        answerIndex: 0,
        explanation: "Les verbes du 2ème groupe font -issent au pluriel."
      },
      {
        id: 'q-pi-3',
        question: "Quelle est la forme correcte du verbe ÊTRE avec NOUS au présent ?",
        questionAr: "ما هي الصياغة الصحيحة لفعل ÊTRE مع NOUS في المضارع؟",
        options: ["Sommes", "Êtes", "Sont", "Serais"],
        answerIndex: 0,
        explanation: "« Nous sommes » est la forme du présent de l'indicatif."
      },
      {
        id: 'q-pi-4',
        question: "Quelle phrase contient un verbe au présent de vérité générale ?",
        questionAr: "أي جملة تحتوي على فعل مضارع يصف حقيقة عامة؟",
        options: ["L'Algérie se situe en Afrique du Nord.", "Hier nous avons mangé.", "Demain il pleuvra.", "Si tu venais."],
        answerIndex: 0,
        explanation: "La situation géographique est une vérité permanente au présent."
      }
    ],
    vraiFaux: [
      { id: 'vf-pi-1', statement: "La terminaison de 'ils' au 1er groupe au présent est '-ons'.", isTrue: false, explanation: "Faux ! La terminaison avec 'ils' est '-ent'." },
      { id: 'vf-pi-2', statement: "« Finir » prend '-issons' avec 'nous' au présent.", isTrue: true, explanation: "Vrai ! C'est la marque du 2ème groupe." },
      { id: 'vf-pi-3', statement: "Le verbe 'avoir' fait 'nous avons' au présent.", isTrue: true, explanation: "Vrai ! Conjugaison correcte du présent." },
      { id: 'vf-pi-4', statement: "Le présent de l'indicatif ne s'utilise que pour parler du futur.", isTrue: false, explanation: "Faux ! Il s'utilise pour le présent et les vérités permanentes." }
    ],
    texteATrous: [
      { id: 'f-pi-1', before: "Les citoyens ", after: " le patrimoine culturel avec fierté.", correct: "préservent", options: ["préservent", "préservons", "préserver", "préservais"], translationAr: "المواطنون يحفظون التراث الثقافي بكل فخر." },
      { id: 'f-pi-2', before: "Nous ", after: " émerveillés par la beauté des oasis.", correct: "sommes", options: ["sommes", "sont", "êtes", "serons"], translationAr: "نحن منبهرون بجمال الواحات." },
      { id: 'f-pi-3', before: "Tu ", after: " la ville antique de Tipaza cet après-midi.", correct: "visites", options: ["visites", "visite", "visitons", "visitent"], translationAr: "أنت تزور مدينة تيبازة الأثرية هذا المساء." },
      { id: 'f-pi-4', before: "L'Algérie ", after: " d'immenses richesses naturelles.", correct: "possède", options: ["possède", "possèdent", "posséder", "possédais"], translationAr: "الجزائر تمتلك خيرات طبيعية هائلة." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'SOMMES', clueAr: 'نحن نكون (Être)' },
        { id: 'w2', word: 'AVONS', clueAr: 'نحن نملك (Avoir)' },
        { id: 'w3', word: 'FINIR', clueAr: 'ينهي (2ème groupe)' },
        { id: 'w4', word: 'VOIR', clueAr: 'يرى (3ème groupe)' }
      ],
      grid: [
        ['S', 'O', 'M', 'M', 'E', 'S', 'A', 'B'],
        ['A', 'V', 'O', 'N', 'S', 'C', 'D', 'E'],
        ['F', 'I', 'N', 'I', 'R', 'F', 'G', 'H'],
        ['V', 'O', 'I', 'R', 'I', 'J', 'K', 'L'],
        ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Verbe être avec NOUS au présent.", clueAr: "فعل الكينونة مع nous في المضارع", answer: "SOMMES" },
      { number: 2, direction: 'down', clueFr: "Verbe avoir avec NOUS au présent.", clueAr: "فعل الملكية مع nous في المضارع", answer: "AVONS" },
      { number: 3, direction: 'across', clueFr: "Verbe du 2ème groupe qui fait 'finissons'.", clueAr: "فعل يعني الإنهاء في المضارع", answer: "FINIR" },
      { number: 4, direction: 'down', clueFr: "Verbe d'action de la vue au présent.", clueAr: "فعل الرؤية بالملاحة", answer: "VOIR" }
    ],
    bingo: [
      { id: 'b1', termFr: "Nous visitons", clueAr: "تصريف 1er groupe مع nous", options: ["Présent indicatif", "Passé", "Futur", "Subjonctif"], correctOption: "Présent indicatif" },
      { id: 'b2', termFr: "Ils finissent", clueAr: "تصريف 2ème groupe مع ils", options: ["Présent indicatif", "Conditionnel", "Zero", "Nom"], correctOption: "Présent indicatif" },
      { id: 'b3', termFr: "Nous sommes", clueAr: "تصريف verbe être مع nous", options: ["Être au présent", "Avoir", "Faire", "Aller"], correctOption: "Être au présent" },
      { id: 'b4', termFr: "Nous avons", clueAr: "تصريف verbe avoir مع nous", options: ["Avoir au présent", "Être", "Pouvoir", "Devoir"], correctOption: "Avoir au présent" },
      { id: 'b5', termFr: "-ons", clueAr: "نهاية مع nous في المضارع", options: ["Terminaison Nous", "Terminaison Je", "Tu", "Il"], correctOption: "Terminaison Nous" },
      { id: 'b6', termFr: "-ent", clueAr: "نهاية مع ils في المضارع", options: ["Terminaison Ils", "Nous", "Vous", "Je"], correctOption: "Terminaison Ils" }
    ]
  },

  // 14. Présent de narration
  'conj-present-narration': {
    lessonRule: {
      title: "Règle du cours : Le Présent de narration",
      titleAr: "قاعدة الدرس: مضارع السرد والقصص التاريخية",
      icon: "menu_book",
      ruleExplanation: "Le présent de narration s'emploie dans un récit au passé pour rendre l'action soudaine, vivante et dramatique (ex: faits historiques de la Révolution algérienne, événements tragiques ou glorieux).",
      ruleExplanationAr: "يُستعمل مضارع السرد في القصص والروايات التاريخية لجعل الأحداث القديمة تبدو حية وواقعية أمام القارئ وكأنها تحدث الآن.",
      examples: [
        { fr: "En 1954, le peuple algérien SE LÈVE (présent de narration) pour conquérir sa liberté.", ar: "في عام 1954، ينتفض الشعب الجزائري لينال حريته." }
      ],
      importantNote: {
        title: "Effet stylistique",
        titleAr: "الأثر الأسلوبي والجمالي",
        contentFr: "Le présent de narration rapproche l'événement historique du lecteur comme s'il se déroulait sous ses yeux.",
        contentAr: "يجعل مضارع السرد الأحداث التاريخية قريبة جداً من القارئ وكأنه يشاهدها مباشرة.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: استخدام المضارع في السرد التاريخي",
      simplifiedSummaryAr: "عند كتابة نص تاريخي أو سردي عن أبطال ثورة التحرير المظفرة، نستخدم أفعال المضارع (Présent de narration) لإعطاء حيوية وإثارة للنص.",
      keyVocabularyAr: [
        { wordFr: "Le récit", wordAr: "السرد / القصة" },
        { wordFr: "Rendre vivant", wordAr: "جعل الأحداث حية ومشوقة" },
        { wordFr: "L'histoire", wordAr: "التاريخ والتراث" }
      ],
      examplesAr: [
        { sentenceFr: "Soudain, le héros s'élance vers le combat.", sentenceAr: "فجأة، ينطلق البطل نحو المعركة." }
      ],
      memoryTipAr: "💡 تذكر: مضارع السرد يُستعمل في تاريخ 1954 و1962 لإحياء بطولات الشهداء!"
    },
    quiz: [
      {
        id: 'q-pn-1',
        question: "Quel est le rôle du PRÉSENT DE NARRATION dans un texte historique ?",
        questionAr: "ما هو دور مضارع السرد في النص التاريخي؟",
        options: ["Rendre l'action vivante et présente pour le lecteur", "Donner des ordres stricts", "Exprimer une hésitation", "Poser des devinettes"],
        answerIndex: 0,
        explanation: "Il dramatise le récit et rend l'histoire vivante."
      },
      {
        id: 'q-pn-2',
        question: "Dans quel contexte s'emploie le présent de narration ?",
        questionAr: "في أي سياق يُستعمل مضارع السرد؟",
        options: ["Dans un récit au passé", "Dans une recette de cuisine", "Dans une publicité", "Dans un dictionnaire"],
        answerIndex: 0,
        explanation: "Il s'insère au milieu d'un récit au passé."
      },
      {
        id: 'q-pn-3',
        question: "Dans : « Le 1er Novembre 1954, la révolution éclate », le verbe 'éclate' est au :",
        questionAr: "في الجملة أعلاه، الفعل éclate يصرف في:",
        options: ["Présent de narration", "Futur simple", "Imparfait", "Conditionnel"],
        answerIndex: 0,
        explanation: "C'est un événement passé raconté au présent de narration."
      },
      {
        id: 'q-pn-4',
        question: "Le présent de narration permet d'éviter la monotonie du :",
        questionAr: "يساعد مضارع السرد على تفادي رتابة زمن:",
        options: ["Passé simple / Imparfait", "Présent de l'indicatif", "Futur", "Vocabulaire"],
        answerIndex: 0,
        explanation: "Il brise la monotonie des temps du passé."
      }
    ],
    vraiFaux: [
      { id: 'vf-pn-1', statement: "Le présent de narration sert à parler uniquement de ce qui se passe demain.", isTrue: false, explanation: "Faux ! Il raconte des faits passés au présent." },
      { id: 'vf-pn-2', statement: "Il est très utilisé dans les récits de la Révolution algérienne.", isTrue: true, explanation: "Vrai ! Pour faire revivre l'Histoire." },
      { id: 'vf-pn-3', statement: "Le présent de narration change les règles de conjugaison du présent.", isTrue: false, explanation: "Faux ! Les terminaisons restent exactement les mêmes." },
      { id: 'vf-pn-4', statement: "« Soudain le guerrier s'élance » contient un présent de narration.", isTrue: true, explanation: "Vrai ! C'est un événement soudain dans le récit." }
    ],
    texteATrous: [
      { id: 'f-pn-1', before: "En 1954, le peuple algérien ", after: " sa voix face à l'oppression.", correct: "élève", options: ["élève", "élèvera", "éleva", "élevait"], translationAr: "في عام 1954، يرفع الشعب الجزائري صوته ضد الظلم." },
      { id: 'f-pn-2', before: "Soudain, la bataille ", after: " dans la montagne de l'Aurès.", correct: "commence", options: ["commence", "commencera", "commençait", "finira"], translationAr: "فجأة، تبدأ المعركة في جبال الأوراس." },
      { id: 'f-pn-3', before: "Les martyrs ", after: " leur vie pour la patrie.", correct: "donnent", options: ["donnent", "donneront", "donnaient", "donnerai"], translationAr: "الشهداء يقدمون أرواحهم للوطن." },
      { id: 'f-pn-4', before: "Le 5 Juillet 1962, le drapeau national ", after: " dans le ciel d'Alger.", correct: "flotte", options: ["flotte", "flottera", "flottait", "flotta"], translationAr: "في 5 يوليوز 1962، يرفرف العلم الوطني في سماء الجزائر." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'NARRATION', clueAr: 'سرد قصصي' },
        { id: 'w2', word: 'RECIT', clueAr: 'قصة / حكاية' },
        { id: 'w3', word: 'HISTOIRE', clueAr: 'تاريخ' },
        { id: 'w4', word: 'VIVANT', clueAr: 'حي / مشوق' }
      ],
      grid: [
        ['N', 'A', 'R', 'R', 'A', 'T', 'I', 'O', 'N'],
        ['R', 'E', 'C', 'I', 'T', 'A', 'B', 'C', 'D'],
        ['H', 'I', 'S', 'T', 'O', 'I', 'R', 'E', 'E'],
        ['V', 'I', 'V', 'A', 'N', 'T', 'F', 'G', 'H'],
        ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Action de raconter une histoire.", clueAr: "عملية السرد والقص", answer: "NARRATION" },
      { number: 2, direction: 'down', clueFr: "Texte qui raconte des événements.", clueAr: "نص يحكي الأحداث", answer: "RECIT" },
      { number: 3, direction: 'across', clueFr: "Ensemble des événements passés d'un pays.", clueAr: "مجموعة الأحداث الماضية للوطن", answer: "HISTOIRE" },
      { number: 4, direction: 'down', clueFr: "Rendu du récit grâce au présent.", clueAr: "جعل النص حياً ومشوقاً", answer: "VIVANT" }
    ],
    bingo: [
      { id: 'b1', termFr: "Présent de narration", clueAr: "زمن السرد التاريخي", options: ["Sourd vivant", "Futur", "Commandement", "Prix"], correctOption: "Sourd vivant" },
      { id: 'b2', termFr: "1er Novembre 1954", clueAr: "حدث تاريخي مجيد", options: ["Révolution algérienne", "Voyage", "Sport", "Chanson"], correctOption: "Révolution algérienne" },
      { id: 'b3', termFr: "Soudain", clueAr: "مؤشر زمني للأحداث المفاجئة", options: ["Evénement soudain", "Fin", "Calcul", "Titre"], correctOption: "Evénement soudain" },
      { id: 'b4', termFr: "Effet vivifiant", clueAr: "هدف مضارع السرد", options: ["Effet stylistique", "Erreur", "Couleur", "Lieu"], correctOption: "Effet stylistique" },
      { id: 'b5', termFr: "5 Juillet 1962", clueAr: "عيد الاستقلال المظفر", options: ["Indépendance", "Combat", "Début", "Guerre"], correctOption: "Indépendance" },
      { id: 'b6', termFr: "Le héros avance", clueAr: "مثال على مضارع السرد", options: ["Action au présent", "Futur", "Zero", "Chiffre"], correctOption: "Action au présent" }
    ]
  }
};
