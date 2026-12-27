import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m3R28Id = "which-contacts-remain";
const meta = {
  "title": [
    "Две группы контактов",
    "Two groups of contacts",
    "Байланыстардың екі тобы"
  ],
  "opening": [
    "В цифровой сети отметили две группы контактов. Сравните карты.",
    "Two groups of contacts are marked in a digital network. Compare the maps.",
    "Цифрлық желіде байланыстардың екі тобы белгіленді. Карталарды салыстырыңыз."
  ],
  "profile": [
    "Учебная модель перестройки синапсов",
    "Teaching model of synaptic remodeling",
    "Синапстардың қайта құрылу оқу моделі"
  ],
  "summary": [
    "Метка распознавания вносит вклад в разницу сохранности между группами, но не объясняет всю потерю.",
    "The recognition tag contributes to the retention difference without explaining all losses.",
    "Тану белгісі сақталу айырмасына үлес қосады, бірақ барлық жоғалуды түсіндірмейді."
  ],
  "adaptation": [
    "Schafer и соавт. изучали активностно-зависимое поглощение контактов микроглией и связь с комплементом. Здесь нет их данных или протокола.",
    "Schafer and colleagues studied activity-linked synaptic engulfment and complement. No study data or procedures are reproduced.",
    "Schafer және әріптестері микроглияның белсенділікке тәуелді жұтуын және комплементті зерттеген. Олардың деректері мен әдісі қайталанбайды."
  ],
  "hint": [
    "Разделите карту, активность и механизм.",
    "Separate the map, activity and mechanism.",
    "Картаны, белсенділікті және механизмді ажыратыңыз."
  ],
  "citation": "Schafer et al. (2012). Microglia Sculpt Postnatal Neural Circuits in an Activity and Complement-Dependent Manner",
  "href": "https://pubmed.ncbi.nlm.nih.gov/22632727/"
} as const;
const rows = [
  {
    "key": "baseline",
    "correct": 1,
    "title": [
      "Исходная карта",
      "Starting map",
      "Бастапқы карта"
    ],
    "situation": [
      "Развивающаяся сеть полностью цифровая.",
      "The developing network is entirely digital.",
      "Дамып жатқан желі толық цифрлық."
    ],
    "newData": [
      "A и B начинают с десяти отмеченных контактов.",
      "A and B start with ten marked contacts each.",
      "A және B он белгіленген байланыстан бастайды."
    ],
    "task": [
      "Как определить, какие контакты сохранились?",
      "How can you tell which contacts remained?",
      "Қай байланыс сақталғанын қалай білеміз?"
    ],
    "mechanism": [
      "Сохранность требует повторного наблюдения исходных позиций. Число в конце без исходного знаменателя не разделяет потерю и разные стартовые размеры.",
      "Retention requires following the original sites. Endpoint counts alone cannot distinguish loss from unequal group sizes at baseline.",
      "Сақталуды анықтау үшін бастапқы орындарды қайталап бақылаймыз. Бастапқы сансыз соңғы өлшем жоғалу мен топ көлемі айырмасын ажыратпайды."
    ],
    "options": [
      [
        "1",
        [
          "Считать клетки.",
          "Count cells.",
          "Жасушаларды санау."
        ],
        [
          "Контакты отдельно не видны.",
          "Contacts are not tracked separately.",
          "Байланыстар бөлек қадағаланбайды."
        ],
        [
          "Клетка и контакт — разные единицы.",
          "A cell and a contact are different units.",
          "Жасуша мен байланыс бөлек бірліктер."
        ]
      ],
      [
        "2",
        [
          "Учитывать те же десять мест в каждой группе.",
          "Track the same ten sites per group.",
          "Әр топта сол он орынды қадағалау."
        ],
        [
          "У каждого места есть исходная отметка.",
          "Each site has a starting label.",
          "Әр орынның бастапқы белгісі бар."
        ],
        [
          "Доли сохранности сравнимы.",
          "Retention fractions can be compared.",
          "Сақталу үлестерін салыстыруға болады."
        ]
      ],
      [
        "3",
        [
          "Считать только яркие пятна.",
          "Count only bright spots.",
          "Тек жарық дақтарды санау."
        ],
        [
          "Слабые метки теряются из учёта.",
          "Fainter labels drop out of the count.",
          "Күңгірт белгілер санақтан қалады."
        ],
        [
          "Яркость не равна сохранности.",
          "Brightness is not retention.",
          "Жарықтық сақталуға тең емес."
        ]
      ]
    ]
  },
  {
    "key": "counts",
    "correct": 2,
    "title": [
      "Сохранность контактов",
      "Contact retention",
      "Байланыстардың сақталуы"
    ],
    "situation": [
      "Активность в группах различается по условию.",
      "Activity differs by model design.",
      "Модель шарты бойынша белсенділік әртүрлі."
    ],
    "newData": [
      "A: 10 событий/мин, осталось 8/10. B: 3 события/мин, осталось 4/10.",
      "A: 10 events/min, 8/10 remain. B: 3 events/min, 4/10 remain.",
      "A: 10 оқиға/мин, 8/10 сақталды. B: 3 оқиға/мин, 4/10 сақталды."
    ],
    "task": [
      "Что следует только из этих данных?",
      "What follows from these data alone?",
      "Осы деректердің өзінен не шығады?"
    ],
    "mechanism": [
      "Сохранность выше в более активной группе: 80% против 40%. Совпадение с активностью само по себе не определяет клеточный механизм.",
      "Retention is higher in the more active group: 80% versus 40%. Association with activity alone does not identify the cellular mechanism.",
      "Белсенді топта сақталу жоғары: 80% және 40%. Белсенділікпен байланыс жасушалық механизмді өздігінен анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "В B потеряно четыре контакта.",
          "B lost four contacts.",
          "B-де төрт байланыс жоғалды."
        ],
        [
          "Четыре осталось, шесть исчезло.",
          "Four remain and six were lost.",
          "Төртеуі қалды, алтауы жоғалды."
        ],
        [
          "Не смешивайте остаток с потерей.",
          "Distinguish remaining from lost.",
          "Қалғанын жоғалғанымен шатастырмаңыз."
        ]
      ],
      [
        "2",
        [
          "Эти данные доказывают именно участие комплемента.",
          "These data prove complement involvement.",
          "Осы дерек комплемент қатысуын дәлелдейді."
        ],
        [
          "Метки комплемента ещё не сравнивали.",
          "Complement-related tags have not been compared.",
          "Комплемент белгілері әлі салыстырылмады."
        ],
        [
          "Карта не устанавливает конкретную молекулу.",
          "The map does not identify a molecule.",
          "Карта нақты молекуланы анықтамайды."
        ]
      ],
      [
        "3",
        [
          "Сохранность выше в A.",
          "Retention is higher in A.",
          "A-да сақталу жоғары."
        ],
        [
          "Доли 8/10 и 4/10 имеют одинаковый знаменатель.",
          "The 8/10 and 4/10 fractions share the same denominator.",
          "8/10 және 4/10 үлестерінің бөлгіші бірдей."
        ],
        [
          "Сравнение описывает связь, не причину.",
          "The contrast describes association, not causation.",
          "Салыстыру байланысты сипаттайды, себепті емес."
        ]
      ]
    ]
  },
  {
    "key": "cargo",
    "correct": 0,
    "title": [
      "Граница микроглии",
      "The microglial boundary",
      "Микроглия шекарасы"
    ],
    "situation": [
      "Датчик разделяет внутренний компартмент и наружную поверхность.",
      "The readout distinguishes the cell interior from its surface.",
      "Өлшем жасуша іші мен сыртқы бетін ажыратады."
    ],
    "newData": [
      "Отмеченные фрагменты B чаще видны внутри микроглии.",
      "Labeled B fragments appear more often inside microglia.",
      "B-нің белгіленген бөліктері микроглия ішінде жиірек көрінеді."
    ],
    "task": [
      "Почему важна граница клетки?",
      "Why does the boundary matter?",
      "Жасуша шекарасы неліктен маңызды?"
    ],
    "mechanism": [
      "Внутренняя метка согласуется с поглощением части контакта. Она не доказывает, что микроглия была первой причиной исчезновения целого синапса.",
      "An internal label supports engulfment of contact material. It does not prove microglia initiated the entire contact’s loss.",
      "Ішкі белгі байланыс бөлігінің жұтылғанын қолдайды. Ол бүкіл синапстың жоғалуын микроглия бастағанын дәлелдемейді."
    ],
    "options": [
      [
        "1",
        [
          "Внутренняя метка подтверждает поглощение материала сильнее, чем соседство.",
          "Internal labeling supports material engulfment more than proximity does.",
          "Ішкі белгі материалдың жұтылуын көршілестіктен жақсырақ қолдайды."
        ],
        [
          "Журнал разделяет сигналы у поверхности и внутри.",
          "The log distinguishes surface and internal signals.",
          "Журнал беткі және ішкі сигналдарды ажыратады."
        ],
        [
          "Данные уточняют положение, но не всю причинную последовательность.",
          "The result clarifies location, not the full causal sequence.",
          "Нәтиже орынды анықтайды, бірақ толық себептік ретті емес."
        ]
      ],
      [
        "2",
        [
          "Достаточно увидеть микроглию рядом.",
          "Nearby microglia alone prove engulfment.",
          "Жақындағы микроглияны көру жеткілікті."
        ],
        [
          "Некоторые метки остаются снаружи.",
          "Some labels remain outside.",
          "Кей белгілер сыртта қалады."
        ],
        [
          "Соседство слабее внутренней локализации.",
          "Proximity is weaker than an internal localization.",
          "Көршілестік ішкі орналасудан әлсіз дәлел."
        ]
      ],
      [
        "3",
        [
          "Внутренняя метка доказывает гибель целого нейрона.",
          "An internal label proves a whole neuron died.",
          "Ішкі белгі тұтас нейронның өлгенін дәлелдейді."
        ],
        [
          "Прослеживается фрагмент контакта, не вся клетка.",
          "The tracker labels contact material, not a whole cell.",
          "Белгі тұтас жасушаны емес, байланыс бөлігін қадағалайды."
        ],
        [
          "Часть контакта не равна нейрону.",
          "A contact fragment is not a neuron.",
          "Байланыс бөлігі нейрон емес."
        ]
      ]
    ]
  },
  {
    "key": "tag",
    "correct": 2,
    "title": [
      "Переключатель распознавания",
      "A recognition switch",
      "Тану ауыстырғышы"
    ],
    "situation": [
      "Цифровой переключатель снимает только модельную метку, представляющую вклад комплемента.",
      "A software toggle removes only a modeled tag representing complement involvement.",
      "Цифрлық ауыстырғыш комплемент үлесін бейнелейтін модельдік белгіні ғана өшіреді."
    ],
    "newData": [
      "При прежней активности теперь A 8/10, B 7/10 вместо 8/10 и 4/10.",
      "With activity unchanged, A now has 8/10 and B 7/10 instead of 8/10 and 4/10.",
      "Белсенділік өзгермей, енді A 8/10, B 7/10; бұрын 8/10 және 4/10 еді."
    ],
    "task": [
      "Что добавляет эта цифровая проверка?",
      "What does this digital control add?",
      "Бұл цифрлық бақылау нені қосады?"
    ],
    "mechanism": [
      "Разница уменьшается с четырёх контактов до одного. В данном программном сравнении метка участвует в распределении потерь, но не является единственным фактором.",
      "The retention gap shrinks from four contacts to one. In this software comparison the tag contributes to differential loss but is not the only influence.",
      "Сақталу айырмасы төрт байланыстан бірге дейін азаяды. Бұл цифрлық салыстыруда белгі әркелкі жоғалуға үлес қосады, бірақ жалғыз фактор емес."
    ],
    "options": [
      [
        "1",
        [
          "Потери прекратились полностью.",
          "All loss stopped.",
          "Жоғалу толық тоқтады."
        ],
        [
          "В обеих группах всё ещё меньше десяти.",
          "Both groups remain below ten.",
          "Екі топта да әлі оннан аз."
        ],
        [
          "Часть контактов всё ещё потеряна.",
          "Some contacts are still lost.",
          "Кей байланыстар әлі жоғалады."
        ]
      ],
      [
        "2",
        [
          "У B изменилась активность.",
          "B activity changed.",
          "B белсенділігі өзгерді."
        ],
        [
          "Настройки частоты событий прежние.",
          "Event-rate settings are unchanged.",
          "Оқиға жиілігі өзгермеген."
        ],
        [
          "Менялась модельная метка, а не вход.",
          "The model tag changed, not the input.",
          "Кіріс емес, модельдік белгі өзгерді."
        ]
      ],
      [
        "3",
        [
          "Метка объясняет часть различия между A и B.",
          "The tag contributes to the retention gap between A and B.",
          "Белгі A мен B айырмасының бір бөлігін түсіндіреді."
        ],
        [
          "В B сохранилось на три контакта больше; A остаётся на 8/10.",
          "B retains three more contacts; A stays at 8/10.",
          "B-де үш байланыс артық сақталады, A 8/10 күйінде."
        ],
        [
          "Цифровая проба выделяет влияние переключателя.",
          "The digital control isolates the toggle’s influence.",
          "Цифрлық бақылау ауыстырғыш әсерін бөледі."
        ]
      ]
    ]
  },
  {
    "key": "cells",
    "correct": 1,
    "title": [
      "Сохранность клетки и контакта",
      "Cell versus contact retention",
      "Жасуша мен байланыстың сақталуы"
    ],
    "situation": [
      "Появилась независимая карта зарегистрированных тел нейронов.",
      "An independent map of recorded cell bodies is available.",
      "Тіркелген нейрон денелерінің тәуелсіз картасы бар."
    ],
    "newData": [
      "Число отмеченных сом не меняется при сокращении числа контактов.",
      "Labeled cell-body counts do not change as contact numbers fall.",
      "Байланыс саны азайғанда белгіленген сома саны өзгермейді."
    ],
    "task": [
      "Что эта карта помогает различить?",
      "What distinction does the map support?",
      "Бұл карта нені ажыратуға көмектеседі?"
    ],
    "mechanism": [
      "Сокращение числа контактов не эквивалентно исчезновению целых клеток. Однако один структурный счётчик не измеряет состояние или функцию каждого нейрона.",
      "Contact loss is not equivalent to loss of entire cells. A structural count does not establish the state or function of every neuron.",
      "Байланыс жоғалуы тұтас жасуша жоғалуына тең емес. Бірақ құрылымдық санақ әр нейронның күйі мен қызметін өлшемейді."
    ],
    "options": [
      [
        "1",
        [
          "Все нейроны функционально нормальны.",
          "Every neuron is functionally normal.",
          "Барлық нейронның қызметі қалыпты."
        ],
        [
          "Электрическая функция клеток не проверена.",
          "Cellular electrical function has not been tested.",
          "Жасушалардың электрлік қызметі тексерілмеген."
        ],
        [
          "Счёт не заменяет функциональное измерение.",
          "Counting is not a functional measure.",
          "Санақ қызметтік өлшем емес."
        ]
      ],
      [
        "2",
        [
          "Потеря конкретных контактов не равна потере отмеченных сом.",
          "Lost contacts are not equivalent to lost cell bodies.",
          "Жоғалған байланыс белгіленген соманың жоғалуына тең емес."
        ],
        [
          "Карты содержат разные структурные единицы.",
          "The maps track different structural units.",
          "Карталар бөлек құрылымдық бірліктерді бақылайды."
        ],
        [
          "Это поддерживает разграничение перестройки и гибели.",
          "This distinguishes remodeling from cell death.",
          "Бұл қайта құрылу мен жасуша өлімін ажыратады."
        ]
      ],
      [
        "3",
        [
          "Карта сом полностью заменяет карту синапсов.",
          "The soma map replaces the synapse map.",
          "Сома картасы синапс картасын толық алмастырады."
        ],
        [
          "При том же счёте сом контакты различаются.",
          "Contact counts differ despite stable soma counts.",
          "Сома саны тұрақты болса да, байланыстар саны өзгеше."
        ],
        [
          "Показатели отвечают на разные вопросы.",
          "The measures answer different questions.",
          "Өлшемдер әртүрлі сұраққа жауап береді."
        ]
      ]
    ]
  },
  {
    "key": "report",
    "correct": 0,
    "title": [
      "Граница объяснения",
      "Limits of the explanation",
      "Түсіндіру шегі"
    ],
    "situation": [
      "Сформулируйте итог только по вымышленному сценарию.",
      "Summarize the fictional case without generalizing beyond it.",
      "Ойдан шығарылған сценарий шегінде қорытынды жасаңыз."
    ],
    "newData": [
      "Данные относятся к одному условному временному окну развития.",
      "The numbers describe one simulated developmental interval.",
      "Сандар дамудың бір шартты кезеңін сипаттайды."
    ],
    "task": [
      "Что можно обобщить без переноса чисел?",
      "What generalizes without carrying the numbers over?",
      "Қайсысын сандарды телімей жалпылауға болады?"
    ],
    "mechanism": [
      "Микроглия и комплемент могут участвовать в перестройке контактов в зависимости от активности. Это не универсальное правило для каждой цепи, типа контакта или периода развития.",
      "Microglia and complement can contribute to activity-dependent contact refinement. This is not a rule for every circuit, contact type or developmental period.",
      "Микроглия мен комплемент белсенділікке тәуелді қайта құрылуға үлес қоса алады. Бұл әр тізбекке, байланыс түріне немесе даму кезеңіне ортақ ереже емес."
    ],
    "options": [
      [
        "1",
        [
          "Распознавание может менять сохранность в данной модели; цифры условны.",
          "Recognition can affect retention in this model; the counts are illustrative.",
          "Бұл модельде тану сақталуға ықпал етеді; сандар шартты."
        ],
        [
          "Отчёт отдельно отмечает тип модели и исходы.",
          "The note separates the model context and its outcomes.",
          "Есеп модель жағдайы мен нәтижелерін бөледі."
        ],
        [
          "Принцип отделён от вымышленных значений.",
          "The principle is separated from fictional values.",
          "Принцип шартты мәндерден бөлек."
        ]
      ],
      [
        "2",
        [
          "В любой системе слабые контакты исчезают полностью.",
          "Weak contacts always disappear completely.",
          "Кез келген жүйеде әлсіз байланыстар толық жоғалады."
        ],
        [
          "Даже в B часть контактов осталась.",
          "Some B contacts remain even here.",
          "Мұнда да B байланыстарының бір бөлігі қалған."
        ],
        [
          "Конкретный контраст не поддерживает универсального утверждения.",
          "The tested contrast does not support a universal claim.",
          "Тексерілген салыстыру әмбебап тұжырымды қолдамайды."
        ]
      ],
      [
        "3",
        [
          "По этим числам можно поставить диагноз.",
          "The counts yield a diagnosis.",
          "Бұл сандардан диагноз қоюға болады."
        ],
        [
          "В модели нет клинических наблюдений.",
          "The model does not contain clinical observations.",
          "Модельде клиникалық дерек жоқ."
        ],
        [
          "Учебная конструкция не диагностическое измерение.",
          "A teaching model is not a diagnostic measurement.",
          "Оқу моделі диагностикалық өлшем емес."
        ]
      ]
    ]
  }
] as const;

export function m3R28(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m3R28Id,moduleId:3,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R28Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
