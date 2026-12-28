import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m4R51Id = "vp42plus-m04-04";
const meta = {
 "title": [
  "Травмы почти без боли",
  "Injuries with almost no pain",
  "Жарақат бар, ауырсыну жоқ"
 ],
 "opening": [
  "Пятнадцатилетняя пациентка с детства редко сообщает о боли, в том числе после подтверждённой травмы. Прикосновения она чувствует.",
  "A fictional 15-year-old girl rarely reports pain, even after a documented injury. She can feel touch.",
  "Ойдан шығарылған 15 жастағы қыз бала кезінен, анықталған жарақаттан кейін де сирек ауырсынған. Жанасуды сезеді."
 ],
 "profile": [
  "Вымышленная пациентка, 15 лет",
  "Fictional 15-year-old girl",
  "Ойдан шығарылған 15 жастағы қыз"
 ],
 "summary": [
  "Потеря функции NaV1.7 может ухудшить запускаемость болевых сигналов при сохранении других сенсорных функций.",
  "Loss of NaV1.7 function can impair nociceptive firing while sparing other sensory functions.",
  "NaV1.7 қызметі жоғалса, басқа сезім қызметтері сақталып, ауырсыну сигналының басталуы бұзылуы мүмкін."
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
 "citation": "Cox et al. (2006), An SCN9A channelopathy causes congenital inability to experience pain. DOI 10.1038/nature05413",
 "href": "https://pubmed.ncbi.nlm.nih.gov/17167479/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Жалоба семьи",
   "Family history",
   "Отбасы байқағаны"
  ],
  "situation": [
   "Семья приносит записи о прежних обращениях.",
   "The family brings prior medical records.",
   "Отбасы бұрынғы медициналық жазбаларды әкелді."
  ],
  "newData": [
   "Рентген подтвердил прежний перелом, хотя пациентка тогда почти не чувствовала боли.",
   "Imaging confirmed an earlier fracture that caused her little pain.",
   "Рентген бұрынғы сынықты растаған, бірақ пациент ауырсынуды дерлік сезбеген."
  ],
  "task": [
   "Какие два наблюдения нужно сохранить отдельно?",
   "Which two findings should be kept distinct?",
   "Қай екі деректі бөлек сақтау керек?"
  ],
  "mechanism": [
   "Повреждение ткани и переживание боли связаны, но одно нельзя измерять только по другому.",
   "Tissue injury and pain experience are related but not interchangeable measures.",
   "Тін зақымы мен ауырсыну байланысты, бірақ бірі екіншісін тікелей өлшемейді."
  ],
  "options": [
   [
    "c",
    [
     "Недостаточные сведения о факте травмы",
     "Insufficient evidence that an injury occurred",
     "Жарақат болғанына дерек жеткіліксіз"
    ],
    [
     "Медицинская запись содержит подтверждение.",
     "A clinical record documents the injury.",
     "Құжатта жарақат расталған."
    ],
    [
     "Что отличает этот вариант: Медицинская запись содержит подтверждение.",
     "What distinguishes this choice: A clinical record documents the injury.",
     "Бұл нұсқаның айырмасы: Құжатта жарақат расталған."
    ]
   ],
   [
    "b",
    [
     "Отсутствие повреждения, потому что боли не было",
     "No injury because pain was absent",
     "Ауырсыну болмағандықтан жарақат та болмаған"
    ],
    [
     "Изображение подтвердило перелом.",
     "Imaging confirmed a fracture.",
     "Сурет сынықты растады."
    ],
    [
     "Что отличает этот вариант: Изображение подтвердило перелом.",
     "What distinguishes this choice: Imaging confirmed a fracture.",
     "Бұл нұсқаның айырмасы: Сурет сынықты растады."
    ]
   ],
   [
    "a",
    [
     "Подтверждённое повреждение и необычно слабая боль",
     "Documented injury and unusually weak pain",
     "Расталған жарақат және әдеттен тыс әлсіз ауырсыну"
    ],
    [
     "Рентген подтвердил прежний перелом, хотя пациентка тогда почти не чувствовала боли.",
     "Imaging confirmed an earlier fracture that caused her little pain.",
     "Рентген бұрынғы сынықты растаған, бірақ пациент ауырсынуды дерлік сезбеген."
    ],
    [
     "Повреждение ткани и переживание боли связаны, но одно нельзя измерять только по другому.",
     "Tissue injury and pain experience are related but not interchangeable measures.",
     "Тін зақымы мен ауырсыну байланысты, бірақ бірі екіншісін тікелей өлшемейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Разные модальности",
   "Different sensory modalities",
   "Сезімнің бөлек түрлері"
  ],
  "situation": [
   "В безопасном наблюдении оценивают обычное касание и вибрацию.",
   "In a safe exam, touch and vibration are assessed.",
   "Қауіпсіз тексеруде жанасу мен діріл бағаланады."
  ],
  "newData": [
   "Лёгкое касание и вибрация распознаются с обеих сторон.",
   "Light touch and vibration are detected on both sides.",
   "Жеңіл жанасу мен діріл екі жақта сезіледі."
  ],
  "task": [
   "Что поддерживает сохранность этих модальностей?",
   "What does their preservation indicate?",
   "Осы сезімдердің сақталуы нені білдіреді?"
  ],
  "mechanism": [
   "Селективная утрата боли не равна отсутствию всякого сенсорного входа.",
   "Selective pain loss does not mean loss of all sensory input.",
   "Ауырсынудың таңдамалы жоғалуы барлық сезім сигналының жоғалуына тең емес."
  ],
  "options": [
   [
    "a",
    [
     "Некоторые сенсорные системы сохранны",
     "Some sensory functions remain intact",
     "Кейбір сезім жүйелері сақталған"
    ],
    [
     "Лёгкое касание и вибрация распознаются с обеих сторон.",
     "Light touch and vibration are detected on both sides.",
     "Жеңіл жанасу мен діріл екі жақта сезіледі."
    ],
    [
     "Селективная утрата боли не равна отсутствию всякого сенсорного входа.",
     "Selective pain loss does not mean loss of all sensory input.",
     "Ауырсынудың таңдамалы жоғалуы барлық сезім сигналының жоғалуына тең емес."
    ]
   ],
   [
    "c",
    [
     "Болевая чувствительность доказанно нормальна",
     "Pain detection is proven normal",
     "Ауырсыну сезімі қалыпты екені дәлелденді"
    ],
    [
     "Сохранное касание не проверяет болевой вход.",
     "Preserved touch does not test nociception.",
     "Сақталған жанасу ауырсыну кірісін тексермейді."
    ],
    [
     "Что отличает этот вариант: Сохранное касание не проверяет болевой вход.",
     "What distinguishes this choice: Preserved touch does not test nociception.",
     "Бұл нұсқаның айырмасы: Сақталған жанасу ауырсыну кірісін тексермейді."
    ]
   ],
   [
    "b",
    [
     "Повреждены абсолютно все афференты",
     "Every sensory afferent is impaired",
     "Барлық сезім талшығы зақымданған"
    ],
    [
     "Касание и вибрация продолжают восприниматься.",
     "Touch and vibration are still perceived.",
     "Жанасу мен діріл сезіледі."
    ],
    [
     "Что отличает этот вариант: Касание и вибрация продолжают восприниматься.",
     "What distinguishes this choice: Touch and vibration are still perceived.",
     "Бұл нұсқаның айырмасы: Жанасу мен діріл сезіледі."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "local",
  "title": [
   "Временной профиль",
   "Time course",
   "Уақыттық көрініс"
  ],
  "situation": [
   "Одинаковая картина описана в разном возрасте.",
   "A similar pattern is described at different ages.",
   "Ұқсас көрініс әр жаста сипатталған."
  ],
  "newData": [
   "Признаки заметны с раннего детства и не начались после одного недавнего события.",
   "The signs date back to early childhood rather than a recent isolated event.",
   "Белгі ерте балалық шақтан байқалған, бір жуырдағы оқиғадан басталмаған."
  ],
  "task": [
   "Какая гипотеза становится уместнее?",
   "Which hypothesis becomes more relevant?",
   "Қай болжам орындырақ болады?"
  ],
  "mechanism": [
   "Ранний устойчивый фенотип расширяет поиск до врождённых нарушений болевой системы.",
   "An early stable phenotype makes congenital nociceptive dysfunction relevant.",
   "Ерте тұрақты фенотип ауырсыну жүйесінің туа біткен бұзылысын қарастыруға негіз береді."
  ],
  "options": [
   [
    "c",
    [
     "Один недавний приступ объясняет все наблюдения",
     "One recent spell explains all observations",
     "Бір жуырдағы ұстама барлық деректі түсіндіреді"
    ],
    [
     "Хронология этого не поддерживает.",
     "The timeline does not support that.",
     "Уақыт реті оны қолдамайды."
    ],
    [
     "Что отличает этот вариант: Хронология этого не поддерживает.",
     "What distinguishes this choice: The timeline does not support that.",
     "Бұл нұсқаның айырмасы: Уақыт реті оны қолдамайды."
    ]
   ],
   [
    "a",
    [
     "Врождённое нарушение болевой чувствительности",
     "A congenital nociceptive disorder",
     "Ауырсыну сезімінің туа біткен бұзылысы"
    ],
    [
     "Признаки заметны с раннего детства и не начались после одного недавнего события.",
     "The signs date back to early childhood rather than a recent isolated event.",
     "Белгі ерте балалық шақтан байқалған, бір жуырдағы оқиғадан басталмаған."
    ],
    [
     "Ранний устойчивый фенотип расширяет поиск до врождённых нарушений болевой системы.",
     "An early stable phenotype makes congenital nociceptive dysfunction relevant.",
     "Ерте тұрақты фенотип ауырсыну жүйесінің туа біткен бұзылысын қарастыруға негіз береді."
    ]
   ],
   [
    "b",
    [
     "Недавняя травма, с которой всё началось",
     "Recent injury as the onset of all symptoms",
     "Бәрін бастаған жуырдағы жарақат"
    ],
    [
     "Ранние записи предшествуют ей.",
     "The earlier records predate it.",
     "Ерте жазбалар одан бұрын жасалған."
    ],
    [
     "Что отличает этот вариант: Ранние записи предшествуют ей.",
     "What distinguishes this choice: The earlier records predate it.",
     "Бұл нұсқаның айырмасы: Ерте жазбалар одан бұрын жасалған."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Что кодирует результат",
   "What the result encodes",
   "Нәтиже нені кодтайды?"
  ],
  "situation": [
   "Учебная карта включает молекулярное заключение о сниженной функции.",
   "The teaching chart includes a functional loss result.",
   "Оқу картасында қызметтің төмендеуі туралы молекулалық қорытынды бар."
  ],
  "newData": [
   "Два патогенных варианта SCN9A согласуются с потерей функции NaV1.7.",
   "Two pathogenic SCN9A variants are consistent with loss of NaV1.7 function.",
   "SCN9A генінің екі патогенді нұсқасы NaV1.7 қызметінің жоғалуына сай."
  ],
  "task": [
   "Какой класс канала непосредственно затронут?",
   "Which channel class is directly affected?",
   "Арнаның қай тобы тікелей зақымданған?"
  ],
  "mechanism": [
   "SCN9A кодирует субъединицу потенциал-зависимого натриевого канала NaV1.7.",
   "SCN9A encodes the voltage-gated sodium channel subunit NaV1.7.",
   "SCN9A кернеуге тәуелді NaV1.7 натрий арнасының бөлімін кодтайды."
  ],
  "options": [
   [
    "a",
    [
     "Потенциал-зависимый натриевый канал",
     "Voltage-gated sodium channel",
     "Кернеуге тәуелді натрий арнасы"
    ],
    [
     "Два патогенных варианта SCN9A согласуются с потерей функции NaV1.7.",
     "Two pathogenic SCN9A variants are consistent with loss of NaV1.7 function.",
     "SCN9A генінің екі патогенді нұсқасы NaV1.7 қызметінің жоғалуына сай."
    ],
    [
     "SCN9A кодирует субъединицу потенциал-зависимого натриевого канала NaV1.7.",
     "SCN9A encodes the voltage-gated sodium channel subunit NaV1.7.",
     "SCN9A кернеуге тәуелді NaV1.7 натрий арнасының бөлімін кодтайды."
    ]
   ],
   [
    "b",
    [
     "Хлоридный канал скелетной мышцы ClC-1",
     "Skeletal muscle ClC-1 chloride channel",
     "Қаңқа бұлшықетінің ClC-1 хлорид арнасы"
    ],
    [
     "ClC-1 кодируется другим геном.",
     "ClC-1 is encoded by a different gene.",
     "ClC-1 басқа генмен кодталады."
    ],
    [
     "Что отличает этот вариант: ClC-1 кодируется другим геном.",
     "What distinguishes this choice: ClC-1 is encoded by a different gene.",
     "Бұл нұсқаның айырмасы: ClC-1 басқа генмен кодталады."
    ]
   ],
   [
    "c",
    [
     "Кальциевый канал пресинаптического терминала",
     "Presynaptic voltage-gated calcium channel",
     "Пресинапстық кернеуге тәуелді кальций арнасы"
    ],
    [
     "Указанный белок проводит натрий, а не кальций.",
     "The specified channel conducts sodium, not calcium.",
     "Көрсетілген арна кальцийді емес, натрийді өткізеді."
    ],
    [
     "Что отличает этот вариант: Указанный белок проводит натрий, а не кальций.",
     "What distinguishes this choice: The specified channel conducts sodium, not calcium.",
     "Бұл нұсқаның айырмасы: Көрсетілген арна кальцийді емес, натрийді өткізеді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Порог болевого входа",
   "Nociceptor threshold",
   "Ноцицептор табалдырығы"
  ],
  "situation": [
   "Учебная схема связывает канал с возбуждением ноцицептора.",
   "The teaching model links the channel to nociceptor excitability.",
   "Оқу моделі арнаны ноцицептор қозғыштығымен байланыстырады."
  ],
  "newData": [
   "NaV1.7 помогает усиливать начальную деполяризацию в болевых нейронах.",
   "NaV1.7 helps amplify early depolarization in nociceptive neurons.",
   "NaV1.7 ауырсыну нейрондарындағы бастапқы деполяризацияны күшейтуге көмектеседі."
  ],
  "task": [
   "Что совместимо с потерей его функции?",
   "What fits a loss of its function?",
   "Қызметінің жоғалуымен не үйлеседі?"
  ],
  "mechanism": [
   "Уменьшение вклада натриевого тока затрудняет достижение порога и запуск болевого сигнала.",
   "Reduced sodium current contribution makes threshold and firing harder to reach.",
   "Натрий тогының үлесі азайса, табалдырыққа жету және ауырсыну сигналын бастау қиындайды."
  ],
  "options": [
   [
    "b",
    [
     "Обязательное усиление каждого болевого импульса",
     "Each pain impulse becomes stronger",
     "Әр ауырсыну импульсі міндетті күшейеді"
    ],
    [
     "Модель потери функции предполагает ослабление запуска.",
     "A loss-of-function model instead impairs spike initiation.",
     "Қызмет жоғалуы импульстің басталуын әлсіретеді."
    ],
    [
     "Что отличает этот вариант: Модель потери функции предполагает ослабление запуска.",
     "What distinguishes this choice: A loss-of-function model instead impairs spike initiation.",
     "Бұл нұсқаның айырмасы: Қызмет жоғалуы импульстің басталуын әлсіретеді."
    ]
   ],
   [
    "c",
    [
     "Касание и вибрация обязаны исчезнуть",
     "Touch and vibration must disappear",
     "Жанасу мен діріл міндетті түрде жоғалады"
    ],
    [
     "Они сохранены в осмотре.",
     "They remain intact on examination.",
     "Тексеруде олар сақталған."
    ],
    [
     "Что отличает этот вариант: Они сохранены в осмотре.",
     "What distinguishes this choice: They remain intact on examination.",
     "Бұл нұсқаның айырмасы: Тексеруде олар сақталған."
    ]
   ],
   [
    "a",
    [
     "Меньше надёжных болевых импульсов",
     "Less reliable nociceptive firing",
     "Ауырсыну импульсі сенімсіз болады"
    ],
    [
     "NaV1.7 помогает усиливать начальную деполяризацию в болевых нейронах.",
     "NaV1.7 helps amplify early depolarization in nociceptive neurons.",
     "NaV1.7 ауырсыну нейрондарындағы бастапқы деполяризацияны күшейтуге көмектеседі."
    ],
    [
     "Уменьшение вклада натриевого тока затрудняет достижение порога и запуск болевого сигнала.",
     "Reduced sodium current contribution makes threshold and firing harder to reach.",
     "Натрий тогының үлесі азайса, табалдырыққа жету және ауырсыну сигналын бастау қиындайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "synthesis",
  "title": [
   "Вывод и его граница",
   "Conclusion and its limit",
   "Қорытынды және оның шегі"
  ],
  "situation": [
   "Это разбор механизма, а не инструкция по проверке боли.",
   "The case explains a mechanism, not a way to provoke pain.",
   "Жағдай механизмді түсіндіреді, ауырсынуды әдейі туғызу тәсілі емес."
  ],
  "newData": [
   "Раннее снижение боли сочетается с сохранным касанием и молекулярным результатом.",
   "Early pain loss coexists with preserved touch and a supporting molecular finding.",
   "Ерте ауырсыну тапшылығы сақталған жанасумен және молекулалық дерекпен үйлеседі."
  ],
  "task": [
   "Как записать вывод, не преувеличивая?",
   "What appropriately limited conclusion can be recorded?",
   "Қорытындыны асырмай қалай жазған жөн?"
  ],
  "mechanism": [
   "Данные поддерживают селективное нарушение ноцицепции; они не измеряют канал в каждой нервной клетке.",
   "Findings support selective nociceptive dysfunction; they do not measure channels in every neuron.",
   "Деректер таңдамалы ноцицепция бұзылысын қолдайды; әр нейронның арнасы өлшенген жоқ."
  ],
  "options": [
   [
    "b",
    [
     "Боль обязательно отражает все повреждения тканей",
     "Pain necessarily detects every tissue injury",
     "Ауырсыну әр тін зақымын міндетті көрсетеді"
    ],
    [
     "Документированная травма прошла почти без боли.",
     "The documented injury caused little pain.",
     "Расталған жарақат дерлік ауыртпаған."
    ],
    [
     "Что отличает этот вариант: Документированная травма прошла почти без боли.",
     "What distinguishes this choice: The documented injury caused little pain.",
     "Бұл нұсқаның айырмасы: Расталған жарақат дерлік ауыртпаған."
    ]
   ],
   [
    "a",
    [
     "Болевой сигнал ослаблен без общей потери чувствительности",
     "Pain signaling is weakened without global sensory loss",
     "Жалпы сезім сақталса да ауырсыну сигналы әлсіреген"
    ],
    [
     "Раннее снижение боли сочетается с сохранным касанием и молекулярным результатом.",
     "Early pain loss coexists with preserved touch and a supporting molecular finding.",
     "Ерте ауырсыну тапшылығы сақталған жанасумен және молекулалық дерекпен үйлеседі."
    ],
    [
     "Данные поддерживают селективное нарушение ноцицепции; они не измеряют канал в каждой нервной клетке.",
     "Findings support selective nociceptive dysfunction; they do not measure channels in every neuron.",
     "Деректер таңдамалы ноцицепция бұзылысын қолдайды; әр нейронның арнасы өлшенген жоқ."
    ]
   ],
   [
    "c",
    [
     "Точный ток измерен во всех ноцицепторах",
     "Exact current measured in every nociceptor",
     "Барлық ноцицепторда ток дәл өлшенді"
    ],
    [
     "Клиническая карта не содержит таких записей.",
     "The chart contains no such recordings.",
     "Картада ондай жазба жоқ."
    ],
    [
     "Что отличает этот вариант: Клиническая карта не содержит таких записей.",
     "What distinguishes this choice: The chart contains no such recordings.",
     "Бұл нұсқаның айырмасы: Картада ондай жазба жоқ."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m4R51(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m4R51Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-4-"+m4R51Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
