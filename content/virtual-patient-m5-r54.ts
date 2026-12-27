import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m5R54Id = "new-unplanned-purchases";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Незапланированные покупки","Unplanned purchases","Жоспарсыз сатып алу"],"opening":["На контрольном визите вымышленный пациент отмечает, что движения стали легче. Семья рассказывает о новом поведении.","At follow-up, a fictional patient reports easier movement. Family members describe a new behavior.","Бақылау қабылдауында ойдан шығарылған пациент қимылы жеңілдегенін айтады. Отбасы жаңа мінезді сипаттайды."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Дофамин модулирует и двигательные, и поведенческие контуры; одинакового эффекта во всех контурах не ожидают.","Dopamine modulates both motor and behavioral circuits; its effects need not be identical across them.","Дофамин қимыл мен мінез контурын реттейді; әсері барлық контурда бірдей болуы міндетті емес."],"doc":[],"citation":"Weintraub et al. Impulse control disorders in Parkinson disease: a cross-sectional study of 3090 patients.","href":"https://pubmed.ncbi.nlm.nih.gov/20457959/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Поведение и движение",
   "Behavior and movement",
   "Мінез және қозғалыс"
  ],
  "newData": [
   "Ходить стало легче, но появилась серия непланированных покупок с сожалением позднее.",
   "Walking is easier, but repeated unplanned purchases are followed by regret.",
   "Жүру жеңілдеген, бірақ кейін өкінетін жоспарсыз сатып алу қимылы қайталайды."
  ],
  "mechanism": [
   "Двигательное улучшение и поведенческие последствия надо оценивать раздельно.",
   "Motor improvement and behavioral consequences should be assessed separately.",
   "Қимыл жақсаруы мен мінез салдарын бөлек бағалау керек."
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
     "Считать моторное улучшение отсутствующим",
     "Assume there is no motor improvement",
     "Қимыл жақсаруы жоқ деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Двигательное улучшение и поведенческие последствия надо оценивать раздельно.",
     "Compare with the key observation: Motor improvement and behavioral consequences should be assessed separately.",
     "Негізгі бақылаумен салыстырыңыз: Қимыл жақсаруы мен мінез салдарын бөлек бағалау керек."
    ]
   ],
   [
    "overreach",
    [
     "Описать покупки как нарушение походки",
     "Describe buying as a gait disorder",
     "Сатып алуды жүріс бұзылысы санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Двигательное улучшение и поведенческие последствия надо оценивать раздельно.",
     "That option does not follow from the record. Motor improvement and behavioral consequences should be assessed separately.",
     "Бұл нұсқа жазбадан шықпайды. Қимыл жақсаруы мен мінез салдарын бөлек бағалау керек."
    ]
   ],
   [
    "evidence",
    [
     "Не сводить результат к одной шкале движения",
     "Do not reduce the outcomes to a motor score",
     "Нәтижені тек қимыл шкаласына түсірмеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Двигательное улучшение и поведенческие последствия надо оценивать раздельно.",
     "Motor improvement and behavioral consequences should be assessed separately.",
     "Қимыл жақсаруы мен мінез салдарын бөлек бағалау керек."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "context",
  "title": [
   "Временной контекст",
   "Timing",
   "Уақыттық мәнмәтін"
  ],
  "newData": [
   "В учебной карте поведение началось вслед за изменением дофаминергической терапии.",
   "In the teaching chart the behavior followed a change in dopaminergic therapy.",
   "Оқу картасында мінез дофаминдік ем өзгергеннен кейін басталған."
  ],
  "mechanism": [
   "Временная последовательность даёт гипотезу, но не устраняет прочие факторы.",
   "Temporal order suggests a hypothesis but does not remove other factors.",
   "Уақыттық рет болжам береді, басқа факторларды жоққа шығармайды."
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
     "Игнорировать лекарственную историю",
     "Ignore medication history",
     "Дәрі тарихын елемеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Временная последовательность даёт гипотезу, но не устраняет прочие факторы.",
     "Compare with the key observation: Temporal order suggests a hypothesis but does not remove other factors.",
     "Негізгі бақылаумен салыстырыңыз: Уақыттық рет болжам береді, басқа факторларды жоққа шығармайды."
    ]
   ],
   [
    "evidence",
    [
     "Учесть новую терапию и исходное поведение",
     "Consider treatment change and baseline behavior",
     "Ем өзгерісін және бастапқы мінезді ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Временная последовательность даёт гипотезу, но не устраняет прочие факторы.",
     "Temporal order suggests a hypothesis but does not remove other factors.",
     "Уақыттық рет болжам береді, басқа факторларды жоққа шығармайды."
    ]
   ],
   [
    "overreach",
    [
     "Установить неизменность с детства",
     "Declare it unchanged since childhood",
     "Бала кезден өзгермеді деп бекіту"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Временная последовательность даёт гипотезу, но не устраняет прочие факторы.",
     "That option does not follow from the record. Temporal order suggests a hypothesis but does not remove other factors.",
     "Бұл нұсқа жазбадан шықпайды. Уақыттық рет болжам береді, басқа факторларды жоққа шығармайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Отдельные цепи",
   "Distinct circuits",
   "Бөлек контурлар"
  ],
  "newData": [
   "Родные отмечают: речь и ориентировка сохранены, трудно остановить именно покупки.",
   "Relatives report intact speech and orientation but difficulty stopping purchases.",
   "Отбасы сөйлеу мен бағдар сақталғанын, нақты сатып алуды тоқтату қиын екенін айтады."
  ],
  "mechanism": [
   "Нарушение контроля импульса может сосуществовать с сохранной ориентировкой.",
   "Impaired impulse control can coexist with intact orientation.",
   "Импульс бақылауы бұзылса да бағдар сақталуы мүмкін."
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
     "Назвать состояние полной дезориентацией",
     "Call the patient entirely disoriented",
     "Пациент толық бағдарсыз деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Нарушение контроля импульса может сосуществовать с сохранной ориентировкой.",
     "Compare with the key observation: Impaired impulse control can coexist with intact orientation.",
     "Негізгі бақылаумен салыстырыңыз: Импульс бақылауы бұзылса да бағдар сақталуы мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Зафиксировать специфическую трудность самоконтроля",
     "Identify the specific self-control problem",
     "Өзіндік бақылаудың нақты қиындығын белгілеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Нарушение контроля импульса может сосуществовать с сохранной ориентировкой.",
     "Impaired impulse control can coexist with intact orientation.",
     "Импульс бақылауы бұзылса да бағдар сақталуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Приписать поведение слабости ног",
     "Attribute behavior to leg weakness",
     "Мінезді аяқ әлсіздігіне жатқызу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Нарушение контроля импульса может сосуществовать с сохранной ориентировкой.",
     "That option does not follow from the record. Impaired impulse control can coexist with intact orientation.",
     "Бұл нұсқа жазбадан шықпайды. Импульс бақылауы бұзылса да бағдар сақталуы мүмкін."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "comparison",
  "title": [
   "Сравнительные данные",
   "Comparative evidence",
   "Салыстырмалы дерек"
  ],
  "newData": [
   "В исследованной выборке проблемы контроля импульсов чаще выявлялись у принимавших агонисты дофамина.",
   "The study found impulse-control problems more often in participants taking dopamine agonists.",
   "Зерттеуде дофамин агонисін алғандарда импульс бақылауы мәселесі жиі кездескен."
  ],
  "mechanism": [
   "Поперечная ассоциация усиливает правдоподобие гипотезы, но не измеряет риск в конкретном случае.",
   "A cross-sectional association strengthens plausibility without estimating this individual’s risk.",
   "Көлденең байланыс болжамды күшейтеді, бірақ осы адамның тәуекелін өлшемейді."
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
     "Различить ассоциацию группы и причину у лица",
     "Distinguish a group association from individual causation",
     "Топтық байланыс пен жеке себепті ажырату"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Поперечная ассоциация усиливает правдоподобие гипотезы, но не измеряет риск в конкретном случае.",
     "A cross-sectional association strengthens plausibility without estimating this individual’s risk.",
     "Көлденең байланыс болжамды күшейтеді, бірақ осы адамның тәуекелін өлшемейді."
    ]
   ],
   [
    "alternative",
    [
     "Считать, что выборка доказывает эффект у каждого",
     "Assume the cohort proves an effect in everyone",
     "Іріктеме әр адамдағы әсерді дәлелдейді деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Поперечная ассоциация усиливает правдоподобие гипотезы, но не измеряет риск в конкретном случае.",
     "Compare with the key observation: A cross-sectional association strengthens plausibility without estimating this individual’s risk.",
     "Негізгі бақылаумен салыстырыңыз: Көлденең байланыс болжамды күшейтеді, бірақ осы адамның тәуекелін өлшемейді."
    ]
   ],
   [
    "overreach",
    [
     "Назвать исследование опытом над этим человеком",
     "Call the study an experiment on this person",
     "Зерттеуді осы адамға жасалған сынама санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Поперечная ассоциация усиливает правдоподобие гипотезы, но не измеряет риск в конкретном случае.",
     "That option does not follow from the record. A cross-sectional association strengthens plausibility without estimating this individual’s risk.",
     "Бұл нұсқа жазбадан шықпайды. Көлденең байланыс болжамды күшейтеді, бірақ осы адамның тәуекелін өлшемейді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Дофамин и подкрепление",
   "Dopamine and reinforcement",
   "Дофамин және нығайту"
  ],
  "newData": [
   "Двигательные выгоды и повторное импульсивное поведение появились в одном временном окне.",
   "Motor benefits and recurrent impulsive behavior appeared in the same period.",
   "Қимыл пайдасы мен қайталама импульсивті мінез бір мезгілде пайда болды."
  ],
  "mechanism": [
   "Дофамин модулирует и двигательные, и поведенческие контуры; одинакового эффекта во всех контурах не ожидают.",
   "Dopamine modulates both motor and behavioral circuits; its effects need not be identical across them.",
   "Дофамин қимыл мен мінез контурын реттейді; әсері барлық контурда бірдей болуы міндетті емес."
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
     "Одна модуляция влияет на разные контуры",
     "One modulation can affect distinct circuits",
     "Бір модуляция бөлек контурларға әсер етеді"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Дофамин модулирует и двигательные, и поведенческие контуры; одинакового эффекта во всех контурах не ожидают.",
     "Dopamine modulates both motor and behavioral circuits; its effects need not be identical across them.",
     "Дофамин қимыл мен мінез контурын реттейді; әсері барлық контурда бірдей болуы міндетті емес."
    ]
   ],
   [
    "alternative",
    [
     "Все контуры дают один функциональный ответ",
     "All circuits yield one functional response",
     "Барлық контур бір жауап береді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Дофамин модулирует и двигательные, и поведенческие контуры; одинакового эффекта во всех контурах не ожидают.",
     "Compare with the key observation: Dopamine modulates both motor and behavioral circuits; its effects need not be identical across them.",
     "Негізгі бақылаумен салыстырыңыз: Дофамин қимыл мен мінез контурын реттейді; әсері барлық контурда бірдей болуы міндетті емес."
    ]
   ],
   [
    "overreach",
    [
     "Новый импульс объясняется проводимостью нерва стопы",
     "A foot nerve explains the impulse change",
     "Импульс өзгерісін табан жүйкесі түсіндіреді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Дофамин модулирует и двигательные, и поведенческие контуры; одинакового эффекта во всех контурах не ожидают.",
     "That option does not follow from the record. Dopamine modulates both motor and behavioral circuits; its effects need not be identical across them.",
     "Бұл нұсқа жазбадан шықпайды. Дофамин қимыл мен мінез контурын реттейді; әсері барлық контурда бірдей болуы міндетті емес."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "limits",
  "title": [
   "Неизмеренные причины",
   "Unmeasured causes",
   "Өлшенбеген себептер"
  ],
  "newData": [
   "Дофамин в отдельных структурах не измерялся; это вымышленная история.",
   "Dopamine in individual structures was not measured; this is a fictional history.",
   "Жеке аймақтарда дофамин өлшенген жоқ; тарих ойдан шығарылған."
  ],
  "mechanism": [
   "Гипотеза не устанавливает точный нейронный механизм у одного человека и не предписывает смену лечения.",
   "The hypothesis neither establishes this person’s exact circuit mechanism nor prescribes treatment changes.",
   "Болжам бір адамның нақты контур механизмін бекітпейді және ем өзгертуді тағайындамайды."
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
     "Назвать точный уровень дофамина",
     "Name the exact dopamine level",
     "Дофамин деңгейін дәл атау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Гипотеза не устанавливает точный нейронный механизм у одного человека и не предписывает смену лечения.",
     "Compare with the key observation: The hypothesis neither establishes this person’s exact circuit mechanism nor prescribes treatment changes.",
     "Негізгі бақылаумен салыстырыңыз: Болжам бір адамның нақты контур механизмін бекітпейді және ем өзгертуді тағайындамайды."
    ]
   ],
   [
    "overreach",
    [
     "Автоматически установить одну причину",
     "Automatically establish a single cause",
     "Бір себепті автоматты түрде бекіту"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Гипотеза не устанавливает точный нейронный механизм у одного человека и не предписывает смену лечения.",
     "That option does not follow from the record. The hypothesis neither establishes this person’s exact circuit mechanism nor prescribes treatment changes.",
     "Бұл нұсқа жазбадан шықпайды. Болжам бір адамның нақты контур механизмін бекітпейді және ем өзгертуді тағайындамайды."
    ]
   ],
   [
    "evidence",
    [
     "Указать вероятный вклад без категоричности",
     "State a plausible contribution without certainty",
     "Ықтимал үлесті үзілді-кесілді емес айту"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Гипотеза не устанавливает точный нейронный механизм у одного человека и не предписывает смену лечения.",
     "The hypothesis neither establishes this person’s exact circuit mechanism nor prescribes treatment changes.",
     "Болжам бір адамның нақты контур механизмін бекітпейді және ем өзгертуді тағайындамайды."
    ]
   ]
  ],
  "correct": 2
 }
] as const;

export function m5R54(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m5R54Id,moduleId:5,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-5-"+m5R54Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
