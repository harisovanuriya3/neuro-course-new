import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m5R51Id = "tremor-after-med-change";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Дрожь и потливость","Tremor and sweating","Діріл мен тершеңдік"],"opening":["Вымышленный взрослый после недавней перемены в списке лекарств стал беспокойным и дрожит.","A fictional adult becomes restless and tremulous after a recent medication change.","Ойдан шығарылған ересек адам дәрі тізімі өзгергеннен кейін мазасызданып, дірілдейді."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["Избыточная серотонинергическая активность может затрагивать несколько систем сразу.","Excess serotonergic activity can affect several systems simultaneously.","Серотониндік белсенділік артық болса, бірнеше жүйеге қатар әсер етуі мүмкін."],"doc":[],"citation":"Dunkley et al. The Hunter Serotonin Toxicity Criteria.","href":"https://pubmed.ncbi.nlm.nih.gov/12925718/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Группы симптомов",
   "Symptom domains",
   "Белгі топтары"
  ],
  "newData": [
   "Одновременно появились дрожь, возбуждение и потливость.",
   "Tremor, agitation, and sweating appeared together.",
   "Діріл, қозу және тершеңдік бірге шықты."
  ],
  "mechanism": [
   "Вегетативный и двигательный компоненты важнее одной неспецифической жалобы.",
   "Autonomic and motor components together matter more than one nonspecific symptom.",
   "Вегетативтік және қимылдық белгілер бірге жеке бейспецификалық шағымнан маңызды."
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
     "Назвать только тревогой",
     "Label anxiety alone",
     "Тек үрей атау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Вегетативный и двигательный компоненты важнее одной неспецифической жалобы.",
     "Compare with the key observation: Autonomic and motor components together matter more than one nonspecific symptom.",
     "Негізгі бақылаумен салыстырыңыз: Вегетативтік және қимылдық белгілер бірге жеке бейспецификалық шағымнан маңызды."
    ]
   ],
   [
    "overreach",
    [
     "Описать только сухость кожи",
     "Describe dry skin only",
     "Тек құрғақ теріні сипаттау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Вегетативный и двигательный компоненты важнее одной неспецифической жалобы.",
     "That option does not follow from the record. Autonomic and motor components together matter more than one nonspecific symptom.",
     "Бұл нұсқа жазбадан шықпайды. Вегетативтік және қимылдық белгілер бірге жеке бейспецификалық шағымнан маңызды."
    ]
   ],
   [
    "evidence",
    [
     "Описать сочетание проявлений",
     "Describe the symptom combination",
     "Белгілер жиынтығын сипаттау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Вегетативный и двигательный компоненты важнее одной неспецифической жалобы.",
     "Autonomic and motor components together matter more than one nonspecific symptom.",
     "Вегетативтік және қимылдық белгілер бірге жеке бейспецификалық шағымнан маңызды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "context",
  "title": [
   "Лекарственный контекст",
   "Medication context",
   "Дәрілік мәнмәтін"
  ],
  "newData": [
   "В учебной карте недавнее изменение серотонинергической терапии; подробности назначения не приводятся.",
   "The teaching chart gives a recent serotonergic medication change without prescribing details.",
   "Оқу картасында серотониндік дәрінің жақында өзгеруі бар, тағайындау мәліметі берілмейді."
  ],
  "mechanism": [
   "Временная связь нужна для интерпретации нейромышечных признаков.",
   "Timing helps interpret the neuromuscular signs.",
   "Уақыттық байланыс жүйке-бұлшық ет белгілерін түсіндіреді."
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
     "Игнорировать лекарственный анамнез",
     "Ignore medication history",
     "Дәрі анамнезін елемеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Временная связь нужна для интерпретации нейромышечных признаков.",
     "Compare with the key observation: Timing helps interpret the neuromuscular signs.",
     "Негізгі бақылаумен салыстырыңыз: Уақыттық байланыс жүйке-бұлшық ет белгілерін түсіндіреді."
    ]
   ],
   [
    "evidence",
    [
     "Сопоставить время изменения и симптомов",
     "Relate timing of the change to symptoms",
     "Өзгеріс пен белгілер уақытын салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Временная связь нужна для интерпретации нейромышечных признаков.",
     "Timing helps interpret the neuromuscular signs.",
     "Уақыттық байланыс жүйке-бұлшық ет белгілерін түсіндіреді."
    ]
   ],
   [
    "overreach",
    [
     "Диагностировать по одному факту лекарства",
     "Diagnose from medication history alone",
     "Тек дәрі дерегінен диагноз қою"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Временная связь нужна для интерпретации нейромышечных признаков.",
     "That option does not follow from the record. Timing helps interpret the neuromuscular signs.",
     "Бұл нұсқа жазбадан шықпайды. Уақыттық байланыс жүйке-бұлшық ет белгілерін түсіндіреді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Рефлексы",
   "Reflexes",
   "Рефлекстер"
  ],
  "newData": [
   "В учебном осмотре клонус стопы и оживлённые рефлексы вместе с тремором.",
   "Simulated exam shows ankle clonus and brisk reflexes with tremor.",
   "Оқу тексеруінде тобық клонусы, күшейген рефлекс және діріл бар."
  ],
  "mechanism": [
   "Клонус и гиперрефлексия помогают отличить нейромышечную гипервозбудимость от изолированного беспокойства.",
   "Clonus and brisk reflexes distinguish neuromuscular hyperexcitability from mere restlessness.",
   "Клонус пен күшті рефлекс жүйке-бұлшық ет қозғыштығын жай мазасыздықтан ажыратады."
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
     "Нормальные рефлексы",
     "Normal reflexes",
     "Қалыпты рефлекстер"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Клонус и гиперрефлексия помогают отличить нейромышечную гипервозбудимость от изолированного беспокойства.",
     "Compare with the key observation: Clonus and brisk reflexes distinguish neuromuscular hyperexcitability from mere restlessness.",
     "Негізгі бақылаумен салыстырыңыз: Клонус пен күшті рефлекс жүйке-бұлшық ет қозғыштығын жай мазасыздықтан ажыратады."
    ]
   ],
   [
    "evidence",
    [
     "Признаки повышенной возбудимости",
     "Signs of increased excitability",
     "Қозғыштықтың арту белгілері"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Клонус и гиперрефлексия помогают отличить нейромышечную гипервозбудимость от изолированного беспокойства.",
     "Clonus and brisk reflexes distinguish neuromuscular hyperexcitability from mere restlessness.",
     "Клонус пен күшті рефлекс жүйке-бұлшық ет қозғыштығын жай мазасыздықтан ажыратады."
    ]
   ],
   [
    "overreach",
    [
     "Стойкая вялая арефлексия",
     "Persistent flaccid areflexia",
     "Тұрақты босаң арефлексия"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Клонус и гиперрефлексия помогают отличить нейромышечную гипервозбудимость от изолированного беспокойства.",
     "That option does not follow from the record. Clonus and brisk reflexes distinguish neuromuscular hyperexcitability from mere restlessness.",
     "Бұл нұсқа жазбадан шықпайды. Клонус пен күшті рефлекс жүйке-бұлшық ет қозғыштығын жай мазасыздықтан ажыратады."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "comparison",
  "title": [
   "Различение",
   "Comparison",
   "Ажырату"
  ],
  "newData": [
   "В клиническом наборе есть потливость и усиление рефлексов, а не сухая кожа с нормальным тонусом.",
   "The case includes sweating and reflex enhancement, not dry skin with normal tone.",
   "Жағдайда құрғақ тері мен қалыпты тонус емес, тершеңдік пен рефлекс күшеюі бар."
  ],
  "mechanism": [
   "Сравнение целых фенотипов полезнее одного общего признака возбуждения.",
   "Comparing full patterns is more useful than relying on agitation alone.",
   "Толық үлгілерді салыстыру тек қозу белгісіне сүйенуден пайдалырақ."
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
     "Сравнить полные клинические паттерны",
     "Compare complete clinical patterns",
     "Толық клиникалық үлгілерді салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Сравнение целых фенотипов полезнее одного общего признака возбуждения.",
     "Comparing full patterns is more useful than relying on agitation alone.",
     "Толық үлгілерді салыстыру тек қозу белгісіне сүйенуден пайдалырақ."
    ]
   ],
   [
    "alternative",
    [
     "Использовать возбуждение как уникальный маркер",
     "Use agitation as a unique marker",
     "Қозуды ерекше белгі санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Сравнение целых фенотипов полезнее одного общего признака возбуждения.",
     "Compare with the key observation: Comparing full patterns is more useful than relying on agitation alone.",
     "Негізгі бақылаумен салыстырыңыз: Толық үлгілерді салыстыру тек қозу белгісіне сүйенуден пайдалырақ."
    ]
   ],
   [
    "overreach",
    [
     "Приравнять потливость к локальной травме",
     "Equate sweating with local injury",
     "Тершеңдікті жергілікті жарақат санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Сравнение целых фенотипов полезнее одного общего признака возбуждения.",
     "That option does not follow from the record. Comparing full patterns is more useful than relying on agitation alone.",
     "Бұл нұсқа жазбадан шықпайды. Толық үлгілерді салыстыру тек қозу белгісіне сүйенуден пайдалырақ."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Нейромодуляция",
   "Neuromodulation",
   "Нейромодуляция"
  ],
  "newData": [
   "Лекарственный контекст сочетается с двигательной и вегетативной гиперактивностью.",
   "The medication context accompanies motor and autonomic overactivity.",
   "Дәрілік мәнмәтін қимылдық және вегетативтік шамадан тыс белсенділікпен қатар."
  ],
  "mechanism": [
   "Избыточная серотонинергическая активность может затрагивать несколько систем сразу.",
   "Excess serotonergic activity can affect several systems simultaneously.",
   "Серотониндік белсенділік артық болса, бірнеше жүйеге қатар әсер етуі мүмкін."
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
     "Избыточная моноаминергическая модуляция",
     "Excess monoaminergic modulation",
     "Моноаминдік модуляцияның артуы"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Избыточная серотонинергическая активность может затрагивать несколько систем сразу.",
     "Excess serotonergic activity can affect several systems simultaneously.",
     "Серотониндік белсенділік артық болса, бірнеше жүйеге қатар әсер етуі мүмкін."
    ]
   ],
   [
    "alternative",
    [
     "Изолированное повреждение сухожилия",
     "An isolated tendon lesion",
     "Оқшау сіңір зақымы"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Избыточная серотонинергическая активность может затрагивать несколько систем сразу.",
     "Compare with the key observation: Excess serotonergic activity can affect several systems simultaneously.",
     "Негізгі бақылаумен салыстырыңыз: Серотониндік белсенділік артық болса, бірнеше жүйеге қатар әсер етуі мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Отсутствие нервной модуляции",
     "Absence of neural modulation",
     "Жүйкелік модуляция жоқ"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Избыточная серотонинергическая активность может затрагивать несколько систем сразу.",
     "That option does not follow from the record. Excess serotonergic activity can affect several systems simultaneously.",
     "Бұл нұсқа жазбадан шықпайды. Серотониндік белсенділік артық болса, бірнеше жүйеге қатар әсер етуі мүмкін."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "limits",
  "title": [
   "Ограничение",
   "Limit",
   "Шектеу"
  ],
  "newData": [
   "Источник вывел критерии из конкретной клинической выборки; сценарий вымышлен.",
   "The source derived criteria in a defined cohort; this scenario is fictional.",
   "Дереккөз критерийді нақты іріктемеден шығарған; сценарий ойдан шығарылған."
  ],
  "mechanism": [
   "Признаки и контекст помогают рассуждать, но не измеряют концентрацию серотонина в мозге.",
   "Signs and context guide reasoning but do not measure brain serotonin concentration.",
   "Белгі мен мәнмәтін ой қорытуға көмектеседі, бірақ мидағы серотонинді өлшемейді."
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
     "Численно определить уровень серотонина по тремору",
     "Calculate serotonin concentration from tremor",
     "Дірілден серотонин санын есептеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Признаки и контекст помогают рассуждать, но не измеряют концентрацию серотонина в мозге.",
     "Compare with the key observation: Signs and context guide reasoning but do not measure brain serotonin concentration.",
     "Негізгі бақылаумен салыстырыңыз: Белгі мен мәнмәтін ой қорытуға көмектеседі, бірақ мидағы серотонинді өлшемейді."
    ]
   ],
   [
    "overreach",
    [
     "Экстраполировать критерии на все причины тремора",
     "Extrapolate criteria to all causes of tremor",
     "Критерийді дірілдің барлық себебіне қолдану"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Признаки и контекст помогают рассуждать, но не измеряют концентрацию серотонина в мозге.",
     "That option does not follow from the record. Signs and context guide reasoning but do not measure brain serotonin concentration.",
     "Бұл нұсқа жазбадан шықпайды. Белгі мен мәнмәтін ой қорытуға көмектеседі, бірақ мидағы серотонинді өлшемейді."
    ]
   ],
   [
    "evidence",
    [
     "Не подменять клинический вывод количественным измерением",
     "Do not mistake inference for measurement",
     "Түсіндірмені өлшеммен алмастырмау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Признаки и контекст помогают рассуждать, но не измеряют концентрацию серотонина в мозге.",
     "Signs and context guide reasoning but do not measure brain serotonin concentration.",
     "Белгі мен мәнмәтін ой қорытуға көмектеседі, бірақ мидағы серотонинді өлшемейді."
    ]
   ]
  ],
  "correct": 2
 }
] as const;

export function m5R51(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m5R51Id,moduleId:5,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-5-"+m5R51Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
