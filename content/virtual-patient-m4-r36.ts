import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m4R36Id = "the-bag-handle";
const meta = {
  "title": [
    "Ручка сумки",
    "The Bag Handle",
    "Сөмке тұтқасы"
  ],
  "opening": [
    "Вымышленная пациентка, 29 лет, зимой с трудом разжимает кисть после того, как держала сумку. В помещении это бывает редко; между эпизодами руки работают обычно.",
    "A fictional 29-year-old patient has difficulty opening her hand after holding a bag outdoors in winter. It rarely happens indoors; her hands usually work normally between episodes.",
    "Ойдан шығарылған 29 жастағы пациент қыста далада сөмке ұстаған соң қолын ашуға қиналады. Үй ішінде сирек болады; эпизодтар арасында қолдары әдеттегідей жұмыс істейді."
  ],
  "summary": [
    "Повторные мышечные разряды после команды расслабить кисть указывают на продолжение электрической активности; холодовая зависимость допускает нарушение возбудимости, но не определяет конкретный канал.",
    "Repeated muscle discharges after intended release indicate ongoing electrical activity; cold sensitivity supports altered excitability without identifying a specific channel.",
    "Қолды босаңсыту ниетінен кейінгі қайталама бұлшықет разряды электрлік белсенділік жалғасқанын көрсетеді; суыққа тәуелділік қозғыштық өзгерісіне сай, бірақ нақты арнаны анықтамайды."
  ],
  "profile": [
    "Карточка вымышленного пациента",
    "Fictional patient chart",
    "Ойдан шығарылған пациент картасы"
  ],
  "adaptation": [
    "Статья обосновывает принцип; её записи, числа и процедуры не воспроизведены.",
    "The study supports the principle; its recordings, numbers and procedures are not reproduced.",
    "Мақала принципті негіздейді; оның жазбалары, сандары және әдісі қайталанбайды."
  ],
  "hint": [
    "Сопоставьте численные результаты и контроль.",
    "Compare the numbers and their control.",
    "Сандар мен бақылауды салыстырыңыз."
  ],
  "citation": "Weiss & Mayer (1997), Temperature-sensitive repetitive discharges in paramyotonia congenita",
  "href": "https://pubmed.ncbi.nlm.nih.gov/9040658/"
} as const;
const rows = [
  {
    "key": "release",
    "correct": 0,
    "title": [
      "Что затруднено",
      "What is difficult",
      "Не қиын?"
    ],
    "situation": [
      "Пациентка может уверенно удержать сумку, пока хочет её держать.",
      "She can hold the bag firmly as long as she intends to hold it.",
      "Пациент сөмкені ұстап тұрғысы келгенде оны нық ұстай алады."
    ],
    "newData": [
      "Задержка возникает при попытке отпустить ручку.",
      "The delay appears when she tries to let go.",
      "Кідіріс тұтқаны босатуға тырысқанда шығады."
    ],
    "task": [
      "Как точнее описать начальную жалобу?",
      "How should the initial complaint be described?",
      "Бастапқы шағымды қалай дәлірек сипаттаймыз?"
    ],
    "mechanism": [
      "Начало усилия и прекращение сокращения — разные стороны функции.",
      "Generating force and ending contraction are distinct functions.",
      "Күш туғызу мен жиырылуды тоқтату — қызметтің бөлек қырлары."
    ],
    "options": [
      [
        "1",
        [
          "Трудно прекратить хват",
          "Difficulty ending the grip",
          "Қармауды тоқтату қиын"
        ],
        [
          "Жалоба относится к отпусканию.",
          "Her complaint concerns release.",
          "Шағым босатуға қатысты."
        ],
        [
          "Это не то же самое, что неспособность сжать кисть.",
          "This is not inability to grip.",
          "Бұл қармай алмаумен бірдей емес."
        ]
      ],
      [
        "2",
        [
          "Сила хвата всегда отсутствует",
          "Grip strength is always absent",
          "Қармау күші әркез жоқ"
        ],
        [
          "Сумка удерживается уверенно.",
          "She holds the bag firmly.",
          "Ол сөмкені нық ұстайды."
        ],
        [
          "Перед отпусканием сила доступна.",
          "Force is available before release.",
          "Босатар алдында күш бар."
        ]
      ],
      [
        "3",
        [
          "Теряется чувствительность кисти",
          "Hand sensation is lost",
          "Қол сезімталдығы жоғалады"
        ],
        [
          "В истории нет жалобы на онемение.",
          "The history does not report numbness.",
          "Анамнезде ұю айтылмаған."
        ],
        [
          "Проблему следует описать без подмены симптома.",
          "Describe the complaint without substituting another symptom.",
          "Шағымды басқа белгімен алмастырмау керек."
        ]
      ]
    ]
  },
  {
    "key": "joint",
    "correct": 1,
    "title": [
      "Между эпизодами",
      "Between episodes",
      "Эпизодтар арасында"
    ],
    "situation": [
      "Между эпизодами пальцы сгибаются и разгибаются свободно.",
      "Between episodes the fingers bend and straighten freely.",
      "Эпизодтар арасында саусақтар еркін бүгіліп, жазылады."
    ],
    "newData": [
      "В описании нет боли, припухлости или стойкого ограничения пассивного движения.",
      "There is no described pain, swelling, or persistent passive limitation.",
      "Ауырсыну, ісіну не енжар қозғалыстың тұрақты шектелуі сипатталмаған."
    ],
    "task": [
      "Какая версия менее вероятна как полное объяснение?",
      "Which is less plausible as a complete explanation?",
      "Толық түсінік ретінде қайсысының ықтималы аз?"
    ],
    "mechanism": [
      "Стойкое механическое ограничение чаще сохраняется между сокращениями, тогда как здесь функция восстанавливается.",
      "A fixed mechanical limitation would be expected to persist between contractions, whereas function returns here.",
      "Тұрақты механикалық шектеу жиырылулар арасында сақталар еді, ал мұнда қызмет қалпына келеді."
    ],
    "options": [
      [
        "1",
        [
          "Эпизодическое нарушение расслабления",
          "Episodic difficulty relaxing",
          "Босаңсудың эпизодтық қиындауы"
        ],
        [
          "Между эпизодами нарушение исчезает.",
          "The difficulty is absent between episodes.",
          "Қиындық эпизодтар арасында жоқ."
        ],
        [
          "Периодичность совместима с эпизодическим феноменом.",
          "This time course fits an episodic finding.",
          "Бұл ағым эпизодтық құбылысқа сәйкес."
        ]
      ],
      [
        "2",
        [
          "Стойкая механическая блокировка сустава",
          "Fixed mechanical joint block",
          "Тұрақты механикалық буын бөгеті"
        ],
        [
          "Пассивный объём между эпизодами не ограничен.",
          "Passive range is unrestricted between episodes.",
          "Эпизод арасында енжар қимыл шектелмейді."
        ],
        [
          "Запись не поддерживает постоянную блокировку.",
          "The record does not support fixed locking.",
          "Жазба тұрақты бөгетті қолдамайды."
        ]
      ],
      [
        "3",
        [
          "Зависимость от обстоятельств",
          "A context-dependent finding",
          "Жағдайға тәуелді белгі"
        ],
        [
          "Истории в помещении и на улице различаются.",
          "Indoor and outdoor histories differ.",
          "Үйдегі және даладағы анамнез бөлек."
        ],
        [
          "Различие обстоятельств остаётся значимым.",
          "That context difference remains relevant.",
          "Жағдай айырмасы әлі маңызды."
        ]
      ]
    ]
  },
  {
    "key": "discharge",
    "correct": 2,
    "title": [
      "После команды отпустить",
      "After the intent to release",
      "Босату ниетінен кейін"
    ],
    "situation": [
      "В карте есть запись активности мышц в двух уже зарегистрированных эпизодах.",
      "The chart has muscle traces from two already documented situations.",
      "Картада бұрын жазылған екі жағдайдағы бұлшықет іздері бар."
    ],
    "newData": [
      "В прохладном эпизоде после попытки отпускания серия продолжается 1,6 с; в комфортном окне длинной серии нет.",
      "In the cool episode a run lasts 1.6 s after attempted release; there is no prolonged run in the comfortable window.",
      "Салқын эпизодта босатуға тырысқаннан кейін топтама 1,6 с созылады; жайлы жағдайда ұзақ топтама жоқ."
    ],
    "task": [
      "Что непосредственно подтверждает запись?",
      "What is directly supported by the recording?",
      "Жазба тікелей нені растайды?"
    ],
    "mechanism": [
      "Разряды после намерения отпустить означают продолжение электрической активности, но не измеряют её молекулярную причину.",
      "Discharges after intended release show continued electrical activity but do not identify its molecular cause.",
      "Босату ниетінен кейінгі разряд электрлік белсенділіктің жалғасуын көрсетеді, бірақ молекулалық себебін анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Активность прекращается сразу во всех условиях",
          "Activity ends immediately in every condition",
          "Белсенділік барлық жағдайда бірден тоқтайды"
        ],
        [
          "В прохладном эпизоде видна серия после отпускания.",
          "The cool episode shows a post-release run.",
          "Салқын эпизодта босатудан кейінгі топтама бар."
        ],
        [
          "Это противоречит немедленному прекращению.",
          "That contradicts immediate termination.",
          "Бұл бірден тоқтауға қайшы."
        ]
      ],
      [
        "2",
        [
          "Определён конкретный ген",
          "A specific gene was identified",
          "Нақты ген анықталды"
        ],
        [
          "Записан мышечный сигнал, не генотип.",
          "A muscle signal, not genotype, was recorded.",
          "Генотип емес, бұлшықет сигналы жазылған."
        ],
        [
          "Одной формы разряда для этого недостаточно.",
          "Discharge morphology alone is insufficient.",
          "Разряд пішіні жалғыз жеткіліксіз."
        ]
      ],
      [
        "3",
        [
          "После команды мышца остаётся электрически активной",
          "Muscle remains electrically active after the release intent",
          "Босату ниетінен кейін бұлшықет электрлік белсенді қалады"
        ],
        [
          "Серия длится 1,6 с в одном из окон.",
          "One window contains a 1.6 s run.",
          "Бір терезеде 1,6 с топтама бар."
        ],
        [
          "Такой хвост совместим с задержкой расслабления.",
          "That after-activity fits delayed relaxation.",
          "Кейінгі белсенділік кеш босаңсуға сәйкес."
        ]
      ]
    ]
  },
  {
    "key": "repetition",
    "correct": 0,
    "title": [
      "Несколько действий подряд",
      "Several actions in succession",
      "Бірнеше қатар қимыл"
    ],
    "situation": [
      "Пациентка вспоминает, как несколько раз перехватывала ручку той же сумки.",
      "She recalls repeatedly changing her grip on the same bag.",
      "Пациент сол сөмкенің тұтқасын бірнеше рет қайта ұстағанын айтады."
    ],
    "newData": [
      "На холоде следующие отпускания были труднее, а не легче; это повторилось в разные дни.",
      "In the cold, later releases were harder rather than easier, on different days.",
      "Суықта кейінгі босатулар жеңілдемей, қиындай түскен; бұл әр күнде қайталанған."
    ],
    "task": [
      "Что добавляет история повторения?",
      "What does repetition history add?",
      "Қайталану тарихы нені қосады?"
    ],
    "mechanism": [
      "Ухудшение при повторении отличается от эффекта разминки; направление ответа важно, но отдельно не доказывает подтип.",
      "Worsening with repetition differs from warm-up; the direction matters but does not alone prove a subtype.",
      "Қайталағанда нашарлау бой жазу әсерінен бөлек; бағыты маңызды, бірақ түрін жалғыз дәлелдемейді."
    ],
    "options": [
      [
        "1",
        [
          "Повторение в холоде усиливает жалобу",
          "Repetition in cold worsens the complaint",
          "Суықтағы қайталау шағымды күшейтеді"
        ],
        [
          "Последующие отпускания труднее первых.",
          "Later releases are harder than the first.",
          "Кейінгі босатулар біріншіден қиын."
        ],
        [
          "Это отличается от облегчения при повторении.",
          "This differs from relief with repetition.",
          "Бұл қайталағанда жеңілдеуден бөлек."
        ]
      ],
      [
        "2",
        [
          "Повторение всегда облегчает отпускание",
          "Repetition always improves release",
          "Қайталау босатуды әркез жеңілдетеді"
        ],
        [
          "Анамнез описывает противоположное направление.",
          "The history states the opposite direction.",
          "Анамнез қарама-қарсы бағытты көрсетеді."
        ],
        [
          "Нельзя заменять наблюдение типовым ярлыком.",
          "A generic label cannot replace the observation.",
          "Жалпы атау бақылауды алмастырмайды."
        ]
      ],
      [
        "3",
        [
          "Значение имеет только вес сумки",
          "Only bag weight matters",
          "Тек сөмке салмағы маңызды"
        ],
        [
          "Сумка оставалась той же.",
          "The same bag was used.",
          "Сөмке сол күйде болған."
        ],
        [
          "Условия и место эпизода нельзя отбросить.",
          "Context and conditions cannot be ignored.",
          "Жағдай мен эпизод ортасын елемеуге болмайды."
        ]
      ]
    ]
  },
  {
    "key": "fatigue",
    "correct": 1,
    "title": [
      "Два проявления",
      "Two manifestations",
      "Екі көрініс"
    ],
    "situation": [
      "В одном более долгом эпизоде после скованности пациентка отмечала краткую слабость хвата.",
      "In one longer episode she noted brief grip weakness after stiffness.",
      "Бір ұзағырақ эпизодта сіресуден кейін қармау күші қысқа уақытқа әлсіреген."
    ],
    "newData": [
      "Между эпизодами сила вернулась к исходной по карте.",
      "Charted force returned to baseline between episodes.",
      "Картада эпизод арасында күш бастапқысына оралған."
    ],
    "task": [
      "Как совместить скованность и слабость?",
      "How can stiffness and weakness coexist?",
      "Сіресу мен әлсіздік қалай қатар болуы мүмкін?"
    ],
    "mechanism": [
      "Избыточная повторная активность и последующее снижение доступности возбуждения могут возникать в разные моменты; этот переход не измерен напрямую.",
      "Excess repetitive firing and later reduced excitability can occur at different times; the transition is not measured directly.",
      "Артық қайталама белсенділік пен кейін қозудың төмендеуі әр сәтте болуы мүмкін; бұл ауысу тікелей өлшенбеген."
    ],
    "options": [
      [
        "1",
        [
          "Они исключают друг друга",
          "They exclude each other",
          "Олар бірін-бірі жоққа шығарады"
        ],
        [
          "В карте явления последовательны, не одновременны.",
          "They are sequential, not simultaneous, in the chart.",
          "Картада олар бір уақытта емес, бірізді."
        ],
        [
          "Мембранное состояние может измениться со временем.",
          "Membrane state can change over time.",
          "Мембрана күйі уақыт өте өзгере алады."
        ]
      ],
      [
        "2",
        [
          "Это могут быть разные фазы изменения возбудимости",
          "They may be different phases of altered excitability",
          "Бұл қозғыштық өзгерісінің бөлек фазалары болуы мүмкін"
        ],
        [
          "Сначала была скованность, затем слабость.",
          "Stiffness came first, then weakness.",
          "Алдымен сіресу, кейін әлсіздік болған."
        ],
        [
          "Такой порядок совместим с моделью, но не доказывает её.",
          "The sequence fits the mechanism without proving it.",
          "Бұл рет механизмге сай, бірақ оны дәлелдемейді."
        ]
      ],
      [
        "3",
        [
          "Слабость доказала необратимое повреждение",
          "Weakness proves irreversible damage",
          "Әлсіздік қайтымсыз зақымды дәлелдеді"
        ],
        [
          "Между эпизодами сила вернулась.",
          "Force returned between episodes.",
          "Эпизодтар арасында күш қайтты."
        ],
        [
          "Кратковременный симптом не равен необратимой утрате.",
          "A transient symptom is not irreversible loss.",
          "Өткінші белгі қайтымсыз жоғалу емес."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 2,
    "title": [
      "Граница итоговой записи",
      "Limits of the chart note",
      "Қорытынды шегі"
    ],
    "situation": [
      "В архиве нет результата анализа генов или прямой записи отдельных ионных токов.",
      "The archive contains neither genetic results nor direct single-channel current measurements.",
      "Архивте генетикалық нәтиже де, ион тогының тікелей өлшемі де жоқ."
    ],
    "newData": [
      "Есть провоцирующий контекст, задержка расслабления и мышечная послеактивность.",
      "The record shows context, delayed relaxation and muscle after-activity.",
      "Картада жағдай, кеш босаңсу және кейінгі бұлшықет белсенділігі бар."
    ],
    "task": [
      "Какой вывод остаётся в пределах данных?",
      "Which conclusion stays within the evidence?",
      "Қай қорытынды дерек шегінде қалады?"
    ],
    "mechanism": [
      "Клинический паттерн и электрический феномен помогают сформулировать гипотезу о мембране, но не определяют конкретный ген или канал.",
      "The clinical and electrical patterns support a membrane hypothesis but do not identify a specific gene or channel.",
      "Клиникалық әрі электрлік үлгі мембрана туралы жорамалды қолдайды, бірақ нақты генді не арнаны анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Определён натриевый вариант",
          "A sodium-channel variant is identified",
          "Натрий арнасының нұсқасы анықталды"
        ],
        [
          "Для варианта нет подтверждающего результата.",
          "No result confirms such a variant.",
          "Нұсқаны растайтын нәтиже жоқ."
        ],
        [
          "Клеточный механизм нельзя считать измеренным.",
          "A cellular mechanism cannot be treated as measured.",
          "Жасушалық механизм өлшенді деуге болмайды."
        ]
      ],
      [
        "2",
        [
          "Подтверждено повреждение сухожилия",
          "Tendon injury is confirmed",
          "Сіңір зақымы расталды"
        ],
        [
          "В карте нет анатомической находки сухожилия.",
          "No tendon finding is documented.",
          "Картада сіңірдің анатомиялық белгісі жоқ."
        ],
        [
          "Разряд не является изображением сухожилия.",
          "A discharge is not a tendon image.",
          "Разряд сіңір кескіні емес."
        ]
      ],
      [
        "3",
        [
          "Описан температурно-зависимый паттерн; конкретная причина не установлена",
          "A temperature-associated pattern is described; exact cause remains unresolved",
          "Температураға байланысты үлгі сипатталды; нақты себеп анықталмаған"
        ],
        [
          "Итог разделяет наблюдения и гипотезу.",
          "The note separates evidence from hypothesis.",
          "Қорытынды дерек пен жорамалды бөледі."
        ],
        [
          "Электрическая послеактивность подтверждена, молекулярная причина нет.",
          "Electrical after-activity is documented, molecular cause is not.",
          "Кейінгі электрлік белсенділік жазылған, молекулалық себеп анықталмаған."
        ]
      ]
    ]
  }
] as const;

export function m4R36(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m4R36Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-4-"+m4R36Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
