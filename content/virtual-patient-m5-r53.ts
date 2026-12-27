import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m5R53Id = "not-sleepy-after-late-coffee";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Устал, но не засыпает","Tired but not falling asleep","Шаршаған, бірақ ұйықтамайды"],"opening":["Вымышленный взрослый вечером чувствует усталость, но в последние недели долго не может уснуть.","A fictional adult feels tired in the evening but takes much longer to fall asleep in recent weeks.","Ойдан шығарылған ересек адам кешке шаршайды, бірақ соңғы аптада ұзақ ұйықтай алмай жүр."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Антагонизм аденозиновых рецепторов ослабляет один из сигналов давления сна.","Adenosine receptor antagonism attenuates one signal of sleep pressure.","Аденозин рецепторларының антагонизмі ұйқы қажеттілігінің бір сигналын әлсіретеді."],"doc":[],"citation":"Drake et al. Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed.","href":"https://pubmed.ncbi.nlm.nih.gov/24235903/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Разделение жалоб",
   "Separating symptoms",
   "Шағымды ажырату"
  ],
  "newData": [
   "Пациент устал, однако после выключения света остаётся бодрым.",
   "The patient feels tired but stays awake after lights go out.",
   "Пациент шаршаған, бірақ жарық өшкеннен кейін сергек."
  ],
  "mechanism": [
   "Усталость и способность быстро заснуть — связанные, но разные наблюдения.",
   "Fatigue and falling asleep promptly are related but distinct observations.",
   "Шаршау мен тез ұйықтау өзара байланысты, бірақ бөлек бақылаулар."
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
     "Считать, что усталости нет",
     "Assume no fatigue",
     "Шаршау жоқ деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Усталость и способность быстро заснуть — связанные, но разные наблюдения.",
     "Compare with the key observation: Fatigue and falling asleep promptly are related but distinct observations.",
     "Негізгі бақылаумен салыстырыңыз: Шаршау мен тез ұйықтау өзара байланысты, бірақ бөлек бақылаулар."
    ]
   ],
   [
    "evidence",
    [
     "Описать усталость и задержку засыпания",
     "Describe fatigue and delayed sleep onset",
     "Шаршау мен кеш ұйықтауды сипаттау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Усталость и способность быстро заснуть — связанные, но разные наблюдения.",
     "Fatigue and falling asleep promptly are related but distinct observations.",
     "Шаршау мен тез ұйықтау өзара байланысты, бірақ бөлек бақылаулар."
    ]
   ],
   [
    "overreach",
    [
     "Приравнять бодрствование к хорошему сну",
     "Equate wakefulness with good sleep",
     "Сергектікті жақсы ұйқымен теңеу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Усталость и способность быстро заснуть — связанные, но разные наблюдения.",
     "That option does not follow from the record. Fatigue and falling asleep promptly are related but distinct observations.",
     "Бұл нұсқа жазбадан шықпайды. Шаршау мен тез ұйықтау өзара байланысты, бірақ бөлек бақылаулар."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "context",
  "title": [
   "Время воздействия",
   "Exposure timing",
   "Әсер уақыты"
  ],
  "newData": [
   "Дневник отмечает поздний кофе в некоторые рабочие дни.",
   "The diary notes late coffee on some workdays.",
   "Күнделікте кей жұмыс күні кеш кофе ішкені жазылған."
  ],
  "mechanism": [
   "Время воздействия нужно сравнить с обычным режимом и рабочей нагрузкой.",
   "Exposure timing must be interpreted against schedule and workload.",
   "Әсер уақытын әдеттегі кесте және жүктемемен салыстыру керек."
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
     "Сверить время напитка и время сна",
     "Compare drink timing with sleep timing",
     "Сусын мен ұйқы уақытын салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Время воздействия нужно сравнить с обычным режимом и рабочей нагрузкой.",
     "Exposure timing must be interpreted against schedule and workload.",
     "Әсер уақытын әдеттегі кесте және жүктемемен салыстыру керек."
    ]
   ],
   [
    "alternative",
    [
     "Считать любой напиток равнозначным",
     "Treat every beverage as equivalent",
     "Барлық сусынды бірдей санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Время воздействия нужно сравнить с обычным режимом и рабочей нагрузкой.",
     "Compare with the key observation: Exposure timing must be interpreted against schedule and workload.",
     "Негізгі бақылаумен салыстырыңыз: Әсер уақытын әдеттегі кесте және жүктемемен салыстыру керек."
    ]
   ],
   [
    "overreach",
    [
     "Считать рабочий день несущественным",
     "Ignore the workday context",
     "Жұмыс күнін елемеу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Время воздействия нужно сравнить с обычным режимом и рабочей нагрузкой.",
     "That option does not follow from the record. Exposure timing must be interpreted against schedule and workload.",
     "Бұл нұсқа жазбадан шықпайды. Әсер уақытын әдеттегі кесте және жүктемемен салыстыру керек."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Дневник",
   "Diary",
   "Күнделік"
  ],
  "newData": [
   "В учебной записи после позднего кофе задержки засыпания чаще, но график не одинаков каждый день.",
   "The fictional diary shows more delayed sleep after late coffee, but daily schedules differ.",
   "Оқу күнделігінде кеш кофе соңынан кеш ұйықтау жиі, бірақ күндік кесте бөлек."
  ],
  "mechanism": [
   "В дневниковых данных могут сочетаться воздействие вещества и смешивающие факторы.",
   "Diary data can contain both exposure effects and confounding.",
   "Күнделік дерегінде зат әсері мен шатастырушы фактор қатар болуы мүмкін."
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
     "Учесть различия графика",
     "Consider schedule differences",
     "Кесте айырмасын ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "В дневниковых данных могут сочетаться воздействие вещества и смешивающие факторы.",
     "Diary data can contain both exposure effects and confounding.",
     "Күнделік дерегінде зат әсері мен шатастырушы фактор қатар болуы мүмкін."
    ]
   ],
   [
    "alternative",
    [
     "Найти точный рецепторный эффект по дневнику",
     "Measure an exact receptor effect from the diary",
     "Күнделіктен рецептор әсерін дәл өлшеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: В дневниковых данных могут сочетаться воздействие вещества и смешивающие факторы.",
     "Compare with the key observation: Diary data can contain both exposure effects and confounding.",
     "Негізгі бақылаумен салыстырыңыз: Күнделік дерегінде зат әсері мен шатастырушы фактор қатар болуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Считать связь случайностью без проверки",
     "Dismiss the pattern without considering it",
     "Байланысты тексермей кездейсоқ деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. В дневниковых данных могут сочетаться воздействие вещества и смешивающие факторы.",
     "That option does not follow from the record. Diary data can contain both exposure effects and confounding.",
     "Бұл нұсқа жазбадан шықпайды. Күнделік дерегінде зат әсері мен шатастырушы фактор қатар болуы мүмкін."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "comparison",
  "title": [
   "Контроль исследования",
   "Research control",
   "Зерттеу бақылауы"
  ],
  "newData": [
   "В исходной публикации кофеин сравнивали с плацебо; это не опыт над данным персонажем.",
   "The source compared caffeine with placebo; this was not an experiment on this character.",
   "Дереккөз кофеинді плацебомен салыстырған; ол осы кейіпкерге жасалған сынама емес."
  ],
  "mechanism": [
   "Контролируемый дизайн поддерживает эффект воздействия, но не определяет индивидуальный вклад во все жалобы.",
   "A controlled design supports the exposure effect without determining its contribution to every individual complaint.",
   "Бақылаулы дизайн әсерді қолдайды, бірақ әр жеке шағымдағы үлесті анықтамайды."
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
     "Представить дневник как рандомизированное исследование",
     "Call the diary a randomized experiment",
     "Күнделікті рандомдалған сынама санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Контролируемый дизайн поддерживает эффект воздействия, но не определяет индивидуальный вклад во все жалобы.",
     "Compare with the key observation: A controlled design supports the exposure effect without determining its contribution to every individual complaint.",
     "Негізгі бақылаумен салыстырыңыз: Бақылаулы дизайн әсерді қолдайды, бірақ әр жеке шағымдағы үлесті анықтамайды."
    ]
   ],
   [
    "overreach",
    [
     "Принять плацебо за доказательство отсутствия эффекта",
     "Treat placebo as proof of no effect",
     "Плацебоны әсер жоқтығының дәлелі санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Контролируемый дизайн поддерживает эффект воздействия, но не определяет индивидуальный вклад во все жалобы.",
     "That option does not follow from the record. A controlled design supports the exposure effect without determining its contribution to every individual complaint.",
     "Бұл нұсқа жазбадан шықпайды. Бақылаулы дизайн әсерді қолдайды, бірақ әр жеке шағымдағы үлесті анықтамайды."
    ]
   ],
   [
    "evidence",
    [
     "Опираться на исследование без подмены анамнеза",
     "Use the study without substituting for the history",
     "Зерттеуді анамнездің орнына қоймай пайдалану"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Контролируемый дизайн поддерживает эффект воздействия, но не определяет индивидуальный вклад во все жалобы.",
     "A controlled design supports the exposure effect without determining its contribution to every individual complaint.",
     "Бақылаулы дизайн әсерді қолдайды, бірақ әр жеке шағымдағы үлесті анықтамайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Аденозиновый сигнал",
   "Adenosine signaling",
   "Аденозин сигналы"
  ],
  "newData": [
   "Кофеин вмешивается в передачу сигнала через аденозиновые рецепторы.",
   "Caffeine interferes with signaling through adenosine receptors.",
   "Кофеин аденозин рецепторлары арқылы сигналға араласады."
  ],
  "mechanism": [
   "Антагонизм аденозиновых рецепторов ослабляет один из сигналов давления сна.",
   "Adenosine receptor antagonism attenuates one signal of sleep pressure.",
   "Аденозин рецепторларының антагонизмі ұйқы қажеттілігінің бір сигналын әлсіретеді."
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
     "Доказанное отсутствие потребности во сне",
     "Proven absence of sleep need",
     "Ұйқы қажеттілігі жоқтығы дәлелденген"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Антагонизм аденозиновых рецепторов ослабляет один из сигналов давления сна.",
     "Compare with the key observation: Adenosine receptor antagonism attenuates one signal of sleep pressure.",
     "Негізгі бақылаумен салыстырыңыз: Аденозин рецепторларының антагонизмі ұйқы қажеттілігінің бір сигналын әлсіретеді."
    ]
   ],
   [
    "overreach",
    [
     "Первичное повреждение мышцы",
     "Primary muscle injury",
     "Бастапқы бұлшық ет зақымы"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Антагонизм аденозиновых рецепторов ослабляет один из сигналов давления сна.",
     "That option does not follow from the record. Adenosine receptor antagonism attenuates one signal of sleep pressure.",
     "Бұл нұсқа жазбадан шықпайды. Аденозин рецепторларының антагонизмі ұйқы қажеттілігінің бір сигналын әлсіретеді."
    ]
   ],
   [
    "evidence",
    [
     "Нейромодуляция бодрствования",
     "Neuromodulation of wakefulness",
     "Сергектік нейромодуляциясы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Антагонизм аденозиновых рецепторов ослабляет один из сигналов давления сна.",
     "Adenosine receptor antagonism attenuates one signal of sleep pressure.",
     "Аденозин рецепторларының антагонизмі ұйқы қажеттілігінің бір сигналын әлсіретеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "limits",
  "title": [
   "Границы",
   "Limits",
   "Шектеулер"
  ],
  "newData": [
   "В карте нет измерения концентрации кофеина или циркадной фазы.",
   "The chart contains no caffeine concentration or circadian phase measurement.",
   "Картада кофеин деңгейі не циркадтық фаза өлшенбеген."
  ],
  "mechanism": [
   "Кофеин может вносить вклад, но не заменяет оценку иных причин бессонницы.",
   "Caffeine may contribute without excluding other causes of insomnia.",
   "Кофеин әсер етуі мүмкін, бірақ ұйқысыздықтың басқа себебін жоққа шығармайды."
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
     "Вычесть точное число часов сна из одной чашки",
     "Calculate exact lost sleep from one cup",
     "Бір кеседен жоғалған ұйқы сағатын дәл есептеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Кофеин может вносить вклад, но не заменяет оценку иных причин бессонницы.",
     "Compare with the key observation: Caffeine may contribute without excluding other causes of insomnia.",
     "Негізгі бақылаумен салыстырыңыз: Кофеин әсер етуі мүмкін, бірақ ұйқысыздықтың басқа себебін жоққа шығармайды."
    ]
   ],
   [
    "evidence",
    [
     "Указать вклад как вероятный, не единственный",
     "Identify a plausible, not exclusive contribution",
     "Үлесті ықтимал, жалғыз емес деп көрсету"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Кофеин может вносить вклад, но не заменяет оценку иных причин бессонницы.",
     "Caffeine may contribute without excluding other causes of insomnia.",
     "Кофеин әсер етуі мүмкін, бірақ ұйқысыздықтың басқа себебін жоққа шығармайды."
    ]
   ],
   [
    "overreach",
    [
     "Исключить все альтернативы",
     "Exclude all alternatives",
     "Барлық баламаны жоққа шығару"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Кофеин может вносить вклад, но не заменяет оценку иных причин бессонницы.",
     "That option does not follow from the record. Caffeine may contribute without excluding other causes of insomnia.",
     "Бұл нұсқа жазбадан шықпайды. Кофеин әсер етуі мүмкін, бірақ ұйқысыздықтың басқа себебін жоққа шығармайды."
    ]
   ]
  ],
  "correct": 1
 }
] as const;

export function m5R53(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m5R53Id,moduleId:5,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-5-"+m5R53Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
