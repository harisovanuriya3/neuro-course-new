import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m1R43Id = "speech-effort-writing-spared";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Слова требуют усилия","Speaking takes effort","Сөйлеуге күш керек"],"opening":["После неврологического эпизода мужчина с трудом говорит. Доступны наблюдения за речью и письмом.","A man finds speaking effortful after a neurological event. Speech and writing observations are available.","Неврологиялық оқиғадан кейін ер адам қиналып сөйлейді. Сөзі мен жазуына бақылаулар бар."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Сохранное понимание и письмо поддерживают нарушение моторной реализации, а не глобальный распад языка.","Intact comprehension and writing support impaired motor realization rather than global language loss.","Түсіну мен жазудың сақталуы тілдің тұтас жоғалуын емес, қимылдық орындалудың бұзылуын қолдайды."],"doc":[["После инфаркта мозга появились лёгкая правосторонняя слабость и нарушение речи.","Mild right weakness and impaired speech followed an infarct.","Ми инфарктынан кейін оң жақтың жеңіл әлсіздігі және сөйлеу бұзылысы пайда болған."],["Спонтанная речь через месяц оставалась трудной и с нарушенной просодией.","Spontaneous speech remained effortful and dysprosodic after one month.","Бір айдан кейін өздігінен сөйлеуі қиын, просодиясы бұзылған."],["Понимание, повторение и называние сохранены; письмом левой рукой пациент владел нормально.","Comprehension, repetition and naming were intact; left-handed writing was unimpaired.","Түсіну, қайталау және атау сақталған; сол қолмен жазуы бұзылмаған."]],"citation":"Tabuchi et al. The left central gyral lesion and pure anarthria.","href":"https://pubmed.ncbi.nlm.nih.gov/11002729/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Жалоба",
   "Complaint",
   "Шағым"
  ],
  "newData": [
   "После инфаркта мозга появились лёгкая правосторонняя слабость и нарушение речи.",
   "Mild right weakness and impaired speech followed an infarct.",
   "Ми инфарктынан кейін оң жақтың жеңіл әлсіздігі және сөйлеу бұзылысы пайда болған."
  ],
  "mechanism": [
   "Двигательную реализацию речи надо исследовать отдельно от знаний о словах.",
   "Motor production of speech must be tested separately from knowledge of words.",
   "Сөйлеудің қимылдық орындалуын сөзді білуінен бөлек тексеру керек."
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
     "Сразу объявить утрату понимания",
     "Immediately declare lost comprehension",
     "Түсіну жоғалды деп бірден айту"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Двигательную реализацию речи надо исследовать отдельно от знаний о словах.",
     "Compare with the key observation: Motor production of speech must be tested separately from knowledge of words.",
     "Негізгі бақылаумен салыстырыңыз: Сөйлеудің қимылдық орындалуын сөзді білуінен бөлек тексеру керек."
    ]
   ],
   [
    "overreach",
    [
     "Объяснить речь только слабостью ноги",
     "Attribute speech solely to leg weakness",
     "Сөзді тек аяқ әлсіздігімен түсіндіру"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Двигательную реализацию речи надо исследовать отдельно от знаний о словах.",
     "That option does not follow from the record. Motor production of speech must be tested separately from knowledge of words.",
     "Бұл нұсқа жазбадан шықпайды. Сөйлеудің қимылдық орындалуын сөзді білуінен бөлек тексеру керек."
    ]
   ],
   [
    "evidence",
    [
     "Описать речевое затруднение без ярлыка",
     "Describe speech difficulty without assuming its type",
     "Сөйлеу қиындығын түрін бекітпей сипаттау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Двигательную реализацию речи надо исследовать отдельно от знаний о словах.",
     "Motor production of speech must be tested separately from knowledge of words.",
     "Сөйлеудің қимылдық орындалуын сөзді білуінен бөлек тексеру керек."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "context",
  "title": [
   "Характер речи",
   "Speech pattern",
   "Сөз сипаты"
  ],
  "newData": [
   "Спонтанная речь через месяц оставалась трудной и с нарушенной просодией.",
   "Spontaneous speech remained effortful and dysprosodic after one month.",
   "Бір айдан кейін өздігінен сөйлеуі қиын, просодиясы бұзылған."
  ],
  "mechanism": [
   "Темп и интонация описывают звучание, не измеряют понимание.",
   "Pacing and prosody describe spoken output, not comprehension.",
   "Қарқын мен екпін дыбысталуды сипаттайды, түсінуді өлшемейді."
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
     "Назвать все слова забытыми",
     "Conclude all words are forgotten",
     "Барлық сөз ұмытылған деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Темп и интонация описывают звучание, не измеряют понимание.",
     "Compare with the key observation: Pacing and prosody describe spoken output, not comprehension.",
     "Негізгі бақылаумен салыстырыңыз: Қарқын мен екпін дыбысталуды сипаттайды, түсінуді өлшемейді."
    ]
   ],
   [
    "evidence",
    [
     "Выделить моторную форму жалобы",
     "Characterize the form of spoken output",
     "Ауызша сөздің қимылдық түрін сипаттау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Темп и интонация описывают звучание, не измеряют понимание.",
     "Pacing and prosody describe spoken output, not comprehension.",
     "Қарқын мен екпін дыбысталуды сипаттайды, түсінуді өлшемейді."
    ]
   ],
   [
    "overreach",
    [
     "Считать интонацию нормальной",
     "Describe prosody as normal",
     "Екпінді қалыпты санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Темп и интонация описывают звучание, не измеряют понимание.",
     "That option does not follow from the record. Pacing and prosody describe spoken output, not comprehension.",
     "Бұл нұсқа жазбадан шықпайды. Қарқын мен екпін дыбысталуды сипаттайды, түсінуді өлшемейді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Сравнение навыков",
   "Comparing language functions",
   "Тіл қызметтерін салыстыру"
  ],
  "newData": [
   "Понимание, повторение и называние сохранены; письмом левой рукой пациент владел нормально.",
   "Comprehension, repetition and naming were intact; left-handed writing was unimpaired.",
   "Түсіну, қайталау және атау сақталған; сол қолмен жазуы бұзылмаған."
  ],
  "mechanism": [
   "Письмо и устная артикуляция могут расходиться при узком нарушении речевого выхода.",
   "Writing and oral articulation can dissociate with a selective output deficit.",
   "Таңдамалы сөйлеу тапшылығында жазу мен ауызша артикуляция әртүрлі болуы мүмкін."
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
     "Глобальная утрата языковых функций",
     "Global loss of language functions",
     "Тіл қызметінің тұтас жоғалуы"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Письмо и устная артикуляция могут расходиться при узком нарушении речевого выхода.",
     "Compare with the key observation: Writing and oral articulation can dissociate with a selective output deficit.",
     "Негізгі бақылаумен салыстырыңыз: Таңдамалы сөйлеу тапшылығында жазу мен ауызша артикуляция әртүрлі болуы мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Сохранное письмо при трудной артикуляции",
     "Intact writing with difficult articulation",
     "Артикуляция қиын, жазу сақталған"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Письмо и устная артикуляция могут расходиться при узком нарушении речевого выхода.",
     "Writing and oral articulation can dissociate with a selective output deficit.",
     "Таңдамалы сөйлеу тапшылығында жазу мен ауызша артикуляция әртүрлі болуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Изолированная аграфия",
     "Isolated agraphia",
     "Оқшау аграфия"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Письмо и устная артикуляция могут расходиться при узком нарушении речевого выхода.",
     "That option does not follow from the record. Writing and oral articulation can dissociate with a selective output deficit.",
     "Бұл нұсқа жазбадан шықпайды. Таңдамалы сөйлеу тапшылығында жазу мен ауызша артикуляция әртүрлі болуы мүмкін."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "comparison",
  "title": [
   "Изображение",
   "Imaging",
   "Бейнелеу"
  ],
  "newData": [
   "МРТ через полтора месяца показала очаг, ограниченный левой центральной извилиной.",
   "MRI at 1.5 months showed a lesion confined to the left central gyrus.",
   "Бір жарым айдағы МРТ сол орталық иіріммен шектелген ошақты көрсетті."
  ],
  "mechanism": [
   "Локализация добавляет данные, но клиническое различение обеспечивают функциональные пробы.",
   "Imaging adds localization, while functional tasks distinguish the affected abilities.",
   "Бейне орналасуды қосады, ал қызметтік сынамалар қабілеттерді ажыратады."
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
     "Совместить локализацию и речевые пробы",
     "Combine localization with speech testing",
     "Орналасу мен сөйлеу сынамаларын қосу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Локализация добавляет данные, но клиническое различение обеспечивают функциональные пробы.",
     "Imaging adds localization, while functional tasks distinguish the affected abilities.",
     "Бейне орналасуды қосады, ал қызметтік сынамалар қабілеттерді ажыратады."
    ]
   ],
   [
    "alternative",
    [
     "Списать все признаки на атрофию мышцы",
     "Attribute everything to muscle atrophy",
     "Барлығын бұлшық ет атрофиясына жатқызу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Локализация добавляет данные, но клиническое различение обеспечивают функциональные пробы.",
     "Compare with the key observation: Imaging adds localization, while functional tasks distinguish the affected abilities.",
     "Негізгі бақылаумен салыстырыңыз: Бейне орналасуды қосады, ал қызметтік сынамалар қабілеттерді ажыратады."
    ]
   ],
   [
    "overreach",
    [
     "Заменить проверку понимания одним снимком",
     "Replace comprehension testing with imaging",
     "Түсіну сынамасын тек бейнемен алмастыру"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Локализация добавляет данные, но клиническое различение обеспечивают функциональные пробы.",
     "That option does not follow from the record. Imaging adds localization, while functional tasks distinguish the affected abilities.",
     "Бұл нұсқа жазбадан шықпайды. Бейне орналасуды қосады, ал қызметтік сынамалар қабілеттерді ажыратады."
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
   "Позже устный выход улучшился, но трудности артикуляции сохранялись.",
   "Spoken output later improved, but articulation difficulties persisted.",
   "Кейін ауызша сөз жақсарған, бірақ артикуляция қиындығы сақталған."
  ],
  "mechanism": [
   "Сохранное понимание и письмо поддерживают нарушение моторной реализации, а не глобальный распад языка.",
   "Intact comprehension and writing support impaired motor realization rather than global language loss.",
   "Түсіну мен жазудың сақталуы тілдің тұтас жоғалуын емес, қимылдық орындалудың бұзылуын қолдайды."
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
     "Узкий дефект речевого выхода",
     "A selective speech-output deficit",
     "Сөйлеудің тар шығу тапшылығы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Сохранное понимание и письмо поддерживают нарушение моторной реализации, а не глобальный распад языка.",
     "Intact comprehension and writing support impaired motor realization rather than global language loss.",
     "Түсіну мен жазудың сақталуы тілдің тұтас жоғалуын емес, қимылдық орындалудың бұзылуын қолдайды."
    ]
   ],
   [
    "alternative",
    [
     "Полная потеря устной и письменной речи",
     "Complete loss of spoken and written language",
     "Ауызша және жазбаша тіл толық жоғалған"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Сохранное понимание и письмо поддерживают нарушение моторной реализации, а не глобальный распад языка.",
     "Compare with the key observation: Intact comprehension and writing support impaired motor realization rather than global language loss.",
     "Негізгі бақылаумен салыстырыңыз: Түсіну мен жазудың сақталуы тілдің тұтас жоғалуын емес, қимылдық орындалудың бұзылуын қолдайды."
    ]
   ],
   [
    "overreach",
    [
     "Доказанное поражение органов слуха",
     "A proven hearing-organ lesion",
     "Есту мүшесінің дәлелденген зақымы"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Сохранное понимание и письмо поддерживают нарушение моторной реализации, а не глобальный распад языка.",
     "That option does not follow from the record. Intact comprehension and writing support impaired motor realization rather than global language loss.",
     "Бұл нұсқа жазбадан шықпайды. Түсіну мен жазудың сақталуы тілдің тұтас жоғалуын емес, қимылдық орындалудың бұзылуын қолдайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "limits",
  "title": [
   "Границы",
   "Limits",
   "Шектеулер"
  ],
  "newData": [
   "Авторы сравнивают один наблюдаемый случай с прежними сообщениями.",
   "The authors compare one observed case with prior reports.",
   "Авторлар бір жағдайды бұрынғы жарияланымдармен салыстырады."
  ],
  "mechanism": [
   "Случай показывает возможную диссоциацию, не универсальную карту речи.",
   "The case shows a possible dissociation, not a universal speech map.",
   "Жағдай ықтимал ажырауды көрсетеді, жалпы сөйлеу картасын емес."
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
     "Установить неизменный исход для всех",
     "Determine one outcome for every patient",
     "Барлық пациентке бірдей нәтиже бекіту"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Случай показывает возможную диссоциацию, не универсальную карту речи.",
     "Compare with the key observation: The case shows a possible dissociation, not a universal speech map.",
     "Негізгі бақылаумен салыстырыңыз: Жағдай ықтимал ажырауды көрсетеді, жалпы сөйлеу картасын емес."
    ]
   ],
   [
    "overreach",
    [
     "Вывести частоту по одному случаю",
     "Infer prevalence from one case",
     "Жиілікті бір жағдайдан шығару"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Случай показывает возможную диссоциацию, не универсальную карту речи.",
     "That option does not follow from the record. The case shows a possible dissociation, not a universal speech map.",
     "Бұл нұсқа жазбадан шықпайды. Жағдай ықтимал ажырауды көрсетеді, жалпы сөйлеу картасын емес."
    ]
   ],
   [
    "evidence",
    [
     "Письмо может сохраняться в сходной ситуации",
     "Writing can remain intact in a comparable presentation",
     "Ұқсас жағдайда жазу сақталуы мүмкін"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Случай показывает возможную диссоциацию, не универсальную карту речи.",
     "The case shows a possible dissociation, not a universal speech map.",
     "Жағдай ықтимал ажырауды көрсетеді, жалпы сөйлеу картасын емес."
    ]
   ]
  ],
  "correct": 2
 }
] as const;

export function m1R43(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m1R43Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-1-"+m1R43Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
