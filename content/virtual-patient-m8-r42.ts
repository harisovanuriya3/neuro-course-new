import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m8R42Id = "foot-drop-without-clonus";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Стопа не поднимается","The foot will not lift","Табан көтерілмейді"],"opening":["Мужчина обратился после недели затруднений при подъёме правой стопы.","A man presents after a week of trouble lifting his right foot.","Ер адам оң табанын көтере алмай жүргеніне бір апта болды."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Моторная область ноги близка к медиальному краю полушария, а её выход преимущественно перекрёстный.","The leg motor representation lies near the medial hemisphere and its output is mainly crossed.","Аяқтың қимыл аймағы сыңардың медиалдық шетіне жақын, одан шығатын жол көбіне айқасады."],"doc":[["Слабость в правой передней большеберцовой мышце и разгибателе пальцев.","Weakness in right tibialis anterior and toe extensor.","Оң алдыңғы асықты жілік бұлшық еті мен бақай жазғышы әлсіз."],["Травмы не было, чувствительность на тыле стопы сохранена.","There was no recent injury and dorsal foot sensation was intact.","Жуырдағы жарақат жоқ, табан үстінің сезімі сақталған."],["Не было знака Бабинского и клонуса; глубокие рефлексы нормальные.","No Babinski sign or clonus; deep tendon reflexes were normal.","Бабинский белгісі мен клонус жоқ; терең рефлекстер қалыпты."]],"citation":"Kim et al. Cerebral Infarction Presenting with Unilateral Isolated Foot Drop.","href":"https://doi.org/10.3340/jkns.2014.56.3.254"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Что ослабло",
   "What became weak",
   "Не әлсіреді"
  ],
  "newData": [
   "Слабость в правой передней большеберцовой мышце и разгибателе пальцев.",
   "Weakness in right tibialis anterior and toe extensor.",
   "Оң алдыңғы асықты жілік бұлшық еті мен бақай жазғышы әлсіз."
  ],
  "mechanism": [
   "Осмотр выявил локальную слабость мышц тыльного сгибания, а не общую слабость.",
   "Examination found a focal dorsiflexion deficit rather than generalized weakness.",
   "Тексеру жалпы әлсіздікті емес, табанды көтеретін бұлшық еттердің әлсіздігін тапты."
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
     "Снижение общей силы",
     "Generalized loss of strength",
     "Жалпы күштің төмендеуі"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Осмотр выявил локальную слабость мышц тыльного сгибания, а не общую слабость.",
     "Compare with the key observation: Examination found a focal dorsiflexion deficit rather than generalized weakness.",
     "Негізгі бақылаумен салыстырыңыз: Тексеру жалпы әлсіздікті емес, табанды көтеретін бұлшық еттердің әлсіздігін тапты."
    ]
   ],
   [
    "overreach",
    [
     "Изолированная потеря чувствительности",
     "Isolated sensory loss",
     "Оқшау сезім жоғалуы"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Осмотр выявил локальную слабость мышц тыльного сгибания, а не общую слабость.",
     "That option does not follow from the record. Examination found a focal dorsiflexion deficit rather than generalized weakness.",
     "Бұл нұсқа жазбадан шықпайды. Тексеру жалпы әлсіздікті емес, табанды көтеретін бұлшық еттердің әлсіздігін тапты."
    ]
   ],
   [
    "evidence",
    [
     "Локальная двигательная жалоба",
     "A focal motor complaint",
     "Жергілікті қимыл шағымы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Осмотр выявил локальную слабость мышц тыльного сгибания, а не общую слабость.",
     "Examination found a focal dorsiflexion deficit rather than generalized weakness.",
     "Тексеру жалпы әлсіздікті емес, табанды көтеретін бұлшық еттердің әлсіздігін тапты."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "context",
  "title": [
   "Травма и чувствительность",
   "Injury and sensation",
   "Жарақат және сезімталдық"
  ],
  "newData": [
   "Травмы не было, чувствительность на тыле стопы сохранена.",
   "There was no recent injury and dorsal foot sensation was intact.",
   "Жуырдағы жарақат жоқ, табан үстінің сезімі сақталған."
  ],
  "mechanism": [
   "Эти сведения не исчерпывают дифференциальную локализацию.",
   "These facts do not settle the differential localization.",
   "Бұл деректер зақым орнын толық ажыратпайды."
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
     "Доказана травма малоберцового нерва",
     "Traumatic fibular nerve injury is proven",
     "Кіші жіліншік жүйкесі жарақаты дәлелденді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Эти сведения не исчерпывают дифференциальную локализацию.",
     "Compare with the key observation: These facts do not settle the differential localization.",
     "Негізгі бақылаумен салыстырыңыз: Бұл деректер зақым орнын толық ажыратпайды."
    ]
   ],
   [
    "evidence",
    [
     "Сохранить несколько уровней локализации",
     "Keep more than one localization in view",
     "Бірнеше зақым деңгейін ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Эти сведения не исчерпывают дифференциальную локализацию.",
     "These facts do not settle the differential localization.",
     "Бұл деректер зақым орнын толық ажыратпайды."
    ]
   ],
   [
    "overreach",
    [
     "Доказана двусторонняя полинейропатия",
     "Bilateral polyneuropathy is proven",
     "Екіжақты полинейропатия дәлелденді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Эти сведения не исчерпывают дифференциальную локализацию.",
     "That option does not follow from the record. These facts do not settle the differential localization.",
     "Бұл нұсқа жазбадан шықпайды. Бұл деректер зақым орнын толық ажыратпайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Рефлексы",
   "Reflex findings",
   "Рефлекстер"
  ],
  "newData": [
   "Не было знака Бабинского и клонуса; глубокие рефлексы нормальные.",
   "No Babinski sign or clonus; deep tendon reflexes were normal.",
   "Бабинский белгісі мен клонус жоқ; терең рефлекстер қалыпты."
  ],
  "mechanism": [
   "Отсутствие типичных пирамидных знаков не исключает малый корковый очаг.",
   "No classic pyramidal signs does not exclude a small cortical lesion.",
   "Пирамидалық белгінің болмауы шағын қыртыстық ошақты жоққа шығармайды."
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
     "Положительный Бабинский локализует очаг",
     "A positive Babinski sign localizes the lesion",
     "Оң Бабинский белгісі ошақ орнын көрсетеді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Отсутствие типичных пирамидных знаков не исключает малый корковый очаг.",
     "Compare with the key observation: No classic pyramidal signs does not exclude a small cortical lesion.",
     "Негізгі бақылаумен салыстырыңыз: Пирамидалық белгінің болмауы шағын қыртыстық ошақты жоққа шығармайды."
    ]
   ],
   [
    "evidence",
    [
     "Центральная причина ещё возможна",
     "A central cause is still possible",
     "Орталық себеп әлі мүмкін"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Отсутствие типичных пирамидных знаков не исключает малый корковый очаг.",
     "No classic pyramidal signs does not exclude a small cortical lesion.",
     "Пирамидалық белгінің болмауы шағын қыртыстық ошақты жоққа шығармайды."
    ]
   ],
   [
    "overreach",
    [
     "Спастичность доказана слабостью",
     "Weakness proves spasticity",
     "Әлсіздік спастиканы дәлелдейді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Отсутствие типичных пирамидных знаков не исключает малый корковый очаг.",
     "That option does not follow from the record. No classic pyramidal signs does not exclude a small cortical lesion.",
     "Бұл нұсқа жазбадан шықпайды. Пирамидалық белгінің болмауы шағын қыртыстық ошақты жоққа шығармайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "comparison",
  "title": [
   "ЭМГ и поясница",
   "EMG and lumbar imaging",
   "ЭМГ және бел бейнесі"
  ],
  "newData": [
   "ЭМГ без существенных изменений; диск L4–L5 выпячен без выраженной компрессии корешка.",
   "EMG was unrevealing; an L4–L5 bulge lacked substantial root compression.",
   "ЭМГ елеулі өзгеріс таппады; L4–L5 дискі түбірді айқын қыспаған."
  ],
  "mechanism": [
   "Выпячивание без подходящей компрессии может быть случайной находкой.",
   "A bulge with no corresponding compression may be incidental.",
   "Сәйкес қысылусыз томпаю кездейсоқ дерек болуы мүмкін."
  ],
  "task": [
   "Как сопоставить эти данные?",
   "How should these data be reconciled?",
   "Осы деректерді қалай салыстырамыз?"
  ],
  "options": [
   [
    "evidence",
    [
     "Одной находки на МРТ поясницы недостаточно",
     "Lumbar imaging alone is insufficient",
     "Бел МРТ-сындағы дерек жеткіліксіз"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Выпячивание без подходящей компрессии может быть случайной находкой.",
     "A bulge with no corresponding compression may be incidental.",
     "Сәйкес қысылусыз томпаю кездейсоқ дерек болуы мүмкін."
    ]
   ],
   [
    "alternative",
    [
     "Выраженная корешковая компрессия доказана",
     "Severe root compression is proven",
     "Түбірдің айқын қысылуы дәлелденді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Выпячивание без подходящей компрессии может быть случайной находкой.",
     "Compare with the key observation: A bulge with no corresponding compression may be incidental.",
     "Негізгі бақылаумен салыстырыңыз: Сәйкес қысылусыз томпаю кездейсоқ дерек болуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "ЭМГ доказала мышечную дистрофию",
     "EMG proved muscular dystrophy",
     "ЭМГ бұлшық ет дистрофиясын дәлелдеді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Выпячивание без подходящей компрессии может быть случайной находкой.",
     "That option does not follow from the record. A bulge with no corresponding compression may be incidental.",
     "Бұл нұсқа жазбадан шықпайды. Сәйкес қысылусыз томпаю кездейсоқ дерек болуы мүмкін."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Корковая карта",
   "Cortical map",
   "Қыртыстық карта"
  ],
  "newData": [
   "Диффузионная МРТ выявила очаг в верхней части левой моторной коры.",
   "Diffusion MRI revealed a superior left motor cortical lesion.",
   "Диффузиялық МРТ сол қозғалыс қыртысының жоғарғы бөлігіндегі ошақты көрсетті."
  ],
  "mechanism": [
   "Моторная область ноги близка к медиальному краю полушария, а её выход преимущественно перекрёстный.",
   "The leg motor representation lies near the medial hemisphere and its output is mainly crossed.",
   "Аяқтың қимыл аймағы сыңардың медиалдық шетіне жақын, одан шығатын жол көбіне айқасады."
  ],
  "task": [
   "Какой механизм лучше согласуется с данными?",
   "Which mechanism best fits the findings?",
   "Қай механизм деректерге көбірек сәйкес келеді?"
  ],
  "options": [
   [
    "evidence",
    [
     "Левый корковый очаг соответствует правой стопе",
     "The left cortical lesion fits the right-foot deficit",
     "Сол қыртыс ошағы оң табан әлсіздігіне сәйкес"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Моторная область ноги близка к медиальному краю полушария, а её выход преимущественно перекрёстный.",
     "The leg motor representation lies near the medial hemisphere and its output is mainly crossed.",
     "Аяқтың қимыл аймағы сыңардың медиалдық шетіне жақын, одан шығатын жол көбіне айқасады."
    ]
   ],
   [
    "alternative",
    [
     "Очаг должен быть в правой коре",
     "The lesion must lie in the right cortex",
     "Ошақ оң қыртыста болуы тиіс"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Моторная область ноги близка к медиальному краю полушария, а её выход преимущественно перекрёстный.",
     "Compare with the key observation: The leg motor representation lies near the medial hemisphere and its output is mainly crossed.",
     "Негізгі бақылаумен салыстырыңыз: Аяқтың қимыл аймағы сыңардың медиалдық шетіне жақын, одан шығатын жол көбіне айқасады."
    ]
   ],
   [
    "overreach",
    [
     "Центральная слабость не может быть изолированной",
     "Central weakness cannot be isolated",
     "Орталық әлсіздік оқшау болмайды"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Моторная область ноги близка к медиальному краю полушария, а её выход преимущественно перекрёстный.",
     "That option does not follow from the record. The leg motor representation lies near the medial hemisphere and its output is mainly crossed.",
     "Бұл нұсқа жазбадан шықпайды. Аяқтың қимыл аймағы сыңардың медиалдық шетіне жақын, одан шығатын жол көбіне айқасады."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "limits",
  "title": [
   "Предел примера",
   "Limit of the example",
   "Мысал шегі"
  ],
  "newData": [
   "Публикация описывает один редкий вариант изолированного центрального дефицита.",
   "The publication shows one rare isolated central deficit.",
   "Мақала оқшау орталық тапшылықтың бір сирек жағдайын көрсетеді."
  ],
  "mechanism": [
   "Дифференциальный ряд расширяется, но обычные причины остаются возможными.",
   "The differential broadens without eliminating common causes.",
   "Ажырату аясы кеңейеді, бірақ жиі себептер қалады."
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
     "Все случаи такого дефицита обусловлены инсультом",
     "Every such deficit is due to stroke",
     "Осындай тапшылықтың бәрі инсульттен"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Дифференциальный ряд расширяется, но обычные причины остаются возможными.",
     "Compare with the key observation: The differential broadens without eliminating common causes.",
     "Негізгі бақылаумен салыстырыңыз: Ажырату аясы кеңейеді, бірақ жиі себептер қалады."
    ]
   ],
   [
    "overreach",
    [
     "Без Бабинского корковый дефицит невозможен",
     "Cortical deficit is impossible without Babinski",
     "Бабинскийсіз қыртыс тапшылығы болмайды"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Дифференциальный ряд расширяется, но обычные причины остаются возможными.",
     "That option does not follow from the record. The differential broadens without eliminating common causes.",
     "Бұл нұсқа жазбадан шықпайды. Ажырату аясы кеңейеді, бірақ жиі себептер қалады."
    ]
   ],
   [
    "evidence",
    [
     "Это возможность, а не типичная причина",
     "It shows possibility, not typicality",
     "Бұл мүмкіндік, қалыпты себеп емес"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Дифференциальный ряд расширяется, но обычные причины остаются возможными.",
     "The differential broadens without eliminating common causes.",
     "Ажырату аясы кеңейеді, бірақ жиі себептер қалады."
    ]
   ]
  ],
  "correct": 2
 }
] as const;

export function m8R42(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m8R42Id,moduleId:8,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-8-"+m8R42Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
