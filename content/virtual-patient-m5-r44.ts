import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m5R44Id = "startled-by-a-small-noise";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Резкий ответ на тихий звук","A strong response to a quiet sound","Ақырын дыбысқа қатты жауап"],"opening":["Вымышленный пациент стал скованным; близкие заметили короткие резкие вздрагивания от обычных звуков.","A fictional patient becomes stiff and briefly jerks at ordinary sounds.","Ойдан шығарылған пациенттің денесі сіресіп, үйреншікті дыбыстан қысқа селк етеді."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Ослабление такого торможения способно увеличить двигательный ответ на сенсорный вход.","Reduced inhibition can allow a larger motor response to sensory input.","Тежелудің әлсіреуі сезім сигналына қимыл жауабын арттыра алады."],"doc":[],"citation":"Glycine receptor antibody mediated progressive encephalomyelitis with rigidity and myoclonus.","href":"https://pubmed.ncbi.nlm.nih.gov/23564494/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Два двигательных признака",
   "Two motor signs",
   "Екі қимыл белгісі"
  ],
  "newData": [
   "Скованность держится между короткими вздрагиваниями.",
   "Stiffness persists between brief jerks.",
   "Қысқа селк етулер арасында сіресу сақталады."
  ],
  "mechanism": [
   "Стойкое повышение тонуса отделяют от коротких фазных сокращений.",
   "Sustained increased tone is distinct from brief phasic contractions.",
   "Тұрақты тонус жоғарылауы қысқа фазалық жиырылудан бөлек."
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
     "Считать всё ритмичным тремором",
     "Call all the movements rhythmic tremor",
     "Барлығын ырғақты тремор санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Стойкое повышение тонуса отделяют от коротких фазных сокращений.",
     "Compare with the key observation: Sustained increased tone is distinct from brief phasic contractions.",
     "Негізгі бақылаумен салыстырыңыз: Тұрақты тонус жоғарылауы қысқа фазалық жиырылудан бөлек."
    ]
   ],
   [
    "evidence",
    [
     "Различить ригидность и миоклонус",
     "Distinguish rigidity from myoclonus",
     "Сіресу мен миоклонусты ажырату"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Стойкое повышение тонуса отделяют от коротких фазных сокращений.",
     "Sustained increased tone is distinct from brief phasic contractions.",
     "Тұрақты тонус жоғарылауы қысқа фазалық жиырылудан бөлек."
    ]
   ],
   [
    "overreach",
    [
     "Считать признаком полной слабости",
     "Call it total weakness",
     "Толық әлсіздік санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Стойкое повышение тонуса отделяют от коротких фазных сокращений.",
     "That option does not follow from the record. Sustained increased tone is distinct from brief phasic contractions.",
     "Бұл нұсқа жазбадан шықпайды. Тұрақты тонус жоғарылауы қысқа фазалық жиырылудан бөлек."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "context",
  "title": [
   "Старт реакции",
   "Triggering context",
   "Жауап түрткісі"
  ],
  "newData": [
   "Обычный неожиданный звук вызывает короткий рывок.",
   "An ordinary unexpected sound elicits a brief jerk.",
   "Кәдімгі күтпеген дыбыс қысқа селк етуді туғызады."
  ],
  "mechanism": [
   "Избыточная реакция на внешний стимул может указывать на недостаточное торможение двигательных цепей.",
   "Exaggerated responses to stimuli may indicate reduced inhibitory control of motor circuits.",
   "Сыртқы түрткіге артық жауап қимыл тізбегінің тежелуі азайғанын көрсетуі мүмкін."
  ],
  "task": [
   "Что важнее в анамнезе?",
   "What matters most in the history?",
   "Анамнезде қандай дерек маңызды?"
  ],
  "options": [
   [
    "evidence",
    [
     "Отметить чувствительность к стимулу",
     "Record stimulus sensitivity",
     "Түрткіге сезімталдықты белгілеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Избыточная реакция на внешний стимул может указывать на недостаточное торможение двигательных цепей.",
     "Exaggerated responses to stimuli may indicate reduced inhibitory control of motor circuits.",
     "Сыртқы түрткіге артық жауап қимыл тізбегінің тежелуі азайғанын көрсетуі мүмкін."
    ]
   ],
   [
    "alternative",
    [
     "Отметить только произвольное движение",
     "Record voluntary movement only",
     "Тек ерікті қимылды тіркеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Избыточная реакция на внешний стимул может указывать на недостаточное торможение двигательных цепей.",
     "Compare with the key observation: Exaggerated responses to stimuli may indicate reduced inhibitory control of motor circuits.",
     "Негізгі бақылаумен салыстырыңыз: Сыртқы түрткіге артық жауап қимыл тізбегінің тежелуі азайғанын көрсетуі мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Сразу локализовать к среднему уху",
     "Localize immediately to the middle ear",
     "Бірден ортаңғы құлаққа жатқызу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Избыточная реакция на внешний стимул может указывать на недостаточное торможение двигательных цепей.",
     "That option does not follow from the record. Exaggerated responses to stimuli may indicate reduced inhibitory control of motor circuits.",
     "Бұл нұсқа жазбадан шықпайды. Сыртқы түрткіге артық жауап қимыл тізбегінің тежелуі азайғанын көрсетуі мүмкін."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Неврологический осмотр",
   "Neurological examination",
   "Неврологиялық тексеру"
  ],
  "newData": [
   "В учебной карте наряду с ригидностью замедлены движения глаз.",
   "The teaching chart shows slowed eye movements alongside rigidity.",
   "Оқу картасында сіресумен бірге көз қимылы баяулаған."
  ],
  "mechanism": [
   "Глазодвигательный признак расширяет возможное вовлечение нервной системы за пределы мышц конечностей.",
   "Eye movement findings extend possible involvement beyond limb muscles.",
   "Көз қимылының белгісі ықтимал зақымның аяқ-қол бұлшық етінен кең екенін көрсетеді."
  ],
  "task": [
   "Какой вывод поддерживает осмотр?",
   "What interpretation is supported by the examination?",
   "Тексеру қандай түсіндірмені қолдайды?"
  ],
  "options": [
   [
    "evidence",
    [
     "Рассмотреть стволовые и спинальные цепи",
     "Consider brainstem and spinal circuits",
     "Ми бағаны мен жұлын тізбектерін қарау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Глазодвигательный признак расширяет возможное вовлечение нервной системы за пределы мышц конечностей.",
     "Eye movement findings extend possible involvement beyond limb muscles.",
     "Көз қимылының белгісі ықтимал зақымның аяқ-қол бұлшық етінен кең екенін көрсетеді."
    ]
   ],
   [
    "alternative",
    [
     "Описать только травму колена",
     "Note only a knee injury",
     "Тек тізе жарақатын сипаттау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Глазодвигательный признак расширяет возможное вовлечение нервной системы за пределы мышц конечностей.",
     "Compare with the key observation: Eye movement findings extend possible involvement beyond limb muscles.",
     "Негізгі бақылаумен салыстырыңыз: Көз қимылының белгісі ықтимал зақымның аяқ-қол бұлшық етінен кең екенін көрсетеді."
    ]
   ],
   [
    "overreach",
    [
     "Считать движения глаз нормальными",
     "Call eye movements normal",
     "Көз қозғалысын қалыпты санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Глазодвигательный признак расширяет возможное вовлечение нервной системы за пределы мышц конечностей.",
     "That option does not follow from the record. Eye movement findings extend possible involvement beyond limb muscles.",
     "Бұл нұсқа жазбадан шықпайды. Көз қимылының белгісі ықтимал зақымның аяқ-қол бұлшық етінен кең екенін көрсетеді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "comparison",
  "title": [
   "Иммунологическая запись",
   "Immune finding",
   "Иммундық дерек"
  ],
  "newData": [
   "В вымышленном анализе положительны IgG к глициновому рецептору.",
   "The fictional test is positive for glycine receptor IgG.",
   "Ойдан шығарылған талдауда глицин рецепторына IgG оң."
  ],
  "mechanism": [
   "Антитела к рецептору толкуют в контексте ригидности и стимул-чувствительных рывков.",
   "Receptor antibodies are interpreted alongside rigidity and stimulus-sensitive jerks.",
   "Антиденені сіресу және түрткіге сезімтал қимылмен бірге түсіндіреді."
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
     "Назвать IgG измерением силы",
     "Treat IgG as a strength measurement",
     "IgG-ні күш өлшемі санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Антитела к рецептору толкуют в контексте ригидности и стимул-чувствительных рывков.",
     "Compare with the key observation: Receptor antibodies are interpreted alongside rigidity and stimulus-sensitive jerks.",
     "Негізгі бақылаумен салыстырыңыз: Антиденені сіресу және түрткіге сезімтал қимылмен бірге түсіндіреді."
    ]
   ],
   [
    "overreach",
    [
     "Считать результат локализацией одного очага",
     "Treat it as localization of one lesion",
     "Деректі бір ошақтың орны санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Антитела к рецептору толкуют в контексте ригидности и стимул-чувствительных рывков.",
     "That option does not follow from the record. Receptor antibodies are interpreted alongside rigidity and stimulus-sensitive jerks.",
     "Бұл нұсқа жазбадан шықпайды. Антиденені сіресу және түрткіге сезімтал қимылмен бірге түсіндіреді."
    ]
   ],
   [
    "evidence",
    [
     "Сопоставить антитела с фенотипом",
     "Match antibodies with the phenotype",
     "Антиденені белгілермен салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Антитела к рецептору толкуют в контексте ригидности и стимул-чувствительных рывков.",
     "Receptor antibodies are interpreted alongside rigidity and stimulus-sensitive jerks.",
     "Антиденені сіресу және түрткіге сезімтал қимылмен бірге түсіндіреді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Тормозная передача",
   "Inhibitory transmission",
   "Тежегіш берілу"
  ],
  "newData": [
   "Глициновые рецепторы участвуют в быстром торможении в стволе и спинном мозге.",
   "Glycine receptors mediate fast inhibition in brainstem and spinal circuits.",
   "Глицин рецепторлары ми бағаны мен жұлында жылдам тежегіш берілуге қатысады."
  ],
  "mechanism": [
   "Ослабление такого торможения способно увеличить двигательный ответ на сенсорный вход.",
   "Reduced inhibition can allow a larger motor response to sensory input.",
   "Тежелудің әлсіреуі сезім сигналына қимыл жауабын арттыра алады."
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
     "Первичная потеря мышечных волокон",
     "Primary loss of muscle fibers",
     "Бұлшық ет талшығының бастапқы жоғалуы"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Ослабление такого торможения способно увеличить двигательный ответ на сенсорный вход.",
     "Compare with the key observation: Reduced inhibition can allow a larger motor response to sensory input.",
     "Негізгі бақылаумен салыстырыңыз: Тежелудің әлсіреуі сезім сигналына қимыл жауабын арттыра алады."
    ]
   ],
   [
    "overreach",
    [
     "Повышение глицинового торможения как причина усиления ответа",
     "Increased glycine inhibition as the cause of larger responses",
     "Глициндік тежелудің артуы жауапты күшейтті деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Ослабление такого торможения способно увеличить двигательный ответ на сенсорный вход.",
     "That option does not follow from the record. Reduced inhibition can allow a larger motor response to sensory input.",
     "Бұл нұсқа жазбадан шықпайды. Тежелудің әлсіреуі сезім сигналына қимыл жауабын арттыра алады."
    ]
   ],
   [
    "evidence",
    [
     "Недостаточное постсинаптическое торможение",
     "Reduced postsynaptic inhibition",
     "Постсинапстық тежелудің азаюы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Ослабление такого торможения способно увеличить двигательный ответ на сенсорный вход.",
     "Reduced inhibition can allow a larger motor response to sensory input.",
     "Тежелудің әлсіреуі сезім сигналына қимыл жауабын арттыра алады."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "limits",
  "title": [
   "Предел гипотезы",
   "Scope of the hypothesis",
   "Болжам шегі"
  ],
  "newData": [
   "Источник описывает клиническую связь антител с синдромом, но не измеряет синапсы учебного пациента.",
   "The source reports an antibody–syndrome association, but does not measure synapses in the teaching patient.",
   "Дереккөз антидене мен синдром байланысын келтіреді, бірақ оқу пациентінің синапсын өлшемейді."
  ],
  "mechanism": [
   "Правдоподобная физиология не является прямым измерением силы торможения у человека.",
   "Plausible physiology is not a direct measurement of inhibition in a person.",
   "Ықтимал физиология адамдағы тежелудің күшін тікелей өлшемейді."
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
     "Назвать точную плотность рецепторов",
     "Claim exact receptor density",
     "Рецептор тығыздығын дәл айту"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Правдоподобная физиология не является прямым измерением силы торможения у человека.",
     "Compare with the key observation: Plausible physiology is not a direct measurement of inhibition in a person.",
     "Негізгі бақылаумен салыстырыңыз: Ықтимал физиология адамдағы тежелудің күшін тікелей өлшемейді."
    ]
   ],
   [
    "evidence",
    [
     "Различить известную функцию и предположенный сбой",
     "Separate known function from inferred dysfunction",
     "Белгілі қызметті болжамды бұзылыстан ажырату"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Правдоподобная физиология не является прямым измерением силы торможения у человека.",
     "Plausible physiology is not a direct measurement of inhibition in a person.",
     "Ықтимал физиология адамдағы тежелудің күшін тікелей өлшемейді."
    ]
   ],
   [
    "overreach",
    [
     "Считать антитела универсальным объяснением вздрагиваний",
     "Assume antibodies explain all jerks",
     "Антидене барлық селк етуді түсіндіреді деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Правдоподобная физиология не является прямым измерением силы торможения у человека.",
     "That option does not follow from the record. Plausible physiology is not a direct measurement of inhibition in a person.",
     "Бұл нұсқа жазбадан шықпайды. Ықтимал физиология адамдағы тежелудің күшін тікелей өлшемейді."
    ]
   ]
  ],
  "correct": 1
 }
] as const;

export function m5R44(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m5R44Id,moduleId:5,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-5-"+m5R44Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
