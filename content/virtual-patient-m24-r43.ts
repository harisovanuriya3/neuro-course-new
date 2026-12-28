import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m24R43Id = "vp42plus-m24-01";
const meta = {
 "title": [
  "Рука движется во сне",
  "An arm moves during sleep",
  "Ұйқыда қол қимылдайды"
 ],
 "opening": [
  "Партнёр 69-летнего мужчины замечает повторные разговоры и движения рук во сне. Пациент иногда помнит яркие сны.",
  "The partner of a fictional 69-year-old man repeatedly notices talking and arm movements during sleep. He sometimes remembers vivid dreams.",
  "Ойдан шығарылған 69 жастағы ер адамның серігі ұйқыда жиі сөйлеп, қолын қимылдататынын байқаған. Кейде ол айқын түсін есіне алады."
 ],
 "profile": [
  "Вымышленный пациент, 69 лет",
  "Fictional 69-year-old man",
  "Ойдан шығарылған 69 жастағы ер адам"
 ],
 "summary": [
  "Движения, зарегистрированные в REM-сне вместе с потерей обычной мышечной атонии, поддерживают механизм разыгрывания сновидения.",
  "Recorded behavior in REM sleep together with loss of normal muscle atonia supports a dream enactment mechanism.",
  "REM ұйқысында тіркелген қимыл мен қалыпты бұлшықет атониясының жоғалуы түсті қимылмен бейнелеу механизмін қолдайды."
 ],
 "documented": [],
 "adaptation": [
  "Вымышленная история. Данные обследования созданы только для обучения.",
  "Fictional patient history. The examination findings are illustrative.",
  "Ойдан шығарылған пациент оқиғасы. Тексеру нәтижелері тек оқу үшін құрастырылған."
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
 "citation": "Schenck et al. (1986), Chronic behavioral disorders of human REM sleep. DOI 10.1093/sleep/9.2.293",
 "href": "https://pubmed.ncbi.nlm.nih.gov/3505730/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Что видел партнёр",
   "Witness history",
   "Серігінің байқағаны"
  ],
  "situation": [
   "Сам пациент не наблюдает начало эпизода.",
   "The patient does not observe the event’s onset himself.",
   "Пациент эпизодтың басталуын өзі көрмейді."
  ],
  "newData": [
   "Партнёр видит целенаправленные взмахи и слышит слова; движения повторялись несколько месяцев.",
   "His partner sees purposeful arm movements and hears speech; episodes recurred over several months.",
   "Серігі қол қимылы мен сөз естиді; эпизодтар бірнеше ай қайталанған."
  ],
  "task": [
   "Какие сведения наиболее полезно связать в записи?",
   "Which details belong together in the history?",
   "Анамнезде қай мәліметтерді байланыстыру пайдалы?"
  ],
  "mechanism": [
   "Описание свидетеля помогает выделить поведение, а воспоминание о сне даёт контекст, но ещё не стадию.",
   "Witness accounts describe behavior; dream recall provides context but does not prove the sleep stage.",
   "Куә қимылды сипаттайды; түс туралы естелік мәнмәтін береді, бірақ ұйқы кезеңін дәлелдемейді."
  ],
  "options": [
   [
    "c",
    [
     "Стадия сна доказана по времени на часах",
     "Sleep stage is proven by clock time",
     "Ұйқы кезеңі сағатпен дәлелденді"
    ],
    [
     "Время ночи не заменяет физиологическое определение стадии.",
     "Time of night does not replace physiological staging.",
     "Тәулік уақыты кезеңді физиологиялық анықтауды алмастырмайды."
    ],
    [
     "Что отличает этот вариант: Время ночи не заменяет физиологическое определение стадии.",
     "What distinguishes this choice: Time of night does not replace physiological staging.",
     "Бұл нұсқаның айырмасы: Тәулік уақыты кезеңді физиологиялық анықтауды алмастырмайды."
    ]
   ],
   [
    "b",
    [
     "Только субъективное утреннее самочувствие",
     "Only morning well-being",
     "Тек таңғы хал-жағдай"
    ],
    [
     "Оно не описывает само событие.",
     "It does not describe the event itself.",
     "Бұл оқиғаның өзін сипаттамайды."
    ],
    [
     "Что отличает этот вариант: Оно не описывает само событие.",
     "What distinguishes this choice: It does not describe the event itself.",
     "Бұл нұсқаның айырмасы: Бұл оқиғаның өзін сипаттамайды."
    ]
   ],
   [
    "a",
    [
     "Характер движений и связь с воспоминанием о сне",
     "Motor pattern and relation to dream recall",
     "Қимыл сипаты және түсті еске алумен байланысы"
    ],
    [
     "Партнёр видит целенаправленные взмахи и слышит слова; движения повторялись несколько месяцев.",
     "His partner sees purposeful arm movements and hears speech; episodes recurred over several months.",
     "Серігі қол қимылы мен сөз естиді; эпизодтар бірнеше ай қайталанған."
    ],
    [
     "Описание свидетеля помогает выделить поведение, а воспоминание о сне даёт контекст, но ещё не стадию.",
     "Witness accounts describe behavior; dream recall provides context but does not prove the sleep stage.",
     "Куә қимылды сипаттайды; түс туралы естелік мәнмәтін береді, бірақ ұйқы кезеңін дәлелдемейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Стадия в момент движения",
   "Stage at movement onset",
   "Қимыл басталғандағы кезең"
  ],
  "situation": [
   "Видео синхронизировано с полисомнографией.",
   "Video and polysomnography are synchronized.",
   "Бейне мен полисомнография синхрондалған."
  ],
  "newData": [
   "Движение кисти появляется во время эпизода с быстрыми движениями глаз и ЭЭГ-картиной REM.",
   "A hand movement occurs with rapid eye movements and a REM-compatible EEG pattern.",
   "Қол қимылы көздің жылдам қозғалысы және REM-ге сай ЭЭГ үлгісі бар кезеңде пайда болды."
  ],
  "task": [
   "Что добавила синхронизация?",
   "What did synchronization add?",
   "Синхрондау не қосты?"
  ],
  "mechanism": [
   "Временное совпадение связывает поведение именно с объективно определённым состоянием сна.",
   "Temporal alignment links behavior to an objectively identified sleep state.",
   "Уақыт сәйкестігі қимылды объективті анықталған ұйқы күйімен байланыстырады."
  ],
  "options": [
   [
    "a",
    [
     "Движение связано с зарегистрированной стадией",
     "Movement is linked to the recorded stage",
     "Қимыл тіркелген кезеңмен байланысты"
    ],
    [
     "Движение кисти появляется во время эпизода с быстрыми движениями глаз и ЭЭГ-картиной REM.",
     "A hand movement occurs with rapid eye movements and a REM-compatible EEG pattern.",
     "Қол қимылы көздің жылдам қозғалысы және REM-ге сай ЭЭГ үлгісі бар кезеңде пайда болды."
    ],
    [
     "Временное совпадение связывает поведение именно с объективно определённым состоянием сна.",
     "Temporal alignment links behavior to an objectively identified sleep state.",
     "Уақыт сәйкестігі қимылды объективті анықталған ұйқы күйімен байланыстырады."
    ]
   ],
   [
    "c",
    [
     "Стадию определяет только звук голоса",
     "Voice alone determines the stage",
     "Кезеңді тек дауыс анықтайды"
    ],
    [
     "Речь не даёт электрофизиологического определения стадии.",
     "Speech does not establish physiological sleep stage.",
     "Сөйлеу ұйқы кезеңін физиологиялық дәлелдемейді."
    ],
    [
     "Что отличает этот вариант: Речь не даёт электрофизиологического определения стадии.",
     "What distinguishes this choice: Speech does not establish physiological sleep stage.",
     "Бұл нұсқаның айырмасы: Сөйлеу ұйқы кезеңін физиологиялық дәлелдемейді."
    ]
   ],
   [
    "b",
    [
     "Движение автоматически означает пробуждение",
     "Movement automatically means awakening",
     "Қимыл автоматты түрде оянуды білдіреді"
    ],
    [
     "ЭЭГ и глазные каналы в этом отрезке поддерживают REM.",
     "EEG and eye channels support REM in this segment.",
     "Осы бөлікте ЭЭГ мен көз сигналы REM-ді қолдайды."
    ],
    [
     "Что отличает этот вариант: ЭЭГ и глазные каналы в этом отрезке поддерживают REM.",
     "What distinguishes this choice: EEG and eye channels support REM in this segment.",
     "Бұл нұсқаның айырмасы: Осы бөлікте ЭЭГ мен көз сигналы REM-ді қолдайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "local",
  "title": [
   "Мышечный тонус",
   "Muscle tone",
   "Бұлшықет тонусы"
  ],
  "situation": [
   "На участке без видимого движения оценивают ЭМГ подбородка.",
   "Chin EMG is assessed away from visible movement.",
   "Көрінетін қимылсыз бөлікте иек ЭМГ-сы бағаланды."
  ],
  "newData": [
   "В нескольких REM-отрезках сохраняется повышенный тонус подбородка.",
   "Chin EMG activity remains elevated in several REM segments.",
   "Бірнеше REM бөлігінде иек тонусы жоғары күйде қалды."
  ],
  "task": [
   "Какое обычное свойство REM ослаблено?",
   "Which usual feature of REM is reduced?",
   "REM-нің қалыпты қай қасиеті әлсіреген?"
  ],
  "mechanism": [
   "Тоническая атония в REM обычно подавляет основную активность скелетных мышц.",
   "REM atonia normally suppresses much baseline skeletal muscle activity.",
   "REM атониясы қалыпта қаңқа бұлшықетінің негізгі белсенділігін тежейді."
  ],
  "options": [
   [
    "c",
    [
     "Способность формировать сновидения",
     "Capacity to experience dreams",
     "Түс көру қабілеті"
    ],
    [
     "Сны припоминаются, их наличие не определяется ЭМГ.",
     "Dreams are recalled; EMG does not detect dreams themselves.",
     "Түс еске түседі; ЭМГ түстің өзін анықтамайды."
    ],
    [
     "Что отличает этот вариант: Сны припоминаются, их наличие не определяется ЭМГ.",
     "What distinguishes this choice: Dreams are recalled; EMG does not detect dreams themselves.",
     "Бұл нұсқаның айырмасы: Түс еске түседі; ЭМГ түстің өзін анықтамайды."
    ]
   ],
   [
    "a",
    [
     "Подавление тонической мышечной активности",
     "Suppression of tonic muscle activity",
     "Тонустық бұлшықет белсенділігінің тежелуі"
    ],
    [
     "В нескольких REM-отрезках сохраняется повышенный тонус подбородка.",
     "Chin EMG activity remains elevated in several REM segments.",
     "Бірнеше REM бөлігінде иек тонусы жоғары күйде қалды."
    ],
    [
     "Тоническая атония в REM обычно подавляет основную активность скелетных мышц.",
     "REM atonia normally suppresses much baseline skeletal muscle activity.",
     "REM атониясы қалыпта қаңқа бұлшықетінің негізгі белсенділігін тежейді."
    ]
   ],
   [
    "b",
    [
     "Быстрые движения глаз",
     "Rapid eye movements",
     "Көздің жылдам қозғалысы"
    ],
    [
     "Глазные движения зарегистрированы.",
     "Eye movements were recorded.",
     "Көз қозғалыстары тіркелген."
    ],
    [
     "Что отличает этот вариант: Глазные движения зарегистрированы.",
     "What distinguishes this choice: Eye movements were recorded.",
     "Бұл нұсқаның айырмасы: Көз қозғалыстары тіркелген."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Сравнение временных меток",
   "Comparing event timestamps",
   "Уақыт белгілерін салыстыру"
  ],
  "situation": [
   "Дыхательные и двигательные каналы читают независимо.",
   "Breathing and movement channels are read independently.",
   "Тыныс пен қимыл арналары бөлек қаралады."
  ],
  "newData": [
   "В этом отрывке взмах не следует за дыхательной паузой; при движении запись сохраняет REM-картину.",
   "In this segment the arm movement does not follow a breathing pause, and the REM pattern persists.",
   "Бұл бөлікте қол қимылы тыныс үзілісінен кейін емес; REM үлгісі сақталды."
  ],
  "task": [
   "Какую альтернативу ослабляет именно это сопоставление?",
   "Which alternative is weakened by this timing?",
   "Осы уақыт сәйкестігі қай баламаны әлсіретеді?"
  ],
  "mechanism": [
   "Если движение не следует за респираторным событием, объяснение движением при дыхательном пробуждении здесь слабее.",
   "Without an immediately preceding respiratory event, post-respiratory arousal is less persuasive for this movement.",
   "Алдында тыныс оқиғасы болмаса, осы қимылды тыныстық оянумен түсіндіру әлсіз."
  ],
  "options": [
   [
    "a",
    [
     "Движение как следствие дыхательного пробуждения",
     "Movement following respiratory arousal",
     "Тыныстық оянудан кейінгі қимыл"
    ],
    [
     "В этом отрывке взмах не следует за дыхательной паузой; при движении запись сохраняет REM-картину.",
     "In this segment the arm movement does not follow a breathing pause, and the REM pattern persists.",
     "Бұл бөлікте қол қимылы тыныс үзілісінен кейін емес; REM үлгісі сақталды."
    ],
    [
     "Если движение не следует за респираторным событием, объяснение движением при дыхательном пробуждении здесь слабее.",
     "Without an immediately preceding respiratory event, post-respiratory arousal is less persuasive for this movement.",
     "Алдында тыныс оқиғасы болмаса, осы қимылды тыныстық оянумен түсіндіру әлсіз."
    ]
   ],
   [
    "b",
    [
     "Сохранение моторного выхода при REM",
     "Preserved motor output during REM",
     "REM кезіндегі қимыл шығуының сақталуы"
    ],
    [
     "Это согласуется с записанным тонусом и фазой.",
     "The recorded tone and stage support this.",
     "Тіркелген тонус пен кезең бұны қолдайды."
    ],
    [
     "Что отличает этот вариант: Это согласуется с записанным тонусом и фазой.",
     "What distinguishes this choice: The recorded tone and stage support this.",
     "Бұл нұсқаның айырмасы: Тіркелген тонус пен кезең бұны қолдайды."
    ]
   ],
   [
    "c",
    [
     "Связь с тем же эпизодом на видео",
     "Link to the matching video event",
     "Бейнедегі сол оқиғамен байланыс"
    ],
    [
     "Совпадение меток поддерживает связь, не ослабляет её.",
     "Matching timestamps support rather than weaken it.",
     "Уақыт таңбаларының сәйкес келуі байланысты қолдайды."
    ],
    [
     "Что отличает этот вариант: Совпадение меток поддерживает связь, не ослабляет её.",
     "What distinguishes this choice: Matching timestamps support rather than weaken it.",
     "Бұл нұсқаның айырмасы: Уақыт таңбаларының сәйкес келуі байланысты қолдайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Тонус и поведение",
   "Tone and behavior",
   "Тонус және қимыл"
  ],
  "situation": [
   "Ночное движение и ЭМГ не подменяют друг друга.",
   "Visible behavior and EMG are separate findings.",
   "Көрінетін қимыл мен ЭМГ — бөлек дерек."
  ],
  "newData": [
   "Сохраняющийся тонус виден и при отсутствии взмаха.",
   "Persistent tone also appears without a visible arm movement.",
   "Қимыл көрінбегенде де тонус сақталған."
  ],
  "task": [
   "Что даёт разделение двух признаков?",
   "What is gained by separating these two signs?",
   "Екі белгіні ажырату не береді?"
  ],
  "mechanism": [
   "ЭМГ оценивает мышечную активность, видео — её поведенческое проявление; совпадение поддерживает, но не доказывает одну причину.",
   "EMG measures muscle activity and video shows behavior; their alignment supports but does not prove one cause.",
   "ЭМГ бұлшықет белсенділігін, бейне қимылды бағалайды; сәйкестік бір себепті қолдайды, бірақ дәлелдемейді."
  ],
  "options": [
   [
    "b",
    [
     "Запись тонуса показывает сюжет сна",
     "Tone recordings reveal dream content",
     "Тонус жазбасы түс мазмұнын көрсетеді"
    ],
    [
     "ЭМГ не кодирует содержание переживания.",
     "EMG does not encode dream content.",
     "ЭМГ түс мазмұнын кодтамайды."
    ],
    [
     "Что отличает этот вариант: ЭМГ не кодирует содержание переживания.",
     "What distinguishes this choice: EMG does not encode dream content.",
     "Бұл нұсқаның айырмасы: ЭМГ түс мазмұнын кодтамайды."
    ]
   ],
   [
    "c",
    [
     "Видео непосредственно измеряет тонус",
     "Video directly measures muscle tone",
     "Бейне тонусты тікелей өлшейді"
    ],
    [
     "Невидимая тоническая активность требует физиологической регистрации.",
     "Nonvisible tonic activity needs a physiological recording.",
     "Көрінбейтін тонустық белсенділік физиологиялық тіркеуді қажет етеді."
    ],
    [
     "Что отличает этот вариант: Невидимая тоническая активность требует физиологической регистрации.",
     "What distinguishes this choice: Nonvisible tonic activity needs a physiological recording.",
     "Бұл нұсқаның айырмасы: Көрінбейтін тонустық белсенділік физиологиялық тіркеуді қажет етеді."
    ]
   ],
   [
    "a",
    [
     "Два дополняющих друг друга измерения",
     "Two complementary measurements",
     "Бірін-бірі толықтыратын екі өлшем"
    ],
    [
     "Сохраняющийся тонус виден и при отсутствии взмаха.",
     "Persistent tone also appears without a visible arm movement.",
     "Қимыл көрінбегенде де тонус сақталған."
    ],
    [
     "ЭМГ оценивает мышечную активность, видео — её поведенческое проявление; совпадение поддерживает, но не доказывает одну причину.",
     "EMG measures muscle activity and video shows behavior; their alignment supports but does not prove one cause.",
     "ЭМГ бұлшықет белсенділігін, бейне қимылды бағалайды; сәйкестік бір себепті қолдайды, бірақ дәлелдемейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "synthesis",
  "title": [
   "Границы диагноза",
   "Limits of inference",
   "Қорытынды шегі"
  ],
  "situation": [
   "Ночные эпизоды в будущем могут иметь другие отличия.",
   "Future events could have different features.",
   "Кейінгі эпизодтардың белгілері басқаша болуы мүмкін."
  ],
  "newData": [
   "Характерные движения и снижение атонии зарегистрированы вместе в REM.",
   "Characteristic movement and reduced atonia were recorded together in REM.",
   "REM кезінде тән қимыл мен атонияның азаюы бірге тіркелді."
  ],
  "task": [
   "Как сформулировать итог именно этого обследования?",
   "What is the appropriate conclusion for this examination?",
   "Осы тексерудің лайықты қорытындысы қандай?"
  ],
  "mechanism": [
   "Сочетание поддерживает расстройство поведения в REM-сне; эти данные не определяют автоматически его причину или прогноз.",
   "The combination supports REM sleep behavior disorder; etiology and prognosis are not established automatically.",
   "Үйлесім REM ұйқысындағы мінез бұзылысын қолдайды; себеп пен болжам автоматты анықталмайды."
  ],
  "options": [
   [
    "b",
    [
     "Любой разговор во сне имеет тот же механизм",
     "All sleep talking has this mechanism",
     "Ұйқыдағы кез келген сөйлеудің механизмі бірдей"
    ],
    [
     "Одной речи недостаточно для такого вывода.",
     "Speech alone is insufficient for that conclusion.",
     "Оған тек сөйлеу жеткіліксіз."
    ],
    [
     "Что отличает этот вариант: Одной речи недостаточно для такого вывода.",
     "What distinguishes this choice: Speech alone is insufficient for that conclusion.",
     "Бұл нұсқаның айырмасы: Оған тек сөйлеу жеткіліксіз."
    ]
   ],
   [
    "a",
    [
     "Паттерн поддерживает расстройство поведения во время REM",
     "Pattern supports REM sleep behavior disorder",
     "Үлгі REM мінез-құлқының бұзылысын қолдайды"
    ],
    [
     "Характерные движения и снижение атонии зарегистрированы вместе в REM.",
     "Characteristic movement and reduced atonia were recorded together in REM.",
     "REM кезінде тән қимыл мен атонияның азаюы бірге тіркелді."
    ],
    [
     "Сочетание поддерживает расстройство поведения в REM-сне; эти данные не определяют автоматически его причину или прогноз.",
     "The combination supports REM sleep behavior disorder; etiology and prognosis are not established automatically.",
     "Үйлесім REM ұйқысындағы мінез бұзылысын қолдайды; себеп пен болжам автоматты анықталмайды."
    ]
   ],
   [
    "c",
    [
     "Прогноз определён по одному движению",
     "Prognosis is established from one movement",
     "Болжам бір қимылдан анықталды"
    ],
    [
     "Эпизод не заменяет последующих клинических данных.",
     "A single event cannot replace follow-up data.",
     "Бір оқиға кейінгі клиникалық деректі алмастырмайды."
    ],
    [
     "Что отличает этот вариант: Эпизод не заменяет последующих клинических данных.",
     "What distinguishes this choice: A single event cannot replace follow-up data.",
     "Бұл нұсқаның айырмасы: Бір оқиға кейінгі клиникалық деректі алмастырмайды."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m24R43(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m24R43Id,moduleId:24,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-24-"+m24R43Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
