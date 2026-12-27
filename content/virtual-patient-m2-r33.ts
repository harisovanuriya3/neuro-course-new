import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m2R33Id = "four-quiet-intervals";
const meta = {
  "title": [
    "Четыре тихих интервала",
    "Four Quiet Intervals",
    "Төрт тыныш аралық"
  ],
  "opening": [
    "В учебной модели сравнивают четыре короткие записи покоя, сделанные в разных условиях.",
    "A teaching model compares four short resting recordings in different conditions.",
    "Оқу моделінде әртүрлі жағдайдағы төрт қысқа тыныштық жазбасы салыстырылады."
  ],
  "summary": [
    "Альфа-мощность зависит от состояния; сопоставимая исходная запись важнее общего названия «покой».",
    "Alpha power depends on state; a matched baseline matters more than a generic 'rest' label.",
    "Альфа қуаты күйге тәуелді; «тыныштық» деген ортақ атаудан салыстырмалы бастапқы жазба маңыздырақ."
  ],
  "profile": [
    "Цифровая учебная модель",
    "Digital teaching model",
    "Цифрлық оқу моделі"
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
  "citation": "Barry et al. (2007), EEG differences between eyes-closed and eyes-open resting conditions",
  "href": "https://pubmed.ncbi.nlm.nih.gov/17911042/"
} as const;
const rows = [
  {
    "key": "spectrum",
    "correct": 1,
    "title": [
      "Отметка в спектре",
      "A mark in the spectrum",
      "Спектрдегі белгі"
    ],
    "situation": [
      "На панели две полосы измерений.",
      "The panel shows two measurement traces.",
      "Панельде екі өлшеу ізі бар."
    ],
    "newData": [
      "В обеих записях узкий максимум около 10 Гц.",
      "Both recordings show a narrow peak near 10 Hz.",
      "Екі жазбада да шамамен 10 Гц-та тар шың бар."
    ],
    "task": [
      "Какую величину сравнить для этой компоненты?",
      "Which measure evaluates this component?",
      "Осы құрамдасты қай шамамен салыстырамыз?"
    ],
    "mechanism": [
      "Мощность в заданной полосе отражает выраженность колебаний в этой полосе, а не высоту одного всплеска.",
      "Band power reflects oscillatory strength in the band, not one large transient.",
      "Жолақ қуаты бір өткінші шыңды емес, сол жолақтағы тербеліс деңгейін көрсетеді."
    ],
    "options": [
      [
        "1",
        [
          "Знак самого глубокого провала",
          "Sign of the deepest trough",
          "Ең терең шұңқырдың таңбасы"
        ],
        [
          "Меняется при инверсии полярности.",
          "It changes if polarity is reversed.",
          "Полярлық ауысқанда өзгереді."
        ],
        [
          "Знак не измеряет мощность.",
          "Sign does not measure power.",
          "Таңба қуатты өлшемейді."
        ]
      ],
      [
        "2",
        [
          "Мощность в полосе 8–12 Гц",
          "Power from 8–12 Hz",
          "8–12 Гц жолағының қуаты"
        ],
        [
          "Выделяется вклад около 10 Гц.",
          "The contribution near 10 Hz is captured.",
          "10 Гц маңындағы үлес есепке алынады."
        ],
        [
          "Одна и та же полоса подходит обеим записям.",
          "The same band applies to both records.",
          "Бірдей жолақ екі жазбаға да жарайды."
        ]
      ],
      [
        "3",
        [
          "Максимум в полосе 30–40 Гц",
          "Peak from 30–40 Hz",
          "30–40 Гц жолағындағы шың"
        ],
        [
          "Искомый максимум не попадает в окно.",
          "The peak of interest is outside the window.",
          "Керекті шың терезеден тыс қалады."
        ],
        [
          "Другая частота не выделяет альфа-компоненту.",
          "A different band does not isolate alpha.",
          "Басқа жолақ альфа құрамдасын бөлмейді."
        ]
      ]
    ]
  },
  {
    "key": "blink",
    "correct": 2,
    "title": [
      "Резкий всплеск",
      "A sharp transient",
      "Кенет шың"
    ],
    "situation": [
      "Глаза открываются между временными окнами.",
      "The eyes open between time windows.",
      "Көз уақыт терезелерінің арасында ашылады."
    ],
    "newData": [
      "В этот момент в канале движения глаз и в ЭЭГ есть один совпадающий резкий всплеск.",
      "An abrupt transient coincides in the eye-movement and EEG channels.",
      "Сол сәтте көз қимылы арнасы мен ЭЭГ-де бір мезгілде күрт шың көрінеді."
    ],
    "task": [
      "Как оценить устойчивый фон?",
      "How should we assess the stable background?",
      "Тұрақты фон қалай бағаланады?"
    ],
    "mechanism": [
      "Переходный артефакт и устойчивая смена спектра не эквивалентны.",
      "A transient artifact and a sustained spectral change are not equivalent.",
      "Өткінші артефакт пен спектрдің тұрақты өзгерісі бірдей емес."
    ],
    "options": [
      [
        "1",
        [
          "Оставить только всплеск",
          "Keep only the transient",
          "Тек шыңды қалдыру"
        ],
        [
          "Окно теперь содержит сам переход.",
          "The window now contains the transition itself.",
          "Терезеде тек ауысу сәті қалды."
        ],
        [
          "По нему нельзя судить об устойчивом фоне.",
          "It cannot characterize stable background.",
          "Одан тұрақты фон анықталмайды."
        ]
      ],
      [
        "2",
        [
          "Считать переход новым ритмом",
          "Treat the transition as a new rhythm",
          "Ауысуды жаңа ырғақ деу"
        ],
        [
          "На панели нет серии повторяющихся циклов в момент всплеска.",
          "No series of cycles accompanies the transient.",
          "Шың сәтінде қайталанатын циклдер жоқ."
        ],
        [
          "Одиночное событие не устанавливает ритм.",
          "A single event does not establish a rhythm.",
          "Бір оқиға ырғақты дәлелдемейді."
        ]
      ],
      [
        "3",
        [
          "Сравнить равные стабильные окна вне перехода",
          "Compare equal stable windows outside the transition",
          "Ауысудан тыс ұзақтығы тең тұрақты терезелерді салыстыру"
        ],
        [
          "В расчёт входят записи после стабилизации.",
          "The calculation uses records after stabilization.",
          "Есепке тұрақталған жазбалар кіреді."
        ],
        [
          "Это снижает влияние одиночного всплеска.",
          "This reduces the influence of one transient.",
          "Бұл дара шыңның ықпалын азайтады."
        ]
      ]
    ]
  },
  {
    "key": "layout",
    "correct": 0,
    "title": [
      "Где видна разница",
      "Where the difference appears",
      "Айырма қай жерде?"
    ],
    "situation": [
      "Модель показывает полосовую мощность отдельно по двум каналам.",
      "The model shows band power separately for two channels.",
      "Модель жолақ қуатын екі арнада бөлек көрсетеді."
    ],
    "newData": [
      "При первом сравнении сзади 18 против 6 мкВ², спереди 5 против 4 мкВ².",
      "First comparison: posterior 18 vs 6 μV², anterior 5 vs 4 μV².",
      "Алғашқы салыстыру: артта 18 және 6 мкВ², алда 5 және 4 мкВ²."
    ],
    "task": [
      "Что можно сказать по этим двум каналам?",
      "What follows from these two channels?",
      "Бұл екі арнадан не анықталады?"
    ],
    "mechanism": [
      "Разность в мощности зависит от позиции канала; карта со скальпа не определяет точный генератор.",
      "The power difference depends on channel position; scalp topography does not identify an exact generator.",
      "Қуат айырмасы арна орнына тәуелді; бас терісіндегі карта нақты генераторды анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Разность больше в заднем канале",
          "The difference is larger in the posterior channel",
          "Айырма артқы арнада үлкен"
        ],
        [
          "Разности составляют 12 и 1 мкВ².",
          "Differences are 12 and 1 μV².",
          "Айырмалар 12 және 1 мкВ²."
        ],
        [
          "Это распределение измерений, а не точная локализация источника.",
          "This is a measurement distribution, not exact source localization.",
          "Бұл өлшемдердің таралуы, нақты көздің орны емес."
        ]
      ],
      [
        "2",
        [
          "Разность равна в обоих каналах",
          "Both differences are equal",
          "Екі айырма тең"
        ],
        [
          "Разности не совпадают.",
          "The differences do not match.",
          "Айырмалар сәйкес келмейді."
        ],
        [
          "Сравнивайте внутри каждого канала.",
          "Compare within each channel.",
          "Әр арнаны өз ішінде салыстырыңыз."
        ]
      ],
      [
        "3",
        [
          "Впереди альфа отсутствует",
          "Anterior alpha is absent",
          "Алда альфа жоқ"
        ],
        [
          "Передний канал имеет ненулевую мощность.",
          "Anterior power is nonzero.",
          "Алдыңғы арна қуаты нөл емес."
        ],
        [
          "Меньшая разность не означает нулевого сигнала.",
          "A smaller difference is not zero signal.",
          "Кіші айырма сигнал жоқ деген сөз емес."
        ]
      ]
    ]
  },
  {
    "key": "return",
    "correct": 1,
    "title": [
      "Порядок окон",
      "Order of windows",
      "Терезелер реті"
    ],
    "situation": [
      "Модель добавляет ещё два стабильных окна того же заднего канала.",
      "The model adds two more stable windows in the same posterior channel.",
      "Модель сол артқы арнаның тағы екі тұрақты терезесін қосады."
    ],
    "newData": [
      "Закрыто → открыто → открыто → закрыто: 18 → 6 → 7 → 17 мкВ².",
      "Closed → open → open → closed: 18 → 6 → 7 → 17 μV².",
      "Жұмық → ашық → ашық → жұмық: 18 → 6 → 7 → 17 мкВ²."
    ],
    "task": [
      "Какой простой сценарий хуже всего объясняет последовательность?",
      "Which simple account fits least well?",
      "Ретті қай қарапайым түсінік нашар сипаттайды?"
    ],
    "mechanism": [
      "Возврат высокого значения при восстановлении состояния хуже согласуется с однонаправленным дрейфом, чем с различием условий.",
      "Recovery of high power with the restored condition fits one-way drift less well than a state difference.",
      "Күй қайтқанда жоғары қуаттың оралуы біржақты дрейфке қарағанда жағдай айырмасына көбірек сәйкес."
    ],
    "options": [
      [
        "1",
        [
          "Зависимость от состояния",
          "A state effect",
          "Күй әсері"
        ],
        [
          "Высокие значения окружают два низких.",
          "High values bracket two low values.",
          "Екі төмен мәннің екі жағында жоғары мән бар."
        ],
        [
          "Такая связь не исключает все возможные помехи.",
          "This association does not exclude all confounders.",
          "Бұл байланыс барлық бөгде ықпалды жоққа шығармайды."
        ]
      ],
      [
        "2",
        [
          "Однонаправленный дрейф вниз",
          "A one-way downward drift",
          "Біржақты төмен дрейф"
        ],
        [
          "Последнее окно возвращается к 17 мкВ².",
          "The last window returns to 17 μV².",
          "Соңғы терезе 17 мкВ²-қа оралады."
        ],
        [
          "Монотонное снижение не может дать такой возврат.",
          "Monotonic decline cannot produce that recovery.",
          "Бірсарынды төмендеу бұлай қалпына келмейді."
        ]
      ],
      [
        "3",
        [
          "Небольшой разброс в открытом состоянии",
          "Small variation when open",
          "Көз ашықтағы шағын шашырау"
        ],
        [
          "Два открытых окна дают 6 и 7.",
          "The two open windows give 6 and 7.",
          "Екі ашық терезе 6 және 7 береді."
        ],
        [
          "Эта вариация действительно присутствует.",
          "That variation is indeed present.",
          "Ондай ауытқу шынында бар."
        ]
      ]
    ]
  },
  {
    "key": "baseline",
    "correct": 2,
    "title": [
      "Покой для сравнения",
      "A baseline for comparison",
      "Салыстыруға қажет тыныштық"
    ],
    "situation": [
      "В новой учебной задаче стимулы видны всё время.",
      "In a new teaching task, stimuli remain visible.",
      "Жаңа оқу тапсырмасында стимулдар үнемі көрінеді."
    ],
    "newData": [
      "Предстоит сравнить альфа-мощность во время задания с исходным состоянием.",
      "Task alpha power will be compared with baseline.",
      "Тапсырма кезіндегі альфа қуаты бастапқы күймен салыстырылады."
    ],
    "task": [
      "Какой исходный фон лучше уравнивает состояние глаз?",
      "Which baseline better matches eye state?",
      "Қай бастапқы фон көз күйін жақсы теңестіреді?"
    ],
    "mechanism": [
      "При одинаковом состоянии глаз различие труднее объяснить только открыванием или закрыванием.",
      "With eye state matched, opening or closing alone cannot readily explain a difference.",
      "Көз күйі бірдей болса, айырманы тек көзді ашып-жұмумен түсіндіру қиын."
    ],
    "options": [
      [
        "1",
        [
          "Глаза закрыты",
          "Eyes closed",
          "Көз жұмық"
        ],
        [
          "Состояние глаз меняется между фоном и задачей.",
          "Eye state differs between baseline and task.",
          "Фон мен тапсырмадағы көз күйі бөлек."
        ],
        [
          "Это добавляет уже известный фактор.",
          "It adds a known factor.",
          "Бұл белгілі ықпалды қосады."
        ]
      ],
      [
        "2",
        [
          "Смешать открытые и закрытые окна",
          "Mix open and closed windows",
          "Ашық және жұмық терезелерді араластыру"
        ],
        [
          "Фон зависит от долей двух состояний.",
          "Baseline depends on the mixture proportions.",
          "Фон екі күйдің үлесіне тәуелді."
        ],
        [
          "Такое среднее не уравнивает условия.",
          "That average does not match conditions.",
          "Ондай орташа жағдайды теңестірмейді."
        ]
      ],
      [
        "3",
        [
          "Глаза открыты без задания",
          "Eyes open without the task",
          "Көз ашық, тапсырма жоқ"
        ],
        [
          "Состояние глаз совпадает, наличие задачи различается.",
          "Eye state matches while task presence differs.",
          "Көз күйі сәйкес, тапсырма болуы бөлек."
        ],
        [
          "Другие условия тоже надо сопоставить.",
          "Other conditions still need matching.",
          "Басқа жағдайларды да теңестіру керек."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Что не измерено",
      "What was not measured",
      "Не өлшенбеді?"
    ],
    "situation": [
      "Результат предлагают назвать измерением уровня бодрствования.",
      "Someone proposes calling the result a direct measure of alertness.",
      "Нәтижені сергектіктің тікелей өлшемі деу ұсынылды."
    ],
    "newData": [
      "Модель содержит спектр и состояние глаз, но не независимый показатель бодрствования.",
      "The model contains spectra and eye state but no independent alertness measure.",
      "Модельде спектр мен көз күйі бар, сергектіктің жеке өлшемі жоқ."
    ],
    "task": [
      "Какой итог сохраняет границу данных?",
      "Which summary respects the evidence?",
      "Қай тұжырым дерек шегін сақтайды?"
    ],
    "mechanism": [
      "Одно спектральное изменение не разделяет вклад зрительной обработки и других изменений состояния.",
      "A spectral change alone cannot separate visual processing from other state changes.",
      "Бір спектрлік өзгеріс көруді өңдеу үлесін күйдің өзге өзгерістерінен ажыратпайды."
    ],
    "options": [
      [
        "1",
        [
          "Задняя мощность различается между условиями",
          "Posterior power differs by condition",
          "Артқы қуат жағдайға қарай өзгереді"
        ],
        [
          "Вывод совпадает с измеренной величиной.",
          "The claim matches the measured quantity.",
          "Тұжырым өлшенген шамаға сәйкес."
        ],
        [
          "Причины не выводятся из одного канала.",
          "One channel does not identify causes.",
          "Бір арна себепті анықтамайды."
        ]
      ],
      [
        "2",
        [
          "Уровень бодрствования измерен напрямую",
          "Alertness was measured directly",
          "Сергектік тікелей өлшенді"
        ],
        [
          "Отдельного показателя нет.",
          "No separate measure exists.",
          "Жеке көрсеткіш жоқ."
        ],
        [
          "ЭЭГ-полоса не равна прямой шкале состояния.",
          "An EEG band is not a direct state scale.",
          "ЭЭГ жолағы күйдің тікелей шкаласы емес."
        ]
      ],
      [
        "3",
        [
          "Во всём мозге активность упала втрое",
          "Whole-brain activity fell threefold",
          "Бүкіл мида белсенділік үш есе кеміді"
        ],
        [
          "Соотношение 18 к 6 относится к одной полосе и каналу.",
          "The 18-to-6 ratio refers to one band and channel.",
          "18 бен 6 қатынасы бір жолақ пен арнаға қатысты."
        ],
        [
          "Мощность полосы не равна общей активности мозга.",
          "Band power is not total brain activity.",
          "Жолақ қуаты мидың жалпы белсенділігі емес."
        ]
      ]
    ]
  }
] as const;

export function m2R33(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m2R33Id,moduleId:2,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-2-"+m2R33Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
