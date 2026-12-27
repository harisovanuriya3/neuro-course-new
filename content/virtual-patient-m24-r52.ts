import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m24R52Id = "vp42plus-m24-04";
const meta = {
 "title": [
  "Укус языка при засыпании",
  "Tongue biting around sleep onset",
  "Ұйықтарда тілін тістеп алу"
 ],
 "opening": [
  "Шестидесятитрёхлетний мужчина жаловался на бессонницу после повторных эпизодов прикусывания языка во сне.",
  "A 63-year-old man reported disrupted sleep after repeated episodes of tongue biting in sleep.",
  "63 жастағы ер адам ұйқыда тілін қайта-қайта тістеп, ұйқысының бұзылғанын айтты."
 ],
 "profile": [
  "Опубликованный случай: мужчина, 63 года",
  "Published case: 63-year-old man",
  "Жарияланған жағдай: 63 жастағы ер адам"
 ],
 "summary": [
  "Краткие миоклонические разряды могут нарушать сон через движение и последующее пробуждение, не совпадая с обычным паттерном бруксизма.",
  "Brief myoclonic bursts can disrupt sleep through movement and arousal without matching the usual bruxism pattern.",
  "Қысқа миоклония разрядтары қимыл мен ояну арқылы ұйқыны бұза алады; ол әдеттегі бруксизм үлгісіне тең емес."
 ],
 "documented": [
  [
   "Повторное прикусывание языка во сне и бессонница.",
   "Repeated biting in sleep and insomnia.",
   "Ұйқыда тілді қайталап тістеу және ұйқысыздық."
  ],
  [
   "Разряды 50–100 мс в жевательной и челюстно-подъязычной мышцах.",
   "50–100 ms bursts in masseter and mylohyoid muscles.",
   "Шайнау және жақ-тіласты бұлшықеттерінде 50–100 мс разряд."
  ],
  [
   "Эпизоды зарегистрированы в первой стадии сна; миоклонус сохранялся после снижения пробуждений.",
   "Events were recorded in the first sleep stage; myoclonus persisted after arousals diminished.",
   "Оқиғалар ұйқының бірінші кезеңінде тіркелген; ояну азайғанда миоклонус сақталған."
  ]
 ],
 "adaptation": [
  "Адаптация описанного случая: стадии и вопросы добавлены для обучения.",
  "Adapted from the published case; stages and questions are teaching additions.",
  "Жарияланған жағдайға бейімделген; кезеңдер мен сұрақтар оқу үшін қосылған."
 ],
 "note": [
  "Клинический разбор, не рекомендация для лечения.",
  "Educational clinical reasoning, not treatment advice.",
  "Оқу мақсатындағы клиникалық талдау; емдеу жөніндегі кеңес емес."
 ],
 "hint": [
  "Сопоставьте жалобу с результатом этого обследования.",
  "Compare the complaint with this examination result.",
  "Шағымды осы тексеру нәтижесімен салыстырыңыз."
 ],
 "citation": "Aguglia, Gambardella and Quattrone (1991), Sleep-induced masticatory myoclonus. DOI 10.1093/sleep/14.1.80",
 "href": "https://pubmed.ncbi.nlm.nih.gov/1811324/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Причина обращения",
   "Reason for referral",
   "Келу себебі"
  ],
  "situation": [
   "Мужчина связывал плохой сон с событиями во рту.",
   "He linked poor sleep to events involving the mouth.",
   "Ер адам нашар ұйқыны ауыздағы оқиғамен байланыстырды."
  ],
  "newData": [
   "Повторное прикусывание языка сопровождалось нарушением сна.",
   "Repeated tongue biting accompanied disrupted sleep.",
   "Тілді қайталап тістеу ұйқының бұзылуымен қатар жүрген."
  ],
  "task": [
   "Как описать проблему до лабораторной записи?",
   "How should the complaint be recorded before laboratory data?",
   "Зертханалық жазбаға дейін шағым қалай сипатталады?"
  ],
  "mechanism": [
   "Описание наблюдения предшествует классификации конкретного моторного эпизода.",
   "Description precedes classification of the motor event.",
   "Оқиғаны сипаттау қимыл түрін жіктеуден бұрын келеді."
  ],
  "options": [
   [
    "a",
    [
     "Ночные орофациальные события с нарушением сна",
     "Nocturnal orofacial events disrupting sleep",
     "Ұйқыны бұзатын түнгі ауыз-бет оқиғалары"
    ],
    [
     "Повторное прикусывание языка сопровождалось нарушением сна.",
     "Repeated tongue biting accompanied disrupted sleep.",
     "Тілді қайталап тістеу ұйқының бұзылуымен қатар жүрген."
    ],
    [
     "Описание наблюдения предшествует классификации конкретного моторного эпизода.",
     "Description precedes classification of the motor event.",
     "Оқиғаны сипаттау қимыл түрін жіктеуден бұрын келеді."
    ]
   ],
   [
    "b",
    [
     "Доказанный бруксизм по одному укусу",
     "Bruxism proven by a bite alone",
     "Бір тістеумен бруксизм дәлелденді"
    ],
    [
     "Для различения нужна запись паттерна.",
     "Classification requires the recorded pattern.",
     "Ажыратуға қимыл үлгісінің жазбасы қажет."
    ],
    [
     "Что отличает этот вариант: Для различения нужна запись паттерна.",
     "What distinguishes this choice: Classification requires the recorded pattern.",
     "Бұл нұсқаның айырмасы: Ажыратуға қимыл үлгісінің жазбасы қажет."
    ]
   ],
   [
    "c",
    [
     "Только дневная челюстная боль",
     "Daytime jaw pain only",
     "Тек күндізгі жақ ауыруы"
    ],
    [
     "Проблема относится к ночному сну.",
     "The reported problem concerns sleep.",
     "Шағым түнгі ұйқыға қатысты."
    ],
    [
     "Что отличает этот вариант: Проблема относится к ночному сну.",
     "What distinguishes this choice: The reported problem concerns sleep.",
     "Бұл нұсқаның айырмасы: Шағым түнгі ұйқыға қатысты."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Что показала ЭМГ",
   "What EMG shows",
   "ЭМГ нені көрсетті?"
  ],
  "situation": [
   "Авторы записали работу двух мышц во сне.",
   "The authors recorded two muscles during sleep.",
   "Авторлар ұйқыда екі бұлшықетті тіркеді."
  ],
  "newData": [
   "Короткие всплески 50–100 мс затрагивали жевательную и челюстно-подъязычную мышцы.",
   "Brief 50–100 ms bursts involved masseter and mylohyoid muscles.",
   "50–100 мс қысқа разряд шайнау мен жақ-тіласты бұлшықеттерінде болды."
  ],
  "task": [
   "Что отличает этот сигнал от длительного сжатия?",
   "What distinguishes this from sustained clenching?",
   "Бұл сигнал ұзақ қысудан несімен ерекшеленеді?"
  ],
  "mechanism": [
   "Разряд длительностью десятки миллисекунд поддерживает краткое миоклоническое движение.",
   "A burst lasting tens of milliseconds fits a brief myoclonic jerk.",
   "Ондаған миллисекундтық разряд қысқа миоклониялық жұлқынуға сай."
  ],
  "options": [
   [
    "b",
    [
     "Многосекундное непрерывное сокращение",
     "Several seconds of continuous contraction",
     "Бірнеше секундтық үздіксіз жиырылу"
    ],
    [
     "Измеренная длительность значительно короче.",
     "Measured duration is much shorter.",
     "Өлшенген ұзақтық әлдеқайда қысқа."
    ],
    [
     "Что отличает этот вариант: Измеренная длительность значительно короче.",
     "What distinguishes this choice: Measured duration is much shorter.",
     "Бұл нұсқаның айырмасы: Өлшенген ұзақтық әлдеқайда қысқа."
    ]
   ],
   [
    "c",
    [
     "Отсутствие мышечной активности",
     "Absence of muscle activity",
     "Бұлшықет белсенділігі жоқ"
    ],
    [
     "ЭМГ как раз зарегистрировала всплески.",
     "EMG recorded bursts.",
     "ЭМГ разрядтарды тіркеді."
    ],
    [
     "Что отличает этот вариант: ЭМГ как раз зарегистрировала всплески.",
     "What distinguishes this choice: EMG recorded bursts.",
     "Бұл нұсқаның айырмасы: ЭМГ разрядтарды тіркеді."
    ]
   ],
   [
    "a",
    [
     "Очень краткий мышечный разряд",
     "A very brief muscle discharge",
     "Өте қысқа бұлшықет разряды"
    ],
    [
     "Короткие всплески 50–100 мс затрагивали жевательную и челюстно-подъязычную мышцы.",
     "Brief 50–100 ms bursts involved masseter and mylohyoid muscles.",
     "50–100 мс қысқа разряд шайнау мен жақ-тіласты бұлшықеттерінде болды."
    ],
    [
     "Разряд длительностью десятки миллисекунд поддерживает краткое миоклоническое движение.",
     "A burst lasting tens of milliseconds fits a brief myoclonic jerk.",
     "Ондаған миллисекундтық разряд қысқа миоклониялық жұлқынуға сай."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "local",
  "title": [
   "Первый этап сна",
   "The first sleep stage",
   "Ұйқының алғашқы кезеңі"
  ],
  "situation": [
   "В статье используется историческое обозначение стадии 1.",
   "The report uses the historical term stage 1.",
   "Мақалада тарихи «1-кезең» атауы қолданылған."
  ],
  "newData": [
   "События зарегистрированы на ранней стадии NREM, а не привязаны к REM.",
   "Events were recorded in early NREM rather than linked to REM.",
   "Оқиғалар REM-де емес, ерте NREM кезеңінде жазылған."
  ],
  "task": [
   "Как повлияла стадия на классификацию?",
   "How does the recorded stage inform classification?",
   "Тіркелген кезең жіктеуге қалай көмектеседі?"
  ],
  "mechanism": [
   "Связь с первой стадией задаёт контекст эпизода, но не устанавливает его механизм в одиночку.",
   "Early sleep staging contextualizes the event but cannot define its mechanism alone.",
   "Ерте ұйқы кезеңі оқиғаға мәнмәтін береді, бірақ механизмді жалғыз өзі анықтамайды."
  ],
  "options": [
   [
    "b",
    [
     "Наличие движений автоматически указывает на REM",
     "Movement automatically identifies REM",
     "Қимыл автоматты түрде REM-ді көрсетеді"
    ],
    [
     "Стадия 1 относится к NREM.",
     "Historical stage 1 is a NREM stage.",
     "Тарихи 1-кезең NREM құрамына кіреді."
    ],
    [
     "Что отличает этот вариант: Стадия 1 относится к NREM.",
     "What distinguishes this choice: Historical stage 1 is a NREM stage.",
     "Бұл нұсқаның айырмасы: Тарихи 1-кезең NREM құрамына кіреді."
    ]
   ],
   [
    "a",
    [
     "Нужно согласовать фазу с ЭМГ и жалобой",
     "Integrate sleep stage, EMG and symptoms",
     "Ұйқы кезеңін ЭМГ және шағыммен сәйкестендіру"
    ],
    [
     "События зарегистрированы на ранней стадии NREM, а не привязаны к REM.",
     "Events were recorded in early NREM rather than linked to REM.",
     "Оқиғалар REM-де емес, ерте NREM кезеңінде жазылған."
    ],
    [
     "Связь с первой стадией задаёт контекст эпизода, но не устанавливает его механизм в одиночку.",
     "Early sleep staging contextualizes the event but cannot define its mechanism alone.",
     "Ерте ұйқы кезеңі оқиғаға мәнмәтін береді, бірақ механизмді жалғыз өзі анықтамайды."
    ]
   ],
   [
    "c",
    [
     "Стадию нельзя учитывать при разборе события",
     "Sleep stage is irrelevant to event review",
     "Оқиғаны талдағанда кезеңнің маңызы жоқ"
    ],
    [
     "Стадия уточняет физиологический контекст.",
     "Sleep stage adds physiological context.",
     "Кезең физиологиялық мәнмәтінді нақтылайды."
    ],
    [
     "Что отличает этот вариант: Стадия уточняет физиологический контекст.",
     "What distinguishes this choice: Sleep stage adds physiological context.",
     "Бұл нұсқаның айырмасы: Кезең физиологиялық мәнмәтінді нақтылайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Эпизод и пробуждение",
   "Event and arousal",
   "Оқиға және ояну"
  ],
  "situation": [
   "Сопоставлялись мышечный всплеск и последующее состояние сна.",
   "The burst and subsequent sleep state were compared.",
   "Разряд пен кейінгі ұйқы күйі салыстырылды."
  ],
  "newData": [
   "Краткий челюстной толчок сопровождался прикусыванием и пробуждением.",
   "A brief jaw jerk was associated with biting and arousal.",
   "Қысқа жақ жұлқынуы тістеу және оянумен қатар жүрген."
  ],
  "task": [
   "Как это связывает жалобу с записью?",
   "How does this link the complaint to the recording?",
   "Бұл шағымды жазбамен қалай байланыстырады?"
  ],
  "mechanism": [
   "Во времени моторное событие соотносится с прерыванием непрерывности сна.",
   "The motor event aligns with a disruption of sleep continuity.",
   "Қимыл оқиғасы ұйқы үздіксіздігінің бұзылуымен уақытша сәйкеседі."
  ],
  "options": [
   [
    "c",
    [
     "Вывод относится только к дневной ЭМГ",
     "The finding concerns daytime EMG alone",
     "Нәтиже тек күндізгі ЭМГ-ға қатысты"
    ],
    [
     "Мышцы регистрировали ночью во сне.",
     "Muscles were recorded at night during sleep.",
     "Бұлшықет түнде ұйқыда тіркелген."
    ],
    [
     "Что отличает этот вариант: Мышцы регистрировали ночью во сне.",
     "What distinguishes this choice: Muscles were recorded at night during sleep.",
     "Бұл нұсқаның айырмасы: Бұлшықет түнде ұйқыда тіркелген."
    ]
   ],
   [
    "b",
    [
     "Сон не прерывался",
     "Sleep was not interrupted",
     "Ұйқы үзілген жоқ"
    ],
    [
     "В карте описано пробуждение.",
     "The case documents arousal.",
     "Жағдайда ояну жазылған."
    ],
    [
     "Что отличает этот вариант: В карте описано пробуждение.",
     "What distinguishes this choice: The case documents arousal.",
     "Бұл нұсқаның айырмасы: Жағдайда ояну жазылған."
    ]
   ],
   [
    "a",
    [
     "Записанное событие может фрагментировать сон",
     "The recorded event can fragment sleep",
     "Тіркелген оқиға ұйқыны үзуі мүмкін"
    ],
    [
     "Краткий челюстной толчок сопровождался прикусыванием и пробуждением.",
     "A brief jaw jerk was associated with biting and arousal.",
     "Қысқа жақ жұлқынуы тістеу және оянумен қатар жүрген."
    ],
    [
     "Во времени моторное событие соотносится с прерыванием непрерывности сна.",
     "The motor event aligns with a disruption of sleep continuity.",
     "Қимыл оқиғасы ұйқы үздіксіздігінің бұзылуымен уақытша сәйкеседі."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Разделение движений и их последствий",
   "Separating movement from consequences",
   "Қимыл мен оның салдарын ажырату"
  ],
  "situation": [
   "Публикация описывает повторное наблюдение после вмешательства врача.",
   "The report describes reassessment after a clinician-led intervention.",
   "Мақала дәрігер араласқаннан кейінгі қайта бақылауды сипаттайды."
  ],
  "newData": [
   "Миоклонические разряды сохранялись, но перестали вызывать пробуждения.",
   "Myoclonic bursts persisted but no longer led to arousals.",
   "Миоклониялық разряд сақталды, бірақ енді оятпады."
  ],
  "task": [
   "Что показывает расхождение двух результатов?",
   "What does the split between outcomes show?",
   "Екі нәтиженің айырмасы нені көрсетеді?"
  ],
  "mechanism": [
   "Моторный разряд и его последствия для сна — независимые уровни оценки.",
   "The motor discharge and its sleep consequences are separate outcome levels.",
   "Қимыл разряды мен ұйқыға салдары — бағалаудың бөлек деңгейлері."
  ],
  "options": [
   [
    "a",
    [
     "Сохранение разряда при уменьшении фрагментации",
     "Persistent motor bursts with fewer sleep interruptions",
     "Ұйқы үзілуі азайса да разрядтың сақталуы"
    ],
    [
     "Миоклонические разряды сохранялись, но перестали вызывать пробуждения.",
     "Myoclonic bursts persisted but no longer led to arousals.",
     "Миоклониялық разряд сақталды, бірақ енді оятпады."
    ],
    [
     "Моторный разряд и его последствия для сна — независимые уровни оценки.",
     "The motor discharge and its sleep consequences are separate outcome levels.",
     "Қимыл разряды мен ұйқыға салдары — бағалаудың бөлек деңгейлері."
    ]
   ],
   [
    "c",
    [
     "Если разряд сохраняется, сон обязательно остаётся прежним",
     "Persistent bursts necessarily leave sleep unchanged",
     "Разряд қалса, ұйқы міндетті өзгермейді"
    ],
    [
     "Последующая запись показала уменьшение пробуждений.",
     "Reassessment showed fewer arousals.",
     "Қайта бақылау оянудың азаюын көрсетті."
    ],
    [
     "Что отличает этот вариант: Последующая запись показала уменьшение пробуждений.",
     "What distinguishes this choice: Reassessment showed fewer arousals.",
     "Бұл нұсқаның айырмасы: Қайта бақылау оянудың азаюын көрсетті."
    ]
   ],
   [
    "b",
    [
     "Полное исчезновение разряда доказано",
     "Complete elimination of bursts is proven",
     "Разряд толық жоғалғаны дәлелденді"
    ],
    [
     "Разряды всё ещё были отмечены.",
     "Bursts remained in the record.",
     "Разрядтар жазбада сақталған."
    ],
    [
     "Что отличает этот вариант: Разряды всё ещё были отмечены.",
     "What distinguishes this choice: Bursts remained in the record.",
     "Бұл нұсқаның айырмасы: Разрядтар жазбада сақталған."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "synthesis",
  "title": [
   "Практический вывод",
   "Overall interpretation",
   "Жалпы қорытынды"
  ],
  "situation": [
   "Речь идёт об одном подробно описанном случае.",
   "This is a detailed single case.",
   "Бұл — толық сипатталған бір жағдай."
  ],
  "newData": [
   "Короткий разряд, стадия сна и последствия совместно поддерживают миоклонический паттерн.",
   "Burst duration, stage and consequences jointly support a myoclonic pattern.",
   "Разряд ұзақтығы, кезең және салдары миоклониялық үлгіні бірге қолдайды."
  ],
  "task": [
   "Какой вывод сохраняет ограничения?",
   "Which interpretation preserves the case limits?",
   "Қай түсіндіру жағдай шегін сақтайды?"
  ],
  "mechanism": [
   "Прикусывание языка само по себе неспецифично; решающе сопоставление длительности, локализации ЭМГ и гипнограммы.",
   "Tongue biting is nonspecific; duration, muscle localization and sleep staging should be integrated.",
   "Тілді тістеу арнайы белгі емес; уақыт, ЭМГ орналасуы және ұйқы кезеңі бірге талданады."
  ],
  "options": [
   [
    "c",
    [
     "Доказана эффективность подхода для всех пациентов",
     "The approach is proven effective for every patient",
     "Әдіс барлығына тиімді екені дәлелденді"
    ],
    [
     "Одно наблюдение не устанавливает общий эффект.",
     "A single case cannot establish a general effect.",
     "Бір жағдай жалпы әсерді бекітпейді."
    ],
    [
     "Что отличает этот вариант: Одно наблюдение не устанавливает общий эффект.",
     "What distinguishes this choice: A single case cannot establish a general effect.",
     "Бұл нұсқаның айырмасы: Бір жағдай жалпы әсерді бекітпейді."
    ]
   ],
   [
    "a",
    [
     "Запись поддерживает связанный со сном миоклонус",
     "The recording supports sleep-related myoclonus",
     "Жазба ұйқыға байланысты миоклонусты қолдайды"
    ],
    [
     "Короткий разряд, стадия сна и последствия совместно поддерживают миоклонический паттерн.",
     "Burst duration, stage and consequences jointly support a myoclonic pattern.",
     "Разряд ұзақтығы, кезең және салдары миоклониялық үлгіні бірге қолдайды."
    ],
    [
     "Прикусывание языка само по себе неспецифично; решающе сопоставление длительности, локализации ЭМГ и гипнограммы.",
     "Tongue biting is nonspecific; duration, muscle localization and sleep staging should be integrated.",
     "Тілді тістеу арнайы белгі емес; уақыт, ЭМГ орналасуы және ұйқы кезеңі бірге талданады."
    ]
   ],
   [
    "b",
    [
     "Любой укус во сне доказывает один механизм",
     "Any sleep-related bite proves the same mechanism",
     "Ұйқыда кез келген тістеу бір механизмді дәлелдейді"
    ],
    [
     "Разные моторные и эпилептические события могут выглядеть похоже.",
     "Different motor and epileptic events can look similar.",
     "Әртүрлі қимыл және эпилепсия оқиғалары ұқсауы мүмкін."
    ],
    [
     "Что отличает этот вариант: Разные моторные и эпилептические события могут выглядеть похоже.",
     "What distinguishes this choice: Different motor and epileptic events can look similar.",
     "Бұл нұсқаның айырмасы: Әртүрлі қимыл және эпилепсия оқиғалары ұқсауы мүмкін."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m24R52(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m24R52Id,moduleId:24,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"published-case",documented:meta.documented.map(copy),adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-24-"+m24R52Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
