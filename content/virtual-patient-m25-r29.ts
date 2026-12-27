import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m25R29Id = "practice-order";
const steps:Step[] = [
 {
  "key": "dose",
  "correct": 1,
  "title": [
   "Одинаковая доза",
   "Equal practice dose",
   "Бірдей жаттығу мөлшері"
  ],
  "data": [
   "A, B и C выполняются по 20 раз. В одном расписании повторяются блоки, в другом варианты перемежаются.",
   "A, B and C are each practiced 20 times; one schedule blocks them and the other interleaves them.",
   "A, B және C 20 реттен орындалады; бір кестеде блокпен, екіншісінде араластырып беріледі."
  ],
  "task": [
   "Как выделить влияние порядка?",
   "How is the order effect isolated?",
   "Рет әсерін қалай ажыратамыз?"
  ],
  "mechanism": [
   "Порядок меняется при равном числе попыток, одинаковых задачах и обратной связи.",
   "Order varies while number of repetitions, tasks and feedback are matched.",
   "Рет өзгереді, ал қайталау саны, тапсырма және кері байланыс бірдей."
  ],
  "options": [
   [
    "extra",
    [
     "Добавить перемежающейся группе попытки.",
     "Add attempts to the interleaved schedule.",
     "Аралас кестеде әрекетті көбейту."
    ],
    [
     "Различается также объём практики.",
     "Practice amount now differs too.",
     "Жаттығу мөлшері де өзгереді."
    ],
    [
     "Порядок и доза смешиваются.",
     "Order and dose are confounded.",
     "Рет пен мөлшер араласады."
    ]
   ],
   [
    "matched",
    [
     "Сопоставить объём, задания и обратную связь.",
     "Match amount, tasks and feedback.",
     "Мөлшерді, тапсырманы және кері байланысты сәйкестендіру."
    ],
    [
     "Переменной остаётся последовательность.",
     "Sequence remains the varying factor.",
     "Өзгеретін фактор — реттілік."
    ],
    [
     "Сравнение ближе к проверке порядка.",
     "The contrast better targets order.",
     "Салыстыру рет әсерін жақсырақ тексереді."
    ]
   ],
   [
    "new",
    [
     "Заменить задания одной группы на более лёгкие.",
     "Make one group’s tasks easier.",
     "Бір топқа жеңілірек тапсырма беру."
    ],
    [
     "Меняется сложность.",
     "Difficulty changes.",
     "Қиындық өзгереді."
    ],
    [
     "Появляется дополнительное объяснение.",
     "This provides another explanation.",
     "Қосымша түсіндірме пайда болады."
    ]
   ]
  ]
 },
 {
  "key": "retention",
  "correct": 2,
  "title": [
   "Текущая точность и удержание",
   "Practice accuracy and retention",
   "Жаттығу дәлдігі және сақталу"
  ],
  "data": [
   "В конце практики блоки 16/20, перемежение 12/20. Позднее без подсказок на тех же задачах — 11/20 и 15/20.",
   "End of practice: blocked 16/20, interleaved 12/20. Later with no cues on the same tasks: 11/20 and 15/20.",
   "Жаттығу соңында блок 16/20, аралас рет 12/20. Кейін сол тапсырмаларда ишарасыз 11/20 және 15/20."
  ],
  "task": [
   "Как прочитать два сравнения?",
   "How should the two contrasts be read?",
   "Екі салыстыруды қалай түсіндіреміз?"
  ],
  "mechanism": [
   "Один порядок лучше в конце практики, другой — в тесте удержания; момент измерения принципиален.",
   "One schedule is better at practice end, the other at retention; timing of the measure matters.",
   "Бір рет жаттығу соңында, екіншісі сақталу сынағында жақсы; өлшеу уақыты маңызды."
  ],
  "options": [
   [
    "block",
    [
     "Блоки лучше на обоих этапах.",
     "Blocked practice is better at both times.",
     "Блоктық жаттығу екі кезеңде де жақсы."
    ],
    [
     "На позднем тесте 11 меньше 15.",
     "At delay, 11 is below 15.",
     "Кейінгі сынақта 11 саны 15-тен аз."
    ],
    [
     "Преимущество не сохраняется по этому счёту.",
     "The advantage does not persist by this count.",
     "Осы санақта басымдық сақталмайды."
    ]
   ],
   [
    "spread",
    [
     "Перемежение лучше на обоих этапах.",
     "Interleaving is better at both times.",
     "Аралас рет екі кезеңде де жақсы."
    ],
    [
     "В конце 12 меньше 16.",
     "At practice end, 12 is below 16.",
     "Соңында 12 саны 16-дан аз."
    ],
    [
     "Раннее выполнение и удержание не тождественны.",
     "Practice performance and retention are not identical.",
     "Жаттығу нәтижесі мен сақталу бірдей емес."
    ]
   ],
   [
    "reverse",
    [
     "В практике лучше блоки, после паузы — перемежение.",
     "Blocked is better during practice; interleaved is better after the delay.",
     "Жаттығуда блок, үзілістен кейін аралас рет жақсы."
    ],
    [
     "Разница в пользу блоков +4 меняет знак на −4.",
     "The blocked-minus-interleaved gap flips from +4 to −4.",
     "Блок пен аралас реттің айырмасы +4-тен −4-ке ауысады."
    ],
    [
     "Вы учли оба момента.",
     "Both time points are considered.",
     "Екі уақыт нүктесі ескерілді."
    ]
   ]
  ]
 },
 {
  "key": "transfer",
  "correct": 0,
  "title": [
   "Новый вариант",
   "A novel variant",
   "Жаңа нұсқа"
  ],
  "data": [
   "В отдельной серии проб впервые появился маршрут D; знакомые маршруты также проверены после паузы.",
   "In a separate test, route D appears for the first time; familiar routes were also tested after a delay.",
   "Бөлек сынақта D бағыты алғаш рет берілді; таныс бағыттар да үзілістен кейін тексерілді."
  ],
  "task": [
   "Какая проба оценивает перенос?",
   "Which test assesses transfer?",
   "Қай сынама дағдының тасымалын бағалайды?"
  ],
  "mechanism": [
   "Удержание измеряется на ранее выполненной задаче, перенос — на соответствующем новом варианте.",
   "Retention is assessed on the practiced task; transfer is assessed on a related novel variant.",
   "Сақталу бұрын орындалған тапсырмада, тасымал ұқсас жаңа нұсқада бағаланады."
  ],
  "options": [
   [
    "novel",
    [
     "Первое выполнение нового D в сопоставимых условиях.",
     "First performance on new D under matched conditions.",
     "Жаңа D-ні бірдей жағдайда алғаш орындау."
    ],
    [
     "D не было в тренировочном журнале.",
     "D is absent from the practice log.",
     "D жаттығу журналында жоқ."
    ],
    [
     "Это проверка переноса на конкретный вариант.",
     "This tests transfer to a specific variant.",
     "Бұл нақты нұсқаға тасымалды тексереді."
    ]
   ],
   [
    "repeat",
    [
     "Снова выполнить знакомый A.",
     "Repeat familiar A.",
     "Таныс A-ны қайта орындау."
    ],
    [
     "A выполнялся при практике.",
     "A was practiced.",
     "A жаттығуда орындалған."
    ],
    [
     "Позднее A характеризует удержание, не новизну.",
     "Delayed A concerns retention, not novelty.",
     "Кейінгі A сақталуды сипаттайды, жаңалықты емес."
    ]
   ],
   [
    "end",
    [
     "Сравнить только конец обучения.",
     "Compare practice-end performance only.",
     "Тек жаттығу соңын салыстыру."
    ],
    [
     "Новый маршрут не анализируется.",
     "The new route is unexamined.",
     "Жаңа бағыт талданбайды."
    ],
    [
     "Перенос ещё не проверен.",
     "Transfer remains untested.",
     "Тасымал әлі тексерілмеген."
    ]
   ]
  ]
 },
 {
  "key": "controls",
  "correct": 1,
  "title": [
   "Когда убирают подсказки",
   "When cues are removed",
   "Ишаралар қашан алынады?"
  ],
  "data": [
   "Подсказки в практике одинаковы. Поздний тест без подсказок был одинаков для обеих серий.",
   "Practice cues match, and the delayed no-cue test is identical for both schedules.",
   "Жаттығу ишаралары бірдей, кейінгі ишарасыз сынақ та екі ретке бірдей."
  ],
  "task": [
   "Зачем делать поздний тест одинаковым?",
   "Why match the delayed test?",
   "Кейінгі сынақты неге теңестіреміз?"
  ],
  "mechanism": [
   "Различия помощи во время теста способны менять текущий результат независимо от обучения.",
   "Test assistance can change immediate performance independently of learning.",
   "Сынақтағы көмек ағымдағы нәтижені үйренуден тәуелсіз өзгерте алады."
  ],
  "options": [
   [
    "screen",
    [
     "Чтобы определить, какая подсказка красивее.",
     "To decide which cue looks nicer.",
     "Қай ишара әдемірек екенін білу үшін."
    ],
    [
     "Дизайн внешнего вида не оценивался.",
     "Appearance ratings were not collected.",
     "Сыртқы көрініс бағаланбады."
    ],
    [
     "Цель — сравнимость измерения.",
     "The aim is comparable measurement.",
     "Мақсат — салыстыруға болатын өлшем."
    ]
   ],
   [
    "aid",
    [
     "Чтобы различие не объяснялось разной помощью в самом тесте.",
     "So differing test assistance cannot explain the contrast.",
     "Айырманы сынақтағы көмектің әртүрлілігі түсіндірмеуі үшін."
    ],
    [
     "Обе серии получили одинаковую проверку.",
     "Both schedules received the same test.",
     "Екі ретке де бірдей сынақ берілді."
    ],
    [
     "Тестовые условия контролированы.",
     "Testing conditions are controlled.",
     "Сынақ жағдайлары бақыланды."
    ]
   ],
   [
    "forget",
    [
     "Чтобы автоматически уравнять всё забывание.",
     "To make all forgetting necessarily equal.",
     "Барлық ұмытуды автоматты түрде теңестіру үшін."
    ],
    [
     "Пауза и тест равны, но результаты различаются.",
     "Delay and test match but results differ.",
     "Үзіліс пен сынақ тең, бірақ нәтиже әртүрлі."
    ],
    [
     "Контроль не гарантирует одинаковых исходов.",
     "Control does not guarantee identical outcomes.",
     "Бақылау бірдей нәтижеге кепіл емес."
    ]
   ]
  ]
 },
 {
  "key": "mechanism",
  "correct": 2,
  "title": [
   "Механизм как гипотеза",
   "Mechanism as hypothesis",
   "Механизм — болжам"
  ],
  "data": [
   "Перемежение заставляет часто выбирать следующее правило движения. Механизм подготовки ответа отдельно не измерялся.",
   "Interleaving often requires selecting the next movement rule. Response preparation was not measured separately.",
   "Аралас рет келесі қозғалыс ережесін жиі таңдауды талап етеді. Жауапты дайындау бөлек өлшенген жоқ."
  ],
  "task": [
   "Какой механизм допустим как гипотеза?",
   "Which mechanism is defensible as a hypothesis?",
   "Қай механизмді болжам ретінде ұсынуға болады?"
  ],
  "mechanism": [
   "Повторное восстановление плана движения может способствовать удержанию; поведенческий итог не отделяет это от других объяснений.",
   "Repeated reconstruction of an action plan could aid retention; behavior alone does not isolate it from alternatives.",
   "Қимыл жоспарын қайта құру сақталуға жәрдемдесуі мүмкін; мінез-құлық нәтижесі оны баламалардан ажыратпайды."
  ],
  "options": [
   [
    "proof",
    [
     "Доказано изменение определённого синапса.",
     "Change in one specific synapse is proven.",
     "Нақты бір синапс өзгергені дәлелденді."
    ],
    [
     "Синапсы не регистрировались.",
     "No synapses were recorded.",
     "Синапстар жазылмаған."
    ],
    [
     "Это не клеточное измерение.",
     "This is not a cellular measurement.",
     "Бұл жасушалық өлшем емес."
    ]
   ],
   [
    "all",
    [
     "Переключение не требует заново выбирать план.",
     "Switching never requires reselecting a plan.",
     "Ауысу жоспарды қайта таңдауды ешқашан қажет етпейді."
    ],
    [
     "В расписании следующее правило менялось.",
     "The next rule changed in this schedule.",
     "Бұл кестеде келесі ереже өзгерді."
    ],
    [
     "Отсутствие такой нагрузки не установлено.",
     "Absence of that demand is unproven.",
     "Бұл жүктеменің жоқтығы анықталмаған."
    ]
   ],
   [
    "reconstruct",
    [
     "Допустить, что частое восстановление плана улучшило позднее выполнение, и проверить это отдельно.",
     "Consider whether repeated plan reconstruction helped delayed performance, and test it separately.",
     "Жоспарды жиі қайта құру кейінгі нәтижеге көмектесті деген болжамды бөлек тексеру."
    ],
    [
     "Сформулирована проверяемая альтернатива.",
     "A testable explanation is stated.",
     "Тексерілетін түсіндірме ұсынылды."
    ],
    [
     "Это гипотеза, а не измеренный посредник.",
     "This is a hypothesis, not a measured mediator.",
     "Бұл болжам, өлшенген делдал емес."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Вывод для одной задачи",
   "Conclusion for one task",
   "Бір тапсырманың қорытындысы"
  ],
  "data": [
   "Числа условные, условия ограничены тремя учебными маршрутами и одним новым вариантом.",
   "Values are simulated; conditions cover three practiced routes and one new variant.",
   "Сандар шартты, жағдайлар үш бұрынғы бағыт пен бір жаңа нұсқамен шектелген."
  ],
  "task": [
   "Как сохранить границы результата?",
   "Which statement preserves the scope?",
   "Қай тұжырым нәтиже шегін сақтайды?"
  ],
  "mechanism": [
   "Порядок практики способен по-разному влиять на выполнение, удержание и перенос; ни одна серия не указывает универсально лучший порядок.",
   "Practice order can affect performance, retention and transfer differently; no single series establishes a universally better schedule.",
   "Жаттығу реті орындалуға, сақталуға және тасымалға әртүрлі әсер етуі мүмкін; бір серия әмбебап үздік ретті анықтамайды."
  ],
  "options": [
   [
    "limited",
    [
     "Различить этапы проверки и не обобщать на все навыки.",
     "Distinguish test stages without generalizing to every skill.",
     "Сынақ кезеңдерін ажыратып, барлық дағдыға жалпыламау."
    ],
    [
     "Итог привязан к одному дизайну.",
     "The conclusion stays tied to this design.",
     "Қорытынды осы үлгіге қатысты."
    ],
    [
     "Сфера вывода ясна.",
     "The scope is clear.",
     "Қорытынды шегі анық."
    ]
   ],
   [
    "universal",
    [
     "Перемежение всегда лучше для любой задачи.",
     "Interleaving is always better for all tasks.",
     "Аралас рет барлық тапсырмада үнемі жақсы."
    ],
    [
     "Даже в этой модели конец практики показывает другую картину.",
     "Even here practice-end scores show a different pattern.",
     "Осы модельдің өзінде жаттығу соңы басқа көрініс береді."
    ],
    [
     "Универсальное правило не поддержано.",
     "A universal rule is unsupported.",
     "Әмбебап ереже қолдау таппайды."
    ]
   ],
   [
    "ignore",
    [
     "Поздние результаты не относятся к обучению.",
     "Delayed results are irrelevant to learning.",
     "Кейінгі нәтиженің үйренуге қатысы жоқ."
    ],
    [
     "Поздние пробы специально отделяют устойчивость от немедленного успеха.",
     "Delayed tests separate durability from immediate success.",
     "Кейінгі сынақ тұрақтылықты бірден болған жетістіктен ажыратады."
    ],
    [
     "Игнорирование искажает вывод.",
     "Ignoring them distorts the interpretation.",
     "Оларды елемеу қорытындыны бұрмалайды."
    ]
   ]
  ]
 }
];
const opening:T = ["Виртуальная лаборатория сравнивает две последовательности упражнений. Позже доступны отдельные проверки.", "A virtual laboratory compares two practice schedules. Separate tests are available later.", "Виртуалды зертхана жаттығудың екі ретін салыстырады. Кейін бөлек тексерулер қолжетімді."];
const title:T = ["Порядок практики и перенос", "Practice order and transfer", "Жаттығу реті және дағдыны тасымалдау"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Shea и Morgan проверяли типы порядка практики в моторной задаче; числа и виртуальные маршруты ниже не из статьи.", "Shea and Morgan studied practice schedules in a motor task; the values and virtual routes here are not from their paper.", "Shea мен Morgan қимыл тапсырмасындағы жаттығу ретін зерттеген; сандар мен шартты бағыттар мақаладан алынбаған."];
const caption:T = ["Хорошее текущее выполнение не всегда предсказывает удержание или перенос; результаты одной модели не предписывают универсальный режим.", "Strong immediate performance need not predict retention or transfer; the simulation does not prescribe a universal schedule.", "Ағымдағы жақсы нәтиже сақталу не жаңа тапсырмаға тасымалды міндетті түрде болжамайды; симуляция әмбебап режим ұсынбайды."];
export function m25R29(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m25R29Id,moduleId:25,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Shea & Morgan (1979). Contextual interference effects on the acquisition, retention, and transfer of a motor skill.",href:"https://doi.org/10.1037/0278-7393.5.2.179"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-25-${m25R29Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
