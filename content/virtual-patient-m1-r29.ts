import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m1R29Id = "same-distance-different-targets";
const meta = {
  "title": [
    "Две мишени",
    "Two targets",
    "Екі нысана"
  ],
  "opening": [
    "На экране две условные серии попаданий. Сопоставьте условия.",
    "Compare the conditions of two simulated target series.",
    "Екі шартты нысана сериясының жағдайларын салыстырыңыз."
  ],
  "summary": [
    "При сохранении точности меньшая мишень требует больше времени в модели; ограничение времени приводит к промахам.",
    "The smaller target requires longer for matched accuracy; a time limit increases misses.",
    "Кіші нысана сол дәлдік үшін көбірек уақыт қажет етеді; уақыт шегі мүлт кетуді арттырады."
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
  "citation": "Fitts (1954). The information capacity of the human motor system in controlling the amplitude of movement",
  "href": "https://pubmed.ncbi.nlm.nih.gov/13174710/"
} as const;
const rows = [
  {
    "key": "match",
    "correct": 1,
    "title": [
      "Одинаковый путь",
      "Matched distance",
      "Бірдей қашықтық"
    ],
    "situation": [
      "Цифровой курсор стартует из одной точки.",
      "The digital cursor starts from the same point.",
      "Цифрлық меңзер бір нүктеден басталады."
    ],
    "newData": [
      "Цели 4 и 1 см находятся в 20 см от старта.",
      "Targets 4 and 1 cm wide are both 20 cm from the start.",
      "Ені 4 және 1 см нысаналардың қашықтығы 20 см."
    ],
    "task": [
      "Как выделить эффект ширины?",
      "How do you isolate width?",
      "Ен әсерін қалай бөлеміз?"
    ],
    "mechanism": [
      "При фиксированном пути ширина задаёт допустимую ошибку конечной точки.",
      "At fixed distance, width sets the permitted endpoint error.",
      "Қашықтық тұрақты болса, ен соңғы нүктенің рұқсат етілген қатесін анықтайды."
    ],
    "options": [
      [
        "1",
        [
          "Отодвинуть узкую цель.",
          "Move the narrow target farther away.",
          "Тар нысананы алыстату."
        ],
        [
          "Теперь изменились и путь, и ширина.",
          "Both distance and width now differ.",
          "Қашықтық та, ен де өзгерді."
        ],
        [
          "Два фактора смешаны.",
          "The factors are confounded.",
          "Екі фактор араласты."
        ]
      ],
      [
        "2",
        [
          "Сохранить путь, изменить ширину.",
          "Keep distance and vary width.",
          "Қашықтықты сақтап, енді өзгерту."
        ],
        [
          "Оба пути равны 20 см.",
          "Both paths are 20 cm.",
          "Екі жол да 20 см."
        ],
        [
          "Допуск сравнивается отдельно.",
          "Tolerance is isolated.",
          "Рұқсат бөлек салыстырылады."
        ]
      ],
      [
        "3",
        [
          "Изменить чувствительность курсора.",
          "Change cursor gain.",
          "Меңзер сезімталдығын өзгерту."
        ],
        [
          "Один жест сдвигает курсор дальше.",
          "The same movement now drives the cursor farther.",
          "Бір қимыл меңзерді алысырақ жылжытады."
        ],
        [
          "Добавился новый фактор.",
          "That adds a new variable.",
          "Жаңа фактор қосылды."
        ]
      ]
    ]
  },
  {
    "key": "time",
    "correct": 2,
    "title": [
      "Время движения",
      "Movement time",
      "Қимыл уақыты"
    ],
    "situation": [
      "Таймер включается после начала движения.",
      "Timing starts at movement onset.",
      "Таймер қимыл басталғанда қосылады."
    ],
    "newData": [
      "Широкая цель: 300 мс, 19/20. Узкая: 480 мс, 19/20.",
      "Wide: 300 ms, 19/20. Narrow: 480 ms, 19/20.",
      "Кең: 300 мс, 19/20. Тар: 480 мс, 19/20."
    ],
    "task": [
      "Как различаются серии?",
      "How do the blocks differ?",
      "Сериялар несімен ерекшеленеді?"
    ],
    "mechanism": [
      "Узкая цель требует на 180 мс больше движения при той же точности. Интервал до движения не измерен.",
      "The narrow target adds 180 ms of movement at equal accuracy. Pre-movement time was not measured.",
      "Тар нысана дәлдік бірдей кезде 180 мс артық қимылды қажет етеді. Қимыл алдындағы уақыт өлшенбеген."
    ],
    "options": [
      [
        "1",
        [
          "Узкая цель дала меньше попаданий.",
          "The narrow target yielded fewer hits.",
          "Тар нысанаға дәл тию аз."
        ],
        [
          "Списки дают по 19 попаданий.",
          "Both lists show 19 hits.",
          "Екі тізімде де 19 дәл тию."
        ],
        [
          "Точность в этом сравнении одинакова.",
          "Accuracy matches here.",
          "Бұл салыстыруда дәлдік бірдей."
        ]
      ],
      [
        "2",
        [
          "Разница целиком до движения.",
          "The effect is entirely before movement.",
          "Айырма толығымен қимылға дейін."
        ],
        [
          "Таймер ещё не шёл до движения.",
          "The clock had not started before movement.",
          "Таймер қимылға дейін жүрмеген."
        ],
        [
          "Данный отрезок не зарегистрирован.",
          "That interval is unmeasured.",
          "Бұл аралық тіркелмеген."
        ]
      ],
      [
        "3",
        [
          "На узкую цель движение дольше.",
          "Movement to the narrow target takes longer.",
          "Тар нысанаға қимыл ұзағырақ."
        ],
        [
          "480−300 равно 180 мс.",
          "480−300 equals 180 ms.",
          "480−300 = 180 мс."
        ],
        [
          "На точность сравнение ещё не повлияло.",
          "Hit counts stayed constant.",
          "Дәл тию саны өзгермеді."
        ]
      ]
    ]
  },
  {
    "key": "miss",
    "correct": 0,
    "title": [
      "Как учесть промах?",
      "How should misses count?",
      "Мүлт кетуді қалай есептейміз?"
    ],
    "situation": [
      "В каждой серии по 20 попыток.",
      "Each block has 20 trials.",
      "Әр серияда 20 сынама."
    ],
    "newData": [
      "Известны время и попадание каждой попытки.",
      "Time and outcome are logged on each trial.",
      "Әр сынаманың уақыты мен нәтижесі тіркелген."
    ],
    "task": [
      "Как сообщить точность без смещения?",
      "How do you report unbiased hit rate?",
      "Дәл тию үлесін ығысусыз қалай көрсетеміз?"
    ],
    "mechanism": [
      "Точность считают по всем попыткам; для времени отдельно указывают, включались ли промахи.",
      "Use all attempts for accuracy. For timing specify whether misses are included.",
      "Дәлдікке барлық сынама кіреді. Уақытқа мүлт кетулер кіре ме, бөлек көрсетіледі."
    ],
    "options": [
      [
        "1",
        [
          "Сообщить 19/20.",
          "Report 19/20.",
          "19/20 деп көрсету."
        ],
        [
          "Промах виден в знаменателе.",
          "The miss remains in the denominator.",
          "Мүлт кету бөлімде қалады."
        ],
        [
          "Так сохраняется общая точность.",
          "This preserves overall accuracy.",
          "Жалпы дәлдік сақталады."
        ]
      ],
      [
        "2",
        [
          "Удалить промахи.",
          "Remove the misses.",
          "Мүлт кетулерді алып тастау."
        ],
        [
          "Появляется искусственное 19/19.",
          "An artificial 19/19 appears.",
          "Жасанды 19/19 пайда болады."
        ],
        [
          "Отбор по успеху завышает точность.",
          "Selecting hits inflates accuracy.",
          "Тек дәл тигендерді іріктеу дәлдікті арттырып көрсетеді."
        ]
      ],
      [
        "3",
        [
          "Заменить точность временем.",
          "Replace accuracy with time.",
          "Дәлдікті уақытпен алмастыру."
        ],
        [
          "График больше не показывает промахи.",
          "The graph omits misses.",
          "График мүлт кетуді көрсетпейді."
        ],
        [
          "Скорость и точность различны.",
          "Speed and accuracy differ.",
          "Жылдамдық пен дәлдік бөлек."
        ]
      ]
    ]
  },
  {
    "key": "paced",
    "correct": 2,
    "title": [
      "Ограничение времени",
      "Time limit",
      "Уақыт шектеуі"
    ],
    "situation": [
      "Для узкой цели цифровой лимит 300 мс.",
      "The narrow target has a 300 ms digital limit.",
      "Тар нысанаға цифрлық 300 мс шек бар."
    ],
    "newData": [
      "Теперь 14/20 попаданий вместо 19/20.",
      "There are now 14/20 hits instead of 19/20.",
      "Енді 19/20 орнына 14/20 дәл тию."
    ],
    "task": [
      "Что показывает новая серия?",
      "What does the new block show?",
      "Жаңа серия нені көрсетеді?"
    ],
    "mechanism": [
      "При той же узкой цели ограничение времени снижает попадания с 95% до 70%. Это компромисс скорости и точности в модели.",
      "At unchanged target width, limiting time lowers hits from 95% to 70%. This illustrates a speed–accuracy trade-off.",
      "Тар нысана өзгермей, уақыт шегі дәл тиюді 95%-дан 70%-ға түсіреді. Бұл жылдамдық пен дәлдік айырбасын көрсетеді."
    ],
    "options": [
      [
        "1",
        [
          "Ошибок стало меньше.",
          "There are fewer misses.",
          "Мүлт кету азайды."
        ],
        [
          "Теперь шесть промахов вместо одного.",
          "There are now six misses instead of one.",
          "Енді бір емес, алты мүлт кету бар."
        ],
        [
          "Ошибки участились.",
          "Misses increased.",
          "Мүлт кету көбейді."
        ]
      ],
      [
        "2",
        [
          "Цель стала шире.",
          "The target widened.",
          "Нысана кеңейді."
        ],
        [
          "Ширина осталась 1 см.",
          "Width remains 1 cm.",
          "Ені 1 см күйінде."
        ],
        [
          "Менялось время, не геометрия.",
          "Time changed, not geometry.",
          "Геометрия емес, уақыт өзгерді."
        ]
      ],
      [
        "3",
        [
          "Одинаковая цель и меньший срок дали больше промахов.",
          "The same target and shorter time gave more misses.",
          "Сол нысанда қысқа уақытта мүлт кету көбейді."
        ],
        [
          "Доля попаданий 70% вместо 95%.",
          "Hit rate is 70% rather than 95%.",
          "Дәл тию 95% емес, 70%."
        ],
        [
          "Один показатель времени не передаёт результат.",
          "The time measure alone misses the effect.",
          "Уақыттың өзі нәтижені толық бермейді."
        ]
      ]
    ]
  },
  {
    "key": "rate",
    "correct": 1,
    "title": [
      "Расстояние относительно ширины",
      "Distance relative to width",
      "Қашықтықтың енге қатынасы"
    ],
    "situation": [
      "Сравните две новые геометрии.",
      "Compare two new geometries.",
      "Екі жаңа геометрияны салыстырыңыз."
    ],
    "newData": [
      "20 см/4 см и 40 см/8 см.",
      "20 cm/4 cm and 40 cm/8 cm.",
      "20 см/4 см және 40 см/8 см."
    ],
    "task": [
      "Какой индекс совпадает?",
      "Which index matches?",
      "Қай индекс бірдей?"
    ],
    "mechanism": [
      "Отношение расстояния к ширине в обеих пробах равно пяти. Оно не гарантирует одинаковых времён за пределами модели.",
      "Distance-to-width ratio equals five in both. It does not guarantee equal timings beyond the model.",
      "Қашықтықтың енге қатынасы екі жағдайда да бес. Бұл модельден тыс уақыт теңдігіне кепіл емес."
    ],
    "options": [
      [
        "1",
        [
          "Только расстояние.",
          "Distance alone.",
          "Тек қашықтық."
        ],
        [
          "Второй путь вдвое длиннее.",
          "The second path is twice as long.",
          "Екінші жол екі есе ұзын."
        ],
        [
          "Абсолютные длины не совпадают.",
          "Absolute distances differ.",
          "Абсолют қашықтықтар әртүрлі."
        ]
      ],
      [
        "2",
        [
          "Отношение расстояния к ширине.",
          "Distance-to-width ratio.",
          "Қашықтықтың енге қатынасы."
        ],
        [
          "20/4 = 40/8 = 5.",
          "20/4 = 40/8 = 5.",
          "20/4 = 40/8 = 5."
        ],
        [
          "Совпадает один параметр сложности.",
          "One difficulty metric matches.",
          "Қиындықтың бір көрсеткіші тең."
        ]
      ],
      [
        "3",
        [
          "Абсолютная ширина.",
          "Absolute width.",
          "Абсолют ені."
        ],
        [
          "Вторая цель шире вдвое.",
          "The second target is twice as wide.",
          "Екінші нысана екі есе кең."
        ],
        [
          "Ширина отличается, даже если отношение одинаково.",
          "Width differs despite the equal ratio.",
          "Қатынас тең болса да, ен өзгеше."
        ]
      ]
    ]
  },
  {
    "key": "limits",
    "correct": 0,
    "title": [
      "Что можно обобщить?",
      "What generalizes?",
      "Нені жалпылауға болады?"
    ],
    "situation": [
      "Сведите три условные серии.",
      "Summarize three simulated blocks.",
      "Үш шартты серияны қорытындылаңыз."
    ],
    "newData": [
      "Мишени, время и попадания вымышлены.",
      "Targets, times and hits are fictional.",
      "Нысана, уақыт және дәл тию ойдан шығарылған."
    ],
    "task": [
      "Как избежать универсальной нормы?",
      "How do you avoid inventing a universal norm?",
      "Әмбебап норма шығарудан қалай сақтанамыз?"
    ],
    "mechanism": [
      "Требование точности может увеличить длительность движения. Конкретные числа зависят от задания и не являются клиническими границами.",
      "An accuracy requirement can lengthen movement. Exact values depend on the task and are not clinical thresholds.",
      "Дәлдік талабы қимыл ұзақтығын арттыра алады. Нақты сандар тапсырмаға тәуелді және клиникалық шек емес."
    ],
    "options": [
      [
        "1",
        [
          "В модели время и точность обмениваются при изменении условий.",
          "In the model, time and accuracy trade off as conditions change.",
          "Модельде жағдай өзгергенде уақыт пен дәлдік айырбасқа түседі."
        ],
        [
          "Отчёт содержит оба результата.",
          "Both outcomes appear in the report.",
          "Есепте екі нәтиже де бар."
        ],
        [
          "Вывод ограничен задачей.",
          "The conclusion stays within the task.",
          "Қорытынды тапсырмамен шектеледі."
        ]
      ],
      [
        "2",
        [
          "480 мс — порог диагноза.",
          "480 ms is diagnostic.",
          "480 мс — диагноз шегі."
        ],
        [
          "Клинической выборки нет.",
          "There is no clinical sample.",
          "Клиникалық іріктеме жоқ."
        ],
        [
          "Учебное число не диагноз.",
          "An illustrative value is not a diagnosis.",
          "Шартты сан диагноз емес."
        ]
      ],
      [
        "3",
        [
          "Учитывать только скорость.",
          "Consider speed alone.",
          "Тек жылдамдықты ескеру."
        ],
        [
          "Лимит меняет долю попаданий.",
          "The time cap changes hit rate.",
          "Уақыт шегі дәл тию үлесін өзгертеді."
        ],
        [
          "Точность нужна для интерпретации.",
          "Accuracy is needed to interpret this.",
          "Түсіндіру үшін дәлдік керек."
        ]
      ]
    ]
  }
] as const;

export function m1R29(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m1R29Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-1-"+m1R29Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
