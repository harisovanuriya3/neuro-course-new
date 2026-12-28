import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m4R29Id = "same-height-different-width";
const meta = {
  "title": [
    "Два прямоугольных сигнала",
    "Two rectangular signals",
    "Екі тікбұрышты сигнал"
  ],
  "opening": [
    "Два условных входа одинаковой высоты показаны рядом. Сопоставьте записи.",
    "Two simulated inputs of the same height are shown. Compare the recordings.",
    "Биіктігі бірдей екі шартты кіріс қатар берілген. Жазбаларды салыстырыңыз."
  ],
  "summary": [
    "Одинаковая амплитуда входа при разной длительности даёт разный заряд мембраны; пассивный расчёт описывает путь к порогу, не форму наступившего импульса.",
    "Matched input amplitude with different duration yields different membrane charging. The passive calculation describes approach to threshold, not the resulting spike waveform.",
    "Кіріс амплитудасы бірдей, ұзақтығы әртүрлі болса, мембрана әртүрлі зарядталады. Пассивті есеп импульс пішінін емес, табалдырыққа жақындауды сипаттайды."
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
  "citation": "Hodgkin & Rushton (1946). The electrical constants of a crustacean nerve fibre",
  "href": "https://pubmed.ncbi.nlm.nih.gov/20281590/"
} as const;
const rows = [
  {
    "key": "input",
    "correct": 1,
    "title": [
      "Сравнимые команды",
      "Matched commands",
      "Салыстырмалы пәрмендер"
    ],
    "situation": [
      "Симулятор показывает ответ мембраны на два входа.",
      "The simulator shows membrane responses to two inputs.",
      "Симулятор екі кіріске мембрана жауаптарын көрсетеді."
    ],
    "newData": [
      "Одинаковая амплитуда тока, длительности 1 и 2 мс.",
      "Equal current amplitude, durations 1 and 2 ms.",
      "Ток амплитудасы бірдей, ұзақтықтары 1 және 2 мс."
    ],
    "task": [
      "Как выделить длительность?",
      "How do you isolate duration?",
      "Ұзақтықты қалай ажыратамыз?"
    ],
    "mechanism": [
      "Начальный потенциал и амплитуду сохраняют. Длительность определяет, сколько времени ток меняет заряд мембраны.",
      "Match starting voltage and current amplitude. Duration controls how long current can change membrane charge.",
      "Бастапқы кернеу мен амплитуда сәйкестенеді. Ұзақтық токтың мембрана зарядын қанша уақыт өзгертетінін анықтайды."
    ],
    "options": [
      [
        "1",
        [
          "Поднять амплитуду только для короткого входа.",
          "Raise the amplitude only for the short input.",
          "Тек қысқа кіріс амплитудасын арттыру."
        ],
        [
          "Теперь различаются две характеристики входа.",
          "Two input features now differ.",
          "Кірістің екі қасиеті енді өзгеше."
        ],
        [
          "Длительность не выделена.",
          "Duration is no longer isolated.",
          "Ұзақтық бөлек анықталмайды."
        ]
      ],
      [
        "2",
        [
          "Сохранить высоту и исходное напряжение.",
          "Match input height and starting voltage.",
          "Кіріс биіктігі мен бастапқы кернеуді сақтау."
        ],
        [
          "Журнал фиксирует разные времена выключения тока.",
          "The log shows different current offset times.",
          "Журнал токтың әртүрлі өшу уақытын көрсетеді."
        ],
        [
          "Меняется длительность одной команды.",
          "Only pulse duration differs.",
          "Тек пәрмен ұзақтығы өзгереді."
        ]
      ],
      [
        "3",
        [
          "Начать короткий вход после другого импульса.",
          "Start the short pulse after another spike.",
          "Қысқа кірісті басқа импульстен кейін бастау."
        ],
        [
          "Исходное состояние уже отличается.",
          "Starting state is no longer matched.",
          "Бастапқы күй енді басқа."
        ],
        [
          "Это добавляет историю возбуждения.",
          "That adds prior excitation history.",
          "Бұл алдыңғы қозу тарихын қосады."
        ]
      ]
    ]
  },
  {
    "key": "capacitance",
    "correct": 2,
    "title": [
      "Не мгновенный ответ",
      "Not an instant response",
      "Лездік емес жауап"
    ],
    "situation": [
      "Тренажёр временно показывает пассивную мембрану без генерации импульса.",
      "The simulator temporarily shows a passive membrane without spikes.",
      "Симулятор уақытша импульс тудырмайтын пассивті мембрананы көрсетеді."
    ],
    "newData": [
      "Оба следа начинают расти одинаково; короткая команда раньше прекращается.",
      "Both traces start rising together; the shorter command ends earlier.",
      "Екі жазба бірдей өсе бастайды; қысқа пәрмен ертерек аяқталады."
    ],
    "task": [
      "Почему одинаковая высота не означает одинаковый пик?",
      "Why does equal input height not imply equal peak response?",
      "Неліктен кіріс биіктігі бірдей болса, шың да бірдей болуға міндетті емес?"
    ],
    "mechanism": [
      "Мембранная ёмкость не меняет напряжение мгновенно при конечном токе. Дольше действующий ток даёт больше времени приблизиться к пассивному пределу.",
      "At finite current membrane capacitance prevents an instantaneous voltage step. Longer current gives more time to approach the passive limit.",
      "Шекті токта мембрана сыйымдылығы кернеудің бірден ауысуына жол бермейді. Ұзақ ток пассивті шекке жақындауға көбірек уақыт береді."
    ],
    "options": [
      [
        "1",
        [
          "Напряжение сразу равно пределу.",
          "Voltage jumps immediately to the limit.",
          "Кернеу бірден шекке жетеді."
        ],
        [
          "На обоих графиках виден плавный рост.",
          "Both traces show a gradual rise.",
          "Екі графикте біртіндеп өсу бар."
        ],
        [
          "У мембраны конечная постоянная времени.",
          "The membrane has a finite time constant.",
          "Мембрананың уақыт тұрақтысы шектеулі."
        ]
      ],
      [
        "2",
        [
          "Длинный стимул всегда имеет большую амплитуду.",
          "A longer stimulus always has higher amplitude.",
          "Ұзағырақ стимул амплитудасы міндетті түрде жоғары."
        ],
        [
          "Высоты входов одинаковы.",
          "Input heights match.",
          "Кіріс биіктіктері бірдей."
        ],
        [
          "Время и амплитуда независимы в этой пробе.",
          "Time and amplitude are independent here.",
          "Бұл сынамада уақыт пен амплитуда тәуелсіз."
        ]
      ],
      [
        "3",
        [
          "Короткий ток прекращается раньше, мембрана заряжается меньше.",
          "Earlier current offset gives less membrane charging.",
          "Қысқа ток ерте тоқтап, мембрана азырақ зарядталады."
        ],
        [
          "Короткая кривая обращается вниз раньше.",
          "The short trace bends downward earlier.",
          "Қысқа қисық ертерек төмен бұрылады."
        ],
        [
          "Так проявляется временное накопление заряда.",
          "This reflects charging over time.",
          "Бұл зарядтың уақытпен жиналуын көрсетеді."
        ]
      ]
    ]
  },
  {
    "key": "calculate",
    "correct": 0,
    "title": [
      "Два пассивных расчёта",
      "Two passive calculations",
      "Екі пассивті есеп"
    ],
    "situation": [
      "В цифровой RC-модели условный предел +20 мВ, τ = 1 мс.",
      "The digital RC model has a +20 mV limit and τ = 1 ms.",
      "Цифрлық RC моделінде шек +20 мВ, τ = 1 мс."
    ],
    "newData": [
      "Пока ток включён, прирост ΔV=20(1−exp(−t/τ)) мВ.",
      "While the input is on, ΔV=20(1−exp(−t/τ)) mV.",
      "Ток қосулы кезде ΔV=20(1−exp(−t/τ)) мВ."
    ],
    "task": [
      "Какие значения ожидаются к концу 1 и 2 мс?",
      "What values are predicted by 1 and 2 ms?",
      "1 және 2 мс соңында қандай мәндер күтіледі?"
    ],
    "mechanism": [
      "За одну постоянную времени получается около 63% предела, за две — около 86%. Это +12,6 и +17,3 мВ до учёта регенеративных токов.",
      "One time constant gives about 63% of the limit, two about 86%: +12.6 and +17.3 mV before regenerative currents are included.",
      "Бір уақыт тұрақтысында шектің шамамен 63%-ы, екеуінде 86%-ы: регенеративті токтарға дейін +12,6 және +17,3 мВ."
    ],
    "options": [
      [
        "1",
        [
          "+12,6 и +17,3 мВ.",
          "+12.6 and +17.3 mV.",
          "+12,6 және +17,3 мВ."
        ],
        [
          "Калькулятор подтверждает оба значения.",
          "The calculator confirms both values.",
          "Калькулятор екі мәнді растайды."
        ],
        [
          "Рост не линеен по времени.",
          "Rise is not linear in time.",
          "Өсу уақыт бойынша сызықтық емес."
        ]
      ],
      [
        "2",
        [
          "+20 и +40 мВ.",
          "+20 and +40 mV.",
          "+20 және +40 мВ."
        ],
        [
          "Длительный предел по условию +20 мВ.",
          "The steady limit is +20 mV by design.",
          "Шарт бойынша ұзақ шек +20 мВ."
        ],
        [
          "Пассивный подъём не удваивается без ограничений.",
          "Passive charging does not grow without limit.",
          "Пассивті зарядталу шексіз өспейді."
        ]
      ],
      [
        "3",
        [
          "По +20 мВ в обоих случаях.",
          "+20 mV in both cases.",
          "Екі жағдайда да +20 мВ."
        ],
        [
          "Предел достигается только асимптотически.",
          "The limit is only approached asymptotically.",
          "Шекке біртіндеп жақындайды."
        ],
        [
          "Конечное время не равно бесконечному.",
          "Finite duration does not reach the steady limit here.",
          "Шектеулі уақытта тұрақты шекке жетпейді."
        ]
      ]
    ]
  },
  {
    "key": "threshold",
    "correct": 2,
    "title": [
      "Пассивная кривая и порог",
      "Passive curve and threshold",
      "Пассивті қисық және табалдырық"
    ],
    "situation": [
      "В цифровой модели добавлено регенеративное событие при +15 мВ относительно исходного уровня.",
      "The digital model adds a regenerative event at +15 mV above baseline.",
      "Цифрлық модель бастапқы деңгейден +15 мВ-та регенеративті оқиға қосады."
    ],
    "newData": [
      "Пассивное предсказание: +12,6 мВ за 1 мс и +17,3 мВ за 2 мс.",
      "Passive prediction: +12.6 mV by 1 ms, +17.3 mV by 2 ms.",
      "Пассивті болжам: 1 мс-та +12,6 мВ, 2 мс-та +17,3 мВ."
    ],
    "task": [
      "Какой вход запустит импульс в заданной модели?",
      "Which input will trigger a spike in this model?",
      "Берілген модельде қай кіріс импульс тудырады?"
    ],
    "mechanism": [
      "Пассивная траектория короткого входа не доходит до +15 мВ, длинная пересекает этот уровень. После пересечения фактическую форму определяют уже активные токи.",
      "The short passive trace stays below +15 mV while the longer trace crosses it. After crossing, active currents determine the actual waveform.",
      "Қысқа пассивті қисық +15 мВ-қа жетпейді, ұзағырағы өтеді. Одан кейін нақты пішінді белсенді токтар анықтайды."
    ],
    "options": [
      [
        "1",
        [
          "Оба входа, поскольку предел +20 мВ.",
          "Both, because the limit is +20 mV.",
          "Екеуі де, себебі шек +20 мВ."
        ],
        [
          "Короткий вход выключается при +12,6 мВ.",
          "The short input ends at +12.6 mV.",
          "Қысқа кіріс +12,6 мВ-та өшеді."
        ],
        [
          "Будущий предел не достигнут до выключения.",
          "The limit is not reached before offset.",
          "Өшуге дейін шекке жетпейді."
        ]
      ],
      [
        "2",
        [
          "Ни один, потому что пассивная мембрана сама не генерирует импульс.",
          "Neither, because a passive membrane cannot spike.",
          "Пассивті мембрана импульс тудырмайтындықтан, ешқайсысы да емес."
        ],
        [
          "В этом режиме добавлено явное пороговое событие.",
          "This mode includes an explicit threshold event.",
          "Бұл режимде табалдырықтық оқиға қосылған."
        ],
        [
          "Пассивный расчёт нужен до запуска события.",
          "The passive calculation applies prior to the event.",
          "Пассивті есеп оқиға басталғанға дейін қолданылады."
        ]
      ],
      [
        "3",
        [
          "Только вход 2 мс пересекает заданный порог.",
          "Only the 2 ms pulse crosses the modeled threshold.",
          "Тек 2 мс кіріс модель табалдырығынан өтеді."
        ],
        [
          "Выход: 1 мс — нет, 2 мс — импульс.",
          "Output: 1 ms no spike, 2 ms spike.",
          "Шығыс: 1 мс — жоқ, 2 мс — импульс."
        ],
        [
          "Форму импульса нельзя читать как +17,3 мВ.",
          "The spike peak is not the passive +17.3 mV prediction.",
          "Импульс шыңы пассивті +17,3 мВ болжамына тең емес."
        ]
      ]
    ]
  },
  {
    "key": "slower",
    "correct": 1,
    "title": [
      "Другая мембрана",
      "Another membrane",
      "Басқа мембрана"
    ],
    "situation": [
      "В отдельной виртуальной проверке τ меняют с 1 на 2 мс, предел сохраняют +20 мВ.",
      "A separate digital control changes τ from 1 to 2 ms and retains the +20 mV limit.",
      "Бөлек цифрлық бақылауда τ 1-ден 2 мс-қа өзгереді, шек +20 мВ сақталады."
    ],
    "newData": [
      "Вход по-прежнему длится 2 мс.",
      "Input still lasts 2 ms.",
      "Кіріс әлі 2 мс созылады."
    ],
    "task": [
      "Как изменится пассивный подъём к этому времени?",
      "How does passive charging by that time change?",
      "Сол уақытта пассивті жоғарылау қалай өзгереді?"
    ],
    "mechanism": [
      "При τ = 2 мс длительность 2 мс равна одной постоянной времени: около +12,6 мВ. Большая постоянная времени замедляет приближение к тому же пределу.",
      "With τ = 2 ms, a 2 ms pulse lasts only one time constant: about +12.6 mV. Larger τ slows approach to the same limit.",
      "τ = 2 мс-та 2 мс ұзақтық бір уақыт тұрақтысына тең: шамамен +12,6 мВ. Үлкен τ сол шекке жақындауды баяулатады."
    ],
    "options": [
      [
        "1",
        [
          "Вырастет, потому что τ больше.",
          "It increases because τ is larger.",
          "τ үлкен болғандықтан артады."
        ],
        [
          "t/τ снижается с 2 до 1.",
          "t/τ falls from 2 to 1.",
          "t/τ 2-ден 1-ге түседі."
        ],
        [
          "Увеличение τ замедляет зарядку.",
          "Larger τ slows charging.",
          "Үлкен τ зарядталуды баяулатады."
        ]
      ],
      [
        "2",
        [
          "Будет около +12,6 мВ, ниже порога.",
          "About +12.6 mV, below threshold.",
          "Шамамен +12,6 мВ, табалдырықтан төмен."
        ],
        [
          "График через 2 мс остаётся ниже +15 мВ.",
          "At 2 ms the trace remains below +15 mV.",
          "2 мс-та жазба +15 мВ-тан төмен."
        ],
        [
          "Та же команда действует на иную динамику.",
          "The same pulse meets different dynamics.",
          "Сол кіріс басқа динамикаға әсер етеді."
        ]
      ],
      [
        "3",
        [
          "Не изменится, потому что предел тот же.",
          "It stays the same because the limit matches.",
          "Шек сол болғандықтан, өзгермейді."
        ],
        [
          "Конечная ёмкостная кривая подходит к пределу медленнее.",
          "The finite-time curve approaches the limit more slowly.",
          "Қисық шекке баяуырақ жақындайды."
        ],
        [
          "Равные пределы не означают равные значения раньше.",
          "Equal limits do not imply equal early values.",
          "Шек тең болса да, ерте мән тең болмауы мүмкін."
        ]
      ]
    ]
  },
  {
    "key": "limits",
    "correct": 0,
    "title": [
      "Вывод о модели",
      "Conclusion about the model",
      "Модельдік қорытынды"
    ],
    "situation": [
      "Подведите итог двум цифровым сравнениям.",
      "Summarize the two digital comparisons.",
      "Екі цифрлық салыстыруды қорытындылаңыз."
    ],
    "newData": [
      "Числа напряжений, времени и порога вымышлены.",
      "Voltages, timings and threshold are fictional.",
      "Кернеу, уақыт және табалдырық сандары шартты."
    ],
    "task": [
      "Что можно перенести как принцип, не как порог для людей?",
      "What transfers as a principle and not a human threshold?",
      "Адам шегі емес, принцип ретінде нені қолдануға болады?"
    ],
    "mechanism": [
      "Ёмкость заставляет длительность входа влиять на достижение порога; реальная возбудимость зависит также от проводимостей и состояния каналов. Пассивная схема не задаёт диагностических чисел.",
      "Capacitance allows duration to influence threshold crossing; real excitability also depends on conductances and channel states. A passive model does not set diagnostic values.",
      "Сыйымдылық кіріс ұзақтығының табалдырықтан өтуіне әсер етеді; шынайы қозғыштық өткізгіштік пен арна күйіне де тәуелді. Пассивті модель диагноз сандарын бермейді."
    ],
    "options": [
      [
        "1",
        [
          "При заданной амплитуде длительность может влиять на запуск.",
          "At fixed amplitude, duration can influence spike initiation.",
          "Берілген амплитудада ұзақтық импульске әсер ете алады."
        ],
        [
          "Итог разделяет пассивный этап и активный импульс.",
          "The note separates passive charging and the active spike.",
          "Есеп пассивті зарядталу мен белсенді импульсті ажыратады."
        ],
        [
          "Принцип не требует универсального порога.",
          "The principle does not require a universal threshold.",
          "Принцип әмбебап табалдырықты қажет етпейді."
        ]
      ],
      [
        "2",
        [
          "Любой человеческий аксон имеет порог +15 мВ.",
          "Every human axon has a +15 mV threshold.",
          "Әр адам аксонының табалдырығы +15 мВ."
        ],
        [
          "+15 мВ принадлежит цифровой модели.",
          "+15 mV belongs to the teaching model.",
          "+15 мВ оқу моделіне тиесілі."
        ],
        [
          "Клинической нормы здесь нет.",
          "There is no clinical norm here.",
          "Мұнда клиникалық норма жоқ."
        ]
      ],
      [
        "3",
        [
          "Силу стимула можно не учитывать.",
          "Stimulus amplitude does not matter.",
          "Стимул амплитудасы маңызды емес."
        ],
        [
          "В этом сравнении амплитуда зафиксирована.",
          "Amplitude was held fixed in this comparison.",
          "Бұл салыстыруда амплитуда тұрақты ұсталған."
        ],
        [
          "Постоянный фактор не является несущественным.",
          "A fixed variable is not necessarily irrelevant.",
          "Тұрақты айнымалы маңызды емес деген сөз емес."
        ]
      ]
    ]
  }
] as const;

export function m4R29(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m4R29Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-4-"+m4R29Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
