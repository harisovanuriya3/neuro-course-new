import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m1R51Id = "sound-before-the-cortex";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Сигнал есть, слуха нет","Signal without hearing","Сигнал бар, есту жоқ"],"opening":["Человек внезапно перестал слышать; в карте есть несколько разных слуховых исследований.","A person suddenly loses hearing; several auditory tests are in the record.","Адам кенет естімей қалды; картада бірнеше есту сынамасы бар."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Передача сигнала до ствола может сохраниться при нарушенной корковой обработке.","Transmission to brainstem can persist despite impaired cortical processing.","Қыртыстық өңдеу бұзылса да, ми бағанына сигнал берілуі сақталуы мүмкін."],"doc":[["Потеря слуха появилась внезапно; другие неврологические нарушения не описаны.","Hearing loss was sudden; no other neurological deficits were reported.","Есту кенет жоғалған; басқа неврологиялық тапшылық сипатталмаған."],["Двусторонняя потеря совпала по анамнезу с ишемическими очагами височных долей.","Bilateral loss occurred in the setting of ischemic lesions in both temporal lobes.","Екіжақты есту жоғалуы екі самай бөлігіндегі ишемиялық ошақтармен қатар болған."],["Отоакустические эмиссии и стволовые ответы были нормальными.","Otoacoustic emissions and brainstem responses were normal.","Отоакустикалық эмиссия мен ми бағаны жауаптары қалыпты болды."]],"citation":"Cortical Deafness Due to Ischaemic Strokes in Both Temporal Lobes.","href":"https://pubmed.ncbi.nlm.nih.gov/33327707/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Начало",
   "Onset",
   "Басталуы"
  ],
  "newData": [
   "Потеря слуха появилась внезапно; другие неврологические нарушения не описаны.",
   "Hearing loss was sudden; no other neurological deficits were reported.",
   "Есту кенет жоғалған; басқа неврологиялық тапшылық сипатталмаған."
  ],
  "mechanism": [
   "Сильная субъективная потеря ещё не локализует неисправное звено.",
   "Profound subjective loss does not yet localize the affected level.",
   "Айқын субъективті жоғалу зақым деңгейін әлі анықтамайды."
  ],
  "task": [
   "С чего начать описание жалобы?",
   "How should the presenting problem be described?",
   "Бастапқы шағымды қалай сипаттау керек?"
  ],
  "options": [
   [
    "alternative",
    [
     "Предрешить механическую пробку",
     "Presume earwax obstruction",
     "Құлық тығынын алдын ала бекіту"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Сильная субъективная потеря ещё не локализует неисправное звено.",
     "Compare with the key observation: Profound subjective loss does not yet localize the affected level.",
     "Негізгі бақылаумен салыстырыңыз: Айқын субъективті жоғалу зақым деңгейін әлі анықтамайды."
    ]
   ],
   [
    "evidence",
    [
     "Локализовать уровень по нескольким пробам",
     "Localize using several tests",
     "Деңгейді бірнеше сынамамен анықтау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Сильная субъективная потеря ещё не локализует неисправное звено.",
     "Profound subjective loss does not yet localize the affected level.",
     "Айқын субъективті жоғалу зақым деңгейін әлі анықтамайды."
    ]
   ],
   [
    "overreach",
    [
     "Отрицать симптом без иных признаков",
     "Dismiss hearing loss without other deficits",
     "Басқа белгі жоқ деп шағымды елемеу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Сильная субъективная потеря ещё не локализует неисправное звено.",
     "That option does not follow from the record. Profound subjective loss does not yet localize the affected level.",
     "Бұл нұсқа жазбадан шықпайды. Айқын субъективті жоғалу зақым деңгейін әлі анықтамайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "context",
  "title": [
   "Временной контекст",
   "Time course",
   "Уақыт реті"
  ],
  "newData": [
   "Двусторонняя потеря совпала по анамнезу с ишемическими очагами височных долей.",
   "Bilateral loss occurred in the setting of ischemic lesions in both temporal lobes.",
   "Екіжақты есту жоғалуы екі самай бөлігіндегі ишемиялық ошақтармен қатар болған."
  ],
  "mechanism": [
   "Сторона и распределение очагов определяют, какой центральный механизм правдоподобен.",
   "Lesion distribution informs which central mechanism is plausible.",
   "Ошақтардың таралуы қай орталық механизм ықтимал екенін көрсетеді."
  ],
  "task": [
   "Что важнее в анамнезе?",
   "What matters most in the history?",
   "Анамнезде қандай дерек маңызды?"
  ],
  "options": [
   [
    "evidence",
    [
     "Учесть поражение обеих височных долей",
     "Consider bilateral temporal damage",
     "Екі самай бөлігінің зақымын ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Сторона и распределение очагов определяют, какой центральный механизм правдоподобен.",
     "Lesion distribution informs which central mechanism is plausible.",
     "Ошақтардың таралуы қай орталық механизм ықтимал екенін көрсетеді."
    ]
   ],
   [
    "alternative",
    [
     "Доказано двустороннее поражение улитки",
     "Bilateral cochlear damage is proven",
     "Екі ұлу зақымы дәлелденген"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Сторона и распределение очагов определяют, какой центральный механизм правдоподобен.",
     "Compare with the key observation: Lesion distribution informs which central mechanism is plausible.",
     "Негізгі бақылаумен салыстырыңыз: Ошақтардың таралуы қай орталық механизм ықтимал екенін көрсетеді."
    ]
   ],
   [
    "overreach",
    [
     "Отнести жалобу только к одной стороне",
     "Assign the complaint to one side only",
     "Шағымды тек бір жаққа жатқызу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Сторона и распределение очагов определяют, какой центральный механизм правдоподобен.",
     "That option does not follow from the record. Lesion distribution informs which central mechanism is plausible.",
     "Бұл нұсқа жазбадан шықпайды. Ошақтардың таралуы қай орталық механизм ықтимал екенін көрсетеді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Объективные ответы",
   "Objective responses",
   "Объективті жауаптар"
  ],
  "newData": [
   "Отоакустические эмиссии и стволовые ответы были нормальными.",
   "Otoacoustic emissions and brainstem responses were normal.",
   "Отоакустикалық эмиссия мен ми бағаны жауаптары қалыпты болды."
  ],
  "mechanism": [
   "Ранние ответы проверяют периферические и стволовые звенья, не сознательное слышание.",
   "Early responses probe peripheral and brainstem levels, not conscious hearing.",
   "Ерте жауаптар саналы естуді емес, шеткі және бағандық деңгейлерді тексереді."
  ],
  "task": [
   "Какой вывод поддерживает осмотр?",
   "What interpretation is supported by the examination?",
   "Тексеру қандай түсіндірмені қолдайды?"
  ],
  "options": [
   [
    "evidence",
    [
     "Ранние звенья проводят сигнал",
     "Early pathways conduct the signal",
     "Ерте жолдар сигналды өткізеді"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Ранние ответы проверяют периферические и стволовые звенья, не сознательное слышание.",
     "Early responses probe peripheral and brainstem levels, not conscious hearing.",
     "Ерте жауаптар саналы естуді емес, шеткі және бағандық деңгейлерді тексереді."
    ]
   ],
   [
    "alternative",
    [
     "Сознательное слышание доказано",
     "Conscious hearing is proven",
     "Саналы есту дәлелденді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Ранние ответы проверяют периферические и стволовые звенья, не сознательное слышание.",
     "Compare with the key observation: Early responses probe peripheral and brainstem levels, not conscious hearing.",
     "Негізгі бақылаумен салыстырыңыз: Ерте жауаптар саналы естуді емес, шеткі және бағандық деңгейлерді тексереді."
    ]
   ],
   [
    "overreach",
    [
     "Никакой сигнал не доходит до ствола",
     "No signal reaches the brainstem",
     "Ми бағанына сигнал жетпейді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Ранние ответы проверяют периферические и стволовые звенья, не сознательное слышание.",
     "That option does not follow from the record. Early responses probe peripheral and brainstem levels, not conscious hearing.",
     "Бұл нұсқа жазбадан шықпайды. Ерте жауаптар саналы естуді емес, шеткі және бағандық деңгейлерді тексереді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "comparison",
  "title": [
   "Динамика проб",
   "Test trajectory",
   "Сынама динамикасы"
  ],
  "newData": [
   "Тональные пороги улучшились, но понимания слов не было через 3 и 10 месяцев.",
   "Tone thresholds improved, but spoken words were not understood at 3 or 10 months.",
   "Тон шегі жақсарған, бірақ 3 және 10 айда айтылған сөз түсінілмеген."
  ],
  "mechanism": [
   "Порог обнаружения и распознавание речи представляют разные уровни обработки.",
   "Detection thresholds and speech recognition are different processing levels.",
   "Табу шегі мен сөз тану өңдеудің әртүрлі деңгейі."
  ],
  "task": [
   "Как сопоставить эти данные?",
   "How should these data be reconciled?",
   "Осы деректерді қалай салыстырамыз?"
  ],
  "options": [
   [
    "alternative",
    [
     "Оба показателя восстановились одинаково",
     "Both recovered equally",
     "Екеуі бірдей қалпына келді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Порог обнаружения и распознавание речи представляют разные уровни обработки.",
     "Compare with the key observation: Detection thresholds and speech recognition are different processing levels.",
     "Негізгі бақылаумен салыстырыңыз: Табу шегі мен сөз тану өңдеудің әртүрлі деңгейі."
    ]
   ],
   [
    "overreach",
    [
     "Тон никогда не воспринимался",
     "Tones were never detected",
     "Тон ешқашан қабылданбаған"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Порог обнаружения и распознавание речи представляют разные уровни обработки.",
     "That option does not follow from the record. Detection thresholds and speech recognition are different processing levels.",
     "Бұл нұсқа жазбадан шықпайды. Табу шегі мен сөз тану өңдеудің әртүрлі деңгейі."
    ]
   ],
   [
    "evidence",
    [
     "Различить обнаружение и понимание",
     "Distinguish detection and comprehension",
     "Табу мен түсінуді ажырату"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Порог обнаружения и распознавание речи представляют разные уровни обработки.",
     "Detection thresholds and speech recognition are different processing levels.",
     "Табу шегі мен сөз тану өңдеудің әртүрлі деңгейі."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Механизм",
   "Mechanism",
   "Механизм"
  ],
  "newData": [
   "На фоне нормальных ранних ответов есть двустороннее височное повреждение.",
   "Bilateral temporal damage coexists with normal early auditory responses.",
   "Ерте жауаптар қалыпты, бірақ екі самай бөлігі зақымдалған."
  ],
  "mechanism": [
   "Передача сигнала до ствола может сохраниться при нарушенной корковой обработке.",
   "Transmission to brainstem can persist despite impaired cortical processing.",
   "Қыртыстық өңдеу бұзылса да, ми бағанына сигнал берілуі сақталуы мүмкін."
  ],
  "task": [
   "Какой механизм лучше согласуется с данными?",
   "Which mechanism best fits the findings?",
   "Қай механизм деректерге көбірек сәйкес келеді?"
  ],
  "options": [
   [
    "alternative",
    [
     "Улитка совсем не отвечает",
     "The cochlea gives no response",
     "Ұлу мүлде жауап бермейді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Передача сигнала до ствола может сохраниться при нарушенной корковой обработке.",
     "Compare with the key observation: Transmission to brainstem can persist despite impaired cortical processing.",
     "Негізгі бақылаумен салыстырыңыз: Қыртыстық өңдеу бұзылса да, ми бағанына сигнал берілуі сақталуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Дефицит установлен в зрительной коре",
     "The deficit is in visual cortex",
     "Тапшылық көру қыртысында"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Передача сигнала до ствола может сохраниться при нарушенной корковой обработке.",
     "That option does not follow from the record. Transmission to brainstem can persist despite impaired cortical processing.",
     "Бұл нұсқа жазбадан шықпайды. Қыртыстық өңдеу бұзылса да, ми бағанына сигнал берілуі сақталуы мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Центральная обработка нарушена выше ствола",
     "Central processing is impaired above brainstem",
     "Бағаннан жоғары орталық өңдеу бұзылған"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Передача сигнала до ствола может сохраниться при нарушенной корковой обработке.",
     "Transmission to brainstem can persist despite impaired cortical processing.",
     "Қыртыстық өңдеу бұзылса да, ми бағанына сигнал берілуі сақталуы мүмкін."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "limits",
  "title": [
   "Предел",
   "Scope",
   "Шек"
  ],
  "newData": [
   "Данные наблюдения охватывают одного пациента и конкретные сроки.",
   "Follow-up concerns one person at specific time points.",
   "Бақылау бір адамның нақты мерзімдерін қамтиды."
  ],
  "mechanism": [
   "Из динамики этого человека нельзя вывести гарантированный исход для другого.",
   "One person’s course cannot guarantee another’s outcome.",
   "Бір адамның барысы басқаның нәтижесіне кепіл емес."
  ],
  "task": [
   "Какую границу вывода указать в разборе?",
   "What limit should the final review state?",
   "Соңғы талдауда қандай шектеуді көрсету керек?"
  ],
  "options": [
   [
    "alternative",
    [
     "Гарантировать восстановление речи",
     "Guarantee recovery of speech comprehension",
     "Сөз түсінуі міндетті қалпына келеді деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Из динамики этого человека нельзя вывести гарантированный исход для другого.",
     "Compare with the key observation: One person’s course cannot guarantee another’s outcome.",
     "Негізгі бақылаумен салыстырыңыз: Бір адамның барысы басқаның нәтижесіне кепіл емес."
    ]
   ],
   [
    "evidence",
    [
     "Описать индивидуальную динамику",
     "Describe the individual course",
     "Жеке динамиканы сипаттау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Из динамики этого человека нельзя вывести гарантированный исход для другого.",
     "One person’s course cannot guarantee another’s outcome.",
     "Бір адамның барысы басқаның нәтижесіне кепіл емес."
    ]
   ],
   [
    "overreach",
    [
     "Гарантировать неизменность тонального порога",
     "Guarantee fixed tone thresholds",
     "Тон шегі өзгермейді деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Из динамики этого человека нельзя вывести гарантированный исход для другого.",
     "That option does not follow from the record. One person’s course cannot guarantee another’s outcome.",
     "Бұл нұсқа жазбадан шықпайды. Бір адамның барысы басқаның нәтижесіне кепіл емес."
    ]
   ]
  ],
  "correct": 1
 }
] as const;

export function m1R51(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m1R51Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-1-"+m1R51Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
