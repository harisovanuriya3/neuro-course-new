import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m5R43Id = "speech-and-mouth-movements";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Слова и движения рта","Speech and mouth movements","Сөз және ауыз қимылы"],"opening":["Вымышленная пациентка всё реже отвечает близким; они также заметили новые непроизвольные движения рта.","A fictional patient responds less often to relatives, who also notice new involuntary mouth movements.","Ойдан шығарылған пациент жақындарына сирек жауап береді; олар ауыздың еріксіз жаңа қимылдарын байқаған."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Снижение числа доступных постсинаптических рецепторов меняет возбуждающую передачу.","Reduced availability of postsynaptic receptors alters excitatory transmission.","Постсинапстық рецептор санының азаюы қоздыру берілуін өзгертеді."],"doc":[],"citation":"Dalmau et al. Anti-NMDA-receptor encephalitis: case series and analysis of the effects of antibodies.","href":"https://pubmed.ncbi.nlm.nih.gov/18851928/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Две линии жалоб",
   "Two groups of symptoms",
   "Шағымның екі тобы"
  ],
  "newData": [
   "Близкие отмечают сокращение ответов и повторные движения губ в покое.",
   "Relatives report fewer answers and recurring lip movements at rest.",
   "Жақындары жауаптың азаюын және тыныштықтағы ерін қимылын байқаған."
  ],
  "mechanism": [
   "Сочетание когнитивных и двигательных изменений должно быть описано раздельно.",
   "Coexisting cognitive and motor changes should be characterized separately.",
   "Когнитивтік және қимылдық өзгерістерді бөлек сипаттау керек."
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
     "Описать речь и движения отдельно",
     "Characterize responses and movements separately",
     "Жауап пен қимылды бөлек сипаттау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Сочетание когнитивных и двигательных изменений должно быть описано раздельно.",
     "Coexisting cognitive and motor changes should be characterized separately.",
     "Когнитивтік және қимылдық өзгерістерді бөлек сипаттау керек."
    ]
   ],
   [
    "alternative",
    [
     "Считать всё слабостью губ",
     "Treat all symptoms as lip weakness",
     "Барлығын ерін әлсіздігі санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Сочетание когнитивных и двигательных изменений должно быть описано раздельно.",
     "Compare with the key observation: Coexisting cognitive and motor changes should be characterized separately.",
     "Негізгі бақылаумен салыстырыңыз: Когнитивтік және қимылдық өзгерістерді бөлек сипаттау керек."
    ]
   ],
   [
    "overreach",
    [
     "Описать только тремор кисти",
     "Describe only hand tremor",
     "Тек қол треморын сипаттау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Сочетание когнитивных и двигательных изменений должно быть описано раздельно.",
     "That option does not follow from the record. Coexisting cognitive and motor changes should be characterized separately.",
     "Бұл нұсқа жазбадан шықпайды. Когнитивтік және қимылдық өзгерістерді бөлек сипаттау керек."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "context",
  "title": [
   "Развитие за дни",
   "Course over days",
   "Бірнеше күндік өзгеріс"
  ],
  "newData": [
   "За неделю появились нарушения сна и необычное поведение, затем уменьшилась речевая активность.",
   "Sleep and behavior changed over a week, followed by reduced speech.",
   "Бір аптада ұйқы мен мінез өзгеріп, кейін сөйлеу азайған."
  ],
  "mechanism": [
   "Развитие новых симптомов во времени указывает на широкую дисфункцию, а не на изолированный артикуляционный дефект.",
   "Progression across domains suggests wider dysfunction than a single articulatory deficit.",
   "Әртүрлі белгінің дамуы жекелеген артикуляция бұзылысынан кең қызмет тапшылығын көрсетеді."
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
     "Считать симптомы пожизненными",
     "Treat symptoms as lifelong",
     "Белгілер өмір бойы болды деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Развитие новых симптомов во времени указывает на широкую дисфункцию, а не на изолированный артикуляционный дефект.",
     "Compare with the key observation: Progression across domains suggests wider dysfunction than a single articulatory deficit.",
     "Негізгі бақылаумен салыстырыңыз: Әртүрлі белгінің дамуы жекелеген артикуляция бұзылысынан кең қызмет тапшылығын көрсетеді."
    ]
   ],
   [
    "overreach",
    [
     "Считать сон единственной проблемой",
     "Treat sleep as the only issue",
     "Ұйқыны жалғыз мәселе санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Развитие новых симптомов во времени указывает на широкую дисфункцию, а не на изолированный артикуляционный дефект.",
     "That option does not follow from the record. Progression across domains suggests wider dysfunction than a single articulatory deficit.",
     "Бұл нұсқа жазбадан шықпайды. Әртүрлі белгінің дамуы жекелеген артикуляция бұзылысынан кең қызмет тапшылығын көрсетеді."
    ]
   ],
   [
    "evidence",
    [
     "Учесть последовательность разнородных проявлений",
     "Consider the order of diverse symptoms",
     "Алуан белгілер ретін ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Развитие новых симптомов во времени указывает на широкую дисфункцию, а не на изолированный артикуляционный дефект.",
     "Progression across domains suggests wider dysfunction than a single articulatory deficit.",
     "Әртүрлі белгінің дамуы жекелеген артикуляция бұзылысынан кең қызмет тапшылығын көрсетеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Наблюдение у постели",
   "Bedside observation",
   "Төсек жанындағы бақылау"
  ],
  "newData": [
   "Ответы колеблются, однообразные движения рта не связаны с инструкцией.",
   "Responses fluctuate; repetitive mouth movements occur independently of instructions.",
   "Жауап өзгеріп тұрады; ауыз қимылы нұсқауға тәуелсіз қайталанады."
  ],
  "mechanism": [
   "Стереотипное движение бывает непроизвольным и не всегда связано с речевой задачей.",
   "Stereotyped movements can be involuntary and unrelated to a speech task.",
   "Қайталанатын қимыл еріксіз және сөйлеу тапсырмасынан бөлек болуы мүмкін."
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
     "Назвать движение нормальным ответом на команду",
     "Call movement normal command following",
     "Қимылды нұсқауға қалыпты жауап санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Стереотипное движение бывает непроизвольным и не всегда связано с речевой задачей.",
     "Compare with the key observation: Stereotyped movements can be involuntary and unrelated to a speech task.",
     "Негізгі бақылаумен салыстырыңыз: Қайталанатын қимыл еріксіз және сөйлеу тапсырмасынан бөлек болуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Считать пациентку постоянно полностью контактной",
     "Assume responsiveness is consistently full",
     "Тұрақты толық байланыс бар деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Стереотипное движение бывает непроизвольным и не всегда связано с речевой задачей.",
     "That option does not follow from the record. Stereotyped movements can be involuntary and unrelated to a speech task.",
     "Бұл нұсқа жазбадан шықпайды. Қайталанатын қимыл еріксіз және сөйлеу тапсырмасынан бөлек болуы мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Отличить спонтанные движения от выполнения команды",
     "Distinguish spontaneous movement from command following",
     "Өздігінен қимылды нұсқау орындаудан ажырату"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Стереотипное движение бывает непроизвольным и не всегда связано с речевой задачей.",
     "Stereotyped movements can be involuntary and unrelated to a speech task.",
     "Қайталанатын қимыл еріксіз және сөйлеу тапсырмасынан бөлек болуы мүмкін."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "comparison",
  "title": [
   "Сопоставление проб",
   "Comparing studies",
   "Сынамаларды салыстыру"
  ],
  "newData": [
   "В вымышленной карте ЭЭГ показывает диффузное замедление, а в ликворе обнаружены IgG к GluN1.",
   "In the fictional chart EEG shows diffuse slowing and CSF GluN1 IgG is detected.",
   "Ойдан шығарылған картада ЭЭГ диффузды баяулаған, жұлын сұйықтығында GluN1 IgG анықталған."
  ],
  "mechanism": [
   "Диффузное замедление неспецифично; рецепторный маркер оценивают в контексте фенотипа.",
   "Diffuse slowing is nonspecific; the receptor marker is interpreted with the phenotype.",
   "Диффузды баяулау бейспецификалық; рецептор белгісі клиникамен бірге бағаланады."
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
     "Считать замедление специфичным для одного диагноза",
     "Call slowing specific to one diagnosis",
     "Баяулауды бір диагнозға тән санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Диффузное замедление неспецифично; рецепторный маркер оценивают в контексте фенотипа.",
     "Compare with the key observation: Diffuse slowing is nonspecific; the receptor marker is interpreted with the phenotype.",
     "Негізгі бақылаумен салыстырыңыз: Диффузды баяулау бейспецификалық; рецептор белгісі клиникамен бірге бағаланады."
    ]
   ],
   [
    "evidence",
    [
     "Интерпретировать маркер вместе с клиникой",
     "Interpret the marker alongside the presentation",
     "Маркерді клиникамен бірге түсіндіру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Диффузное замедление неспецифично; рецепторный маркер оценивают в контексте фенотипа.",
     "Diffuse slowing is nonspecific; the receptor marker is interpreted with the phenotype.",
     "Диффузды баяулау бейспецификалық; рецептор белгісі клиникамен бірге бағаланады."
    ]
   ],
   [
    "overreach",
    [
     "Считать IgG мерой мышечной силы",
     "Read IgG as a measure of muscle strength",
     "IgG-ні күш өлшемі санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Диффузное замедление неспецифично; рецепторный маркер оценивают в контексте фенотипа.",
     "That option does not follow from the record. Diffuse slowing is nonspecific; the receptor marker is interpreted with the phenotype.",
     "Бұл нұсқа жазбадан шықпайды. Диффузды баяулау бейспецификалық; рецептор белгісі клиникамен бірге бағаланады."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Синапс",
   "Synapse",
   "Синапс"
  ],
  "newData": [
   "В исходной работе антитела уменьшали число NMDA-рецепторов на поверхности нейронов в культуре.",
   "In the source study, antibodies reduced surface NMDA receptors in cultured neurons.",
   "Негізгі зерттеуде антиденелер өсірілген нейрондар бетіндегі NMDA рецепторларын азайтты."
  ],
  "mechanism": [
   "Снижение числа доступных постсинаптических рецепторов меняет возбуждающую передачу.",
   "Reduced availability of postsynaptic receptors alters excitatory transmission.",
   "Постсинапстық рецептор санының азаюы қоздыру берілуін өзгертеді."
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
     "Блок проведения по сухожилию",
     "A conduction block in a tendon",
     "Сіңірдегі өткізу бөгеуі"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Снижение числа доступных постсинаптических рецепторов меняет возбуждающую передачу.",
     "Compare with the key observation: Reduced availability of postsynaptic receptors alters excitatory transmission.",
     "Негізгі бақылаумен салыстырыңыз: Постсинапстық рецептор санының азаюы қоздыру берілуін өзгертеді."
    ]
   ],
   [
    "evidence",
    [
     "Дисфункция постсинаптических рецепторов",
     "Postsynaptic receptor dysfunction",
     "Постсинапстық рецептор қызметінің бұзылысы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Снижение числа доступных постсинаптических рецепторов меняет возбуждающую передачу.",
     "Reduced availability of postsynaptic receptors alters excitatory transmission.",
     "Постсинапстық рецептор санының азаюы қоздыру берілуін өзгертеді."
    ]
   ],
   [
    "overreach",
    [
     "Утрата механической силы челюсти",
     "Loss of jaw mechanical strength",
     "Жақтың механикалық күші жоғалды"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Снижение числа доступных постсинаптических рецепторов меняет возбуждающую передачу.",
     "That option does not follow from the record. Reduced availability of postsynaptic receptors alters excitatory transmission.",
     "Бұл нұсқа жазбадан шықпайды. Постсинапстық рецептор санының азаюы қоздыру берілуін өзгертеді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "limits",
  "title": [
   "Разделение источников",
   "Separating sources",
   "Дереккөздерді ажырату"
  ],
  "newData": [
   "Исходная статья описывает серию больных и клеточный эксперимент, а учебная карточка вымышлена.",
   "The source reports clinical cases and a cell experiment; this chart is fictional.",
   "Дереккөзде пациенттер сериясы мен жасушалық сынама бар, ал оқу картасы ойдан шығарылған."
  ],
  "mechanism": [
   "Результат в клетках поддерживает гипотезу, но ничего не измеряет напрямую в мозге учебной пациентки.",
   "Cultured-cell evidence supports the hypothesis but does not directly measure the student case patient’s brain.",
   "Жасуша дерегі гипотезаны қолдайды, бірақ оқу пациентінің миындағы өзгерісті тікелей өлшемейді."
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
     "Различить клинический вывод и клеточный эксперимент",
     "Distinguish clinical inference from the cell experiment",
     "Клиникалық түсіндірме мен жасушалық тәжірибені ажырату"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Результат в клетках поддерживает гипотезу, но ничего не измеряет напрямую в мозге учебной пациентки.",
     "Cultured-cell evidence supports the hypothesis but does not directly measure the student case patient’s brain.",
     "Жасуша дерегі гипотезаны қолдайды, бірақ оқу пациентінің миындағы өзгерісті тікелей өлшемейді."
    ]
   ],
   [
    "alternative",
    [
     "Выдать вымышленную карточку за реальную",
     "Present the fictional chart as real",
     "Ойдан шығарылған картаны шынайы деп беру"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Результат в клетках поддерживает гипотезу, но ничего не измеряет напрямую в мозге учебной пациентки.",
     "Compare with the key observation: Cultured-cell evidence supports the hypothesis but does not directly measure the student case patient’s brain.",
     "Негізгі бақылаумен салыстырыңыз: Жасуша дерегі гипотезаны қолдайды, бірақ оқу пациентінің миындағы өзгерісті тікелей өлшемейді."
    ]
   ],
   [
    "overreach",
    [
     "Утверждать точное число рецепторов у пациентки",
     "Claim the patient’s exact receptor count",
     "Пациенттегі рецептор санын дәл бекіту"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Результат в клетках поддерживает гипотезу, но ничего не измеряет напрямую в мозге учебной пациентки.",
     "That option does not follow from the record. Cultured-cell evidence supports the hypothesis but does not directly measure the student case patient’s brain.",
     "Бұл нұсқа жазбадан шықпайды. Жасуша дерегі гипотезаны қолдайды, бірақ оқу пациентінің миындағы өзгерісті тікелей өлшемейді."
    ]
   ]
  ],
  "correct": 0
 }
] as const;

export function m5R43(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m5R43Id,moduleId:5,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-5-"+m5R43Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
