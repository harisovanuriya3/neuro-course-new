import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m19R44Id = "vp42plus-m19-02";
const meta = {
 "title": [
  "Боль спускается к стопе",
  "Pain travels toward the foot",
  "Ауырсыну табанға қарай таралады"
 ],
 "opening": [
  "После подъёма коробки 46-летний мужчина почувствовал боль, идущую от поясницы по задней стороне правой ноги. Позже он заметил слабость при подъёме на носок.",
  "After lifting a box, a fictional 46-year-old man felt pain from his lower back down the right leg. Later he noticed weakness rising onto his toes.",
  "Ойдан шығарылған 46 жастағы ер адам қорап көтергеннен кейін белінен оң аяғының артқы жағына тараған ауырсынуды сезді. Кейін аяқ ұшына көтерілгенде әлсіздік байқады."
 ],
 "profile": [
  "Вымышленный пациент, 46 лет",
  "Fictional 46-year-old man",
  "Ойдан шығарылған 46 жастағы ер адам"
 ],
 "summary": [
  "Иррадиация боли и объективная потеря сенсорной или моторной функции вместе поддерживают корешковое поражение сильнее, чем рисунок боли один.",
  "Radiating pain plus objective sensory or motor loss supports root dysfunction more strongly than pain distribution alone.",
  "Таралатын ауырсыну мен объективті сезімдік не қимылдық тапшылық түбір зақымын тек ауырсыну картасынан жақсырақ қолдайды."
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
 "citation": "Tampin et al. (2021), Disentangling sciatica to understand and characterise somatosensory profiles and potential pain mechanisms",
 "href": "https://pubmed.ncbi.nlm.nih.gov/34333881/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Путь боли",
   "Pain distribution",
   "Ауырсыну жолы"
  ],
  "situation": [
   "Пациент указывает путь боли на схеме тела.",
   "The patient marks the pain path on a body chart.",
   "Пациент дене сызбасына ауырсыну жолын белгілейді."
  ],
  "newData": [
   "Боль идёт из поясницы через голень к наружному краю правой стопы.",
   "Pain runs from the lower back down the calf to the outer right foot.",
   "Ауырсыну белден балтыр арқылы оң табанның сыртқы қырына жетеді."
  ],
  "task": [
   "Как лучше описать начальное наблюдение?",
   "How should this first observation be recorded?",
   "Алғашқы бақылау қалай жазылады?"
  ],
  "mechanism": [
   "Иррадиация по ноге задаёт рабочую гипотезу, но одна карта не доказывает поражения корешка.",
   "Leg radiation suggests a hypothesis, but a map alone does not prove root pathology.",
   "Аяққа таралу бастапқы болжам береді, бірақ карта түбір зақымын дәлелдемейді."
  ],
  "options": [
   [
    "c",
    [
     "Изолированная боль только в пояснице",
     "Isolated back pain only",
     "Тек белдегі оқшау ауырсыну"
    ],
    [
     "Описана и боль ниже колена.",
     "Pain below the knee is also reported.",
     "Тізеден төмен ауырсыну да сипатталған."
    ],
    [
     "Что отличает этот вариант: Описана и боль ниже колена.",
     "What distinguishes this choice: Pain below the knee is also reported.",
     "Бұл нұсқаның айырмасы: Тізеден төмен ауырсыну да сипатталған."
    ]
   ],
   [
    "a",
    [
     "Односторонняя боль с дистальной иррадиацией",
     "Unilateral pain with distal radiation",
     "Дисталға тарайтын біржақты ауырсыну"
    ],
    [
     "Боль идёт из поясницы через голень к наружному краю правой стопы.",
     "Pain runs from the lower back down the calf to the outer right foot.",
     "Ауырсыну белден балтыр арқылы оң табанның сыртқы қырына жетеді."
    ],
    [
     "Иррадиация по ноге задаёт рабочую гипотезу, но одна карта не доказывает поражения корешка.",
     "Leg radiation suggests a hypothesis, but a map alone does not prove root pathology.",
     "Аяққа таралу бастапқы болжам береді, бірақ карта түбір зақымын дәлелдемейді."
    ]
   ],
   [
    "b",
    [
     "Доказанная потеря функции корешка",
     "Proven loss of root function",
     "Түбір қызметінің дәлелденген жоғалуы"
    ],
    [
     "Функцию ещё нужно проверить.",
     "Function has not yet been tested.",
     "Қызмет әлі тексерілуі керек."
    ],
    [
     "Что отличает этот вариант: Функцию ещё нужно проверить.",
     "What distinguishes this choice: Function has not yet been tested.",
     "Бұл нұсқаның айырмасы: Қызмет әлі тексерілуі керек."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Сравнение стоп",
   "Comparing the feet",
   "Екі табанды салыстыру"
  ],
  "situation": [
   "Две стороны проверили одинаковым лёгким уколом.",
   "Both sides were tested with an equivalent light pin stimulus.",
   "Екі жақ бірдей жеңіл шаншумен тексерілді."
  ],
  "newData": [
   "На наружном крае правой стопы укол ощущается слабее, чем слева.",
   "Pinprick feels weaker along the outer right foot than on the left.",
   "Оң табанның сыртқы қырында шаншу сол жақтан әлсіз сезіледі."
  ],
  "task": [
   "Что добавляет находка к карте боли?",
   "What does the finding add to the pain map?",
   "Бұл белгі ауырсыну картасына не қосады?"
  ],
  "mechanism": [
   "Меньшее ощущение укола — отрицательный сенсорный признак, отличный от спонтанной боли.",
   "Reduced pin sensitivity is a negative sensory sign, distinct from spontaneous pain.",
   "Шаншуды әлсіз сезу — өздігінен ауырсынудан бөлек теріс сезім белгісі."
  ],
  "options": [
   [
    "a",
    [
     "Измеряемое в осмотре снижение чувствительности",
     "Examination evidence of reduced sensation",
     "Тексеруде анықталған сезімталдықтың төмендеуі"
    ],
    [
     "На наружном крае правой стопы укол ощущается слабее, чем слева.",
     "Pinprick feels weaker along the outer right foot than on the left.",
     "Оң табанның сыртқы қырында шаншу сол жақтан әлсіз сезіледі."
    ],
    [
     "Меньшее ощущение укола — отрицательный сенсорный признак, отличный от спонтанной боли.",
     "Reduced pin sensitivity is a negative sensory sign, distinct from spontaneous pain.",
     "Шаншуды әлсіз сезу — өздігінен ауырсынудан бөлек теріс сезім белгісі."
    ]
   ],
   [
    "b",
    [
     "Аллодинию от кисточки",
     "Brush-evoked allodynia",
     "Қылқаламнан аллодиния"
    ],
    [
     "В этой пробе сравнивали слабость ощущения, а не боль от мягкого касания.",
     "The test compares reduced pin sensation, not pain from brushing.",
     "Сынама жеңіл жанасудан ауырсынуды емес, шаншуды әлсіз сезуді салыстырады."
    ],
    [
     "Что отличает этот вариант: В этой пробе сравнивали слабость ощущения, а не боль от мягкого касания.",
     "What distinguishes this choice: The test compares reduced pin sensation, not pain from brushing.",
     "Бұл нұсқаның айырмасы: Сынама жеңіл жанасудан ауырсынуды емес, шаншуды әлсіз сезуді салыстырады."
    ]
   ],
   [
    "c",
    [
     "Сохранность всей кожной чувствительности",
     "Preserved sensation everywhere",
     "Бүкіл тері сезімі сақталған"
    ],
    [
     "В конкретной зоне выявлено отличие.",
     "A regional difference was found.",
     "Нақты аймақта айырмашылық табылды."
    ],
    [
     "Что отличает этот вариант: В конкретной зоне выявлено отличие.",
     "What distinguishes this choice: A regional difference was found.",
     "Бұл нұсқаның айырмасы: Нақты аймақта айырмашылық табылды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "local",
  "title": [
   "Моторная проверка",
   "Motor check",
   "Қимылды тексеру"
  ],
  "situation": [
   "Пробу подъёма на носки повторяют с опорой для равновесия.",
   "Heel raises are repeated with balance support.",
   "Аяқ ұшына көтерілу тепе-теңдік тірегімен қайталанды."
  ],
  "newData": [
   "Справа одиночные подъёмы слабее; ахиллов рефлекс справа снижен.",
   "Single-leg heel raises are weaker on the right, with a reduced right Achilles reflex.",
   "Оң аяқпен көтерілудің күші аз, оң Ахилл рефлексі төмендеген."
  ],
  "task": [
   "Какое строение лучше связывает три проверки?",
   "Which lesion level best links these findings?",
   "Үш нәтижені қай зақым деңгейі жақсы біріктіреді?"
  ],
  "mechanism": [
   "Чувствительность латеральной стопы, подошвенное сгибание и ахиллов рефлекс совместно указывают на уровень S1, хотя зоны перекрываются.",
   "Lateral foot sensation, plantar flexion and Achilles reflex converge on S1 despite overlap.",
   "Табанның сыртқы сезімі, табандық бүгілуі және Ахилл рефлексі қабаттасуға қарамастан S1 деңгейін нұсқайды."
  ],
  "options": [
   [
    "b",
    [
     "Изолированная иннервация руки",
     "Isolated upper-limb innervation",
     "Тек қол жүйкеленуінің бұзылысы"
    ],
    [
     "Все три признака относятся к ноге.",
     "All three findings are in the leg.",
     "Үшеуі де аяқтағы белгі."
    ],
    [
     "Что отличает этот вариант: Все три признака относятся к ноге.",
     "What distinguishes this choice: All three findings are in the leg.",
     "Бұл нұсқаның айырмасы: Үшеуі де аяқтағы белгі."
    ]
   ],
   [
    "c",
    [
     "Изолированное выпадение только болевой чувствительности",
     "Isolated loss of pain sensation",
     "Тек ауырсыну сезімінің жоғалуы"
    ],
    [
     "Есть двигательное и рефлекторное отличие.",
     "Motor and reflex changes are present.",
     "Қимыл мен рефлексте де өзгеріс бар."
    ],
    [
     "Что отличает этот вариант: Есть двигательное и рефлекторное отличие.",
     "What distinguishes this choice: Motor and reflex changes are present.",
     "Бұл нұсқаның айырмасы: Қимыл мен рефлексте де өзгеріс бар."
    ]
   ],
   [
    "a",
    [
     "Преимущественная дисфункция S1",
     "Predominant S1 dysfunction",
     "Негізінен S1 қызметінің бұзылуы"
    ],
    [
     "Справа одиночные подъёмы слабее; ахиллов рефлекс справа снижен.",
     "Single-leg heel raises are weaker on the right, with a reduced right Achilles reflex.",
     "Оң аяқпен көтерілудің күші аз, оң Ахилл рефлексі төмендеген."
    ],
    [
     "Чувствительность латеральной стопы, подошвенное сгибание и ахиллов рефлекс совместно указывают на уровень S1, хотя зоны перекрываются.",
     "Lateral foot sensation, plantar flexion and Achilles reflex converge on S1 despite overlap.",
     "Табанның сыртқы сезімі, табандық бүгілуі және Ахилл рефлексі қабаттасуға қарамастан S1 деңгейін нұсқайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "compare",
  "title": [
   "Тот же уровень на снимке",
   "Matching level on imaging",
   "Суреттегі сәйкес деңгей"
  ],
  "situation": [
   "Обсудили отчёт МРТ после осмотра, не до него.",
   "The MRI report is reviewed after the examination.",
   "МРТ қорытындысы тексеруден кейін қаралады."
  ],
  "newData": [
   "Правая парамедианная грыжа L5–S1 касается проходящего корешка S1.",
   "A right paracentral L5–S1 herniation contacts the traversing S1 root.",
   "L5–S1 деңгейіндегі оң парамедиандық жарық өтетін S1 түбіріне жанасады."
  ],
  "task": [
   "Почему снимок полезен именно в этом сопоставлении?",
   "Why is the image useful in this comparison?",
   "Бұл салыстыруда сурет неліктен пайдалы?"
  ],
  "mechanism": [
   "Совпадение стороны и уровня с функциональными признаками повышает правдоподобие, но контакт сам по себе не доказывает причинность.",
   "Agreement of side and level with deficits strengthens the explanation; contact alone does not prove causality.",
   "Жақ пен деңгейдің функционалдық белгілерге сай болуы болжамды күшейтеді, бірақ жанасу жалғыз себепті дәлелдемейді."
  ],
  "options": [
   [
    "b",
    [
     "Любая грыжа на снимке обязательно вызывает симптомы",
     "Any herniation necessarily causes symptoms",
     "Суреттегі кез келген жарық міндетті түрде белгі береді"
    ],
    [
     "Изменения диска встречаются и без соответствующей жалобы.",
     "Disc findings can occur without matching symptoms.",
     "Диск өзгерісі сәйкес шағымсыз да кездеседі."
    ],
    [
     "Что отличает этот вариант: Изменения диска встречаются и без соответствующей жалобы.",
     "What distinguishes this choice: Disc findings can occur without matching symptoms.",
     "Бұл нұсқаның айырмасы: Диск өзгерісі сәйкес шағымсыз да кездеседі."
    ]
   ],
   [
    "a",
    [
     "Структура совпадает с клинически предполагаемым уровнем",
     "The structure matches the clinically suspected level",
     "Құрылым клиникалық болжам деңгейіне сай"
    ],
    [
     "Правая парамедианная грыжа L5–S1 касается проходящего корешка S1.",
     "A right paracentral L5–S1 herniation contacts the traversing S1 root.",
     "L5–S1 деңгейіндегі оң парамедиандық жарық өтетін S1 түбіріне жанасады."
    ],
    [
     "Совпадение стороны и уровня с функциональными признаками повышает правдоподобие, но контакт сам по себе не доказывает причинность.",
     "Agreement of side and level with deficits strengthens the explanation; contact alone does not prove causality.",
     "Жақ пен деңгейдің функционалдық белгілерге сай болуы болжамды күшейтеді, бірақ жанасу жалғыз себепті дәлелдемейді."
    ]
   ],
   [
    "c",
    [
     "Найден очаг на противоположной стороне",
     "A lesion was found on the opposite side",
     "Ошақ қарсы жақтан табылды"
    ],
    [
     "Все описанные отличия справа.",
     "The described findings are right-sided.",
     "Сипатталған өзгерістің бәрі оң жақта."
    ],
    [
     "Что отличает этот вариант: Все описанные отличия справа.",
     "What distinguishes this choice: The described findings are right-sided.",
     "Бұл нұсқаның айырмасы: Сипатталған өзгерістің бәрі оң жақта."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Боль и дефицит",
   "Pain and deficit",
   "Ауырсыну мен тапшылық"
  ],
  "situation": [
   "Боль сильная, но укол в отдельной зоне ощущается слабее.",
   "Pain is intense, while pin sensation is reduced in one region.",
   "Ауырсыну күшті, бірақ бір аймақта шаншу әлсіз сезіледі."
  ],
  "newData": [
   "Интенсивность спонтанной боли меняется не так, как пространственная карта чувствительности.",
   "Spontaneous pain intensity does not track the sensory map in a simple way.",
   "Өздігінен ауырсынудың күші сезімталдық картасымен бірдей өзгермейді."
  ],
  "task": [
   "Почему это не взаимоисключающие признаки?",
   "Why are these findings not mutually exclusive?",
   "Белгілер неге бірін-бірі жоққа шығармайды?"
  ],
  "mechanism": [
   "Патологическая активность может поддерживать боль, тогда как часть нормальной передачи сигнала снижена.",
   "Abnormal activity can sustain pain while normal transmission is partly impaired.",
   "Патологиялық белсенділік ауырсынуды сақтауы мүмкін, ал қалыпты берілу ішінара төмендейді."
  ],
  "options": [
   [
    "c",
    [
     "Слабый укол исключает наличие боли",
     "Reduced pin sensation rules out pain",
     "Шаншу әлсіз болса, ауырсыну болмайды"
    ],
    [
     "Проверка уколом и спонтанная жалоба измеряют разные явления.",
     "Evoked pin sensation and spontaneous pain measure different things.",
     "Шаншу сезімі мен өздігінен ауырсыну бөлек құбылыс."
    ],
    [
     "Что отличает этот вариант: Проверка уколом и спонтанная жалоба измеряют разные явления.",
     "What distinguishes this choice: Evoked pin sensation and spontaneous pain measure different things.",
     "Бұл нұсқаның айырмасы: Шаншу сезімі мен өздігінен ауырсыну бөлек құбылыс."
    ]
   ],
   [
    "b",
    [
     "Любая высокая боль означает усиление всех сенсорных ответов",
     "Severe pain means all sensory responses are amplified",
     "Қатты ауырсыну барлық сезім жауабының күшеюі"
    ],
    [
     "Укол в одной зоне ощущается слабее.",
     "Pinprick is reduced in a localized area.",
     "Бір аймақта шаншу әлсіз."
    ],
    [
     "Что отличает этот вариант: Укол в одной зоне ощущается слабее.",
     "What distinguishes this choice: Pinprick is reduced in a localized area.",
     "Бұл нұсқаның айырмасы: Бір аймақта шаншу әлсіз."
    ]
   ],
   [
    "a",
    [
     "Положительный симптом и утрата функции могут сосуществовать",
     "Positive symptoms and function loss can coexist",
     "Оң белгі мен қызметтің жоғалуы қатар болуы мүмкін"
    ],
    [
     "Интенсивность спонтанной боли меняется не так, как пространственная карта чувствительности.",
     "Spontaneous pain intensity does not track the sensory map in a simple way.",
     "Өздігінен ауырсынудың күші сезімталдық картасымен бірдей өзгермейді."
    ],
    [
     "Патологическая активность может поддерживать боль, тогда как часть нормальной передачи сигнала снижена.",
     "Abnormal activity can sustain pain while normal transmission is partly impaired.",
     "Патологиялық белсенділік ауырсынуды сақтауы мүмкін, ал қалыпты берілу ішінара төмендейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "synthesis",
  "title": [
   "Заключение по обследованию",
   "Integrated examination conclusion",
   "Тексеру қорытындысы"
  ],
  "situation": [
   "Врач отделяет распространение боли от проверенных выпадений.",
   "The clinician separates pain distribution from measured deficits.",
   "Дәрігер ауырсыну таралуын өлшенген тапшылықтан бөледі."
  ],
  "newData": [
   "Правосторонние признаки согласованы по сенсорной, моторной и рефлекторной пробам.",
   "Right-sided sensory, motor and reflex findings converge.",
   "Оң жақ сезім, қимыл және рефлекс белгілері сәйкес келеді."
  ],
  "task": [
   "Что допустимо подтвердить на уровне учебной модели?",
   "What can the educational model reasonably support?",
   "Оқу моделінде нені негізді қолдауға болады?"
  ],
  "mechanism": [
   "Сочетание признаков поддерживает болезненную радикулопатию S1; индивидуальная помощь требует очной оценки.",
   "The combined findings support painful S1 radiculopathy; individual care requires clinical assessment.",
   "Белгілердің жиынтығы ауырсынатын S1 радикулопатиясын қолдайды; жеке көмек дәрігер бағасын қажет етеді."
  ],
  "options": [
   [
    "a",
    [
     "Вероятная правосторонняя радикулопатия S1",
     "Likely right S1 radiculopathy",
     "Ықтимал оң S1 радикулопатиясы"
    ],
    [
     "Правосторонние признаки согласованы по сенсорной, моторной и рефлекторной пробам.",
     "Right-sided sensory, motor and reflex findings converge.",
     "Оң жақ сезім, қимыл және рефлекс белгілері сәйкес келеді."
    ],
    [
     "Сочетание признаков поддерживает болезненную радикулопатию S1; индивидуальная помощь требует очной оценки.",
     "The combined findings support painful S1 radiculopathy; individual care requires clinical assessment.",
     "Белгілердің жиынтығы ауырсынатын S1 радикулопатиясын қолдайды; жеке көмек дәрігер бағасын қажет етеді."
    ]
   ],
   [
    "c",
    [
     "Доказано единственное решение по лечению",
     "One treatment option is proven",
     "Жалғыз ем шешімі дәлелденді"
    ],
    [
     "В сценарии оценивается локализация, не тактика лечения.",
     "This scenario assesses localization, not treatment choice.",
     "Жағдай ем тактикасын емес, орналасуды бағалайды."
    ],
    [
     "Что отличает этот вариант: В сценарии оценивается локализация, не тактика лечения.",
     "What distinguishes this choice: This scenario assesses localization, not treatment choice.",
     "Бұл нұсқаның айырмасы: Жағдай ем тактикасын емес, орналасуды бағалайды."
    ]
   ],
   [
    "b",
    [
     "Одна иррадиация полностью установила механизм",
     "Radiation alone fully established the mechanism",
     "Тек таралу механизмді толық анықтады"
    ],
    [
     "Основу вывода составляют и функциональные пробы.",
     "Functional tests contributed to localization.",
     "Орналасуды анықтауға функционалдық сынамалар да көмектесті."
    ],
    [
     "Что отличает этот вариант: Основу вывода составляют и функциональные пробы.",
     "What distinguishes this choice: Functional tests contributed to localization.",
     "Бұл нұсқаның айырмасы: Орналасуды анықтауға функционалдық сынамалар да көмектесті."
    ]
   ]
  ],
  "correct": 0
 }
] as const;
export function m19R44(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m19R44Id,moduleId:19,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-19-"+m19R44Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
