import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m10R42Id = "vp42plus-m10-01";
const meta = {
 "title": [
  "Граница ощущения на туловище",
  "A sensory boundary on the trunk",
  "Тұлғадағы сезімталдық шекарасы"
 ],
 "opening": [
  "У 58-летнего мужчины внезапно появились необычные ощущения слева на туловище и ниже. Он смог указать верхнюю границу этой области.",
  "A 58-year-old man suddenly developed unusual sensations on the left side of his trunk and below. He could identify where the area began.",
  "58 жастағы ер адамның тұлғасының сол жағында және одан төмен кенет ерекше сезім пайда болды. Ол аймақтың жоғарғы шекарасын көрсете алды."
 ],
 "profile": [
  "Опубликованный случай: мужчина, 58 лет",
  "Published case: 58-year-old man",
  "Жарияланған жағдай: 58 жастағы ер адам"
 ],
 "summary": [
  "Ограниченное поражение восходящих волокон боли и температуры в продолговатом мозге может имитировать спинальный чувствительный уровень.",
  "A focal lesion of ascending pain and temperature fibers in the medulla can mimic a spinal sensory level.",
  "Сопақша мидағы ауырсыну мен температураның өрлеме талшықтары ошақты зақымданса, ол жұлындық сезімталдық деңгейіне ұқсауы мүмкін."
 ],
 "documented": [
  [
   "Внезапная левосторонняя парестезия.",
   "Sudden left-sided paresthesia.",
   "Сол жақта кенет парестезия."
  ],
  [
   "Снижение боли и температуры слева ниже T4.",
   "Reduced pain and temperature sensation below left T4.",
   "Сол жақта T4-тен төмен ауырсыну және температура сезімі төмендеді."
  ],
  [
   "На диффузионной и T2-МРТ очаг справа в нижнем отделе продолговатого мозга.",
   "Diffusion-weighted and T2-weighted MRI showed a right caudal medullary lesion.",
   "Диффузиялық және T2-МРТ сопақша мидың төменгі оң бөлігіндегі ошақты көрсетті."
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
 "citation": "Song et al. (2007), Pure sensory deficit at the T4 sensory level as an isolated manifestation of lateral medullary infarction. DOI 10.3988/jcn.2007.3.2.112",
 "href": "https://pubmed.ncbi.nlm.nih.gov/19513303/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Начало жалобы",
   "Onset of symptoms",
   "Шағымның басталуы"
  ],
  "situation": [
   "Ощущения изменились внезапно, а не в течение месяцев.",
   "The change was abrupt rather than evolving over months.",
   "Өзгеріс айлар бойы емес, кенет басталды."
  ],
  "newData": [
   "Жалоба односторонняя, начинается на туловище и продолжается ниже.",
   "The symptom is unilateral and extends down from the trunk.",
   "Шағым біржақты, тұлғадан төменге таралады."
  ],
  "task": [
   "Как сохранить наиболее важную информацию в первой записи?",
   "What should the initial description preserve?",
   "Алғашқы сипаттамада нені сақтау керек?"
  ],
  "mechanism": [
   "Время начала и граница распространения направляют поиск локализации, но не равны готовому диагнозу.",
   "Onset and distribution guide localization without establishing a diagnosis.",
   "Басталу уақыты мен таралу шекарасы диагноз қоймай-ақ зақымды іздеуге көмектеседі."
  ],
  "options": [
   [
    "a",
    [
     "Внезапная односторонняя парестезия с границей",
     "Sudden bounded unilateral paresthesia",
     "Шекарасы бар кенет біржақты парестезия"
    ],
    [
     "Жалоба односторонняя, начинается на туловище и продолжается ниже.",
     "The symptom is unilateral and extends down from the trunk.",
     "Шағым біржақты, тұлғадан төменге таралады."
    ],
    [
     "Время начала и граница распространения направляют поиск локализации, но не равны готовому диагнозу.",
     "Onset and distribution guide localization without establishing a diagnosis.",
     "Басталу уақыты мен таралу шекарасы диагноз қоймай-ақ зақымды іздеуге көмектеседі."
    ]
   ],
   [
    "b",
    [
     "Постепенная симметричная потеря чувствительности",
     "Slow symmetric sensory loss",
     "Баяу симметриялы сезім жоғалуы"
    ],
    [
     "Ни темп, ни сторона не совпадают с историей.",
     "Neither timing nor side fits the history.",
     "Уақыты да, жағы да анамнезге сай емес."
    ],
    [
     "Что отличает этот вариант: Ни темп, ни сторона не совпадают с историей.",
     "What distinguishes this choice: Neither timing nor side fits the history.",
     "Бұл нұсқаның айырмасы: Уақыты да, жағы да анамнезге сай емес."
    ]
   ],
   [
    "c",
    [
     "Изолированная слабость мышцы",
     "Isolated muscle weakness",
     "Бір бұлшықеттің жеке әлсіздігі"
    ],
    [
     "Пациент описывал сенсорное изменение, а не потерю силы.",
     "The patient reported a sensory change, not loss of strength.",
     "Пациент күш емес, сезім өзгерісін айтқан."
    ],
    [
     "Что отличает этот вариант: Пациент описывал сенсорное изменение, а не потерю силы.",
     "What distinguishes this choice: The patient reported a sensory change, not loss of strength.",
     "Бұл нұсқаның айырмасы: Пациент күш емес, сезім өзгерісін айтқан."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Карта чувствительности",
   "Sensory map",
   "Сезімталдық картасы"
  ],
  "situation": [
   "В статье отдельно описаны исследованные модальности.",
   "The report specifies the affected sensory modalities.",
   "Мақалада өзгерген сезім түрлері көрсетілген."
  ],
  "newData": [
   "Ниже слева от T4 снизилось восприятие боли и температуры; других неврологических выпадений не описано.",
   "Pain and temperature were reduced below T4 on the left; no other neurological deficits were reported.",
   "Сол жақта T4-тен төмен ауырсыну мен температура сезімі бәсеңдеді; басқа неврологиялық тапшылық сипатталмаған."
  ],
  "task": [
   "Какую систему сравнят с клинической картой первой?",
   "Which sensory system best matches the clinical map?",
   "Клиникалық картаға ең сәйкес жүйе қайсы?"
  ],
  "mechanism": [
   "Боль и температура от туловища идут преимущественно через антеролатеральную систему.",
   "Trunk pain and temperature chiefly ascend through the anterolateral system.",
   "Тұлғадан ауырсыну мен температура көбіне алдыңғы-бүйірлік жүйемен өтеді."
  ],
  "options": [
   [
    "b",
    [
     "Зрительный путь",
     "Visual pathway",
     "Көру жолы"
    ],
    [
     "Он не проводит боль и температуру от туловища.",
     "It does not carry trunk pain and temperature signals.",
     "Ол тұлғаның ауырсынуы мен температурасын өткізбейді."
    ],
    [
     "Что отличает этот вариант: Он не проводит боль и температуру от туловища.",
     "What distinguishes this choice: It does not carry trunk pain and temperature signals.",
     "Бұл нұсқаның айырмасы: Ол тұлғаның ауырсынуы мен температурасын өткізбейді."
    ]
   ],
   [
    "c",
    [
     "Кортикоспинальный двигательный путь",
     "Corticospinal motor pathway",
     "Қыртыс-жұлын қимыл жолы"
    ],
    [
     "Его повреждение прежде всего изменяло бы произвольное движение.",
     "Its dysfunction would primarily affect voluntary movement.",
     "Оның зақымы негізінен ерікті қимылды өзгертеді."
    ],
    [
     "Что отличает этот вариант: Его повреждение прежде всего изменяло бы произвольное движение.",
     "What distinguishes this choice: Its dysfunction would primarily affect voluntary movement.",
     "Бұл нұсқаның айырмасы: Оның зақымы негізінен ерікті қимылды өзгертеді."
    ]
   ],
   [
    "a",
    [
     "Антеролатеральная проводящая система",
     "Anterolateral ascending system",
     "Алдыңғы-бүйірлік өрлеме жүйе"
    ],
    [
     "Ниже слева от T4 снизилось восприятие боли и температуры; других неврологических выпадений не описано.",
     "Pain and temperature were reduced below T4 on the left; no other neurological deficits were reported.",
     "Сол жақта T4-тен төмен ауырсыну мен температура сезімі бәсеңдеді; басқа неврологиялық тапшылық сипатталмаған."
    ],
    [
     "Боль и температура от туловища идут преимущественно через антеролатеральную систему.",
     "Trunk pain and temperature chiefly ascend through the anterolateral system.",
     "Тұлғадан ауырсыну мен температура көбіне алдыңғы-бүйірлік жүйемен өтеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "local",
  "title": [
   "Предварительная локализация",
   "Preliminary localization",
   "Алдын ала орналасуы"
  ],
  "situation": [
   "Верхняя граница ощущений напоминает чувствительный уровень.",
   "The upper boundary resembles a sensory level.",
   "Сезім өзгерісінің жоғарғы шекарасы сезімталдық деңгейіне ұқсайды."
  ],
  "newData": [
   "В описании T4 обозначает границу выпадения на коже.",
   "In the report, T4 denotes the boundary of sensory loss on the skin.",
   "Мақаладағы T4 терідегі сезім тапшылығының шекарасын білдіреді."
  ],
  "task": [
   "Что нельзя заключить по этой отметке без проверки?",
   "What cannot be inferred from that boundary alone?",
   "Осы шекарадан тексерусіз қандай қорытынды жасауға болмайды?"
  ],
  "mechanism": [
   "Кожная карта описывает симптом; ограниченное поражение уже восходящих волокон выше может дать похожую границу.",
   "The skin map describes the symptom; a focal higher lesion of ascending fibers can produce a similar boundary.",
   "Тері картасы симптомды сипаттайды; жоғарыдағы өрлеме талшықтардың ошақты зақымы осындай шекара беруі мүмкін."
  ],
  "options": [
   [
    "b",
    [
     "Что жалоба имеет верхнюю границу",
     "That there is an upper boundary",
     "Шағымның жоғарғы шекарасы бар дегенді"
    ],
    [
     "Эту границу в истории как раз установили.",
     "The upper boundary was observed in the case.",
     "Бұл шекара жағдай сипаттамасында көрсетілген."
    ],
    [
     "Что отличает этот вариант: Эту границу в истории как раз установили.",
     "What distinguishes this choice: The upper boundary was observed in the case.",
     "Бұл нұсқаның айырмасы: Бұл шекара жағдай сипаттамасында көрсетілген."
    ]
   ],
   [
    "a",
    [
     "Что очаг точно находится на уровне T4 в спинном мозге",
     "That the lesion is definitely within the spinal cord at T4",
     "Ошақ міндетті түрде жұлынның T4 деңгейінде дегенді"
    ],
    [
     "В описании T4 обозначает границу выпадения на коже.",
     "In the report, T4 denotes the boundary of sensory loss on the skin.",
     "Мақаладағы T4 терідегі сезім тапшылығының шекарасын білдіреді."
    ],
    [
     "Кожная карта описывает симптом; ограниченное поражение уже восходящих волокон выше может дать похожую границу.",
     "The skin map describes the symptom; a focal higher lesion of ascending fibers can produce a similar boundary.",
     "Тері картасы симптомды сипаттайды; жоғарыдағы өрлеме талшықтардың ошақты зақымы осындай шекара беруі мүмкін."
    ]
   ],
   [
    "c",
    [
     "Что оценивались болевые ощущения",
     "That pain sensation was tested",
     "Ауырсыну сезімі тексерілді дегенді"
    ],
    [
     "Этот факт прямо описан авторами.",
     "The authors directly report this test.",
     "Авторлар осы тексеруді тікелей сипаттаған."
    ],
    [
     "Что отличает этот вариант: Этот факт прямо описан авторами.",
     "What distinguishes this choice: The authors directly report this test.",
     "Бұл нұсқаның айырмасы: Авторлар осы тексеруді тікелей сипаттаған."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Визуализация и проводящие пути",
   "Imaging and ascending pathways",
   "Бейнелеу және өрлеме жолдар"
  ],
  "situation": [
   "Сопоставлены снимки головного мозга и грудного отдела позвоночника.",
   "Brain and thoracic-spine imaging were compared.",
   "Ми және омыртқаның кеуде бөлімі суреттері салыстырылды."
  ],
  "newData": [
   "На МРТ справа в нижнем продолговатом мозге есть очаг; грудная МРТ и соматосенсорные вызванные потенциалы описаны как нормальные.",
   "MRI shows a right caudal medullary lesion; thoracic imaging and somatosensory evoked potentials were reported as normal.",
   "МРТ сопақша мидың төменгі оң бөлігіндегі ошақты көрсетті; кеуде МРТ мен соматосенсорлық шақырылған потенциалдар қалыпты деп сипатталды."
  ],
  "task": [
   "Как сопоставить снимки и сторону выпадения?",
   "How do the images fit the side of sensory loss?",
   "Суреттер сезім тапшылығының жағымен қалай үйлеседі?"
  ],
  "mechanism": [
   "К моменту входа в ствол путь боли и температуры от туловища уже в основном перекрещён.",
   "Trunk pain-temperature fibers have largely crossed before entering the brainstem.",
   "Тұлғаның ауырсыну-температура талшықтары ми сабауына кірмей тұрып көбіне айқасады."
  ],
  "options": [
   [
    "c",
    [
     "Нормальные потенциалы отменяют жалобу",
     "Normal evoked potentials negate the complaint",
     "Қалыпты потенциалдар шағымды жоққа шығарады"
    ],
    [
     "Такая запись не покрывает все пути боли и температуры.",
     "That recording does not cover all pain-temperature pathways.",
     "Ондай жазба ауырсыну мен температура жолдарының бәрін қамтымайды."
    ],
    [
     "Что отличает этот вариант: Такая запись не покрывает все пути боли и температуры.",
     "What distinguishes this choice: That recording does not cover all pain-temperature pathways.",
     "Бұл нұсқаның айырмасы: Ондай жазба ауырсыну мен температура жолдарының бәрін қамтымайды."
    ]
   ],
   [
    "b",
    [
     "Нужно только левое поражение продолговатого мозга",
     "Only a left medullary lesion can account for it",
     "Оны тек сопақша мидың сол жағындағы зақым түсіндіреді"
    ],
    [
     "Сторона уже перекрещённого пути меняет соответствие.",
     "Crossing changes the side relationship.",
     "Жолдың айқасуы жақ пен симптом қатынасын өзгертеді."
    ],
    [
     "Что отличает этот вариант: Сторона уже перекрещённого пути меняет соответствие.",
     "What distinguishes this choice: Crossing changes the side relationship.",
     "Бұл нұсқаның айырмасы: Жолдың айқасуы жақ пен симптом қатынасын өзгертеді."
    ]
   ],
   [
    "a",
    [
     "Правый стволовой очаг совместим с левым выпадением",
     "A right brainstem lesion fits left-sided loss",
     "Ми сабауының оң ошағы сол жақ тапшылыққа сәйкес"
    ],
    [
     "На МРТ справа в нижнем продолговатом мозге есть очаг; грудная МРТ и соматосенсорные вызванные потенциалы описаны как нормальные.",
     "MRI shows a right caudal medullary lesion; thoracic imaging and somatosensory evoked potentials were reported as normal.",
     "МРТ сопақша мидың төменгі оң бөлігіндегі ошақты көрсетті; кеуде МРТ мен соматосенсорлық шақырылған потенциалдар қалыпты деп сипатталды."
    ],
    [
     "К моменту входа в ствол путь боли и температуры от туловища уже в основном перекрещён.",
     "Trunk pain-temperature fibers have largely crossed before entering the brainstem.",
     "Тұлғаның ауырсыну-температура талшықтары ми сабауына кірмей тұрып көбіне айқасады."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Избирательность выпадения",
   "Selective loss",
   "Тапшылықтың таңдамалылығы"
  ],
  "situation": [
   "Остальные неврологические нарушения в статье не выявлены.",
   "No other neurological deficits were reported.",
   "Басқа неврологиялық тапшылық мақалада көрсетілмеген."
  ],
  "newData": [
   "Изолированное выпадение затрагивает лишь часть топографии болевого пути.",
   "Isolated loss affects only part of the pain pathway's representation.",
   "Оқшауланған тапшылық ауырсыну жолының дене картасының бір бөлігіне тиеді."
  ],
  "task": [
   "Почему выпадение не обязано включать всё тело?",
   "Why need sensory loss not cover the whole body?",
   "Неге сезім тапшылығы бүкіл денені қамтуы міндетті емес?"
  ],
  "mechanism": [
   "Волокна от разных областей тела распределены по пути; небольшой очаг может затронуть только часть.",
   "Fibers from different territories are organized within the tract; a small lesion may spare much of it.",
   "Дене аймақтарының талшықтары жолда реттелген; шағын ошақ олардың бір бөлігін ғана зақымдауы мүмкін."
  ],
  "options": [
   [
    "a",
    [
     "Затронута часть соматотопической карты",
     "Part of the somatotopic map is affected",
     "Соматотопиялық картаның бір бөлігі зақымданған"
    ],
    [
     "Изолированное выпадение затрагивает лишь часть топографии болевого пути.",
     "Isolated loss affects only part of the pain pathway's representation.",
     "Оқшауланған тапшылық ауырсыну жолының дене картасының бір бөлігіне тиеді."
    ],
    [
     "Волокна от разных областей тела распределены по пути; небольшой очаг может затронуть только часть.",
     "Fibers from different territories are organized within the tract; a small lesion may spare much of it.",
     "Дене аймақтарының талшықтары жолда реттелген; шағын ошақ олардың бір бөлігін ғана зақымдауы мүмкін."
    ]
   ],
   [
    "c",
    [
     "Все модальности передаются одной клеткой",
     "All sensory modalities travel through one cell",
     "Барлық сезім түрі бір жасушамен өтеді"
    ],
    [
     "Различные модальности имеют отдельные популяции и пути.",
     "Different modalities use distinct cell populations and pathways.",
     "Сезім түрлері бөлек жасушалар мен жолдар арқылы өтеді."
    ],
    [
     "Что отличает этот вариант: Различные модальности имеют отдельные популяции и пути.",
     "What distinguishes this choice: Different modalities use distinct cell populations and pathways.",
     "Бұл нұсқаның айырмасы: Сезім түрлері бөлек жасушалар мен жолдар арқылы өтеді."
    ]
   ],
   [
    "b",
    [
     "Чувствительные волокна всегда распределены хаотично",
     "Sensory fibers are always arranged randomly",
     "Сезімтал талшықтар үнемі ретсіз орналасады"
    ],
    [
     "Подобная ограниченность согласуется с частичной топографией.",
     "Restricted loss is consistent with partial somatotopic involvement.",
     "Шектеулі тапшылық картаның бөлігі зақымдануына сай."
    ],
    [
     "Что отличает этот вариант: Подобная ограниченность согласуется с частичной топографией.",
     "What distinguishes this choice: Restricted loss is consistent with partial somatotopic involvement.",
     "Бұл нұсқаның айырмасы: Шектеулі тапшылық картаның бөлігі зақымдануына сай."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "synthesis",
  "title": [
   "Граница обобщения",
   "What to generalize",
   "Жалпылау шегі"
  ],
  "situation": [
   "Статья описывает необычное единичное наблюдение.",
   "This report describes an unusual individual case.",
   "Мақала ерекше жеке жағдайды сипаттайды."
  ],
  "newData": [
   "У этого пациента карта и МРТ поддержали нетипичную стволовую локализацию.",
   "In this patient the map and MRI supported an unusual brainstem localization.",
   "Бұл пациентте карта мен МРТ ми сабауындағы әдеттен тыс орналасуды қолдады."
  ],
  "task": [
   "Какой итог сохраняет пользу и ограничение наблюдения?",
   "Which conclusion preserves both the insight and its limit?",
   "Жағдайдың пайдасы мен шектеуін қандай қорытынды сақтайды?"
  ],
  "mechanism": [
   "Чувствительный уровень полезен как признак, но локализацию уточняют по модальности, стороне и независимым данным.",
   "A sensory level is a useful sign; localization also needs modality, side, and independent findings.",
   "Сезімталдық деңгейі пайдалы белгі; ошақты нақтылауда сезім түрі, жағы және тәуелсіз деректер қажет."
  ],
  "options": [
   [
    "c",
    [
     "Карта вообще не нужна при визуализации",
     "Imaging makes sensory mapping pointless",
     "Бейнелеу болса сезім картасы қажет емес"
    ],
    [
     "Карта нужна, чтобы проверить соответствие найденного очага симптомам.",
     "The map helps check whether the lesion matches the symptoms.",
     "Карта табылған ошақтың симптомға сай келуін тексереді."
    ],
    [
     "Что отличает этот вариант: Карта нужна, чтобы проверить соответствие найденного очага симптомам.",
     "What distinguishes this choice: The map helps check whether the lesion matches the symptoms.",
     "Бұл нұсқаның айырмасы: Карта табылған ошақтың симптомға сай келуін тексереді."
    ]
   ],
   [
    "a",
    [
     "Сенсорная карта не доказывает один этаж поражения",
     "A sensory map does not prove a single lesion level",
     "Сезім картасы зақымның бір ғана деңгейін дәлелдемейді"
    ],
    [
     "У этого пациента карта и МРТ поддержали нетипичную стволовую локализацию.",
     "In this patient the map and MRI supported an unusual brainstem localization.",
     "Бұл пациентте карта мен МРТ ми сабауындағы әдеттен тыс орналасуды қолдады."
    ],
    [
     "Чувствительный уровень полезен как признак, но локализацию уточняют по модальности, стороне и независимым данным.",
     "A sensory level is a useful sign; localization also needs modality, side, and independent findings.",
     "Сезімталдық деңгейі пайдалы белгі; ошақты нақтылауда сезім түрі, жағы және тәуелсіз деректер қажет."
    ]
   ],
   [
    "b",
    [
     "Любая граница означает инфаркт ствола",
     "Every sensory boundary means a brainstem infarct",
     "Кез келген шекара ми сабауы инфарктын білдіреді"
    ],
    [
     "Единичный случай этого не доказывает.",
     "One case does not justify that claim.",
     "Бір жағдай мұны дәлелдемейді."
    ],
    [
     "Что отличает этот вариант: Единичный случай этого не доказывает.",
     "What distinguishes this choice: One case does not justify that claim.",
     "Бұл нұсқаның айырмасы: Бір жағдай мұны дәлелдемейді."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m10R42(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m10R42Id,moduleId:10,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"published-case",documented:meta.documented.map(copy),adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-10-"+m10R42Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
