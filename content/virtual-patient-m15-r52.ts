import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m15R52Id = "sleep-breathing-and-weight";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Вес, температура и сон","Weight, temperature and sleep","Салмақ, температура және ұйқы"],"opening":["У вымышленного ребёнка за несколько месяцев резко изменилась кривая массы. Позже семья заметила необычное дыхание во сне.","A fictional child’s weight curve changed abruptly over several months; unusual sleep breathing was noticed later.","Ойдан шығарылған баланың салмақ қисығы бірнеше айда күрт өзгерді; кейін ұйқыдағы тынысы ерекше болды."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Гипоталамические и связанные с ними стволовые сети координируют гомеостаз, а не одну внешнюю функцию.","Hypothalamic and connected brainstem networks coordinate homeostasis across functions.","Гипоталамус пен байланысқан баған желілері бірнеше қызметтің гомеостазын үйлестіреді."],"doc":[],"citation":"Ize-Ludlow et al. Rapid-onset obesity with hypothalamic dysfunction, hypoventilation, and autonomic dysregulation presenting in childhood.","href":"https://pubmed.ncbi.nlm.nih.gov/17606542/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Сдвиг кривой",
   "Curve change",
   "Қисық өзгеруі"
  ],
  "newData": [
   "Быстрая прибавка возникла после нескольких лет обычной динамики.",
   "Rapid gain followed several years of ordinary growth.",
   "Жылдам салмақ қосу бірнеше жыл қалыпты өсуден кейін басталды."
  ],
  "mechanism": [
   "Возраст начала и скорость прибавки информативнее одной отметки ИМТ.",
   "Age at onset and rate of gain are more informative than one BMI value.",
   "Басталу жасы мен салмақ өсуі жеке ДСИ санынан ақпараттырақ."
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
     "Считать динамику неизменной",
     "Call growth rate unchanged",
     "Өсу өзгерген жоқ деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Возраст начала и скорость прибавки информативнее одной отметки ИМТ.",
     "Compare with the key observation: Age at onset and rate of gain are more informative than one BMI value.",
     "Негізгі бақылаумен салыстырыңыз: Басталу жасы мен салмақ өсуі жеке ДСИ санынан ақпараттырақ."
    ]
   ],
   [
    "evidence",
    [
     "Описать смену темпа",
     "Describe the change in rate",
     "Өсу жылдамдығының өзгерісін сипаттау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Возраст начала и скорость прибавки информативнее одной отметки ИМТ.",
     "Age at onset and rate of gain are more informative than one BMI value.",
     "Басталу жасы мен салмақ өсуі жеке ДСИ санынан ақпараттырақ."
    ]
   ],
   [
    "overreach",
    [
     "Диагностировать по одному весу",
     "Diagnose from weight alone",
     "Тек салмақтан диагноз қою"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Возраст начала и скорость прибавки информативнее одной отметки ИМТ.",
     "That option does not follow from the record. Age at onset and rate of gain are more informative than one BMI value.",
     "Бұл нұсқа жазбадан шықпайды. Басталу жасы мен салмақ өсуі жеке ДСИ санынан ақпараттырақ."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "context",
  "title": [
   "Дополнительные признаки",
   "Additional signs",
   "Қосымша белгілер"
  ],
  "newData": [
   "После прибавки появились эпизоды необъяснимых колебаний температуры.",
   "Unexplained temperature variability appeared after weight gain.",
   "Салмақ қосылғаннан кейін температура түсініксіз ауытқыды."
  ],
  "mechanism": [
   "Связь гомеостатических функций в анамнезе важнее изолированного веса.",
   "A cluster of homeostatic symptoms is more informative than isolated weight gain.",
   "Гомеостаз белгілерінің жиынтығы жекелеген салмақтан маңызды."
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
     "Вести единый временной ряд признаков",
     "Construct one symptom timeline",
     "Белгілердің ортақ уақыт ретін құру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Связь гомеостатических функций в анамнезе важнее изолированного веса.",
     "A cluster of homeostatic symptoms is more informative than isolated weight gain.",
     "Гомеостаз белгілерінің жиынтығы жекелеген салмақтан маңызды."
    ]
   ],
   [
    "alternative",
    [
     "Исключить температуру из истории",
     "Remove temperature from the history",
     "Анамнезден температураны алып тастау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Связь гомеостатических функций в анамнезе важнее изолированного веса.",
     "Compare with the key observation: A cluster of homeostatic symptoms is more informative than isolated weight gain.",
     "Негізгі бақылаумен салыстырыңыз: Гомеостаз белгілерінің жиынтығы жекелеген салмақтан маңызды."
    ]
   ],
   [
    "overreach",
    [
     "Считать температуру мерой ИМТ",
     "Treat temperature as a measure of BMI",
     "Температураны ДСИ өлшемі санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Связь гомеостатических функций в анамнезе важнее изолированного веса.",
     "That option does not follow from the record. A cluster of homeostatic symptoms is more informative than isolated weight gain.",
     "Бұл нұсқа жазбадан шықпайды. Гомеостаз белгілерінің жиынтығы жекелеген салмақтан маңызды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Ночная запись",
   "Sleep recording",
   "Ұйқы жазбасы"
  ],
  "newData": [
   "Во сне на длительном отрезке повышен CO₂, без необходимости выводить это из одного храпа.",
   "CO₂ remains elevated over a sustained sleep interval; this is not inferred from snoring alone.",
   "Ұйқының ұзақ бөлігінде CO₂ жоғары, оны тек қорылдан болжамаған."
  ],
  "mechanism": [
   "Устойчивый рост CO₂ отражает недостаточную альвеолярную вентиляцию.",
   "Sustained CO₂ elevation indicates inadequate alveolar ventilation.",
   "CO₂-нің тұрақты артуы альвеолалық желдетудің жеткіліксіздігін көрсетеді."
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
     "Признак гиповентиляции",
     "Evidence of hypoventilation",
     "Гиповентиляция белгісі"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Устойчивый рост CO₂ отражает недостаточную альвеолярную вентиляцию.",
     "Sustained CO₂ elevation indicates inadequate alveolar ventilation.",
     "CO₂-нің тұрақты артуы альвеолалық желдетудің жеткіліксіздігін көрсетеді."
    ]
   ],
   [
    "alternative",
    [
     "Доказательство гипервентиляции",
     "Proof of hyperventilation",
     "Гипервентиляция дәлелі"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Устойчивый рост CO₂ отражает недостаточную альвеолярную вентиляцию.",
     "Compare with the key observation: Sustained CO₂ elevation indicates inadequate alveolar ventilation.",
     "Негізгі бақылаумен салыстырыңыз: CO₂-нің тұрақты артуы альвеолалық желдетудің жеткіліксіздігін көрсетеді."
    ]
   ],
   [
    "overreach",
    [
     "Прямое измерение потребления пищи",
     "Direct measurement of food intake",
     "Тамақ қабылдауын тікелей өлшеу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Устойчивый рост CO₂ отражает недостаточную альвеолярную вентиляцию.",
     "That option does not follow from the record. Sustained CO₂ elevation indicates inadequate alveolar ventilation.",
     "Бұл нұсқа жазбадан шықпайды. CO₂-нің тұрақты артуы альвеолалық желдетудің жеткіліксіздігін көрсетеді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "comparison",
  "title": [
   "Клинический рисунок",
   "Clinical pattern",
   "Клиникалық үлгі"
  ],
  "newData": [
   "Сочетаются изменение массы, терморегуляции и вентиляции во сне.",
   "Weight change, thermoregulatory change and altered sleep ventilation coexist.",
   "Салмақ, жылу реттелуі және ұйқыдағы тыныс бірге өзгерген."
  ],
  "mechanism": [
   "Совместное нарушение разных функций делает центральную дисрегуляцию возможной, но не единственной.",
   "Shared dysfunction of several systems makes central dysregulation plausible, not unique.",
   "Бірнеше қызмет бұзылса, орталық реттелу ықтимал, бірақ жалғыз түсіндірме емес."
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
     "Объяснить всё только одной цифрой веса",
     "Explain everything from a single weight number",
     "Бәрін бір салмақ санымен түсіндіру"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Совместное нарушение разных функций делает центральную дисрегуляцию возможной, но не единственной.",
     "Compare with the key observation: Shared dysfunction of several systems makes central dysregulation plausible, not unique.",
     "Негізгі бақылаумен салыстырыңыз: Бірнеше қызмет бұзылса, орталық реттелу ықтимал, бірақ жалғыз түсіндірме емес."
    ]
   ],
   [
    "overreach",
    [
     "Считать положение тела доказанной единственной причиной",
     "Call posture the only proven cause",
     "Дене қалпын жалғыз дәлелденген себеп санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Совместное нарушение разных функций делает центральную дисрегуляцию возможной, но не единственной.",
     "That option does not follow from the record. Shared dysfunction of several systems makes central dysregulation plausible, not unique.",
     "Бұл нұсқа жазбадан шықпайды. Бірнеше қызмет бұзылса, орталық реттелу ықтимал, бірақ жалғыз түсіндірме емес."
    ]
   ],
   [
    "evidence",
    [
     "Искать согласованность нескольких систем",
     "Check how multiple systems fit together",
     "Бірнеше жүйенің сәйкестігін тексеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Совместное нарушение разных функций делает центральную дисрегуляцию возможной, но не единственной.",
     "Shared dysfunction of several systems makes central dysregulation plausible, not unique.",
     "Бірнеше қызмет бұзылса, орталық реттелу ықтимал, бірақ жалғыз түсіндірме емес."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Гомеостаз",
   "Homeostasis",
   "Гомеостаз"
  ],
  "newData": [
   "Изменения развивались в разных физиологических подсистемах.",
   "Changes emerged in distinct physiological subsystems.",
   "Өзгерістер бірнеше физиологиялық жүйеде дамыған."
  ],
  "mechanism": [
   "Гипоталамические и связанные с ними стволовые сети координируют гомеостаз, а не одну внешнюю функцию.",
   "Hypothalamic and connected brainstem networks coordinate homeostasis across functions.",
   "Гипоталамус пен байланысқан баған желілері бірнеше қызметтің гомеостазын үйлестіреді."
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
     "Доказано повреждение одной дыхательной мышцы",
     "One respiratory muscle lesion is proven",
     "Бір тыныс бұлшық еті зақымы дәлелденген"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Гипоталамические и связанные с ними стволовые сети координируют гомеостаз, а не одну внешнюю функцию.",
     "Compare with the key observation: Hypothalamic and connected brainstem networks coordinate homeostasis across functions.",
     "Негізгі бақылаумен салыстырыңыз: Гипоталамус пен байланысқан баған желілері бірнеше қызметтің гомеостазын үйлестіреді."
    ]
   ],
   [
    "overreach",
    [
     "Доказано одно структурное ядро по массе",
     "Weight proves one nuclear lesion",
     "Салмақ бір ядро зақымын дәлелдеді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Гипоталамические и связанные с ними стволовые сети координируют гомеостаз, а не одну внешнюю функцию.",
     "That option does not follow from the record. Hypothalamic and connected brainstem networks coordinate homeostasis across functions.",
     "Бұл нұсқа жазбадан шықпайды. Гипоталамус пен байланысқан баған желілері бірнеше қызметтің гомеостазын үйлестіреді."
    ]
   ],
   [
    "evidence",
    [
     "Сетевая дисрегуляция согласуется с сочетанием",
     "Network dysregulation fits the combination",
     "Желілік реттелу бұзылысы жиынтыққа сай"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Гипоталамические и связанные с ними стволовые сети координируют гомеостаз, а не одну внешнюю функцию.",
     "Hypothalamic and connected brainstem networks coordinate homeostasis across functions.",
     "Гипоталамус пен байланысқан баған желілері бірнеше қызметтің гомеостазын үйлестіреді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "limits",
  "title": [
   "Ограничение",
   "Limit",
   "Шектеу"
  ],
  "newData": [
   "Источник описывает спектр ROHHAD, но учебная история не является диагнозом.",
   "The source characterizes ROHHAD, but the teaching history is not a confirmed diagnosis.",
   "Дереккөз ROHHAD спектрін сипаттайды, оқу жағдайы расталған диагноз емес."
  ],
  "mechanism": [
   "Похожий рисунок требует отличения других причин центральной либо обструктивной гиповентиляции.",
   "A similar pattern requires distinction from other causes of central or obstructive hypoventilation.",
   "Ұқсас үлгіні орталық не обструктивтік гиповентиляцияның басқа себептерінен ажырату керек."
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
     "Сделать молекулярный диагноз по CO₂",
     "Make a molecular diagnosis from CO₂",
     "CO₂-ден молекулалық диагноз қою"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Похожий рисунок требует отличения других причин центральной либо обструктивной гиповентиляции.",
     "Compare with the key observation: A similar pattern requires distinction from other causes of central or obstructive hypoventilation.",
     "Негізгі бақылаумен салыстырыңыз: Ұқсас үлгіні орталық не обструктивтік гиповентиляцияның басқа себептерінен ажырату керек."
    ]
   ],
   [
    "evidence",
    [
     "Оставить синдром обоснованной гипотезой",
     "Keep the syndrome a supported hypothesis",
     "Синдромды негізделген болжам ретінде қалдыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Похожий рисунок требует отличения других причин центральной либо обструктивной гиповентиляции.",
     "A similar pattern requires distinction from other causes of central or obstructive hypoventilation.",
     "Ұқсас үлгіні орталық не обструктивтік гиповентиляцияның басқа себептерінен ажырату керек."
    ]
   ],
   [
    "overreach",
    [
     "Объявить все похожие случаи одинаковыми",
     "Declare all similar cases identical",
     "Барлық ұқсас жағдайды бірдей санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Похожий рисунок требует отличения других причин центральной либо обструктивной гиповентиляции.",
     "That option does not follow from the record. A similar pattern requires distinction from other causes of central or obstructive hypoventilation.",
     "Бұл нұсқа жазбадан шықпайды. Ұқсас үлгіні орталық не обструктивтік гиповентиляцияның басқа себептерінен ажырату керек."
    ]
   ]
  ],
  "correct": 1
 }
] as const;

export function m15R52(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m15R52Id,moduleId:15,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-15-"+m15R52Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
