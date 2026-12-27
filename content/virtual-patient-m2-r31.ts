import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m2R31Id = "same-wave-different-background";
const meta = {
  "title": [
    "Две версии одной записи",
    "Two versions of one recording",
    "Бір жазбаның екі нұсқасы"
  ],
  "opening": [
    "Сравните две условные записи одного сигнала и их контрольные интервалы.",
    "Compare two simulated records of the same signal and their control intervals.",
    "Бір сигналдың екі шартты жазбасын және бақылау аралықтарын салыстырыңыз."
  ],
  "summary": [
    "Повышенный шум при изменённом контакте может ухудшить различимость ответа без изменения его запрограммированной амплитуды.",
    "Higher noise under one contact setting can obscure the response without changing its programmed amplitude.",
    "Жанасу күйінде шу артса, бағдарламаланған жауап амплитудасы өзгермей-ақ оны ажырату қиындауы мүмкін."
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
  "citation": "Kappenman & Luck (2010). The effects of electrode impedance on data quality and statistical significance in ERP recordings",
  "href": "https://pubmed.ncbi.nlm.nih.gov/20374541/"
} as const;
const rows = [
  {
    "key": "source",
    "correct": 1,
    "title": [
      "Один цифровой источник",
      "One digital source",
      "Бір цифрлық көз"
    ],
    "situation": [
      "Два канала получают одну условную форму ответа.",
      "Two channels receive the same synthetic response waveform.",
      "Екі арна бір шартты жауап толқынын алады."
    ],
    "newData": [
      "Симулятор задаёт B более высокий контактный импеданс. Усилитель имеет высокое входное сопротивление.",
      "The simulator assigns higher contact impedance to B. The amplifier has high input impedance.",
      "Симулятор B-ге жоғары жанасу импедансын береді. Күшейткіштің кіріс импедансы жоғары."
    ],
    "task": [
      "Что оставить одинаковым для проверки контакта?",
      "What stays matched to test contact?",
      "Жанасуды тексеру үшін не бірдей қалуы керек?"
    ],
    "mechanism": [
      "Форма генератора, усилитель и время сравнения фиксируют. Высокий входной импеданс не позволяет заключить о простом пропорциональном падении источника от одного числа контакта.",
      "Hold source waveform, amplifier and time window fixed. With a high-input-impedance amplifier, a contact number alone does not imply proportional source attenuation.",
      "Көз пішіні, күшейткіш және уақыт терезесі тұрақты. Кіріс импедансы жоғары болғанда жанасу мәнінің өзі сигналдың пропорционалды әлсіреуін білдірмейді."
    ],
    "options": [
      [
        "1",
        [
          "Сменить сам исходный сигнал в B.",
          "Change the input waveform in B.",
          "B-де бастапқы сигналды өзгерту."
        ],
        [
          "Теперь меняются контакт и источник.",
          "Contact and source now both change.",
          "Жанасу мен сигнал көзі екеуі өзгереді."
        ],
        [
          "Нельзя выделить источник различия.",
          "The cause cannot be isolated.",
          "Айырманың себебі ажыратылмайды."
        ]
      ],
      [
        "2",
        [
          "Сохранить генератор и усилитель.",
          "Keep source and amplifier matched.",
          "Көз бен күшейткішті бірдей сақтау."
        ],
        [
          "В журнале различается только настройка контакта.",
          "Only the contact setting differs in the log.",
          "Журналда тек жанасу баптауы өзгеше."
        ],
        [
          "Это сравнимый цифровой контроль.",
          "This provides a matched digital control.",
          "Бұл салыстырмалы цифрлық бақылау."
        ]
      ],
      [
        "3",
        [
          "Сдвинуть время ответа в одном канале.",
          "Shift response time in one channel.",
          "Бір арнадағы жауап уақытын жылжыту."
        ],
        [
          "Пики теперь происходят в разные моменты.",
          "Peaks now occur at different times.",
          "Шыңдар әр мезетке түсті."
        ],
        [
          "Добавилось отличие во времени.",
          "Timing is now another variable.",
          "Уақыт та жаңа айнымалы болды."
        ]
      ]
    ]
  },
  {
    "key": "metric",
    "correct": 2,
    "title": [
      "Фон до события",
      "Background before the event",
      "Оқиға алдындағы фон"
    ],
    "situation": [
      "Сравните одинаковые участки до условного события.",
      "Compare matched pre-event windows.",
      "Шартты оқиға алдындағы бірдей терезелерді салыстырыңыз."
    ],
    "newData": [
      "Здесь нет заданного вызванного ответа.",
      "No evoked response is programmed in these intervals.",
      "Бұл аралықтарда шақырылған жауап берілмеген."
    ],
    "task": [
      "Как оценить фон, не смешивая его с пиком?",
      "How do you quantify background separately from the peak?",
      "Фонды шыңмен араластырмай қалай өлшейміз?"
    ],
    "mechanism": [
      "Среднеквадратичная амплитуда в одинаковом предсобытийном окне характеризует типичный масштаб колебаний, независимо от знака отсчёта.",
      "RMS amplitude over matched pre-event windows describes fluctuation size regardless of sample sign.",
      "Бірдей оқиға алдындағы терезеде орташа квадраттық амплитуда белгі таңбасына қарамастан ауытқу шамасын сипаттайды."
    ],
    "options": [
      [
        "1",
        [
          "Использовать максимум после события.",
          "Use the largest post-event value.",
          "Оқиғадан кейінгі максимумды пайдалану."
        ],
        [
          "Туда входит и условный вызванный ответ.",
          "That value includes the simulated response.",
          "Оған шартты шақырылған жауап кіреді."
        ],
        [
          "Шум и ответ смешаны.",
          "Noise and response are combined.",
          "Шу мен жауап араласқан."
        ]
      ],
      [
        "2",
        [
          "Сравнить просто средние знаковые значения.",
          "Compare simple signed means.",
          "Орташа таңбалы мәндерді салыстыру."
        ],
        [
          "Положительные и отрицательные отклонения компенсируются.",
          "Positive and negative deviations cancel.",
          "Оң және теріс ауытқулар жойылады."
        ],
        [
          "Нулевая средняя не означает тихий фон.",
          "Zero mean need not mean low noise.",
          "Нөлдік орташа фонның тыныштығын білдірмейді."
        ]
      ],
      [
        "3",
        [
          "Сравнить RMS до события.",
          "Compare pre-event RMS.",
          "Оқиға алдындағы RMS-ті салыстыру."
        ],
        [
          "В A 2 мкВ, в B 5 мкВ.",
          "A gives 2 µV and B 5 µV.",
          "A-да 2 мкВ, B-де 5 мкВ."
        ],
        [
          "Выделен масштаб фоновых колебаний.",
          "This separates background fluctuation size.",
          "Фонның ауытқу шамасы бөлінді."
        ]
      ]
    ]
  },
  {
    "key": "peak",
    "correct": 0,
    "title": [
      "Что осталось неизменным?",
      "What stays unchanged?",
      "Не өзгеріссіз қалды?"
    ],
    "situation": [
      "Доступна отдельная дорожка генератора, не смесь с фоном.",
      "A separate generator trace is available without background mixing.",
      "Фонмен араласпаған генератордың бөлек жазбасы бар."
    ],
    "newData": [
      "В обеих настройках её пик +4 мкВ.",
      "Its peak is +4 µV in both settings.",
      "Екі баптауда да шың +4 мкВ."
    ],
    "task": [
      "Можно ли назвать скрытый источник слабее в B?",
      "Can you call the hidden source weaker in B?",
      "B-де жасырын көз әлсіздеу деуге бола ма?"
    ],
    "mechanism": [
      "В известной цифровой модели при одинаковом источнике больший шум уменьшает различимость, не уменьшая сам заданный ответ.",
      "In the known digital model noisier background makes an unchanged response harder to distinguish.",
      "Белгілі цифрлық модельде шу артқанда өзгермеген жауапты ажырату қиындайды."
    ],
    "options": [
      [
        "1",
        [
          "Нет: заданный ответ тот же, фон отличается.",
          "No: the input response matches; background differs.",
          "Жоқ: берілген жауап бірдей, фон әртүрлі."
        ],
        [
          "Генератор показывает +4 мкВ в обоих каналах.",
          "The generator gives +4 µV for each channel.",
          "Генератор екі арнаға да +4 мкВ береді."
        ],
        [
          "Различайте сигнал и условия записи.",
          "Separate the signal from recording conditions.",
          "Сигналды тіркеу жағдайынан ажыратыңыз."
        ]
      ],
      [
        "2",
        [
          "Да, потому что фон выше.",
          "Yes, because noise is higher.",
          "Иә, фон жоғары болғандықтан."
        ],
        [
          "Источник в журнале не ослаблен.",
          "The logged source is not attenuated.",
          "Журналдағы көз әлсіремеген."
        ],
        [
          "Шум не доказывает падения амплитуды источника.",
          "Noise does not prove a weaker source.",
          "Шу сигнал көзі әлсіреді дегенді дәлелдемейді."
        ]
      ],
      [
        "3",
        [
          "Источник увеличился до +5 мкВ.",
          "The source increased to +5 µV.",
          "Көз +5 мкВ-қа артты."
        ],
        [
          "5 мкВ относятся к фону B.",
          "The 5 µV belongs to B’s background.",
          "5 мкВ B фонына тиесілі."
        ],
        [
          "Не смешивайте показатели.",
          "Do not conflate the metrics.",
          "Көрсеткіштерді шатастырмаңыз."
        ]
      ]
    ]
  },
  {
    "key": "ratio",
    "correct": 2,
    "title": [
      "Сигнал относительно фона",
      "Signal relative to background",
      "Сигналдың фонға қатынасы"
    ],
    "situation": [
      "Введён условный индекс: пиковый ответ / RMS фона.",
      "The exercise defines peak response / background RMS.",
      "Тапсырмада шыңдық жауап / фон RMS индексі берілген."
    ],
    "newData": [
      "Пик +4 мкВ; фон A = 2 мкВ, B = 5 мкВ.",
      "Peak +4 µV; background A = 2 µV and B = 5 µV.",
      "Шың +4 мкВ; A фоны 2 мкВ, B фоны 5 мкВ."
    ],
    "task": [
      "Какие индексы получатся?",
      "What indices result?",
      "Қандай индекстер шығады?"
    ],
    "mechanism": [
      "Отношения 4/2 = 2,0 и 4/5 = 0,8 без единиц. Это выбранный учебный показатель различимости, не универсальная характеристика записи.",
      "Ratios are 4/2 = 2.0 and 4/5 = 0.8, both unitless. This is the chosen visibility index, not a universal recording measure.",
      "Қатынастар 4/2 = 2,0 және 4/5 = 0,8, бірліксіз. Бұл таңдалған оқу көрсеткіші, жазбаның әмбебап өлшемі емес."
    ],
    "options": [
      [
        "1",
        [
          "2 и −1 мкВ.",
          "2 and −1 µV.",
          "2 және −1 мкВ."
        ],
        [
          "Таковы разности 4−2 и 4−5.",
          "Those are the differences 4−2 and 4−5.",
          "Бұл 4−2 және 4−5 айырмалары."
        ],
        [
          "Метрика требует деления.",
          "The metric requires division.",
          "Көрсеткіш бөлуге негізделеді."
        ]
      ],
      [
        "2",
        [
          "0,5 и 1,25.",
          "0.5 and 1.25.",
          "0,5 және 1,25."
        ],
        [
          "Это фон, делённый на пик.",
          "Those divide background by peak.",
          "Бұлар фонды шыңға бөледі."
        ],
        [
          "Условие задаёт обратный порядок.",
          "The requested ratio is the inverse.",
          "Шарт кері ретті береді."
        ]
      ],
      [
        "3",
        [
          "2,0 и 0,8.",
          "2.0 and 0.8.",
          "2,0 және 0,8."
        ],
        [
          "В B индекс ниже при том же пике.",
          "B’s index is lower with the same peak.",
          "Сол шыңда B индексі төмен."
        ],
        [
          "Контроль разделяет величину ответа и фон.",
          "The test separates amplitude and background.",
          "Бақылау жауап шамасы мен фонды ажыратады."
        ]
      ]
    ]
  },
  {
    "key": "repeat",
    "correct": 1,
    "title": [
      "Поможет ли повторение?",
      "Does repetition help?",
      "Қайталау көмектесе ме?"
    ],
    "situation": [
      "Условный ответ в каждом повторе привязан к событию.",
      "The modeled response is event locked across trials.",
      "Модельдік жауап әр сынамада оқиғаға байланысқан."
    ],
    "newData": [
      "Часть фона независима; небольшая примесь совпадает с меткой события.",
      "Some noise is independent; a smaller artifact is event locked.",
      "Шудың бір бөлігі тәуелсіз, шағын артефакт оқиғамен байланысқан."
    ],
    "task": [
      "Что может сохраниться после усреднения?",
      "What can remain after averaging?",
      "Орташа алғанда не сақталуы мүмкін?"
    ],
    "mechanism": [
      "Независимый фон часто ослабевает при среднем, но синхронная со стимулом помеха способна сохраниться вместе с ответом.",
      "Independent noise often diminishes with averaging, but an event-locked artifact can survive alongside the response.",
      "Тәуелсіз шу орташалағанда жиі азаяды, бірақ оқиғаға байланған артефакт жауаппен бірге сақталуы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Любая помеха исчезает.",
          "Every artifact disappears.",
          "Барлық артефакт жоғалады."
        ],
        [
          "Синхронная примесь видна и после среднего.",
          "Event-locked contamination remains visible.",
          "Оқиғаға байланған қоспа орташада көрінеді."
        ],
        [
          "Одинаковое время мешает взаимной компенсации.",
          "Shared timing prevents cancellation.",
          "Уақыттың сәйкестігі өзара жойылуға кедергі."
        ]
      ],
      [
        "2",
        [
          "Синхронная примесь может сохраниться.",
          "Event-locked contamination can persist.",
          "Оқиғаға байланған қоспа сақталуы мүмкін."
        ],
        [
          "Независимый шум снижается сильнее, чем синхронный.",
          "Independent noise declines more than the locked component.",
          "Тәуелсіз шу байланған құрамдастан көбірек азаяды."
        ],
        [
          "Усреднение не заменяет контроль происхождения.",
          "Averaging does not replace a source control.",
          "Орташалау көзді тексеруді алмастырмайды."
        ]
      ],
      [
        "3",
        [
          "Усреднение уменьшает каждый одиночный ответ.",
          "Averaging makes every single response smaller.",
          "Орташалау әр жеке жауапты кішірейтеді."
        ],
        [
          "Сохранённые одиночные записи не меняются.",
          "Saved single trials are unchanged.",
          "Сақталған жеке жазбалар өзгермейді."
        ],
        [
          "Меняется оценка, не исходные данные.",
          "The estimate changes, not original data.",
          "Бастапқы дерек емес, бағалау өзгереді."
        ]
      ]
    ]
  },
  {
    "key": "limits",
    "correct": 0,
    "title": [
      "Что следует для качества?",
      "What follows about data quality?",
      "Жазба сапасы туралы қорытынды"
    ],
    "situation": [
      "Сопоставьте фон и известный модельный пик.",
      "Compare background with the known model peak.",
      "Фонды белгілі модельдік шыңмен салыстырыңыз."
    ],
    "newData": [
      "Параметры контакта и шум в этой симуляции условны.",
      "Contact and noise settings are illustrative.",
      "Жанасу мен шу баптаулары шартты."
    ],
    "task": [
      "Какой вывод не задаёт универсальный предел импеданса?",
      "What avoids claiming a universal impedance limit?",
      "Қай қорытынды әмбебап импеданс шегін белгілемейді?"
    ],
    "mechanism": [
      "В этой записи больший фон ухудшает различимость. Реальный эффект импеданса зависит от усилителя, контакта и среды; одного числа недостаточно.",
      "Higher background worsens visibility here. Actual impedance effects depend on amplifier, contact and environment; one number is insufficient.",
      "Мұнда жоғары фон сигналды ажыратуды қиындатады. Нақты импеданс әсері күшейткішке, жанасуға және ортаға тәуелді; бір сан жеткіліксіз."
    ],
    "options": [
      [
        "1",
        [
          "Качество оценивают по записи и контролям, не по одному параметру.",
          "Assess quality using the recording and controls, not one parameter.",
          "Сапаны бір параметрмен емес, жазба мен бақылаумен бағалайды."
        ],
        [
          "В отчёте отделены источник, фон и индекс.",
          "The report separates source, noise and index.",
          "Есепте көз, фон және индекс бөлек."
        ],
        [
          "Вывод не превращается в правило для всех усилителей.",
          "The conclusion is not a universal amplifier rule.",
          "Қорытынды барлық күшейткішке ортақ ереже емес."
        ]
      ],
      [
        "2",
        [
          "Индекс 0,8 является диагнозом.",
          "An index of 0.8 is diagnostic.",
          "0,8 индексі — диагноз."
        ],
        [
          "Нет клинических измерений.",
          "There are no clinical measurements.",
          "Клиникалық өлшем жоқ."
        ],
        [
          "Условный индекс не клинический порог.",
          "The illustrative index is not a clinical cutoff.",
          "Шартты индекс клиникалық шек емес."
        ]
      ],
      [
        "3",
        [
          "Импеданс всегда уменьшает источник одинаково.",
          "Impedance always attenuates the source equally.",
          "Импеданс әрдайым сигнал көзін бірдей әлсіретеді."
        ],
        [
          "В модели пик одинаков.",
          "The modeled source remains matched.",
          "Модельдік шың бірдей."
        ],
        [
          "Шум и ослабление источника различны.",
          "Noise and source attenuation differ.",
          "Шу мен сигналдың әлсіреуі бөлек."
        ]
      ]
    ]
  }
] as const;

export function m2R31(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m2R31Id,moduleId:2,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-2-"+m2R31Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
