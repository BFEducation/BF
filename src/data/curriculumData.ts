export interface AudioDialogueLine {
  speaker: string;
  textFr: string;
  textAr: string;
}

export interface ComprehensionQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface RuleSummary {
  title: string;
  titleAr?: string;
  explanation: string;
  examples: { fr: string; ar: string }[];
}

export interface LessonTopic {
  id: string;
  title: string;
  titleAr: string;
  objective: string;
  
  // For Oral lessons:
  audioText?: string;
  dialogue?: AudioDialogueLine[];
  oralQuestions?: ComprehensionQuestion[];

  // For Écrit lessons:
  readingPassage?: {
    title: string;
    titleAr?: string;
    text: string;
    vocabularyList?: { wordFr: string; wordAr: string; meaningFr: string }[];
    questions: ComprehensionQuestion[];
    productionExercise?: {
      prompt: string;
      promptAr: string;
      hint: string;
      sampleAnswer: string;
    };
  };

  // For Vocabulaire, Grammaire, Conjugaison:
  rules?: RuleSummary[];
  quizQuestions?: ComprehensionQuestion[];
  fillGapExercise?: {
    instruction: string;
    sentences: {
      textBefore: string;
      textAfter: string;
      correctWord: string;
      options: string[];
      translationAr: string;
    }[];
  };
}

export interface DisciplineCategory {
  id: 'oral' | 'ecrit' | 'vocabulaire' | 'grammaire' | 'conjugaison';
  title: string;
  titleAr: string;
  icon: string;
  color: string;
  bgColor: string;
  topics: LessonTopic[];
}

export interface ProjectData {
  id: string;
  code: string;
  title: string;
  titleAr: string;
  description: string;
  unlocked: boolean;
  progressPercent: number;
  icon: string;
  categories: DisciplineCategory[];
}

export const CURRICULUM_PROJECTS: ProjectData[] = [
  {
    id: 'p1',
    code: 'PROJET 01',
    title: "Découvrir l'Algérie",
    titleAr: "اكتشاف الجزائر",
    description: "Apprends à exprimer une opinion, décrire des paysages et argumenter sur les beautés de l'Algérie.",
    unlocked: true,
    progressPercent: 65,
    icon: 'map',
    categories: [
      {
        id: 'oral',
        title: 'Oral',
        titleAr: 'التعبير الشفهي والتواصل',
        icon: 'record_voice_over',
        color: 'text-primary',
        bgColor: 'bg-primary-container',
        topics: [
          {
            id: 'p1-oral-1',
            title: '1. Comprendre et produire un point de vue / une opinion',
            titleAr: 'فهم والتعبير عن رأي أو وجهة نظر',
            objective: 'Exprimer son avis personnel sur un lieu ou un patrimoine en utilisant des expressions d\'opinion.',
            audioText: "À mon avis, l'Algérie est l'un des plus beaux pays du monde. Je trouve que la ville de Tlemcen possède une architecture magnifique et un patrimoine culturel inestimable.",
            dialogue: [
              {
                speaker: 'Yasmine',
                textFr: "Selon moi, la ville de Béjaïa est la plus belle destination touristique.",
                textAr: "في رأيي، مدينة بجاية هي أجمل وجهة سياحية."
              },
              {
                speaker: 'Karim',
                textFr: "Je suis tout à fait d'accord avec toi ! La Gouraya offre un paysage à couper le souffle.",
                textAr: "أنا أتفق معك تماماً! قمة قورايا تقدم منظراً خلاباً."
              }
            ],
            oralQuestions: [
              {
                id: 'oq1',
                question: "Quelle expression Yasmine utilise-t-elle pour exprimer son opinion ?",
                options: ["Selon moi", "Parce que", "D'abord", "En conclusion"],
                answerIndex: 0,
                explanation: "« Selon moi » est une expression d'opinion très utilisée à l'oral (في رأيي)."
              },
              {
                id: 'oq2',
                question: "Que pense Karim de la ville de Béjaïa ?",
                options: ["Il n'aime pas la ville", "Il est tout à fait d'accord avec Yasmine", "Il préfère Tlemcen", "Il refuse d'exprimer son avis"],
                answerIndex: 1,
                explanation: "Karim dit : « Je suis tout à fait d'accord avec toi ! »."
              }
            ]
          },
          {
            id: 'p1-oral-2',
            title: '2. Comprendre et produire des arguments appuyant une opinion',
            titleAr: 'تقديم حجج لتدعيم وجهة النظر',
            objective: 'Défendre son point de vue avec des arguments solides à l\'oral.',
            audioText: "Je pense que le désert du Sahara algérien est unique. D'une part, les dunes de Taghit offrent un spectacle magique au coucher du soleil. D'autre part, la sérénité des nuits étoilées émerveille tous les visiteurs.",
            dialogue: [
              {
                speaker: 'Lumi (IA)',
                textFr: "Pourquoi conseilles-tu de visiter le Tassili n'Ajjer ?",
                textAr: "لماذا تنصح بزيارة طاسيلي ناجر؟"
              },
              {
                speaker: 'Élève',
                textFr: "D'abord parce que c'est un musée à ciel ouvert avec des peintures rupestres antiques. De plus, les paysages rocheux y sont époustouflants.",
                textAr: "أولاً لأنه متحف في الهواء الطلق برسومات صخرية قديمة. بالإضافة إلى ذلك، المناظر الصخرية هناك مذهلة."
              }
            ],
            oralQuestions: [
              {
                id: 'oq3',
                question: "Quel argument est donné pour visiter le Tassili ?",
                options: ["Il y a la mer", "C'est un musée à ciel ouvert avec des peintures rupestres", "Il y fait très froid", "Il n'y a rien à voir"],
                answerIndex: 1,
                explanation: "Le Tassili n'Ajjer est célèbre mondialement pour ses peintures rupestres antiques."
              }
            ]
          },
          {
            id: 'p1-oral-3',
            title: '3. Comprendre et produire une conclusion pour clore l’argumentaire',
            titleAr: 'صياغة خاتمة لإنهاء العرض الشفهي',
            objective: 'Résumer et conclure un propos argumentatif à l\'oral.',
            audioText: "En somme, l'Algérie réunit la mer, la montagne et le désert. Ainsi, c'est une destination incontournable pour tous les amoureux de la nature.",
            oralQuestions: [
              {
                id: 'oq4',
                question: "Quel mot permet de clore et conclure l'argumentaire ?",
                options: ["D'abord", "En somme / Ainsi", "Par exemple", "Car"],
                answerIndex: 1,
                explanation: "« En somme » et « Ainsi » sont des termes de conclusion qui synthétisent les arguments."
              }
            ]
          }
        ]
      },
      {
        id: 'ecrit',
        title: 'Écrit',
        titleAr: 'الفهم والتعبير الكتابي',
        icon: 'edit_document',
        color: 'text-tertiary',
        bgColor: 'bg-tertiary-container',
        topics: [
          {
            id: 'p1-ecrit-1',
            title: '1. Comprendre et produire un point de vue dans un texte',
            titleAr: 'فهم وإنتاج وجهة نظر في النص المكتوب',
            objective: 'Identifier la thèse de l\'auteur et rédiger une introduction argumentative.',
            readingPassage: {
              title: "Alger, la Perle de la Méditerranée",
              titleAr: "الجزائر العاصمة، لؤلؤة البحر الأبيض المتوسط",
              text: "Alger, surnommée « Alger la Blanche », est à mon avis l'une des plus fascinantes capitales du bassin méditerranéen. Située au bord de la mer, elle offre un contraste saisissant entre la modernité de ses grands boulevards et l'authenticité historique de sa célèbre Casbah.\n\nD'abord, la Casbah d'Alger représente un chef-d'œuvre architectural unique inscrit au patrimoine mondial de l'UNESCO. Ses ruelles serpentantes et ses maisons traditionnelles racontent l'histoire glorieuse de notre nation.\n\nEnsuite, le Jardin d'Essai du Hamma constitue un véritable poumon vert au cœur de la cité, abritant des espèces végétales rares et centenaires.\n\nEn conclusion, Alger mérite amplement d'être visitée et préservée par tous les citoyens et touristes.",
              vocabularyList: [
                { wordFr: "Surnommée", wordAr: "الملقبة بـ", meaningFr: "Appelée par un nom familier" },
                { wordFr: "Fascinante", wordAr: "ساحرة / خلابة", meaningFr: "Très captivante et belle" },
                { wordFr: "Saisissant", wordAr: "مثير / مدهش", meaningFr: "Qui impressionne vivement" }
              ],
              questions: [
                {
                  id: 'eq1',
                  question: "Quelle est la thèse soutenue par l'auteur dès le début du texte ?",
                  options: [
                    "Alger est une ville ennuyeuse",
                    "Alger est l'une des plus fascinantes capitales de la Méditerranée",
                    "Alger est trop grande",
                    "La Casbah doit être fermée"
                  ],
                  answerIndex: 1,
                  explanation: "L'auteur affirme : « Alger [...] est à mon avis l'une des plus fascinantes capitales... »."
                },
                {
                  id: 'eq2',
                  question: "Quel endroit est décrit comme un « poumon vert » ?",
                  options: ["La Casbah", "Le Jardin d'Essai du Hamma", "Les boulevards", "La mer"],
                  answerIndex: 1,
                  explanation: "Le texte précise que le Jardin d'Essai du Hamma constitue un véritable poumon vert."
                }
              ],
              productionExercise: {
                prompt: "Rédige une phrase pour exprimer ton opinion sur ta ville ou ta région préférée en Algérie.",
                promptAr: "اكتب جملة تعبر فيها عن رأيك في مدينتك أو منطقتك المفضلة في الجزائر.",
                hint: "Utilise : À mon avis / Je trouve que / Selon moi...",
                sampleAnswer: "À mon avis, Constantine est la plus belle ville grâce à ses magnifiques ponts suspendus."
              }
            }
          },
          {
            id: 'p1-ecrit-2',
            title: '2. Comprendre et produire des arguments dans un texte',
            titleAr: 'تحليل وإنتاج الحجج في نص مكتوب',
            objective: 'Relever les arguments et les illustrer par des exemples pertinents.',
            readingPassage: {
              title: "Le Sahara Algérien : Un Trésor Inestimable",
              titleAr: "الصحراء الجزائرية: كنز لا يقدر بثمن",
              text: "Je pense que le Sud algérien est une destination touristique exceptionnelle qui mérite d'être valorisée.\n\nD'une part, la diversité des paysages est époustouflante : des oasis verdoyantes de Biskra aux majestueuses montagnes du Hoggar. D'autre part, l'hospitalité légendaire des habitants du Sahara rend le séjour chaleureux et inoubliable.\n\nC'est pourquoi il est essentiel de promouvoir le tourisme saharien.",
              questions: [
                {
                  id: 'eq3',
                  question: "Combien d'arguments l'auteur avance-t-il dans ce texte ?",
                  options: ["Un seul argument", "Deux arguments principaux", "Aucun argument", "Cinq arguments"],
                  answerIndex: 1,
                  explanation: "L'auteur utilise « D'une part » (diversité des paysages) et « D'autre part » (l'hospitalité)."
                }
              ]
            }
          }
        ]
      },
      {
        id: 'vocabulaire',
        title: 'Vocabulaire',
        titleAr: 'المفردات والمعجم',
        icon: 'translate',
        color: 'text-on-primary-fixed-variant',
        bgColor: 'bg-primary-fixed-dim',
        topics: [
          {
            id: 'p1-voc-1',
            title: '1. Vocabulaire de la description et de la localisation',
            titleAr: 'معجم الوصف والتحديد المكاني',
            objective: 'Employer les adjectifs qualificatifs, les adjectifs de couleur et les indicateurs de lieu.',
            rules: [
              {
                title: "Les adjectifs qualificatifs et de couleur",
                titleAr: "الصفات النعتية وصفات الألوان",
                explanation: "Pour enrichir la description d'un paysage, on utilise des adjectifs valorisants (magnifique, immense, pittoresque) et des adjectifs de couleur (bleu, ocre, verdoyant).",
                examples: [
                  { fr: "La mer turquoise borde la côte rocheuse.", ar: "البحر التراكوازي يحاذي الساحل الصخري." },
                  { fr: "Les montagnes immenses de Djurdjura.", ar: "جبال جرجرة الشاهقة." }
                ]
              },
              {
                title: "Les indicateurs de lieu (Localisation)",
                titleAr: "مؤشرات المكان وتحديد الموقع",
                explanation: "Pour situer un lieu : au nord de, au sud de, en face de, près de, à côté de, au cœur de.",
                examples: [
                  { fr: "Oran est située au nord-ouest de l'Algérie.", ar: "تقع وهران في الشمال الغربي للجزائر." }
                ]
              }
            ],
            fillGapExercise: {
              instruction: "Complète les phrases avec le mot de description ou de localisation correct :",
              sentences: [
                {
                  textBefore: "La ville de Ghardaïa se trouve ",
                  textAfter: " du pays dans la vallée du M'Zab.",
                  correctWord: "au centre",
                  options: ["au centre", "sous", "demain"],
                  translationAr: "تقع مدينة غرداية في وسط البلاد."
                },
                {
                  textBefore: "Le Sahara algérien possède des dunes de sable ",
                  textAfter: " extraordinaires.",
                  correctWord: "doré",
                  options: ["doré", "fâché", "court"],
                  translationAr: "تتمتع الصحراء الجزائرية بكثبان رملية ذهبية."
                }
              ]
            }
          },
          {
            id: 'p1-voc-2',
            title: '2. Utiliser les connecteurs d’énumération',
            titleAr: 'استعمال روابط التعداد والترتيب',
            objective: 'Organiser les arguments dans un ordre logique (d\'abord, ensuite, de plus, enfin).',
            rules: [
              {
                title: "Les connecteurs d'organisation",
                titleAr: "روابط تنظيم الحجج",
                explanation: "Pour présenter ses arguments de façon ordonnée : D'abord / En premier lieu (أولاً), Ensuite / De plus (ثانياً / بالإضافة إلى ذلك), Enfin / En dernier lieu (أخيراً).",
                examples: [
                  { fr: "D'abord, la ville est propre. Ensuite, ses habitants sont accueillants.", ar: "أولاً، المدينة نظيفة. ثانياً، سكانها مضيافون." }
                ]
              }
            ],
            quizQuestions: [
              {
                id: 'vq1',
                question: "Quel connecteur permet d'introduire le TOUT PREMIER argument ?",
                options: ["Enfin", "D'abord", "En conclusion", "C'est pourquoi"],
                answerIndex: 1,
                explanation: "« D'abord » (أولاً) sert à introduire le premier argument de la liste."
              }
            ]
          },
          {
            id: 'p1-voc-3',
            title: '3. L’expression du jugement (vocabulaire mélioratif / dépréciatif)',
            titleAr: 'التعبير عن التقييم (المعجم الإيجابي والسلبي)',
            objective: 'Distinguer le vocabulaire valorisant (mélioratif) et dévalorisant (dépréciatif).',
            rules: [
              {
                title: "Vocabulaire Mélioratif vs Dépréciatif",
                titleAr: "المعجم الاستحساني مقابل المعجم الاستهجاني",
                explanation: "• Mélioratif (إيجابي): splendide, admirable, riche, féerique.\n• Dépréciatif (سلبي): laid, insalubre, bruyant, négligé.",
                examples: [
                  { fr: "Un paysage féerique (Mélioratif)", ar: "منظر ساحر (إيجابي)" },
                  { fr: "Une rue bruyante (Dépréciatif)", ar: "شارع صاخب (سلبي)" }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'grammaire',
        title: 'Grammaire',
        titleAr: 'القواعد والنحو',
        icon: 'rule',
        color: 'text-secondary',
        bgColor: 'bg-secondary-container',
        topics: [
          {
            id: 'p1-gram-1',
            title: '1. Utiliser les verbes d’opinion',
            titleAr: 'استعمال أفعال الرأي للتعبير عن وجهة النظر',
            objective: 'Exprimer son avis personnel grâce à des verbes comme : penser, croire, estimer, juger, trouver que.',
            rules: [
              {
                title: "Les verbes d'opinion",
                titleAr: "أفعال الرأي",
                explanation: "Les verbes d'opinion introduisent une idée personnelle. Exexmples : Je pense que..., Je crois que..., J'estime que..., Je trouve que...",
                examples: [
                  { fr: "Je pense que le patrimoine algérien est unique.", ar: "أظن أن التراث الجزائري فريد من نوعه." },
                  { fr: "Je trouve que ce paysage est magnifique.", ar: "أجد أن هذا المنظر جميل جداً." }
                ]
              }
            ],
            quizQuestions: [
              {
                id: 'gq1',
                question: "Lequel de ces verbes est un verbe d'opinion ?",
                options: ["Manger", "Penser", "Courir", "Dormir"],
                answerIndex: 1,
                explanation: "« Penser » (أفكّر / أظن) exprime un jugement ou une opinion personnelle."
              }
            ]
          },
          {
            id: 'p1-gram-2',
            title: '2. La proposition subordonnée complétive et relative avec « que / qui »',
            titleAr: 'الجملة الموصولة والمكملة باستعمال que و qui',
            objective: 'Distinguer la complétive (après un verbe d\'opinion) et la relative (après un nom).',
            rules: [
              {
                title: "Complétive vs Relative",
                titleAr: "الفرق بين الجملة المكملة والجملة الموصولة",
                explanation: "• Complétive : placée après un VERBE (ex: Je pense [que la ville est belle]).\n• Relative : placée après un NOM (ex: La ville [que j'ai visitée] est belle).",
                examples: [
                  { fr: "Je sais que l'Algérie est grande (Complétive).", ar: "أعلم أن الجزائر كبيرة." },
                  { fr: "Le guide qui accompagne les touristes (Relative).", ar: "المرشد الذي يرافق السياح." }
                ]
              }
            ]
          },
          {
            id: 'p1-gram-3',
            title: '3. Articuler le rapport logique Cause / Conséquence',
            titleAr: 'التعبير عن علاقة السبب والنتيجة',
            objective: 'Exprimer la cause (parce que, car, grâce à) et la conséquence (donc, c\'est pourquoi, par conséquent).',
            rules: [
              {
                title: "La Cause et la Conséquence",
                titleAr: "السبب والنتيجة",
                explanation: "• Cause (السبب) : parce que, car, en raison de.\n• Conséquence (النتيجة) : donc, c'est pourquoi, par conséquent.",
                examples: [
                  { fr: "Les touristes viennent car le paysage est sublime.", ar: "يأتي السياح لأن المنظر رائع." },
                  { fr: "Le climat est doux, donc nous voyageons.", ar: "الطقس معتدل، إذن نحن نسافر." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'conjugaison',
        title: 'Conjugaison',
        titleAr: 'الصرف والتحويل',
        icon: 'sync_alt',
        color: 'text-on-tertiary-fixed-variant',
        bgColor: 'bg-tertiary-fixed-dim',
        topics: [
          {
            id: 'p1-conj-1',
            title: '1. Le présent de l’indicatif',
            titleAr: 'زمن الحاضر (Présent de l\'indicatif)',
            objective: 'Conjuguer correctement les verbes du 1er, 2ème et 3ème groupe au présent.',
            rules: [
              {
                title: "Les terminaisons du Présent",
                titleAr: "نهايات زمن الحاضر",
                explanation: "• 1er groupe (-er) : -e, -es, -e, -ons, -ez, -ent.\n• 2ème groupe (-ir) : -is, -is, -it, -issons, -issez, -issent.\n• Verbes d'opinion utiles : Penser (je pense), Préférer (je préfère), Être (je suis), Avoir (j'ai).",
                examples: [
                  { fr: "Nous visitons la Casbah.", ar: "نحن نزور القصبة." },
                  { fr: "Ils choisissent une belle destination.", ar: "هم يختارون وجهة جميلة." }
                ]
              }
            ]
          },
          {
            id: 'p1-conj-2',
            title: '2. Manipuler le présent de narration',
            titleAr: 'استعمال حاضر السرد والقص',
            objective: 'Utiliser le présent pour rendre le récit vivant et dynamique.',
            rules: [
              {
                title: "Le Présent de Narration",
                titleAr: "حاضر السرد",
                explanation: "On emploie le présent au milieu d'un récit pour rapporter des événements passés comme s'ils se déroulaient sous nos yeux.",
                examples: [
                  { fr: "Soudain, le soleil se lève sur les dunes d'Ourgla.", ar: "فجأة، تشرق الشمس على كثبان ورقلة." }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'p2',
    code: 'PROJET 02',
    title: 'Vivre ensemble en paix',
    titleAr: 'العيش معاً في سلام',
    description: "Apprends à structurer un dialogue argumentatif, utiliser les signes de ponctuation et exprimer le respect et la solidarité.",
    unlocked: true,
    progressPercent: 30,
    icon: 'group',
    categories: [
      {
        id: 'oral',
        title: 'Oral',
        titleAr: 'التعبير الشفهي والحوار',
        icon: 'record_voice_over',
        color: 'text-primary',
        bgColor: 'bg-primary-container',
        topics: [
          {
            id: 'p2-oral-1',
            title: '1. Échanges d’arguments sous forme dialoguée à l\'oral',
            titleAr: 'تبادل الحجج في شكل حوار شفهي',
            objective: 'Échanger des arguments avec courtoisie dans un débat oral.',
            audioText: "— Pourquoi penses-tu que la solidarité est importante en classe ?\n— Parce qu'elle permet d'aider les camarades en difficulté et de créer un climat de fraternité.",
            dialogue: [
              {
                speaker: 'Anis',
                textFr: "Selon moi, la politesse est la base du vivre-ensemble.",
                textAr: "في رأيي، اللباقة هي أساس العيش معاً."
              },
              {
                speaker: 'Sarra',
                textFr: "Absolument ! Dire « bonjour » et « merci » montre du respect envers autrui.",
                textAr: "بالتأكيد! قول «صباح الخير» و«شكراً» يظهر الاحترام للآخرين."
              }
            ],
            oralQuestions: [
              {
                id: 'p2-oq1',
                question: "De quoi parlent Anis et Sarra dans le dialogue ?",
                options: ["Du sport", "De la politesse et du vivre-ensemble", "Des vacances", "Des mathématiques"],
                answerIndex: 1,
                explanation: "Anis et Sarra discutent de la politesse comme base du vivre-ensemble."
              }
            ]
          },
          {
            id: 'p2-oral-2',
            title: '2. Comprendre et produire un argumentaire structuré à l\'oral',
            titleAr: 'تقديم حجج منظمة ومقنعة شفهياً',
            objective: 'Organiser un discours oral avec des arguments enchaînés.',
            audioText: "Pour bien vivre ensemble à l'école, il faut respecter trois règles majeures. Premièrement, écouter l'autre sans l'interrompre. Deuxièmement, refuser toute forme de violence. Enfin, s'entraider lors des travaux de groupe.",
            oralQuestions: [
              {
                id: 'p2-oq2',
                question: "Combien de règles sont citées pour bien vivre à l'école ?",
                options: ["Deux règles", "Trois règles majeures", "Dix règles", "Une seule"],
                answerIndex: 1,
                explanation: "Le texte mentionne : « Premièrement... Deuxièmement... Enfin... » soit trois règles."
              }
            ]
          }
        ]
      },
      {
        id: 'ecrit',
        title: 'Écrit',
        titleAr: 'الفهم والتعبير الكتابي',
        icon: 'edit_document',
        color: 'text-tertiary',
        bgColor: 'bg-tertiary-container',
        topics: [
          {
            id: 'p2-ecrit-1',
            title: '1. Comprendre et produire des arguments dans un échange',
            titleAr: 'فهم وصياغة الحجج في مواقف التبادل والحوار',
            objective: 'Lire un texte dialogué et analyser les répliques argumentatives.',
            readingPassage: {
              title: "Dialogue sur le Respect et la Tolérance",
              titleAr: "حوار حول الاحترام والتسامح",
              text: "Dans la cour de récréation, deux élèves discutent du respect de la différence.\n\n— Yacine : « Pourquoi doit-on accepter ceux qui sont différents de nous ? »\n— Amel : « C'est primordial ! D'une part, la diversité enrichit notre culture et notre esprit. D'autre part, chaque être humain a droit à la dignité et à la bienveillance. »\n— Yacine : « Tu as raison, le racisme et la discrimination n'ont pas leur place dans notre école. »",
              vocabularyList: [
                { wordFr: "Primordial", wordAr: "أساسي / جوهري", meaningFr: "Trè important et indispensable" },
                { wordFr: "Bienveillance", wordAr: "طيبة / عطف", meaningFr: "Disposition à vouloir du bien" }
              ],
              questions: [
                {
                  id: 'p2-eq1',
                  question: "Quel est le sujet principal du dialogue entre Yacine et Amel ?",
                  options: [
                    "Le respect de la différence et la tolérance",
                    "Les jeux vidéo",
                    "L'histoire de la géographie",
                    "Les repas de la cantine"
                  ],
                  answerIndex: 0,
                  explanation: "Amel explique pourquoi la diversité et le respect de l'autre sont essentiels."
                }
              ],
              productionExercise: {
                prompt: "Rédige une courte réplique pour expliquer pourquoi l'entraide est importante entre camarades.",
                promptAr: "اكتب إجابة قصيرة تشرح فيها أهمية التعاون بين الزملاء.",
                hint: "Commence par : L'entraide est importante parce que...",
                sampleAnswer: "L'entraide est importante parce qu'elle permet à chacun de réussir et de ne jamais se sentir seul."
              }
            }
          }
        ]
      },
      {
        id: 'vocabulaire',
        title: 'Vocabulaire',
        titleAr: 'المفردات والمعجم',
        icon: 'translate',
        color: 'text-on-primary-fixed-variant',
        bgColor: 'bg-primary-fixed-dim',
        topics: [
          {
            id: 'p2-voc-1',
            title: '1. Champ lexical et mots de la même famille',
            titleAr: 'الحقل الدلالي والكلمات من نفس العائلة',
            objective: 'Identifier le champ lexical de la paix et former des mots de la même famille (ex: tolérer, tolérance, tolérant).',
            rules: [
              {
                title: "Les mots de la même famille",
                titleAr: "كلمات من نفس العائلة",
                explanation: "Ce sont des mots qui possèdent le même radical : Égal -> Égalité -> Également. Frère -> Fraternité -> Fraternelle.",
                examples: [
                  { fr: "Paix -> Paisible -> Paisiblement", ar: "سلام -> هادئ/سالم -> بسلام" },
                  { fr: "Solidaire -> Solidarité", ar: "متضامن -> تضامن" }
                ]
              }
            ]
          },
          {
            id: 'p2-voc-2',
            title: '2. Les signes typographiques dans un dialogue',
            titleAr: 'علامات الترقيم في الحوار',
            objective: 'Utiliser les deux-points (:), les guillemets (« ») et les tirets (—) dans la ponctuation du dialogue.',
            rules: [
              {
                title: "La ponctuation du dialogue",
                titleAr: "علامات ترقيم الحوار",
                explanation: "• Les deux-points (:) introduisent les paroles.\n• Les guillemets (« ») encadrent le dialogue.\n• Le tiret (—) marque le changement d'interlocuteur.",
                examples: [
                  { fr: "Il dit : « Soyons unis ! »", ar: "قال: «لنكن متحدين!»" }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'grammaire',
        title: 'Grammaire',
        titleAr: 'القواعد والنحو',
        icon: 'rule',
        color: 'text-secondary',
        bgColor: 'bg-secondary-container',
        topics: [
          {
            id: 'p2-gram-1',
            title: '1. La proposition circonstancielle de But',
            titleAr: 'جملة الهدف والغاية (Le But)',
            objective: 'Exprimer l\'intention et le but (pour que, afin que + subjonctif / pour, afin de + infinitif).',
            rules: [
              {
                title: "L'expression du but",
                titleAr: "التعبير عن الهدف",
                explanation: "• Pour + Infinitif : Il dialogue pour résoudre le conflit.\n• Pour que + Subjonctif : Il parle calmement pour que tout le monde comprenne.",
                examples: [
                  { fr: "Nous nous entraidons afin de réussir ensemble.", ar: "نتعاون من أجل النجاح معاً." }
                ]
              }
            ]
          },
          {
            id: 'p2-gram-2',
            title: '2. Les verbes de parole au présent',
            titleAr: 'أفعال القول والحديث',
            objective: 'Employer les verbes d\'introduction du dialogue : dire, affirmer, déclarer, répondre, ajouter, s\'exclamer.',
            rules: [
              {
                title: "Les verbes de parole",
                titleAr: "أفعال الكلام",
                explanation: "Ces verbes précisent de quelle façon la personne s'exprime (dire, crier, chuchoter, répéter, demander).",
                examples: [
                  { fr: "« Respectons nos différences ! », s'exclame l'enseignant.", ar: "«لنحترم اختلافاتنا!»، هتف المعلم." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'conjugaison',
        title: 'Conjugaison',
        titleAr: 'الصرف والتحويل',
        icon: 'sync_alt',
        color: 'text-on-tertiary-fixed-variant',
        bgColor: 'bg-tertiary-fixed-dim',
        topics: [
          {
            id: 'p2-conj-1',
            title: '1. Le présent du subjonctif en situation',
            titleAr: 'صيغة الشك والرغبة (Présent du subjonctif)',
            objective: 'Conjuguer les verbes au subjonctif présent après « il faut que » ou verbes de volonté.',
            rules: [
              {
                title: "Le Subjonctif Présent",
                titleAr: "الحاضر المنصوب / صيغة الشك",
                explanation: "Terminaisons : -e, -es, -e, -ions, -iez, -ent.\nExexmples : Il faut que tu sois poliment. Il faut que nous soyons solidaires.",
                examples: [
                  { fr: "Il faut que nous écoutions les conseils.", ar: "يجب أن نستمع إلى النصائح." }
                ]
              }
            ]
          },
          {
            id: 'p2-conj-2',
            title: '2. Du style direct au style indirect',
            titleAr: 'التحويل من الخطاب المباشر إلى الخطاب غير المباشر',
            objective: 'Transformer les phrases déclaratives au style indirect sans changer le temps au présent.',
            rules: [
              {
                title: "Style Direct et Style Indirect",
                titleAr: "الأسلوب المباشر وغير المباشر",
                explanation: "• Direct : Ali dit : « Je respecte mes amis. »\n• Indirect : Ali dit qu'il respecte ses amis.",
                examples: [
                  { fr: "Nadir affirme : « La paix est essentielle. » -> Nadir affirme que la paix est essentielle.", ar: "يؤكد نادير أن السلام أساسي." }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'p3',
    code: 'PROJET 03',
    title: 'Protégeons la Nature !',
    titleAr: 'حماية الطبيعة والبيئة',
    description: "Rédige des messages de sensibilisation pour protéger les forêts, lutter contre la pollution et préserver la biodiversité.",
    unlocked: true,
    progressPercent: 15,
    icon: 'nature',
    categories: [
      {
        id: 'oral',
        title: 'Oral',
        titleAr: 'التحسيس والتعبير الشفهي',
        icon: 'record_voice_over',
        color: 'text-primary',
        bgColor: 'bg-primary-container',
        topics: [
          {
            id: 'p3-oral-1',
            title: '1. Message argumentatif de sensibilisation sur une cause publique',
            titleAr: 'رسالة حجاجية شفهية للتوعية بقضية عامة',
            objective: "Sensibiliser l'auditoire à la protection de l'environnement et au recyclage.",
            audioText: "Chers camarades, la planète Terre est en danger ! Nous devons impérativement réduire notre consommation de plastique et planter des arbres pour lutter contre le réchauffement climatique.",
            oralQuestions: [
              {
                id: 'p3-oq1',
                question: "Quelle action est proposée pour lutter contre le réchauffement climatique ?",
                options: ["Jeter du plastique", "Planter des arbres et réduire le plastique", "Couper les forêts", "Gaspiller l'eau"],
                answerIndex: 1,
                explanation: "L'orateur incite à planter des arbres et réduire l'usage du plastique."
              }
            ]
          },
          {
            id: 'p3-oral-2',
            title: '2. Message argumentatif qui incite à agir',
            titleAr: 'رسالة حجاجية شفهية تحث على المبادرة والعمل',
            objective: 'Lancer un appel à l\'action fort et engageant.',
            audioText: "N'attendons plus ! Agissons dès aujourd'hui pour garder nos plages et nos forêts propres. Chaque geste compte pour préserver notre avenir !",
            oralQuestions: [
              {
                id: 'p3-oq2',
                question: "Quel est l'objectif de cet appel oral ?",
                options: ["Inciter à agir immédiatement", "Dormir", "Ignorer les déchets", "Annuler la journée écologie"],
                answerIndex: 0,
                explanation: "L'orateur utilise des verbes d'action au présent pour inciter à l'action immédiate."
              }
            ]
          }
        ]
      },
      {
        id: 'ecrit',
        title: 'Écrit',
        titleAr: 'الفهم والتعبير الكتابي',
        icon: 'edit_document',
        color: 'text-tertiary',
        bgColor: 'bg-tertiary-container',
        topics: [
          {
            id: 'p3-ecrit-1',
            title: '1. Message argumentatif de sensibilisation à l\'écrit',
            titleAr: 'نص تحسيسي مكتوب للتوعية البيئية',
            objective: 'Comprendre la structure d\'un texte engagé pour l\'environnement.',
            readingPassage: {
              title: "Sauvons la Forêt Algérienne !",
              titleAr: "أنقذوا الغابة الجزائرية!",
              text: "La forêt est un patrimoine naturel inestimable qu'il faut protéger à tout prix.\n\nD'une part, les arbres produisent l'oxygène indispensable à la respiration de tous les êtres vivants. D'autre part, la forêt constitue l'habitat naturel de milliers d'espèces animales et végétales menacees par les incendies et la déforestation.\n\nEn conclusion, protégeons nos forêts en évitant de jeter des détritus et en participant aux campagnes de reboisement !",
              vocabularyList: [
                { wordFr: "Détritus", wordAr: "نفايات / قمام", meaningFr: "Déchets ou ordures jetés" },
                { wordFr: "Reboisement", wordAr: "إعادة التشجير", meaningFr: "Action de planter de nouveaux arbres" }
              ],
              questions: [
                {
                  id: 'p3-eq1',
                  question: "Pourquoi les arbres sont-ils indispensables selon le texte ?",
                  options: [
                    "Parce qu'ils produisent l'oxygène nécessaire à la vie",
                    "Parce qu'ils prennent trop de place",
                    "Parce qu'ils empêchent le soleil de briller",
                    "Parce qu'ils fabriquent du plastique"
                  ],
                  answerIndex: 0,
                  explanation: "Le texte précise que les arbres produisent l'oxygène indispensable."
                }
              ],
              productionExercise: {
                prompt: "Rédige un slogan éco-citoyen de 2 phrases pour inciter tes camarades à ne pas gaspiller l'eau.",
                promptAr: "اكتب شعاراً بيئياً من جملتين تحث فيه زملائك على عدم تبذير الماء.",
                hint: "Exemple : L'eau est la vie ! Économisons chaque goutte...",
                sampleAnswer: "L'eau est une ressource précieuse et limitée. Économisons chaque goutte pour préserver notre planète !"
              }
            }
          }
        ]
      },
      {
        id: 'vocabulaire',
        title: 'Vocabulaire',
        titleAr: 'المفردات والمعجم',
        icon: 'translate',
        color: 'text-on-primary-fixed-variant',
        bgColor: 'bg-primary-fixed-dim',
        topics: [
          {
            id: 'p3-voc-1',
            title: '1. Synonymes et Antonymes',
            titleAr: 'المرادفات والأضداد',
            objective: 'Employer les synonymes (préserver = protéger) et les antonymes (pollué ≠ propre).',
            rules: [
              {
                title: "Synonymes et Antonymes de l'environnement",
                titleAr: "مرادفات وأضداد معجم البيئة",
                explanation: "• Synonymes (=) : Protéger = Préserver. Déchet = Ordure.\n• Antonymes (≠) : Propre ≠ Pollué. Économiser ≠ Gaspiller.",
                examples: [
                  { fr: "Préserver la nature = La protéger.", ar: "الحفاظ على الطبيعة = حمايتها." },
                  { fr: "Une eau pure ≠ Une eau souillée.", ar: "ماء نقي عكس ماء ملوث." }
                ]
              }
            ]
          },
          {
            id: 'p3-voc-2',
            title: '2. Champ thématique de l\'environnement',
            titleAr: 'المجال الموضوعاتي للبيئة والطبيعة',
            objective: 'Maitriser le vocabulaire technique : biodiversité, recyclage, énergie renouvelable, déforestation.',
            rules: [
              {
                title: "Le vocabulaire écologique",
                titleAr: "المعجم البيئي",
                explanation: "Mots clés : Le tri sélectif (الفرز الانتقائي), Le recyclage (إعادة التدوير), L'énergie solaire (الطاقة الشمسية).",
                examples: [
                  { fr: "Le recyclage permet de donner une seconde vie aux objets.", ar: "إعادة التدوير تمنح حياة ثانية للأشياء." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'grammaire',
        title: 'Grammaire',
        titleAr: 'القواعد والنحو',
        icon: 'rule',
        color: 'text-secondary',
        bgColor: 'bg-secondary-container',
        topics: [
          {
            id: 'p3-gram-1',
            title: '1. La proposition circonstancielle de Condition',
            titleAr: 'جملة الشرط (La Condition)',
            objective: 'Exprimer la condition avec Si + présent -> futur / à condition que + subjonctif.',
            rules: [
              {
                title: "L'expression de la condition",
                titleAr: "التعبير عن الشرط",
                explanation: "• Si + Présent de l'indicatif -> Futur simple.\nExemple : Si nous protégeons les arbres, la forêt survivra.",
                examples: [
                  { fr: "Si tu récycles tes déchets, tu sauves la planète.", ar: "إذا أعدت تدوير نفاياتك، ستنقذ كوكبك." }
                ]
              }
            ]
          },
          {
            id: 'p3-gram-2',
            title: '2. La proposition circonstancielle d’Opposition',
            titleAr: 'جملة التضاد والتعارض (L\'Opposition)',
            objective: 'Exprimer l\'opposition avec mais, bien que (+ subjonctif), pourtant, même si.',
            rules: [
              {
                title: "L'expression de l'opposition",
                titleAr: "التعبير عن التعارض والتضاد",
                explanation: "Exexmples : Bien que la tâche soit difficile, nous continuons à nettoyer la plage. Il fait chaud mais nous plantons des arbres.",
                examples: [
                  { fr: "Même si les incendies détruisent la forêt, la nature renaîtra.", ar: "رغم أن الحرائق تدمر الغابة، فإن الطبيعة ستستعيد حياتها." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'conjugaison',
        title: 'Conjugaison',
        titleAr: 'الصرف والتحويل',
        icon: 'sync_alt',
        color: 'text-on-tertiary-fixed-variant',
        bgColor: 'bg-tertiary-fixed-dim',
        topics: [
          {
            id: 'p3-conj-1',
            title: '1. Articuler Indicatif, Subjonctif et Conditionnel',
            titleAr: 'التنسيق بين صيغ الإخبار والشك والشرط',
            objective: 'Choisir le bon mode verbal selon la nuance : certitude (indicatif), obligation/doute (subjonctif), souhait/hypothèse (conditionnel).',
            rules: [
              {
                title: "Choix des modes verbaux",
                titleAr: "اختيار الصيغة الفعلية المناسبة",
                explanation: "• Indicatif (Certitude) : Je sais que l'eau est précieuse.\n• Subjonctif (Obligation) : Il faut que nous préservions l'eau.\n• Conditionnel (Souhait) : J'aimerais planter un arbre.",
                examples: [
                  { fr: "J'aimerais que tous les enfants soient éco-citoyens.", ar: "أتمنى أن يكون جميع الأطفال مواطنين بيئيين." }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
