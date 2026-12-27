import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m12R42Id = "standing-spell-fang";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Несколько секунд после подъёма","Seconds after standing up","Тұрғаннан кейінгі бірнеше секунд"],"opening":["Пациент рассказывает о коротких эпизодах, при которых его движения внезапно меняются.","A patient reports short spells in which his movements suddenly change.","Пациент қимылы кенет өзгеретін қысқа эпизодтарды сипаттайды."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Механизм связывают с нестабильной регуляцией нейронных сетей движения, а не утратой функции одной мышцы.","The mechanism concerns unstable motor network control, not loss of one muscle’s function.","Механизм бір бұлшық еттің жоғалуынан емес, қимыл желісінің тұрақсыз реттелуінен."],"doc":[["Во время эпизода левые конечности поворачиваются наружу, кисть и стопа изгибаются.","The left limbs turn outward and the wrist and ankle bend during spells.","Эпизодта сол аяқ-қол сыртқа бұрылып, білезік пен тобық бүгіледі."],["Описано внезапное вставание, иногда испуг; сознание сохранено.","Sudden rising was a trigger; sometimes startle was, and awareness was preserved.","Кенет тұру, кейде шошу түрткі болды; сана сақталған."],["Эпизоды краткие, с поворотом головы и временным затруднением речи.","Spells are brief, with head turning and transient speech difficulty.","Эпизод қысқа, бас бұрылады және сөйлеу уақытша қиындайды."]],"citation":"Fang et al. Novel mutation of PRRT2 in two cases of paroxysmal kinesigenic dyskinesia; case 1.","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC7184952/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Форма эпизода",
   "Spell appearance",
   "Эпизод сипаты"
  ],
  "newData": [
   "Во время эпизода левые конечности поворачиваются наружу, кисть и стопа изгибаются.",
   "The left limbs turn outward and the wrist and ankle bend during spells.",
   "Эпизодта сол аяқ-қол сыртқа бұрылып, білезік пен тобық бүгіледі."
  ],
  "mechanism": [
   "Непроизвольная поза описывает гиперкинез, а не простую потерю силы.",
   "An involuntary posture describes hyperkinesia rather than loss of strength.",
   "Еріксіз қалып әлсіздік емес, гиперкинезді сипаттайды."
  ],
  "task": [
   "С чего начать описание жалобы?",
   "How should the presenting problem be described?",
   "Бастапқы шағымды қалай сипаттау керек?"
  ],
  "options": [
   [
    "evidence",
    [
     "Эпизодический гиперкинез",
     "Episodic hyperkinesia",
     "Эпизодтық гиперкинез"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Непроизвольная поза описывает гиперкинез, а не простую потерю силы.",
     "An involuntary posture describes hyperkinesia rather than loss of strength.",
     "Еріксіз қалып әлсіздік емес, гиперкинезді сипаттайды."
    ]
   ],
   [
    "alternative",
    [
     "Постоянная атаксия",
     "Continuous ataxia",
     "Тұрақты атаксия"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Непроизвольная поза описывает гиперкинез, а не простую потерю силы.",
     "Compare with the key observation: An involuntary posture describes hyperkinesia rather than loss of strength.",
     "Негізгі бақылаумен салыстырыңыз: Еріксіз қалып әлсіздік емес, гиперкинезді сипаттайды."
    ]
   ],
   [
    "overreach",
    [
     "Изолированная утрата силы",
     "Isolated loss of strength",
     "Оқшау әлсіздік"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Непроизвольная поза описывает гиперкинез, а не простую потерю силы.",
     "That option does not follow from the record. An involuntary posture describes hyperkinesia rather than loss of strength.",
     "Бұл нұсқа жазбадан шықпайды. Еріксіз қалып әлсіздік емес, гиперкинезді сипаттайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "context",
  "title": [
   "Пусковой момент",
   "Trigger",
   "Түрткі"
  ],
  "newData": [
   "Описано внезапное вставание, иногда испуг; сознание сохранено.",
   "Sudden rising was a trigger; sometimes startle was, and awareness was preserved.",
   "Кенет тұру, кейде шошу түрткі болды; сана сақталған."
  ],
  "mechanism": [
   "Именно начало быстрого действия, а не накопленная нагрузка выделяет кинезигенный компонент.",
   "Movement initiation, not cumulative exertion, highlights the kinesigenic component.",
   "Қозғалыс басталуы ұзақ жүктемеден бөлек кинезигендік бөлікті көрсетеді."
  ],
  "task": [
   "Что важнее в анамнезе?",
   "What matters most in the history?",
   "Анамнезде қандай дерек маңызды?"
  ],
  "options": [
   [
    "alternative",
    [
     "Связь исключительно с длительной нагрузкой",
     "Link solely to prolonged exercise",
     "Тек ұзақ жүктемемен байланысты"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Именно начало быстрого действия, а не накопленная нагрузка выделяет кинезигенный компонент.",
     "Compare with the key observation: Movement initiation, not cumulative exertion, highlights the kinesigenic component.",
     "Негізгі бақылаумен салыстырыңыз: Қозғалыс басталуы ұзақ жүктемеден бөлек кинезигендік бөлікті көрсетеді."
    ]
   ],
   [
    "overreach",
    [
     "Постоянная потеря сознания",
     "Consistent loss of awareness",
     "Тұрақты ес жоғалуы"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Именно начало быстрого действия, а не накопленная нагрузка выделяет кинезигенный компонент.",
     "That option does not follow from the record. Movement initiation, not cumulative exertion, highlights the kinesigenic component.",
     "Бұл нұсқа жазбадан шықпайды. Қозғалыс басталуы ұзақ жүктемеден бөлек кинезигендік бөлікті көрсетеді."
    ]
   ],
   [
    "evidence",
    [
     "Связь с началом движения",
     "Link to movement onset",
     "Қимыл басталуымен байланыс"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Именно начало быстрого действия, а не накопленная нагрузка выделяет кинезигенный компонент.",
     "Movement initiation, not cumulative exertion, highlights the kinesigenic component.",
     "Қозғалыс басталуы ұзақ жүктемеден бөлек кинезигендік бөлікті көрсетеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Короткая проба",
   "Brief event",
   "Қысқа оқиға"
  ],
  "newData": [
   "Эпизоды краткие, с поворотом головы и временным затруднением речи.",
   "Spells are brief, with head turning and transient speech difficulty.",
   "Эпизод қысқа, бас бұрылады және сөйлеу уақытша қиындайды."
  ],
  "mechanism": [
   "Речевое затруднение не тождественно утрате сознания.",
   "Speech difficulty is not equivalent to loss of awareness.",
   "Сөйлеу қиындауы естен танумен бірдей емес."
  ],
  "task": [
   "Какой вывод поддерживает осмотр?",
   "What interpretation is supported by the examination?",
   "Тексеру қандай түсіндірмені қолдайды?"
  ],
  "options": [
   [
    "alternative",
    [
     "Считать речевую паузу обязательным обмороком",
     "Treat a speech interruption as fainting",
     "Сөйлеу үзілуін естен тану санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Речевое затруднение не тождественно утрате сознания.",
     "Compare with the key observation: Speech difficulty is not equivalent to loss of awareness.",
     "Негізгі бақылаумен салыстырыңыз: Сөйлеу қиындауы естен танумен бірдей емес."
    ]
   ],
   [
    "overreach",
    [
     "Из краткости вывести постоянный дефицит",
     "Infer a permanent deficit from brevity",
     "Қысқалықтан тұрақты тапшылық шығару"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Речевое затруднение не тождественно утрате сознания.",
     "That option does not follow from the record. Speech difficulty is not equivalent to loss of awareness.",
     "Бұл нұсқа жазбадан шықпайды. Сөйлеу қиындауы естен танумен бірдей емес."
    ]
   ],
   [
    "evidence",
    [
     "Учитывать позу, время и сознание отдельно",
     "Track posture, duration and awareness separately",
     "Қалыпты, уақытты және сананы бөлек бағалау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Речевое затруднение не тождественно утрате сознания.",
     "Speech difficulty is not equivalent to loss of awareness.",
     "Сөйлеу қиындауы естен танумен бірдей емес."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "comparison",
  "title": [
   "ЭЭГ и МРТ",
   "EEG and MRI",
   "ЭЭГ және МРТ"
  ],
  "newData": [
   "Суточная видео-ЭЭГ и МРТ мозга описаны как нормальные.",
   "Twenty-four-hour video-EEG and brain MRI were reported as normal.",
   "Тәуліктік бейне-ЭЭГ және ми МРТ қалыпты деп сипатталған."
  ],
  "mechanism": [
   "Нормальная запись не исключает все эпизодические болезни и не заменяет описание провокатора.",
   "A normal recording does not exclude every episodic disorder or replace trigger history.",
   "Қалыпты жазба барлық эпизодтық ауруды жоққа шығармайды және түрткі анамнезін алмастырмайды."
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
     "Отбросить симптомы из-за нормальной МРТ",
     "Dismiss symptoms because MRI is normal",
     "МРТ қалыпты болғандықтан белгілерді елемеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Нормальная запись не исключает все эпизодические болезни и не заменяет описание провокатора.",
     "Compare with the key observation: A normal recording does not exclude every episodic disorder or replace trigger history.",
     "Негізгі бақылаумен салыстырыңыз: Қалыпты жазба барлық эпизодтық ауруды жоққа шығармайды және түрткі анамнезін алмастырмайды."
    ]
   ],
   [
    "evidence",
    [
     "Оценить тесты вместе с клиническим фенотипом",
     "Weigh tests together with the phenotype",
     "Сынамаларды клиникалық белгімен бірге қарау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Нормальная запись не исключает все эпизодические болезни и не заменяет описание провокатора.",
     "A normal recording does not exclude every episodic disorder or replace trigger history.",
     "Қалыпты жазба барлық эпизодтық ауруды жоққа шығармайды және түрткі анамнезін алмастырмайды."
    ]
   ],
   [
    "overreach",
    [
     "Считать ЭЭГ доказавшей эпилепсию",
     "Read the EEG as proof of epilepsy",
     "ЭЭГ эпилепсияны дәлелдеді деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Нормальная запись не исключает все эпизодические болезни и не заменяет описание провокатора.",
     "That option does not follow from the record. A normal recording does not exclude every episodic disorder or replace trigger history.",
     "Бұл нұсқа жазбадан шықпайды. Қалыпты жазба барлық эпизодтық ауруды жоққа шығармайды және түрткі анамнезін алмастырмайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Уровень механизма",
   "Mechanistic level",
   "Механизм деңгейі"
  ],
  "newData": [
   "В работе найден вариант PRRT2; клиническая форма соответствует кинезигенной дискинезии.",
   "The report found a PRRT2 variant alongside a kinesigenic dyskinesia phenotype.",
   "Мақалада PRRT2 нұсқасы табылған; клиникалық белгі кинезигендік дискинезияға сай."
  ],
  "mechanism": [
   "Механизм связывают с нестабильной регуляцией нейронных сетей движения, а не утратой функции одной мышцы.",
   "The mechanism concerns unstable motor network control, not loss of one muscle’s function.",
   "Механизм бір бұлшық еттің жоғалуынан емес, қимыл желісінің тұрақсыз реттелуінен."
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
     "Разрыв сухожилия как объяснение всех признаков",
     "A tendon tear explaining all features",
     "Барлық белгіні сіңір үзілуімен түсіндіру"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Механизм связывают с нестабильной регуляцией нейронных сетей движения, а не утратой функции одной мышцы.",
     "Compare with the key observation: The mechanism concerns unstable motor network control, not loss of one muscle’s function.",
     "Негізгі бақылаумен салыстырыңыз: Механизм бір бұлшық еттің жоғалуынан емес, қимыл желісінің тұрақсыз реттелуінен."
    ]
   ],
   [
    "evidence",
    [
     "Временное нарушение сетевого контроля движения",
     "Transient disruption of motor network control",
     "Қимыл желісі реттелуінің қысқа бұзылысы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Механизм связывают с нестабильной регуляцией нейронных сетей движения, а не утратой функции одной мышцы.",
     "The mechanism concerns unstable motor network control, not loss of one muscle’s function.",
     "Механизм бір бұлшық еттің жоғалуынан емес, қимыл желісінің тұрақсыз реттелуінен."
    ]
   ],
   [
    "overreach",
    [
     "Доказанное повреждение одного ядра",
     "Proven lesion of one nucleus",
     "Бір ядроның дәлелденген зақымы"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Механизм связывают с нестабильной регуляцией нейронных сетей движения, а не утратой функции одной мышцы.",
     "That option does not follow from the record. The mechanism concerns unstable motor network control, not loss of one muscle’s function.",
     "Бұл нұсқа жазбадан шықпайды. Механизм бір бұлшық еттің жоғалуынан емес, қимыл желісінің тұрақсыз реттелуінен."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "limits",
  "title": [
   "Границы генетического вывода",
   "Genetic limits",
   "Гендік қорытынды шегі"
  ],
  "newData": [
   "Авторы описывают два случая, здесь рассмотрен первый.",
   "The authors report two cases; this vignette examines the first.",
   "Авторлар екі жағдай келтіреді; мұнда біріншісі қаралады."
  ],
  "mechanism": [
   "Два наблюдения не устанавливают свойства всех носителей и не заменяют оценку варианта.",
   "Two observations do not establish the phenotype of every carrier or replace variant assessment.",
   "Екі бақылау барлық тасымалдаушының белгісін көрсетпейді және нұсқаны бағалауды алмастырмайды."
  ],
  "task": [
   "Какую границу вывода указать в разборе?",
   "What limit should the final review state?",
   "Соңғы талдауда қандай шектеуді көрсету керек?"
  ],
  "options": [
   [
    "evidence",
    [
     "Ограничить вывод этим наблюдением",
     "Limit the inference to this observation",
     "Қорытындыны осы бақылаумен шектеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Два наблюдения не устанавливают свойства всех носителей и не заменяют оценку варианта.",
     "Two observations do not establish the phenotype of every carrier or replace variant assessment.",
     "Екі бақылау барлық тасымалдаушының белгісін көрсетпейді және нұсқаны бағалауды алмастырмайды."
    ]
   ],
   [
    "alternative",
    [
     "Считать носителей одинаковыми",
     "Assume all carriers are alike",
     "Барлық тасымалдаушыны бірдей санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Два наблюдения не устанавливают свойства всех носителей и не заменяют оценку варианта.",
     "Compare with the key observation: Two observations do not establish the phenotype of every carrier or replace variant assessment.",
     "Негізгі бақылаумен салыстырыңыз: Екі бақылау барлық тасымалдаушының белгісін көрсетпейді және нұсқаны бағалауды алмастырмайды."
    ]
   ],
   [
    "overreach",
    [
     "Определить распространённость по двум людям",
     "Estimate prevalence from two people",
     "Таралуды екі адамнан есептеу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Два наблюдения не устанавливают свойства всех носителей и не заменяют оценку варианта.",
     "That option does not follow from the record. Two observations do not establish the phenotype of every carrier or replace variant assessment.",
     "Бұл нұсқа жазбадан шықпайды. Екі бақылау барлық тасымалдаушының белгісін көрсетпейді және нұсқаны бағалауды алмастырмайды."
    ]
   ]
  ],
  "correct": 0
 }
] as const;

export function m12R42(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m12R42Id,moduleId:12,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-12-"+m12R42Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
