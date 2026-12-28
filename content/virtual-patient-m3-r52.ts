import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m3R52Id = "falls-and-swallowing-in-one-family";
const metadata = {
 "patient": [
  "Пациент, 38 лет",
  "Patient, age 38",
  "Пациент, 38 жаста"
 ],
 "title": [
  "Падения и трудность глотания в семье",
  "Falls and swallowing difficulty in a family",
  "Отбасындағы құлау және жұтыну қиындығы"
 ],
 "opening": [
  "38-летний мужчина стал чаще падать и испытывать трудности при глотании. У его матери также выявили прогрессирующее нарушение походки.",
  "A 38-year-old man was evaluated for increasing falls and swallowing difficulty. His mother had also developed progressive walking problems.",
  "38 жастағы ер адам жиі құлап, жұтынуы қиындай бастады. Анасында да жүрістің үдемелі бұзылысы анықталған."
 ],
 "summary": [
  "Сходные бульбарные и координационные проявления, поражение перехода ствола в спинной мозг и общий вариант GFAP поддерживают семейную астроцитопатию.",
  "Similar bulbar and coordination findings, junctional atrophy and a shared GFAP variant support a familial astrocytic disorder.",
  "Ұқсас бульбарлық және үйлесім белгілері, өтпе аймақ атрофиясы және ортақ GFAP нұсқасы отбасылық астроциттік бұзылысты қолдайды."
 ],
 "note": [
  "Учебная адаптация опубликованного случая. Клинические данные сведены; варианты ответа добавлены авторами.",
  "Teaching adaptation of a published case. Clinical findings are summarized; learner choices are editorial.",
  "Жарияланған жағдайдың оқу бейімдемесі. Клиникалық деректер ықшамдалған; жауап нұсқаларын авторлар қосқан."
 ],
 "adapt": [
  "Данные взяты из статьи; выборы, формулировки и последовательность этапов созданы для обучения.",
  "Findings come from the report; choices, wording and stage sequence are educational adaptations.",
  "Деректер мақаладан алынған; нұсқалар, тұжырымдар және кезеңдер реті оқу үшін бейімделген."
 ],
 "profile": [
  "История, обследование и клинический разбор",
  "History, examination and clinical reasoning",
  "Анамнез, тексеру және клиникалық талдау"
 ],
 "hint": [
  "Сопоставьте данные карты с объяснением.",
  "Tie your inference to the chart findings.",
  "Картадағы деректерді түсіндірмемен салыстырыңыз."
 ],
 "documented": [
  [
   "Сыну 38 лет; с 35 лет склонность к падениям.",
   "The son was 38 and had been prone to falls from age 35.",
   "Ұлы 38 жаста; 35 жастан құлауға бейім."
  ],
  [
   "Отмечены атаксия, дисфагия и дизартрия.",
   "Ataxia, dysphagia and dysarthria were reported.",
   "Атаксия, дисфагия мен дизартрия тіркелген."
  ],
  [
   "У матери и сына отмечена атрофия в области продолговатого мозга и верхнего шейного отдела.",
   "Both mother and son had medullary and upper cervical atrophy.",
   "Анасы мен ұлында сопақша ми мен жоғарғы мойын атрофиясы бар."
  ],
  [
   "У матери и сына общий вариант GFAP.",
   "Mother and son had the same GFAP variant.",
   "Анасы мен ұлында ортақ GFAP нұсқасы бар."
  ]
 ]
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 1,
  "title": [
   "Траектория",
   "Trajectory",
   "Ағым"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Мужчина с подросткового возраста хуже справлялся со спортом, с 35 лет учащались падения.",
   "He struggled with sports since adolescence and became prone to falls from age 35.",
   "Жасөспірім кезден спортта қиналып, 35 жастан жиі құлаған."
  ],
  "task": [
   "Как лучше характеризовать течение?",
   "How should the course be characterized?",
   "Ағымды қалай сипаттаған жөн?"
  ],
  "mechanism": [
   "Многолетнее нарастание отличается от внезапно возникшего единичного очага.",
   "Years of progression differ from a single abrupt lesion.",
   "Көпжылдық үдеу кенет жалғыз ошақтан бөлек."
  ],
  "options": [
   [
    "1",
    [
     "Единственный острый эпизод",
     "One acute episode",
     "Бір жедел эпизод"
    ],
    [
     "Проверьте вывод: Изменения были разнесены по времени.",
     "Check the inference: Changes occurred at different ages.",
     "Қорытындыны тексеріңіз: Өзгерістер әр жаста болған."
    ],
    [
     "Изменения были разнесены по времени.",
     "Changes occurred at different ages.",
     "Өзгерістер әр жаста болған."
    ]
   ],
   [
    "2",
    [
     "Постепенно выявившееся нарушение",
     "A progressively evident disorder",
     "Біртіндеп айқындалған бұзылыс"
    ],
    [
     "В карте отмечено: Предыстория продолжается годами.",
     "Chart observation: The history spans years.",
     "Картадағы бақылау: Анамнез бірнеше жылға созылған."
    ],
    [
     "Предыстория продолжается годами.",
     "The history spans years.",
     "Анамнез бірнеше жылға созылған."
    ]
   ],
   [
    "3",
    [
     "Только краткий эпизод головокружения",
     "One transient dizzy spell",
     "Бір қысқа бас айналу"
    ],
    [
     "Проверьте вывод: Падения повторялись.",
     "Check the inference: Falls recurred.",
     "Қорытындыны тексеріңіз: Құлау қайталанған."
    ],
    [
     "Падения повторялись.",
     "Falls recurred.",
     "Құлау қайталанған."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 0,
  "title": [
   "Атаксия и речь",
   "Ataxia and speech",
   "Атаксия және сөйлеу"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "На осмотре атаксия конечностей, дизартрия, дисфагия и саккадические движения глаз.",
   "The examination found limb ataxia, dysarthria, dysphagia and saccadic pursuit.",
   "Тексеруде аяқ-қол атаксиясы, дизартрия, дисфагия және көздің саккадалық қимылы байқалды."
  ],
  "task": [
   "Какой уровень совместит находки?",
   "What level fits the combined findings?",
   "Қай деңгей табылымдарды біріктіреді?"
  ],
  "mechanism": [
   "Координация, речь и глотание зависят от стволово-мозжечковых контуров.",
   "Coordination, speech and swallowing engage brainstem-cerebellar circuits.",
   "Үйлесім, сөйлеу және жұтыну ми бағаны-мишық желісіне тәуелді."
  ],
  "options": [
   [
    "1",
    [
     "Стволово-мозжечковая сеть",
     "A brainstem-cerebellar network",
     "Ми бағаны-мишық желісі"
    ],
    [
     "В карте отмечено: Поражены несколько согласованных функций.",
     "Chart observation: Several related functions are affected.",
     "Картадағы бақылау: Бірнеше байланысқан қызмет зақымданған."
    ],
    [
     "Поражены несколько согласованных функций.",
     "Several related functions are affected.",
     "Бірнеше байланысқан қызмет зақымданған."
    ]
   ],
   [
    "2",
    [
     "Только мелкие суставы кисти",
     "Only hand joints",
     "Тек қолдың ұсақ буындары"
    ],
    [
     "Проверьте вывод: Дисфагия не объясняется суставами кисти.",
     "Check the inference: Hand joints do not explain swallowing difficulty.",
     "Қорытындыны тексеріңіз: Қол буыны жұтынуды түсіндірмейді."
    ],
    [
     "Дисфагия не объясняется суставами кисти.",
     "Hand joints do not explain swallowing difficulty.",
     "Қол буыны жұтынуды түсіндірмейді."
    ]
   ],
   [
    "3",
    [
     "Изолированная кора зрения",
     "Visual cortex alone",
     "Тек көру қыртысы"
    ],
    [
     "Проверьте вывод: Профиль выходит за рамки зрения.",
     "Check the inference: The profile goes beyond vision.",
     "Қорытындыны тексеріңіз: Көрініс көруден кең."
    ],
    [
     "Профиль выходит за рамки зрения.",
     "The profile goes beyond vision.",
     "Көрініс көруден кең."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 2,
  "title": [
   "Семейный анамнез",
   "Family history",
   "Отбасы анамнезі"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "У матери отмечены падения, прогрессирующее нарушение ходьбы и дисфагия.",
   "His mother had falls, progressive gait impairment and dysphagia.",
   "Анасында құлау, жүрістің үдеу бұзылысы және дисфагия болған."
  ],
  "task": [
   "Что добавляет сходство?",
   "What does the similarity add?",
   "Ұқсастық не қосады?"
  ],
  "mechanism": [
   "Сходный фенотип у родственников повышает вероятность общей причины, не устанавливая её без проверки.",
   "A shared family phenotype raises the possibility of a shared cause but does not establish it alone.",
   "Туыстар фенотипінің ұқсастығы ортақ себеп ықтималдығын арттырады, тексерусіз оны дәлелдемейді."
  ],
  "options": [
   [
    "1",
    [
     "Доказательство, что причины всегда разные",
     "Proof that causes must differ",
     "Себептер міндетті түрде бөлек деген дәлел"
    ],
    [
     "Проверьте вывод: Сходный рисунок не поддерживает это.",
     "Check the inference: The concordant pattern does not support that.",
     "Қорытындыны тексеріңіз: Ұқсас көрініс оны қолдамайды."
    ],
    [
     "Сходный рисунок не поддерживает это.",
     "The concordant pattern does not support that.",
     "Ұқсас көрініс оны қолдамайды."
    ]
   ],
   [
    "2",
    [
     "Диагноз по одному признаку у матери",
     "Diagnosis from one maternal sign",
     "Анадағы бір белгімен диагноз"
    ],
    [
     "Проверьте вывод: Один признак недостаточно специфичен.",
     "Check the inference: One sign is insufficiently specific.",
     "Қорытындыны тексеріңіз: Бір белгі жеткілікті ерекше емес."
    ],
    [
     "Один признак недостаточно специфичен.",
     "One sign is insufficiently specific.",
     "Бір белгі жеткілікті ерекше емес."
    ]
   ],
   [
    "3",
    [
     "Основание проверить семейную гипотезу",
     "Reason to test a familial hypothesis",
     "Отбасылық болжамды тексеруге негіз"
    ],
    [
     "В карте отмечено: Сходство затрагивает несколько функций.",
     "Chart observation: Several domains are concordant.",
     "Картадағы бақылау: Бірнеше сала сәйкес."
    ],
    [
     "Сходство затрагивает несколько функций.",
     "Several domains are concordant.",
     "Бірнеше сала сәйкес."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 1,
  "title": [
   "Переход в шейный отдел",
   "Medullary-cervical junction",
   "Сопақша-мойын өтпесі"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "У обоих пациентов выражена атрофия от продолговатого мозга до верхнего шейного отдела.",
   "Both patients show pronounced atrophy from medulla to upper cervical cord.",
   "Екі пациентте де сопақша мидан жоғарғы мойын жұлынға дейін айқын атрофия бар."
  ],
  "task": [
   "Какой смысл имеет распределение?",
   "Why is the distribution informative?",
   "Таралу неге ақпаратты?"
  ],
  "mechanism": [
   "Атрофия в переходной зоне может связать дисфагию, пирамидные и координационные признаки.",
   "Junctional atrophy can link bulbar, pyramidal and coordination findings.",
   "Өтпе аймақ атрофиясы бульбарлық, пирамидалық және үйлесім белгілерін байланыстыра алады."
  ],
  "options": [
   [
    "1",
    [
     "МРТ доказывает проблему одного сустава",
     "MRI proves one joint disorder",
     "МРТ бір буын ауруын дәлелдейді"
    ],
    [
     "Проверьте вывод: Изображение относится к нервной системе.",
     "Check the inference: The imaging is of the nervous system.",
     "Қорытындыны тексеріңіз: Кескін жүйке жүйесіне қатысты."
    ],
    [
     "Изображение относится к нервной системе.",
     "The imaging is of the nervous system.",
     "Кескін жүйке жүйесіне қатысты."
    ]
   ],
   [
    "2",
    [
     "Сходный очаговый рисунок на двух МРТ",
     "Concordant regional MRI pattern in both reports",
     "Екі МРТ-дағы ұқсас аймақтық үлгі"
    ],
    [
     "В карте отмечено: Распределение соответствует нескольким симптомам.",
     "Chart observation: The distribution fits several symptoms.",
     "Картадағы бақылау: Таралу бірнеше белгіге сай."
    ],
    [
     "Распределение соответствует нескольким симптомам.",
     "The distribution fits several symptoms.",
     "Таралу бірнеше белгіге сай."
    ]
   ],
   [
    "3",
    [
     "Такая атрофия указывает на точный ген без теста",
     "Atrophy establishes an exact gene without testing",
     "Атрофия талдаусыз нақты генді көрсетеді"
    ],
    [
     "Проверьте вывод: Строение не заменяет молекулярный анализ.",
     "Check the inference: Structure does not replace molecular testing.",
     "Қорытындыны тексеріңіз: Құрылым молекулалық талдауды алмастырмайды."
    ],
    [
     "Строение не заменяет молекулярный анализ.",
     "Structure does not replace molecular testing.",
     "Құрылым молекулалық талдауды алмастырмайды."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 0,
  "title": [
   "Клеточный белок",
   "Cellular protein",
   "Жасушалық ақуыз"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "У сына и матери выявили одинаковое изменение GFAP.",
   "Mother and son carried the same GFAP variant reported by the authors.",
   "Авторлар ана мен ұлдан бірдей GFAP нұсқасын анықтаған."
  ],
  "task": [
   "Какой тип клеточной структуры здесь важен?",
   "Which cellular structure is relevant?",
   "Қай жасушалық құрылым маңызды?"
  ],
  "mechanism": [
   "GFAP — белок промежуточных филаментов астроцитов.",
   "GFAP is an intermediate filament protein of astrocytes.",
   "GFAP — астроциттің аралық филамент ақуызы."
  ],
  "options": [
   [
    "1",
    [
     "Астроцитарный цитоскелет",
     "Astrocytic cytoskeleton",
     "Астроцит цитоскелеті"
    ],
    [
     "В карте отмечено: Генетическая находка соответствует этому компоненту.",
     "Chart observation: The genetic finding maps to that component.",
     "Картадағы бақылау: Гендік табылым осы құрамға сәйкес."
    ],
    [
     "Генетическая находка соответствует этому компоненту.",
     "The genetic finding maps to that component.",
     "Гендік табылым осы құрамға сәйкес."
    ]
   ],
   [
    "2",
    [
     "Миофибрилла скелетной мышцы",
     "A skeletal myofibril",
     "Қаңқа бұлшықетінің миофибрилі"
    ],
    [
     "Проверьте вывод: Это другой класс белков.",
     "Check the inference: This is a different protein class.",
     "Қорытындыны тексеріңіз: Бұл ақуыздың басқа класы."
    ],
    [
     "Это другой класс белков.",
     "This is a different protein class.",
     "Бұл ақуыздың басқа класы."
    ]
   ],
   [
    "3",
    [
     "Постсинаптический рецептор ацетилхолина",
     "Postsynaptic acetylcholine receptor",
     "Постсинапстық ацетилхолин рецепторы"
    ],
    [
     "Проверьте вывод: GFAP не является мембранным рецептором.",
     "Check the inference: GFAP is not a membrane receptor.",
     "Қорытындыны тексеріңіз: GFAP мембрана рецепторы емес."
    ],
    [
     "GFAP не является мембранным рецептором.",
     "GFAP is not a membrane receptor.",
     "GFAP мембрана рецепторы емес."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 2,
  "title": [
   "Общее и разное",
   "Shared and different",
   "Ортақ пен айырма"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "В семье совпали ген и зона атрофии, но клиническая длительность отличалась.",
   "Gene and atrophy site matched within the family, but clinical duration differed.",
   "Отбасында ген мен атрофия орны ұқсас, клиникалық ұзақтық бөлек."
  ],
  "task": [
   "Какой вывод осторожен?",
   "Which conclusion is cautious?",
   "Қай қорытынды сақ?"
  ],
  "mechanism": [
   "Один генетический вариант может сопровождаться неодинаковыми траекториями.",
   "One genetic variant can accompany different trajectories.",
   "Бір гендік нұсқада ағым әртүрлі болуы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Родственники всегда заболевают в одном возрасте",
     "Relatives always present at the same age",
     "Туыстар үнемі бір жаста ауырады"
    ],
    [
     "Проверьте вывод: Возраст дебюта не обязан совпадать.",
     "Check the inference: Age at onset need not match.",
     "Қорытындыны тексеріңіз: Басталу жасы міндетті сәйкес емес."
    ],
    [
     "Возраст дебюта не обязан совпадать.",
     "Age at onset need not match.",
     "Басталу жасы міндетті сәйкес емес."
    ]
   ],
   [
    "2",
    [
     "Совпадение требует одинаковой тяжести",
     "Matching requires equal severity",
     "Сәйкестік бірдей ауырлықты талап етеді"
    ],
    [
     "Проверьте вывод: Тяжесть зависит от этапа и других факторов.",
     "Check the inference: Severity depends on stage and other factors.",
     "Қорытындыны тексеріңіз: Ауырлық кезеңге және басқа ықпалға тәуелді."
    ],
    [
     "Тяжесть зависит от этапа и других факторов.",
     "Severity depends on stage and other factors.",
     "Ауырлық кезеңге және басқа ықпалға тәуелді."
    ]
   ],
   [
    "3",
    [
     "Ген и МРТ поддерживают общий диагноз, течение не тождественно",
     "Gene and MRI support a shared diagnosis, not identical courses",
     "Ген мен МРТ ортақ диагнозды қолдайды, ағым бірдей емес"
    ],
    [
     "В карте отмечено: Сходство не означает равную скорость ухудшения.",
     "Chart observation: Similarity does not imply the same rate of decline.",
     "Картадағы бақылау: Ұқсастық бірдей нашарлау жылдамдығын білдірмейді."
    ],
    [
     "Сходство не означает равную скорость ухудшения.",
     "Similarity does not imply the same rate of decline.",
     "Ұқсастық бірдей нашарлау жылдамдығын білдірмейді."
    ]
   ]
  ]
 }
] as const;
export function m3R52(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m3R52Id,moduleId:3,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"published-case",documented:metadata.documented.map(copy),adaptationNote:copy(metadata.adapt),citations:[{title:"Ogura et al. Familial Adult-Onset Alexander Disease with a Novel GFAP Mutation.",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6178730/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R52Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
