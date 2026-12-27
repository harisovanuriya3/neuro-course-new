import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m1R42Id = "mirror-finger-records";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Вторая кисть повторяет","The second hand copies","Екінші қол қайталайды"],"opening":["При произвольном движении пальца одной руки другая кисть непроизвольно повторяет движение.","During voluntary movement of a finger on one hand, the other hand unintentionally copies it.","Бір қолдың саусағы ерікті қозғалғанда, екінші қол сол қимылды еріксіз қайталайды."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["У конкретного пациента два механизма могут сочетаться; их не нужно объявлять взаимоисключающими.","Two mechanisms may coexist in one patient and need not be treated as mutually exclusive.","Бір пациентте екі механизм қатар болуы мүмкін; олар бірін-бірі жоққа шығармайды."],"doc":[["Активация одноимённой мышцы другой кисти при односторонней пробе.","Activation of the homologous muscle of the other hand during unilateral movement.","Сынамада қарсы қолдың аттас бұлшық еті белсенді."],["ЭМГ и фокальная ТМС.","EMG and focal TMS.","ЭМГ мен фокалды ТМС."],["Данные в пользу двух механизмов.","Evidence for two mechanisms.","Екі механизмді қолдайтын деректер."]],"citation":"Papadopoulou et al. Concurrent bilateral projection and activation of motor cortices in a patient with congenital mirror movements: a TMS study.","href":"https://pubmed.ncbi.nlm.nih.gov/20655655/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Движение одной кистью",
   "One-hand movement",
   "Бір қол қимылы"
  ],
  "newData": [
   "При произвольном сокращении мышцы большого пальца любой руки активировалась и противоположная одноимённая мышца.",
   "Voluntarily contracting either thumb muscle also activated its counterpart on the opposite side.",
   "Бас бармақ бұлшық етін ерікті жиырғанда, қарсы қолдағы аттас бұлшық ет те белсенген."
  ],
  "mechanism": [
   "Связь с заданным произвольным действием отличает зеркальное движение от независимых спонтанных движений.",
   "Time-linking to the intended action separates mirroring from independent spontaneous movements.",
   "Ерікті қимылға уақыт бойынша байланысуы айна қимылды тәуелсіз еріксіз қимылдан ажыратады."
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
     "Независимый тремор покоя",
     "Independent rest tremor",
     "Тәуелсіз тыныштық треморы"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Здесь второе движение связано с первым, а не с покоем.",
     "The second movement is linked to the first, not to rest.",
     "Екінші қимыл тыныштыққа емес, бірінші қимылға байланысты."
    ]
   ],
   [
    "evidence",
    [
     "Зеркальное движение",
     "Mirror movement",
     "Айна қимыл"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Связь с заданным произвольным действием отличает зеркальное движение от независимых спонтанных движений.",
     "Time-linking to the intended action separates mirroring from independent spontaneous movements.",
     "Ерікті қимылға уақыт бойынша байланысуы айна қимылды тәуелсіз еріксіз қимылдан ажыратады."
    ]
   ],
   [
    "overreach",
    [
     "Утрата движения с одной стороны",
     "Unilateral loss of movement",
     "Бір жақ қимылының жоғалуы"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Мышца другой руки активировалась, а не просто бездействовала.",
     "The other muscle was activated rather than merely inactive.",
     "Екінші қол бұлшық еті қимылсыз қалмай, белсенген."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "context",
  "title": [
   "Временной контекст",
   "Time course",
   "Уақыттық дерек"
  ],
  "newData": [
   "Авторы описывают врождённые зеркальные движения.",
   "The authors describe congenital mirror movements.",
   "Авторлар туа біткен айна қимылдарды сипаттайды."
  ],
  "mechanism": [
   "Раннее происхождение заставляет рассматривать развитие моторной системы, но не устанавливает генетическую причину.",
   "Early onset brings motor development into consideration but does not establish a genetic cause.",
   "Ерте басталуы қозғалыс жүйесінің дамуын ескеруге негіз береді, бірақ гендік себепті бекітпейді."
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
     "Учитывать формирование моторных путей",
     "Consider development of motor pathways",
     "Қозғалыс жолдарының қалыптасуын ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Раннее происхождение заставляет рассматривать развитие моторной системы, но не устанавливает генетическую причину.",
     "Early onset brings motor development into consideration but does not establish a genetic cause.",
     "Ерте басталуы қозғалыс жүйесінің дамуын ескеруге негіз береді, бірақ гендік себепті бекітпейді."
    ]
   ],
   [
    "alternative",
    [
     "Предположить внезапное сосудистое событие",
     "Assume a sudden vascular event",
     "Кенет тамырлық оқиғаны болжау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Врождённый фенотип не равен внезапно возникшему дефициту.",
     "A congenital phenotype is not a suddenly acquired deficit.",
     "Туа біткен белгі кенет пайда болған тапшылық емес."
    ]
   ],
   [
    "overreach",
    [
     "Назвать конкретный ген",
     "Name a particular gene",
     "Нақты генді атау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Сам срок появления не устанавливает молекулярную причину.",
     "Onset alone does not establish a molecular cause.",
     "Басталу уақыты молекулалық себепті анықтамайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Сигнал от мышцы",
   "Muscle recording",
   "Бұлшық ет жазбасы"
  ],
  "newData": [
   "При односторонней произвольной пробе ЭМГ зарегистрировала активацию обеих одноимённых мышц большого пальца.",
   "During a unilateral voluntary task, EMG registered activity in homologous thumb muscles on both sides.",
   "Бір қолмен орындалған ерікті сынамада ЭМГ екі жақтағы аттас бас бармақ бұлшық еттерінің белсенділігін тіркеді."
  ],
  "mechanism": [
   "ЭМГ подтверждает активацию мышцы, но сама по себе не раскрывает проксимальный путь команды.",
   "EMG confirms muscle activation but does not by itself reveal the upstream command route.",
   "ЭМГ бұлшық ет белсенділігін растайды, бірақ жоғарыдағы пәрмен жолын жеке анықтамайды."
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
     "Подтверждён мышечный ответ на обеих сторонах",
     "Muscle responses on both sides were documented",
     "Екі жақтағы бұлшық ет жауабы тіркелді"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "ЭМГ подтверждает активацию мышцы, но сама по себе не раскрывает проксимальный путь команды.",
     "EMG confirms muscle activation but does not by itself reveal the upstream command route.",
     "ЭМГ бұлшық ет белсенділігін растайды, бірақ жоғарыдағы пәрмен жолын жеке анықтамайды."
    ]
   ],
   [
    "alternative",
    [
     "Измерена прямая активность таламуса",
     "Thalamic activity was recorded directly",
     "Таламус белсенділігі тікелей тіркелді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Электроды регистрировали мышцы, а не глубокое ядро.",
     "Electrodes recorded muscles, not a deep nucleus.",
     "Электродтар терең ядроны емес, бұлшық етті тіркеді."
    ]
   ],
   [
    "overreach",
    [
     "Исключены все неврологические механизмы",
     "All neurological mechanisms were excluded",
     "Барлық неврологиялық механизм жоққа шықты"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "ЭМГ не исключает моторный механизм.",
     "EMG does not exclude a motor mechanism.",
     "ЭМГ қозғалыс механизмін жоққа шығармайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "comparison",
  "title": [
   "Сравнение проб",
   "Comparing recordings",
   "Сынамаларды салыстыру"
  ],
  "newData": [
   "Исследование сочетало ЭМГ произвольных движений и фокальную транскраниальную магнитную стимуляцию.",
   "The study combined EMG during voluntary movement with focal transcranial magnetic stimulation.",
   "Зерттеуде ерікті қимыл ЭМГ-сы және фокалды транскраниалдық магнит ынталандыруы қолданылды."
  ],
  "mechanism": [
   "Произвольная проба описывает поведение системы; вызванный ответ добавляет информацию о её выходе.",
   "The voluntary task describes behavior; the evoked response adds information about motor output.",
   "Ерікті сынама жүйенің мінезін, ал шақырылған жауап қозғалыс шығысы туралы қосымша деректі көрсетеді."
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
     "Обе пробы измеряют только силу",
     "Both tests measure strength only",
     "Екі сынама тек күшті өлшейді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "В исследовании сравнивали электрические ответы, не только силу.",
     "The tests compared electrical responses, not just strength.",
     "Сынамалар күшпен ғана шектелмей, электрлік жауаптарды салыстырды."
    ]
   ],
   [
    "overreach",
    [
     "Вызванный ответ заменяет анамнез",
     "The evoked response replaces the history",
     "Шақырылған жауап анамнезді алмастырады"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Ни одна физиологическая проба не возвращает сведения о начале жалобы.",
     "A physiological test cannot recover the timing of symptom onset.",
     "Физиологиялық сынама шағымның басталған уақытын анықтамайды."
    ]
   ],
   [
    "evidence",
    [
     "Пробы отвечают на разные вопросы",
     "The tests answer complementary questions",
     "Сынамалар бөлек сұрақтарға жауап береді"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Произвольная проба описывает поведение системы; вызванный ответ добавляет информацию о её выходе.",
     "The voluntary task describes behavior; the evoked response adds information about motor output.",
     "Ерікті сынама жүйенің мінезін, ал шақырылған жауап қозғалыс шығысы туралы қосымша деректі көрсетеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Интерпретация авторов",
   "Authors’ interpretation",
   "Авторлар түсіндірмесі"
  ],
  "newData": [
   "Авторы нашли признаки одновременно двусторонней проекции и двусторонней активации моторной коры.",
   "The authors found evidence for both bilateral projection and bilateral motor cortical activation.",
   "Авторлар екіжақты проекция мен қозғалыс қыртысының екіжақты белсену белгілерін тапты."
  ],
  "mechanism": [
   "У конкретного пациента два механизма могут сочетаться; их не нужно объявлять взаимоисключающими.",
   "Two mechanisms may coexist in one patient and need not be treated as mutually exclusive.",
   "Бір пациентте екі механизм қатар болуы мүмкін; олар бірін-бірі жоққа шығармайды."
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
     "Объяснить только периферическим нервом",
     "Explain it only by a peripheral nerve",
     "Тек шеткі жүйкемен түсіндіру"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Одностороннее повреждение нерва не объясняет эту совокупность двухсторонних ответов.",
     "A unilateral nerve lesion does not explain this pattern of bilateral effects.",
     "Бір жақ жүйкесінің зақымы екіжақты жауаптар жиынтығын түсіндірмейді."
    ]
   ],
   [
    "overreach",
    [
     "Выбрать только один принцип для всех пациентов",
     "Choose one mechanism for all patients",
     "Барлық пациентке бір механизмді таңдау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Такое обобщение стирает результат исследования.",
     "That generalization would discard the study finding.",
     "Мұндай жалпылау зерттеу нәтижесін елемейді."
    ]
   ],
   [
    "evidence",
    [
     "Допустить совместное действие двух механизмов",
     "Allow both mechanisms to coexist",
     "Екі механизмнің қатар әсерін ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "У конкретного пациента два механизма могут сочетаться; их не нужно объявлять взаимоисключающими.",
     "Two mechanisms may coexist in one patient and need not be treated as mutually exclusive.",
     "Бір пациентте екі механизм қатар болуы мүмкін; олар бірін-бірі жоққа шығармайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "limits",
  "title": [
   "Вывод по одному человеку",
   "One-person inference",
   "Бір адамнан қорытынды"
  ],
  "newData": [
   "Публикация описывает одного пациента и сопоставляет физиологические пробы.",
   "The paper describes one person and compares physiological tests.",
   "Мақала бір адамды сипаттап, физиологиялық сынамаларды салыстырады."
  ],
  "mechanism": [
   "Одиночное наблюдение может обосновать механизм в этом случае, но не его распространённость.",
   "A single observation may support a mechanism in that case but cannot estimate its prevalence.",
   "Бір бақылау осы жағдайдағы механизмді қолдайды, бірақ таралуын анықтамайды."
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
     "Метод установил чувствительность признака",
     "The method established the sensitivity of the sign",
     "Әдіс белгінің сезімталдығын анықтады"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Для оценки чувствительности нужна соответствующая выборка с эталонным сравнением.",
     "Sensitivity requires an appropriate cohort and reference comparison.",
     "Сезімталдықты бағалауға тиісті іріктеме мен эталон қажет."
    ]
   ],
   [
    "evidence",
    [
     "Вывод относится к описанному пациенту",
     "The inference applies to the reported patient",
     "Қорытынды сипатталған пациентке қатысты"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Одиночное наблюдение может обосновать механизм в этом случае, но не его распространённость.",
     "A single observation may support a mechanism in that case but cannot estimate its prevalence.",
     "Бір бақылау осы жағдайдағы механизмді қолдайды, бірақ таралуын анықтамайды."
    ]
   ],
   [
    "overreach",
    [
     "Всем пациентам доказан одинаковый механизм",
     "All patients have a proven identical mechanism",
     "Барлық пациентте бірдей механизм дәлелденді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Столько участников исследование не охватывало.",
     "The study did not encompass other patients.",
     "Зерттеу басқа пациенттерді қамтымады."
    ]
   ]
  ],
  "correct": 1
 }
] as const;

export function m1R42(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m1R42Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-1-"+m1R42Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
