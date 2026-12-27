import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m15R53Id = "water-kept-after-surgery";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Тошнота на седьмой день","Nausea on day seven","Жетінші күнгі жүрек айну"],"opening":["Через неделю после операции в области гипофиза вымышленная пациентка жалуется на тошноту и заторможенность.","A week after pituitary-region surgery, a fictional patient reports nausea and slowed thinking.","Гипофиз аймағы операциясынан бір апта кейін ойдан шығарылған пациенттің жүрегі айнып, ойлауы баяулаған."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Неуместный антидиурез задерживает свободную воду и способен снижать концентрацию натрия.","Inappropriate antidiuresis retains free water and can lower sodium concentration.","Орынсыз антидиурез еркін суды ұстап, натрий концентрациясын төмендетуі мүмкін."],"doc":[],"citation":"The management and outcome of hyponatraemia following transsphenoidal surgery: a retrospective observational study.","href":"https://pubmed.ncbi.nlm.nih.gov/35079890/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Новое изменение",
   "New change",
   "Жаңа өзгеріс"
  ],
  "newData": [
   "Ранние послеоперационные записи были спокойными; затем появились тошнота и замедленные ответы.",
   "Early postoperative notes were uneventful; nausea and slowed responses then emerged.",
   "Операциядан кейін алғашқы жазбалар қалыпты, кейін жүрек айну және баяу жауап пайда болды."
  ],
  "mechanism": [
   "Новый системный симптом требует сопоставления с изменившимися функциями, а не просто с операцией.",
   "New systemic symptoms should be related to changing functions, not just attributed to surgery.",
   "Жаңа жүйелік белгіні тек операцияға емес, өзгерген қызметке байланыстыру керек."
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
     "Считать их неизменным фоном",
     "Assume an unchanged baseline",
     "Оларды өзгермеген фон санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Новый системный симптом требует сопоставления с изменившимися функциями, а не просто с операцией.",
     "Compare with the key observation: New systemic symptoms should be related to changing functions, not just attributed to surgery.",
     "Негізгі бақылаумен салыстырыңыз: Жаңа жүйелік белгіні тек операцияға емес, өзгерген қызметке байланыстыру керек."
    ]
   ],
   [
    "overreach",
    [
     "Приписать их одному воспалённому нерву",
     "Attribute everything to one inflamed nerve",
     "Барлығын бір қабынған жүйкеге жатқызу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Новый системный симптом требует сопоставления с изменившимися функциями, а не просто с операцией.",
     "That option does not follow from the record. New systemic symptoms should be related to changing functions, not just attributed to surgery.",
     "Бұл нұсқа жазбадан шықпайды. Жаңа жүйелік белгіні тек операцияға емес, өзгерген қызметке байланыстыру керек."
    ]
   ],
   [
    "evidence",
    [
     "Сверить новые жалобы с повторными анализами",
     "Compare new symptoms with repeat laboratory tests",
     "Жаңа шағымды қайталама талдаумен салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Новый системный симптом требует сопоставления с изменившимися функциями, а не просто с операцией.",
     "New systemic symptoms should be related to changing functions, not just attributed to surgery.",
     "Жаңа жүйелік белгіні тек операцияға емес, өзгерген қызметке байланыстыру керек."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "context",
  "title": [
   "Срок и натрий",
   "Timing and sodium",
   "Уақыт және натрий"
  ],
  "newData": [
   "На седьмой день натрий снизился относительно предоперационного значения.",
   "On day seven sodium had fallen from its preoperative value.",
   "Жетінші күні натрий операцияға дейінгі деңгейден түскен."
  ],
  "mechanism": [
   "Серийное изменение подтверждает новый сдвиг водно-солевого баланса.",
   "Serial change identifies a new shift in water-salt balance.",
   "Қайталанған өлшем су-тұз теңгерімінің жаңа өзгерісін анықтайды."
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
     "Считать натрий высоким",
     "Call sodium elevated",
     "Натрийді жоғары санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Серийное изменение подтверждает новый сдвиг водно-солевого баланса.",
     "Compare with the key observation: Serial change identifies a new shift in water-salt balance.",
     "Негізгі бақылаумен салыстырыңыз: Қайталанған өлшем су-тұз теңгерімінің жаңа өзгерісін анықтайды."
    ]
   ],
   [
    "evidence",
    [
     "Оценить направление и сроки сдвига",
     "Assess direction and timing of change",
     "Өзгеріс бағыты мен уақытын бағалау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Серийное изменение подтверждает новый сдвиг водно-солевого баланса.",
     "Serial change identifies a new shift in water-salt balance.",
     "Қайталанған өлшем су-тұз теңгерімінің жаңа өзгерісін анықтайды."
    ]
   ],
   [
    "overreach",
    [
     "Не учитывать исходный уровень",
     "Ignore baseline sodium",
     "Бастапқы натрийді елемеу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Серийное изменение подтверждает новый сдвиг водно-солевого баланса.",
     "That option does not follow from the record. Serial change identifies a new shift in water-salt balance.",
     "Бұл нұсқа жазбадан шықпайды. Қайталанған өлшем су-тұз теңгерімінің жаңа өзгерісін анықтайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Парные пробы",
   "Paired samples",
   "Жұп сынамалар"
  ],
  "newData": [
   "Осмолярность плазмы снижена, моча неадекватно концентрирована.",
   "Plasma osmolality is low, and urine remains inappropriately concentrated.",
   "Плазма осмолярлығы төмен, зәр орынсыз қою."
  ],
  "mechanism": [
   "Гипотоническая плазма обычно подавляет антидиурез, позволяя выделять разбавленную мочу.",
   "Hypotonic plasma normally suppresses antidiuresis, permitting dilute urine.",
   "Гипотониялық плазма антидиурезді тежеп, сұйық зәр шығуына мүмкіндік береді."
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
     "Антидиурез полностью подавлен",
     "Antidiuresis is fully suppressed",
     "Антидиурез толық тежелген"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Гипотоническая плазма обычно подавляет антидиурез, позволяя выделять разбавленную мочу.",
     "Compare with the key observation: Hypotonic plasma normally suppresses antidiuresis, permitting dilute urine.",
     "Негізгі бақылаумен салыстырыңыз: Гипотониялық плазма антидиурезді тежеп, сұйық зәр шығуына мүмкіндік береді."
    ]
   ],
   [
    "evidence",
    [
     "Выведение воды не соответствует плазме",
     "Water excretion does not fit the plasma state",
     "Су шығарылуы плазмаға сәйкес емес"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Гипотоническая плазма обычно подавляет антидиурез, позволяя выделять разбавленную мочу.",
     "Hypotonic plasma normally suppresses antidiuresis, permitting dilute urine.",
     "Гипотониялық плазма антидиурезді тежеп, сұйық зәр шығуына мүмкіндік береді."
    ]
   ],
   [
    "overreach",
    [
     "Концентрированная моча доказывает гипернатриемию",
     "Concentrated urine proves hypernatremia",
     "Қою зәр гипернатриемияны дәлелдейді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Гипотоническая плазма обычно подавляет антидиурез, позволяя выделять разбавленную мочу.",
     "That option does not follow from the record. Hypotonic plasma normally suppresses antidiuresis, permitting dilute urine.",
     "Бұл нұсқа жазбадан шықпайды. Гипотониялық плазма антидиурезді тежеп, сұйық зәр шығуына мүмкіндік береді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "comparison",
  "title": [
   "Клинический контекст",
   "Clinical context",
   "Клиникалық мәнмәтін"
  ],
  "newData": [
   "В учебной записи нет признаков гиповолемии, данные щитовидной и надпочечниковой осей не объясняют находку.",
   "The teaching record shows no hypovolemia and no explanatory thyroid or adrenal abnormality.",
   "Оқу картасында гиповолемия жоқ, қалқанша мен бүйрекүсті осьтері деректі түсіндірмейді."
  ],
  "mechanism": [
   "Статус объёма и гормональные альтернативы важны при интерпретации гипотонической гипонатриемии.",
   "Volume status and endocrine alternatives matter in hypotonic hyponatremia.",
   "Гипотониялық гипонатриемияда көлем мен гормондық баламалар маңызды."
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
     "Сопоставить объёмный статус и альтернативы",
     "Assess volume status and alternatives",
     "Көлем күйін және баламаларды бағалау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Статус объёма и гормональные альтернативы важны при интерпретации гипотонической гипонатриемии.",
     "Volume status and endocrine alternatives matter in hypotonic hyponatremia.",
     "Гипотониялық гипонатриемияда көлем мен гормондық баламалар маңызды."
    ]
   ],
   [
    "alternative",
    [
     "Считать любую гипонатриемию одинаковой",
     "Treat every hyponatremia as identical",
     "Барлық гипонатриемияны бірдей санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Статус объёма и гормональные альтернативы важны при интерпретации гипотонической гипонатриемии.",
     "Compare with the key observation: Volume status and endocrine alternatives matter in hypotonic hyponatremia.",
     "Негізгі бақылаумен салыстырыңыз: Гипотониялық гипонатриемияда көлем мен гормондық баламалар маңызды."
    ]
   ],
   [
    "overreach",
    [
     "Установить гиповолемию по натрию одному",
     "Diagnose hypovolemia from sodium alone",
     "Гиповолемияны тек натрийден анықтау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Статус объёма и гормональные альтернативы важны при интерпретации гипотонической гипонатриемии.",
     "That option does not follow from the record. Volume status and endocrine alternatives matter in hypotonic hyponatremia.",
     "Бұл нұсқа жазбадан шықпайды. Гипотониялық гипонатриемияда көлем мен гормондық баламалар маңызды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Механизм",
   "Mechanism",
   "Механизм"
  ],
  "newData": [
   "Сочетаются разбавленная плазма и сохранённое концентрирование мочи.",
   "Dilute plasma coexists with continued urine concentration.",
   "Сұйық плазма мен зәрдің қоюлануы қатар сақталған."
  ],
  "mechanism": [
   "Неуместный антидиурез задерживает свободную воду и способен снижать концентрацию натрия.",
   "Inappropriate antidiuresis retains free water and can lower sodium concentration.",
   "Орынсыз антидиурез еркін суды ұстап, натрий концентрациясын төмендетуі мүмкін."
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
     "Удержание воды с разведением натрия",
     "Water retention with dilution of sodium",
     "Су ұсталып, натрий сұйылады"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Неуместный антидиурез задерживает свободную воду и способен снижать концентрацию натрия.",
     "Inappropriate antidiuresis retains free water and can lower sodium concentration.",
     "Орынсыз антидиурез еркін суды ұстап, натрий концентрациясын төмендетуі мүмкін."
    ]
   ],
   [
    "alternative",
    [
     "Потеря исключительно свободной воды",
     "Pure free-water loss",
     "Тек еркін су жоғалады"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Неуместный антидиурез задерживает свободную воду и способен снижать концентрацию натрия.",
     "Compare with the key observation: Inappropriate antidiuresis retains free water and can lower sodium concentration.",
     "Негізгі бақылаумен салыстырыңыз: Орынсыз антидиурез еркін суды ұстап, натрий концентрациясын төмендетуі мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Прямое доказательство поступления избытка натрия",
     "Direct proof of sodium excess",
     "Натрий артық кіруінің тікелей дәлелі"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Неуместный антидиурез задерживает свободную воду и способен снижать концентрацию натрия.",
     "That option does not follow from the record. Inappropriate antidiuresis retains free water and can lower sodium concentration.",
     "Бұл нұсқа жазбадан шықпайды. Орынсыз антидиурез еркін суды ұстап, натрий концентрациясын төмендетуі мүмкін."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "limits",
  "title": [
   "Что не доказано",
   "What is unproven",
   "Не дәлелденбеген"
  ],
  "newData": [
   "В учебной карте измерены осмолярности, но не содержание запасов вазопрессина.",
   "Osmolalities are measured in the teaching chart, not tissue vasopressin stores.",
   "Оқу картасында осмолярлық өлшенген, вазопрессин қоры емес."
  ],
  "mechanism": [
   "Вывод о неуместном антидиурезе не устанавливает точный источник или количество гормона.",
   "Inappropriate antidiuresis does not identify an exact source or hormone amount.",
   "Орынсыз антидиурез нақты гормон көзін немесе мөлшерін анықтамайды."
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
     "Назвать точное число активных клеток",
     "State exact number of active cells",
     "Белсенді жасуша санын дәл айту"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Вывод о неуместном антидиурезе не устанавливает точный источник или количество гормона.",
     "Compare with the key observation: Inappropriate antidiuresis does not identify an exact source or hormone amount.",
     "Негізгі бақылаумен салыстырыңыз: Орынсыз антидиурез нақты гормон көзін немесе мөлшерін анықтамайды."
    ]
   ],
   [
    "overreach",
    [
     "Считать механизм доказанным для всех операций",
     "Assume the mechanism for every postoperative case",
     "Барлық операцияда бір механизм дәлелденді деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Вывод о неуместном антидиурезе не устанавливает точный источник или количество гормона.",
     "That option does not follow from the record. Inappropriate antidiuresis does not identify an exact source or hormone amount.",
     "Бұл нұсқа жазбадан шықпайды. Орынсыз антидиурез нақты гормон көзін немесе мөлшерін анықтамайды."
    ]
   ],
   [
    "evidence",
    [
     "Ограничить вывод функциональным паттерном",
     "Limit the inference to the functional pattern",
     "Қорытындыны қызметтік үлгімен шектеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Вывод о неуместном антидиурезе не устанавливает точный источник или количество гормона.",
     "Inappropriate antidiuresis does not identify an exact source or hormone amount.",
     "Орынсыз антидиурез нақты гормон көзін немесе мөлшерін анықтамайды."
    ]
   ]
  ],
  "correct": 2
 }
] as const;

export function m15R53(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m15R53Id,moduleId:15,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-15-"+m15R53Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
