import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m12R43Id = "upward-gaze-after-med-change";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Трудно смотреть прямо","Trouble looking straight ahead","Тура қарау қиындады"],"opening":["У пациента возник новый эпизод непроизвольного изменения взгляда.","A patient develops a new spell of involuntary gaze change.","Пациентте көз бағыты еріксіз өзгеретін жаңа эпизод пайда болды."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Дофаминергическая модуляция базальных ганглиев влияет на выбор и подавление двигательных программ.","Dopaminergic modulation in the basal ganglia shapes selection and suppression of motor programs.","Базальды ганглиядағы дофаминдік реттеу қимыл бағдарламаларын таңдауға және тежеуге әсер етеді."],"doc":[["Взгляд непроизвольно поднимался сразу в обоих глазах.","Both eyes involuntarily deviated upward together.","Екі көз еріксіз бірге жоғары ауған."],["Публикация описывает начало симптомов после назначения арипипразола.","Symptoms followed initiation of aripiprazole in the published case.","Жарияланған жағдайда белгілер арипипразол басталғаннан кейін пайда болды."],["Врач видел эпизоды закатывания и устойчивого взгляда вверх с ограничением взгляда вниз.","Examination found upward rolling and sustained upward gaze with limited downward gaze.","Тексеруде көздің жоғары бұрылуы, жоғарыда тұрақтауы және төмен қараудың шектелуі байқалған."]],"citation":"Oculogyric Crisis after Initiation of Aripiprazole: A Case Report of an Active Duty Service Member.","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC9845035/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Описание взгляда",
   "Direction of gaze",
   "Көз бағыты"
  ],
  "newData": [
   "Взгляд непроизвольно поднимался сразу в обоих глазах.",
   "Both eyes involuntarily deviated upward together.",
   "Екі көз еріксіз бірге жоғары ауған."
  ],
  "mechanism": [
   "Содружественный рисунок важнее неспецифического слова «закатились».",
   "A conjugate pattern is more informative than a vague description of eye rolling.",
   "Көздердің бірге ауытқуы жалпы сипаттамадан маңызды."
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
     "Изолированное выпадение поля зрения",
     "Isolated visual-field loss",
     "Көру өрісінің оқшау жоғалуы"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Содружественный рисунок важнее неспецифического слова «закатились».",
     "Compare with the key observation: A conjugate pattern is more informative than a vague description of eye rolling.",
     "Негізгі бақылаумен салыстырыңыз: Көздердің бірге ауытқуы жалпы сипаттамадан маңызды."
    ]
   ],
   [
    "evidence",
    [
     "Содружественное отклонение вверх",
     "Conjugate upward deviation",
     "Екі көздің бірге жоғары ауытқуы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Содружественный рисунок важнее неспецифического слова «закатились».",
     "A conjugate pattern is more informative than a vague description of eye rolling.",
     "Көздердің бірге ауытқуы жалпы сипаттамадан маңызды."
    ]
   ],
   [
    "overreach",
    [
     "Один глаз неподвижен",
     "One eye is immobile",
     "Бір көз қозғалмайды"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Содружественный рисунок важнее неспецифического слова «закатились».",
     "That option does not follow from the record. A conjugate pattern is more informative than a vague description of eye rolling.",
     "Бұл нұсқа жазбадан шықпайды. Көздердің бірге ауытқуы жалпы сипаттамадан маңызды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "context",
  "title": [
   "Анамнез лекарства",
   "Medication history",
   "Дәрілік анамнез"
  ],
  "newData": [
   "Публикация описывает начало симптомов после назначения арипипразола.",
   "Symptoms followed initiation of aripiprazole in the published case.",
   "Жарияланған жағдайда белгілер арипипразол басталғаннан кейін пайда болды."
  ],
  "mechanism": [
   "Временная последовательность поддерживает лекарственную гипотезу, но сама её не доказывает.",
   "Timing supports a medication-related hypothesis without proving it by itself.",
   "Уақыттық рет дәріге байланысты болжамды қолдайды, бірақ өзі дәлелдемейді."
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
     "Учесть недавнее назначение",
     "Consider the recently introduced medication",
     "Жуырда тағайындалған дәріні ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Временная последовательность поддерживает лекарственную гипотезу, но сама её не доказывает.",
     "Timing supports a medication-related hypothesis without proving it by itself.",
     "Уақыттық рет дәріге байланысты болжамды қолдайды, бірақ өзі дәлелдемейді."
    ]
   ],
   [
    "alternative",
    [
     "Считать начало лечения несущественным",
     "Ignore the medication start",
     "Дәрінің басталуын елемеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Временная последовательность поддерживает лекарственную гипотезу, но сама её не доказывает.",
     "Compare with the key observation: Timing supports a medication-related hypothesis without proving it by itself.",
     "Негізгі бақылаумен салыстырыңыз: Уақыттық рет дәріге байланысты болжамды қолдайды, бірақ өзі дәлелдемейді."
    ]
   ],
   [
    "overreach",
    [
     "Сразу объявить все движения эпилепсией",
     "Automatically label all movements epileptic",
     "Барлық қимылды бірден эпилепсия санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Временная последовательность поддерживает лекарственную гипотезу, но сама её не доказывает.",
     "That option does not follow from the record. Timing supports a medication-related hypothesis without proving it by itself.",
     "Бұл нұсқа жазбадан шықпайды. Уақыттық рет дәріге байланысты болжамды қолдайды, бірақ өзі дәлелдемейді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Осмотр",
   "Examination",
   "Тексеру"
  ],
  "newData": [
   "Врач видел эпизоды закатывания и устойчивого взгляда вверх с ограничением взгляда вниз.",
   "Examination found upward rolling and sustained upward gaze with limited downward gaze.",
   "Тексеруде көздің жоғары бұрылуы, жоғарыда тұрақтауы және төмен қараудың шектелуі байқалған."
  ],
  "mechanism": [
   "Устойчивая вынужденная поза соответствует дистоническому фенотипу.",
   "A sustained forced posture fits a dystonic phenotype.",
   "Тұрақты еріксіз қалып дистониялық белгіге сай."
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
     "Описать вынужденную глазную позу",
     "Describe a forced ocular posture",
     "Көздің мәжбүрлі қалпын сипаттау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Устойчивая вынужденная поза соответствует дистоническому фенотипу.",
     "A sustained forced posture fits a dystonic phenotype.",
     "Тұрақты еріксіз қалып дистониялық белгіге сай."
    ]
   ],
   [
    "alternative",
    [
     "Установить падение остроты зрения",
     "Conclude that visual acuity fell",
     "Көру өткірлігі төмендеді деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Устойчивая вынужденная поза соответствует дистоническому фенотипу.",
     "Compare with the key observation: A sustained forced posture fits a dystonic phenotype.",
     "Негізгі бақылаумен салыстырыңыз: Тұрақты еріксіз қалып дистониялық белгіге сай."
    ]
   ],
   [
    "overreach",
    [
     "Поставить диагноз слабости сетчатки",
     "Diagnose retinal weakness",
     "Тор қабық әлсіздігі деген диагноз қою"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Устойчивая вынужденная поза соответствует дистоническому фенотипу.",
     "That option does not follow from the record. A sustained forced posture fits a dystonic phenotype.",
     "Бұл нұсқа жазбадан шықпайды. Тұрақты еріксіз қалып дистониялық белгіге сай."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "comparison",
  "title": [
   "Динамика",
   "Course",
   "Динамика"
  ],
  "newData": [
   "К следующему утру авторы описали разрешение глазных симптомов.",
   "The authors documented resolution of ocular symptoms by the next morning.",
   "Авторлар келесі таңға дейін көз белгілері басылғанын жазған."
  ],
  "mechanism": [
   "Быстрая динамика отличает эпизод от фиксированного дефицита, но не измеряет единичный эффект лечения.",
   "A rapid course distinguishes the episode from a fixed deficit but does not isolate a treatment effect.",
   "Жылдам өзгеріс эпизодты тұрақты тапшылықтан ажыратады, бірақ бір ем әсерін жеке өлшемейді."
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
     "Дефицит остался постоянным",
     "The deficit persisted permanently",
     "Тапшылық тұрақты қалды"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Быстрая динамика отличает эпизод от фиксированного дефицита, но не измеряет единичный эффект лечения.",
     "Compare with the key observation: A rapid course distinguishes the episode from a fixed deficit but does not isolate a treatment effect.",
     "Негізгі бақылаумен салыстырыңыз: Жылдам өзгеріс эпизодты тұрақты тапшылықтан ажыратады, бірақ бір ем әсерін жеке өлшемейді."
    ]
   ],
   [
    "overreach",
    [
     "Измерено действие только одного вмешательства",
     "A single intervention effect was measured",
     "Тек бір араласудың әсері өлшенді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Быстрая динамика отличает эпизод от фиксированного дефицита, но не измеряет единичный эффект лечения.",
     "That option does not follow from the record. A rapid course distinguishes the episode from a fixed deficit but does not isolate a treatment effect.",
     "Бұл нұсқа жазбадан шықпайды. Жылдам өзгеріс эпизодты тұрақты тапшылықтан ажыратады, бірақ бір ем әсерін жеке өлшемейді."
    ]
   ],
   [
    "evidence",
    [
     "Эпизод регрессировал",
     "The episode resolved",
     "Эпизод басылған"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Быстрая динамика отличает эпизод от фиксированного дефицита, но не измеряет единичный эффект лечения.",
     "A rapid course distinguishes the episode from a fixed deficit but does not isolate a treatment effect.",
     "Жылдам өзгеріс эпизодты тұрақты тапшылықтан ажыратады, бірақ бір ем әсерін жеке өлшемейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Контуры движения",
   "Motor circuits",
   "Қимыл контурлары"
  ],
  "newData": [
   "Авторы обсуждают острую экстрапирамидную реакцию.",
   "The authors interpret the event as an acute extrapyramidal reaction.",
   "Авторлар оқиғаны жедел экстрапирамидалық реакция деп түсіндіреді."
  ],
  "mechanism": [
   "Дофаминергическая модуляция базальных ганглиев влияет на выбор и подавление двигательных программ.",
   "Dopaminergic modulation in the basal ganglia shapes selection and suppression of motor programs.",
   "Базальды ганглиядағы дофаминдік реттеу қимыл бағдарламаларын таңдауға және тежеуге әсер етеді."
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
     "Повреждение светочувствительных клеток",
     "Damage to photoreceptors",
     "Фоторецептор зақымы"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Дофаминергическая модуляция базальных ганглиев влияет на выбор и подавление двигательных программ.",
     "Compare with the key observation: Dopaminergic modulation in the basal ganglia shapes selection and suppression of motor programs.",
     "Негізгі бақылаумен салыстырыңыз: Базальды ганглиядағы дофаминдік реттеу қимыл бағдарламаларын таңдауға және тежеуге әсер етеді."
    ]
   ],
   [
    "overreach",
    [
     "Доказанное разрушение всех глазных мышц",
     "Proven destruction of all eye muscles",
     "Көз бұлшық еттерінің толық жойылуы дәлелденді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Дофаминергическая модуляция базальных ганглиев влияет на выбор и подавление двигательных программ.",
     "That option does not follow from the record. Dopaminergic modulation in the basal ganglia shapes selection and suppression of motor programs.",
     "Бұл нұсқа жазбадан шықпайды. Базальды ганглиядағы дофаминдік реттеу қимыл бағдарламаларын таңдауға және тежеуге әсер етеді."
    ]
   ],
   [
    "evidence",
    [
     "Изменение модуляции двигательных программ",
     "Altered modulation of motor programs",
     "Қимыл бағдарламасы модуляциясының өзгеруі"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Дофаминергическая модуляция базальных ганглиев влияет на выбор и подавление двигательных программ.",
     "Dopaminergic modulation in the basal ganglia shapes selection and suppression of motor programs.",
     "Базальды ганглиядағы дофаминдік реттеу қимыл бағдарламаларын таңдауға және тежеуге әсер етеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "limits",
  "title": [
   "Предел случая",
   "Scope of the case",
   "Жағдай шегі"
  ],
  "newData": [
   "Описан один клинический эпизод.",
   "One clinical episode is reported.",
   "Бір клиникалық эпизод сипатталған."
  ],
  "mechanism": [
   "Вывод относится к этому эпизоду; он не даёт частоты и не объясняет каждый похожий взгляд.",
   "Inference concerns this episode; it cannot establish a rate or explain every similar sign.",
   "Қорытынды осы эпизодқа қатысты; жиілікті не барлық ұқсас белгінің себебін бермейді."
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
     "Вывести популяционный риск",
     "Estimate population risk",
     "Популяциялық тәуекелді шығару"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Вывод относится к этому эпизоду; он не даёт частоты и не объясняет каждый похожий взгляд.",
     "Compare with the key observation: Inference concerns this episode; it cannot establish a rate or explain every similar sign.",
     "Негізгі бақылаумен салыстырыңыз: Қорытынды осы эпизодқа қатысты; жиілікті не барлық ұқсас белгінің себебін бермейді."
    ]
   ],
   [
    "evidence",
    [
     "Не обобщать на все похожие случаи",
     "Do not generalize to every similar case",
     "Барлық ұқсас жағдайға жалпыламау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Вывод относится к этому эпизоду; он не даёт частоты и не объясняет каждый похожий взгляд.",
     "Inference concerns this episode; it cannot establish a rate or explain every similar sign.",
     "Қорытынды осы эпизодқа қатысты; жиілікті не барлық ұқсас белгінің себебін бермейді."
    ]
   ],
   [
    "overreach",
    [
     "Назвать вид взгляда безусловно специфичным",
     "Call the gaze pattern absolutely specific",
     "Көз қалпын сөзсіз ерекше санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Вывод относится к этому эпизоду; он не даёт частоты и не объясняет каждый похожий взгляд.",
     "That option does not follow from the record. Inference concerns this episode; it cannot establish a rate or explain every similar sign.",
     "Бұл нұсқа жазбадан шықпайды. Қорытынды осы эпизодқа қатысты; жиілікті не барлық ұқсас белгінің себебін бермейді."
    ]
   ]
  ],
  "correct": 1
 }
] as const;

export function m12R43(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m12R43Id,moduleId:12,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-12-"+m12R43Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
