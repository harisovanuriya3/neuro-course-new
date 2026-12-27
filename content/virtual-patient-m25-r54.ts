import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m25R54Id = "vp42plus-m25-06";
const meta = {
 "title": [
  "Рука может, но редко участвует",
  "The arm can act, but rarely does",
  "Қол қимылдай алады, бірақ сирек қатысады"
 ],
 "opening": [
  "Через полтора года после черепно-мозговой травмы мужчина способен поднять лёгкую кружку левой рукой на осмотре, но дома почти всегда подставляет правую.",
  "A fictional man can lift a light cup with his left hand in clinic 18 months after brain injury, but nearly always uses the right at home.",
  "Ойдан шығарылған ер адам бас-ми жарақатынан 18 ай өткенде тексеруде сол қолымен жеңіл кесені көтереді, бірақ үйде көбіне оң қолын қолданады."
 ],
 "profile": [
  "Вымышленный пациент, 43 года",
  "Fictional 43-year-old man",
  "Ойдан шығарылған 43 жастағы ер адам"
 ],
 "summary": [
  "Способность выполнить действие и привычное использование руки — разные результаты. Разрыв между ними совместим с выученным неиспользованием, но также имеет другие причины.",
  "Capacity and spontaneous arm use are distinct outcomes. A gap is compatible with learned nonuse but does not establish its cause by itself.",
  "Қимылды жасай алу мен қолды өздігінен қолдану — бөлек нәтиже. Айырма үйреншікті қолданбауға сай болуы мүмкін, бірақ себебін жалғыз өзі анықтамайды."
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
 "citation": "Shaw et al. (2005), Constraint-induced movement therapy for recovery of upper-limb function following traumatic brain injury",
 "href": "https://pubmed.ncbi.nlm.nih.gov/16680614/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Кабинет и дом",
   "Clinic and home",
   "Кабинет пен үй"
  ],
  "situation": [
   "Пациенту дали знакомый предмет при осмотре.",
   "The patient receives a familiar object in clinic.",
   "Тексеруде пациентке таныс зат берілді."
  ],
  "newData": [
   "С подсказкой он берёт кружку левой рукой; дома предпочитает правую.",
   "He lifts the cup left-handed when cued but favors the right at home.",
   "Нұсқағанда кесені сол қолымен ұстайды, ал үйде оң қолын таңдайды."
  ],
  "task": [
   "Какой разрыв необходимо измерить?",
   "Which gap should be measured?",
   "Қай айырманы өлшеу қажет?"
  ],
  "mechanism": [
   "Выполнение по инструкции показывает резерв функции, но не частоту самостоятельного применения.",
   "Instructed performance shows available ability, not frequency of spontaneous use.",
   "Нұсқаумен орындау қолжетімді қабілетті көрсетеді, бірақ өздігінен қолдану жиілігін емес."
  ],
  "options": [
   [
    "c",
    [
     "Между двумя измерениями активной силы",
     "Between two direct strength measurements",
     "Екі тікелей күш өлшемінің айырмасы"
    ],
    [
     "Домашний отчёт измеряет выбор руки, а не силу.",
     "Home report measures arm choice, not force.",
     "Үй дерегі күшті емес, қол таңдауын көрсетеді."
    ],
    [
     "Что отличает этот вариант: Домашний отчёт измеряет выбор руки, а не силу.",
     "What distinguishes this choice: Home report measures arm choice, not force.",
     "Бұл нұсқаның айырмасы: Үй дерегі күшті емес, қол таңдауын көрсетеді."
    ]
   ],
   [
    "b",
    [
     "Между остротой зрения и цветом кружки",
     "Between visual acuity and cup color",
     "Көру өткірлігі мен кесе түсінің айырмасы"
    ],
    [
     "История касается использования руки в разных условиях.",
     "The distinction concerns arm use across settings.",
     "Анамнез қолды әр ортада қолдануға қатысты."
    ],
    [
     "Что отличает этот вариант: История касается использования руки в разных условиях.",
     "What distinguishes this choice: The distinction concerns arm use across settings.",
     "Бұл нұсқаның айырмасы: Анамнез қолды әр ортада қолдануға қатысты."
    ]
   ],
   [
    "a",
    [
     "Между способностью выполнить и спонтанным использованием",
     "Between capacity and spontaneous use",
     "Жасай алу мен өздігінен қолдану арасындағы айырма"
    ],
    [
     "С подсказкой он берёт кружку левой рукой; дома предпочитает правую.",
     "He lifts the cup left-handed when cued but favors the right at home.",
     "Нұсқағанда кесені сол қолымен ұстайды, ал үйде оң қолын таңдайды."
    ],
    [
     "Выполнение по инструкции показывает резерв функции, но не частоту самостоятельного применения.",
     "Instructed performance shows available ability, not frequency of spontaneous use.",
     "Нұсқаумен орындау қолжетімді қабілетті көрсетеді, бірақ өздігінен қолдану жиілігін емес."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Как использовать левую руку",
   "Using the left hand",
   "Сол қолды қолдану"
  ],
  "situation": [
   "Врач смотрит действие с лёгкими, а не тяжёлыми предметами.",
   "The clinician tests light rather than heavy objects.",
   "Дәрігер ауыр емес, жеңіл заттармен тексереді."
  ],
  "newData": [
   "Левой рукой можно удержать пустую кружку, но точность и скорость ниже, чем справа.",
   "The left hand holds an empty cup but is slower and less precise.",
   "Сол қол бос кесені ұстайды, бірақ оң жақтан баяу әрі дәлдігі төмен."
  ],
  "task": [
   "Почему нельзя считать руку полностью восстановленной?",
   "Why cannot arm recovery be considered complete?",
   "Қол толық қалпына келді деуге неге болмайды?"
  ],
  "mechanism": [
   "Остаточные ограничения сохраняются, даже если более лёгкое действие доступно.",
   "Residual limitations can remain despite successful completion of a simpler task.",
   "Жеңіл әрекет мүмкін болғанымен, қалдық шектеу сақталады."
  ],
  "options": [
   [
    "a",
    [
     "Есть доступная функция, но с остаточным дефицитом",
     "Some ability is available, with residual impairment",
     "Кей қабілет бар, бірақ қалдық тапшылық сақталған"
    ],
    [
     "Левой рукой можно удержать пустую кружку, но точность и скорость ниже, чем справа.",
     "The left hand holds an empty cup but is slower and less precise.",
     "Сол қол бос кесені ұстайды, бірақ оң жақтан баяу әрі дәлдігі төмен."
    ],
    [
     "Остаточные ограничения сохраняются, даже если более лёгкое действие доступно.",
     "Residual limitations can remain despite successful completion of a simpler task.",
     "Жеңіл әрекет мүмкін болғанымен, қалдық шектеу сақталады."
    ]
   ],
   [
    "c",
    [
     "Скорость и точность обеих рук одинаковы",
     "Both hands are equally quick and precise",
     "Екі қолдың жылдамдығы мен дәлдігі бірдей"
    ],
    [
     "Слева показатели хуже.",
     "Performance is poorer on the left.",
     "Сол жақ нәтиже нашар."
    ],
    [
     "Что отличает этот вариант: Слева показатели хуже.",
     "What distinguishes this choice: Performance is poorer on the left.",
     "Бұл нұсқаның айырмасы: Сол жақ нәтиже нашар."
    ]
   ],
   [
    "b",
    [
     "Слева полностью отсутствует активное движение",
     "There is no active left arm movement at all",
     "Сол қолда белсенді қимыл мүлде жоқ"
    ],
    [
     "Подъём пустой кружки состоялся.",
     "The empty cup was lifted successfully.",
     "Бос кесе көтерілген."
    ],
    [
     "Что отличает этот вариант: Подъём пустой кружки состоялся.",
     "What distinguishes this choice: The empty cup was lifted successfully.",
     "Бұл нұсқаның айырмасы: Бос кесе көтерілген."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "local",
  "title": [
   "Домашний выбор руки",
   "Hand choice at home",
   "Үйдегі қол таңдауы"
  ],
  "situation": [
   "Оценили использование рук в нескольких привычных действиях.",
   "Arm choice was observed across several familiar tasks.",
   "Бірнеше әдеттегі істе қол таңдауы бақыланды."
  ],
  "newData": [
   "При лёгких действиях пациент редко пробует левую руку даже тогда, когда может её использовать.",
   "He rarely tries the left hand in light tasks, even when he can use it.",
   "Жеңіл істе сол қолды қолдана алса да, сирек қолданып көреді."
  ],
  "task": [
   "Какой механизм становится правдоподобной гипотезой?",
   "Which mechanism becomes a plausible hypothesis?",
   "Қай механизм ықтимал болжамға айналады?"
  ],
  "mechanism": [
   "После неудачных попыток предпочтение более надёжной руки может закрепиться и пережить часть двигательного дефицита.",
   "Early failures can reinforce preference for the more reliable arm even after some motor recovery.",
   "Алғашқы сәтсіз қимылдан сенімді қолды таңдау бекіп, ішінара қалпына келуден кейін де сақталуы мүмкін."
  ],
  "options": [
   [
    "c",
    [
     "Неподвижность при каждом обращении",
     "Immobility in every setting",
     "Барлық жағдайда қимылсыздық"
    ],
    [
     "На осмотре доступно активное движение.",
     "Active movement is available in the clinic.",
     "Тексеруде белсенді қимыл бар."
    ],
    [
     "Что отличает этот вариант: На осмотре доступно активное движение.",
     "What distinguishes this choice: Active movement is available in the clinic.",
     "Бұл нұсқаның айырмасы: Тексеруде белсенді қимыл бар."
    ]
   ],
   [
    "a",
    [
     "Частично закрепившееся неиспользование",
     "Partly learned nonuse",
     "Ішінара үйреншікті қолданбау"
    ],
    [
     "При лёгких действиях пациент редко пробует левую руку даже тогда, когда может её использовать.",
     "He rarely tries the left hand in light tasks, even when he can use it.",
     "Жеңіл істе сол қолды қолдана алса да, сирек қолданып көреді."
    ],
    [
     "После неудачных попыток предпочтение более надёжной руки может закрепиться и пережить часть двигательного дефицита.",
     "Early failures can reinforce preference for the more reliable arm even after some motor recovery.",
     "Алғашқы сәтсіз қимылдан сенімді қолды таңдау бекіп, ішінара қалпына келуден кейін де сақталуы мүмкін."
    ]
   ],
   [
    "b",
    [
     "Изолированная потеря чувствительности уже доказана",
     "An isolated sensory loss is proven",
     "Оқшау сезім жоғалуы дәлелденді"
    ],
    [
     "Выбор руки сам по себе не измеряет чувствительность.",
     "Hand choice does not measure sensation itself.",
     "Қол таңдауы сезімталдықты өлшемейді."
    ],
    [
     "Что отличает этот вариант: Выбор руки сам по себе не измеряет чувствительность.",
     "What distinguishes this choice: Hand choice does not measure sensation itself.",
     "Бұл нұсқаның айырмасы: Қол таңдауы сезімталдықты өлшемейді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Два измерения после поддержки",
   "Two outcomes after supported practice",
   "Қолдаулы жаттығудан кейінгі екі нәтиже"
  ],
  "situation": [
   "В учебной истории специалист повторно измерил работу руки после курса занятий.",
   "In the scenario, a therapist reassesses arm performance after supervised practice.",
   "Оқу жағдайында маман жаттығудан кейін қол қызметін қайта бағалады."
  ],
  "newData": [
   "Скорость переноски предмета в кабинете меняется мало; дома левая рука чаще помогает в лёгких действиях.",
   "Transfer speed in clinic changes little, but the left arm more often assists in easy activities at home.",
   "Кабинетте зат тасу жылдамдығы аз өзгереді, үйде сол қол жеңіл істе жиірек қатысады."
  ],
  "task": [
   "Какое изменение прямо показано?",
   "Which change is demonstrated directly?",
   "Қай өзгеріс тікелей көрсетілген?"
  ],
  "mechanism": [
   "Повседневное участие может вырасти при небольшом изменении производительности одной лабораторной задачи.",
   "Everyday participation may improve with little change in one clinic performance task.",
   "Кабинеттегі бір тапсырма аз өзгерсе де, тұрмыстық қатысу артуы мүмкін."
  ],
  "options": [
   [
    "a",
    [
     "Чаще использует руку в проверенных бытовых действиях",
     "More frequent arm use in the observed daily tasks",
     "Бақыланған тұрмыс әрекетінде қол жиірек қолданылды"
    ],
    [
     "Скорость переноски предмета в кабинете меняется мало; дома левая рука чаще помогает в лёгких действиях.",
     "Transfer speed in clinic changes little, but the left arm more often assists in easy activities at home.",
     "Кабинетте зат тасу жылдамдығы аз өзгереді, үйде сол қол жеңіл істе жиірек қатысады."
    ],
    [
     "Повседневное участие может вырасти при небольшом изменении производительности одной лабораторной задачи.",
     "Everyday participation may improve with little change in one clinic performance task.",
     "Кабинеттегі бір тапсырма аз өзгерсе де, тұрмыстық қатысу артуы мүмкін."
    ]
   ],
   [
    "b",
    [
     "Кабинетная скорость резко выросла",
     "Clinic transfer speed rose sharply",
     "Кабинеттегі жылдамдық күрт өсті"
    ],
    [
     "По карте она изменилась мало.",
     "The chart records little change in speed.",
     "Картада жылдамдық аз өзгерген."
    ],
    [
     "Что отличает этот вариант: По карте она изменилась мало.",
     "What distinguishes this choice: The chart records little change in speed.",
     "Бұл нұсқаның айырмасы: Картада жылдамдық аз өзгерген."
    ]
   ],
   [
    "c",
    [
     "Домашнее использование не менялось",
     "Home use did not change",
     "Үйдегі қолдану өзгерген жоқ"
    ],
    [
     "Участие дома стало чаще.",
     "At-home participation increased.",
     "Үйде қатысу жиілеген."
    ],
    [
     "Что отличает этот вариант: Участие дома стало чаще.",
     "What distinguishes this choice: At-home participation increased.",
     "Бұл нұсқаның айырмасы: Үйде қатысу жиілеген."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Альтернативные объяснения",
   "Other relevant factors",
   "Басқа ықтимал ықпалдар"
  ],
  "situation": [
   "Врач спрашивает о боли, утомляемости и доступности предметов.",
   "The clinician asks about pain, fatigue and how objects are placed.",
   "Дәрігер ауырсыну, шаршау және зат орналасуын сұрайды."
  ],
  "newData": [
   "Выбор руки сильнее меняется для доступно расположенных лёгких предметов.",
   "Arm choice changes more with light objects placed within easy reach.",
   "Қол таңдауы қолжетімді жеңіл заттарда көбірек өзгереді."
  ],
  "task": [
   "Почему привычка не является единственным объяснением?",
   "Why is habit not the sole explanation?",
   "Неге әдет жалғыз түсіндіру емес?"
  ],
  "mechanism": [
   "Положение предмета и остаточная моторная стоимость влияют на спонтанный выбор наряду с научением.",
   "Object location and remaining motor effort influence choice alongside learning.",
   "Зат орны мен қалдық қимыл шығыны үйренумен қатар таңдау ықпалын өзгертеді."
  ],
  "options": [
   [
    "b",
    [
     "Одинаковый результат гарантирован в любой среде",
     "The same result is guaranteed in every setting",
     "Барлық ортада бірдей нәтиже кепілденеді"
    ],
    [
     "Разница зависит от расположения предмета.",
     "The difference varies with object placement.",
     "Айырма заттың орналасуына байланысты."
    ],
    [
     "Что отличает этот вариант: Разница зависит от расположения предмета.",
     "What distinguishes this choice: The difference varies with object placement.",
     "Бұл нұсқаның айырмасы: Айырма заттың орналасуына байланысты."
    ]
   ],
   [
    "c",
    [
     "Поведение измеряет только мышечную ткань",
     "Behavior only measures muscle tissue",
     "Мінез тек бұлшықет тінін өлшейді"
    ],
    [
     "Выбор руки отражает множество факторов.",
     "Arm choice reflects several factors.",
     "Қол таңдауы бірнеше ықпалды көрсетеді."
    ],
    [
     "Что отличает этот вариант: Выбор руки отражает множество факторов.",
     "What distinguishes this choice: Arm choice reflects several factors.",
     "Бұл нұсқаның айырмасы: Қол таңдауы бірнеше ықпалды көрсетеді."
    ]
   ],
   [
    "a",
    [
     "Использование зависит и от задачи, и от состояния",
     "Use depends on task demands and capacity too",
     "Қолдану тапсырма мен қабілетке де тәуелді"
    ],
    [
     "Выбор руки сильнее меняется для доступно расположенных лёгких предметов.",
     "Arm choice changes more with light objects placed within easy reach.",
     "Қол таңдауы қолжетімді жеңіл заттарда көбірек өзгереді."
    ],
    [
     "Положение предмета и остаточная моторная стоимость влияют на спонтанный выбор наряду с научением.",
     "Object location and remaining motor effort influence choice alongside learning.",
     "Зат орны мен қалдық қимыл шығыны үйренумен қатар таңдау ықпалын өзгертеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "synthesis",
  "title": [
   "Как сообщить результат",
   "Reporting the outcome",
   "Нәтижені қалай жазу керек?"
  ],
  "situation": [
   "В карте отдельно отмечают скорость и долю действий с участием руки.",
   "The chart reports speed and frequency of functional use separately.",
   "Картада жылдамдық пен қол қатысқан әрекет жиілігі бөлек көрсетілді."
  ],
  "newData": [
   "Спонтанное участие выросло, не доказывая полного моторного восстановления.",
   "Spontaneous use increased without proving complete motor recovery.",
   "Қолды өздігінен қолдану артты, бірақ толық қимыл қалпына келуі дәлелденбеді."
  ],
  "task": [
   "Какой вывод отвечает учебной задаче?",
   "Which conclusion answers the learning task?",
   "Қай қорытынды оқу мақсатына сай?"
  ],
  "mechanism": [
   "Привычный выбор руки пластичен, а его улучшение и степень остаточного моторного дефицита нужно измерять раздельно.",
   "Habitual arm choice can change; improvement in use should be measured separately from residual motor impairment.",
   "Әдеттегі қол таңдауы өзгере алады; қолдану жақсаруы мен қалдық қимыл тапшылығы бөлек өлшенеді."
  ],
  "options": [
   [
    "b",
    [
     "Возвращение силы полностью доказано поведением дома",
     "Home behavior proves full strength recovery",
     "Үйдегі мінез күштің толық қалпына келуін дәлелдеді"
    ],
    [
     "Эта мера не является прямым тестом силы.",
     "This measure is not a direct strength test.",
     "Бұл тікелей күш сынамасы емес."
    ],
    [
     "Что отличает этот вариант: Эта мера не является прямым тестом силы.",
     "What distinguishes this choice: This measure is not a direct strength test.",
     "Бұл нұсқаның айырмасы: Бұл тікелей күш сынамасы емес."
    ]
   ],
   [
    "a",
    [
     "Характер использования изменился без доказанной нормализации силы",
     "Use changed without proven normalization of power",
     "Күш толық қалыпқа келмесе де, қолдану сипаты өзгерген"
    ],
    [
     "Спонтанное участие выросло, не доказывая полного моторного восстановления.",
     "Spontaneous use increased without proving complete motor recovery.",
     "Қолды өздігінен қолдану артты, бірақ толық қимыл қалпына келуі дәлелденбеді."
    ],
    [
     "Привычный выбор руки пластичен, а его улучшение и степень остаточного моторного дефицита нужно измерять раздельно.",
     "Habitual arm choice can change; improvement in use should be measured separately from residual motor impairment.",
     "Әдеттегі қол таңдауы өзгере алады; қолдану жақсаруы мен қалдық қимыл тапшылығы бөлек өлшенеді."
    ]
   ],
   [
    "c",
    [
     "Результат не имеет отношения к повседневной функции",
     "This outcome is unrelated to daily function",
     "Нәтиженің тұрмыс қызметіне қатысы жоқ"
    ],
    [
     "Измерены привычные действия дома.",
     "Habitual activities at home were measured.",
     "Үйдегі әдеттегі әрекеттер өлшенген."
    ],
    [
     "Что отличает этот вариант: Измерены привычные действия дома.",
     "What distinguishes this choice: Habitual activities at home were measured.",
     "Бұл нұсқаның айырмасы: Үйдегі әдеттегі әрекеттер өлшенген."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m25R54(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m25R54Id,moduleId:25,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-25-"+m25R54Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
