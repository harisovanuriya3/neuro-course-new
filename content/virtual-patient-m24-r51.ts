import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m24R51Id = "vp42plus-m24-03";
const meta = {
 "title": [
  "Долгий сон, трудное пробуждение",
  "Long sleep, hard awakening",
  "Ұзақ ұйқы, қиын ояну"
 ],
 "opening": [
  "Двадцатипятилетней женщине нужно несколько будильников. Она остаётся сонной днём даже после длительного ночного сна.",
  "A fictional 25-year-old woman needs several alarms and remains sleepy by day after long nights of sleep.",
  "Ойдан шығарылған 25 жастағы әйел бірнеше оятқыш қояды. Ұзақ түнгі ұйқыдан кейін де күндіз ұйқышыл."
 ],
 "profile": [
  "Вымышленная пациентка, 25 лет",
  "Fictional 25-year-old woman",
  "Ойдан шығарылған 25 жастағы әйел"
 ],
 "summary": [
  "Длительность сна, скорость засыпания днём и инерция пробуждения описывают разные стороны гиперсомнолентности.",
  "Sleep duration, daytime sleep onset and sleep inertia measure different aspects of hypersomnolence.",
  "Ұйқы ұзақтығы, күндіз ұйықтап кету және ояну инерциясы артық ұйқышылдықтың бөлек қырлары."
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
 "citation": "Vernet and Arnulf (2009), Idiopathic hypersomnia with and without long sleep time. DOI 10.1093/sleep/32.6.753",
 "href": "https://pubmed.ncbi.nlm.nih.gov/19544751/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Утренняя жалоба",
   "Morning complaint",
   "Таңғы шағым"
  ],
  "situation": [
   "Пациентка говорит о сне, а не об упадке настроения.",
   "She describes sleepiness rather than just low mood.",
   "Пациент көңіл-күйді емес, ұйқышылдықты сипаттайды."
  ],
  "newData": [
   "После звука будильника долго остаётся спутанной и малоактивной.",
   "After the alarm she remains confused and sluggish for a long time.",
   "Оятқыштан кейін ұзақ уақыт мең-зең және енжар болады."
  ],
  "task": [
   "Как назвать жалобу после начала пробуждения?",
   "What best describes this period after awakening begins?",
   "Ояна бастағаннан кейінгі кезең қалай аталады?"
  ],
  "mechanism": [
   "Инерция сна — замедленный переход к полноценному бодрствованию.",
   "Sleep inertia is a delayed transition to full alertness.",
   "Ұйқы инерциясы — толық сергектікке баяу ауысу."
  ],
  "options": [
   [
    "c",
    [
     "Внезапная потеря тонуса при смехе",
     "Sudden loss of tone with laughter",
     "Күлгенде тонустың кенет жоғалуы"
    ],
    [
     "Такой эпизод не описан.",
     "No such episode is described.",
     "Ондай эпизод сипатталмаған."
    ],
    [
     "Что отличает этот вариант: Такой эпизод не описан.",
     "What distinguishes this choice: No such episode is described.",
     "Бұл нұсқаның айырмасы: Ондай эпизод сипатталмаған."
    ]
   ],
   [
    "a",
    [
     "Выраженная инерция сна",
     "Marked sleep inertia",
     "Айқын ұйқы инерциясы"
    ],
    [
     "После звука будильника долго остаётся спутанной и малоактивной.",
     "After the alarm she remains confused and sluggish for a long time.",
     "Оятқыштан кейін ұзақ уақыт мең-зең және енжар болады."
    ],
    [
     "Инерция сна — замедленный переход к полноценному бодрствованию.",
     "Sleep inertia is a delayed transition to full alertness.",
     "Ұйқы инерциясы — толық сергектікке баяу ауысу."
    ]
   ],
   [
    "b",
    [
     "Трудность вечернего засыпания",
     "Difficulty falling asleep at bedtime",
     "Кешке ұйықтап кетудің қиындауы"
    ],
    [
     "Жалоба относится к утру.",
     "The complaint concerns morning awakening.",
     "Шағым таңғы оянуға қатысты."
    ],
    [
     "Что отличает этот вариант: Жалоба относится к утру.",
     "What distinguishes this choice: The complaint concerns morning awakening.",
     "Бұл нұсқаның айырмасы: Шағым таңғы оянуға қатысты."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Сколько времени для сна",
   "Opportunity for sleep",
   "Ұйқыға қанша уақыт берілген?"
  ],
  "situation": [
   "Дневник проверили до лабораторных проб.",
   "The sleep diary was reviewed before testing.",
   "Сынамаларға дейін ұйқы күнделігі қаралды."
  ],
  "newData": [
   "Две недели пациентка имела стабильное и длительное время для сна, но сонливость сохранялась.",
   "Two weeks of stable, ample sleep opportunity did not resolve sleepiness.",
   "Екі апта бойы тұрақты әрі ұзақ ұйқы уақыты болғанымен, ұйқышылдық сақталды."
  ],
  "task": [
   "Какую альтернативу делает менее вероятной дневник?",
   "Which alternative is less likely with this diary?",
   "Күнделік қай баламаны әлсіретеді?"
  ],
  "mechanism": [
   "Данные уменьшают вероятность простого ограничения времени для сна, но не выявляют все причины сонливости.",
   "The record weakens sleep restriction as an explanation but does not resolve all causes.",
   "Дерек ұйқы уақытының жай шектелуін әлсіретеді, бірақ барлық себепті анықтамайды."
  ],
  "options": [
   [
    "a",
    [
     "Хронически недостаточная возможность поспать",
     "Chronically inadequate opportunity to sleep",
     "Ұйықтауға созылмалы түрде жетпеген уақыт"
    ],
    [
     "Две недели пациентка имела стабильное и длительное время для сна, но сонливость сохранялась.",
     "Two weeks of stable, ample sleep opportunity did not resolve sleepiness.",
     "Екі апта бойы тұрақты әрі ұзақ ұйқы уақыты болғанымен, ұйқышылдық сақталды."
    ],
    [
     "Данные уменьшают вероятность простого ограничения времени для сна, но не выявляют все причины сонливости.",
     "The record weakens sleep restriction as an explanation but does not resolve all causes.",
     "Дерек ұйқы уақытының жай шектелуін әлсіретеді, бірақ барлық себепті анықтамайды."
    ]
   ],
   [
    "b",
    [
     "Жалобы на сонливость в дневное время",
     "Daytime sleepiness complaint",
     "Күндізгі ұйқышылдық шағымы"
    ],
    [
     "Жалоба остаётся даже при длительном сне.",
     "Sleepiness persists with long sleep.",
     "Ұзақ ұйқыда да ұйқышылдық сақталады."
    ],
    [
     "Что отличает этот вариант: Жалоба остаётся даже при длительном сне.",
     "What distinguishes this choice: Sleepiness persists with long sleep.",
     "Бұл нұсқаның айырмасы: Ұзақ ұйқыда да ұйқышылдық сақталады."
    ]
   ],
   [
    "c",
    [
     "Наличие утренней инерции",
     "Presence of morning sleep inertia",
     "Таңғы ұйқы инерциясының болуы"
    ],
    [
     "Дневник не отменяет утреннюю жалобу.",
     "The diary does not negate the awakening complaint.",
     "Күнделік ояну шағымын жоққа шығармайды."
    ],
    [
     "Что отличает этот вариант: Дневник не отменяет утреннюю жалобу.",
     "What distinguishes this choice: The diary does not negate the awakening complaint.",
     "Бұл нұсқаның айырмасы: Күнделік ояну шағымын жоққа шығармайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "local",
  "title": [
   "Лабораторная ночь",
   "The overnight recording",
   "Түнгі зертханалық жазба"
  ],
  "situation": [
   "Сотрудники проверяют дыхание и привычный режим.",
   "The laboratory evaluates breathing and scheduling.",
   "Зертханада тыныс пен күн тәртібі бағаланды."
  ],
  "newData": [
   "В этой ночи не выявлено частых дыхательных событий, способных объяснить степень жалоб.",
   "This night showed no frequent respiratory events to explain the degree of sleepiness.",
   "Осы түні ұйқышылдық деңгейін түсіндіретін жиі тыныс оқиғасы табылмады."
  ],
  "task": [
   "Что означает такой ночной результат?",
   "What does this overnight finding mean?",
   "Түнгі нәтиженің мәні қандай?"
  ],
  "mechanism": [
   "Отсутствие значимых событий в эту ночь ослабляет дыхательное объяснение, но не заменяет другие проверки.",
   "The result weakens a respiratory explanation without replacing other assessment.",
   "Нәтиже тыныстық түсіндіруді әлсіретеді, бірақ басқа бағалауды алмастырмайды."
  ],
  "options": [
   [
    "b",
    [
     "Доказано, что сонливости нет",
     "Absence of sleepiness is proven",
     "Ұйқышылдық жоқ екені дәлелденді"
    ],
    [
     "Ночная дыхательная проба не измеряет весь дневной симптом.",
     "Overnight breathing does not quantify the full daytime symptom.",
     "Түнгі тыныс күндізгі белгіні толық өлшемейді."
    ],
    [
     "Что отличает этот вариант: Ночная дыхательная проба не измеряет весь дневной симптом.",
     "What distinguishes this choice: Overnight breathing does not quantify the full daytime symptom.",
     "Бұл нұсқаның айырмасы: Түнгі тыныс күндізгі белгіні толық өлшемейді."
    ]
   ],
   [
    "c",
    [
     "Измерена навсегда нормальная архитектура сна",
     "Permanently normal sleep architecture is established",
     "Ұйқы құрылымы мәңгі қалыпты екені анықталды"
    ],
    [
     "Одна ночь не характеризует все ночи.",
     "One night does not describe all nights.",
     "Бір түн барлық түнді сипаттамайды."
    ],
    [
     "Что отличает этот вариант: Одна ночь не характеризует все ночи.",
     "What distinguishes this choice: One night does not describe all nights.",
     "Бұл нұсқаның айырмасы: Бір түн барлық түнді сипаттамайды."
    ]
   ],
   [
    "a",
    [
     "Требуется оценка других причин сонливости",
     "Other causes of sleepiness remain to be assessed",
     "Ұйқышылдықтың басқа себептерін бағалау қажет"
    ],
    [
     "В этой ночи не выявлено частых дыхательных событий, способных объяснить степень жалоб.",
     "This night showed no frequent respiratory events to explain the degree of sleepiness.",
     "Осы түні ұйқышылдық деңгейін түсіндіретін жиі тыныс оқиғасы табылмады."
    ],
    [
     "Отсутствие значимых событий в эту ночь ослабляет дыхательное объяснение, но не заменяет другие проверки.",
     "The result weakens a respiratory explanation without replacing other assessment.",
     "Нәтиже тыныстық түсіндіруді әлсіретеді, бірақ басқа бағалауды алмастырмайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "compare",
  "title": [
   "Разные методы",
   "Different measures",
   "Бөлек өлшемдер"
  ],
  "situation": [
   "Провели дневные пробы засыпания и отдельную длительную запись.",
   "The team ran daytime nap tests and a separate extended recording.",
   "Күндізгі ұйықтау сынамалары мен бөлек ұзақ жазба жасалды."
  ],
  "newData": [
   "Средняя дневная латентность составила 10 минут; в отдельной 24-часовой записи сон превысил 11 часов.",
   "Mean daytime latency was 10 minutes; another 24-hour recording showed more than 11 hours of sleep.",
   "Күндіз орташа латенттілік 10 минут; бөлек 24 сағаттық жазбада ұйқы 11 сағаттан асты."
  ],
  "task": [
   "Почему результаты не противоречат друг другу?",
   "Why do these results not contradict each other?",
   "Нәтижелер неге бір-біріне қайшы емес?"
  ],
  "mechanism": [
   "Короткая проба измеряет скорость засыпания, а длительная запись — количество полученного сна.",
   "A nap test measures sleep onset speed, while extended recording measures amount of sleep.",
   "Қысқа сынама ұйықтау жылдамдығын, ұзақ жазба ұйқы мөлшерін өлшейді."
  ],
  "options": [
   [
    "b",
    [
     "Обе пробы подсчитывают одни и те же часы",
     "Both tests count the same hours of sleep",
     "Екі сынама бірдей ұйқы сағатын санайды"
    ],
    [
     "Минуты до засыпания и суммарные часы не эквивалентны.",
     "Minutes to fall asleep and hours asleep are not equivalent.",
     "Ұйықтауға дейінгі минут пен ұйқы сағаты тең емес."
    ],
    [
     "Что отличает этот вариант: Минуты до засыпания и суммарные часы не эквивалентны.",
     "What distinguishes this choice: Minutes to fall asleep and hours asleep are not equivalent.",
     "Бұл нұсқаның айырмасы: Ұйықтауға дейінгі минут пен ұйқы сағаты тең емес."
    ]
   ],
   [
    "a",
    [
     "Методы измеряют разные временные свойства",
     "The methods measure different temporal properties",
     "Әдістер уақыттың әртүрлі қасиетін өлшейді"
    ],
    [
     "Средняя дневная латентность составила 10 минут; в отдельной 24-часовой записи сон превысил 11 часов.",
     "Mean daytime latency was 10 minutes; another 24-hour recording showed more than 11 hours of sleep.",
     "Күндіз орташа латенттілік 10 минут; бөлек 24 сағаттық жазбада ұйқы 11 сағаттан асты."
    ],
    [
     "Короткая проба измеряет скорость засыпания, а длительная запись — количество полученного сна.",
     "A nap test measures sleep onset speed, while extended recording measures amount of sleep.",
     "Қысқа сынама ұйықтау жылдамдығын, ұзақ жазба ұйқы мөлшерін өлшейді."
    ]
   ],
   [
    "c",
    [
     "Нормальная латентность исключает длинный сон",
     "Normal latency excludes long sleep",
     "Қалыпты латенттілік ұзақ ұйқыны жоққа шығарады"
    ],
    [
     "Длительная независимая запись уже показала обратное.",
     "The independent extended recording shows otherwise.",
     "Бөлек ұзақ жазба керісінше көрсетті."
    ],
    [
     "Что отличает этот вариант: Длительная независимая запись уже показала обратное.",
     "What distinguishes this choice: The independent extended recording shows otherwise.",
     "Бұл нұсқаның айырмасы: Бөлек ұзақ жазба керісінше көрсетті."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Дополнительные признаки",
   "Additional features",
   "Қосымша белгілер"
  ],
  "situation": [
   "В карту вносят детали дневных эпизодов.",
   "The chart adds details of daytime events.",
   "Картаға күндізгі эпизодтар дерегі енгізілді."
  ],
  "newData": [
   "Дневной сон обычно не освежает; эмоционально вызванной потери мышечного тонуса не отмечено.",
   "Naps are usually unrefreshing; no emotion-triggered loss of muscle tone is reported.",
   "Күндізгі ұйқы көбіне сергітпейді; эмоциядан тонус жоғалуы айтылмаған."
  ],
  "task": [
   "Какое утверждение остаётся слишком сильным?",
   "Which statement would overreach?",
   "Қай тұжырымды айтуға әлі ерте?"
  ],
  "mechanism": [
   "Отсутствие признака сужает некоторые альтернативы, но ни один признак не определяет весь диагноз.",
   "A missing feature narrows alternatives, but no single absent symptom establishes the diagnosis.",
   "Белгінің болмауы баламаларды азайтады, бірақ жалғыз өзі толық диагноз қоймайды."
  ],
  "options": [
   [
    "c",
    [
     "Сон днём не даёт устойчивой бодрости",
     "Daytime naps are not reliably refreshing",
     "Күндізгі ұйқы тұрақты сергектік бермейді"
    ],
    [
     "Так пациентка и описывает свой дневной сон.",
     "This matches her report about naps.",
     "Пациент күндізгі ұйқыны дәл осылай сипаттайды."
    ],
    [
     "Что отличает этот вариант: Так пациентка и описывает свой дневной сон.",
     "What distinguishes this choice: This matches her report about naps.",
     "Бұл нұсқаның айырмасы: Пациент күндізгі ұйқыны дәл осылай сипаттайды."
    ]
   ],
   [
    "b",
    [
     "В карте нет эпизодов потери тонуса от эмоций",
     "No emotion-related loss of tone is reported",
     "Картада эмоциядан тонус жоғалуы жоқ"
    ],
    [
     "Это прямо записанное отрицательное наблюдение.",
     "That is the documented negative finding.",
     "Бұл тікелей жазылған теріс белгі."
    ],
    [
     "Что отличает этот вариант: Это прямо записанное отрицательное наблюдение.",
     "What distinguishes this choice: That is the documented negative finding.",
     "Бұл нұсқаның айырмасы: Бұл тікелей жазылған теріс белгі."
    ]
   ],
   [
    "a",
    [
     "Нарколепсия полностью исключена одним отрицательным симптомом",
     "One absent symptom completely excludes narcolepsy",
     "Бір жоқ белгі нарколепсияны толық жоққа шығарады"
    ],
    [
     "Дневной сон обычно не освежает; эмоционально вызванной потери мышечного тонуса не отмечено.",
     "Naps are usually unrefreshing; no emotion-triggered loss of muscle tone is reported.",
     "Күндізгі ұйқы көбіне сергітпейді; эмоциядан тонус жоғалуы айтылмаған."
    ],
    [
     "Отсутствие признака сужает некоторые альтернативы, но ни один признак не определяет весь диагноз.",
     "A missing feature narrows alternatives, but no single absent symptom establishes the diagnosis.",
     "Белгінің болмауы баламаларды азайтады, бірақ жалғыз өзі толық диагноз қоймайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "synthesis",
  "title": [
   "Итог сна",
   "Integrated sleep assessment",
   "Ұйқы бойынша қорытынды"
  ],
  "situation": [
   "Собраны данные привычного режима, проб и жалоб.",
   "The history, habitual schedule and tests are considered together.",
   "Анамнез, күн тәртібі және сынама бірге қаралды."
  ],
  "newData": [
   "Сонливость, длительный сон и трудное пробуждение сочетаются, несмотря на одну менее выраженную лабораторную меру.",
   "Sleepiness, long sleep and hard awakening coexist despite one less striking laboratory measure.",
   "Бір зертханалық өлшем айқын болмаса да, ұйқышылдық, ұзақ ұйқы және қиын ояну қатар."
  ],
  "task": [
   "Какой вывод обоснован для учебной карты?",
   "Which conclusion fits this teaching chart?",
   "Оқу картасына қандай қорытынды сай?"
  ],
  "mechanism": [
   "Фенотип длительного сна поддерживает гипотезу гиперсомнии после оценки альтернатив; механизм сна не измерен напрямую.",
   "The long-sleep phenotype supports a hypersomnia hypothesis once alternatives are considered; the sleep mechanism itself was not measured directly.",
   "Ұзақ ұйқы фенотипі баламалар бағаланғанда гиперсомнияны қолдайды; ұйқы механизмі тікелей өлшенген жоқ."
  ],
  "options": [
   [
    "a",
    [
     "Предполагается гиперсомния с длительным сном",
     "Hypersomnia with prolonged sleep is suspected",
     "Ұзақ ұйқылы гиперсомния болжанады"
    ],
    [
     "Сонливость, длительный сон и трудное пробуждение сочетаются, несмотря на одну менее выраженную лабораторную меру.",
     "Sleepiness, long sleep and hard awakening coexist despite one less striking laboratory measure.",
     "Бір зертханалық өлшем айқын болмаса да, ұйқышылдық, ұзақ ұйқы және қиын ояну қатар."
    ],
    [
     "Фенотип длительного сна поддерживает гипотезу гиперсомнии после оценки альтернатив; механизм сна не измерен напрямую.",
     "The long-sleep phenotype supports a hypersomnia hypothesis once alternatives are considered; the sleep mechanism itself was not measured directly.",
     "Ұзақ ұйқы фенотипі баламалар бағаланғанда гиперсомнияны қолдайды; ұйқы механизмі тікелей өлшенген жоқ."
    ]
   ],
   [
    "c",
    [
     "Количество сна нужно игнорировать",
     "Total sleep time should be ignored",
     "Ұйқы мөлшерін елемеу керек"
    ],
    [
     "Длительная запись дала самостоятельный результат.",
     "Extended recording provided an independent finding.",
     "Ұзақ жазба дербес нәтиже берді."
    ],
    [
     "Что отличает этот вариант: Длительная запись дала самостоятельный результат.",
     "What distinguishes this choice: Extended recording provided an independent finding.",
     "Бұл нұсқаның айырмасы: Ұзақ жазба дербес нәтиже берді."
    ]
   ],
   [
    "b",
    [
     "Все жалобы объяснены одной короткой пробой",
     "One short test explains every symptom",
     "Бір қысқа сынама барлық шағымды түсіндіреді"
    ],
    [
     "Она оценивает только одну часть картины.",
     "It measures only one component.",
     "Ол көріністің бір бөлігін ғана өлшейді."
    ],
    [
     "Что отличает этот вариант: Она оценивает только одну часть картины.",
     "What distinguishes this choice: It measures only one component.",
     "Бұл нұсқаның айырмасы: Ол көріністің бір бөлігін ғана өлшейді."
    ]
   ]
  ],
  "correct": 0
 }
] as const;
export function m24R51(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m24R51Id,moduleId:24,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-24-"+m24R51Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
