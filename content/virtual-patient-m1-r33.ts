import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m1R33Id = "before-the-dot";
const meta = {
  "title": [
    "До появления точки",
    "Before the Dot",
    "Нүкте шыққанға дейін"
  ],
  "opening": [
    "Учебная модель сравнивает ответы на одну и ту же точку в нескольких условиях.",
    "A teaching model compares responses to the same dot across several conditions.",
    "Оқу моделі бір нүктеге әртүрлі жағдайда берілген жауаптарды салыстырады."
  ],
  "summary": [
    "Пространственная подсказка может ускорять обнаружение в ожидаемом месте и замедлять ответ при переносе внимания.",
    "A spatial cue can speed detection at the expected position and slow responses when attention must shift.",
    "Кеңістіктік белгі күтілген орыннан нысананы табуды жылдамдатып, зейінді ауыстыру кезінде жауапты баяулатуы мүмкін."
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
  "citation": "Posner, Snyder & Davidson (1980), Attention and the detection of signals",
  "href": "https://pubmed.ncbi.nlm.nih.gov/7381367/"
} as const;
const rows = [
  {
    "key": "frame",
    "correct": 0,
    "title": [
      "Что сравниваем",
      "What are we comparing?",
      "Нені салыстырамыз?"
    ],
    "situation": [
      "Перед точкой появляется центральный знак.",
      "A central symbol precedes the dot.",
      "Нүктенің алдында ортада белгі шығады."
    ],
    "newData": [
      "Точка одинаковой яркости может появиться слева или справа; ответ одной кнопкой.",
      "Same-brightness dot may appear left or right; one response key.",
      "Жарықтығы бірдей нүкте сол не оң жақта; жауап бір батырмамен беріледі."
    ],
    "task": [
      "Что считать измеряемым ответом?",
      "What is the measured response?",
      "Өлшенетін жауап қандай?"
    ],
    "mechanism": [
      "Отсчёт от цели отделяет задержку обнаружения и ответа от длительности предупреждения.",
      "Timing from target onset separates detection and response delay from the warning interval.",
      "Нысана шыққан сәттен есептеу анықтау мен жауап кідірісін ескерту аралығынан бөледі."
    ],
    "options": [
      [
        "1",
        [
          "От точки до нажатия",
          "Dot to keypress",
          "Нүктеден батырманы басуға дейін"
        ],
        [
          "Модель возвращает задержку ответа.",
          "The model returns response latency.",
          "Модель жауап кідірісін береді."
        ],
        [
          "Начало отсчёта совпадает с целью.",
          "The clock starts at the target.",
          "Есеп нысана шыққанда басталады."
        ]
      ],
      [
        "2",
        [
          "От знака до точки",
          "Symbol to dot",
          "Белгіден нүктеге дейін"
        ],
        [
          "Возвращается заданный интервал.",
          "The preset interval is returned.",
          "Алдын ала берілген аралық шығады."
        ],
        [
          "Это окно подготовки, а не ответ.",
          "That is the preparation interval, not the response.",
          "Бұл жауап емес, дайындық аралығы."
        ]
      ],
      [
        "3",
        [
          "Число левых целей",
          "Number of left targets",
          "Сол жақ нысана саны"
        ],
        [
          "Появляется счёт предъявлений.",
          "A presentation count appears.",
          "Көрсету саны шығады."
        ],
        [
          "Сторона не измеряет время.",
          "Side does not measure time.",
          "Жақ уақытты өлшемейді."
        ]
      ]
    ]
  },
  {
    "key": "neutral",
    "correct": 1,
    "title": [
      "Третья отметка",
      "A third label",
      "Үшінші белгі"
    ],
    "situation": [
      "Верные и неверные указатели сравнили напрямую.",
      "Valid and invalid cues were compared directly.",
      "Дұрыс және жаңылыс белгілер тікелей салыстырылды."
    ],
    "newData": [
      "В обоих случаях есть предупреждение о времени.",
      "Both warn about timing.",
      "Екеуі де уақыт жөнінде ескертеді."
    ],
    "task": [
      "Как добавить базовый уровень?",
      "How can we add a baseline?",
      "Базалық деңгейді қалай қосамыз?"
    ],
    "mechanism": [
      "Нейтральный знак уравнивает временное предупреждение, не задавая сторону.",
      "A neutral cue matches the temporal warning without specifying side.",
      "Бейтарап белгі уақыт ескертуін теңестіреді, бірақ жақты көрсетпейді."
    ],
    "options": [
      [
        "1",
        [
          "Убрать знак и паузу",
          "Remove the symbol and interval",
          "Белгі мен үзілісті алып тастау"
        ],
        [
          "Исчезает возможность подготовиться в тот же момент.",
          "Matching temporal preparation is lost.",
          "Сол уақытта дайындалу мүмкіндігі жоғалады."
        ],
        [
          "Тогда различаются два фактора.",
          "Two factors would then differ.",
          "Онда екі фактор өзгереді."
        ]
      ],
      [
        "2",
        [
          "Ввести знак без стороны",
          "Add a non-directional symbol",
          "Жақ көрсетпейтін белгі қосу"
        ],
        [
          "Предупреждение сохраняется без указания места.",
          "Warning remains without a suggested location.",
          "Орын көрсетілмей, ескерту сақталады."
        ],
        [
          "Это отделяет эффект места от общего предупреждения.",
          "This isolates spatial cueing from a general warning.",
          "Бұл орын әсерін жалпы ескертуден бөледі."
        ]
      ],
      [
        "3",
        [
          "Увеличить яркость точки",
          "Brighten the dot",
          "Нүктені жарықтандыру"
        ],
        [
          "Цель легче заметить в одном условии.",
          "The target is easier to see in one condition.",
          "Бір жағдайда нысана оңай көрінеді."
        ],
        [
          "Меняется сенсорный сигнал.",
          "The sensory input changes.",
          "Сезімдік сигнал өзгереді."
        ]
      ]
    ]
  },
  {
    "key": "catch",
    "correct": 2,
    "title": [
      "Пустые экраны",
      "Blank screens",
      "Бос экрандар"
    ],
    "situation": [
      "Иногда после знака точки нет.",
      "Sometimes no dot follows the cue.",
      "Кейде белгіден соң нүкте шықпайды."
    ],
    "newData": [
      "В каждом условии 1 ложное нажатие из 20 пустых проб.",
      "Each condition shows 1 false press per 20 blank trials.",
      "Әр жағдайда 20 бос сынақта 1 жалған басу бар."
    ],
    "task": [
      "Что проверяет этот показатель?",
      "What does this check?",
      "Бұл нені тексереді?"
    ],
    "mechanism": [
      "Ложные ответы контролируют готовность нажать без сигнала, но не исключают все различия критерия ответа.",
      "False alarms check readiness to press without a signal but cannot rule out all response-criterion changes.",
      "Жалған жауаптар сигналсыз басуға бейімділікті тексереді, бірақ жауап критерийіндегі барлық өзгерісті жоққа шығармайды."
    ],
    "options": [
      [
        "1",
        [
          "Уровень освещения",
          "Room illumination",
          "Бөлме жарығы"
        ],
        [
          "Яркость из счёта нажатий не извлекается.",
          "Brightness cannot be inferred from keypress counts.",
          "Басу санынан жарықтық анықталмайды."
        ],
        [
          "Это поведенческий показатель.",
          "This is a behavioral measure.",
          "Бұл мінез-құлық көрсеткіші."
        ]
      ],
      [
        "2",
        [
          "Движение глаз",
          "Eye movements",
          "Көз қозғалысы"
        ],
        [
          "Координаты взгляда не отображаются.",
          "Gaze coordinates are not shown.",
          "Көзқарас координаттары көрсетілмейді."
        ],
        [
          "Для взгляда нужна отдельная запись.",
          "Gaze requires its own trace.",
          "Көзқарасқа жеке жазба қажет."
        ]
      ],
      [
        "3",
        [
          "Преждевременные ответы",
          "Anticipatory responses",
          "Ерте жауаптар"
        ],
        [
          "Видим одинаковый уровень ложных нажатий.",
          "False-press rates are equal.",
          "Жалған басу жиілігі тең."
        ],
        [
          "Это контроль одной альтернативы, а не доказательство одного механизма.",
          "It checks one alternative, not proof of one mechanism.",
          "Бұл бір баламаны тексереді, жалғыз механизмді дәлелдемейді."
        ]
      ]
    ]
  },
  {
    "key": "trim",
    "correct": 1,
    "title": [
      "Две разности",
      "Two differences",
      "Екі айырма"
    ],
    "situation": [
      "Модель раскрывает медианы от появления точки.",
      "The model reveals median dot-to-key latencies.",
      "Модель нүктеден басуға дейінгі медианаларды көрсетеді."
    ],
    "newData": [
      "Верная подсказка 250, нейтральная 280, неверная 320 мс.",
      "Valid 250, neutral 280, invalid 320 ms.",
      "Дұрыс белгі 250, бейтарап 280, жаңылыс 320 мс."
    ],
    "task": [
      "Каковы выигрыш и потеря относительно нейтральной?",
      "What are the benefit and cost against neutral?",
      "Бейтараппен салыстырған ұтыс пен шығын қандай?"
    ],
    "mechanism": [
      "Один контроль позволяет отдельно оценить ускорение и задержку.",
      "One baseline permits separate estimates of speeding and slowing.",
      "Бір бақылау жылдамдау мен баяулауды бөлек бағалайды."
    ],
    "options": [
      [
        "1",
        [
          "Оба по 35 мс",
          "35 ms each",
          "Екеуі де 35 мс"
        ],
        [
          "Середина крайних значений равна 285 мс.",
          "The extreme values average 285 ms.",
          "Шеткі мәндердің ортасы 285 мс."
        ],
        [
          "Нейтральная медиана измерена, а не выведена из крайних значений.",
          "The neutral median was measured, not derived from endpoints.",
          "Бейтарап медиана шеткі мәндерден шыққан жоқ, ол өлшенді."
        ]
      ],
      [
        "2",
        [
          "Выигрыш 30, потеря 40 мс",
          "Benefit 30, cost 40 ms",
          "Ұтыс 30, шығын 40 мс"
        ],
        [
          "Разности равны 280−250 и 320−280.",
          "The differences are 280−250 and 320−280.",
          "Айырмалар 280−250 және 320−280."
        ],
        [
          "Более длительный ответ после неверного знака совместим с переориентацией.",
          "The longer response after a misleading cue is consistent with reorienting.",
          "Жаңылыс белгіден кейінгі кідіріс зейінді қайта бағыттауға сәйкес."
        ]
      ],
      [
        "3",
        [
          "Только потеря 70 мс",
          "A cost of 70 ms only",
          "Тек 70 мс шығын"
        ],
        [
          "Получена лишь разность крайних условий.",
          "Only the difference between extremes is obtained.",
          "Тек шеткі жағдайлар айырмасы табылды."
        ],
        [
          "70 мс объединяют выигрыш и потерю.",
          "70 ms combines cost and benefit.",
          "70 мс ұтыс пен шығынды қосады."
        ]
      ]
    ]
  },
  {
    "key": "gaze",
    "correct": 2,
    "title": [
      "Линия взгляда",
      "Gaze trace",
      "Көзқарас ізі"
    ],
    "situation": [
      "Для части модельных проб есть отдельный канал взгляда.",
      "A separate gaze trace exists for some simulated trials.",
      "Кейбір модельдік сынақта көзқарас ізі бар."
    ],
    "newData": [
      "В выбранных пробах взгляд остаётся на центральной метке, различия задержек сохраняются.",
      "In these trials gaze stays central and the latency differences persist.",
      "Бұл сынақта көзқарас орталықта, кідіріс айырмасы сақталады."
    ],
    "task": [
      "Какой вывод допустим?",
      "What conclusion follows?",
      "Қандай қорытынды жасауға болады?"
    ],
    "mechanism": [
      "Скрытое ориентирование меняет готовность обработки без видимого перевода взгляда.",
      "Covert orienting can change processing readiness without an overt gaze shift.",
      "Жасырын бағдарлану көзқарас ауыспай-ақ өңдеу даярлығын өзгерте алады."
    ],
    "options": [
      [
        "1",
        [
          "Глаза всегда неподвижны",
          "Eyes never move",
          "Көз ешқашан қозғалмайды"
        ],
        [
          "Канал доступен не для всех проб.",
          "The channel is unavailable for other trials.",
          "Арна барлық сынақта жоқ."
        ],
        [
          "Вывод относится к выбранным пробам.",
          "The inference applies to the recorded subset.",
          "Қорытынды таңдалған сынақтарға қатысты."
        ]
      ],
      [
        "2",
        [
          "Точка приближается к центру",
          "The dot moves centrally",
          "Нүкте ортаға жылжиды"
        ],
        [
          "Координата цели не меняется.",
          "The target location stays fixed.",
          "Нысана координаты өзгермейді."
        ],
        [
          "Изменилось ожидание, а не позиция цели.",
          "Expectation changed, not target position.",
          "Нысана орны емес, күту өзгерді."
        ]
      ],
      [
        "3",
        [
          "Возможна ориентация без перевода взгляда",
          "Orienting without moving the eyes is possible",
          "Көзді бұрмай бағдарлануға болады"
        ],
        [
          "Эффект виден при центральном взгляде.",
          "The cue effect survives central gaze.",
          "Белгі әсері көз ортада болғанда сақталады."
        ],
        [
          "Поворот глаз не необходим для эффекта в этих пробах.",
          "An eye movement is not required in these trials.",
          "Бұл сынақтарда көз бұрылуы міндетті емес."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Граница модели",
      "Model boundary",
      "Модель шекарасы"
    ],
    "situation": [
      "Студент хочет определить один участок мозга по времени ответа.",
      "A student wants to name one brain site from response times.",
      "Студент жауап уақытынан бір ми аймағын анықтағысы келеді."
    ],
    "newData": [
      "Есть задержки и положение взгляда, но нет записи активности мозга.",
      "Latency and gaze are available but there is no brain recording.",
      "Кідіріс пен көзқарас бар, бірақ ми белсенділігі жазылмаған."
    ],
    "task": [
      "Как сформулировать итог?",
      "How should we phrase the conclusion?",
      "Қорытындыны қалай тұжырымдаймыз?"
    ],
    "mechanism": [
      "Время ответа суммирует несколько процессов; для локализации нужно независимое свидетельство.",
      "Response time combines several processes; localization needs independent evidence.",
      "Жауап уақыты бірнеше процесті қосады; аймақты анықтау үшін бөлек дерек қажет."
    ],
    "options": [
      [
        "1",
        [
          "Эффект пространственной подсказки без локализации",
          "Spatial cue effect without localization",
          "Аймақ көрсетпей кеңістіктік белгі әсері"
        ],
        [
          "Вывод остаётся в пределах наблюдений.",
          "The conclusion stays within the observations.",
          "Қорытынды бақылау шегінде қалады."
        ],
        [
          "Поведенческий эффект не является картой мозга.",
          "A behavioral effect is not a brain map.",
          "Мінез-құлық әсері ми картасы емес."
        ]
      ],
      [
        "2",
        [
          "Доказана одна область коры",
          "One cortical area is proven",
          "Бір қыртыс аймағы дәлелденді"
        ],
        [
          "В данных нет метки области.",
          "The data contain no region marker.",
          "Деректе аймақ белгісі жоқ."
        ],
        [
          "Разные сети могут давать сходную задержку.",
          "Different networks can yield similar delays.",
          "Әртүрлі желі ұқсас кідіріс бере алады."
        ]
      ],
      [
        "3",
        [
          "Изменились мышцы пальца",
          "Finger muscles changed",
          "Саусақ бұлшықеті өзгерді"
        ],
        [
          "Выходная кнопка та же; мышечный сигнал не записан.",
          "The key is unchanged and no muscle signal was recorded.",
          "Батырма сол күйде, бұлшықет сигналы жазылмады."
        ],
        [
          "Один поведенческий показатель не выделяет мышечный этап.",
          "One behavioral measure does not isolate the muscle stage.",
          "Бір мінез-құлық көрсеткіші бұлшықет кезеңін бөлмейді."
        ]
      ]
    ]
  }
] as const;

export function m1R33(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m1R33Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-1-"+m1R33Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
