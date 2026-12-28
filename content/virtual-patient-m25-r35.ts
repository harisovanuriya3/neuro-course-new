import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m25R35Id = "same-keys-new-order";
const meta = {
  "title": [
    "Четыре одинаковые клавиши",
    "Four Identical Keys",
    "Бірдей төрт перне"
  ],
  "opening": [
    "Учебная симуляция показывает результаты нескольких блоков одной задачи с четырьмя клавишами.",
    "A teaching simulation displays results from several blocks of one four-key task.",
    "Оқу симуляциясы төрт пернелі бір тапсырманың бірнеше блогының нәтижесін көрсетеді."
  ],
  "summary": [
    "Издержка смены порядка при сохранении клавиш указывает на усвоение последовательности сверх общей тренировки; она не доказывает полное отсутствие осознания или место пластичности.",
    "A cost of changing order with keys held fixed supports sequence learning beyond general practice; it does not prove complete unawareness or locate plasticity.",
    "Пернелер өзгермей, рет ауысқанда жауаптың баяулауы жалпы жаттығудан бөлек тізбек үйренілгенін көрсетеді; ол саналы білімнің мүлде жоқтығын не пластикалылық орнын дәлелдемейді."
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
  "citation": "Willingham, Nissen & Bullemer (1989), On the development of procedural knowledge",
  "href": "https://pubmed.ncbi.nlm.nih.gov/2530305/"
} as const;
const rows = [
  {
    "key": "metric",
    "correct": 1,
    "title": [
      "Четыре позиции",
      "Four positions",
      "Төрт орын"
    ],
    "situation": [
      "Каждой позиции кружка соответствует одна клавиша.",
      "Each dot location maps to one key.",
      "Нүктенің әр орнына бір перне сәйкес."
    ],
    "newData": [
      "Система хранит метки появления кружка, нажатия и правильности ответа.",
      "The system stores dot onset, keypress time and response accuracy.",
      "Жүйе нүктенің шығу сәтін, перне басылған уақытты және жауап дұрыстығын сақтайды."
    ],
    "task": [
      "Что сравнивать между блоками?",
      "What should be compared between blocks?",
      "Блоктар арасында нені салыстырамыз?"
    ],
    "mechanism": [
      "Латентность правильных ответов и доля ошибок вместе помогают отделить ускорение от простого роста поспешных ошибок.",
      "Correct-response latency and error rate together help distinguish faster responses from merely more rushed mistakes.",
      "Дұрыс жауап кідірісі мен қате үлесі бірге жылдамдауды асығыс қателердің көбеюінен ажыратуға көмектеседі."
    ],
    "options": [
      [
        "1",
        [
          "Общее время с паузами",
          "Total elapsed time including breaks",
          "Үзілістер қосылған жалпы уақыт"
        ],
        [
          "В него входят промежутки без целей.",
          "It includes intervals without targets.",
          "Оған нысана берілмеген аралықтар кіреді."
        ],
        [
          "Паузы не измеряют ответ на отдельный сигнал.",
          "Breaks do not measure response to a single cue.",
          "Үзіліс жеке сигналға жауап уақытын өлшемейді."
        ]
      ],
      [
        "2",
        [
          "Время от точки до верной клавиши и долю ошибок",
          "Dot-to-correct-key time and error rate",
          "Нүктеден дұрыс пернеге дейінгі уақыт пен қате үлесін"
        ],
        [
          "Получаем два отдельных показателя каждого блока.",
          "Each block yields two separate measures.",
          "Әр блоктан екі бөлек көрсеткіш шығады."
        ],
        [
          "Точность помогает оценить смысл разницы во времени.",
          "Accuracy helps interpret the latency difference.",
          "Дәлдік уақыт айырмасының мәнін түсіндіруге көмектеседі."
        ]
      ],
      [
        "3",
        [
          "Только количество нажатий",
          "Keypress count only",
          "Тек перне басу саны"
        ],
        [
          "Два одинаковых числа могут скрывать разные задержки.",
          "Equal counts can hide different latencies.",
          "Тең сандар әртүрлі кідірісті жасыруы мүмкін."
        ],
        [
          "Это число действий, а не скорость реакции.",
          "This counts actions, not response time.",
          "Бұл әрекет саны, жауап кідірісі емес."
        ]
      ]
    ]
  },
  {
    "key": "practice",
    "correct": 2,
    "title": [
      "Первые блоки",
      "Initial blocks",
      "Алғашқы блоктар"
    ],
    "situation": [
      "Архив описывает один повторяющийся порядок позиций.",
      "The archive describes one repeating location order.",
      "Архив орындардың бір қайталанатын ретін сипаттайды."
    ],
    "newData": [
      "Медиана верных ответов падает с 390 до 295 мс; ошибки остаются около 4%.",
      "The correct-response median falls from 390 to 295 ms; errors remain near 4%.",
      "Дұрыс жауап медианасы 390-нан 295 мс-қа түседі; қате шамамен 4% күйінде."
    ],
    "task": [
      "Что пока не удаётся отделить?",
      "What cannot yet be separated?",
      "Әзірше нені ажырату мүмкін емес?"
    ],
    "mechanism": [
      "Общее освоение задания и ожидание следующего перехода могут одновременно сокращать задержку.",
      "Familiarity with the task and anticipation of the next transition may both shorten latency.",
      "Тапсырмаға дағдылану мен келесі ауысуды күту кідірісті қатар қысқарта алады."
    ],
    "options": [
      [
        "1",
        [
          "Было ли ускорение",
          "Whether responses became faster",
          "Жауап жеделдеді ме"
        ],
        [
          "Снижение составляет 95 мс.",
          "The median drops by 95 ms.",
          "Медиана 95 мс-қа азайды."
        ],
        [
          "Ускорение уже видно, причина ещё не ясна.",
          "Speeding is visible; its cause is not yet clear.",
          "Жылдамдау көрінеді, себебі әзірше белгісіз."
        ]
      ],
      [
        "2",
        [
          "Допускали ли ошибки",
          "Whether errors occurred",
          "Қате болды ма"
        ],
        [
          "Модель зарегистрировала около 4% ошибок.",
          "The model records about 4% errors.",
          "Модель шамамен 4% қате тіркеді."
        ],
        [
          "Ненулевая доля уже дана.",
          "The nonzero error rate is already given.",
          "Нөлден үлкен қате үлесі берілген."
        ]
      ],
      [
        "3",
        [
          "Общее привыкание от усвоения конкретного порядка",
          "General practice from learning the particular order",
          "Жалпы дағдылануды нақты ретті үйренуден"
        ],
        [
          "Один исходный порядок допускает оба объяснения.",
          "One initial order fits both explanations.",
          "Бір бастапқы рет екі түсінікке де сәйкес."
        ],
        [
          "Нужна смена порядка при тех же требованиях.",
          "A change of order with demands held fixed is needed.",
          "Талаптарды сақтап, ретті өзгерту қажет."
        ]
      ]
    ]
  },
  {
    "key": "control",
    "correct": 0,
    "title": [
      "Следующее сравнение",
      "The next comparison",
      "Келесі салыстыру"
    ],
    "situation": [
      "В архиве доступны несколько новых блоков для сравнения.",
      "The archive contains several candidate comparison blocks.",
      "Архивте салыстыруға болатын бірнеше жаңа блок бар."
    ],
    "newData": [
      "В одном блоке порядок новый, но совпадают набор клавиш, частота позиций, приблизительная дистанция переходов и темп предъявления.",
      "One block changes order but matches keys, location counts, approximate transition distances and presentation pace.",
      "Бір блокта рет жаңа, бірақ пернелер, орындар жиілігі, ауысу қашықтығы шамамен және көрсету қарқыны сәйкес."
    ],
    "task": [
      "Какой блок лучше отвечает на вопрос о порядке?",
      "Which block best tests the role of order?",
      "Қай блок реттің рөлін жақсы тексереді?"
    ],
    "mechanism": [
      "Сопоставление прочих требований ослабляет альтернативу, что результат вызван простой сложностью отдельных движений.",
      "Matching other demands weakens the explanation based on simple movement difficulty.",
      "Басқа талаптарды теңестіру нәтижені жеке қимылдың қиындығымен түсіндіруді әлсіретеді."
    ],
    "options": [
      [
        "1",
        [
          "Новый порядок с прежними требованиями",
          "New order with matched demands",
          "Талаптары сақталған жаңа рет"
        ],
        [
          "Меняется структура последовательности, а не набор ответов.",
          "The sequence structure changes, not the response set.",
          "Жауап жиынтығы емес, тізбек құрылымы өзгереді."
        ],
        [
          "Эффект порядка проще отделить от общих требований.",
          "Order is easier to separate from general task demands.",
          "Рет әсерін жалпы талаптардан ажырату жеңілдейді."
        ]
      ],
      [
        "2",
        [
          "Старый порядок с другой раскладкой",
          "Old order with a new key mapping",
          "Жаңа перне сәйкестігіндегі ескі рет"
        ],
        [
          "Изменяются правила выбора клавиши.",
          "The rules for selecting keys change.",
          "Перне таңдау ережесі өзгереді."
        ],
        [
          "Время может возрасти из-за новой связи сигнал–ответ.",
          "The new cue–response mapping might increase latency.",
          "Жаңа сигнал–жауап сәйкестігі кідірісті арттыра алады."
        ]
      ],
      [
        "3",
        [
          "Новый порядок на удалённых клавишах",
          "New order with keys farther apart",
          "Арасы алшақ пернелердегі жаңа рет"
        ],
        [
          "Длина движений возрастает вместе со сменой порядка.",
          "Movement distance increases together with the order change.",
          "Ретпен бірге қимыл ұзындығы да өседі."
        ],
        [
          "Геометрия добавляет отдельную причину замедления.",
          "Geometry adds another cause of slowing.",
          "Геометрия баяулаудың бөлек себебін қосады."
        ]
      ]
    ]
  },
  {
    "key": "switch",
    "correct": 1,
    "title": [
      "Блок между двумя",
      "A block between two",
      "Екі блок арасындағы блок"
    ],
    "situation": [
      "Результаты показаны вокруг смены последовательности.",
      "Results are shown around the order switch.",
      "Нәтижелер тізбек ауысқан сәттің екі жағында көрсетілген."
    ],
    "newData": [
      "Знакомый → новый → знакомый: 295 → 345 → 300 мс. Ошибки около 4% во всех трёх.",
      "Familiar → new → familiar: 295 → 345 → 300 ms. Errors stay near 4% in all three.",
      "Таныс → жаңа → таныс: 295 → 345 → 300 мс. Үшеуінде де қате шамамен 4%."
    ],
    "task": [
      "Что лучше объясняет форму результата?",
      "What best explains the pattern?",
      "Нәтиженің пішінін не жақсы түсіндіреді?"
    ],
    "mechanism": [
      "Временная потеря преимущества при новом порядке и его возврат совместимы с усвоением предсказуемых переходов.",
      "A temporary loss of advantage with a new order and recovery when it returns fit learning predictable transitions.",
      "Жаңа ретте басымдықтың уақытша жоғалып, бұрынғы ретте қайтуы болжамды ауысуларды үйренуге сәйкес."
    ],
    "options": [
      [
        "1",
        [
          "Нарастающая усталость в каждом блоке",
          "Increasing fatigue in every block",
          "Әр блокта үдей түскен шаршау"
        ],
        [
          "В последнем блоке медиана снова близка к 295 мс.",
          "The final median is close to 295 ms again.",
          "Соңғы медиана қайта 295 мс-қа жақын."
        ],
        [
          "Последовательное накопление усталости само по себе не объясняет возврат.",
          "Accumulating fatigue alone does not explain recovery.",
          "Шаршаудың бірсарынды жиналуы қалпына келуді өзі түсіндірмейді."
        ]
      ],
      [
        "2",
        [
          "Преимущество знакомой последовательности",
          "An advantage for the familiar sequence",
          "Таныс тізбектің артықшылығы"
        ],
        [
          "Новый блок медленнее предыдущего на 50 мс, а следующего на 45 мс.",
          "The new block is 50 ms slower than the preceding one and 45 ms slower than the next.",
          "Жаңа блок алдыңғысынан 50 мс, келесісінен 45 мс баяу."
        ],
        [
          "Эффект совпадает со сменой порядка, а не с ростом ошибок.",
          "The effect follows order, not higher error rates.",
          "Әсер қате көбеюімен емес, рет ауысуымен сәйкес."
        ]
      ],
      [
        "3",
        [
          "Полная утрата навыка работы с клавишами",
          "Complete loss of key skill",
          "Пернемен жұмыс дағдысының толық жоғалуы"
        ],
        [
          "И в новом блоке медиана 345 мс ниже первых 390 мс.",
          "Even the new-block median of 345 ms is below the original 390 ms.",
          "Жаңа блоктың 345 мс медианасы бастапқы 390 мс-тан да төмен."
        ],
        [
          "Общий навык совместим с дополнительным эффектом порядка.",
          "General skill can coexist with an extra sequence effect.",
          "Жалпы дағды ретке тән қосымша әсермен қатар бола алады."
        ]
      ]
    ]
  },
  {
    "key": "awareness",
    "correct": 2,
    "title": [
      "Ответ без клавиш",
      "An answer without keys",
      "Пернесіз жауап"
    ],
    "situation": [
      "После блоков модель предлагает опознать следующий элемент среди четырёх вариантов.",
      "After the blocks the model asks for the next element from four alternatives.",
      "Блоктардан кейін модель төрт нұсқадан келесі элементті тануды ұсынады."
    ],
    "newData": [
      "Верно 10 из 40 при ориентире случайного выбора 25%; преимущество знакомого блока остаётся.",
      "Ten of 40 correct, matching a 25% guessing baseline; the familiar-block benefit remains.",
      "40-тың 10-ы дұрыс, кездейсоқ таңдаудың бағдары 25%; таныс блоктың басымдығы сақталады."
    ],
    "task": [
      "Что совместимо с этими двумя наблюдениями?",
      "What is consistent with both observations?",
      "Екі бақылауға не сәйкес келеді?"
    ],
    "mechanism": [
      "Быстрая реакция может опираться на усвоенную структуру без надёжного явного отчёта; один тест не исключает частичного осознания.",
      "Faster responses can use learned structure without reliable explicit report; one test cannot rule out partial awareness.",
      "Жылдам жауап сенімді саналы есепсіз үйренілген құрылымға сүйене алады; бір тест ішінара аңғаруды жоққа шығармайды."
    ],
    "options": [
      [
        "1",
        [
          "Весь порядок назван без ошибок",
          "The whole order was reported perfectly",
          "Бүкіл рет қатесіз аталды"
        ],
        [
          "В отчёте только 10 правильных выборов.",
          "The report contains only 10 correct selections.",
          "Есепте тек 10 дұрыс таңдау бар."
        ],
        [
          "Показатель не подтверждает полный явный отчёт.",
          "This measure does not support perfect explicit knowledge.",
          "Көрсеткіш толық саналы білімді растамайды."
        ]
      ],
      [
        "2",
        [
          "Поведение опровергает любое усвоение",
          "Behaviour disproves all learning",
          "Мінез-құлық барлық үйренуді терістейді"
        ],
        [
          "Сохраняется разница задержек между порядками.",
          "The order-dependent latency difference remains.",
          "Ретке тәуелді кідіріс айырмасы сақталады."
        ],
        [
          "Тест отчёта и эффект при выполнении не измеряют одно и то же.",
          "Report and performance do not measure the same thing.",
          "Саналы есеп пен орындау әсері бір нәрсені өлшемейді."
        ]
      ],
      [
        "3",
        [
          "Эффект исполнения виден, надёжный явный отчёт не выявлен",
          "Performance benefit is visible; reliable explicit report was not detected",
          "Орындау басымдығы бар, сенімді саналы есеп анықталмады"
        ],
        [
          "Показатели расходятся в пределах этой задачи.",
          "The measures dissociate in this task.",
          "Бұл тапсырмада көрсеткіштер бір-біріне сәйкес келмейді."
        ],
        [
          "Это осторожнее, чем утверждать полное отсутствие осознания.",
          "That is more cautious than claiming no awareness at all.",
          "Бұл саналы аңғару мүлде жоқ деуден сақ тұжырым."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Граница вывода",
      "Limits of inference",
      "Қорытынды шегі"
    ],
    "situation": [
      "Студент хочет по таблице назвать изменившийся участок мозга.",
      "A student wants to identify a brain region that changed from the table.",
      "Студент кестеден мидың өзгерген аймағын атағысы келеді."
    ],
    "newData": [
      "Есть лишь поведенческие показатели; записей нейронной активности нет.",
      "Only behavioral measures are available; there are no neural recordings.",
      "Тек мінез-құлық көрсеткіштері бар; жүйке белсенділігі жазылмаған."
    ],
    "task": [
      "Как сохранить научную точность?",
      "How can the conclusion stay scientifically accurate?",
      "Ғылыми дәлдікті қалай сақтаймыз?"
    ],
    "mechanism": [
      "Поведенческая специфичность совместима с пластичностью навыка, но не устанавливает клеточный субстрат или этап выбора ответа.",
      "Behavioral specificity is compatible with skill plasticity, but cannot identify its cellular substrate or the affected response-selection stage.",
      "Мінез-құлық ерекшелігі дағды пластикалылығына сәйкес, бірақ оның жасушалық негізін не жауап таңдау кезеңін анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Описать зависимость от порядка без локализации",
          "Report the order effect without locating it",
          "Аймақ атамай, ретке тәуелділікті сипаттау"
        ],
        [
          "Вывод ограничен измеренным поведением.",
          "The conclusion stays with the measured behavior.",
          "Қорытынды өлшенген мінез-құлықпен шектеледі."
        ],
        [
          "Локализация требует самостоятельного источника данных.",
          "Localization requires independent evidence.",
          "Аймақты анықтауға тәуелсіз дерек қажет."
        ]
      ],
      [
        "2",
        [
          "Приписать эффект одной области мозга",
          "Assign the effect to one brain region",
          "Әсерді мидың бір аймағына телу"
        ],
        [
          "Таблица не содержит данных об областях.",
          "The table contains no regional data.",
          "Кестеде ми аймақтары жайлы дерек жоқ."
        ],
        [
          "Различные системы могут влиять на задержку.",
          "Several systems can influence latency.",
          "Кідіріске бірнеше жүйе ықпал ете алады."
        ]
      ],
      [
        "3",
        [
          "Считать каждое нажатие быстрее ровно на 50 мс",
          "Claim every keypress is exactly 50 ms faster",
          "Әр басу дәл 50 мс-қа жылдам деу"
        ],
        [
          "Сравнение использует медианы блоков.",
          "The comparison uses block medians.",
          "Салыстыру блок медианаларына негізделген."
        ],
        [
          "Разность медиан не предсказывает отдельную пробу.",
          "Median differences do not predict individual trials.",
          "Медианалар айырмасы жеке сынақты болжамайды."
        ]
      ]
    ]
  }
] as const;

export function m25R35(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m25R35Id,moduleId:25,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-25-"+m25R35Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
