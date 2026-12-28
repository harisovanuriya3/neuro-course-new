import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m4R53Id = "vp42plus-m04-06";
const meta = {
 "title": [
  "Тепло и касание после анестезии",
  "Warmth and touch after anesthesia",
  "Жансыздандырудан кейін жылу мен жанасу"
 ],
 "opening": [
  "После процедуры под наблюдением врача пациент говорит, что одна область ноги кажется непривычной: ткань ощущается, а тепло различается хуже.",
  "A fictional patient notices an unfamiliar feeling in one part of the leg after a supervised procedure: fabric is still felt, but warmth is less clear.",
  "Дәрігер бақылауындағы процедурадан соң ойдан шығарылған пациент аяғының бір аймағы өзгеше екенін айтады: мата сезіледі, жылуды ажырату нашар."
 ],
 "profile": [
  "Вымышленный пациент, 39 лет",
  "Fictional 39-year-old patient",
  "Ойдан шығарылған 39 жастағы пациент"
 ],
 "summary": [
  "Временное уменьшение натриевой проводимости затрудняет проведение импульсов. Разные сенсорные пробы не измеряют одну и ту же группу волокон.",
  "Temporary suppression of sodium conductance makes impulse propagation harder. Sensory tests do not all sample the same fiber populations.",
  "Натрий өткізгіштігінің уақытша төмендеуі импульс өткізуін қиындатады. Сезім сынамалары бір ғана талшық тобын өлшемейді."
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
 "citation": "Brennum et al. (1992), Quantitative sensory examination in human epidural anaesthesia and analgesia: effects of lidocaine. DOI 10.1016/0304-3959(92)90005-V",
 "href": "https://pubmed.ncbi.nlm.nih.gov/1454401/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Карта жалобы",
   "Symptom map",
   "Шағым картасы"
  ],
  "situation": [
   "До процедуры эту разницу пациент не отмечал.",
   "The patient did not report the difference before the procedure.",
   "Процедураға дейін пациент бұл айырманы байқамаған."
  ],
  "newData": [
   "Новое ощущение ограничено той частью ноги, которую осматривает врач.",
   "The new sensation is limited to the part of the leg being assessed.",
   "Жаңа сезім дәрігер тексерген аяқ бөлігімен шектелген."
  ],
  "task": [
   "Что уместно записать до дальнейших измерений?",
   "What should be documented before further measurements?",
   "Қосымша өлшемге дейін нені жазу орынды?"
  ],
  "mechanism": [
   "Пространственная граница и время начала помогают связать возможный регионарный эффект с картой, но не доказывают механизм.",
   "Spatial boundary and timing support a regional hypothesis without proving mechanism.",
   "Аймақ шекарасы мен басталу уақыты аймақтық болжамды қолдайды, бірақ механизмді дәлелдемейді."
  ],
  "options": [
   [
    "c",
    [
     "Доказано повреждение коры",
     "Cortical injury is proven",
     "Қыртыс зақымы дәлелденді"
    ],
    [
     "Одного времени начала для такой локализации недостаточно.",
     "Onset timing alone cannot localize a cortical lesion.",
     "Басталу уақыты қыртыс ошағын жалғыз анықтамайды."
    ],
    [
     "Что отличает этот вариант: Одного времени начала для такой локализации недостаточно.",
     "What distinguishes this choice: Onset timing alone cannot localize a cortical lesion.",
     "Бұл нұсқаның айырмасы: Басталу уақыты қыртыс ошағын жалғыз анықтамайды."
    ]
   ],
   [
    "a",
    [
     "Новая регионарная жалоба после процедуры",
     "New regional symptom after the procedure",
     "Процедурадан кейінгі жаңа аймақтық шағым"
    ],
    [
     "Новое ощущение ограничено той частью ноги, которую осматривает врач.",
     "The new sensation is limited to the part of the leg being assessed.",
     "Жаңа сезім дәрігер тексерген аяқ бөлігімен шектелген."
    ],
    [
     "Пространственная граница и время начала помогают связать возможный регионарный эффект с картой, но не доказывают механизм.",
     "Spatial boundary and timing support a regional hypothesis without proving mechanism.",
     "Аймақ шекарасы мен басталу уақыты аймақтық болжамды қолдайды, бірақ механизмді дәлелдемейді."
    ]
   ],
   [
    "b",
    [
     "Потеря чувствительности всех конечностей",
     "Sensory loss in every limb",
     "Барлық аяқ-қолдың сезім жоғалуы"
    ],
    [
     "Жалоба локализована в части ноги.",
     "The complaint is limited to one region of the leg.",
     "Шағым аяқтың бір бөлігімен шектеледі."
    ],
    [
     "Что отличает этот вариант: Жалоба локализована в части ноги.",
     "What distinguishes this choice: The complaint is limited to one region of the leg.",
     "Бұл нұсқаның айырмасы: Шағым аяқтың бір бөлігімен шектеледі."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Что именно изменилось",
   "Which modality changed?",
   "Нақты не өзгерді?"
  ],
  "situation": [
   "Врач проверяет лёгкое касание и безопасный температурный стимул.",
   "The clinician checks light touch and safe temperature discrimination.",
   "Дәрігер жеңіл жанасу мен қауіпсіз температура әсерін тексереді."
  ],
  "newData": [
   "Касание обнаруживается, слабое тепло распознаётся хуже на исследуемом участке.",
   "Touch is detected; mild warmth is less readily recognized in the affected area.",
   "Жанасу анықталады, сол аймақта әлсіз жылу нашар танылады."
  ],
  "task": [
   "Как лучше описать эту комбинацию?",
   "How should the combination be described?",
   "Осы үйлесімді қалай сипаттаймыз?"
  ],
  "mechanism": [
   "Неодинаковые изменения модальностей совместимы с дифференциальным воздействием на передачу.",
   "Unequal modality changes are compatible with differential effects on transmission.",
   "Сезім түрлерінің бірдей өзгермеуі өткізуге таңдамалы әсермен үйлеседі."
  ],
  "options": [
   [
    "a",
    [
     "Неравномерное изменение сенсорных модальностей",
     "Unequal changes across sensory modalities",
     "Сезім түрлерінің әркелкі өзгеруі"
    ],
    [
     "Касание обнаруживается, слабое тепло распознаётся хуже на исследуемом участке.",
     "Touch is detected; mild warmth is less readily recognized in the affected area.",
     "Жанасу анықталады, сол аймақта әлсіз жылу нашар танылады."
    ],
    [
     "Неодинаковые изменения модальностей совместимы с дифференциальным воздействием на передачу.",
     "Unequal modality changes are compatible with differential effects on transmission.",
     "Сезім түрлерінің бірдей өзгермеуі өткізуге таңдамалы әсермен үйлеседі."
    ]
   ],
   [
    "b",
    [
     "Все чувствительные ответы полностью отсутствуют",
     "Every sensory response is absent",
     "Барлық сезім жауабы мүлде жоқ"
    ],
    [
     "Касание сохраняется.",
     "Touch is preserved.",
     "Жанасу сақталған."
    ],
    [
     "Что отличает этот вариант: Касание сохраняется.",
     "What distinguishes this choice: Touch is preserved.",
     "Бұл нұсқаның айырмасы: Жанасу сақталған."
    ]
   ],
   [
    "c",
    [
     "Снижение одной модальности доказывает потерю мышечной силы",
     "Loss of one sensation proves motor weakness",
     "Бір сезімнің азаюы бұлшықет әлсіздігін дәлелдейді"
    ],
    [
     "Для силы нужна другая проба.",
     "Power requires a separate test.",
     "Күшке бөлек сынама керек."
    ],
    [
     "Что отличает этот вариант: Для силы нужна другая проба.",
     "What distinguishes this choice: Power requires a separate test.",
     "Бұл нұсқаның айырмасы: Күшке бөлек сынама керек."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "local",
  "title": [
   "Условия сравнения",
   "Comparison conditions",
   "Салыстыру жағдайы"
  ],
  "situation": [
   "В одинаковых условиях проверили симметричный участок.",
   "The mirrored site was tested under matching conditions.",
   "Қарсы симметриялы аймақ бірдей жағдайда тексерілді."
  ],
  "newData": [
   "Противоположный участок различает слабое тепло; на исследуемой стороне ощущение слабее.",
   "The opposite site detects mild warmth; detection is poorer in the examined area.",
   "Қарсы аймақ әлсіз жылуды сезеді; зерттелген жерде сезім төмен."
  ],
  "task": [
   "Что даёт сравнение сторон?",
   "What does the side check add?",
   "Екі жақты салыстыру не қосады?"
  ],
  "mechanism": [
   "Другая сторона служит внутренним контролем для фиксированного стимула, а не объясняет всю причину.",
   "The mirrored site provides an internal control for the stimulus but does not establish the full cause.",
   "Қарсы жақ сол әсерге ішкі бақылау болады, бірақ себепті толық дәлелдемейді."
  ],
  "options": [
   [
    "b",
    [
     "Обе стороны реагируют одинаково",
     "Both sides respond identically",
     "Екі жақ бірдей жауап береді"
    ],
    [
     "Найдено различие между сторонами.",
     "The sides differed.",
     "Жақтар арасында айырмашылық табылды."
    ],
    [
     "Что отличает этот вариант: Найдено различие между сторонами.",
     "What distinguishes this choice: The sides differed.",
     "Бұл нұсқаның айырмасы: Жақтар арасында айырмашылық табылды."
    ]
   ],
   [
    "c",
    [
     "Сила и температура стали одним показателем",
     "Strength and temperature become one measure",
     "Күш пен температура бір өлшем болды"
    ],
    [
     "Сравнено ощущение температуры, не сокращение мышцы.",
     "Temperature detection was compared, not muscle contraction.",
     "Бұлшықет жиырылуы емес, температура сезімі салыстырылған."
    ],
    [
     "Что отличает этот вариант: Сравнено ощущение температуры, не сокращение мышцы.",
     "What distinguishes this choice: Temperature detection was compared, not muscle contraction.",
     "Бұл нұсқаның айырмасы: Бұлшықет жиырылуы емес, температура сезімі салыстырылған."
    ]
   ],
   [
    "a",
    [
     "Снижение относится к определённой зоне",
     "The reduction is regional",
     "Төмендеу нақты аймаққа қатысты"
    ],
    [
     "Противоположный участок различает слабое тепло; на исследуемой стороне ощущение слабее.",
     "The opposite site detects mild warmth; detection is poorer in the examined area.",
     "Қарсы аймақ әлсіз жылуды сезеді; зерттелген жерде сезім төмен."
    ],
    [
     "Другая сторона служит внутренним контролем для фиксированного стимула, а не объясняет всю причину.",
     "The mirrored site provides an internal control for the stimulus but does not establish the full cause.",
     "Қарсы жақ сол әсерге ішкі бақылау болады, бірақ себепті толық дәлелдемейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "compare",
  "title": [
   "Проведение импульса",
   "Impulse propagation",
   "Импульсті өткізу"
  ],
  "situation": [
   "В карте указано временное воздействие местного анестетика.",
   "The chart documents temporary local anesthetic exposure.",
   "Картада жергілікті жансыздандырғыштың уақытша әсері жазылған."
  ],
  "newData": [
   "Модель рассматривает уменьшение доступного натриевого тока в участке аксона.",
   "The model considers reduced available sodium current in an axon segment.",
   "Модель аксон бөлігіндегі қолжетімді натрий тогының азаюын қарастырады."
  ],
  "task": [
   "Почему сигнал может не пройти через участок?",
   "Why can the impulse fail to cross that segment?",
   "Неліктен импульс сол бөліктен өтпей қалуы мүмкін?"
  ],
  "mechanism": [
   "Без достаточного натриевого входа деполяризация соседнего участка может не достигнуть порога для регенерации импульса.",
   "Without sufficient sodium current, adjacent membrane may not reach threshold to regenerate the impulse.",
   "Натрий тогы жеткіліксіз болса, көрші мембрана импульсті қайта тудыру табалдырығына жетпеуі мүмкін."
  ],
  "options": [
   [
    "b",
    [
     "Обязательно растёт проведение всех импульсов",
     "Propagation necessarily improves for all impulses",
     "Барлық импульстің өткізілуі міндетті жақсарады"
    ],
    [
     "Уменьшение возбуждающего тока делает проведение менее надёжным.",
     "Less inward excitatory current makes conduction less reliable.",
     "Ішке бағытталған қоздыру тогы азайса, өткізу сенімі төмендейді."
    ],
    [
     "Что отличает этот вариант: Уменьшение возбуждающего тока делает проведение менее надёжным.",
     "What distinguishes this choice: Less inward excitatory current makes conduction less reliable.",
     "Бұл нұсқаның айырмасы: Ішке бағытталған қоздыру тогы азайса, өткізу сенімі төмендейді."
    ]
   ],
   [
    "a",
    [
     "Снижен запас надёжности проведения",
     "Safety margin for conduction is reduced",
     "Өткізу сенімділігінің қоры азаяды"
    ],
    [
     "Модель рассматривает уменьшение доступного натриевого тока в участке аксона.",
     "The model considers reduced available sodium current in an axon segment.",
     "Модель аксон бөлігіндегі қолжетімді натрий тогының азаюын қарастырады."
    ],
    [
     "Без достаточного натриевого входа деполяризация соседнего участка может не достигнуть порога для регенерации импульса.",
     "Without sufficient sodium current, adjacent membrane may not reach threshold to regenerate the impulse.",
     "Натрий тогы жеткіліксіз болса, көрші мембрана импульсті қайта тудыру табалдырығына жетпеуі мүмкін."
    ]
   ],
   [
    "c",
    [
     "Термический рецептор обязан быть разрушен",
     "The thermal receptor must have been destroyed",
     "Температура рецепторы міндетті түрде жойылған"
    ],
    [
     "Временная блокада проведения не требует гибели рецептора.",
     "Temporary conduction block does not require receptor destruction.",
     "Өткізудің уақытша бөгелуіне рецептор жойылуы қажет емес."
    ],
    [
     "Что отличает этот вариант: Временная блокада проведения не требует гибели рецептора.",
     "What distinguishes this choice: Temporary conduction block does not require receptor destruction.",
     "Бұл нұсқаның айырмасы: Өткізудің уақытша бөгелуіне рецептор жойылуы қажет емес."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Повторная проба",
   "Repeat examination",
   "Қайталама тексеру"
  ],
  "situation": [
   "Регион оценивают второй раз после завершения периода действия.",
   "The region is examined again after the effect has worn off.",
   "Әсер кезеңі аяқталған соң аймақ қайта тексерілді."
  ],
  "newData": [
   "Ощущение тепла приблизилось к исходному уровню, касание осталось доступным.",
   "Warmth detection returns near baseline, while touch remains detectable.",
   "Жылуды сезу бастапқы деңгейге жуықтады, жанасу сақталды."
  ],
  "task": [
   "Что добавляет обратимость?",
   "What does reversibility add?",
   "Қайтымдылық не қосады?"
  ],
  "mechanism": [
   "Восстановление после ограниченного воздействия поддерживает функциональный, а не постоянный разрушительный процесс.",
   "Recovery after a transient exposure supports a functional rather than permanently destructive process.",
   "Уақытша әсерден кейін қалпына келу қайтымсыз бұзылысты емес, функционалдық өзгерісті қолдайды."
  ],
  "options": [
   [
    "c",
    [
     "Сигнал никогда не менялся",
     "The signal never changed",
     "Сигнал еш өзгермеді"
    ],
    [
     "Изменилось распознавание тепла.",
     "Warmth recognition changed.",
     "Жылуды тану өзгерген."
    ],
    [
     "Что отличает этот вариант: Изменилось распознавание тепла.",
     "What distinguishes this choice: Warmth recognition changed.",
     "Бұл нұсқаның айырмасы: Жылуды тану өзгерген."
    ]
   ],
   [
    "b",
    [
     "Доказывает необратимую гибель рецепторов",
     "Proves irreversible receptor loss",
     "Рецепторлардың қайтымсыз жойылуын дәлелдейді"
    ],
    [
     "Наблюдение говорит о восстановлении качества ощущения.",
     "The quality of sensation recovered.",
     "Сезім сапасы қалпына келген."
    ],
    [
     "Что отличает этот вариант: Наблюдение говорит о восстановлении качества ощущения.",
     "What distinguishes this choice: The quality of sensation recovered.",
     "Бұл нұсқаның айырмасы: Сезім сапасы қалпына келген."
    ]
   ],
   [
    "a",
    [
     "Поддерживает временное изменение передачи",
     "Supports a temporary transmission effect",
     "Берілудің уақытша өзгерісін қолдайды"
    ],
    [
     "Ощущение тепла приблизилось к исходному уровню, касание осталось доступным.",
     "Warmth detection returns near baseline, while touch remains detectable.",
     "Жылуды сезу бастапқы деңгейге жуықтады, жанасу сақталды."
    ],
    [
     "Восстановление после ограниченного воздействия поддерживает функциональный, а не постоянный разрушительный процесс.",
     "Recovery after a transient exposure supports a functional rather than permanently destructive process.",
     "Уақытша әсерден кейін қалпына келу қайтымсыз бұзылысты емес, функционалдық өзгерісті қолдайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "synthesis",
  "title": [
   "Границы механизма",
   "Mechanistic limits",
   "Механизм шегі"
  ],
  "situation": [
   "Тип каждого аксона у пациента не измерялся.",
   "Individual axon types were not measured in this patient.",
   "Пациенттің жеке аксондарының түрі өлшенген жоқ."
  ],
  "newData": [
   "Результаты осмотра показывают избирательное, обратимое изменение.",
   "The examination shows a selective and reversible change.",
   "Тексеру таңдамалы, қайтымды өзгерісті көрсетеді."
  ],
  "task": [
   "Как сформулировать общий вывод?",
   "What overall conclusion is appropriate?",
   "Жалпы қорытынды қалай жазылады?"
  ],
  "mechanism": [
   "Мембранная блокада может объяснять часть явления, но сенсорный тест не измеряет непосредственно каждый канал или волокно.",
   "Membrane block can explain part of the result; sensory tests do not directly record each channel or fiber.",
   "Мембраналық бөгеліс нәтиженің бір бөлігін түсіндіре алады; сынама әр арна мен талшықты тікелей жазбайды."
  ],
  "options": [
   [
    "a",
    [
     "Временный модально-избирательный эффект согласуется с изменением проводимости",
     "A reversible selective effect fits altered conduction",
     "Қайтымды таңдамалы әсер өткізудің өзгерісіне сай"
    ],
    [
     "Результаты осмотра показывают избирательное, обратимое изменение.",
     "The examination shows a selective and reversible change.",
     "Тексеру таңдамалы, қайтымды өзгерісті көрсетеді."
    ],
    [
     "Мембранная блокада может объяснять часть явления, но сенсорный тест не измеряет непосредственно каждый канал или волокно.",
     "Membrane block can explain part of the result; sensory tests do not directly record each channel or fiber.",
     "Мембраналық бөгеліс нәтиженің бір бөлігін түсіндіре алады; сынама әр арна мен талшықты тікелей жазбайды."
    ]
   ],
   [
    "c",
    [
     "Этим подтверждён универсальный порядок выпадения всех ощущений",
     "A universal order of sensory losses is proven",
     "Барлық сезімнің жоғалу реті әмбебап екені дәлелденді"
    ],
    [
     "Здесь проверили ограниченный набор стимулов в одном сценарии.",
     "A limited set of stimuli was tested in one case.",
     "Бір жағдайда аз ғана әсер тексерілді."
    ],
    [
     "Что отличает этот вариант: Здесь проверили ограниченный набор стимулов в одном сценарии.",
     "What distinguishes this choice: A limited set of stimuli was tested in one case.",
     "Бұл нұсқаның айырмасы: Бір жағдайда аз ғана әсер тексерілді."
    ]
   ],
   [
    "b",
    [
     "Из пробы известна точная проводимость всех волокон",
     "The test measures exact conductance of every fiber",
     "Сынама әр талшық өткізгіштігін дәл өлшейді"
    ],
    [
     "Порог ощущения — поведенческая, не прямоканальная мера.",
     "A sensory threshold is behavioral, not a channel recording.",
     "Сезім табалдырығы мінездік өлшем, арна жазбасы емес."
    ],
    [
     "Что отличает этот вариант: Порог ощущения — поведенческая, не прямоканальная мера.",
     "What distinguishes this choice: A sensory threshold is behavioral, not a channel recording.",
     "Бұл нұсқаның айырмасы: Сезім табалдырығы мінездік өлшем, арна жазбасы емес."
    ]
   ]
  ],
  "correct": 0
 }
] as const;
export function m4R53(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m4R53Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-4-"+m4R53Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
