import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m11R43Id = "the-pen-hand-spasms";
const metadata = {
 "patient": [
  "Виртуальный пациент, 39 лет",
  "Fictional patient, age 39",
  "Ойдан шығарылған пациент, 39 жаста"
 ],
 "title": [
  "Рука меняется с ручкой",
  "The hand changes with a pen",
  "Қалам ұстағанда қол өзгереді"
 ],
 "opening": [
  "У 39-летней женщины пальцы непроизвольно напрягаются, когда она пишет. Она без труда застёгивает пуговицы.",
  "A 39-year-old develops involuntary finger tightening while writing but buttons clothing easily.",
  "39 жастағы әйел жазғанда саусақтары еріксіз ширығады, ал түймені оңай тағады."
 ],
 "summary": [
  "Паттерн избирательной дистонии может зависеть от задания и сопровождаться совместной активацией антагонистов; это не простой дефицит силы.",
  "Task-specific dystonia can show context-dependent antagonist coactivation; it is not merely a loss of strength.",
  "Тапсырмаға тән дистонияда антагонистер бірге белсенуі мүмкін; бұл тек күштің кемуі емес."
 ],
 "note": [
  "Вымышленный клинический случай; данные условны, это не медицинский совет.",
  "Fictional clinical history; findings are illustrative, not medical advice.",
  "Ойдан шығарылған клиникалық жағдай; деректер шартты, медициналық кеңес емес."
 ],
 "adapt": [
  "Ссылка подтверждает физиологический принцип, а не описывает этого вымышленного пациента.",
  "The reference supports the physiological principle, not this fictional patient.",
  "Сілтеме осы ойдан шығарылған пациентті емес, физиологиялық қағиданы негіздейді."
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
 "documented": []
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 0,
  "title": [
   "Зависимость от задачи",
   "Task dependence",
   "Тапсырмаға тәуелдік"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Спазм повторяется при письме; застёгивание не затруднено.",
   "Spasm recurs with writing; buttoning is intact.",
   "Жазғанда спазм қайталанады, түйме тағу қиын емес."
  ],
  "task": [
   "Что уточняет анамнез?",
   "What clarifies the history?",
   "Анамнез нені нақтылайды?"
  ],
  "mechanism": [
   "Один и тот же эффектор участвует в разных моторных программах.",
   "The same effector participates in different motor programs.",
   "Бір орындаушы әртүрлі қимыл бағдарламасына қатысады."
  ],
  "options": [
   [
    "1",
    [
     "Определённый контекст запуска",
     "A specific trigger context",
     "Белгілі іске қосу жағдайы"
    ],
    [
     "В карте отмечено: Жалоба зависит от задачи.",
     "Chart observation: The complaint is task-linked.",
     "Картадағы бақылау: Шағым тапсырмаға байланысты."
    ],
    [
     "Жалоба зависит от задачи.",
     "The complaint is task-linked.",
     "Шағым тапсырмаға байланысты."
    ]
   ],
   [
    "2",
    [
     "Глобальная утрата навыка",
     "Global loss of skill",
     "Дағдының толық жоғалуы"
    ],
    [
     "Проверьте вывод: Другой точный навык сохранён.",
     "Check the inference: Another fine skill remains intact.",
     "Қорытындыны тексеріңіз: Басқа дәл дағды сақталған."
    ],
    [
     "Другой точный навык сохранён.",
     "Another fine skill remains intact.",
     "Басқа дәл дағды сақталған."
    ]
   ],
   [
    "3",
    [
     "Непрерывная боль",
     "Continuous pain",
     "Үздіксіз ауырсыну"
    ],
    [
     "Проверьте вывод: Постоянная боль не описана.",
     "Check the inference: Persistent pain was not described.",
     "Қорытындыны тексеріңіз: Үздіксіз ауырсыну сипатталмаған."
    ],
    [
     "Постоянная боль не описана.",
     "Persistent pain was not described.",
     "Үздіксіз ауырсыну сипатталмаған."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 2,
  "title": [
   "Пальцы при письме",
   "Fingers during writing",
   "Жазғандағы саусақтар"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "При письме пальцы заметно сгибаются; ручная сила вне письма сохранена.",
   "The fingers flex abnormally while writing; manual power outside writing is intact.",
   "Жазғанда саусақтар қалыптан тыс бүгіледі; жазудан тыс күші сақталған."
  ],
  "task": [
   "Как описать наблюдение?",
   "How do you describe the finding?",
   "Табылымды қалай сипаттаймыз?"
  ],
  "mechanism": [
   "Нежелательная поза означает активное формирование паттерна, а не только слабость.",
   "An unwanted posture reflects active pattern generation, not weakness alone.",
   "Қажетсіз қалып тек әлсіздікті емес, белсенді қимыл үлгісін білдіреді."
  ],
  "options": [
   [
    "1",
    [
     "Пассивное свисание кисти",
     "Passive wrist drop",
     "Білезіктің пассив салбырауы"
    ],
    [
     "Проверьте вывод: Это не соответствует активному сгибанию пальцев.",
     "Check the inference: That does not fit active finger flexion.",
     "Қорытындыны тексеріңіз: Бұл саусақтың белсенді бүгілуіне сай емес."
    ],
    [
     "Это не соответствует активному сгибанию пальцев.",
     "That does not fit active finger flexion.",
     "Бұл саусақтың белсенді бүгілуіне сай емес."
    ]
   ],
   [
    "2",
    [
     "Паралич без позных изменений",
     "Paralysis without a posture change",
     "Қалып өзгермейтін салдану"
    ],
    [
     "Проверьте вывод: Поза явно менялась.",
     "Check the inference: The posture clearly changed.",
     "Қорытындыны тексеріңіз: Қалып анық өзгерді."
    ],
    [
     "Поза явно менялась.",
     "The posture clearly changed.",
     "Қалып анық өзгерді."
    ]
   ],
   [
    "3",
    [
     "Непроизвольный активный паттерн",
     "An involuntary active pattern",
     "Еріксіз белсенді үлгі"
    ],
    [
     "В карте отмечено: Наблюдалось избыточное сгибание.",
     "Chart observation: Excess flexion was observed.",
     "Картадағы бақылау: Артық бүгілу байқалды."
    ],
    [
     "Наблюдалось избыточное сгибание.",
     "Excess flexion was observed.",
     "Артық бүгілу байқалды."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 1,
  "title": [
   "Другие действия",
   "Other actions",
   "Басқа әрекеттер"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Та же рука свободно открывает бутылку; при повторной записи строчки пальцы вновь сводит.",
   "The same hand opens a bottle normally; another written line reproduces the spasm.",
   "Сол қол бөтелкені еркін ашады; тағы жол жазғанда спазм қайталанады."
  ],
  "task": [
   "Какой контроль наиболее убедителен?",
   "Which control best isolates the effect?",
   "Қай бақылау әсерді жақсы ажыратады?"
  ],
  "mechanism": [
   "Сравнение действий той же рукой ограничивает смешение со стороной и общей силой.",
   "Within-hand comparison limits confounding by side and overall strength.",
   "Бір қолдағы салыстыру жақ пен күш әсерін шектейді."
  ],
  "options": [
   [
    "1",
    [
     "Почерк другого человека",
     "Another person's handwriting",
     "Басқа адамның қолжазбасы"
    ],
    [
     "Проверьте вывод: Меняются пациент и привычки письма.",
     "Check the inference: Person and writing habits change.",
     "Қорытындыны тексеріңіз: Адам мен жазу дағдысы өзгереді."
    ],
    [
     "Меняются пациент и привычки письма.",
     "Person and writing habits change.",
     "Адам мен жазу дағдысы өзгереді."
    ]
   ],
   [
    "2",
    [
     "Неписьменное действие той же рукой",
     "Non-writing action with the same hand",
     "Сол қолдың жазудан бөлек әрекеті"
    ],
    [
     "В карте отмечено: Сторона та же, задача другая.",
     "Chart observation: The side is unchanged; the task differs.",
     "Картадағы бақылау: Жақ бірдей, тапсырма бөлек."
    ],
    [
     "Сторона та же, задача другая.",
     "The side is unchanged; the task differs.",
     "Жақ бірдей, тапсырма бөлек."
    ]
   ],
   [
    "3",
    [
     "Только движение другой ногой",
     "Only the opposite foot",
     "Тек қарсы аяқ қимылы"
    ],
    [
     "Проверьте вывод: Это не сравнение задач для кисти.",
     "Check the inference: That does not compare hand tasks.",
     "Қорытындыны тексеріңіз: Бұл қол тапсырмасын салыстырмайды."
    ],
    [
     "Это не сравнение задач для кисти.",
     "That does not compare hand tasks.",
     "Бұл қол тапсырмасын салыстырмайды."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 0,
  "title": [
   "Мышечные сигналы",
   "Muscle signals",
   "Бұлшықет сигналдары"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "В провоцирующей задаче на ЭМГ совместно активны сгибатели и разгибатели.",
   "Flexors and extensors coactivate on EMG during the provoking task.",
   "Белгіні туғызатын тапсырмада ЭМГ-де бүккіш пен жазғыш бірге белсенді."
  ],
  "task": [
   "Как связать запись с позой?",
   "How does the recording fit the posture?",
   "Жазба қалыпқа қалай сәйкес?"
  ],
  "mechanism": [
   "Неразделённая активация антагонистов снижает плавность движения.",
   "Poorly separated antagonist recruitment reduces smooth movement.",
   "Антагонистердің нашар ажырауы қимыл тегістігін төмендетеді."
  ],
  "options": [
   [
    "1",
    [
     "Коактивация мешает точному движению",
     "Coactivation impedes precision",
     "Бірге белсену дәл қимылға кедергі"
    ],
    [
     "В карте отмечено: Антагонисты включались одновременно.",
     "Chart observation: Antagonists were active at the same time.",
     "Картадағы бақылау: Антагонистер бір мезетте белсенді болды."
    ],
    [
     "Антагонисты включались одновременно.",
     "Antagonists were active at the same time.",
     "Антагонистер бір мезетте белсенді болды."
    ]
   ],
   [
    "2",
    [
     "Мышечная тишина во время спазма",
     "Muscle silence during spasm",
     "Спазм кезіндегі бұлшықет тыныштығы"
    ],
    [
     "Проверьте вывод: ЭМГ зафиксировала активность.",
     "Check the inference: EMG recorded activity.",
     "Қорытындыны тексеріңіз: ЭМГ белсенділікті тіркеді."
    ],
    [
     "ЭМГ зафиксировала активность.",
     "EMG recorded activity.",
     "ЭМГ белсенділікті тіркеді."
    ]
   ],
   [
    "3",
    [
     "Отсутствие работы сгибателей",
     "Absent flexor recruitment",
     "Бүккіштің жұмыс істемеуі"
    ],
    [
     "Проверьте вывод: Сгибатели активировались.",
     "Check the inference: Flexor activity was present.",
     "Қорытындыны тексеріңіз: Бүккіш белсенді болды."
    ],
    [
     "Сгибатели активировались.",
     "Flexor activity was present.",
     "Бүккіш белсенді болды."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 2,
  "title": [
   "Сравнение механизмов",
   "Comparing mechanisms",
   "Механизмдерді салыстыру"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Нет постоянного онемения, а сила сохраняется; нарушен именно паттерн письма.",
   "There is no persistent numbness or weakness; writing coordination is impaired.",
   "Тұрақты ұю мен әлсіздік жоқ; бұзылғаны жазу үйлесімі."
  ],
  "task": [
   "Какая гипотеза лучше объясняет сочетание?",
   "Which hypothesis better explains the combination?",
   "Үйлесімді қай болжам жақсы түсіндіреді?"
  ],
  "mechanism": [
   "Дистония может проявляться повторимой контекстной патологической позой.",
   "Dystonia may cause a reproducible context-specific abnormal posture.",
   "Дистония жағдайға тән қайталанатын қалыпсыз тұрыс беруі мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Постоянный чувствительный блок",
     "Persistent sensory block",
     "Тұрақты сезім бөгелісі"
    ],
    [
     "Проверьте вывод: Устойчивого онемения нет.",
     "Check the inference: Persistent numbness is not reported.",
     "Қорытындыны тексеріңіз: Тұрақты ұю жоқ."
    ],
    [
     "Устойчивого онемения нет.",
     "Persistent numbness is not reported.",
     "Тұрақты ұю жоқ."
    ]
   ],
   [
    "2",
    [
     "Общая миопатия кисти",
     "General hand myopathy",
     "Қолдың жалпы миопатиясы"
    ],
    [
     "Проверьте вывод: Сила вне письма сохраняется.",
     "Check the inference: Power outside writing is preserved.",
     "Қорытындыны тексеріңіз: Жазудан тыс күш сақталған."
    ],
    [
     "Сила вне письма сохраняется.",
     "Power outside writing is preserved.",
     "Жазудан тыс күш сақталған."
    ]
   ],
   [
    "3",
    [
     "Фокальная дистоническая поза",
     "A focal dystonic posture",
     "Ошақты дистониялық қалып"
    ],
    [
     "В карте отмечено: Поза повторяется при конкретной задаче.",
     "Chart observation: The posture recurs with a particular task.",
     "Картадағы бақылау: Қалып белгілі тапсырмада қайталанады."
    ],
    [
     "Поза повторяется при конкретной задаче.",
     "The posture recurs with a particular task.",
     "Қалып белгілі тапсырмада қайталанады."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 1,
  "title": [
   "Предел ЭМГ",
   "Limit of EMG",
   "ЭМГ шегі"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Поверхностная запись показывает одновременное включение мышц, но не сигнал отдельных мозговых узлов.",
   "Surface EMG shows co-recruitment, not activity of individual brain nodes.",
   "Беткей ЭМГ бұлшықеттердің бірге қосылуын көрсетеді, жеке ми түйінін емес."
  ],
  "task": [
   "Что обосновано результатом?",
   "What is supported by the result?",
   "Нәтиже нені негіздейді?"
  ],
  "mechanism": [
   "ЭМГ характеризует конечный паттерн, не локализуя единственный источник.",
   "EMG characterizes the output pattern without locating a unique upstream cause.",
   "ЭМГ шығыс үлгісін сипаттайды, жалғыз бастапқы себепті таппайды."
  ],
  "options": [
   [
    "1",
    [
     "Установлен один поражённый нейрон",
     "One diseased neuron was identified",
     "Бір зақым нейрон анықталды"
    ],
    [
     "Проверьте вывод: Проба не имеет клеточного разрешения.",
     "Check the inference: The test has no cellular resolution.",
     "Қорытындыны тексеріңіз: Сынама жасушалық ажыратым бермейді."
    ],
    [
     "Проба не имеет клеточного разрешения.",
     "The test has no cellular resolution.",
     "Сынама жасушалық ажыратым бермейді."
    ]
   ],
   [
    "2",
    [
     "Описан паттерн мышечной активации",
     "The activation pattern is described",
     "Бұлшықет белсенділігі үлгісі сипатталған"
    ],
    [
     "В карте отмечено: Запись указывает на совместную активацию.",
     "Chart observation: The recording shows coactivation.",
     "Картадағы бақылау: Жазба бірге белсенуді көрсетеді."
    ],
    [
     "Запись указывает на совместную активацию.",
     "The recording shows coactivation.",
     "Жазба бірге белсенуді көрсетеді."
    ]
   ],
   [
    "3",
    [
     "Доказан обязательный генетический вариант",
     "An obligatory gene variant was proven",
     "Міндетті ген нұсқасы дәлелденді"
    ],
    [
     "Проверьте вывод: Генетических данных не представлено.",
     "Check the inference: No genetic data are supplied.",
     "Қорытындыны тексеріңіз: Генетикалық деректер жоқ."
    ],
    [
     "Генетических данных не представлено.",
     "No genetic data are supplied.",
     "Генетикалық деректер жоқ."
    ]
   ]
  ]
 }
] as const;
export function m11R43(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m11R43Id,moduleId:11,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Cohen et al. Hand cramps: clinical features and electromyographic patterns in a focal dystonia.",href:"https://pubmed.ncbi.nlm.nih.gov/3386815/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-11-"+m11R43Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
