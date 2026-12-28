import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m2R39Id = "the-repeating-mark";
const meta = {
  "title": [
    "Повторяющаяся отметка",
    "The Repeating Mark",
    "Қайталанатын белгі"
  ],
  "opening": [
    "Вымышленный пациент, 41 год, обратился из-за кратких пауз в разговоре. В архивном отчёте между эпизодами отмечены повторяющиеся острые волны.",
    "A fictional 41-year-old patient reports brief pauses in conversation. An archived report mentions recurrent sharp waves between spells.",
    "Ойдан шығарылған 41 жастағы пациент әңгімеде қысқа үзілістер болатынын айтады. Архивтік қорытындыда эпизодтар арасында қайталанатын өткір толқындар бар."
  ],
  "summary": [
    "Сопоставление ЭЭГ с ЭКГ помогает отделить сердечный артефакт от церебрального сигнала, но не определяет природу незаписанного эпизода.",
    "Comparing EEG with ECG can distinguish cardiac contamination from cerebral activity without explaining an uncaptured spell.",
    "ЭЭГ мен ЭКГ-ны салыстыру жүрек артефактісін ми сигналынан ажыратады, бірақ жазылмаған эпизодты түсіндірмейді."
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
  "citation": "Rhythmic heart beat artefacts mimicking an ictal EEG pattern (2011)",
  "href": "https://pubmed.ncbi.nlm.nih.gov/21561833/"
} as const;
const rows = [
  {
    "key": "event",
    "correct": 1,
    "title": [
      "Когда записано",
      "When recorded",
      "Қашан жазылды?"
    ],
    "situation": [
      "Близкие заметили паузы в разговоре дома.",
      "Relatives saw pauses in conversation at home.",
      "Жақындары үйдегі әңгімеде үзіліс байқаған."
    ],
    "newData": [
      "При записанных острых волнах паузы или перемена поведения не отмечены.",
      "No pause or behavioral change was noted during the sharp waves.",
      "Өткір толқындар кезінде үзіліс не мінез өзгерісі белгіленбеген."
    ],
    "task": [
      "Что известно о временной связи?",
      "What is known about timing?",
      "Уақыт байланысы туралы не белгілі?"
    ],
    "mechanism": [
      "Отклонение между событиями нельзя автоматически считать записью жалобы.",
      "An inter-event finding is not automatically a recording of a symptom.",
      "Эпизод арасындағы белгі шағымның жазбасы емес."
    ],
    "options": [
      [
        "1",
        [
          "Совпадение с паузой доказано",
          "A pause was captured",
          "Үзіліс тіркелген"
        ],
        [
          "В журнале такого совпадения нет.",
          "The log contains no match.",
          "Журналда сәйкестік жоқ."
        ],
        [
          "Время жалобы и волны пока не связано.",
          "Symptom timing is not linked to waveform timing.",
          "Шағым уақыты толқынмен байланыстырылмаған."
        ]
      ],
      [
        "2",
        [
          "Волна найдена вне типичной паузы",
          "The wave appears outside the typical spell",
          "Толқын әдеттегі үзілістен тыс"
        ],
        [
          "Поведение во время волны оставалось обычным по карте.",
          "The chart notes usual behavior during the wave.",
          "Картада толқын кезінде әдеттегі мінез жазылған."
        ],
        [
          "Пауза остаётся отдельно от находки.",
          "The spell remains separate from the finding.",
          "Үзіліс табылған белгіден бөлек."
        ]
      ],
      [
        "3",
        [
          "Паузы дома не происходили",
          "No pauses occurred at home",
          "Үйде үзіліс болмаған"
        ],
        [
          "Рассказ близких остаётся в карте.",
          "The relatives' account remains in the chart.",
          "Жақындарының әңгімесі картада бар."
        ],
        [
          "Отсутствие захвата не опровергает историю.",
          "Missing a spell does not disprove its history.",
          "Тіркелмеуі анамнезді терістемейді."
        ]
      ]
    ]
  },
  {
    "key": "channel",
    "correct": 2,
    "title": [
      "Дорожки рядом",
      "Adjacent traces",
      "Қатар тұрған іздер"
    ],
    "situation": [
      "На экране есть дополнительный канал с повторными комплексами.",
      "An auxiliary channel shows repeated complexes.",
      "Қосымша арнада қайталама кешендер көрінеді."
    ],
    "newData": [
      "Канал подписан «ЭКГ» и синхронизирован с ЭЭГ.",
      "It is labelled ECG and synchronized with EEG.",
      "Арна ЭКГ деп аталған және ЭЭГ-мен синхронды."
    ],
    "task": [
      "Что даёт этот канал для разбора?",
      "How does this channel help?",
      "Бұл арна қалай көмектеседі?"
    ],
    "mechanism": [
      "ЭКГ даёт независимые временные отметки сердечного цикла.",
      "ECG gives independent timing markers for the cardiac cycle.",
      "ЭКГ жүрек айналымының тәуелсіз уақыт белгілерін береді."
    ],
    "options": [
      [
        "1",
        [
          "Карту поля зрения",
          "A visual field map",
          "Көру өрісінің картасын"
        ],
        [
          "Глазные поля здесь не показаны.",
          "Visual fields are not shown.",
          "Көру өрісі мұнда жоқ."
        ],
        [
          "ЭКГ регистрирует сердечный сигнал.",
          "ECG tracks a cardiac signal.",
          "ЭКГ жүрек сигналын жазады."
        ]
      ],
      [
        "2",
        [
          "Степень внимания пациента",
          "A measure of attention",
          "Пациент зейінінің өлшемін"
        ],
        [
          "На дорожке нет задачи внимания.",
          "The trace contains no attention task.",
          "Ізде зейін тапсырмасы жоқ."
        ],
        [
          "Внимание не выводится из QRS.",
          "Attention is not inferred from QRS.",
          "Зейін QRS-тен анықталмайды."
        ]
      ],
      [
        "3",
        [
          "Время каждого сердечного комплекса",
          "Timing of individual cardiac complexes",
          "Әр жүрек кешенінің уақытын"
        ],
        [
          "Общая шкала позволяет сверить отметки.",
          "A shared clock permits alignment.",
          "Ортақ сағат белгілерді салыстырады."
        ],
        [
          "Это проверяет альтернативный источник.",
          "It checks an alternative signal source.",
          "Бұл балама сигнал көзін тексереді."
        ]
      ]
    ]
  },
  {
    "key": "lock",
    "correct": 0,
    "title": [
      "Отметки и ритм",
      "Marks and rhythm",
      "Белгі мен ырғақ"
    ],
    "situation": [
      "В выбранном отрезке интервалы между ударами слегка меняются.",
      "Beat intervals vary slightly in the excerpt.",
      "Үзіндіде соғулар аралығы сәл өзгереді."
    ],
    "newData": [
      "Все 12 острых отметок совпадают с 12 QRS, включая два более коротких интервала.",
      "All 12 sharp marks coincide with 12 QRS complexes, including two shorter intervals.",
      "12 өткір белгі 12 QRS-пен, соның ішінде екі қысқа аралықпен сәйкес."
    ],
    "task": [
      "Какую версию это сильнее поддерживает?",
      "Which explanation gains most support?",
      "Қай нұсқа көбірек қолдау табады?"
    ],
    "mechanism": [
      "Следование индивидуальным сердечным интервалам убедительнее простого сходства средней частоты.",
      "Following individual cardiac intervals is stronger evidence than a similar average rate.",
      "Әр жүрек аралығына ілесу орташа жиіліктің ұқсастығынан күшті дәлел."
    ],
    "options": [
      [
        "1",
        [
          "Попадание сердечного сигнала в ЭЭГ",
          "Cardiac signal contamination of EEG",
          "Жүрек сигналының ЭЭГ-ге араласуы"
        ],
        [
          "Короткие интервалы отражены в обеих дорожках.",
          "The shorter intervals are reflected in both traces.",
          "Қысқа аралықтар екі ізде де көрінеді."
        ],
        [
          "Такой захват поддерживает сердечное происхождение этой серии.",
          "This alignment supports a cardiac origin for this series.",
          "Сәйкестік осы топтаманың жүрекке қатысын қолдайды."
        ]
      ],
      [
        "2",
        [
          "Независимый равномерный ритм",
          "An independent regular rhythm",
          "Тәуелсіз біркелкі ырғақ"
        ],
        [
          "Отметки неравномерны.",
          "The marks are not evenly spaced.",
          "Белгілердің аралығы тең емес."
        ],
        [
          "Они следуют изменениям интервалов ЭКГ.",
          "They follow changes in ECG intervals.",
          "Олар ЭКГ аралығының өзгерісіне ілеседі."
        ]
      ],
      [
        "3",
        [
          "Из записи определена причина пауз",
          "The trace identifies the spell cause",
          "Жазба үзіліс себебін анықтады"
        ],
        [
          "Типичная пауза не записана.",
          "No typical spell was captured.",
          "Әдеттегі үзіліс жазылмаған."
        ],
        [
          "Объяснение волны не объясняет незаписанный симптом.",
          "Explaining a wave does not explain an uncaptured symptom.",
          "Толқынды түсіндіру жазылмаған белгіні түсіндірмейді."
        ]
      ]
    ]
  },
  {
    "key": "montage",
    "correct": 1,
    "title": [
      "Распределение по каналам",
      "Across channels",
      "Арналар бойынша таралу"
    ],
    "situation": [
      "В референтных отведениях отметки широкие; в нескольких соседних биполярных парах слабеют.",
      "The marks are broad in referential channels and diminish in several neighboring bipolar pairs.",
      "Белгілер референттік арналарда кең; бірнеше көрші биполярлық жұпта азаяды."
    ],
    "newData": [
      "Совпадение с QRS сохраняется там, где они ещё видны.",
      "QRS alignment remains where the marks are visible.",
      "Белгі көрінген жерде QRS-пен сәйкестік сақталады."
    ],
    "task": [
      "Что меняется при смене представления?",
      "What changes with the display?",
      "Көрсету тәсілі ауысқанда не өзгереді?"
    ],
    "mechanism": [
      "Разность каналов может ослабить общий вклад, не меняя момент источника.",
      "Channel subtraction can reduce a shared component without changing its source timing.",
      "Арналар айырмасы ортақ үлесті әлсіретеді, бірақ көз уақытын өзгертпейді."
    ],
    "options": [
      [
        "1",
        [
          "Сердце перестало биться",
          "The heart stopped beating",
          "Жүрек соғуы тоқтады"
        ],
        [
          "ЭКГ продолжает показывать комплексы.",
          "ECG complexes continue.",
          "ЭКГ кешендері жалғасады."
        ],
        [
          "Ослабел видимый вклад, а не сердечный цикл.",
          "The displayed contribution, not the heartbeat, was reduced.",
          "Соғу емес, көрінген үлес азайды."
        ]
      ],
      [
        "2",
        [
          "Изменилась амплитуда отображённой примеси",
          "Displayed contamination amplitude changed",
          "Көрінген қосынды амплитудасы өзгерді"
        ],
        [
          "Одни пары показывают меньше повторяющегося сигнала.",
          "Some channel pairs show less repetitive signal.",
          "Кей жұпта қайталама сигнал аз."
        ],
        [
          "Это совместимо с вычитанием общего вклада.",
          "This fits subtraction of a shared component.",
          "Бұл ортақ үлестің шегерілуіне сай."
        ]
      ],
      [
        "3",
        [
          "Ритм появился только после монтажа",
          "The rhythm began only after remapping",
          "Ырғақ арна өзгергеннен кейін ғана шыққан"
        ],
        [
          "Серия видна и в первом представлении.",
          "The series is visible in the original display too.",
          "Топтама бастапқы көріністе де бар."
        ],
        [
          "Изменилась выраженность, а не наличие исходной серии.",
          "Visibility changed, not the existence of the original sequence.",
          "Бастапқы серия бар, тек айқындығы өзгерді."
        ]
      ]
    ]
  },
  {
    "key": "different",
    "correct": 2,
    "title": [
      "Другая отметка",
      "A separate mark",
      "Бөлек белгі"
    ],
    "situation": [
      "В другом окне врач отметил единичное острое колебание.",
      "In a separate window the clinician marks a single sharp wave.",
      "Бөлек терезеде дәрігер бір өткір толқынды белгілеген."
    ],
    "newData": [
      "Оно не совпало с QRS; его происхождение в отчёте не определено.",
      "It did not align with QRS; the report did not establish its origin.",
      "Ол QRS-пен сәйкес емес; себебі қорытындыда анықталмаған."
    ],
    "task": [
      "Как перенести вывод о первой серии?",
      "How far does the first conclusion carry over?",
      "Алғашқы қорытындыны қай деңгейге қолданамыз?"
    ],
    "mechanism": [
      "Сигнал, доказательство для которого другое, нужно интерпретировать отдельно.",
      "A signal with different evidence warrants separate interpretation.",
      "Дәлелі бөлек сигналды бөлек түсіндіру керек."
    ],
    "options": [
      [
        "1",
        [
          "Назвать всё сердечным без проверки",
          "Label every wave cardiac",
          "Барлық толқынды жүректік деу"
        ],
        [
          "У одиночной отметки временная связь иная.",
          "The single mark has different timing.",
          "Жалғыз белгінің уақыт байланысы бөлек."
        ],
        [
          "Доказательство для серии не универсально.",
          "Evidence for the run is not universal.",
          "Топтама дәлелі әмбебап емес."
        ]
      ],
      [
        "2",
        [
          "Назвать единичную волну приступом",
          "Call the lone wave a seizure",
          "Жалғыз толқынды ұстама деу"
        ],
        [
          "В это окно типичный эпизод не отмечен.",
          "No typical spell appears in that window.",
          "Бұл терезеде әдеттегі эпизод жоқ."
        ],
        [
          "Несовпадение с QRS само по себе не определяет волну.",
          "Lack of QRS alignment alone cannot classify the wave.",
          "QRS-пен сәйкес болмауы толқын түрін өзі анықтамайды."
        ]
      ],
      [
        "3",
        [
          "Оставить её отдельно не классифицированной",
          "Leave the single wave unclassified",
          "Жалғыз толқынды бөлек, жіктелмеген қалдыру"
        ],
        [
          "Первая серия и эта находка разделены.",
          "The series and isolated finding are separated.",
          "Топтама мен жеке белгі бөлек қаралды."
        ],
        [
          "Так не переносится подтверждение между разными сигналами.",
          "Confirmation is not transferred across different signals.",
          "Растау әртүрлі сигналға көшірілмейді."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 1,
    "title": [
      "Комментарий к карте",
      "Chart comment",
      "Карта түсініктемесі"
    ],
    "situation": [
      "Пациент спрашивает, объяснены ли паузы.",
      "The patient asks if his pauses have been explained.",
      "Пациент үзілістер түсіндірілді ме деп сұрайды."
    ],
    "newData": [
      "В архиве подтверждено совпадение первой серии с ЭКГ, но привычной паузы нет.",
      "The archive confirms ECG alignment for the first series but has no typical pause.",
      "Архив алғашқы серияның ЭКГ-мен сәйкестігін растайды, бірақ әдеттегі үзіліс жазылмаған."
    ],
    "task": [
      "Какой итог точен?",
      "Which conclusion is accurate?",
      "Қай қорытынды нақты?"
    ],
    "mechanism": [
      "Очистка интерпретации записи отделена от вывода о причине жалобы.",
      "Correcting waveform interpretation is separate from identifying the cause of a complaint.",
      "Толқынды дұрыс түсіндіру шағым себебін анықтаудан бөлек."
    ],
    "options": [
      [
        "1",
        [
          "Причина пауз установлена как сердечная",
          "The spells are established as cardiac",
          "Үзілістердің жүректік себебі анықталды"
        ],
        [
          "ЭКГ объясняет серию меток, не событие дома.",
          "ECG explains the marks, not the home event.",
          "ЭКГ белгілерді түсіндіреді, үйдегі эпизодты емес."
        ],
        [
          "Нет сравнения с типичной паузой.",
          "There is no comparison with a typical spell.",
          "Әдеттегі үзіліспен салыстыру жоқ."
        ]
      ],
      [
        "2",
        [
          "Первая серия вероятно сердечная, причина жалобы остаётся открытой",
          "First run is likely cardiac; spell cause remains open",
          "Алғашқы серия ықтимал жүректік, үзіліс себебі ашық"
        ],
        [
          "Итог сохраняет два раздельных вопроса.",
          "The conclusion preserves two separate questions.",
          "Қорытынды екі сұрақты бөлек қалдырады."
        ],
        [
          "Это соответствует объёму записи.",
          "This matches the scope of the record.",
          "Бұл жазбаның қамтуына сай."
        ]
      ],
      [
        "3",
        [
          "Все неврологические причины исключены",
          "All neurological causes are excluded",
          "Барлық неврологиялық себеп жоққа шығарылды"
        ],
        [
          "Запись не содержит целевого симптома.",
          "The target symptom does not occur in the record.",
          "Негізгі белгі жазбада болмаған."
        ],
        [
          "Такого исключения сделать нельзя.",
          "That exclusion is unsupported.",
          "Бұлай жоққа шығаруға болмайды."
        ]
      ]
    ]
  }
] as const;

export function m2R39(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m2R39Id,moduleId:2,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-2-"+m2R39Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
