import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m15R51Id = "no-thirst-with-water-loss";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Жажда не предупреждает","No warning from thirst","Шөл сезімі ескертпейді"],"opening":["После нейрохирургического вмешательства вымышленная пациентка много мочится, но не просит воды.","After neurosurgery, a fictional patient passes large amounts of urine but never asks for water.","Нейрохирургиядан кейін ойдан шығарылған пациент көп зәр шығарады, бірақ су сұрамайды."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Необходима координация осмосенсорного входа с жаждой и экономией воды.","Osmosensory input must coordinate both thirst and water conservation.","Осмосезім сигналы шөл мен су сақтауды үйлестіруі керек."],"doc":[],"citation":"Heterogenous patterns of recovery of thirst in adult patients with adipsic diabetes insipidus.","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4888324/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Два сигнала",
   "Two signals",
   "Екі сигнал"
  ],
  "newData": [
   "Объём мочи заметно вырос, питьё не увеличилось.",
   "Urine output rose markedly without increased drinking.",
   "Зәр көлемі өсті, су ішу көбеймеді."
  ],
  "mechanism": [
   "Почечная потеря и питьевое поведение могут расходиться.",
   "Renal water loss and drinking behavior can diverge.",
   "Бүйректен су жоғалуы мен су ішу әрекеті алшақ болуы мүмкін."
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
     "Учитывать и потерю воды, и жажду",
     "Track water loss and thirst",
     "Су жоғалуы мен шөлді қатар ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Почечная потеря и питьевое поведение могут расходиться.",
     "Renal water loss and drinking behavior can diverge.",
     "Бүйректен су жоғалуы мен су ішу әрекеті алшақ болуы мүмкін."
    ]
   ],
   [
    "alternative",
    [
     "Считать питьё автоматически достаточным",
     "Assume drinking is automatically adequate",
     "Су ішу міндетті түрде жеткілікті деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Почечная потеря и питьевое поведение могут расходиться.",
     "Compare with the key observation: Renal water loss and drinking behavior can diverge.",
     "Негізгі бақылаумен салыстырыңыз: Бүйректен су жоғалуы мен су ішу әрекеті алшақ болуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Назвать рост диуреза задержкой жидкости",
     "Call rising urine output water retention",
     "Зәр көбеюін су жиналу санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Почечная потеря и питьевое поведение могут расходиться.",
     "That option does not follow from the record. Renal water loss and drinking behavior can diverge.",
     "Бұл нұсқа жазбадан шықпайды. Бүйректен су жоғалуы мен су ішу әрекеті алшақ болуы мүмкін."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "context",
  "title": [
   "Временная связь",
   "Timing",
   "Уақыттық байланыс"
  ],
  "newData": [
   "Сочетание новое, появилось после вмешательства в передней срединной области.",
   "The combination is new after an anterior midline procedure.",
   "Белгілер алдыңғы орта сызық аймағындағы операциядан кейін жаңа пайда болды."
  ],
  "mechanism": [
   "Расположение и время дают повод рассмотреть центральный контроль осмолярности.",
   "Location and timing bring central osmotic control into consideration.",
   "Орны мен уақыты осмостық орталық реттелуді қарауға негіз береді."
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
     "Считать это неизменной привычкой с детства",
     "Treat it as an unchanged childhood habit",
     "Оны бала кезден өзгермеген әдет санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Расположение и время дают повод рассмотреть центральный контроль осмолярности.",
     "Compare with the key observation: Location and timing bring central osmotic control into consideration.",
     "Негізгі бақылаумен салыстырыңыз: Орны мен уақыты осмостық орталық реттелуді қарауға негіз береді."
    ]
   ],
   [
    "overreach",
    [
     "Документировать точный повреждённый нейрон",
     "Claim the precise damaged neuron",
     "Зақымданған нақты нейронды бекіту"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Расположение и время дают повод рассмотреть центральный контроль осмолярности.",
     "That option does not follow from the record. Location and timing bring central osmotic control into consideration.",
     "Бұл нұсқа жазбадан шықпайды. Орны мен уақыты осмостық орталық реттелуді қарауға негіз береді."
    ]
   ],
   [
    "evidence",
    [
     "Учесть центральную регуляцию",
     "Consider central regulation",
     "Орталық реттелуді ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Расположение и время дают повод рассмотреть центральный контроль осмолярности.",
     "Location and timing bring central osmotic control into consideration.",
     "Орны мен уақыты осмостық орталық реттелуді қарауға негіз береді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Плазма и моча",
   "Plasma and urine",
   "Плазма мен зәр"
  ],
  "newData": [
   "Плазма гиперосмолярна; моча остаётся разбавленной.",
   "Plasma is hyperosmolar while urine remains dilute.",
   "Плазма гиперосмостық, зәр сұйық күйде."
  ],
  "mechanism": [
   "При водном дефиците ожидается концентрирование мочи.",
   "With water deficit the expected response is concentrated urine.",
   "Су тапшылығында зәр қоюлануы тиіс."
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
     "Почки уже максимально концентрируют мочу",
     "The kidneys maximally concentrate urine",
     "Бүйрек зәрді барынша қоюландырған"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: При водном дефиците ожидается концентрирование мочи.",
     "Compare with the key observation: With water deficit the expected response is concentrated urine.",
     "Негізгі бақылаумен салыстырыңыз: Су тапшылығында зәр қоюлануы тиіс."
    ]
   ],
   [
    "overreach",
    [
     "Концентрации прямо совпадают",
     "The concentrations directly match",
     "Концентрациялар бірдей"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. При водном дефиците ожидается концентрирование мочи.",
     "That option does not follow from the record. With water deficit the expected response is concentrated urine.",
     "Бұл нұсқа жазбадан шықпайды. Су тапшылығында зәр қоюлануы тиіс."
    ]
   ],
   [
    "evidence",
    [
     "Моча неадекватно разбавлена",
     "Urine is inappropriately dilute",
     "Зәр орынсыз сұйық"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "При водном дефиците ожидается концентрирование мочи.",
     "With water deficit the expected response is concentrated urine.",
     "Су тапшылығында зәр қоюлануы тиіс."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "comparison",
  "title": [
   "Два эффектора",
   "Two effectors",
   "Екі эффектор"
  ],
  "newData": [
   "Повышенная осмолярность не сопровождается жаждой или достаточной концентрацией мочи.",
   "Higher osmolality is not accompanied by thirst or adequate urine concentration.",
   "Жоғары осмолярлық шөлмен не зәрдің жеткілікті қоюлануымен қатар емес."
  ],
  "mechanism": [
   "Питьё и действие вазопрессина — разные выходы осморегуляции.",
   "Drinking and vasopressin action are distinct outputs of osmotic control.",
   "Су ішу мен вазопрессин әрекеті осмостық реттелудің бөлек нәтижесі."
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
     "Величина жажды всегда равна уровню гормона",
     "Thirst intensity always equals hormone level",
     "Шөл күші әрқашан гормонға тең"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Питьё и действие вазопрессина — разные выходы осморегуляции.",
     "Compare with the key observation: Drinking and vasopressin action are distinct outputs of osmotic control.",
     "Негізгі бақылаумен салыстырыңыз: Су ішу мен вазопрессин әрекеті осмостық реттелудің бөлек нәтижесі."
    ]
   ],
   [
    "evidence",
    [
     "Различить питьевой и почечный ответ",
     "Separate drinking and renal responses",
     "Ішу мен бүйрек жауабын ажырату"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Питьё и действие вазопрессина — разные выходы осморегуляции.",
     "Drinking and vasopressin action are distinct outputs of osmotic control.",
     "Су ішу мен вазопрессин әрекеті осмостық реттелудің бөлек нәтижесі."
    ]
   ],
   [
    "overreach",
    [
     "Оба ответа доказанно сохранены",
     "Both responses are intact",
     "Екі жауап та сақталғаны дәлелденген"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Питьё и действие вазопрессина — разные выходы осморегуляции.",
     "That option does not follow from the record. Drinking and vasopressin action are distinct outputs of osmotic control.",
     "Бұл нұсқа жазбадан шықпайды. Су ішу мен вазопрессин әрекеті осмостық реттелудің бөлек нәтижесі."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Уровень регуляции",
   "Regulatory level",
   "Реттелу деңгейі"
  ],
  "newData": [
   "В вымышленной записи разбавленная моча сохраняется, несмотря на отсутствие жажды при гиперосмолярности.",
   "The fictional record shows dilute urine and no thirst despite hyperosmolality.",
   "Оқу жазбасында гиперосмолярлыққа қарамастан сұйық зәр және шөлдің жоқтығы бар."
  ],
  "mechanism": [
   "Необходима координация осмосенсорного входа с жаждой и экономией воды.",
   "Osmosensory input must coordinate both thirst and water conservation.",
   "Осмосезім сигналы шөл мен су сақтауды үйлестіруі керек."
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
     "Избыточная жажда объясняет всё",
     "Excessive thirst explains everything",
     "Барлығын шамадан тыс шөл түсіндіреді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Необходима координация осмосенсорного входа с жаждой и экономией воды.",
     "Compare with the key observation: Osmosensory input must coordinate both thirst and water conservation.",
     "Негізгі бақылаумен салыстырыңыз: Осмосезім сигналы шөл мен су сақтауды үйлестіруі керек."
    ]
   ],
   [
    "evidence",
    [
     "Нарушена координация гомеостатических ответов",
     "Homeostatic responses are not coordinated",
     "Гомеостаз жауаптарының үйлесімі бұзылған"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Необходима координация осмосенсорного входа с жаждой и экономией воды.",
     "Osmosensory input must coordinate both thirst and water conservation.",
     "Осмосезім сигналы шөл мен су сақтауды үйлестіруі керек."
    ]
   ],
   [
    "overreach",
    [
     "Почки удерживают слишком много воды",
     "The kidneys retain too much water",
     "Бүйрек тым көп су ұстайды"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Необходима координация осмосенсорного входа с жаждой и экономией воды.",
     "That option does not follow from the record. Osmosensory input must coordinate both thirst and water conservation.",
     "Бұл нұсқа жазбадан шықпайды. Осмосезім сигналы шөл мен су сақтауды үйлестіруі керек."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "limits",
  "title": [
   "Границы вывода",
   "Limit",
   "Қорытынды шегі"
  ],
  "newData": [
   "Измерены концентрации и поведение, а не активность отдельных нейронов.",
   "Concentrations and behavior were recorded, not individual neuron activity.",
   "Концентрация мен мінез тіркелді, жеке нейрон белсенділігі өлшенбеді."
  ],
  "mechanism": [
   "На основании наблюдений нельзя картировать единственный повреждённый участок сети.",
   "Observations cannot map to one definite damaged network site.",
   "Бақылаудан желідегі жалғыз зақым орнын анықтау мүмкін емес."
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
     "Вывод о функции без микролокализации",
     "Functional inference without micro-localization",
     "Микроорынсыз қызметтік қорытынды"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "На основании наблюдений нельзя картировать единственный повреждённый участок сети.",
     "Observations cannot map to one definite damaged network site.",
     "Бақылаудан желідегі жалғыз зақым орнын анықтау мүмкін емес."
    ]
   ],
   [
    "alternative",
    [
     "Доказать мутацию рецептора",
     "Prove a receptor mutation",
     "Рецептор мутациясын дәлелдеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: На основании наблюдений нельзя картировать единственный повреждённый участок сети.",
     "Compare with the key observation: Observations cannot map to one definite damaged network site.",
     "Негізгі бақылаумен салыстырыңыз: Бақылаудан желідегі жалғыз зақым орнын анықтау мүмкін емес."
    ]
   ],
   [
    "overreach",
    [
     "Назвать локализацию с точностью до одной клетки",
     "Localize to one cell",
     "Бір жасушаға дейін орналастыру"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. На основании наблюдений нельзя картировать единственный повреждённый участок сети.",
     "That option does not follow from the record. Observations cannot map to one definite damaged network site.",
     "Бұл нұсқа жазбадан шықпайды. Бақылаудан желідегі жалғыз зақым орнын анықтау мүмкін емес."
    ]
   ]
  ],
  "correct": 0
 }
] as const;

export function m15R51(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m15R51Id,moduleId:15,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-15-"+m15R51Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
