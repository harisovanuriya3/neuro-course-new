import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m1R52Id = "unsteady-after-gastrectomy";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Неустойчивая походка","An unsteady gait","Тұрақсыз жүріс"],"opening":["Мужчина жалуется на неболезненные покалывания и падения. Ранее ему сделали частичную резекцию желудка.","A man reports painless tingling and falls. His history includes partial gastrectomy.","Ер адам ауыртпайтын шаншу мен құлауды айтады. Бұрын асқазаны ішінара кесілген."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Центральный восходящий путь может быть нарушен при нормальной периферической пробе.","A central ascending pathway can be impaired despite normal peripheral testing.","Шеткі сынама қалыпты болса да орталық өрлеме жол бұзылуы мүмкін."],"doc":[["За четыре недели появились парестезии, шаткость и падения.","Paresthesias, unsteadiness and falls developed over four weeks.","Төрт аптада парестезия, теңселу және құлау пайда болған."],["Частичная гастрэктомия шесть лет назад и профилактическое введение B12 в анамнезе.","History included partial gastrectomy six years earlier and prophylactic B12.","Алты жыл бұрын ішінара гастрэктомия және алдын ала B12 қабылдауы болған."],["Отмечена атактическая походка с потерей чувствительности по заднестолбовому типу.","Ataxic gait accompanied dorsal column sensory loss.","Атаксиялық жүріс артқы бағана сезімінің жоғалуымен қатар."]],"citation":"Tsang et al. Subacute combined degeneration of the spinal cord despite prophylactic vitamin B12 treatment.","href":"https://pubmed.ncbi.nlm.nih.gov/22342235/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Ведущий дефицит",
   "Main deficit",
   "Негізгі тапшылық"
  ],
  "newData": [
   "За четыре недели появились парестезии, шаткость и падения.",
   "Paresthesias, unsteadiness and falls developed over four weeks.",
   "Төрт аптада парестезия, теңселу және құлау пайда болған."
  ],
  "mechanism": [
   "Шаткость на фоне сенсорной жалобы требует оценки сенсорной обратной связи.",
   "Instability with sensory symptoms calls for examining sensory feedback.",
   "Сезімдік шағымдағы теңселу сезімдік кері байланысты бағалауды қажет етеді."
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
     "Описать только болевой синдром",
     "Describe pain alone",
     "Тек ауырсынуды сипаттау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Шаткость на фоне сенсорной жалобы требует оценки сенсорной обратной связи.",
     "Compare with the key observation: Instability with sensory symptoms calls for examining sensory feedback.",
     "Негізгі бақылаумен салыстырыңыз: Сезімдік шағымдағы теңселу сезімдік кері байланысты бағалауды қажет етеді."
    ]
   ],
   [
    "overreach",
    [
     "Сразу установить поражение мозжечка",
     "Immediately diagnose a cerebellar lesion",
     "Бірден мишық зақымын бекіту"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Шаткость на фоне сенсорной жалобы требует оценки сенсорной обратной связи.",
     "That option does not follow from the record. Instability with sensory symptoms calls for examining sensory feedback.",
     "Бұл нұсқа жазбадан шықпайды. Сезімдік шағымдағы теңселу сезімдік кері байланысты бағалауды қажет етеді."
    ]
   ],
   [
    "evidence",
    [
     "Оценить походку вместе с чувствительностью",
     "Assess gait together with sensation",
     "Жүрісті сезіммен бірге бағалау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Шаткость на фоне сенсорной жалобы требует оценки сенсорной обратной связи.",
     "Instability with sensory symptoms calls for examining sensory feedback.",
     "Сезімдік шағымдағы теңселу сезімдік кері байланысты бағалауды қажет етеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "context",
  "title": [
   "Предшествующие обстоятельства",
   "Relevant history",
   "Маңызды анамнез"
  ],
  "newData": [
   "Частичная гастрэктомия шесть лет назад и профилактическое введение B12 в анамнезе.",
   "History included partial gastrectomy six years earlier and prophylactic B12.",
   "Алты жыл бұрын ішінара гастрэктомия және алдын ала B12 қабылдауы болған."
  ],
  "mechanism": [
   "Операция значима для всасывания, но не указывает автоматически на один дефицит.",
   "Surgical history is relevant to absorption but does not automatically identify one deficiency.",
   "Операция сіңуге әсерлі, бірақ бір тапшылықты автоматты анықтамайды."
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
     "Считать анатомию желудка несущественной",
     "Treat gastric surgery as irrelevant",
     "Асқазан операциясын елеусіз санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Операция значима для всасывания, но не указывает автоматически на один дефицит.",
     "Compare with the key observation: Surgical history is relevant to absorption but does not automatically identify one deficiency.",
     "Негізгі бақылаумен салыстырыңыз: Операция сіңуге әсерлі, бірақ бір тапшылықты автоматты анықтамайды."
    ]
   ],
   [
    "evidence",
    [
     "Сохранить несколько метаболических вариантов",
     "Retain several metabolic possibilities",
     "Бірнеше метаболизмдік нұсқаны сақтау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Операция значима для всасывания, но не указывает автоматически на один дефицит.",
     "Surgical history is relevant to absorption but does not automatically identify one deficiency.",
     "Операция сіңуге әсерлі, бірақ бір тапшылықты автоматты анықтамайды."
    ]
   ],
   [
    "overreach",
    [
     "Считать B12-дефицит доказанным анамнезом",
     "Call B12 deficiency proven from history",
     "B12 тапшылығы анамнезден дәлелденді деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Операция значима для всасывания, но не указывает автоматически на один дефицит.",
     "That option does not follow from the record. Surgical history is relevant to absorption but does not automatically identify one deficiency.",
     "Бұл нұсқа жазбадан шықпайды. Операция сіңуге әсерлі, бірақ бір тапшылықты автоматты анықтамайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Неврологический осмотр",
   "Neurological examination",
   "Неврологиялық тексеру"
  ],
  "newData": [
   "Отмечена атактическая походка с потерей чувствительности по заднестолбовому типу.",
   "Ataxic gait accompanied dorsal column sensory loss.",
   "Атаксиялық жүріс артқы бағана сезімінің жоғалуымен қатар."
  ],
  "mechanism": [
   "Задние столбы передают информацию о положении и вибрации для сенсорного контроля движения.",
   "Dorsal columns carry position and vibration information for sensory motor control.",
   "Артқы бағандар қозғалыстың сезімдік бақылауына орналасу мен діріл ақпаратын береді."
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
     "Осмотр подтвердил нарушение слуха",
     "Examination confirmed hearing loss",
     "Тексеру естудің бұзылуын растады"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Задние столбы передают информацию о положении и вибрации для сенсорного контроля движения.",
     "Compare with the key observation: Dorsal columns carry position and vibration information for sensory motor control.",
     "Негізгі бақылаумен салыстырыңыз: Артқы бағандар қозғалыстың сезімдік бақылауына орналасу мен діріл ақпаратын береді."
    ]
   ],
   [
    "evidence",
    [
     "Сенсорная атаксия согласуется с осмотром",
     "Sensory ataxia fits the examination",
     "Сезімдік атаксия тексеруге сай"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Задние столбы передают информацию о положении и вибрации для сенсорного контроля движения.",
     "Dorsal columns carry position and vibration information for sensory motor control.",
     "Артқы бағандар қозғалыстың сезімдік бақылауына орналасу мен діріл ақпаратын береді."
    ]
   ],
   [
    "overreach",
    [
     "Шаткость доказывает изолированную потерю силы",
     "Unsteadiness proves isolated weakness",
     "Теңселу оқшау әлсіздікті дәлелдейді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Задние столбы передают информацию о положении и вибрации для сенсорного контроля движения.",
     "That option does not follow from the record. Dorsal columns carry position and vibration information for sensory motor control.",
     "Бұл нұсқа жазбадан шықпайды. Артқы бағандар қозғалыстың сезімдік бақылауына орналасу мен діріл ақпаратын береді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "comparison",
  "title": [
   "Разные маркеры",
   "Different markers",
   "Бөлек маркерлер"
  ],
  "newData": [
   "B12 и холотранскобаламин нормальны; церулоплазмин и экскреция меди снижены.",
   "B12 and holotranscobalamin were normal; ceruloplasmin and copper excretion were low.",
   "B12 мен холотранскобаламин қалыпты; церулоплазмин мен мыс бөлінуі төмен."
  ],
  "mechanism": [
   "Совокупность анализов поддерживает нарушение обмена меди при сходном неврологическом рисунке.",
   "The combined labs support disordered copper status despite a familiar neurological pattern.",
   "Талдаулар жиынтығы ұқсас неврологиялық көріністе мыс алмасуының бұзылуын қолдайды."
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
     "Рассмотреть медь как объяснение",
     "Consider copper deficiency",
     "Мыс тапшылығын қарау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Совокупность анализов поддерживает нарушение обмена меди при сходном неврологическом рисунке.",
     "The combined labs support disordered copper status despite a familiar neurological pattern.",
     "Талдаулар жиынтығы ұқсас неврологиялық көріністе мыс алмасуының бұзылуын қолдайды."
    ]
   ],
   [
    "alternative",
    [
     "Считать B12 ниже нормы по записи",
     "Read B12 as below range",
     "Жазбада B12 төмен деп оқу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Совокупность анализов поддерживает нарушение обмена меди при сходном неврологическом рисунке.",
     "Compare with the key observation: The combined labs support disordered copper status despite a familiar neurological pattern.",
     "Негізгі бақылаумен салыстырыңыз: Талдаулар жиынтығы ұқсас неврологиялық көріністе мыс алмасуының бұзылуын қолдайды."
    ]
   ],
   [
    "overreach",
    [
     "Назвать медь повышенной",
     "Call copper indices elevated",
     "Мыс көрсеткіші жоғары деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Совокупность анализов поддерживает нарушение обмена меди при сходном неврологическом рисунке.",
     "That option does not follow from the record. The combined labs support disordered copper status despite a familiar neurological pattern.",
     "Бұл нұсқа жазбадан шықпайды. Талдаулар жиынтығы ұқсас неврологиялық көріністе мыс алмасуының бұзылуын қолдайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Уровень проводника",
   "Pathway level",
   "Жол деңгейі"
  ],
  "newData": [
   "МРТ выявила сигнал в шейных задних столбах; исследования периферического проведения без отклонений.",
   "MRI showed cervical dorsal column signal; peripheral conduction studies were unremarkable.",
   "МРТ мойын артқы бағандарында сигнал көрсетті; шеткі өткізгіштік қалыпты."
  ],
  "mechanism": [
   "Центральный восходящий путь может быть нарушен при нормальной периферической пробе.",
   "A central ascending pathway can be impaired despite normal peripheral testing.",
   "Шеткі сынама қалыпты болса да орталық өрлеме жол бұзылуы мүмкін."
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
     "Вероятен центральный сенсорный проводник",
     "A central sensory pathway fits",
     "Орталық сезім жолы сәйкес"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Центральный восходящий путь может быть нарушен при нормальной периферической пробе.",
     "A central ascending pathway can be impaired despite normal peripheral testing.",
     "Шеткі сынама қалыпты болса да орталық өрлеме жол бұзылуы мүмкін."
    ]
   ],
   [
    "alternative",
    [
     "Исследование нервов доказало дистальную невропатию",
     "Nerve conduction proved distal neuropathy",
     "Жүйке сынамасы дисталдық невропатияны дәлелдеді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Центральный восходящий путь может быть нарушен при нормальной периферической пробе.",
     "Compare with the key observation: A central ascending pathway can be impaired despite normal peripheral testing.",
     "Негізгі бақылаумен салыстырыңыз: Шеткі сынама қалыпты болса да орталық өрлеме жол бұзылуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Нормальное проведение исключает любой дефект",
     "Normal conduction excludes every deficit",
     "Қалыпты өткізу кез келген зақымды жоққа шығарады"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Центральный восходящий путь может быть нарушен при нормальной периферической пробе.",
     "That option does not follow from the record. A central ascending pathway can be impaired despite normal peripheral testing.",
     "Бұл нұсқа жазбадан шықпайды. Шеткі сынама қалыпты болса да орталық өрлеме жол бұзылуы мүмкін."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "limits",
  "title": [
   "Предел",
   "Limit",
   "Шек"
  ],
  "newData": [
   "Описан отдельный пациент после операции.",
   "The article reports one postoperative patient.",
   "Мақала операциядан кейінгі бір пациентті сипаттайды."
  ],
  "mechanism": [
   "Один пример показывает альтернативный механизм, но не определяет его частоту среди всех послеоперационных пациентов.",
   "One example shows an alternative mechanism, not its frequency in all postoperative patients.",
   "Бір мысал балама механизмді көрсетіп, барлық операциядан кейінгі жиілікті анықтамайды."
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
     "Предсказать вид дефицита всем пациентам",
     "Predict the same deficiency for all patients",
     "Барлық пациентке сол тапшылықты болжау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Один пример показывает альтернативный механизм, но не определяет его частоту среди всех послеоперационных пациентов.",
     "Compare with the key observation: One example shows an alternative mechanism, not its frequency in all postoperative patients.",
     "Негізгі бақылаумен салыстырыңыз: Бір мысал балама механизмді көрсетіп, барлық операциядан кейінгі жиілікті анықтамайды."
    ]
   ],
   [
    "overreach",
    [
     "Вывести чувствительность МРТ из одного наблюдения",
     "Infer MRI sensitivity from one case",
     "МРТ сезімталдығын бір бақылаудан шығару"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Один пример показывает альтернативный механизм, но не определяет его частоту среди всех послеоперационных пациентов.",
     "That option does not follow from the record. One example shows an alternative mechanism, not its frequency in all postoperative patients.",
     "Бұл нұсқа жазбадан шықпайды. Бір мысал балама механизмді көрсетіп, барлық операциядан кейінгі жиілікті анықтамайды."
    ]
   ],
   [
    "evidence",
    [
     "Оставить вывод на уровне данного случая",
     "Limit the conclusion to this case",
     "Қорытындыны осы жағдаймен шектеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Один пример показывает альтернативный механизм, но не определяет его частоту среди всех послеоперационных пациентов.",
     "One example shows an alternative mechanism, not its frequency in all postoperative patients.",
     "Бір мысал балама механизмді көрсетіп, барлық операциядан кейінгі жиілікті анықтамайды."
    ]
   ]
  ],
  "correct": 2
 }
] as const;

export function m1R52(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m1R52Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-1-"+m1R52Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
