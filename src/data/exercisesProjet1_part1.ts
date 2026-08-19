import { LessonExercisesSuiteData } from './lessonExercisesGenerator';

export const EXERCISES_PROJET_1_PART1: Record<string, LessonExercisesSuiteData> = {
  // 1. Oral: Point de vue / Opinion
  'oral-point-de-vue': {
    lessonRule: {
      title: "Règle du cours : Expression du point de vue à l'oral",
      titleAr: "قاعدة الدرس: التعبير عن الرأي شفهياً",
      icon: "record_voice_over",
      ruleExplanation: "Exprimer un point de vue consiste à faire connaître son opinion personnelle sur un sujet (ex: la beauté d'un paysage algérien). On utilise des verbes d'opinion (penser, croire, trouver) ou des locutions (à mon avis, selon moi).",
      ruleExplanationAr: "التعبير عن وجهة النظر شفهياً يعني إبداء الرأي الشخصي حول موضوع ما باستخدام أفعال الرأي أو العبارات التمهيدية.",
      examples: [
        { fr: "À MON AVIS, Tlemcen est la plus belle ville historique d'Algérie.", ar: "في رأيي، تلمسان هي أجمل مدينة تاريخية في الجزائر." },
        { fr: "JE TROUVE QUE le Sahara algérien est d'une beauté féerique.", ar: "أجد أن الصحراء الجزائرية ذات جمال ساحر." }
      ],
      importantNote: {
        title: "Conseil d'expression orale",
        titleAr: "نصيحة للتعبير الشفهي",
        contentFr: "Utilisez une intonation claire et affirmative lorsque vous présentez votre point de vue à l'oral.",
        contentAr: "استخدم نبرة صوت واضحة ومؤكدة عند تقديم رأيك شفهياً أمام الزملاء.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: التعبير عن وجهة النظر شفهياً",
      simplifiedSummaryAr: "في التعبير الشفهي، لكي تقنع المستمع برأيك حول معلم أو منطقة في الجزائر، يجب أن تبدأ بعبارة تمهيدية تعبر عن وجهة نظرك الشخصية مثل (Selon moi, À mon avis, Je pense que).",
      keyVocabularyAr: [
        { wordFr: "Selon moi", wordAr: "حسب رأيي" },
        { wordFr: "À mon avis", wordAr: "في رأيي" },
        { wordFr: "Je pense que", wordAr: "أعتقد أن" },
        { wordFr: "D'après moi", wordAr: "وفقاً لرأيي" }
      ],
      examplesAr: [
        { sentenceFr: "D'après moi, Taghit est le joyau du désert.", sentenceAr: "وفقاً لرأيي، تاغيت هي جوهرة الصحراء." }
      ],
      memoryTipAr: "💡 احفظ العبارة: (À mon avis + nom/phrase) لتبدأ بها إجابتك الشفهية دائماً!"
    },
    quiz: [
      {
        id: 'q-op-1',
        question: "Quelle expression permet d'introduire un point de vue personnel à l'oral ?",
        questionAr: "أي عبارة تُستعمل لتقديم وجهة نظر شخصية شفهياً؟",
        options: ["Selon moi", "Parce que", "Ensuite", "Par conséquent"],
        answerIndex: 0,
        explanation: "« Selon moi » est une locution d'opinion employée pour exprimer son avis."
      },
      {
        id: 'q-op-2',
        question: "Dans la phrase : « Je trouve que la Casbah est magnifique », quel est le verbe d'opinion ?",
        questionAr: "في الجملة أعلاه، ما هو فعل الرأي؟",
        options: ["Trouve", "Est", "Casbah", "Magnifique"],
        answerIndex: 0,
        explanation: "« Trouver que » est un verbe d'opinion exprimant un jugement personnel."
      },
      {
        id: 'q-op-3',
        question: "Pour exprimer un point de vue sur le patrimoine algérien, on dit :",
        questionAr: "التعبير عن رأي حول التراث الجزائري نقول:",
        options: ["À mon avis, ce patrimoine est unique.", "D'abord il faut manger.", "Car la météo est belle.", "Enfin nous sommes arrivés."],
        answerIndex: 0,
        explanation: "« À mon avis » introduit correctement l'opinion sur le patrimoine."
      },
      {
        id: 'q-op-4',
        question: "Un point de vue (thèse) se situe généralement :",
        questionAr: "أين تقع أطروحة/رأي الكاتب عادةً؟",
        options: ["Au début de l'argumentaire", "À la toute fin seulement", "Dans les exemples", "Dans la conclusion uniquement"],
        answerIndex: 0,
        explanation: "Le point de vue est annoncé au début pour orienter tout le discours."
      }
    ],
    vraiFaux: [
      { id: 'vf-op-1', statement: "« À mon avis » introduit une cause et non un point de vue.", isTrue: false, explanation: "Faux ! « À mon avis » introduit un point de vue (opinion)." },
      { id: 'vf-op-2', statement: "Exprimer une opinion à l'oral nécessite l'emploi d'indices d'énonciation personnelle (je, mon avis).", isTrue: true, explanation: "Vrai ! La 1ère personne marque la présence de l'locuteur." },
      { id: 'vf-op-3', statement: "« Je pense que Tipaza est féerique » exprime une certitude scientifique absolue.", isTrue: false, explanation: "Faux ! C'est un jugement d'appréciation personnelle." },
      { id: 'vf-op-4', statement: "On peut utiliser le verbe « estimer que » pour donner son opinion.", isTrue: true, explanation: "Vrai ! « Estimer que » est un verbe d'opinion très élégant." }
    ],
    texteATrous: [
      { id: 'f-op-1', before: "« ", after: ", les ruines de Timgad témoignent de l'histoire algérienne. »", correct: "À mon avis", options: ["À mon avis", "Donc", "Parce que", "Enfin"], translationAr: "في رأيي، آثار تيمغاد تشهد على تاريخ الجزائر." },
      { id: 'f-op-2', before: "Je ", after: " que le désert de Djanet offre les plus beaux paysages.", correct: "pense", options: ["pense", "mange", "cours", "lit"], translationAr: "أعتقد أن صحراء جانت تقدم أجمل المناظر." },
      { id: 'f-op-3', before: "Selon ", after: ", la préservation de nos monuments est primordiale.", correct: "moi", options: ["moi", "donc", "car", "si"], translationAr: "حسب رأيي، الحفاظ على معالمنا أمر أساسي." },
      { id: 'f-op-4', before: "Nous ", after: " que l'Algérie possède un patrimoine exceptionnel.", correct: "estimons", options: ["estimons", "marchons", "chassons", "regardons"], translationAr: "نعتبر أن الجزائر تمتلك تراثاً استثنائياً." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'OPINION', clueAr: 'رأي / أطروحة' },
        { id: 'w2', word: 'AVIS', clueAr: 'وجهة نظر' },
        { id: 'w3', word: 'THESE', clueAr: 'أطروحة' },
        { id: 'w4', word: 'PENSER', clueAr: 'يعتقد / يظن' }
      ],
      grid: [
        ['O', 'P', 'I', 'N', 'I', 'O', 'N', 'A'],
        ['X', 'A', 'V', 'I', 'S', 'Z', 'B', 'V'],
        ['T', 'H', 'E', 'S', 'E', 'R', 'T', 'I'],
        ['P', 'E', 'N', 'S', 'E', 'R', 'Y', 'S'],
        ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R'],
        ['S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
        ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'P']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Avis personnel exprimé sur un sujet.", clueAr: "رأي شخصي حول موضوع ما", answer: "OPINION" },
      { number: 2, direction: 'down', clueFr: "Synonyme d'opinion (À mon ...).", clueAr: "مرادف كلمة رأي (في رأيي)", answer: "AVIS" },
      { number: 3, direction: 'across', clueFr: "Idée ou position défendue par l'auteur.", clueAr: "الأطروحة أو الفكرة المدافَع عنها", answer: "THESE" },
      { number: 4, direction: 'down', clueFr: "Verbe d'opinion commençant par P.", clueAr: "فعل رأي يبدأ بحرف P", answer: "PENSER" }
    ],
    bingo: [
      { id: 'b1', termFr: "Selon moi", clueAr: "عبارة تسبق الرأي الشخصي", options: ["Opinion", "Cause", "Conclusion", "Exemple"], correctOption: "Opinion" },
      { id: 'b2', termFr: "Je trouve que", clueAr: "فعل يدل على وجهة النظر", options: ["Verbe d'opinion", "Verbe d'action", "Connecteur", "Adverbe"], correctOption: "Verbe d'opinion" },
      { id: 'b3', termFr: "À mon avis", clueAr: "مرادف لـ Selon moi", options: ["Opinion", "Conséquence", "But", "Opposition"], correctOption: "Opinion" },
      { id: 'b4', termFr: "La thèse", clueAr: "الفكرة الأساسية المدافع عنها", options: ["Point de vue", "Argument 2", "Exemple", "Réfutation"], correctOption: "Point de vue" },
      { id: 'b5', termFr: "D'après moi", clueAr: "تعبير عن الرأي", options: ["Expression d'opinion", "Cause", "Temps", "Lieu"], correctOption: "Expression d'opinion" },
      { id: 'b6', termFr: "Je crois que", clueAr: "فعل يعبر عن الاعتقاد", options: ["Opinion", "Ordre", "Interdiction", "Condition"], correctOption: "Opinion" }
    ]
  },

  // 2. Oral: Arguments
  'oral-arguments': {
    lessonRule: {
      title: "Règle du cours : Produire un argument à l'oral",
      titleAr: "قاعدة الدرس: تقديم حجة شفهية",
      icon: "campaign",
      ruleExplanation: "Un ARGUMENT est une preuve ou une raison logique qui sert à justifier son point de vue. Il est souvent suivi d'un exemple concret (monument, fait historique) pour convaincre l'auditeur.",
      ruleExplanationAr: "الحجة هي دليل منطقي يُستعمل لتعليل وجهة النظر، وتُدعم بمثال واقعي لإقناع المستمع.",
      examples: [
        { fr: "L'Algérie est une destination touristique riche CAR elle possède un patrimoine varié.", ar: "الجزائر وجهة سياحية غنية لأنها تمتلك تراثاً متنوّعاً." },
        { fr: "PAR EXEMPLE, la ville de Constantine est célèbre pour ses ponts suspendus.", ar: "على سبيل المثال، مدينة قسنطينة مشهورة بجسورها المعلقة." }
      ],
      importantNote: {
        title: "Lien Argument-Exemple",
        titleAr: "الربط بين الحجة والمثال",
        contentFr: "Un argument reste abstrait s'il n'est pas illustré par un exemple précis (ex: Par exemple / Comme).",
        contentAr: "تبقى الحجة مجردة ما لم تُدعم بمثال توضيحي دقيق.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: دعم الرأي بحجج وأمثلة شفهية",
      simplifiedSummaryAr: "بعد إبداء رأيك، يجب إقناع المستمع عبر إعطاء حجج منطقية (Arguments) مدعمة بأمثلة واقعية عن مدن الجزائر ومناظرها (Exemples).",
      keyVocabularyAr: [
        { wordFr: "Un argument", wordAr: "حجة / دليل" },
        { wordFr: "Un exemple", wordAr: "مثال توضيحي" },
        { wordFr: "Par exemple", wordAr: "على سبيل المثال" },
        { wordFr: "Car / Parce que", wordAr: "لأن / حيث أن" }
      ],
      examplesAr: [
        { sentenceFr: "Djanet est magnifique car ses gravures rupestres sont millénaires.", sentenceAr: "جانت رائعة لأن نقوشها الصخرية تعود لآلاف السنين." }
      ],
      memoryTipAr: "💡 المعادلة الذهبية: Opinion + Argument (Car...) + Exemple (Par exemple...) = إقناع تام!"
    },
    quiz: [
      {
        id: 'q-arg-1',
        question: "À quoi sert un ARGUMENT dans un discours oral ?",
        questionAr: "ما هي وظيفة الحجة في الخطاب الشفهي؟",
        options: ["À justifier et prouver un point de vue", "À raconter une poésie sans lien", "À poser des questions seulement", "À saluer l'auditoire"],
        answerIndex: 0,
        explanation: "L'argument apporte la preuve logique pour soutenir la thèse."
      },
      {
        id: 'q-arg-2',
        question: "Quel mot introduit un EXEMPLE concret ?",
        questionAr: "أي كلمة تُستعمل لتكشف عن مثال توضيحي؟",
        options: ["Par exemple", "Parce que", "Donc", "Mais"],
        answerIndex: 0,
        explanation: "« Par exemple » annonce une illustration concrète."
      },
      {
        id: 'q-arg-3',
        question: "Identifiez l'argument dans : « Visiter Oran est enrichissant CAR la ville offre une culture vibrante ».",
        questionAr: "حدد الحجة في الجملة أعلاه:",
        options: ["la ville offre une culture vibrante", "Visiter Oran", "est enrichissant", "Oran"],
        answerIndex: 0,
        explanation: "La raison qui justifie l'intérêt de la visite constitue l'argument."
      },
      {
        id: 'q-arg-4',
        question: "Un bon argumentaire oral doit être :",
        questionAr: "الخطاب الحجاجي الشفهي الناجح يجب أن يكون:",
        options: ["Clair, logique et illustré", "Très rapide et incompréhensible", "Sans aucune explication", "Uniquement composé d'insultes"],
        answerIndex: 0,
        explanation: "La clarté et la logique sont indispensables pour convaincre."
      }
    ],
    vraiFaux: [
      { id: 'vf-arg-1', statement: "Un argument sert à contredire sans aucune preuve.", isTrue: false, explanation: "Faux ! L'argument s'appuie sur des faits et de la logique." },
      { id: 'vf-arg-2', statement: "L'exemple permet de rendre l'argument plus concret pour l'auditeur.", isTrue: true, explanation: "Vrai ! L'exemple illustre la théorie." },
      { id: 'vf-arg-3', statement: "« Car » permet de relier une opinion à son argument.", isTrue: true, explanation: "Vrai ! Car introduit la justification." },
      { id: 'vf-arg-4', statement: "Il est inutile de donner des exemples quand on argumente à l'oral.", isTrue: false, explanation: "Faux ! L'exemple renforce la conviction." }
    ],
    texteATrous: [
      { id: 'f-arg-1', before: "Le tourisme saharien est attrayant ", after: " il offre une sérénité unique.", correct: "car", options: ["car", "donc", "mais", "enfin"], translationAr: "السياحة الصحراوية جذابة لأنها توفر سكينة فريدة." },
      { id: 'f-arg-2', before: "L'Algérie possède des monuments historiques, ", after: " la basilique Notre-Dame d'Afrique.", correct: "par exemple", options: ["par exemple", "parce que", "donc", "mais"], translationAr: "الجزائر تمتلك معالم تاريخية، على سبيل المثال كنيسة السيدة الأفريقية." },
      { id: 'f-arg-3', before: "Cet artisanat est précieux ", after: " il préserve notre identité.", correct: "parce qu'", options: ["parce qu'", "donc", "enfin", "mais"], translationAr: "هذه الحرف اليدوية قيمة لأنها تحفظ هويتنا." },
      { id: 'f-arg-4', before: "Chaque citoyen doit protéger la nature ", after: " elle est notre source de vie.", correct: "puisque", options: ["puisque", "donc", "ainsi", "alors"], translationAr: "على كل مواطن حماية الطبيعة بما أنها مصدر حياتنا." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'ARGUMENT', clueAr: 'حجة' },
        { id: 'w2', word: 'EXEMPLE', clueAr: 'مثال' },
        { id: 'w3', word: 'PREUVE', clueAr: 'دليل / إثبات' },
        { id: 'w4', word: 'RAISON', clueAr: 'سبب / تعليل' }
      ],
      grid: [
        ['A', 'R', 'G', 'U', 'M', 'E', 'N', 'T'],
        ['E', 'X', 'E', 'M', 'P', 'L', 'E', 'O'],
        ['P', 'R', 'E', 'U', 'V', 'E', 'S', 'P'],
        ['R', 'A', 'I', 'S', 'O', 'N', 'Z', 'I'],
        ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'N'],
        ['S', 'T', 'U', 'V', 'W', 'X', 'Y', 'I'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'O'],
        ['I', 'J', 'K', 'L', 'M', 'N', 'O', 'N']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Raison logique qui soutient une thèse.", clueAr: "دليل منطقي يدعم الأطروحة", answer: "ARGUMENT" },
      { number: 2, direction: 'down', clueFr: "Illustration concrète d'un argument.", clueAr: "توضيح واقعي للحجة", answer: "EXEMPLE" },
      { number: 3, direction: 'across', clueFr: "Fait concret servant de démonstration.", clueAr: "إثبات واقعي", answer: "PREUVE" },
      { number: 4, direction: 'down', clueFr: "Faculté de penser ou explication logique.", clueAr: "سبب أو تعليل", answer: "RAISON" }
    ],
    bingo: [
      { id: 'b1', termFr: "Car", clueAr: "أداة تعليل ترتبط بالحجة", options: ["Justification", "Conclusion", "Nom", "Lieu"], correctOption: "Justification" },
      { id: 'b2', termFr: "Par exemple", clueAr: "عبارة تقدم أمثلة", options: ["Exemple", "Cause", "Thèse", "Fin"], correctOption: "Exemple" },
      { id: 'b3', termFr: "Un argument", clueAr: "دليل لإقناع المستمع", options: ["Preuve", "Décoration", "Question", "Titre"], correctOption: "Preuve" },
      { id: 'b4', termFr: "Prouver", clueAr: "فعل يعني تقديم الدليل", options: ["Argumenter", "Dormir", "Manger", "Dessiner"], correctOption: "Argumenter" },
      { id: 'b5', termFr: "Comme", clueAr: "أداة تشبيه أو إعطاء مثال", options: ["Exemple", "Opposition", "Temps", "Négation"], correctOption: "Exemple" },
      { id: 'b6', termFr: "Convaincre", clueAr: "هدف إعطاء الحجج شفهياً", options: ["Persuader", "Chanter", "Ignorer", "Pleurer"], correctOption: "Persuader" }
    ]
  },

  // 3. Oral: Conclusion
  'oral-conclusion': {
    lessonRule: {
      title: "Règle du cours : Clore un argumentaire à l'oral",
      titleAr: "قاعدة الدرس: خاتمة الخطاب الحجاجي شفهياً",
      icon: "task_alt",
      ruleExplanation: "La CONCLUSION récapitule le point de vue et reformule la thèse principale. On l'introduit par des connecteurs de conclusion (En somme, En conclusion, Pour conclure, Ainsi).",
      ruleExplanationAr: "تنسجم الخاتمة مع الأطروحة وتلخص الفكرة الأساسية. نستخدم أدوات الخاتمة مثل: En somme, Pour conclure, Ainsi.",
      examples: [
        { fr: "EN SOMME, l'Algérie est un pays aux mille richesses qu'il faut absolument visiter.", ar: "خلاصة القول، الجزائر بلد بآلاف الخيرات يجب زيارته بالتأكيد." },
        { fr: "POUR CONCLURE, préserver la Casbah est un devoir national.", ar: "ختاماً، الحفاظ على القصبة واجب وطني." }
      ],
      importantNote: {
        title: "Structure du résumé oral",
        titleAr: "هيكلة الملخص الشفهي",
        contentFr: "La conclusion ne doit pas apporter de nouveaux arguments mais synthétiser ceux déjà présentés.",
        contentAr: "لا ينبغي أن تحتوي الخاتمة على حجج جديدة، بل تلخص فقط ما تم ذكره.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: إنهاء وحسم الخطاب الحجاجي",
      simplifiedSummaryAr: "في نهاية كلمتك الشفهية، يجب إغلاق التعبير بعبارة خاتمة تؤكد فيها مجدداً على رأيك وتدعو المستمعين لتبني وجهة نظرك.",
      keyVocabularyAr: [
        { wordFr: "En conclusion", wordAr: "في الخاتمة" },
        { wordFr: "En somme", wordAr: "خلاصة القول" },
        { wordFr: "Pour conclure", wordAr: "ختاماً / للإنهاء" },
        { wordFr: "Ainsi", wordAr: "وهكذا" }
      ],
      examplesAr: [
        { sentenceFr: "Ainsi, visiter le Hoggar reste une expérience inoubliable.", sentenceAr: "وهكذا، تبقى زيارة الهقار تجربة لا تُنسى." }
      ],
      memoryTipAr: "💡 تذكر: العبارة (En somme, ...) تمنح خاتمتك انطباعاً رسمياً وراقياً جداً!"
    },
    quiz: [
      {
        id: 'q-conc-1',
        question: "Quel connecteur sert à introduire la conclusion d'un discours ?",
        questionAr: "أي رابط يُستعمل لإدخال خاتمة الخطاب؟",
        options: ["En somme", "D'abord", "Car", "Par exemple"],
        answerIndex: 0,
        explanation: "« En somme » résume l'ensemble et annonce la conclusion."
      },
      {
        id: 'q-conc-2',
        question: "Que fait-on dans la conclusion d'un argumentaire ?",
        questionAr: "ماذا نفعل في خاتمة النص الحجاجي؟",
        options: ["On réaffirme la thèse initiale", "On pose une nouvelle question hors sujet", "On commence à donner la première hüt", "On annule ce qu'on a dit"],
        answerIndex: 0,
        explanation: "La conclusion confirme le point de vue exprimé au départ."
      },
      {
        id: 'q-conc-3',
        question: "La phrase « Pour conclure, préserver nos monuments est essentiel » est :",
        questionAr: "الجملة أعلاه تمثل:",
        options: ["Une conclusion d'argumentaire", "Un premier argument", "Un exemple isolé", "Une introduction"],
        answerIndex: 0,
        explanation: "L'expression « Pour conclure » indique clairement la fin du discours."
      },
      {
        id: 'q-conc-4',
        question: "Peut-on ajouter un nouvel argument dans la conclusion ?",
        questionAr: "هل يمكن إضافة حجة جديدة في الخاتمة؟",
        options: ["Non, la conclusion synthétise seulement", "Oui, autant qu'on veut", "Seulement si on a oublié", "Oui, c'est obligatoire"],
        answerIndex: 0,
        explanation: "Non, la conclusion ferme le débat sans ouvrir de nouvelles preuves."
      }
    ],
    vraiFaux: [
      { id: 'vf-conc-1', statement: "« D'abord » sert à clore un argumentaire oral.", isTrue: false, explanation: "Faux ! « D'abord » sert à commencer le premier argument." },
      { id: 'vf-conc-2', statement: "« Ainsi » peut être utilisé pour annoncer la conclusion.", isTrue: true, explanation: "Vrai ! « Ainsi » exprime la déduction finale." },
      { id: 'vf-conc-3', statement: "La conclusion doit contredire l'opinion formulée au début.", isTrue: false, explanation: "Faux ! Elle doit au contraire la réaffirmer." },
      { id: 'vf-conc-4', statement: "« Pour conclure » est une locution verbale de fin de discours.", isTrue: true, explanation: "Vrai ! Elle signale la clôture de la prise de parole." }
    ],
    texteATrous: [
      { id: 'f-conc-1', before: "« ", after: ", notre patrimoine culturel mérite toute notre attention. »", correct: "En somme", options: ["En somme", "D'abord", "Parce que", "Car"], translationAr: "خلاصة القول، تراثنا الثقافي يستحق كل اهتمامنا." },
      { id: 'f-conc-2', before: "« ", after: ", je vous invite à découvrir la beauté de nos oasis. »", correct: "Pour conclure", options: ["Pour conclure", "Ensuite", "Mais", "Car"], translationAr: "ختاماً، أدعوكم لاكتشاف جمال واحاتنا." },
      { id: 'f-conc-3', before: "« ", after: ", l'Algérie reste un bijou méditerranéen. »", correct: "Ainsi", options: ["Ainsi", "Car", "Parce que", "D'abord"], translationAr: "وهكذا، تبقى الجزائر جوهرة متوسطية." },
      { id: 'f-conc-4', before: "« ", after: ", protégeons nos sites archéologiques. »", correct: "En conclusion", options: ["En conclusion", "Mais", "Pourtant", "D'abord"], translationAr: "في الخاتمة، لنحمِ مواقعنا الأثرية." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'CONCLUSION', clueAr: 'خاتمة' },
        { id: 'w2', word: 'FINALE', clueAr: 'نهائية' },
        { id: 'w3', word: 'BILAN', clueAr: 'حصيلة / خلاصة' },
        { id: 'w4', word: 'SOMME', clueAr: 'مجموع / خلاصة' }
      ],
      grid: [
        ['C', 'O', 'N', 'C', 'L', 'U', 'S', 'I', 'O', 'N'],
        ['F', 'I', 'N', 'A', 'L', 'E', 'X', 'Y', 'Z', 'A'],
        ['B', 'I', 'L', 'A', 'N', 'Q', 'R', 'S', 'T', 'B'],
        ['S', 'O', 'M', 'M', 'E', 'U', 'V', 'W', 'X', 'C'],
        ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'D'],
        ['T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'A', 'B', 'E']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Dernière partie d'un texte argumentatif.", clueAr: "الجزء الاخير من النص الحجاجي", answer: "CONCLUSION" },
      { number: 2, direction: 'down', clueFr: "Résultat final ou synthèse (Faire le ...).", clueAr: "حصيلة أو ملخص", answer: "BILAN" },
      { number: 3, direction: 'across', clueFr: "Mot associé à 'En ...' pour conclure.", clueAr: "كلمة ترتبط بـ En ... للخاتمة", answer: "SOMME" },
      { number: 4, direction: 'down', clueFr: "Qui intervient à la fin (Etape ...).", clueAr: "نهائي / في الأخير", answer: "FINALE" }
    ],
    bingo: [
      { id: 'b1', termFr: "En somme", clueAr: "رابط لحسم الخاتمة", options: ["Conclusion", "Début", "Argument", "Exemple"], correctOption: "Conclusion" },
      { id: 'b2', termFr: "Pour conclure", clueAr: "عبارة إنهاء الكلام", options: ["Conclusion", "Cause", "But", "Temps"], correctOption: "Conclusion" },
      { id: 'b3', termFr: "Ainsi", clueAr: "رابط استنتاج نهائي", options: ["Conclusion", "Hypothèse", "Lieu", "Négation"], correctOption: "Conclusion" },
      { id: 'b4', termFr: "En conclusion", clueAr: "مرادف صريح لـ Pour conclure", options: ["Conclusion", "Première étape", "Question", "Nom"], correctOption: "Conclusion" },
      { id: 'b5', termFr: "Synthèse", clueAr: "ملخص الأفكار في النهاية", options: ["Résumé final", "Chiffre", "Détail", "Icone"], correctOption: "Résumé final" },
      { id: 'b6', termFr: "Confirmer la thèse", clueAr: "هدف الخاتمة في الحجاج", options: ["Objectif de la conclusion", "Erreur", "Option 3", "Option 4"], correctOption: "Objectif de la conclusion" }
    ]
  },

  // 4. Écrit: Point de vue / Opinion
  'ecrit-point-de-vue': {
    lessonRule: {
      title: "Règle du cours : Rédiger un point de vue à l'écrit",
      titleAr: "قاعدة الدرس: صياغة وجهة النظر كتابياً",
      icon: "edit_note",
      ruleExplanation: "À l'écrit, le point de vue (thèse) se place généralement dans la partie introductive du texte. On formule clairement sa prise de position sur le thème abordé.",
      ruleExplanationAr: "في التعبير الكتابي، يوضع رأي الكاتب عادةً في المقدمة، ويتم صياغته بوضوح تحديداً للموقف.",
      examples: [
        { fr: "L'Algérie, par la diversité de ses paysages, est indéniablement un joyau méditerranéen.", ar: "الجزائر، بتنوع مناظرها، هي حقاً جوهرة متوسطية." }
      ],
      importantNote: {
        title: "Emplacement dans l'introduction",
        titleAr: "موقع الأطروحة في المقدمة",
        contentFr: "L'introduction comporte : 1) La présentation du thème, 2) L'énoncé de la thèse (point de vue).",
        contentAr: "تتكون المقدمة من: 1) تمهيد الموضوع، 2) صياغة الأطروحة (الرأي).",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: كتابة أطروحة النص الحجاجي",
      simplifiedSummaryAr: "لكتابة فقرة مقدمة في التعبير الكتابي، ابدأ بتمهيد عام حول المعلم التاريخي أو المدينة ثم اعرض أطروحتك بعبارة إيجابية مؤكدة.",
      keyVocabularyAr: [
        { wordFr: "La thèse", wordAr: "الأطروحة / الفكرة المدافع عنها" },
        { wordFr: "L'introduction", wordAr: "المقدمة" },
        { wordFr: "Indéniablement", wordAr: "لا شك فيه / يقيناً" }
      ],
      examplesAr: [
        { sentenceFr: "La ville de Jijel est sans doute la perle de la côte orientale.", sentenceAr: "مدينة جيجل دون شك هي لؤلؤة الساحل الشرقي." }
      ],
      memoryTipAr: "💡 نصيحة: تجنب التردد في المقدمة، واجعل فكرتك صريحة وواضحة!"
    },
    quiz: [
      {
        id: 'q-epv-1',
        question: "Où doit-on formuler son point de vue dans un texte argumentatif écrit ?",
        questionAr: "أين نكتب أطروحة ورأي الكاتب في النص الحجاجي؟",
        options: ["Dans l'introduction", "Dans le dernier argument", "Dans la liste des exemples", "En marge du texte"],
        answerIndex: 0,
        explanation: "Le point de vue est énoncé dès l'introduction."
      },
      {
        id: 'q-epv-2',
        question: "Quelle phrase constitue une thèse bien formulée sur la Casbah ?",
        questionAr: "أي جملة تمثل أطروحة مصاغة بشكل ممتاز حول القصبة؟",
        options: ["La Casbah d'Alger est un trésor architectural précieux.", "La Casbah a des rues.", "Aujourd'hui il fait beau à la Casbah.", "La Casbah est fermée."],
        answerIndex: 0,
        explanation: "Elle exprime un jugement valorisant et clair sur la valeur du monument."
      },
      {
        id: 'q-epv-3',
        question: "Quel adjectif valorisant soutient la thèse de la beauté du Sahara ?",
        questionAr: "أي صفة إيجابية تدعم أطروحة جمال الصحراء؟",
        options: ["Fascinant", "Ordinaire", "Inutile", "Bruyant"],
        answerIndex: 0,
        explanation: "« Fascinant » apporte une forte valeur élogieuse à la thèse."
      },
      {
        id: 'q-epv-4',
        question: "La thèse exprime :",
        questionAr: "الأطروحة تعبر عن:",
        options: ["La position défendue par l'auteur", "Un chiffre purement mathématique", "La date de naissance de l'auteur", "Une liste de courses"],
        answerIndex: 0,
        explanation: "La thèse est la position ou opinion que l'auteur cherche à faire accepter."
      }
    ],
    vraiFaux: [
      { id: 'vf-epv-1', statement: "La thèse écrite est toujours placée dans la conclusion.", isTrue: false, explanation: "Faux ! Elle s'énonce dans l'introduction." },
      { id: 'vf-epv-2', statement: "Une thèse doit être claire et compréhensible dès la première lecture.", isTrue: true, explanation: "Vrai ! La clarté guide le lecteur." },
      { id: 'vf-epv-3', statement: "L'introduction ne contient jamais le thème du texte.", isTrue: false, explanation: "Faux ! Le thème y est présenté avant la thèse." },
      { id: 'vf-epv-4', statement: "Un texte argumentatif vise à convaincre le lecteur de sa thèse.", isTrue: true, explanation: "Vrai ! C'est la visée argumentative fondamentale." }
    ],
    texteATrous: [
      { id: 'f-epv-1', before: "Dans l'introduction, l'auteur énonce sa ", after: " pour orienter son texte.", correct: "thèse", options: ["thèse", "conclusion", "table", "carte"], translationAr: "في المقدمة، يصيغ الكاتب أطروحته لتوجيه نصه." },
      { id: 'f-epv-2', before: "Ghardaïa est ", after: " une cité au patrimoine architectural unique.", correct: "indéniablement", options: ["indéniablement", "jamais", "malheureuse", "rarement"], translationAr: "غرداية بلا شك هي مدينة ذات تراث معماري فريد." },
      { id: 'f-epv-3', before: "Il faut ", after: " le point de vue dès les premières lignes.", correct: "présenter", options: ["présenter", "effacer", "cacher", "ignorer"], translationAr: "يجب تقديم وجهة النظر منذ الأسطر الأولى." },
      { id: 'f-epv-4', before: "L'Algérie offre des paysages ", after: " qui émerveillent les visiteurs.", correct: "sublimes", options: ["sublimes", "moches", "vides", "tristes"], translationAr: "الجزائر تقدم مناظر خلابة تبهر الزوار." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'THESE', clueAr: 'أطروحة' },
        { id: 'w2', word: 'INTRO', clueAr: 'مقدمة' },
        { id: 'w3', word: 'SUJET', clueAr: 'موضوع' },
        { id: 'w4', word: 'ECRIT', clueAr: 'كتابي' }
      ],
      grid: [
        ['T', 'H', 'E', 'S', 'E', 'A', 'B', 'C'],
        ['I', 'N', 'T', 'R', 'O', 'D', 'E', 'F'],
        ['S', 'U', 'J', 'E', 'T', 'G', 'H', 'I'],
        ['E', 'C', 'R', 'I', 'T', 'J', 'K', 'L'],
        ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'],
        ['U', 'V', 'W', 'X', 'Y', 'Z', 'A', 'B']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Opinion principale défendue par l'auteur.", clueAr: "الأطروحة المدافَع عنها", answer: "THESE" },
      { number: 2, direction: 'down', clueFr: "Début du texte argumentatif.", clueAr: "بداية النص الحجاجي", answer: "INTRO" },
      { number: 3, direction: 'across', clueFr: "Thème général dont on parle.", clueAr: "موضوع النص", answer: "SUJET" },
      { number: 4, direction: 'down', clueFr: "S'oppose à l'oral.", clueAr: "عكس التعبير الشفهي", answer: "ECRIT" }
    ],
    bingo: [
      { id: 'b1', termFr: "La thèse", clueAr: "الرأي المدافع عنه كتابياً", options: ["Point de vue", "Fin", "Chiffre", "Titre"], correctOption: "Point de vue" },
      { id: 'b2', termFr: "Introduction", clueAr: "مكان إعلان الأطروحة", options: ["Début du texte", "Fin", "Middle", "Notes"], correctOption: "Début du texte" },
      { id: 'b3', termFr: "Convaincre", clueAr: "هدف الكاتب من إعلان رأيه", options: ["Objectif", "Erreur", "Jeu", "Chanson"], correctOption: "Objectif" },
      { id: 'b4', termFr: "Indéniablement", clueAr: "مؤشر تأكيد الأطروحة", options: ["Certitude", "Doute", "Lieu", "Date"], correctOption: "Certitude" },
      { id: 'b5', termFr: "Thème", clueAr: "الموضوع العام للتعبير", options: ["Sujet aborde", "Image", "Auteur", "Page"], correctOption: "Sujet aborde" },
      { id: 'b6', termFr: "Joyau", clueAr: "صفة تشبيهية راقية في الأطروحة", options: ["Trésor", "Pierre", "Arbre", "Mer"], correctOption: "Trésor" }
    ]
  },

  // 5. Écrit: Arguments
  'ecrit-arguments': {
    lessonRule: {
      title: "Règle du cours : Structurer les arguments à l'écrit",
      titleAr: "قاعدة الدرس: ترتيب وتنظيم الحجج كتابياً",
      icon: "article",
      ruleExplanation: "Dans le développement d'un texte écrit, chaque argument fait l'objet d'un paragraphe distinct. On utilise des connecteurs d'énumération (D'abord, Ensuite, Enfin) pour marquer la progression.",
      ruleExplanationAr: "في العرض الكتابي، تُخصص لكل حجة فقرة مستقلة وتُربط بروابط التعداد (D'abord, Ensuite, Enfin).",
      examples: [
        { fr: "D'ABORD, le parc du Djurdjura abrite une faune protégée. ENSIUTE, il offre des stations balnéaires magnifiques.", ar: "أولاً، يضم متنزه جرجرة حيوات برية محمية. ثانياً، يقدم محطات جبلية رائعة." }
      ],
      importantNote: {
        title: "Ponctuation et majuscule",
        titleAr: "الترقيم والحرف الكبير",
        contentFr: "Le connecteur d'énumération commence par une majuscule et est suivi d'une virgule (ex: D'abord, ...).",
        contentAr: "يبدأ رابط التعداد بحرف كبير وتليه فاصلة مباشرة.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: كتابة فقرات الحجج في التعبير",
      simplifiedSummaryAr: "في الجزء الأوسط من النص (العرض)، اكتب 2 إلى 3 حجج مرتبة منطقياً: الحجة الأولى ابدأها بـ D'abord، والثانية بـ Ensuite، وادعم كلاً منها بمثال.",
      keyVocabularyAr: [
        { wordFr: "Le développement", wordAr: "العرض / صلب الموضوع" },
        { wordFr: "Un paragraphe", wordAr: "فقرة مستقلة" },
        { wordFr: "De plus", wordAr: "علاوة على ذلك" }
      ],
      examplesAr: [
        { sentenceFr: "En outre, la gastronomie algérienne est mondialement reconnue.", sentenceAr: "زيادة على ذلك، الطبخ الجزائري معروف عالمياً." }
      ],
      memoryTipAr: "💡 تذكر: فقرة جديدة + رابط + حجة + مثال = فقرة حجاجية نموذجية!"
    },
    quiz: [
      {
        id: 'q-earg-1',
        question: "Où développe-t-on les arguments dans un devoir écrit ?",
        questionAr: "أين نكتب ونحلل الحجج في التعبير الكتابي؟",
        options: ["Dans le corps du texte (développement)", "Dans le titre seulement", "Dans le paragraphe de conclusion", "Sur la page de garde"],
        answerIndex: 0,
        explanation: "Le développement réunit l'ensemble des arguments."
      },
      {
        id: 'q-earg-2',
        question: "Par quel signe de ponctuation suit-on un connecteur d'énumération en début de phrase ?",
        questionAr: "ما هي علامة الترقيم التي تلي رابط التعداد في بداية الجملة؟",
        options: ["Une virgule", "Un point d'interrogation", "Un tiret", "Des guillemets"],
        answerIndex: 0,
        explanation: "Une virgule isole le connecteur d'énumération."
      },
      {
        id: 'q-earg-3',
        question: "Quel connecteur ajoute un second argument de même valeur ?",
        questionAr: "أي رابط يُستعمل لإضافة حجة ثانية؟",
        options: ["De plus / En outre", "D'abord", "Enfin", "Parce que"],
        answerIndex: 0,
        explanation: "« De plus » et « En outre » introduisent un argument supplémentaire."
      },
      {
        id: 'q-earg-4',
        question: "Chaque argument écrit doit idéalement être accompagné :",
        questionAr: "كل حجة مكتوبة يجب أن تُرفق بـ:",
        options: ["D'un exemple illustratif précis", "D'un dessin coloré", "D'une recette de cuisine", "D'un poème sans rapport"],
        answerIndex: 0,
        explanation: "L'exemple renforce la crédibilité de l'argument à l'écrit."
      }
    ],
    vraiFaux: [
      { id: 'vf-earg-1', statement: "On peut mélanger tous les arguments dans un seul gros paragraphe confus.", isTrue: false, explanation: "Faux ! Chaque argument a sa propre فقرة (paragraphe)." },
      { id: 'vf-earg-2', statement: "« En premier lieu » est un connecteur idéal pour le premier argument.", isTrue: true, explanation: "Vrai ! Il ordonne l'argumentation." },
      { id: 'vf-earg-3', statement: "Les exemples ne sont jamais utiles dans une rédaction.", isTrue: false, explanation: "Faux ! Ils concrétisent la pensée." },
      { id: 'vf-earg-4', statement: "« D'une part » s'associe souvent avec « D'autre part ».", isTrue: true, explanation: "Vrai ! Ce sont des connecteurs corrélatifs." }
    ],
    texteATrous: [
      { id: 'f-earg-1', before: "« ", after: ", Constantine possède un patrimoine antique remarquable. »", correct: "En premier lieu", options: ["En premier lieu", "Enfin", "Doncs", "Mais"], translationAr: "أولاً، قسنطينة تمتلك تراثاً عريقاً مميزاً." },
      { id: 'f-earg-2', before: "« ", after: ", ses ponts suspendus offrent un panorama à couper le souffle. »", correct: "De plus", options: ["De plus", "D'abord", "Parce que", "Pourtant"], translationAr: "زيادة على ذلك، جسورها المعلقة تقدم منظراً يقطع الأنفاس." },
      { id: 'f-earg-3', before: "L'auteur illustre son idée ", after: " un exemple historique.", correct: "par", options: ["par", "donc", "car", "si"], translationAr: "يوضح الكاتب فكرته بمثال تاريخي." },
      { id: 'f-earg-4', before: "Chaque idée doit être ", after: " par un connecteur approprié.", correct: "introduite", options: ["introduite", "supprimée", "ignorée", "brûlée"], translationAr: "كل فكرة يجب أن تُقدّم برابط مناسب." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'DABORD', clueAr: 'أولاً' },
        { id: 'w2', word: 'ENSUITE', clueAr: 'ثانياً / بعد ذلك' },
        { id: 'w3', word: 'ENFIN', clueAr: 'أخيراً' },
        { id: 'w4', word: 'OUTRE', clueAr: 'زيادة على' }
      ],
      grid: [
        ['D', 'A', 'B', 'O', 'R', 'D', 'X', 'Y'],
        ['E', 'N', 'S', 'U', 'I', 'T', 'E', 'Z'],
        ['E', 'N', 'F', 'I', 'N', 'A', 'B', 'C'],
        ['O', 'U', 'T', 'R', 'E', 'D', 'E', 'F'],
        ['G', 'H', 'I', 'J', 'K', 'L', 'M', 'N'],
        ['O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Connecteur pour démarrer le premier argument.", clueAr: "رابط لبداية الحجة الأولى", answer: "DABORD" },
      { number: 2, direction: 'down', clueFr: "Connecteur pour le deuxième argument.", clueAr: "رابط للحجة الثانية", answer: "ENSUITE" },
      { number: 3, direction: 'across', clueFr: "Connecteur pour le dernier argument.", clueAr: "رابط للحجة الأخيرة", answer: "ENFIN" },
      { number: 4, direction: 'down', clueFr: "Association dans 'En ...' pour ajouter.", clueAr: "كلمة ترتبط بـ En ... للإضافة", answer: "OUTRE" }
    ],
    bingo: [
      { id: 'b1', termFr: "D'abord", clueAr: "بداية إعداد الحجج", options: ["Argument 1", "Fin", "Titre", "Auteur"], correctOption: "Argument 1" },
      { id: 'b2', termFr: "Ensuite", clueAr: "تقديم الحجة الثانية", options: ["Argument 2", "Conclusion", "Nom", "Lieu"], correctOption: "Argument 2" },
      { id: 'b3', termFr: "De plus", clueAr: "إضافة حجة جديدة", options: ["Ajout d'argument", "Fin", "Cause", "Temps"], correctOption: "Ajout d'argument" },
      { id: 'b4', termFr: "En outre", clueAr: "مرادف راقٍ لـ De plus", options: ["Ajout", "Opposition", "Doute", "Lieu"], correctOption: "Ajout" },
      { id: 'b5', termFr: "Paragraphe", clueAr: "وحدة بناء النص الكتابي", options: ["Structure", "Couleur", "Chiffre", "Dessin"], correctOption: "Structure" },
      { id: 'b6', termFr: "Virgule", clueAr: "علامة ترقيم بعد أدوات التعداد", options: ["Ponctuation obligatoire", "Lettre", "Mot", "Fin"], correctOption: "Ponctuation obligatoire" }
    ]
  },

  // 6. Écrit: Conclusion
  'ecrit-conclusion': {
    lessonRule: {
      title: "Règle du cours : Rédiger la conclusion d'un texte",
      titleAr: "قاعدة الدرس: صياغة الخاتمة كتابياً",
      icon: "fact_check",
      ruleExplanation: "La conclusion est le dernier paragraphe du devoir. Elle confirme la thèse, résume les arguments et peut s'achever sur un appel à l'action ou une ouverture.",
      ruleExplanationAr: "الخاتمة هي الفقرة الأخيرة من التعبير، تؤكد الأطروحة وتلخص الحجج وتتوج بدعوة للحفاظ على المعلم أو زيارته.",
      examples: [
        { fr: "En conclusion, préserver notre patrimoine est une responsabilité partagée pour transmettre notre histoire aux générations futures.", ar: "في الخاتمة، الحفاظ على تراثنا مسؤلية مشتركة لنقل تاريخنا للأجيال القادمة." }
      ],
      importantNote: {
        title: "L'ouverture dans la conclusion",
        titleAr: "الإنهاء والانفتاح في الخاتمة",
        contentFr: "Une phrase finale engageante (appel à visiter ou protéger) donne une excellente impression au correcteur.",
        contentAr: "جملة ختامية مشجعة (دعوة للزيارة أو الحماية) تترك انطباعاً رائعاً لدى المصحح.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: كتابة خاتمة التعبير الكتابي",
      simplifiedSummaryAr: "في التعبير الكتابي، لختام موضوعك حول الجزائر، خصص فقرة ختامية صغيرة تبدأ بـ (En conclusion, / En somme,) وأعد تأكيد قيمة المعلم مع وجه نداء للزوار.",
      keyVocabularyAr: [
        { wordFr: "En conclusion", wordAr: "ختاماً" },
        { wordFr: "Pour conclure", wordAr: "في الخاتمة" },
        { wordFr: "Transmettre", wordAr: "نقل والتوريث للجيل القادم" }
      ],
      examplesAr: [
        { sentenceFr: "En somme, l'Algérie demeure une terre d'accueil magique.", sentenceAr: "خلاصة القول، تبقى الجزائر أرض استقبال ساحرة." }
      ],
      memoryTipAr: "💡 تذكر: العبارة الختامية الرنانة تضمن لك النقاط الكاملة في التعبير الكتابي!"
    },
    quiz: [
      {
        id: 'q-econc-1',
        question: "Quelle est la principale fonction du paragraphe de conclusion à l'écrit ?",
        questionAr: "ما هي الوظيفة الرئيسية لفقرة الخاتمة كتابياً؟",
        options: ["Confirmer la thèse et clore la rédaction", "Lancer un nouveau débat sans lien", "Présenter le premier exemple", "Raconter une blague"],
        answerIndex: 0,
        explanation: "La conclusion confirme la thèse et ferme le texte."
      },
      {
        id: 'q-econc-2',
        question: "Quel terme marque la conclusion d'un devoir d'expression écrite ?",
        questionAr: "أي كلمة تعلن خاتمة موضوع التعبير الكتابي؟",
        options: ["En conclusion", "D'abord", "Premièrement", "Parce que"],
        answerIndex: 0,
        explanation: "« En conclusion » est l'expression classique de fin de texte."
      },
      {
        id: 'q-econc-3',
        question: "Une ouverture à la fin d'une conclusion peut être :",
        questionAr: "الجملة المفتوحة في نهاية الخاتمة قد تكون:",
        options: ["Un appel à protéger ou visiter le site", "Un mot effacé", "Une insulte", "Une formule d'arithmétique"],
        answerIndex: 0,
        explanation: "Un appel à l'action sensibilise le lecteur."
      },
      {
        id: 'q-econc-4',
        question: "Combien de paragraphes de conclusion doit-on rédiger ?",
        questionAr: "كم عدد فقرات الخاتمة الواجب كتابتها؟",
        options: ["Un seul paragraphe synthétique", "Dix paragraphes", "Aucun", "Une infinité"],
        answerIndex: 0,
        explanation: "Un seul paragraphe suffit amplement pour conclure."
      }
    ],
    vraiFaux: [
      { id: 'vf-econc-1', statement: "La conclusion d'une rédaction doit obligatoirement commencer par 'D'abord'.", isTrue: false, explanation: "Faux ! D'abord s'emploie au début du développement." },
      { id: 'vf-econc-2', statement: "On peut lancer un appel à visiter l'Algérie dans la phrase finale.", isTrue: true, explanation: "Vrai ! C'est une excellente ouverture." },
      { id: 'vf-econc-3', statement: "La conclusion résume l'idée générale sans répéter tout le texte.", isTrue: true, explanation: "Vrai ! Elle synthétise l'essentiel." },
      { id: 'vf-econc-4', statement: "Une rédaction sans conclusion est considérée comme incomplète.", isTrue: true, explanation: "Vrai ! La structure exige une conclusion." }
    ],
    texteATrous: [
      { id: 'f-econc-1', before: "« ", after: ", sauvegarder la ville antique de Tipaza est un devoir d'État. »", correct: "En conclusion", options: ["En conclusion", "D'abord", "Car", "Mais"], translationAr: "ختاماً، حماية مدينة تيبازة الأثرية واجب على الدولة." },
      { id: 'f-econc-2', before: "L'auteur ", after: " sa thèse avec force à la fin du texte.", correct: "réaffirme", options: ["réaffirme", "détruit", "oublie", "cache"], translationAr: "يعيد الكاتب تأكيد أطروخته بقوة في نهاية النص." },
      { id: 'f-econc-3', before: "« ", after: ", ces richesses font la fierté de tous les Algériens. »", correct: "Ainsi", options: ["Ainsi", "Car", "Parce que", "D'abord"], translationAr: "وهكذا، فإن هذه الخيرات تصنع فخر كل الجزائريين." },
      { id: 'f-econc-4', before: "La phrase finale constitue une belle ", after: " vers l'avenir.", correct: "ouverture", options: ["ouverture", "fermeture", "erreur", "panne"], translationAr: "الجملة الأخيرة تشكل انفتاحاً جميلاً نحو المستقبل." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'CONCLUSION', clueAr: 'خاتمة' },
        { id: 'w2', word: 'SYNTHESE', clueAr: 'تركيب / ملخص' },
        { id: 'w3', word: 'APPEL', clueAr: 'نداء / دعوة' },
        { id: 'w4', word: 'AINSI', clueAr: 'وهكذا' }
      ],
      grid: [
        ['C', 'O', 'N', 'C', 'L', 'U', 'S', 'I', 'O', 'N'],
        ['S', 'Y', 'N', 'T', 'H', 'E', 'S', 'E', 'A', 'B'],
        ['A', 'P', 'P', 'E', 'L', 'X', 'Y', 'Z', 'C', 'D'],
        ['A', 'I', 'N', 'S', 'I', 'E', 'F', 'G', 'H', 'I'],
        ['J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Fin d'une rédaction argumentative.", clueAr: "نهاية التعبير الكتابي الحجاجي", answer: "CONCLUSION" },
      { number: 2, direction: 'down', clueFr: "Résumé condensé des idées.", clueAr: "ملخص مدمج للأفكار", answer: "SYNTHESE" },
      { number: 3, direction: 'across', clueFr: "Invitation ou sensibilisation finale.", clueAr: "نداء أو تحسيس نهائي", answer: "APPEL" },
      { number: 4, direction: 'down', clueFr: "Mot de déduction pour clore.", clueAr: "كلمة استنتاج للختام", answer: "AINSI" }
    ],
    bingo: [
      { id: 'b1', termFr: "En conclusion", clueAr: "الرابط الأساسي لفقرة الختام", options: ["Conclusion", "Début", "Argument", "Titre"], correctOption: "Conclusion" },
      { id: 'b2', termFr: "En somme", clueAr: "خلاصة القول", options: ["Conclusion", "Cause", "But", "Nom"], correctOption: "Conclusion" },
      { id: 'b3', termFr: "Appel", clueAr: "دعوة الجمهور للزيارة أو الحماية", options: ["Ouverture", "Refus", "Chiffre", "Date"], correctOption: "Ouverture" },
      { id: 'b4', termFr: "Synthèse", clueAr: "تجميع الحجج في فكرة واحدة", options: ["Résumé", "Détail", "Icone", "Bruit"], correctOption: "Résumé" },
      { id: 'b5', termFr: "Réaffirmer", clueAr: "تأكيد الأطروحة مجدداً", options: ["Confirmer la thèse", "Changer d'avis", "Dormir", "Jouer"], correctOption: "Confirmer la thèse" },
      { id: 'b6', termFr: "Ainsi", clueAr: "استنتاج ختامي", options: ["Deduction", "Lieu", "Temps", "Négation"], correctOption: "Deduction" }
    ]
  },

  // 7. Vocabulaire: Description et localisation
  'vocab-description-localisation': {
    lessonRule: {
      title: "Règle du cours : Vocabulaire de la description et localisation",
      titleAr: "قاعدة الدرس: مفردات الوصف والتحديد المكاني",
      icon: "place",
      ruleExplanation: "Pour décrire un lieu ou un monument algérien, on emploie des adjectifs qualificatifs valorisants (pittoresque, majestueux, somptueux) et des indicateurs de lieu (au nord de, au cœur de, à proximité).",
      ruleExplanationAr: "لوصف معلم أو مكان في الجزائر، نستخدم صفات مدح قيمة ومؤشرات مكانية بدقة.",
      examples: [
        { fr: "Située AU NORD DE l'Algérie, Béjaïa est une ville côtière PITTORESQUE.", ar: "تقع في شمال الجزائر، بجاية مدينة ساحلية خلابة." }
      ],
      importantNote: {
        title: "Accord des adjectifs de couleur",
        titleAr: "مطابقة صفات الألوان",
        contentFr: "Attention à l'accord des adjectifs qualificatifs en genre (féminin) et en nombre (pluriel) avec le nom décrit !",
        contentAr: "انتبه لمطابقة الصفات في التذكير والتأنيث والجمع مع الموصوف.",
        type: "tip"
      }
    },
    arabicExplanation: {
      titleAr: "شرح درس: مفردات الوصف والموقع الجغرافي",
      simplifiedSummaryAr: "في هذا الدرس من المفردات، نتعلم استخدام صفات الوصف الراقية مثل (somptueux, féerique) ومؤشرات الموقع الجغرافي مثل (au nord de, à l'ouest de) لوصف الجزائر.",
      keyVocabularyAr: [
        { wordFr: "Au nord de", wordAr: "شمال" },
        { wordFr: "Au sud de", wordAr: "جنوب" },
        { wordFr: "Au cœur de", wordAr: "في قلب / وسط" },
        { wordFr: "Pittoresque", wordAr: "خلاب / رائع" },
        { wordFr: "Majestueux", wordAr: "مهيب / شامخ" }
      ],
      examplesAr: [
        { sentenceFr: "Le massif de l'Aurès se dresse au cœur de l'Est algérien.", sentenceAr: "ترتفع كتلة الأوراس في قلب الشرق الجزائري." }
      ],
      memoryTipAr: "💡 استخدم الصفات القوية مثل (Pittoresque / Majestueux) لإثراء تعبيرك الوصفي!"
    },
    quiz: [
      {
        id: 'q-vdl-1',
        question: "Quel mot est un INDICATEUR DE LIEU ?",
        questionAr: "أي كلمة هي مؤشر مكاني؟",
        options: ["Au cœur de", "Parce que", "Donc", "Aujourd'hui"],
        answerIndex: 0,
        explanation: "« Au cœur de » précise l'emplacement géographique."
      },
      {
        id: 'q-vdl-2',
        question: "Quel adjectif valorisant convient pour décrire le coucher de soleil à Taghit ?",
        questionAr: "أي صفة راقية تناسب وصف غروب الشمس في تاغيت؟",
        options: ["Féerique", "Moche", "Sale", "Triste"],
        answerIndex: 0,
        explanation: "« Féerique » exprime la beauté poétique du paysage."
      },
      {
        id: 'q-vdl-3',
        question: "Dans : « Les ruines antiques sont majestueuses », l'adjectif 'majestueuses' s'accorde au :",
        questionAr: "في الجملة أعلاه، الصفة مطابقة في:",
        options: ["Féminin pluriel", "Masculin singulier", "Masculin pluriel", "Féminin singulier"],
        answerIndex: 0,
        explanation: "« Ruines » est un nom féminin pluriel."
      },
      {
        id: 'q-vdl-4',
        question: "Pour situer Tlemcen sur la carte d'Algérie, on dit qu'elle se trouve :",
        questionAr: "لتحديد موقع تلمسان على خريطة الجزائر نقول:",
        options: ["À l'ouest du pays", "En Australie", "Au pôle Nord", "Dans l'océan Pacifique"],
        answerIndex: 0,
        explanation: "Tlemcen est située dans le Nord-Ouest algérien."
      }
    ],
    vraiFaux: [
      { id: 'vf-vdl-1', statement: "« Au sud de » est un connecteur logique de cause.", isTrue: false, explanation: "Faux ! C'est un indicateur de lieu." },
      { id: 'vf-vdl-2', statement: "L'adjectif 'pittoresque' qualifie un paysage d'une beauté charmante.", isTrue: true, explanation: "Vrai ! Il s'emploie pour les décors magnifiques." },
      { id: 'vf-vdl-3', statement: "Les adjectifs qualificatifs ne s'accordent jamais avec le nom.", isTrue: false, explanation: "Faux ! Ils s'accordent en genre et en nombre." },
      { id: 'vf-vdl-4', statement: "« À proximité de » signifie 'très loin de'.", isTrue: false, explanation: "Faux ! Cela signifie 'près de'." }
    ],
    texteATrous: [
      { id: 'f-vdl-1', before: "La ville de Constantine est située ", after: " de l'Est algérien.", correct: "au cœur", options: ["au cœur", "donc", "car", "si"], translationAr: "تقع مدينة قسنطينة في قلب الشرق الجزائري." },
      { id: 'f-vdl-2', before: "Le Sahara offre un spectacle ", after: " aux voyageurs.", correct: "somptueux", options: ["somptueux", "triste", "mauvais", "bruit"], translationAr: "الصحراء تقدم عرضاً فخماً للمسافرين." },
      { id: 'f-vdl-3', before: "Les montagnes du Djurdjura sont couvertes de neige ", after: " en hiver.", correct: "blanche", options: ["blanche", "noir", "rouge", "jaune"], translationAr: "جبال جرجرة مغطاة بالثلج الأبيض في الشتاء." },
      { id: 'f-vdl-4', before: "Tamanrasset se trouve ", after: " du territoire national.", correct: "au sud", options: ["au sud", "en haut", "dehors", "jamais"], translationAr: "تقع تمنراست في جنوب التراب الوطني." }
    ],
    motsMeles: {
      words: [
        { id: 'w1', word: 'NORD', clueAr: 'شمال' },
        { id: 'w2', word: 'SUD', clueAr: 'جنوب' },
        { id: 'w3', word: 'OUEST', clueAr: 'غرب' },
        { id: 'w4', word: 'EST', clueAr: 'شرق' }
      ],
      grid: [
        ['N', 'O', 'R', 'D', 'X', 'Y', 'Z', 'A'],
        ['S', 'U', 'D', 'B', 'C', 'D', 'E', 'F'],
        ['O', 'U', 'E', 'S', 'T', 'G', 'H', 'I'],
        ['E', 'S', 'T', 'J', 'K', 'L', 'M', 'N'],
        ['O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V']
      ]
    },
    motsCroises: [
      { number: 1, direction: 'across', clueFr: "Point cardinal opposé au Sud.", clueAr: "اتجاه الشمال", answer: "NORD" },
      { number: 2, direction: 'down', clueFr: "Point cardinal où se trouve le Sahara.", clueAr: "اتجاه الجنوب حيث الصحراء", answer: "SUD" },
      { number: 3, direction: 'across', clueFr: "Direction du soleil couchant.", clueAr: "اتجاه الغرب", answer: "OUEST" },
      { number: 4, direction: 'down', clueFr: "Direction où se trouve Annaba.", clueAr: "اتجاه الشرق", answer: "EST" }
    ],
    bingo: [
      { id: 'b1', termFr: "Au nord", clueAr: "موقع المدن الساحلية مثل العاصمة", options: ["Indicateur de lieu", "Temps", "Cause", "Nombre"], correctOption: "Indicateur de lieu" },
      { id: 'b2', termFr: "Pittoresque", clueAr: "صفة وصفية بمعنى خلاب", options: ["Adjectif valorisant", "Verbe", "Adverbe", "Pronoms"], correctOption: "Adjectif valorisant" },
      { id: 'b3', termFr: "Au cœur de", clueAr: "في وسط أو قلب المنطقة", options: ["Localisation", "Cause", "But", "Fin"], correctOption: "Localisation" },
      { id: 'b4', termFr: "Majestueux", clueAr: "شامخ ومهيب للجبال أو المباني", options: ["Description", "Calcul", "Date", "Négation"], correctOption: "Description" },
      { id: 'b5', termFr: "À proximité", clueAr: "بالقرب من", options: ["Proximite", "Distance infinie", "Annee", "Mois"], correctOption: "Proximite" },
      { id: 'b6', termFr: "Côtière", clueAr: "صفة تصف المدينة الواقعة على البحر", options: ["Adjectif de lieu", "Sport", "Outil", "Légume"], correctOption: "Adjectif de lieu" }
    ]
  }
};
