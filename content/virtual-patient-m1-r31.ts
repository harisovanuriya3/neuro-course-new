import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m1R31Id = "two-signals-one-response";
const meta = {
  "title": [
    "Два сигнала",
    "Two signals",
    "Екі белгі"
  ],
  "opening": [
    "На панели условные пробы с двумя сигналами. Сравните метки и ответы.",
    "Compare timing and responses in simulated two-signal trials.",
    "Екі белгісі бар шартты сынамалардың уақыты мен жауаптарын салыстырыңыз."
  ],
  "summary": [
    "Ранний сигнал отмены чаще предшествует завершению ответа. Разница поддерживает модель соревнования процессов, но не измеряет скорость отдельной нейронной цепи.",
    "An earlier stop cue more often precedes a completed response. The contrast fits a race account but does not time a particular neural circuit.",
    "Ертерек тоқтату белгісі қимыл аяқталғанға дейін жиі келеді. Айырма үдерістер жарысы моделіне сәйкес, бірақ бір нейрон тізбегінің уақытын өлшемейді."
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
  "citation": "Logan, Cowan & Davis (1984). On the ability to inhibit simple and choice reaction time responses",
  "href": "https://pubmed.ncbi.nlm.nih.gov/6232345/"
} as const;
const rows = [
  {
    "key": "go",
    "correct": 1,
    "title": [
      "Базовая проба",
      "Baseline trial",
      "Бастапқы сынама"
    ],
    "situation": [
      "Первый сигнал требует цифрового нажатия.",
      "The first cue calls for a digital press.",
      "Алғашқы белгі цифрлық басуды талап етеді."
    ],
    "newData": [
      "Без второго сигнала отмечены 20/20 нажатий.",
      "Without the second cue there are 20/20 presses.",
      "Екінші белгісіз 20/20 басу тіркелді."
    ],
    "task": [
      "Для чего нужна эта серия?",
      "What is this block for?",
      "Бұл серия не үшін қажет?"
    ],
    "mechanism": [
      "Серия без отмены оценивает исходную вероятность ответа; отсутствие нажатия при отмене не смешивается с базовыми пропусками.",
      "No-stop trials estimate baseline responding, so absent presses under stopping are not treated as routine omissions.",
      "Тоқтатусыз сынамалар бастапқы жауапты бағалайды, сондықтан тоқтатудағы баспау жай өткізіп алумен араласпайды."
    ],
    "options": [
      [
        "1",
        [
          "Измерить процесс отмены напрямую.",
          "Time stopping directly.",
          "Тоқтатуды тікелей өлшеу."
        ],
        [
          "Сигнала отмены не было.",
          "No stop cue occurred.",
          "Тоқтату белгісі жоқ."
        ],
        [
          "Процесс отмены здесь не наблюдается.",
          "Stopping is not observed here.",
          "Тоқтату мұнда бақыланбайды."
        ]
      ],
      [
        "2",
        [
          "Проверить исходный ответ на первый сигнал.",
          "Check baseline response to the go cue.",
          "Алғашқы белгіге бастапқы жауапты тексеру."
        ],
        [
          "Журнал содержит 20 зарегистрированных нажатий.",
          "The log has 20 recorded presses.",
          "Журналда 20 басу тіркелген."
        ],
        [
          "Это контроль для последующих пропусков.",
          "This is the comparison for later omissions.",
          "Бұл кейінгі баспауды салыстыруға қажет."
        ]
      ],
      [
        "3",
        [
          "Доказать, что выбор всегда безошибочен.",
          "Prove selection is always error-free.",
          "Таңдау әрдайым қатесіз екенін дәлелдеу."
        ],
        [
          "Проверена одна кнопка в одной серии.",
          "Only one key and one block were tested.",
          "Бір батырма, бір серия тексерілді."
        ],
        [
          "Обобщение выходит за условия пробы.",
          "That overgeneralizes the trial.",
          "Бұл сынама шегінен тыс."
        ]
      ]
    ]
  },
  {
    "key": "clock",
    "correct": 2,
    "title": [
      "Метка отмены",
      "Stop marker",
      "Тоқтату белгісі"
    ],
    "situation": [
      "Иногда после первого сигнала появляется второй: не нажимать.",
      "A second cue sometimes says not to press.",
      "Кейде екінші белгі баспау керегін білдіреді."
    ],
    "newData": [
      "Два интервала в модели 100 и 220 мс.",
      "The two modeled delays are 100 and 220 ms.",
      "Модельдегі екі кідіріс 100 және 220 мс."
    ],
    "task": [
      "Откуда отсчитать задержку?",
      "What starts the delay clock?",
      "Кідіріс қайдан есептеледі?"
    ],
    "mechanism": [
      "Отсчёт от первого видимого сигнала сравнивает время появления отмены относительно возможности начать ответ, а не относительно конца файла.",
      "Timing from the first visible cue relates stopping to the opportunity to initiate a response, not the file endpoint.",
      "Алғашқы көрінген белгіден есептеу тоқтатуды файл соңына емес, жауапты бастау мүмкіндігіне қатысты өлшейді."
    ],
    "options": [
      [
        "1",
        [
          "От нажатия.",
          "From the press.",
          "Басудан."
        ],
        [
          "В остановленных пробах нажатия нет.",
          "Canceled trials have no press.",
          "Тоқтатылған сынамада басу жоқ."
        ],
        [
          "Эта шкала не охватит все пробы.",
          "That origin cannot cover all trials.",
          "Бұл есеп барлық сынаманы қамтымайды."
        ]
      ],
      [
        "2",
        [
          "От конца записи.",
          "From the recording end.",
          "Жазбаның соңынан."
        ],
        [
          "Конец файла меняется между пробами.",
          "The file endpoint varies by trial.",
          "Файл соңы сынамаларда әртүрлі."
        ],
        [
          "Это не момент предъявления.",
          "It is not a presentation event.",
          "Бұл көрсету мезеті емес."
        ]
      ],
      [
        "3",
        [
          "От первого видимого сигнала до второго.",
          "From the visible go cue to the stop cue.",
          "Көрінген алғашқы белгіден екіншісіне дейін."
        ],
        [
          "Метки отделены на 100 либо 220 мс.",
          "Markers are 100 or 220 ms apart.",
          "Белгілер арасы 100 не 220 мс."
        ],
        [
          "Так сравнимы и нажатия, и отмены.",
          "Presses and stops share this reference.",
          "Басу мен тоқтату бір есепке келеді."
        ]
      ]
    ]
  },
  {
    "key": "count",
    "correct": 0,
    "title": [
      "Как считать отмену?",
      "How should stops count?",
      "Тоқтатуды қалай санаймыз?"
    ],
    "situation": [
      "Сравниваются только испытания, где действительно показан второй сигнал.",
      "Only trials with a confirmed stop cue are compared.",
      "Тек екінші белгі шынымен көрсетілген сынамалар салыстырылады."
    ],
    "newData": [
      "В каждой серии по 20 валидных проб.",
      "Both blocks contain 20 valid trials.",
      "Әр серияда 20 жарамды сынама бар."
    ],
    "task": [
      "Как сообщить частоту отмены?",
      "How should cancellation be reported?",
      "Тоқтату жиілігін қалай көрсетеміз?"
    ],
    "mechanism": [
      "Доля — число проб без нажатия среди всех валидных проб с отменой. Подтверждённая метка различает отсутствие стимула и отсутствие ответа.",
      "Use no-press trials divided by all valid stop-cue trials. Confirmed markers distinguish missing cues from absent presses.",
      "Үлес — басылмаған жарамды сынамалар санының тоқтату белгісі бар сынамаларға қатынасы. Расталған белгі жетпеген стимулды жауаптың болмауынан ажыратады."
    ],
    "options": [
      [
        "1",
        [
          "Включить все 20 и считать отсутствие нажатия.",
          "Use all 20 and count no-press trials.",
          "Барлық 20-ны қосып, баспағандарды санау."
        ],
        [
          "Проверены два типа результатов: нажатие и его отсутствие.",
          "Press and no-press outcomes are both retained.",
          "Басу мен баспау нәтижелері сақталады."
        ],
        [
          "Сохранён общий знаменатель.",
          "The full denominator is retained.",
          "Толық бөлім сақталады."
        ]
      ],
      [
        "2",
        [
          "Исключить все нажатия перед расчётом.",
          "Exclude presses before calculation.",
          "Басуларды есептен алып тастау."
        ],
        [
          "Остаётся только подгруппа без ответа.",
          "Only no-press trials remain.",
          "Тек баспаған сынамалар қалады."
        ],
        [
          "Так доля искусственно становится 100%.",
          "That artificially makes cancellation 100%.",
          "Тоқтату жасанды 100% болады."
        ]
      ],
      [
        "3",
        [
          "Добавить 20 проб без второго сигнала.",
          "Add 20 trials with no stop cue.",
          "Екінші белгісіз 20 сынаманы қосу."
        ],
        [
          "Появляются пробы другого задания.",
          "Trials from a different task enter the count.",
          "Басқа тапсырма сынамалары есепке кіреді."
        ],
        [
          "Базовая и стоп-серии не один знаменатель.",
          "Baseline and stop trials do not share this denominator.",
          "Бастапқы және тоқтату сынамасының бөлімі бөлек."
        ]
      ]
    ]
  },
  {
    "key": "compare",
    "correct": 2,
    "title": [
      "Ранняя и поздняя отмена",
      "Early and late stopping",
      "Ерте және кеш тоқтату"
    ],
    "situation": [
      "Первый сигнал и кнопка сохраняются прежними.",
      "The go cue and key stay unchanged.",
      "Алғашқы белгі мен батырма өзгермейді."
    ],
    "newData": [
      "После 100 мс без нажатия 16/20; после 220 мс — 6/20.",
      "At 100 ms, 16/20 have no press; at 220 ms, 6/20.",
      "100 мс-та 16/20 баспады; 220 мс-та 6/20."
    ],
    "task": [
      "Какое объяснение согласуется с относительным временем?",
      "Which account fits the relative timing?",
      "Қай түсіндірме салыстырмалы уақытқа сай?"
    ],
    "mechanism": [
      "Если запуск и отмена конкурируют по времени, ранняя отмена чаще успевает до завершения запуска. Частоты 80% и 30% согласуются с этим, но не доказывают независимость процессов.",
      "If starting and stopping compete in time, an early stop more often finishes before the response. Rates of 80% and 30% fit that account but do not establish independence.",
      "Бастау мен тоқтату уақыт бойынша жарысса, ерте тоқтату жиірек жауаптан бұрын аяқталады. 80% пен 30% осыған сай, бірақ тәуелсіздікті дәлелдемейді."
    ],
    "options": [
      [
        "1",
        [
          "Поздний сигнал чаще отменяет ответ.",
          "The later cue cancels more often.",
          "Кеш белгі жауапты жиірек тоқтатады."
        ],
        [
          "Поздних отмен шесть, ранних шестнадцать.",
          "There are six late stops and sixteen early stops.",
          "Кеш тоқтату алтау, ертесі он алтау."
        ],
        [
          "Направление различия обратное.",
          "The contrast runs the other way.",
          "Айырма бағыты кері."
        ]
      ],
      [
        "2",
        [
          "В обеих сериях остановок поровну.",
          "The two blocks have equal cancellations.",
          "Екі серияда тоқтату саны тең."
        ],
        [
          "Разница составляет десять проб из двадцати.",
          "The difference is ten out of twenty trials.",
          "Айырма жиырмадан он сынама."
        ],
        [
          "Одинаков только знаменатель.",
          "Only the denominator is the same.",
          "Тек бөлім бірдей."
        ]
      ],
      [
        "3",
        [
          "Ранний сигнал чаще успевает предотвратить нажатие.",
          "The early cue more often prevents a press.",
          "Ерте белгі басуды жиірек тоқтатып үлгереді."
        ],
        [
          "Фактические доли 80% и 30%.",
          "Observed rates are 80% and 30%.",
          "Бақыланған үлестер 80% және 30%."
        ],
        [
          "Результат соответствует временному соревнованию.",
          "The pattern is consistent with a temporal race.",
          "Нәтиже уақыттық жарысқа сай."
        ]
      ]
    ]
  },
  {
    "key": "expect",
    "correct": 1,
    "title": [
      "Проверка ожидания",
      "Check expectation",
      "Күтуді тексеру"
    ],
    "situation": [
      "В отдельной серии участница тренажёра ожидает отмену в каждой пробе.",
      "In a separate model block, the participant expects a stop every time.",
      "Бөлек модельдік серияда қатысушы әр сынамада тоқтатуды күтеді."
    ],
    "newData": [
      "Теперь ответы на первый сигнал до отмены стали медленнее.",
      "Responses to the go cue are now slower.",
      "Алғашқы белгіге жауаптар баяулаған."
    ],
    "task": [
      "Как это может влиять на число отмен?",
      "How could this alter cancel counts?",
      "Бұл тоқтату санына қалай әсер етеді?"
    ],
    "mechanism": [
      "Замедление запуска даёт больше времени отмене, даже если сама отмена не ускорилась. Поэтому нужно отдельно следить за реакцией на первый сигнал.",
      "Slowing initiation gives stopping more time even if stopping itself is unchanged. Go responses therefore require separate monitoring.",
      "Бастау баяуласа, тоқтатудың өзі жылдамдамай-ақ оған көбірек уақыт беріледі. Сондықтан алғашқы белгіге реакция бөлек бақыланады."
    ],
    "options": [
      [
        "1",
        [
          "Это доказывает ускорение отмены.",
          "This proves faster stopping.",
          "Бұл тоқтатудың жылдамдағанын дәлелдейді."
        ],
        [
          "Сама длительность отмены не измерена.",
          "Stopping duration was not measured.",
          "Тоқтату ұзақтығы өлшенбеген."
        ],
        [
          "Возможна более медленная отправка ответа.",
          "A slower go process is an alternative.",
          "Бастау баяулауы балама түсіндірме."
        ]
      ],
      [
        "2",
        [
          "Более медленный запуск может облегчить отмену.",
          "Slower initiation can make stopping easier.",
          "Баяу бастау тоқтатуды жеңілдетуі мүмкін."
        ],
        [
          "Контрольные нажатия с ожиданием позднее.",
          "Go presses occur later when stopping is expected.",
          "Тоқтатуды күткенде басу кешірек."
        ],
        [
          "Это возможное смешение в сравнении долей.",
          "That can confound cancellation rates.",
          "Бұл тоқтату үлестерін салыстыруды араластыруы мүмкін."
        ]
      ],
      [
        "3",
        [
          "Ожидание не относится ко времени.",
          "Expectation cannot affect timing.",
          "Күтудің уақытқа қатысы жоқ."
        ],
        [
          "Простые нажатия замедлились.",
          "Go responses slowed.",
          "Алғашқы жауаптар баяулады."
        ],
        [
          "Стратегия подготовки меняет исходный процесс.",
          "Preparation strategy affects initiation.",
          "Дайындық тәсілі бастауға әсер етеді."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Что остаётся неизвестным?",
      "What remains unknown?",
      "Не белгісіз қалды?"
    ],
    "situation": [
      "Сведите исходный контроль и два времени отмены.",
      "Combine baseline and the two stopping delays.",
      "Бастапқы бақылау мен тоқтатудың екі уақытын қорытындылаңыз."
    ],
    "newData": [
      "Все реакции и времена условные.",
      "All responses and times are simulated.",
      "Барлық жауап пен уақыт шартты."
    ],
    "task": [
      "Какой итог не называет точное время тормозного процесса?",
      "Which conclusion avoids assigning an exact inhibition time?",
      "Қай қорытынды тежелудің нақты уақытын атамайды?"
    ],
    "mechanism": [
      "Доля отмен зависит от задержки и стратегии запуска. Два числа не дают длительность одного нейронного процесса и не являются клиническими нормативами.",
      "Cancellation depends on stop delay and go strategy. Two rates do not time a single neural process and are not clinical norms.",
      "Тоқтату үлесі кідіріске және бастау тәсіліне тәуелді. Екі сан бір нейрон үдерісінің уақытын да, клиникалық норманы да бермейді."
    ],
    "options": [
      [
        "1",
        [
          "Ранний сигнал чаще предотвращал ответ в данной модели.",
          "The earlier cue canceled more responses in this model.",
          "Модельде ерте белгі жауапты жиірек тоқтатты."
        ],
        [
          "Отчёт сообщает сравнение, а не скрытую длительность.",
          "The report retains the comparison, not a latent duration.",
          "Есеп жасырын ұзақтықты емес, салыстыруды береді."
        ],
        [
          "Вывод ограничен условиями симуляции.",
          "The conclusion stays within the simulation.",
          "Қорытынды симуляция жағдайымен шектеледі."
        ]
      ],
      [
        "2",
        [
          "Разница задержек в 120 мс и есть точная длительность торможения.",
          "The 120 ms delay difference is exact inhibition time.",
          "120 мс айырма тежелудің дәл уақыты."
        ],
        [
          "Это разница предъявления двух сигналов.",
          "It is the difference between cue timings.",
          "Бұл белгі уақыттарының айырмасы."
        ],
        [
          "Параметр задачи не время нейронной операции.",
          "Task timing is not a neural operation time.",
          "Тапсырма уақыты нейрон операциясының уақыты емес."
        ]
      ],
      [
        "3",
        [
          "По доле отмен ставится диагноз.",
          "Cancellation rate gives a diagnosis.",
          "Тоқтату үлесі диагноз қояды."
        ],
        [
          "Нет клинических данных.",
          "There are no clinical data.",
          "Клиникалық дерек жоқ."
        ],
        [
          "Симуляция не диагностический тест.",
          "A simulation is not a diagnostic test.",
          "Симуляция диагноз сынамасы емес."
        ]
      ]
    ]
  }
] as const;

export function m1R31(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m1R31Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-1-"+m1R31Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
