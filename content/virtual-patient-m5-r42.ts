import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m5R42Id = "dry-skin-normal-sample";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Кожа не потеет","Skin that does not sweat","Тер шықпайтын тері"],"opening":["Мужчина сообщает, что почти перестал потеть и плохо переносит жару; также меняется самочувствие при вставании.","A man reports almost no sweating, poor heat tolerance and symptoms on standing.","Ер адам тердің жоғалуын, ыстыққа шыдамауды және орнынан тұрғанда жайсыздықты айтады."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Никотиновый рецептор передаёт сигнал от преганглионарного нейрона постганглионарному; нарушение этого звена влияет на разные эффекторные системы.","A nicotinic receptor relays input from preganglionic to postganglionic neurons; impairment there can affect several effector systems.","Никотиндік рецептор сигналды ганглияға дейінгі нейроннан кейінгі нейронға береді; осы буын бұзылса, бірнеше эффекторлық жүйе зардап шегеді."],"doc":[["Выраженный ангидроз, нарушения терморегуляции и ортостатическая гипотензия.","Severe anhidrosis, impaired thermoregulation, and orthostatic hypotension.","Айқын ангидроз, термореттелу бұзылысы және ортостаздық гипотензия."],["Нормальная гистология ангидротического участка.","Normal histology in an anhidrotic skin sample.","Тер шықпаған аймақтың гистологиясы қалыпты."],["Антитела к α3/β4 ганглионарного рецептора.","Antibodies to ganglionic receptor α3/β4 subunits.","Ганглиялық рецептордың α3/β4 субъбірліктеріне антиденелер."]],"citation":"Yoshifuku et al. Case of autoimmune autonomic ganglionopathy manifesting anhidrosis.","href":"https://pubmed.ncbi.nlm.nih.gov/28620980/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Связанные жалобы",
   "Linked complaints",
   "Байланысты шағымдар"
  ],
  "newData": [
   "У пациента выраженный ангидроз, затруднение терморегуляции и ортостатическая гипотензия.",
   "The patient has severe anhidrosis, trouble regulating temperature and orthostatic hypotension.",
   "Пациентте айқын ангидроз, температура реттелуінің қиындауы және ортостаздық гипотензия бар."
  ],
  "mechanism": [
   "Одновременное нарушение потоотделения и реакции на вставание предполагает более широкий вегетативный сбой.",
   "Concurrent sweat and standing responses suggest a broader autonomic process.",
   "Терлеу мен тұруға жауаптың қатар бұзылуы кең вегетативтік үдерісті көрсетеді."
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
     "Рассматривать только косметическую сухость",
     "Consider skin dryness alone",
     "Тек терінің құрғақтығын қарау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сухость кожи не объясняет падение давления при вставании.",
     "Skin dryness does not explain the orthostatic fall in pressure.",
     "Тері құрғақтығы тұрғандағы қысым төмендеуін түсіндірмейді."
    ]
   ],
   [
    "overreach",
    [
     "Считать проявления нарушением силы",
     "Classify these as loss of muscle strength",
     "Мұны бұлшық ет күшінің төмендеуі санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Основные описанные жалобы не сводятся к мышечной слабости.",
     "The presenting combination is not simply weakness.",
     "Бастапқы шағымдар жай бұлшық ет әлсіздігі емес."
    ]
   ],
   [
    "evidence",
    [
     "Искать единый вегетативный контекст",
     "Look for a common autonomic context",
     "Ортақ вегетативтік мәнін іздеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Одновременное нарушение потоотделения и реакции на вставание предполагает более широкий вегетативный сбой.",
     "Concurrent sweat and standing responses suggest a broader autonomic process.",
     "Терлеу мен тұруға жауаптың қатар бұзылуы кең вегетативтік үдерісті көрсетеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "context",
  "title": [
   "Другие системы",
   "Other systems",
   "Басқа жүйелер"
  ],
  "newData": [
   "В статье также описаны нарушения моторики ЖКТ, тонические зрачки и птоз.",
   "The paper also describes gastrointestinal dysmotility, tonic pupils and ptosis.",
   "Мақалада асқорыту жолы моторикасының бұзылысы, тоникалық қарашықтар және птоз да бар."
  ],
  "mechanism": [
   "Желудочно-кишечные и зрачковые признаки расширяют фенотип за пределы потовой железы.",
   "Gut and pupil signs extend the phenotype beyond the sweat gland.",
   "Асқорыту және қарашық белгілері құбылыстың тер безінен кең екенін көрсетеді."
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
     "Считать все жалобы следствием локальной кожной травмы",
     "Attribute all complaints to a local skin injury",
     "Барлық шағымды жергілікті тері жарақатына жатқызу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Зрачковые и кишечные данные остаются необъяснёнными.",
     "Pupillary and intestinal findings remain unexplained.",
     "Қарашық пен ішек деректері түсіндірілмейді."
    ]
   ],
   [
    "evidence",
    [
     "Учитывать многосистемность",
     "Account for multisystem signs",
     "Көпжүйелі белгілерді ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Желудочно-кишечные и зрачковые признаки расширяют фенотип за пределы потовой железы.",
     "Gut and pupil signs extend the phenotype beyond the sweat gland.",
     "Асқорыту және қарашық белгілері құбылыстың тер безінен кең екенін көрсетеді."
    ]
   ],
   [
    "overreach",
    [
     "Исключить вегетативное участие из-за птоза",
     "Exclude autonomic involvement because of ptosis",
     "Птозға байланысты вегетативтік қатысуды жоққа шығару"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Птоз не отменяет других системных проявлений.",
     "Ptosis does not negate the other systemic signs.",
     "Птоз басқа жүйелік белгілерді жоққа шығармайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Кожный образец",
   "Skin sample",
   "Тері сынамасы"
  ],
  "newData": [
   "Образец из участка без потоотделения выглядел нормально при гистологическом исследовании.",
   "Histology from nonsweating skin was normal.",
   "Терлемейтін аймақтан алынған тері гистологиясы қалыпты болды."
  ],
  "mechanism": [
   "Нормальное строение образца не доказывает сохранность нервного сигнала к железе.",
   "Normal tissue structure does not prove that neural drive reaches the gland.",
   "Тін құрылымы қалыпты болуы безге жүйке сигналы жететінін дәлелдемейді."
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
     "Потоотделение было нормальным",
     "Sweating was normal",
     "Терлеу қалыпты болды"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Функциональная жалоба и нормальная структура совместимы.",
     "Functional impairment and normal structure can coexist.",
     "Қызмет бұзылысы мен қалыпты құрылым қатар болуы мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Строение сохранено; функция может быть нарушена",
     "Structure is preserved; function may be impaired",
     "Құрылым сақталған; қызмет бұзылуы мүмкін"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Нормальное строение образца не доказывает сохранность нервного сигнала к железе.",
     "Normal tissue structure does not prove that neural drive reaches the gland.",
     "Тін құрылымы қалыпты болуы безге жүйке сигналы жететінін дәлелдемейді."
    ]
   ],
   [
    "overreach",
    [
     "Кожный анализ установил вид антител",
     "The skin assay identified the antibody",
     "Тері талдауы антидене түрін анықтады"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Антитела оценивались в крови, а не по форме ткани.",
     "Antibodies were assessed in blood, not from tissue structure.",
     "Антиденелер тін пішінінен емес, қаннан анықталды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "comparison",
  "title": [
   "Мишень антител",
   "Antibody target",
   "Антидене нысанасы"
  ],
  "newData": [
   "Выявлены антитела к субъединицам α3 и β4 ганглионарного ацетилхолинового рецептора.",
   "Antibodies to the α3 and β4 subunits of the ganglionic acetylcholine receptor were detected.",
   "Ганглиялық ацетилхолин рецепторының α3 және β4 субъбірліктеріне антиденелер табылды."
  ],
  "mechanism": [
   "Мишень поддерживает локализацию на уровне вегетативного ганглия и интерпретируется совместно с проявлениями.",
   "The target supports ganglionic localization when interpreted with the phenotype.",
   "Нысана белгілермен бірге қаралғанда вегетативтік ганглия деңгейін қолдайды."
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
     "Сопоставить ганглионарную мишень и симптомы",
     "Match the ganglionic target with symptoms",
     "Ганглиялық нысананы белгілермен салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Мишень поддерживает локализацию на уровне вегетативного ганглия и интерпретируется совместно с проявлениями.",
     "The target supports ganglionic localization when interpreted with the phenotype.",
     "Нысана белгілермен бірге қаралғанда вегетативтік ганглия деңгейін қолдайды."
    ]
   ],
   [
    "alternative",
    [
     "Подменить рецептор мышечным типом",
     "Substitute the muscle receptor subtype",
     "Рецепторды бұлшық ет түрімен алмастыру"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Рецепторы нервно-мышечного соединения не равны указанным ганглионарным мишеням.",
     "Neuromuscular junction receptors are not the ganglionic targets in this report.",
     "Жүйке-бұлшық ет рецепторлары бұл есептегі ганглиялық нысаналар емес."
    ]
   ],
   [
    "overreach",
    [
     "Считать антитела показателем микроструктуры кожи",
     "Treat antibodies as an index of skin microstructure",
     "Антиденені тері микроқұрылымының көрсеткіші санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Серологическое и тканевое исследования описывают разное.",
     "Serology and histology describe different things.",
     "Серология мен гистология бөлек дерек береді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Уровень передачи",
   "Transmission level",
   "Берілу деңгейі"
  ],
  "newData": [
   "Авторы связали потерю потоотделения с ганглионарной нейропатией.",
   "The authors attributed loss of sweating to ganglionic neuropathy.",
   "Авторлар терлеу жоғалуын ганглиялық нейропатиямен байланыстырды."
  ],
  "mechanism": [
   "Никотиновый рецептор передаёт сигнал от преганглионарного нейрона постганглионарному; нарушение этого звена влияет на разные эффекторные системы.",
   "A nicotinic receptor relays input from preganglionic to postganglionic neurons; impairment there can affect several effector systems.",
   "Никотиндік рецептор сигналды ганглияға дейінгі нейроннан кейінгі нейронға береді; осы буын бұзылса, бірнеше эффекторлық жүйе зардап шегеді."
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
     "Нарушение связи нейронов в ганглии",
     "Impaired neuronal relay in autonomic ganglia",
     "Ганглиядағы нейрон байланысының бұзылысы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Никотиновый рецептор передаёт сигнал от преганглионарного нейрона постганглионарному; нарушение этого звена влияет на разные эффекторные системы.",
     "A nicotinic receptor relays input from preganglionic to postganglionic neurons; impairment there can affect several effector systems.",
     "Никотиндік рецептор сигналды ганглияға дейінгі нейроннан кейінгі нейронға береді; осы буын бұзылса, бірнеше эффекторлық жүйе зардап шегеді."
    ]
   ],
   [
    "alternative",
    [
     "Доказана гибель всех потовых желёз",
     "Destruction of every sweat gland is proven",
     "Барлық тер безінің жойылуы дәлелденді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Нормальная биопсия не поддерживает такое объяснение.",
     "Normal histology does not support that explanation.",
     "Қалыпты гистология мұны қолдамайды."
    ]
   ],
   [
    "overreach",
    [
     "Документировано повреждение двигательной коры",
     "A motor cortical lesion was documented",
     "Қозғалыс қыртысы зақымданғаны тіркелді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Мишень и клинический паттерн указывают на иной уровень.",
     "The receptor target and phenotype suggest a different level.",
     "Нысана мен белгілер басқа деңгейді көрсетеді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "limits",
  "title": [
   "Предел одного случая",
   "Scope of one case",
   "Бір жағдайдың шегі"
  ],
  "newData": [
   "Публикация приводит один случай ангидроза с соответствующим набором признаков.",
   "The publication documents one case of anhidrosis with a related constellation of signs.",
   "Жарияланым осы белгілермен қатар жүретін ангидроздың бір жағдайын келтіреді."
  ],
  "mechanism": [
   "Частые причины ангидроза и специфичность клинического признака нельзя вывести из этого наблюдения.",
   "Common causes and the specificity of anhidrosis cannot be inferred from this observation.",
   "Ангидроздың жиі себептері мен ерекшелігін осы бір бақылаудан анықтау мүмкін емес."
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
     "Назвать ангидроз всегда аутоиммунным",
     "Call all anhidrosis autoimmune",
     "Барлық ангидрозды аутоиммундық санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "У признака больше одного возможного механизма.",
     "The sign has more than one possible mechanism.",
     "Белгінің бірнеше ықтимал механизмі бар."
    ]
   ],
   [
    "overreach",
    [
     "Вывести частоту болезни из наблюдения",
     "Estimate disease frequency from one observation",
     "Таралуды бір бақылаудан есептеу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Для этого требуется знаменатель подходящей выборки.",
     "This requires a denominator in an appropriate population.",
     "Оған лайықты популяцияның жалпы саны керек."
    ]
   ],
   [
    "evidence",
    [
     "Интерпретировать сочетание данных у этого пациента",
     "Interpret the findings together in this individual",
     "Осы пациенттің деректерін бірге түсіндіру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Частые причины ангидроза и специфичность клинического признака нельзя вывести из этого наблюдения.",
     "Common causes and the specificity of anhidrosis cannot be inferred from this observation.",
     "Ангидроздың жиі себептері мен ерекшелігін осы бір бақылаудан анықтау мүмкін емес."
    ]
   ]
  ],
  "correct": 2
 }
] as const;

export function m5R42(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m5R42Id,moduleId:5,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-5-"+m5R42Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
