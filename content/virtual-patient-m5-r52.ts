import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m5R52Id = "repeated-questions-and-temporal-signal";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Один и тот же вопрос","The same question","Бір сұрақ қайта қойылады"],"opening":["Вымышленная пациентка за короткое время стала повторять одни и те же вопросы, хотя охотно поддерживает беседу.","A fictional patient begins repeating questions despite remaining able to converse.","Ойдан шығарылған пациент әңгімеге қатысады, бірақ бір сұрақты қайталай береді."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Изменение числа возбуждающих рецепторов у синапса может нарушить быструю передачу.","Fewer excitatory receptors at a synapse may impair fast transmission.","Синапста қоздыру рецепторлары азайса жылдам берілу бұзылуы мүмкін."],"doc":[],"citation":"Lai et al. AMPA receptor antibodies in limbic encephalitis alter synaptic receptor location.","href":"https://pubmed.ncbi.nlm.nih.gov/19338055/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Как теряется информация",
   "What is lost",
   "Не жоғалады"
  ],
  "newData": [
   "Пациентка узнаёт близких, но спустя несколько минут не помнит только что полученный ответ.",
   "She recognizes relatives but forgets an answer just heard a few minutes earlier.",
   "Жақындарын таниды, бірақ жаңа жауапты бірнеше минуттан кейін ұмытады."
  ],
  "mechanism": [
   "Сохранность старых знаний не означает сохранного формирования новой памяти.",
   "Preserved old knowledge does not establish intact new learning.",
   "Ескі білімнің сақталуы жаңа есте сақтаудың қалыпты екенін білдірмейді."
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
     "Новое запоминание страдает заметнее",
     "New learning is affected more",
     "Жаңа есте сақтау көбірек бұзылған"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Сохранность старых знаний не означает сохранного формирования новой памяти.",
     "Preserved old knowledge does not establish intact new learning.",
     "Ескі білімнің сақталуы жаңа есте сақтаудың қалыпты екенін білдірмейді."
    ]
   ],
   [
    "alternative",
    [
     "Не узнаёт всех близких",
     "Cannot recognize any relatives",
     "Жақындарының ешқайсысын танымайды"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Сохранность старых знаний не означает сохранного формирования новой памяти.",
     "Compare with the key observation: Preserved old knowledge does not establish intact new learning.",
     "Негізгі бақылаумен салыстырыңыз: Ескі білімнің сақталуы жаңа есте сақтаудың қалыпты екенін білдірмейді."
    ]
   ],
   [
    "overreach",
    [
     "Всё объясняется нарушением слуха",
     "Hearing loss explains everything",
     "Бәрі есту бұзылысынан"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Сохранность старых знаний не означает сохранного формирования новой памяти.",
     "That option does not follow from the record. Preserved old knowledge does not establish intact new learning.",
     "Бұл нұсқа жазбадан шықпайды. Ескі білімнің сақталуы жаңа есте сақтаудың қалыпты екенін білдірмейді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "context",
  "title": [
   "Сроки",
   "Timing",
   "Уақыт"
  ],
  "newData": [
   "Изменение появилось за несколько недель, резко отличается от прежнего уровня.",
   "The change developed over weeks and differs sharply from baseline.",
   "Өзгеріс бірнеше аптада пайда болып, бұрынғы деңгейден айқын бөлек."
  ],
  "mechanism": [
   "Подострый темп помогает отличить новый патологический процесс от многолетней особенности.",
   "A subacute timeline distinguishes new dysfunction from a lifelong trait.",
   "Апталық үдеріс жаңа бұзылысты өмірлік ерекшеліктен ажыратады."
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
     "Считать это давним неизменным свойством",
     "Treat it as a lifelong stable trait",
     "Оны өмірлік тұрақты қасиет санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Подострый темп помогает отличить новый патологический процесс от многолетней особенности.",
     "Compare with the key observation: A subacute timeline distinguishes new dysfunction from a lifelong trait.",
     "Негізгі бақылаумен салыстырыңыз: Апталық үдеріс жаңа бұзылысты өмірлік ерекшеліктен ажыратады."
    ]
   ],
   [
    "overreach",
    [
     "Считать срок неизвестным",
     "Call timing undocumented",
     "Уақытын белгісіз санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Подострый темп помогает отличить новый патологический процесс от многолетней особенности.",
     "That option does not follow from the record. A subacute timeline distinguishes new dysfunction from a lifelong trait.",
     "Бұл нұсқа жазбадан шықпайды. Апталық үдеріс жаңа бұзылысты өмірлік ерекшеліктен ажыратады."
    ]
   ],
   [
    "evidence",
    [
     "Зафиксировать прежний уровень и новый темп",
     "Record baseline and new time course",
     "Алдыңғы деңгей мен жаңа қарқынды белгілеу"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Подострый темп помогает отличить новый патологический процесс от многолетней особенности.",
     "A subacute timeline distinguishes new dysfunction from a lifelong trait.",
     "Апталық үдеріс жаңа бұзылысты өмірлік ерекшеліктен ажыратады."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Задание на память",
   "Memory task",
   "Жад сынамасы"
  ],
  "newData": [
   "Простую инструкцию повторяет сразу; спустя паузу не воспроизводит новую историю.",
   "She repeats an instruction immediately but cannot recall a new story after a delay.",
   "Қарапайым нұсқауды бірден қайталайды, бірақ кідірістен кейін жаңа оқиғаны айта алмайды."
  ],
  "mechanism": [
   "Немедленное удержание и отсроченное воспроизведение не взаимозаменяемы.",
   "Immediate retention and delayed recall are not interchangeable.",
   "Бірден ұстау мен кешігіп еске түсіру бірдей емес."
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
     "Считать память полностью нормальной",
     "Call all memory normal",
     "Есте сақтау толық қалыпты деу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Немедленное удержание и отсроченное воспроизведение не взаимозаменяемы.",
     "Compare with the key observation: Immediate retention and delayed recall are not interchangeable.",
     "Негізгі бақылаумен салыстырыңыз: Бірден ұстау мен кешігіп еске түсіру бірдей емес."
    ]
   ],
   [
    "overreach",
    [
     "Считать понимание любой инструкции утраченным",
     "Assume all instruction comprehension is lost",
     "Барлық нұсқауды түсіну жоғалды деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Немедленное удержание и отсроченное воспроизведение не взаимозаменяемы.",
     "That option does not follow from the record. Immediate retention and delayed recall are not interchangeable.",
     "Бұл нұсқа жазбадан шықпайды. Бірден ұстау мен кешігіп еске түсіру бірдей емес."
    ]
   ],
   [
    "evidence",
    [
     "Сравнить немедленную и отсроченную пробу",
     "Compare immediate and delayed performance",
     "Тікелей және кешіккен нәтижені салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Немедленное удержание и отсроченное воспроизведение не взаимозаменяемы.",
     "Immediate retention and delayed recall are not interchangeable.",
     "Бірден ұстау мен кешігіп еске түсіру бірдей емес."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "comparison",
  "title": [
   "Снимок и антитела",
   "Imaging and antibodies",
   "Бейне және антидене"
  ],
  "newData": [
   "В учебной карте есть височный медиальный сигнал МРТ и антитела к AMPA-рецептору в ликворе.",
   "The fictional chart shows medial temporal MRI signal and CSF AMPA receptor antibodies.",
   "Оқу картасында медиалдық самай МРТ сигналы және ликвордағы AMPA рецепторы антиденесі бар."
  ],
  "mechanism": [
   "Сопоставление локализации и молекулярного маркера поддерживает лимбический процесс.",
   "Location combined with a molecular marker supports a limbic process.",
   "Орналасу мен молекулалық маркер бірге лимбиялық үдерісті қолдайды."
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
     "Игнорировать память при чтении МРТ",
     "Ignore memory when reading MRI",
     "МРТ оқуда жадты елемеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Сопоставление локализации и молекулярного маркера поддерживает лимбический процесс.",
     "Compare with the key observation: Location combined with a molecular marker supports a limbic process.",
     "Негізгі бақылаумен салыстырыңыз: Орналасу мен молекулалық маркер бірге лимбиялық үдерісті қолдайды."
    ]
   ],
   [
    "evidence",
    [
     "Интерпретировать клинику, МРТ и маркер вместе",
     "Interpret phenotype, MRI and marker together",
     "Клиника, МРТ және маркерді бірге түсіндіру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Сопоставление локализации и молекулярного маркера поддерживает лимбический процесс.",
     "Location combined with a molecular marker supports a limbic process.",
     "Орналасу мен молекулалық маркер бірге лимбиялық үдерісті қолдайды."
    ]
   ],
   [
    "overreach",
    [
     "Назвать белок прямым измерением воспоминаний",
     "Call an antibody a direct memory measurement",
     "Антиденені жадтың тікелей өлшемі санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Сопоставление локализации и молекулярного маркера поддерживает лимбический процесс.",
     "That option does not follow from the record. Location combined with a molecular marker supports a limbic process.",
     "Бұл нұсқа жазбадан шықпайды. Орналасу мен молекулалық маркер бірге лимбиялық үдерісті қолдайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Расположение рецепторов",
   "Receptor location",
   "Рецептор орны"
  ],
  "newData": [
   "В исходном эксперименте антитела уменьшили синаптические кластеры рецепторов с GluR2 в клеточной культуре.",
   "In the source experiment, antibodies reduced synaptic GluR2-containing receptor clusters in culture.",
   "Негізгі тәжірибеде антиденелер культурадағы GluR2 бар синапстық кластерлерді азайтты."
  ],
  "mechanism": [
   "Изменение числа возбуждающих рецепторов у синапса может нарушить быструю передачу.",
   "Fewer excitatory receptors at a synapse may impair fast transmission.",
   "Синапста қоздыру рецепторлары азайса жылдам берілу бұзылуы мүмкін."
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
     "Доказано отсутствие всех нейронов",
     "Loss of all neurons is proven",
     "Барлық нейрон жоғалғаны дәлелденді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Изменение числа возбуждающих рецепторов у синапса может нарушить быструю передачу.",
     "Compare with the key observation: Fewer excitatory receptors at a synapse may impair fast transmission.",
     "Негізгі бақылаумен салыстырыңыз: Синапста қоздыру рецепторлары азайса жылдам берілу бұзылуы мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Изменена постсинаптическая доступность рецепторов",
     "Postsynaptic receptor availability is altered",
     "Постсинапстық рецептор қолжетімділігі өзгерген"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Изменение числа возбуждающих рецепторов у синапса может нарушить быструю передачу.",
     "Fewer excitatory receptors at a synapse may impair fast transmission.",
     "Синапста қоздыру рецепторлары азайса жылдам берілу бұзылуы мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Нарушение локализовано только к сухожилию",
     "The deficit localizes to a tendon only",
     "Тапшылық тек сіңірде"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Изменение числа возбуждающих рецепторов у синапса может нарушить быструю передачу.",
     "That option does not follow from the record. Fewer excitatory receptors at a synapse may impair fast transmission.",
     "Бұл нұсқа жазбадан шықпайды. Синапста қоздыру рецепторлары азайса жылдам берілу бұзылуы мүмкін."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "limits",
  "title": [
   "Предел объяснения",
   "Limit of inference",
   "Түсіндіру шегі"
  ],
  "newData": [
   "Учебный персонаж вымышлен, а данные о кластерах получены вне организма.",
   "The teaching character is fictional; clustering data come from outside the body.",
   "Оқу кейіпкері ойдан шығарылған; кластер деректері ағзадан тыс алынған."
  ],
  "mechanism": [
   "Клеточный эксперимент не даёт прямого измерения синаптического тока у пациентки.",
   "Cell culture does not directly measure synaptic current in the patient.",
   "Жасуша культурасы пациент синапстық тогын тікелей өлшемейді."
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
     "Физиологический мост остаётся гипотезой",
     "The physiological link remains an inference",
     "Физиологиялық байланыс болжам болып қалады"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Клеточный эксперимент не даёт прямого измерения синаптического тока у пациентки.",
     "Cell culture does not directly measure synaptic current in the patient.",
     "Жасуша культурасы пациент синапстық тогын тікелей өлшемейді."
    ]
   ],
   [
    "alternative",
    [
     "Назвать точный ток у пациентки",
     "State an exact current in the patient",
     "Пациенттің дәл тогын атау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Клеточный эксперимент не даёт прямого измерения синаптического тока у пациентки.",
     "Compare with the key observation: Cell culture does not directly measure synaptic current in the patient.",
     "Негізгі бақылаумен салыстырыңыз: Жасуша культурасы пациент синапстық тогын тікелей өлшемейді."
    ]
   ],
   [
    "overreach",
    [
     "Принять карточку за опубликованный случай",
     "Treat the teaching chart as an actual report",
     "Оқу картасын жарияланған жағдай санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Клеточный эксперимент не даёт прямого измерения синаптического тока у пациентки.",
     "That option does not follow from the record. Cell culture does not directly measure synaptic current in the patient.",
     "Бұл нұсқа жазбадан шықпайды. Жасуша культурасы пациент синапстық тогын тікелей өлшемейді."
    ]
   ]
  ],
  "correct": 0
 }
] as const;

export function m5R52(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m5R52Id,moduleId:5,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-5-"+m5R52Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
