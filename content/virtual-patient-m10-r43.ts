import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m10R43Id = "vp42plus-m10-02";
const meta = {
 "title": [
  "Трудно посмотреть вверх",
  "Difficulty looking up",
  "Жоғары қарау қиындады"
 ],
 "opening": [
  "Шестнадцатилетний пациент несколько недель замечает двоение и затруднение, когда пытается прочитать верхнюю строку на доске.",
  "A fictional 16-year-old has noticed double vision and difficulty reading the top line on the board over several weeks.",
  "Ойдан шығарылған 16 жастағы жасөспірім бірнеше аптадан бері тақтаның жоғарғы жолын оқығанда көзі қос көріп, жоғары қарауға қиналады."
 ],
 "profile": [
  "Вымышленный пациент, 16 лет",
  "Fictional 16-year-old patient",
  "Ойдан шығарылған 16 жастағы пациент"
 ],
 "summary": [
  "Сочетание пареза взора вверх и диссоциации реакций зрачка помогает локализовать дисфункцию в дорсальном среднем мозге.",
  "Impaired upgaze together with light-near pupillary dissociation supports localization to the dorsal midbrain.",
  "Жоғары қараудың шектелуі мен қарашықтың жарыққа және жақынға бөлек жауабы дорсалдық ортаңғы миды нұсқайды."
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
 "citation": "Hoehn et al. (2017), Children with dorsal midbrain syndrome as a result of pineal tumors. DOI 10.1016/j.jaapos.2016.09.024",
 "href": "https://pubmed.ncbi.nlm.nih.gov/28069468/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Направление жалобы",
   "Direction of symptoms",
   "Шағым бағыты"
  ],
  "situation": [
   "Двоение зависит от того, куда пациент пытается смотреть.",
   "Diplopia depends on where the patient looks.",
   "Қос көріну пациенттің қайда қарағанына байланысты."
  ],
  "newData": [
   "При чтении нижней строки симптомы слабее, чем при взгляде вверх.",
   "Symptoms are milder reading the lower line than looking up.",
   "Төменгі жолды оқығанда белгі жоғары қарағаннан әлсіз."
  ],
  "task": [
   "Какая деталь поможет выбрать пробу?",
   "Which feature helps choose the examination task?",
   "Тексеру сынамасын таңдауға қай белгі көмектеседі?"
  ],
  "mechanism": [
   "Зависимость от направления указывает, что исследовать нужно разные оси взора, не только остроту.",
   "Direction dependence calls for testing different gaze axes, not acuity alone.",
   "Бағытқа тәуелділік тек көру өткірлігін емес, көзқарас осьтерін тексеруді талап етеді."
  ],
  "options": [
   [
    "b",
    [
     "Симптом одинаков при всяком направлении",
     "Symptoms are identical in every direction",
     "Барлық бағытта белгі бірдей"
    ],
    [
     "Пациент прямо различает два направления.",
     "The patient reports a directional difference.",
     "Пациент екі бағыттың айырмасын айтты."
    ],
    [
     "Что отличает этот вариант: Пациент прямо различает два направления.",
     "What distinguishes this choice: The patient reports a directional difference.",
     "Бұл нұсқаның айырмасы: Пациент екі бағыттың айырмасын айтты."
    ]
   ],
   [
    "c",
    [
     "Жалоба касается только слуха",
     "The complaint is exclusively auditory",
     "Шағым тек естуге қатысты"
    ],
    [
     "Жалоба относится к зрительному движению.",
     "The complaint concerns eye movements.",
     "Шағым көз қозғалысына байланысты."
    ],
    [
     "Что отличает этот вариант: Жалоба относится к зрительному движению.",
     "What distinguishes this choice: The complaint concerns eye movements.",
     "Бұл нұсқаның айырмасы: Шағым көз қозғалысына байланысты."
    ]
   ],
   [
    "a",
    [
     "Симптом выражен при попытке взгляда вверх",
     "Symptoms are greater during attempted upgaze",
     "Жоғары қарауға тырысқанда белгі айқын"
    ],
    [
     "При чтении нижней строки симптомы слабее, чем при взгляде вверх.",
     "Symptoms are milder reading the lower line than looking up.",
     "Төменгі жолды оқығанда белгі жоғары қарағаннан әлсіз."
    ],
    [
     "Зависимость от направления указывает, что исследовать нужно разные оси взора, не только остроту.",
     "Direction dependence calls for testing different gaze axes, not acuity alone.",
     "Бағытқа тәуелділік тек көру өткірлігін емес, көзқарас осьтерін тексеруді талап етеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Совместное движение глаз",
   "Conjugate eye movements",
   "Көздердің бірлескен қимылы"
  ],
  "situation": [
   "Пациент следит за мишенью в нескольких направлениях.",
   "He follows a target in several directions.",
   "Пациент нысананы бірнеше бағытта бақылайды."
  ],
  "newData": [
   "Подъём обоих глаз ограничен, горизонтальные движения сохранены.",
   "Elevation is limited in both eyes, while horizontal movements are preserved.",
   "Екі көздің жоғары қозғалысы шектеулі, көлденең қимыл сақталған."
  ],
  "task": [
   "Что сильнее всего выделяет наблюдение?",
   "What is the key contrast?",
   "Бақылауда басты айырма қандай?"
  ],
  "mechanism": [
   "Ограничение сопряжённого вертикального движения отделяет эту находку от полной неподвижности одного глаза.",
   "A limitation of conjugate vertical gaze differs from global immobility of one eye.",
   "Екі көздің бірлескен тік қозғалысының шектелуі бір көздің толық қимылсыздығынан өзгеше."
  ],
  "options": [
   [
    "b",
    [
     "Полная неподвижность одного глаза",
     "Complete immobility of one eye",
     "Бір көздің толық қимылсыздығы"
    ],
    [
     "Оба глаза двигаются по горизонтали.",
     "Both eyes move horizontally.",
     "Екі көз де көлденең қозғалады."
    ],
    [
     "Что отличает этот вариант: Оба глаза двигаются по горизонтали.",
     "What distinguishes this choice: Both eyes move horizontally.",
     "Бұл нұсқаның айырмасы: Екі көз де көлденең қозғалады."
    ]
   ],
   [
    "a",
    [
     "Выборочный дефицит вертикального взора",
     "Selective vertical gaze deficit",
     "Тік көзқарастың таңдамалы тапшылығы"
    ],
    [
     "Подъём обоих глаз ограничен, горизонтальные движения сохранены.",
     "Elevation is limited in both eyes, while horizontal movements are preserved.",
     "Екі көздің жоғары қозғалысы шектеулі, көлденең қимыл сақталған."
    ],
    [
     "Ограничение сопряжённого вертикального движения отделяет эту находку от полной неподвижности одного глаза.",
     "A limitation of conjugate vertical gaze differs from global immobility of one eye.",
     "Екі көздің бірлескен тік қозғалысының шектелуі бір көздің толық қимылсыздығынан өзгеше."
    ]
   ],
   [
    "c",
    [
     "Сохранённый взгляд вверх с изолированной потерей абдукции",
     "Preserved upgaze with isolated abduction loss",
     "Жоғары қарау сақталып, сыртқа бұрылу жоғалған"
    ],
    [
     "Именно подъём ограничен, а горизонталь сохранена.",
     "Elevation, not horizontal movement, is limited.",
     "Көлденең емес, жоғары қозғалыс шектелген."
    ],
    [
     "Что отличает этот вариант: Именно подъём ограничен, а горизонталь сохранена.",
     "What distinguishes this choice: Elevation, not horizontal movement, is limited.",
     "Бұл нұсқаның айырмасы: Көлденең емес, жоғары қозғалыс шектелген."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "local",
  "title": [
   "Две реакции зрачка",
   "Two pupillary responses",
   "Қарашықтың екі жауабы"
  ],
  "situation": [
   "Реакцию на свет сравнили с реакцией на перевод взгляда вблизи.",
   "Responses to light and to near fixation were compared.",
   "Жарық пен жақын нысанаға қарағандағы жауап салыстырылды."
  ],
  "newData": [
   "Оба зрачка слабо сужаются на свет, но заметно сужаются при приближении мишени.",
   "Both pupils constrict poorly to light but clearly during near fixation.",
   "Екі қарашық жарықта нашар, ал жақын нысанаға қарағанда айқын тарылады."
  ],
  "task": [
   "Как классифицировать результат?",
   "How should the pattern be classified?",
   "Бұл үлгі қалай аталады?"
  ],
  "mechanism": [
   "Сохранение ближней реакции при слабом световом ответе демонстрирует диссоциацию двух входов.",
   "A preserved near response with a weak light response demonstrates dissociation between the inputs.",
   "Жарық жауабы әлсіз, ал жақын жауабы сақталса, екі кірістің диссоциациясы көрінеді."
  ],
  "options": [
   [
    "c",
    [
     "Одинаковая реакция на обе пробы",
     "Identical responses to both tests",
     "Екі сынамаға бірдей жауап"
    ],
    [
     "Результаты проб различаются.",
     "The test results differ.",
     "Екі сынама нәтижесі әртүрлі."
    ],
    [
     "Что отличает этот вариант: Результаты проб различаются.",
     "What distinguishes this choice: The test results differ.",
     "Бұл нұсқаның айырмасы: Екі сынама нәтижесі әртүрлі."
    ]
   ],
   [
    "b",
    [
     "Полная утрата возможности сужения",
     "Complete inability to constrict",
     "Қарашықтың мүлде тарыла алмауы"
    ],
    [
     "При взгляде вблизи сужение сохранено.",
     "The pupils still constrict at near.",
     "Жақынға қарағанда тарылу сақталған."
    ],
    [
     "Что отличает этот вариант: При взгляде вблизи сужение сохранено.",
     "What distinguishes this choice: The pupils still constrict at near.",
     "Бұл нұсқаның айырмасы: Жақынға қарағанда тарылу сақталған."
    ]
   ],
   [
    "a",
    [
     "Свето-ближняя диссоциация",
     "Light-near dissociation",
     "Жарық пен жақын жауап диссоциациясы"
    ],
    [
     "Оба зрачка слабо сужаются на свет, но заметно сужаются при приближении мишени.",
     "Both pupils constrict poorly to light but clearly during near fixation.",
     "Екі қарашық жарықта нашар, ал жақын нысанаға қарағанда айқын тарылады."
    ],
    [
     "Сохранение ближней реакции при слабом световом ответе демонстрирует диссоциацию двух входов.",
     "A preserved near response with a weak light response demonstrates dissociation between the inputs.",
     "Жарық жауабы әлсіз, ал жақын жауабы сақталса, екі кірістің диссоциациясы көрінеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "compare",
  "title": [
   "Объединить признаки",
   "Combining the signs",
   "Белгілерді біріктіру"
  ],
  "situation": [
   "Пробу взгляда и два ответа зрачка рассматривают совместно.",
   "Gaze and the two pupil responses are considered together.",
   "Көзқарас пен қарашықтың екі жауабы бірге қаралады."
  ],
  "newData": [
   "Оба глаза ограничены вверх; световая реакция слабее ближней.",
   "Upgaze is limited bilaterally; the light response is weaker than the near response.",
   "Екі көздің жоғары қозғалысы шектеулі; жарық жауабы жақын жауаптан әлсіз."
  ],
  "task": [
   "Какой уровень наиболее экономно связывает результаты?",
   "Which level best integrates the findings?",
   "Нәтижелерді қай деңгей жақсы байланыстырады?"
  ],
  "mechanism": [
   "Дорсальный средний мозг содержит соседние сети вертикального взора и светового рефлекса.",
   "Vertical gaze and light reflex networks lie close together in the dorsal midbrain.",
   "Дорсалдық ортаңғы мида тік көзқарас пен жарық рефлексінің желілері жақын орналасқан."
  ],
  "options": [
   [
    "a",
    [
     "Дорсальная область среднего мозга",
     "Dorsal midbrain region",
     "Ортаңғы мидың дорсалдық бөлігі"
    ],
    [
     "Оба глаза ограничены вверх; световая реакция слабее ближней.",
     "Upgaze is limited bilaterally; the light response is weaker than the near response.",
     "Екі көздің жоғары қозғалысы шектеулі; жарық жауабы жақын жауаптан әлсіз."
    ],
    [
     "Дорсальный средний мозг содержит соседние сети вертикального взора и светового рефлекса.",
     "Vertical gaze and light reflex networks lie close together in the dorsal midbrain.",
     "Дорсалдық ортаңғы мида тік көзқарас пен жарық рефлексінің желілері жақын орналасқан."
    ]
   ],
   [
    "c",
    [
     "Изолированная сетчатка одного глаза",
     "An isolated retinal lesion in one eye",
     "Бір көз торқабығының жеке зақымы"
    ],
    [
     "Она не объединяет сопряжённый парез взора и сохранённое сужение вблизи.",
     "It does not integrate conjugate gaze paresis with preserved near constriction.",
     "Ол екі көз қозғалысының шектелуі мен жақынға жауапты біріктірмейді."
    ],
    [
     "Что отличает этот вариант: Она не объединяет сопряжённый парез взора и сохранённое сужение вблизи.",
     "What distinguishes this choice: It does not integrate conjugate gaze paresis with preserved near constriction.",
     "Бұл нұсқаның айырмасы: Ол екі көз қозғалысының шектелуі мен жақынға жауапты біріктірмейді."
    ]
   ],
   [
    "b",
    [
     "Одна наружная прямая мышца",
     "A single lateral rectus muscle",
     "Бір сыртқы тік бұлшықет"
    ],
    [
     "Она не объясняет двусторонний вертикальный и зрачковый паттерн.",
     "It cannot explain bilateral vertical and pupillary signs.",
     "Ол екіжақты тік қозғалыс пен қарашық белгілерін түсіндірмейді."
    ],
    [
     "Что отличает этот вариант: Она не объясняет двусторонний вертикальный и зрачковый паттерн.",
     "What distinguishes this choice: It cannot explain bilateral vertical and pupillary signs.",
     "Бұл нұсқаның айырмасы: Ол екіжақты тік қозғалыс пен қарашық белгілерін түсіндірмейді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Сопоставление с МРТ",
   "Comparing with MRI",
   "МРТ-мен салыстыру"
  ],
  "situation": [
   "Отчёт визуализации добавляют после клинической локализации.",
   "Imaging is reviewed after clinical localization.",
   "МРТ нәтижесі клиникалық орналасудан кейін қаралды."
  ],
  "newData": [
   "В области эпифиза видна масса с давлением на дорсальный средний мозг.",
   "A pineal-region mass is seen pressing on the dorsal midbrain.",
   "Эпифиз аймағындағы түзілім дорсалдық ортаңғы миға қысым түсіреді."
  ],
  "task": [
   "Какую связь устанавливает сопоставление?",
   "What does correlation establish?",
   "Салыстыру қандай байланыс береді?"
  ],
  "mechanism": [
   "Снимок указывает соседний структурный субстрат, согласующийся с локализацией; тканевой тип требует других данных.",
   "Imaging identifies a nearby structural correlate; tissue type requires other evidence.",
   "Сурет сол аймаққа сәйкес құрылымдық негізді көрсетеді; тін түріне басқа дәлел қажет."
  ],
  "options": [
   [
    "c",
    [
     "Положение образования не имеет отношения к симптомам",
     "Mass location is irrelevant to symptoms",
     "Түзілім орны белгілерге қатыссыз"
    ],
    [
     "Сдавливается область, предсказанная осмотром.",
     "Compression affects the region predicted by exam.",
     "Қысым тексеру нұсқаған аймаққа түседі."
    ],
    [
     "Что отличает этот вариант: Сдавливается область, предсказанная осмотром.",
     "What distinguishes this choice: Compression affects the region predicted by exam.",
     "Бұл нұсқаның айырмасы: Қысым тексеру нұсқаған аймаққа түседі."
    ]
   ],
   [
    "a",
    [
     "Структура на снимке согласуется с клиническим уровнем",
     "Imaged structure fits clinical localization",
     "Суреттегі құрылым клиникалық деңгейге сай"
    ],
    [
     "В области эпифиза видна масса с давлением на дорсальный средний мозг.",
     "A pineal-region mass is seen pressing on the dorsal midbrain.",
     "Эпифиз аймағындағы түзілім дорсалдық ортаңғы миға қысым түсіреді."
    ],
    [
     "Снимок указывает соседний структурный субстрат, согласующийся с локализацией; тканевой тип требует других данных.",
     "Imaging identifies a nearby structural correlate; tissue type requires other evidence.",
     "Сурет сол аймаққа сәйкес құрылымдық негізді көрсетеді; тін түріне басқа дәлел қажет."
    ]
   ],
   [
    "b",
    [
     "Снимок уже устанавливает точный подтип ткани",
     "MRI already proves the exact tissue subtype",
     "МРТ тіннің нақты түрін бірден дәлелдейді"
    ],
    [
     "Описаны размеры и расположение, не микроскопический тип.",
     "Location and mass effect are shown, not microscopic subtype.",
     "Микроскопиялық түрі емес, орналасуы мен қысымы көрінеді."
    ],
    [
     "Что отличает этот вариант: Описаны размеры и расположение, не микроскопический тип.",
     "What distinguishes this choice: Location and mass effect are shown, not microscopic subtype.",
     "Бұл нұсқаның айырмасы: Микроскопиялық түрі емес, орналасуы мен қысымы көрінеді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "synthesis",
  "title": [
   "Уровень и причина",
   "Level versus cause",
   "Деңгей мен себеп"
  ],
  "situation": [
   "В карте раздельно формулируют синдром и его вероятный структурный механизм.",
   "The chart distinguishes the syndrome from its probable structural cause.",
   "Карта синдром мен оның ықтимал құрылымдық себебін бөлек жазады."
  ],
  "newData": [
   "Задний средний мозг согласуется с комбинацией движения глаз, зрачков и находки на МРТ.",
   "The dorsal midbrain links the gaze, pupil and imaging findings.",
   "Ортаңғы мидың дорсалдық бөлігі көз қимылы, қарашық және МРТ белгілерін байланыстырады."
  ],
  "task": [
   "Что допустимо заключить без гистологии?",
   "What can be concluded without histology?",
   "Гистологиясыз қандай қорытынды жасауға болады?"
  ],
  "mechanism": [
   "Синдром дорсального среднего мозга — клиническая локализация; происхождение массы по одному осмотру не определяется.",
   "Dorsal midbrain syndrome is a clinical localization; mass pathology is not determined by examination alone.",
   "Дорсалдық ортаңғы ми синдромы — клиникалық орналасу; түзілімнің тегі тек тексерумен анықталмайды."
  ],
  "options": [
   [
    "a",
    [
     "Локализован синдром, а подтип образования не установлен",
     "Syndrome localized; mass subtype remains unknown",
     "Синдром орны анықталды, түзілім түрі белгісіз"
    ],
    [
     "Задний средний мозг согласуется с комбинацией движения глаз, зрачков и находки на МРТ.",
     "The dorsal midbrain links the gaze, pupil and imaging findings.",
     "Ортаңғы мидың дорсалдық бөлігі көз қимылы, қарашық және МРТ белгілерін байланыстырады."
    ],
    [
     "Синдром дорсального среднего мозга — клиническая локализация; происхождение массы по одному осмотру не определяется.",
     "Dorsal midbrain syndrome is a clinical localization; mass pathology is not determined by examination alone.",
     "Дорсалдық ортаңғы ми синдромы — клиникалық орналасу; түзілімнің тегі тек тексерумен анықталмайды."
    ]
   ],
   [
    "b",
    [
     "Выявлена одна неизбежная причина у всех пациентов",
     "One inevitable cause is established for every patient",
     "Барлық пациентке бір міндетті себеп анықталды"
    ],
    [
     "Один и тот же синдром имеет разные причины.",
     "The syndrome has multiple possible causes.",
     "Бұл синдромның бірнеше себебі бар."
    ],
    [
     "Что отличает этот вариант: Один и тот же синдром имеет разные причины.",
     "What distinguishes this choice: The syndrome has multiple possible causes.",
     "Бұл нұсқаның айырмасы: Бұл синдромның бірнеше себебі бар."
    ]
   ],
   [
    "c",
    [
     "Объективного дефицита не показано",
     "No objective deficit was found",
     "Объективті тапшылық көрсетілмеді"
    ],
    [
     "Описаны конкретные нарушения движения и реакций зрачка.",
     "Specific gaze and pupil findings were documented.",
     "Көз қимылы мен қарашықтың нақты өзгерістері жазылған."
    ],
    [
     "Что отличает этот вариант: Описаны конкретные нарушения движения и реакций зрачка.",
     "What distinguishes this choice: Specific gaze and pupil findings were documented.",
     "Бұл нұсқаның айырмасы: Көз қимылы мен қарашықтың нақты өзгерістері жазылған."
    ]
   ]
  ],
  "correct": 0
 }
] as const;
export function m10R43(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m10R43Id,moduleId:10,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-10-"+m10R43Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
