import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m1R44Id = "breathless-after-shoulder-pain";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Труднее дышать лёжа","Breathless when lying down","Жатқанда тыныс алу қиындайды"],"opening":["После сильной боли в области шеи и плеча человек замечает, что в некоторых положениях дышать труднее.","After severe neck and shoulder pain, breathing becomes harder in some positions.","Мойын мен иық қатты ауырғаннан соң кей қалыпта тыныс алу қиындайды."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Недостаточная двигательная активация диафрагмы ослабляет вентиляционный насос.","Reduced motor activation of the diaphragm weakens the ventilatory pump.","Көкеттің қозғалыс белсенділігі азайса, тыныс сорғысы әлсірейді."],"doc":[["Возникли одышка при небольшой нагрузке и ортопноэ.","Breathlessness on mild exertion and orthopnea developed.","Жеңіл күште ентігу және жатқанда тыныс қиындауы басталды."],["Сильная боль в шее и правом плече предшествовала одышке.","Severe neck and right shoulder pain preceded dyspnea.","Мойын мен оң иықтағы қатты ауырсыну ентігуден бұрын болған."],["Рентгенография показала поднятие диафрагмы.","Chest radiography showed an elevated diaphragm.","Рентген көкеттің жоғары тұрғанын көрсетті."]],"citation":"Nardone et al. Respiratory weakness in neuralgic amyotrophy; second case.","href":"https://pubmed.ncbi.nlm.nih.gov/11076007/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Жалоба",
   "Complaint",
   "Шағым"
  ],
  "newData": [
   "Возникли одышка при небольшой нагрузке и ортопноэ.",
   "Breathlessness on mild exertion and orthopnea developed.",
   "Жеңіл күште ентігу және жатқанда тыныс қиындауы басталды."
  ],
  "mechanism": [
   "Позиционная жалоба может отражать работу дыхательного насоса.",
   "Positional dyspnea can reflect respiratory pump function.",
   "Қалыпқа тәуелді ентігу тыныс сорғысына қатысты болуы мүмкін."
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
     "Зафиксировать нагрузку и положение",
     "Record exertion and position",
     "Жүктеме мен қалыпты жазу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Позиционная жалоба может отражать работу дыхательного насоса.",
     "Positional dyspnea can reflect respiratory pump function.",
     "Қалыпқа тәуелді ентігу тыныс сорғысына қатысты болуы мүмкін."
    ]
   ],
   [
    "alternative",
    [
     "Считать одышку только ночной",
     "Define breathlessness as nocturnal only",
     "Ентігуді тек түнгі санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Позиционная жалоба может отражать работу дыхательного насоса.",
     "Compare with the key observation: Positional dyspnea can reflect respiratory pump function.",
     "Негізгі бақылаумен салыстырыңыз: Қалыпқа тәуелді ентігу тыныс сорғысына қатысты болуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Назвать её постоянной вне зависимости от положения",
     "Describe it as position-independent",
     "Оны қалыпқа тәуелсіз санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Позиционная жалоба может отражать работу дыхательного насоса.",
     "That option does not follow from the record. Positional dyspnea can reflect respiratory pump function.",
     "Бұл нұсқа жазбадан шықпайды. Қалыпқа тәуелді ентігу тыныс сорғысына қатысты болуы мүмкін."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "context",
  "title": [
   "Связь во времени",
   "Temporal relationship",
   "Уақыт байланысы"
  ],
  "newData": [
   "Сильная боль в шее и правом плече предшествовала одышке.",
   "Severe neck and right shoulder pain preceded dyspnea.",
   "Мойын мен оң иықтағы қатты ауырсыну ентігуден бұрын болған."
  ],
  "mechanism": [
   "Анамнестическая последовательность помогает подозревать нервно-мышечное звено.",
   "The sequence brings a neuromuscular contribution into consideration.",
   "Оқиға реті жүйке-бұлшық ет буыны туралы ойлауға негіз береді."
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
     "Поменять порядок событий",
     "Reverse the sequence",
     "Оқиға ретін кері қою"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Анамнестическая последовательность помогает подозревать нервно-мышечное звено.",
     "Compare with the key observation: The sequence brings a neuromuscular contribution into consideration.",
     "Негізгі бақылаумен салыстырыңыз: Оқиға реті жүйке-бұлшық ет буыны туралы ойлауға негіз береді."
    ]
   ],
   [
    "overreach",
    [
     "Считать связь доказательством костного перелома",
     "Treat timing as proof of a fracture",
     "Уақыт байланысын сүйек сынуының дәлелі санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Анамнестическая последовательность помогает подозревать нервно-мышечное звено.",
     "That option does not follow from the record. The sequence brings a neuromuscular contribution into consideration.",
     "Бұл нұсқа жазбадан шықпайды. Оқиға реті жүйке-бұлшық ет буыны туралы ойлауға негіз береді."
    ]
   ],
   [
    "evidence",
    [
     "Учесть боль до дыхательной жалобы",
     "Consider pain preceding the breathing problem",
     "Ентігуден бұрын болған ауырсынуды ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Анамнестическая последовательность помогает подозревать нервно-мышечное звено.",
     "The sequence brings a neuromuscular contribution into consideration.",
     "Оқиға реті жүйке-бұлшық ет буыны туралы ойлауға негіз береді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Снимок",
   "Imaging",
   "Бейне"
  ],
  "newData": [
   "Рентгенография показала поднятие диафрагмы.",
   "Chest radiography showed an elevated diaphragm.",
   "Рентген көкеттің жоғары тұрғанын көрсетті."
  ],
  "mechanism": [
   "Высота купола может поддержать гипотезу механической слабости, но не устанавливает её отдельно.",
   "An elevated dome can support mechanical weakness but does not establish it alone.",
   "Көкеттің биіктігі механикалық әлсіздікті қолдауы мүмкін, бірақ өзі дәлелдемейді."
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
     "Назвать подъём прямым измерением проводимости",
     "Call elevation a direct conduction measure",
     "Биіктікті жүйке өткізгіштігінің тікелей өлшемі санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Высота купола может поддержать гипотезу механической слабости, но не устанавливает её отдельно.",
     "Compare with the key observation: An elevated dome can support mechanical weakness but does not establish it alone.",
     "Негізгі бақылаумен салыстырыңыз: Көкеттің биіктігі механикалық әлсіздікті қолдауы мүмкін, бірақ өзі дәлелдемейді."
    ]
   ],
   [
    "overreach",
    [
     "Определить по снимку уровень кислорода",
     "Determine oxygen level from the radiograph",
     "Рентгеннен оттегі деңгейін анықтау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Высота купола может поддержать гипотезу механической слабости, но не устанавливает её отдельно.",
     "That option does not follow from the record. An elevated dome can support mechanical weakness but does not establish it alone.",
     "Бұл нұсқа жазбадан шықпайды. Көкеттің биіктігі механикалық әлсіздікті қолдауы мүмкін, бірақ өзі дәлелдемейді."
    ]
   ],
   [
    "evidence",
    [
     "Сопоставить снимок с функцией мышцы",
     "Relate imaging to muscle function",
     "Бейнені бұлшық ет қызметімен салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Высота купола может поддержать гипотезу механической слабости, но не устанавливает её отдельно.",
     "An elevated dome can support mechanical weakness but does not establish it alone.",
     "Көкеттің биіктігі механикалық әлсіздікті қолдауы мүмкін, бірақ өзі дәлелдемейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "comparison",
  "title": [
   "Две пробы",
   "Two tests",
   "Екі сынама"
  ],
  "newData": [
   "Игольчатая ЭМГ показала денервацию диафрагмы, а проводимость диафрагмального нерва была в пределах нормы.",
   "Needle EMG showed diaphragmatic denervation; phrenic conduction was within normal range.",
   "Ине ЭМГ көкет денервациясын көрсетті, ал көкет жүйкесінің өткізгіштігі қалыпты аралықта."
  ],
  "mechanism": [
   "Два теста оценивают разные свойства и не должны автоматически отменять друг друга.",
   "The tests assess different properties and do not automatically invalidate each other.",
   "Сынамалар бөлек қасиетті өлшейді және бірін-бірі автоматты жоққа шығармайды."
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
     "Стереть ЭМГ из-за проводимости",
     "Discard EMG because conduction was normal",
     "Өткізгіштік қалыпты болғандықтан ЭМГ-ны елемеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Два теста оценивают разные свойства и не должны автоматически отменять друг друга.",
     "Compare with the key observation: The tests assess different properties and do not automatically invalidate each other.",
     "Негізгі бақылаумен салыстырыңыз: Сынамалар бөлек қасиетті өлшейді және бірін-бірі автоматты жоққа шығармайды."
    ]
   ],
   [
    "evidence",
    [
     "Сохранить оба результата в интерпретации",
     "Keep both findings in the interpretation",
     "Түсіндіруде екі нәтижені де сақтау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Два теста оценивают разные свойства и не должны автоматически отменять друг друга.",
     "The tests assess different properties and do not automatically invalidate each other.",
     "Сынамалар бөлек қасиетті өлшейді және бірін-бірі автоматты жоққа шығармайды."
    ]
   ],
   [
    "overreach",
    [
     "Считать нормальную проводимость патологической",
     "Call normal conduction abnormal",
     "Қалыпты өткізгіштікті бұзылған санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Два теста оценивают разные свойства и не должны автоматически отменять друг друга.",
     "That option does not follow from the record. The tests assess different properties and do not automatically invalidate each other.",
     "Бұл нұсқа жазбадан шықпайды. Сынамалар бөлек қасиетті өлшейді және бірін-бірі автоматты жоққа шығармайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Нерв и мышца",
   "Nerve and muscle",
   "Жүйке және бұлшық ет"
  ],
  "newData": [
   "Авторы описали одностороннюю диафрагмальную невропатию в связи с невралгической амиотрофией.",
   "The authors describe unilateral phrenic neuropathy associated with neuralgic amyotrophy.",
   "Авторлар невралгиялық амиотрофиямен байланысты біржақты көкет жүйкесі невропатиясын сипаттайды."
  ],
  "mechanism": [
   "Недостаточная двигательная активация диафрагмы ослабляет вентиляционный насос.",
   "Reduced motor activation of the diaphragm weakens the ventilatory pump.",
   "Көкеттің қозғалыс белсенділігі азайса, тыныс сорғысы әлсірейді."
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
     "Корковая потеря зрения",
     "Cortical visual loss",
     "Қыртыстық көру жоғалуы"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Недостаточная двигательная активация диафрагмы ослабляет вентиляционный насос.",
     "Compare with the key observation: Reduced motor activation of the diaphragm weakens the ventilatory pump.",
     "Негізгі бақылаумен салыстырыңыз: Көкеттің қозғалыс белсенділігі азайса, тыныс сорғысы әлсірейді."
    ]
   ],
   [
    "evidence",
    [
     "Периферическое двигательное звено",
     "Peripheral motor pathway",
     "Шеткі қимыл буыны"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Недостаточная двигательная активация диафрагмы ослабляет вентиляционный насос.",
     "Reduced motor activation of the diaphragm weakens the ventilatory pump.",
     "Көкеттің қозғалыс белсенділігі азайса, тыныс сорғысы әлсірейді."
    ]
   ],
   [
    "overreach",
    [
     "Доказанная первичная потеря растяжимости лёгких",
     "Proven primary loss of lung compliance",
     "Өкпе созылғыштығының бастапқы жоғалуы дәлелденді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Недостаточная двигательная активация диафрагмы ослабляет вентиляционный насос.",
     "That option does not follow from the record. Reduced motor activation of the diaphragm weakens the ventilatory pump.",
     "Бұл нұсқа жазбадан шықпайды. Көкеттің қозғалыс белсенділігі азайса, тыныс сорғысы әлсірейді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "limits",
  "title": [
   "Границы",
   "Limits",
   "Шектеулер"
  ],
  "newData": [
   "Публикация описывает два варианта с поражением диафрагмального нерва.",
   "The paper reports two variants with phrenic involvement.",
   "Мақала көкет жүйкесі қатысқан екі жағдайды келтіреді."
  ],
  "mechanism": [
   "Возможность периферического механизма не означает, что любая позиционная одышка имеет один источник.",
   "A possible peripheral mechanism does not make all positional dyspnea uniform.",
   "Шеткі механизмнің мүмкіндігі барлық қалыптық ентігуді бір себепке жатқызбайды."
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
     "Ограничить вывод данными этого человека",
     "Limit inference to this individual’s findings",
     "Қорытындыны осы адамның дерегімен шектеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Возможность периферического механизма не означает, что любая позиционная одышка имеет один источник.",
     "A possible peripheral mechanism does not make all positional dyspnea uniform.",
     "Шеткі механизмнің мүмкіндігі барлық қалыптық ентігуді бір себепке жатқызбайды."
    ]
   ],
   [
    "alternative",
    [
     "Приписать системе универсальную причину",
     "Assign a single universal cause",
     "Барлығына бір әмбебап себеп бекіту"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Возможность периферического механизма не означает, что любая позиционная одышка имеет один источник.",
     "Compare with the key observation: A possible peripheral mechanism does not make all positional dyspnea uniform.",
     "Негізгі бақылаумен салыстырыңыз: Шеткі механизмнің мүмкіндігі барлық қалыптық ентігуді бір себепке жатқызбайды."
    ]
   ],
   [
    "overreach",
    [
     "Определить популяционную частоту из двух случаев",
     "Estimate population incidence from two cases",
     "Жиілікті екі жағдайдан есептеу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Возможность периферического механизма не означает, что любая позиционная одышка имеет один источник.",
     "That option does not follow from the record. A possible peripheral mechanism does not make all positional dyspnea uniform.",
     "Бұл нұсқа жазбадан шықпайды. Шеткі механизмнің мүмкіндігі барлық қалыптық ентігуді бір себепке жатқызбайды."
    ]
   ]
  ],
  "correct": 0
 }
] as const;

export function m1R44(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m1R44Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-1-"+m1R44Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
