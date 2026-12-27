import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m3R31Id = "three-sites-one-spike";
const meta = {
  "title": [
    "Три точки записи",
    "Three recording sites",
    "Үш тіркеу нүктесі"
  ],
  "opening": [
    "На экране три записи одной условной клетки. Сравните порядок событий.",
    "The display shows three traces from one simulated cell. Compare the event order.",
    "Экранда бір шартты жасушаның үш жазбасы бар. Оқиғалар ретін салыстырыңыз."
  ],
  "summary": [
    "В модели ранний градуальный ответ у сомы предшествует импульсу, но быстрый подъём начинается в начальном сегменте аксона. Временная карта и модельный контроль различают интеграцию и начало импульса.",
    "An early graded somatic response precedes the spike, but the rapid rise starts in the axon initial segment. Timing and model controls separate integration from spike initiation.",
    "Сомадағы ерте градуалды жауап импульстен бұрын келеді, бірақ тез жоғарылау аксонның бастапқы сегментінде басталады. Уақыт пен модельдік бақылау интеграция мен импульс басталуын ажыратады."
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
  "citation": "Palmer & Stuart (2006). Site of action potential initiation in layer 5 pyramidal neurons",
  "href": "https://pubmed.ncbi.nlm.nih.gov/16467534/"
} as const;
const rows = [
  {
    "key": "markers",
    "correct": 1,
    "title": [
      "Точки записи",
      "Recording sites",
      "Тіркеу нүктелері"
    ],
    "situation": [
      "Соматика и аксон видны на цифровой карте.",
      "The soma and axon are marked on a digital map.",
      "Цифрлық картада сома мен аксон белгіленген."
    ],
    "newData": [
      "Датчики в соме, начальном сегменте и дальше по аксону.",
      "Sensors sit at soma, initial segment and farther along the axon.",
      "Датчиктер сомада, бастапқы сегментте және аксон бойында алысырақ орналасқан."
    ],
    "task": [
      "Что нужно до сравнения моментов?",
      "What is needed before comparing times?",
      "Уақытты салыстырмас бұрын не керек?"
    ],
    "mechanism": [
      "Единая временная шкала и положение датчиков позволяют сравнить порядок событий, не подменяя его амплитудой или длиной файла.",
      "A shared time base and known sites allow timing comparisons without substituting amplitudes or file length.",
      "Ортақ уақыт шкаласы мен датчик орындары оқиғалар ретін амплитудаға не файл ұзындығына алмастырмай салыстыруға мүмкіндік береді."
    ],
    "options": [
      [
        "1",
        [
          "Считать начало файла началом физиологического события.",
          "Treat file start as the physiological onset.",
          "Файл басын физиологиялық басталу деп алу."
        ],
        [
          "Файлы имеют разный запас до стимула.",
          "Files contain different pre-stimulus lengths.",
          "Файлдардың стимул алдындағы ұзындығы әртүрлі."
        ],
        [
          "Сдвиг файлов искажает порядок.",
          "File offsets can distort order.",
          "Файл ығысуы ретті бұрмалайды."
        ]
      ],
      [
        "2",
        [
          "Синхронизировать дорожки по общей метке.",
          "Align channels to a shared marker.",
          "Арналарды ортақ белгіге туралау."
        ],
        [
          "Все точки имеют один ноль.",
          "All sites demonstrably share zero time.",
          "Барлық нүктенің уақыты бір нөлден басталады."
        ],
        [
          "Теперь порядок сравним.",
          "Event timing can now be compared.",
          "Енді уақыттарды салыстыруға болады."
        ]
      ],
      [
        "3",
        [
          "Выбрать самую высокую кривую.",
          "Choose the largest trace.",
          "Ең биік қисықты таңдау."
        ],
        [
          "Высокий пик позже на одной дорожке.",
          "One larger peak is actually later.",
          "Бір биік шың кешірек."
        ],
        [
          "Высота не устанавливает момент запуска.",
          "Height does not determine onset.",
          "Биіктік басталу сәтін анықтамайды."
        ]
      ]
    ]
  },
  {
    "key": "rising",
    "correct": 2,
    "title": [
      "Медленное изменение и импульс",
      "Graded rise and spike",
      "Градуалды өсу және импульс"
    ],
    "situation": [
      "В соме сначала виден плавный подъём.",
      "A gradual rise appears first at the soma.",
      "Сомада алдымен біртіндеп жоғарылау көрінеді."
    ],
    "newData": [
      "Подъём начинается в 0,5 мс. Он не соответствует критерию быстрого импульса.",
      "The rise starts at 0.5 ms and does not meet the rapid-spike criterion.",
      "Жоғарылау 0,5 мс-та басталады және жылдам импульс өлшеміне сай емес."
    ],
    "task": [
      "Чего не доказывает ранний подъём?",
      "What does this early rise not establish?",
      "Ерте жоғарылау нені дәлелдемейді?"
    ],
    "mechanism": [
      "Градуальная деполяризация отражает вход или его интеграцию; момент быстрого регенеративного подъёма — другой показатель.",
      "Graded depolarization reflects input or integration; rapid regenerative onset is a different event.",
      "Градуалды деполяризация кіріс не қосылуды көрсетеді; жылдам регенеративті басталу бөлек оқиға."
    ],
    "options": [
      [
        "1",
        [
          "Что вход вообще существует.",
          "That any input exists.",
          "Кірістің бар екенін."
        ],
        [
          "После стимула напряжение меняется постепенно.",
          "Voltage rises gradually after the modeled cue.",
          "Модель белгісінен кейін кернеу біртіндеп өседі."
        ],
        [
          "Вход может проявляться градуально.",
          "An input can produce a graded change.",
          "Кіріс градуалды өзгеріс бере алады."
        ]
      ],
      [
        "2",
        [
          "Что напряжение сомы изменилось.",
          "That soma voltage changed.",
          "Сома кернеуі өзгергенін."
        ],
        [
          "На соме измерен подъём.",
          "A somatic rise is recorded.",
          "Сомада жоғарылау тіркелді."
        ],
        [
          "Это прямое наблюдение.",
          "The rise is directly observed.",
          "Бұл тікелей бақылау."
        ]
      ],
      [
        "3",
        [
          "Что быстрый импульс начался в соме.",
          "That the rapid spike begins at the soma.",
          "Жылдам импульс сомада басталғанын."
        ],
        [
          "Ранний подъём плавный, без быстрого фронта.",
          "The early rise has no rapid upstroke.",
          "Ерте жоғарылау баяу, тез фронт жоқ."
        ],
        [
          "Нужно отдельно найти начало импульса.",
          "The spike onset needs separate identification.",
          "Импульс басын бөлек анықтау керек."
        ]
      ]
    ]
  },
  {
    "key": "timing",
    "correct": 0,
    "title": [
      "Быстрые фронты",
      "Rapid onsets",
      "Жылдам фронттар"
    ],
    "situation": [
      "Все времена теперь относятся к быстрому подъёму.",
      "The times now refer only to rapid upstrokes.",
      "Енді уақыттар тек жылдам жоғарылауға қатысты."
    ],
    "newData": [
      "Начальный сегмент 2,0 мс, сома 2,4 мс, дальний аксон 3,6 мс.",
      "Initial segment 2.0 ms, soma 2.4 ms, distal axon 3.6 ms.",
      "Бастапқы сегмент 2,0 мс, сома 2,4 мс, алыс аксон 3,6 мс."
    ],
    "task": [
      "Какой датчик видит самый ранний быстрый фронт?",
      "Which sensor sees the earliest rapid upstroke?",
      "Қай датчик ең ерте жылдам фронтты көреді?"
    ],
    "mechanism": [
      "Первый быстрый подъём в начальном сегменте из трёх точек. Более поздние ответы возможны как в сторону сомы, так и дальше по аксону.",
      "The first rapid rise among three sites is at the initial segment. Later signals can spread toward the soma and down the axon.",
      "Үш нүктенің ішінде бірінші жылдам фронт бастапқы сегментте. Кейін сигнал сомаға қарай да, аксон бойымен де тарала алады."
    ],
    "options": [
      [
        "1",
        [
          "Начальный сегмент.",
          "Initial segment.",
          "Бастапқы сегмент."
        ],
        [
          "2,0 мс предшествуют 2,4 и 3,6 мс.",
          "2.0 ms precedes 2.4 and 3.6 ms.",
          "2,0 мс 2,4 пен 3,6 мс-тан ерте."
        ],
        [
          "Сравниваются одинаковые быстрые события.",
          "Comparable rapid onsets are being compared.",
          "Бірдей жылдам оқиғалар салыстырылды."
        ]
      ],
      [
        "2",
        [
          "Сома, потому что в 0,5 мс было медленное изменение.",
          "Soma, because of its slow 0.5 ms rise.",
          "Сома, өйткені 0,5 мс-та баяу өзгеріс болды."
        ],
        [
          "Быстрый фронт на соме только 2,4 мс.",
          "The rapid somatic onset is at 2.4 ms.",
          "Сомада жылдам фронт тек 2,4 мс-та."
        ],
        [
          "Медленный подъём не заменяет метку импульса.",
          "Graded rise does not replace spike onset.",
          "Баяу жоғарылау импульс басын алмастырмайды."
        ]
      ],
      [
        "3",
        [
          "Дальняя точка аксона.",
          "Distal axon.",
          "Аксонның алыс нүктесі."
        ],
        [
          "Её быстрый подъём зарегистрирован последним.",
          "Its rapid rise is recorded last.",
          "Оның жылдам фронты соңғы тіркелді."
        ],
        [
          "Самый поздний ответ не указывает место первого фронта.",
          "The last response does not locate the first upstroke.",
          "Ең кеш жауап бірінші фронт орнын көрсетпейді."
        ]
      ]
    ]
  },
  {
    "key": "switch",
    "correct": 2,
    "title": [
      "Местный цифровой контроль",
      "Local digital control",
      "Жергілікті цифрлық бақылау"
    ],
    "situation": [
      "Модель убирает регенеративный вклад начального сегмента, сохраняя градуальный вход.",
      "The model disables local regenerative input at the initial segment while retaining the graded input.",
      "Модель градуалды кірісті сақтап, бастапқы сегменттің регенеративтік үлесін өшіреді."
    ],
    "newData": [
      "Без переключения быстрые метки 2,0/2,4/3,6 мс.",
      "With the switch on, rapid markers occur at 2.0/2.4/3.6 ms.",
      "Ауыстырғыш қосулы кезде жылдам белгілер 2,0/2,4/3,6 мс-та."
    ],
    "task": [
      "Какой результат выделяет роль местного вклада?",
      "What outcome isolates local amplification?",
      "Қай нәтиже жергілікті күшею үлесін көрсетеді?"
    ],
    "mechanism": [
      "Сохранный градуальный подъём без быстрого импульса после выключения поддерживает различие входа и регенерации в модели. Это не действие на живых клетках.",
      "A preserved graded rise with no fast spike after disabling the term supports a distinction between input and regeneration. This is not a procedure on living cells.",
      "Өшіргеннен кейін градуалды жоғарылау сақталып, жылдам импульс жоғалуы кіріс пен регенерацияның бөлек екенін көрсетеді. Бұл тірі жасушаға жасалған рәсім емес."
    ],
    "options": [
      [
        "1",
        [
          "Оба входа исчезают полностью.",
          "All input disappears.",
          "Бүкіл кіріс жоғалады."
        ],
        [
          "Медленный сигнал по-прежнему виден в соме.",
          "The slow somatic signal remains visible.",
          "Сомада баяу сигнал әлі көрінеді."
        ],
        [
          "Убрали добавочное усиление, не весь вход.",
          "Only the modeled boost was removed.",
          "Барлық кіріс емес, модельдік күшейту алынды."
        ]
      ],
      [
        "2",
        [
          "Фронты неизменны после переключения.",
          "Rapid onsets remain unchanged.",
          "Ауыстырғанда жылдам фронттар сол күйінде."
        ],
        [
          "Без усиления быстрые фронты не обнаружены.",
          "Without the boost no rapid onsets are detected.",
          "Күшейтусіз жылдам фронттар анықталмады."
        ],
        [
          "Неизменный результат не выделил бы вклад.",
          "No change would not isolate a contribution.",
          "Өзгермеген нәтиже үлесті ажыратпас еді."
        ]
      ],
      [
        "3",
        [
          "Медленный подъём остался, импульс исчез.",
          "The graded rise persists, but the spike disappears.",
          "Градуалды жоғарылау бар, импульс жоғалды."
        ],
        [
          "Дальняя дорожка не регистрирует быстрый выход.",
          "The distal trace has no rapid output.",
          "Алыстағы жазба жылдам шығысты тіркемейді."
        ],
        [
          "Модель отделяет вход от начала импульса.",
          "The model separates input and spike initiation.",
          "Модель кіріс пен импульс басын ажыратады."
        ]
      ]
    ]
  },
  {
    "key": "speed",
    "correct": 1,
    "title": [
      "Задержка не равна скорости",
      "Delay is not speed",
      "Кідіріс жылдамдық емес"
    ],
    "situation": [
      "Сравните быстрые отметки начального сегмента и дальнего аксона.",
      "Compare rapid onsets at the initial segment and distal site.",
      "Бастапқы сегмент пен алыс нүктенің жылдам белгілерін салыстырыңыз."
    ],
    "newData": [
      "Метки 2,0 и 3,6 мс. Масштаб расстояний на рисунке не задан.",
      "The markers are 2.0 and 3.6 ms. Spatial scale is unspecified.",
      "Белгілер 2,0 және 3,6 мс. Суреттің қашықтық масштабы берілмеген."
    ],
    "task": [
      "Что можно вычислить?",
      "What can be calculated?",
      "Нені есептеуге болады?"
    ],
    "mechanism": [
      "Задержка равна 1,6 мс. Для скорости нужна длина пути между точками, а схематический рисунок её не задаёт.",
      "Delay is 1.6 ms. Velocity requires path length between sites, which this schematic lacks.",
      "Кідіріс 1,6 мс. Жылдамдық үшін екі нүкте арасының ұзындығы қажет, сызба оны бермейді."
    ],
    "options": [
      [
        "1",
        [
          "1,6 м/с.",
          "1.6 m/s.",
          "1,6 м/с."
        ],
        [
          "Метровая шкала отсутствует.",
          "There is no meter scale.",
          "Метрлік шкала жоқ."
        ],
        [
          "Разница времён не даёт скорости.",
          "A time difference is not velocity.",
          "Уақыт айырмасы жылдамдық емес."
        ]
      ],
      [
        "2",
        [
          "1,6 мс, скорость неизвестна.",
          "1.6 ms; speed is unknown.",
          "1,6 мс, жылдамдық белгісіз."
        ],
        [
          "Вычитание 3,6−2,0 использует только время.",
          "3.6−2.0 uses time values only.",
          "3,6−2,0 тек уақытты қолданады."
        ],
        [
          "Результат имеет единицу времени.",
          "The result has time units.",
          "Нәтиже уақыт бірлігінде."
        ]
      ],
      [
        "3",
        [
          "0,4 мс до дальнего датчика.",
          "0.4 ms to the distal site.",
          "Алыс датчикке дейін 0,4 мс."
        ],
        [
          "0,4 мс относятся к соме, не к дальнему аксону.",
          "0.4 ms applies to the soma, not the distal axon.",
          "0,4 мс алыс аксонға емес, сомаға қатысты."
        ],
        [
          "Выбраны неправильные точки.",
          "Those are the wrong sites.",
          "Қате нүктелер таңдалған."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Предел локализации",
      "Localization limit",
      "Орналасуды анықтау шегі"
    ],
    "situation": [
      "В симуляции датчиков только три.",
      "The simulation has only three sensors.",
      "Симуляцияда үш датчик қана бар."
    ],
    "newData": [
      "Данные условны и относятся к цифровой клетке.",
      "The timings belong to a fictional digital cell.",
      "Уақыттар ойдан шығарылған цифрлық жасушаға тиесілі."
    ],
    "task": [
      "Что можно утверждать без универсального вывода?",
      "What can be claimed without universalizing?",
      "Әмбебап тұжырымсыз не айтуға болады?"
    ],
    "mechanism": [
      "Начальный сегмент первым показал быстрый фронт среди измеренных точек; точное место внутри участка требует большей пространственной детализации.",
      "The initial segment led among sampled sites; identifying the exact location within that area requires finer spatial measurements.",
      "Өлшенген нүктелер ішінде бастапқы сегмент бірінші болды; сол аймақтың нақты нүктесін білуге кеңістіктік ажырату қажет."
    ],
    "options": [
      [
        "1",
        [
          "Первый из трёх датчиков — начальный сегмент, не обязательно точная точка запуска.",
          "The initial segment led among three sensors, but exact initiation site was not resolved.",
          "Үш датчик ішінде бастапқы сегмент бірінші, бірақ нақты басталу нүктесі анық емес."
        ],
        [
          "Отчёт ограничивает локализацию картой датчиков.",
          "The note limits localization to sensor placement.",
          "Есеп орналасуды датчик картасымен шектейді."
        ],
        [
          "Вывод соответствует разрешению модели.",
          "The claim matches model resolution.",
          "Қорытынды модель ажыратымдылығына сай."
        ]
      ],
      [
        "2",
        [
          "Точное место равно 2,0 микрометра.",
          "The exact site is 2.0 micrometers.",
          "Нақты орын 2,0 микрометр."
        ],
        [
          "2,0 выражено в миллисекундах.",
          "2.0 is given in milliseconds.",
          "2,0 миллисекундпен берілген."
        ],
        [
          "Время не координата.",
          "Time is not a coordinate.",
          "Уақыт координата емес."
        ]
      ],
      [
        "3",
        [
          "Все клетки всегда запускаются одинаково.",
          "Every cell always initiates identically.",
          "Барлық жасуша әрдайым бірдей қозады."
        ],
        [
          "Это одна условная форма нейрона.",
          "Only one model neuron was used.",
          "Бір шартты нейрон қолданылған."
        ],
        [
          "Тип клетки и состояние могут влиять на запуск.",
          "Cell type and state can affect spike initiation.",
          "Жасуша түрі мен күйі импульс басталуына әсер етуі мүмкін."
        ]
      ]
    ]
  }
] as const;

export function m3R31(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m3R31Id,moduleId:3,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R31Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
