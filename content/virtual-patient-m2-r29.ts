import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m2R29Id = "two-channels-shared-source";
const meta = {
  "title": [
    "Две дорожки",
    "Two channels",
    "Екі арна"
  ],
  "opening": [
    "На панели две условные записи. Сравните, что можно узнать из их совпадения.",
    "Compare what the resemblance of two simulated traces tells you.",
    "Екі шартты жазбаның ұқсастығы нені білдіретінін салыстырыңыз."
  ],
  "summary": [
    "Высокая когерентность может возникнуть из-за общей мгновенной примеси. Ненулевая мнимая часть отличает модельный фазовый сдвиг, но не доказывает направленную связь.",
    "High coherence can come from instantaneous mixing. A nonzero imaginary component distinguishes the modeled phase lag, not directed connection.",
    "Жоғары когеренттілік лездік араласудан тууы мүмкін. Нөлден өзгеше жорамал бөлік модельдік фазалық ығысуды білдіреді, бірақ бағытталған байланысты дәлелдемейді."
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
  "citation": "Nolte et al. (2004). Identifying true brain interaction from EEG data using the imaginary part of coherency",
  "href": "https://pubmed.ncbi.nlm.nih.gov/15351371/"
} as const;
const rows = [
  {
    "key": "source",
    "correct": 1,
    "title": [
      "Одна частота, два канала",
      "One frequency, two channels",
      "Бір жиілік, екі арна"
    ],
    "situation": [
      "Две виртуальные дорожки показаны рядом.",
      "Two simulated traces appear together.",
      "Екі модельдік жазба қатар көрсетілген."
    ],
    "newData": [
      "Обе содержат ритм 10 Гц, но источники ещё не раскрыты.",
      "Both contain 10 Hz but source labels are hidden.",
      "Екеуінде 10 Гц бар, бірақ көздері көрсетілмеген."
    ],
    "task": [
      "Что можно утверждать пока?",
      "What is known so far?",
      "Әзірге не белгілі?"
    ],
    "mechanism": [
      "Ритм на двух электродах может быть отражением общего источника; частота не определяет число генераторов.",
      "A rhythm on two channels can reflect a shared source; frequency does not identify the number of generators.",
      "Екі арнадағы ырғақ ортақ көзден болуы мүмкін; жиілік көз санын анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Здесь доказано два независимых генератора.",
          "Two independent generators are proven.",
          "Екі тәуелсіз көз дәлелденді."
        ],
        [
          "Метки генераторов скрыты.",
          "Source labels remain hidden.",
          "Көз белгілері жасырылған."
        ],
        [
          "Две записи не равны двум источникам.",
          "Two channels need not mean two sources.",
          "Екі арна екі көз деген емес."
        ]
      ],
      [
        "2",
        [
          "В обоих каналах есть компонент 10 Гц.",
          "Both channels contain 10 Hz.",
          "Екі арнада да 10 Гц бар."
        ],
        [
          "Спектры совпадают по частоте.",
          "Spectra match in frequency.",
          "Спектр жиіліктері сәйкес."
        ],
        [
          "Это наблюдение, не локализация.",
          "This is observation, not localization.",
          "Бұл бақылау, орналасуды анықтау емес."
        ]
      ],
      [
        "3",
        [
          "Один канал обязательно передаёт сигнал второму.",
          "One channel must drive the other.",
          "Бір арна екіншісін міндетті түрде қоздырады."
        ],
        [
          "Направление не измерялось.",
          "Direction was not measured.",
          "Бағыт өлшенбеген."
        ],
        [
          "Совпадение не показывает направление.",
          "Resemblance does not show direction.",
          "Ұқсастық бағытты көрсетпейді."
        ]
      ]
    ]
  },
  {
    "key": "common",
    "correct": 2,
    "title": [
      "Общий виртуальный вход",
      "A shared virtual input",
      "Ортақ виртуалды кіріс"
    ],
    "situation": [
      "Открыта настройка источника.",
      "The source setting is revealed.",
      "Сигнал көзі баптауы ашылды."
    ],
    "newData": [
      "В обе дорожки мгновенно примешан один и тот же 10 Гц сигнал.",
      "One 10 Hz source mixes instantaneously into both channels.",
      "Бір 10 Гц сигнал екі арнаға да бір мезетте араласқан."
    ],
    "task": [
      "Зачем этот контроль?",
      "Why is this a control?",
      "Бұл бақылау не үшін қажет?"
    ],
    "mechanism": [
      "Общая мгновенная примесь создаёт синхронность записей без взаимодействия двух генераторов. Так проверяется потенциальная ложная интерпретация когерентности.",
      "Instantaneous shared mixing creates synchronized channels without two interacting generators. This is a control against overinterpreting coherence.",
      "Лездік ортақ араласу екі көздің өзара әсерінсіз арналарды синхрондайды. Бұл когеренттілікті асыра түсіндіруге қарсы бақылау."
    ],
    "options": [
      [
        "1",
        [
          "Чтобы доказать направленность.",
          "To prove direction.",
          "Бағытты дәлелдеу үшін."
        ],
        [
          "Источник один, направления между каналами нет.",
          "There is one source and no channel-to-channel influence.",
          "Бір көз бар, арналар арасында әсер жоқ."
        ],
        [
          "Это не проверка направленного взаимодействия.",
          "This does not test directed interaction.",
          "Бұл бағытталған байланысты тексермейді."
        ]
      ],
      [
        "2",
        [
          "Чтобы измерить передачу импульса между электродами.",
          "To measure spike transfer between electrodes.",
          "Электродтар арасындағы импульсті өлшеу үшін."
        ],
        [
          "Смесь мгновенная; отдельных импульсов нет.",
          "Mixing is instantaneous; there are no individual spikes.",
          "Араласу лездік, жеке импульс жоқ."
        ],
        [
          "Смешение не является проведением импульса.",
          "Mixing is not spike propagation.",
          "Араласу импульстің таралуы емес."
        ]
      ],
      [
        "3",
        [
          "Чтобы показать совпадение без взаимодействия.",
          "To demonstrate matching without interaction.",
          "Өзара әрекетсіз сәйкестікті көрсету үшін."
        ],
        [
          "В обеих дорожках видна одна и та же волна.",
          "Both channels display the same waveform.",
          "Екі арна да бір толқынды көрсетеді."
        ],
        [
          "Общий вход может создавать ложное впечатление связи.",
          "Shared input can mimic coupling.",
          "Ортақ кіріс байланыс сияқты көрінуі мүмкін."
        ]
      ]
    ]
  },
  {
    "key": "phase",
    "correct": 0,
    "title": [
      "Амплитуда и фаза",
      "Magnitude and phase",
      "Шама және фаза"
    ],
    "situation": [
      "Рассмотрите идеальную пару одинаковых синусоид без шума.",
      "Consider identical noise-free sinusoids.",
      "Шусыз, бірдей синусоидтарды қарастырыңыз."
    ],
    "newData": [
      "Для общего входа фазовый сдвиг 0°, модуль когерентности 1.",
      "The shared source has phase lag 0° and coherency magnitude 1.",
      "Ортақ көздің фазалық ығысуы 0°, когеренттілік модулі 1."
    ],
    "task": [
      "Чему равна мнимая часть когерентности?",
      "What is the imaginary part of coherency?",
      "Когеренттіліктің жорамал бөлігі қанша?"
    ],
    "mechanism": [
      "При нулевой фазе нормированная комплексная величина целиком действительна. Поэтому её мнимая часть равна нулю, хотя модуль максимален.",
      "At zero phase the normalized complex value is real. Its imaginary part is zero even at full magnitude.",
      "Фаза нөлде нормаланған кешенді шама нақты болады. Модулі ең үлкен болса да, жорамал бөлігі нөл."
    ],
    "options": [
      [
        "1",
        [
          "Нулю при совпадающей фазе.",
          "Zero at matched phase.",
          "Фаза бірдейде нөл."
        ],
        [
          "Модель показывает действительную единицу.",
          "The model shows a real-valued one.",
          "Модель нақты бірді көрсетеді."
        ],
        [
          "Модуль и мнимая часть различны.",
          "Magnitude and imaginary part differ.",
          "Модуль мен жорамал бөлік әртүрлі."
        ]
      ],
      [
        "2",
        [
          "Единице, как и модуль.",
          "One, like the magnitude.",
          "Модуль сияқты бірге тең."
        ],
        [
          "Фаза остаётся нулевой.",
          "Phase remains zero.",
          "Фаза нөл күйінде."
        ],
        [
          "При нуле синус равен нулю.",
          "The sine of zero is zero.",
          "Нөлдің синусы нөл."
        ]
      ],
      [
        "3",
        [
          "Не определена из-за совпадения.",
          "Undefined because the traces match.",
          "Жазбалар сәйкескендіктен анықталмаған."
        ],
        [
          "Обе дорожки имеют ненулевую амплитуду.",
          "Both traces have nonzero amplitude.",
          "Екі арнаның амплитудасы нөл емес."
        ],
        [
          "Нормировка допустима в этой модели.",
          "Normalization is defined in this model.",
          "Бұл модельде нормалауға болады."
        ]
      ]
    ]
  },
  {
    "key": "contrast",
    "correct": 2,
    "title": [
      "Сдвиг и сравнение",
      "A shift for comparison",
      "Ығысуды салыстыру"
    ],
    "situation": [
      "В другой виртуальной паре одну копию сдвигают на 25 мс.",
      "In a second digital pair one copy is delayed by 25 ms.",
      "Екінші цифрлық жұпта бір көшірме 25 мс-қа кешіктірілген."
    ],
    "newData": [
      "Период 10 Гц равен 100 мс. Обе модельные пары имеют модуль 1.",
      "At 10 Hz the period is 100 ms. Both modeled pairs have magnitude 1.",
      "10 Гц периоды 100 мс. Екі модельдік жұптың модулі 1."
    ],
    "task": [
      "Что отличит вторую пару от мгновенной смеси?",
      "What separates this pair from instantaneous mixing?",
      "Бұл жұп лездік араласудан несімен өзгеше?"
    ],
    "mechanism": [
      "25 мс составляют четверть периода, или 90°. Мнимая часть становится ненулевой даже при том же модуле; знак зависит от порядка каналов.",
      "25 ms is one-quarter cycle, or 90°. Imaginary coherency becomes nonzero despite matched magnitude; sign depends on channel order.",
      "25 мс периодтың ширегі немесе 90°. Модуль бірдей болса да, жорамал бөлік нөл емес; таңба арна ретіне тәуелді."
    ],
    "options": [
      [
        "1",
        [
          "Модуль непременно обнулится.",
          "Magnitude must become zero.",
          "Модуль міндетті түрде нөл болады."
        ],
        [
          "Модель сохраняет модуль 1.",
          "The modeled magnitude stays 1.",
          "Модельдік модуль 1 күйінде."
        ],
        [
          "Постоянный сдвиг не разрушает идеальную согласованность.",
          "A fixed lag does not destroy ideal consistency.",
          "Тұрақты ығысу мінсіз сәйкестікті жоймайды."
        ]
      ],
      [
        "2",
        [
          "Фаза останется 0°.",
          "Phase remains 0°.",
          "Фаза 0° болып қалады."
        ],
        [
          "На графике отмечена четверть периода.",
          "The graph marks one-quarter cycle.",
          "Графикте период ширегі белгіленген."
        ],
        [
          "Четверть периода не равна нулю.",
          "A quarter-cycle is not zero.",
          "Период ширегі нөлге тең емес."
        ]
      ],
      [
        "3",
        [
          "Сдвиг 90°, мнимая часть ненулевая.",
          "A 90° lag yields nonzero imaginary coherency.",
          "90° ығысу жорамал бөлікті нөлден өзгеше етеді."
        ],
        [
          "Вторая пара отличается фазой при том же модуле.",
          "The second pair differs in phase at the same magnitude.",
          "Екінші жұп сол модульде фазасымен ерекшеленеді."
        ],
        [
          "Это различие видно в комплексном представлении.",
          "The complex representation captures that difference.",
          "Бұл айырма кешенді көріністе байқалады."
        ]
      ]
    ]
  },
  {
    "key": "order",
    "correct": 1,
    "title": [
      "Порядок каналов",
      "Channel order",
      "Арна реті"
    ],
    "situation": [
      "Один и тот же расчёт повторяют с переставленными каналами.",
      "The same calculation is repeated with channels swapped.",
      "Сол есеп арналар ауыстырылып қайталанады."
    ],
    "newData": [
      "Две дорожки физически не менялись.",
      "Neither trace physically changes.",
      "Екі жазба өзгермеген."
    ],
    "task": [
      "Что происходит с фазой и модулем?",
      "What happens to phase and magnitude?",
      "Фаза мен модуль не болады?"
    ],
    "mechanism": [
      "Перестановка каналов даёт комплексное сопряжение. Фаза и мнимая часть меняют знак, модуль сохраняется; это не меняет физический источник.",
      "Swapping channels gives complex conjugation. Phase and imaginary component change sign while magnitude stays the same; physical sources do not change.",
      "Арналарды ауыстыру кешенді түйіндес береді. Фаза мен жорамал бөлік таңбасын өзгертеді, модуль сақталады; физикалық көздер өзгермейді."
    ],
    "options": [
      [
        "1",
        [
          "Обе фазы теперь исчезают.",
          "Phase vanishes.",
          "Фаза жоғалады."
        ],
        [
          "Панель показывает отрицательное значение вместо положительного.",
          "A negative value replaces a positive one.",
          "Оң мәннің орнына теріс мән көрінеді."
        ],
        [
          "Смена знака не зануление.",
          "A sign flip is not zeroing.",
          "Таңба ауысуы нөлге айналу емес."
        ]
      ],
      [
        "2",
        [
          "Знак меняется, модуль тот же.",
          "Sign flips; magnitude stays.",
          "Таңба ауысады, модуль сақталады."
        ],
        [
          "Обе версии имеют одинаковый абсолютный размер.",
          "Both versions have equal absolute magnitude.",
          "Екі нұсқаның абсолют шамасы бірдей."
        ],
        [
          "Знак зависит от порядка представления.",
          "Sign depends on representation order.",
          "Таңба көрсету ретіне тәуелді."
        ]
      ],
      [
        "3",
        [
          "Частота удваивается.",
          "Frequency doubles.",
          "Жиілік екі есе артады."
        ],
        [
          "Спектральный компонент остаётся 10 Гц.",
          "The component remains at 10 Hz.",
          "Құрамдас 10 Гц күйінде."
        ],
        [
          "Перестановка не меняет временной масштаб.",
          "Swapping does not change the time scale.",
          "Ауыстыру уақыт масштабын өзгертпейді."
        ]
      ]
    ]
  },
  {
    "key": "limits",
    "correct": 0,
    "title": [
      "Как не переоценить связь?",
      "How not to overstate connectivity?",
      "Байланысты асыра бағаламау"
    ],
    "situation": [
      "Используйте два виртуальных примера, не клиническую запись.",
      "Use two synthetic examples, not a clinical record.",
      "Клиникалық жазбаны емес, екі шартты мысалды қолданыңыз."
    ],
    "newData": [
      "Общий источник и задержанная копия заданы программно.",
      "Shared source and delayed copy are programmed.",
      "Ортақ көз бен кешіккен көшірме бағдарламада берілген."
    ],
    "task": [
      "Какой вывод ограничен данными?",
      "Which conclusion stays within the evidence?",
      "Қай қорытынды дерекпен шектеледі?"
    ],
    "mechanism": [
      "Ненулевая мнимая часть не доказывает прямую анатомическую связь: возможен общий источник с задержкой. Ноль также не исключает реально синхронного взаимодействия.",
      "Nonzero imaginary coherency cannot prove direct anatomical coupling: delayed common input can explain it. A zero value likewise does not rule out genuine zero-lag interaction.",
      "Жорамал бөліктің нөл емес болуы тікелей байланыс дәлелі емес: кешіккен ортақ кіріс болуы мүмкін. Нөл де шынайы бірфазалы байланысты жоққа шығармайды."
    ],
    "options": [
      [
        "1",
        [
          "Показатель различает эти модели, но не устанавливает прямую связь.",
          "The measure distinguishes these models without proving a direct connection.",
          "Көрсеткіш бұл модельдерді ажыратады, бірақ тікелей байланыс белгілемейді."
        ],
        [
          "Вывод отделяет фазу от причинности.",
          "The conclusion separates phase from causation.",
          "Қорытынды фаза мен себепті ажыратады."
        ],
        [
          "Это предел метода в этой задаче.",
          "That is the method’s limit here.",
          "Бұл осы тапсырмадағы әдіс шегі."
        ]
      ],
      [
        "2",
        [
          "Ноль доказывает отсутствие любой связи.",
          "Zero proves all interaction is absent.",
          "Нөл кез келген байланыс жоқ екенін дәлелдейді."
        ],
        [
          "Одинаковая фаза тоже даёт ноль.",
          "Matching phase also gives zero.",
          "Фаза сәйкессе де нөл шығады."
        ],
        [
          "Мера слепа к нулевому сдвигу.",
          "The measure does not capture zero-lag effects.",
          "Өлшем нөлдік ығысуды ұстамайды."
        ]
      ],
      [
        "3",
        [
          "Знак указывает, какой участок вызывает другой.",
          "Sign proves which area drives the other.",
          "Таңба қай аймақтың екіншісіне әсерін дәлелдейді."
        ],
        [
          "Тот же сигнал меняет знак при перестановке.",
          "The same signal flips sign on swapping channels.",
          "Сол сигналда арналар ауысса, таңба өзгереді."
        ],
        [
          "Порядок каналов сам по себе не механизм причинности.",
          "Channel order is not a causal mechanism.",
          "Арна реті себептік механизм емес."
        ]
      ]
    ]
  }
] as const;

export function m2R29(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m2R29Id,moduleId:2,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-2-"+m2R29Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
