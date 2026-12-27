import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m1R40Id = "objects-on-the-desk";
const meta = {
  "title": [
    "Предметы на столе",
    "Objects on the Desk",
    "Үстел үстіндегі заттар"
  ],
  "opening": [
    "Вымышленный пациент, 59 лет, после травмы головы часто начинает пользоваться случайными предметами и прерывает начатое дело. Семья приводит пример с расчёской на столе.",
    "A fictional 59-year-old patient recovering from a head injury repeatedly starts using nearby objects, interrupting what he was doing. His family mentions a comb on a desk.",
    "Ойдан шығарылған 59 жастағы пациент бас жарақатынан кейін қасындағы заттарды қолданып кетіп, бастаған ісін үзе береді. Отбасы үстелдегі тарақты мысалға келтіреді."
  ],
  "summary": [
    "Клинический разрыв между пониманием цели и выбором действия может проявляться чрезмерной зависимостью от предметных подсказок.",
    "A clinical gap between understanding a goal and selecting actions can present as excessive dependence on object cues.",
    "Мақсатты түсіну мен әрекет таңдаудың ажырауы заттық белгілерге шамадан тыс тәуелділіктен көрінуі мүмкін."
  ],
  "profile": [
    "Карточка вымышленного пациента",
    "Fictional patient chart",
    "Ойдан шығарылған пациент картасы"
  ],
  "adaptation": [
    "Статья обосновывает принцип; её записи, числа и процедуры не воспроизведены.",
    "The study supports the principle; its recordings, numbers and procedures are not reproduced.",
    "Мақала принципті негіздейді; оның жазбалары, сандары және әдісі қайталанбайды."
  ],
  "hint": [
    "Сопоставьте численные результаты и контроль.",
    "Compare the numbers and their control.",
    "Сандар мен бақылауды салыстырыңыз."
  ],
  "citation": "Shallice, Burgess, Schon & Baxter (1989), The origins of utilization behaviour",
  "href": "https://pubmed.ncbi.nlm.nih.gov/2597999/"
} as const;
const rows = [
  {
    "key": "index",
    "correct": 1,
    "title": [
      "Что мешает дома",
      "What goes wrong at home",
      "Үйде не қиын?"
    ],
    "situation": [
      "Пациент говорит, что бросает одно занятие ради предмета, оказавшегося рядом.",
      "He says he drops one activity to interact with an object nearby.",
      "Пациент жанындағы затқа ауысып, бір ісін тастайтынын айтады."
    ],
    "newData": [
      "Он взял расчёску во время заполнения бланка и начал расчёсываться.",
      "He began combing his hair while filling a form.",
      "Ол бланк толтырып отырып тарақпен шашын тарай бастаған."
    ],
    "task": [
      "Что сначала описать?",
      "What should be described first?",
      "Алдымен нені сипаттаймыз?"
    ],
    "mechanism": [
      "Действие технически верно, но не относится к текущей цели.",
      "The action is mechanically appropriate but irrelevant to the current goal.",
      "Әрекеттің орындалуы дұрыс, бірақ ағымдағы мақсатқа қатысы жоқ."
    ],
    "options": [
      [
        "1",
        [
          "Неправильное пользование расчёской",
          "Incorrect use of the comb",
          "Тарақты қате қолдану"
        ],
        [
          "Расчёска использована по назначению.",
          "The comb is used as intended.",
          "Тарақ мақсатына сай қолданылған."
        ],
        [
          "Помеха относится к выбору момента.",
          "The problem lies in selecting when to act.",
          "Қиындық әрекет уақытын таңдауда."
        ]
      ],
      [
        "2",
        [
          "Действие вызвано предметом вопреки цели",
          "Object-cued action interrupts the goal",
          "Заттан басталған әрекет мақсатты бөледі"
        ],
        [
          "Заполнение бланка прервано посторонним действием.",
          "The form is interrupted by an irrelevant action.",
          "Бланк толтыруды бөгде әрекет бөлген."
        ],
        [
          "Конфликт цели и подсказки — ключевой факт.",
          "The cue–goal conflict is the key finding.",
          "Белгі мен мақсат қақтығысы — негізгі факт."
        ]
      ],
      [
        "3",
        [
          "Полная невозможность движения",
          "Complete inability to move",
          "Мүлде қимылдай алмау"
        ],
        [
          "Рука выполняет целую последовательность.",
          "The hand completes an organized sequence.",
          "Қол реттелген әрекетті орындайды."
        ],
        [
          "Движение есть; изменился его выбор.",
          "Movement is present; selection differs.",
          "Қимыл бар; оны таңдау өзгерген."
        ]
      ]
    ]
  },
  {
    "key": "goal",
    "correct": 2,
    "title": [
      "Понимание цели",
      "Understanding the goal",
      "Мақсатты түсіну"
    ],
    "situation": [
      "Пациент поддерживает разговор о бланке.",
      "He follows a conversation about the form.",
      "Пациент бланк туралы әңгімені түсінеді."
    ],
    "newData": [
      "Он правильно повторяет цель и помнит последнюю заполненную строку.",
      "He repeats the goal correctly and recalls the last completed line.",
      "Мақсатты дұрыс қайталап, соңғы толтырған жолды есіне алады."
    ],
    "task": [
      "Какое объяснение слабеет?",
      "Which account is weakened?",
      "Қай түсінік әлсірейді?"
    ],
    "mechanism": [
      "Словесное сохранение цели может сочетаться с выбором действия под влиянием среды.",
      "A verbally retained goal can coexist with environment-driven action selection.",
      "Сөзбен сақталған мақсат ортаға тәуелді әрекет таңдаумен қатар болуы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Внешняя подсказка влияла на действие",
          "An external cue influenced action",
          "Сыртқы белгі әрекетке әсер етті"
        ],
        [
          "Предмет всё ещё связан с прерыванием.",
          "The object remains linked to interruption.",
          "Зат үзіліспен әлі байланысты."
        ],
        [
          "Понимание цели не устраняет внешнюю помеху.",
          "Understanding the goal does not remove cue influence.",
          "Мақсатты түсіну сыртқы ықпалды жоймайды."
        ]
      ],
      [
        "2",
        [
          "Правильное пользование знакомым предметом сохранено",
          "Correct use of a familiar object is preserved",
          "Таныс затты дұрыс пайдалану сақталған"
        ],
        [
          "Он умеет расчёсываться.",
          "He knows how to comb his hair.",
          "Ол шаш тарай алады."
        ],
        [
          "Словесный отчёт не отменяет этот навык.",
          "The verbal report does not negate this skill.",
          "Сөздік есеп дағдыны жоққа шығармайды."
        ]
      ],
      [
        "3",
        [
          "Он просто не понял или сразу забыл цель",
          "He merely misunderstood or forgot the goal",
          "Ол мақсатты түсінбеген не бірден ұмытқан"
        ],
        [
          "Цель и последняя строка названы верно.",
          "Goal and last line are recalled correctly.",
          "Мақсат пен соңғы жол дұрыс айтылды."
        ],
        [
          "По этим данным полная утрата цели маловероятна.",
          "Complete loss of the goal fits less well.",
          "Дерек мақсаттың толық жоғалуына сай емес."
        ]
      ]
    ]
  },
  {
    "key": "switch",
    "correct": 0,
    "title": [
      "Видимый предмет",
      "A visible object",
      "Көрінетін зат"
    ],
    "situation": [
      "Врач в карте описал беседу с предметом на столе и без него.",
      "The clinician documented a conversation with the object present and absent.",
      "Дәрігер үстелде зат бар және жоқ кездегі әңгімені жазған."
    ],
    "newData": [
      "С видимой расчёской пациент перебивает беседу и использует её; убранный предмет больше не отвлекает, беседа продолжается.",
      "With the comb visible he interrupts to use it; after removal the conversation resumes.",
      "Тарақ көрінгенде пациент әңгімені бөліп, оны қолданады; зат алынғанда әңгіме жалғасады."
    ],
    "task": [
      "Какой вывод поддержан?",
      "What conclusion is supported?",
      "Қай қорытынды қолдау табады?"
    ],
    "mechanism": [
      "Изменение поведения вслед за появлением и исчезновением предмета указывает на контекстную зависимость.",
      "The behavior changing with the object's presence supports context dependence.",
      "Мінездің заттың бар-жоғына қарай өзгеруі жағдайға тәуелділікті қолдайды."
    ],
    "options": [
      [
        "1",
        [
          "Действие зависит от видимого предмета",
          "The action depends on the visible object",
          "Әрекет көрінетін затқа тәуелді"
        ],
        [
          "На пустом столе прерывание перестаёт возникать в описанном фрагменте.",
          "Interruption ceases in the documented segment with an empty desk.",
          "Үстел бос кезде жазылған бөлікте үзіліс болмайды."
        ],
        [
          "Влияние среды видно без изменения понимания цели.",
          "Environmental influence appears without a changed understanding of the goal.",
          "Орта ықпалы мақсатты түсіну өзгермей көрінеді."
        ]
      ],
      [
        "2",
        [
          "Он всегда прерывается одинаково",
          "He always interrupts the same way",
          "Әркез бірдей үзіліс жасайды"
        ],
        [
          "Два фрагмента различаются.",
          "The two segments differ.",
          "Екі бөлік әртүрлі."
        ],
        [
          "Слово «всегда» выходит за пределы записи.",
          "Always exceeds the record.",
          "«Әркез» жазба шегінен асады."
        ]
      ],
      [
        "3",
        [
          "Это новая слабость рук",
          "This is new arm weakness",
          "Бұл қолдың жаңа әлсіздігі"
        ],
        [
          "Пациент успешно пользуется предметом.",
          "He manipulates the object successfully.",
          "Пациент затты қолдана алады."
        ],
        [
          "Слабость не объясняет зависимость от контекста.",
          "Weakness does not explain cue dependence.",
          "Әлсіздік жағдайға тәуелділікті түсіндірмейді."
        ]
      ]
    ]
  },
  {
    "key": "object",
    "correct": 2,
    "title": [
      "Другой предмет",
      "Another object",
      "Басқа зат"
    ],
    "situation": [
      "На другом визите он надел лежавшие рядом очки поверх своих.",
      "At another visit he put nearby glasses over his own.",
      "Басқа қаралуда қасындағы көзілдірікті өз көзілдірігінің үстінен киген."
    ],
    "newData": [
      "Он назвал предмет правильно и сказал, что посчитал это ожидаемым действием.",
      "He named the object correctly and said he thought he was expected to use it.",
      "Ол затты дұрыс атап, оны қолдану керек деп ойлағанын айтты."
    ],
    "task": [
      "Что ослабляет объяснение через незнание предмета?",
      "What weakens an object-identification account?",
      "Затты танымау түсінігін не әлсіретеді?"
    ],
    "mechanism": [
      "Знание назначения отличается от уместности использования.",
      "Knowing an object's function differs from using it appropriately in context.",
      "Заттың қызметін білу мен оны орынды пайдалану бөлек."
    ],
    "options": [
      [
        "1",
        [
          "Он не знает, как называются очки",
          "He cannot name glasses",
          "Көзілдіріктің атын білмейді"
        ],
        [
          "Название произнесено правильно.",
          "He supplies the correct name.",
          "Атауды дұрыс айтты."
        ],
        [
          "Ошибка была не в назывании.",
          "Naming was not the mistake.",
          "Қате атауда болмады."
        ]
      ],
      [
        "2",
        [
          "Сам предмет не влиял",
          "The object had no influence",
          "Заттың ықпалы болмаған"
        ],
        [
          "Действие привязано к очкам на столе.",
          "The action was tied to glasses nearby.",
          "Әрекет қасындағы көзілдірікке қатысты."
        ],
        [
          "Этот случай сохраняет связь со средой.",
          "The episode remains linked to context.",
          "Оқиға ортамен байланысты."
        ]
      ],
      [
        "3",
        [
          "Узнавание и применение сохранены, контекст нарушен",
          "Recognition and use survive; context is inappropriate",
          "Тану мен қолдану сақталған, жағдай орынсыз"
        ],
        [
          "Пользование правильно по форме, но лишнее в ситуации.",
          "Use is appropriate in form but unnecessary there.",
          "Қолдану тәсілі дұрыс, жағдайға керек емес."
        ],
        [
          "Это проблема выбора, а не знания объекта.",
          "This concerns action selection, not object knowledge.",
          "Бұл затты білуден емес, әрекет таңдаудан."
        ]
      ]
    ]
  },
  {
    "key": "difference",
    "correct": 1,
    "title": [
      "Чьё действие",
      "Whose action?",
      "Кімнің әрекеті?"
    ],
    "situation": [
      "Пациент описывает использование очков как своё действие.",
      "He describes putting on the glasses as his own action.",
      "Пациент көзілдірік киюді өз әрекеті деп сипаттайды."
    ],
    "newData": [
      "Независимого непонятного ему движения руки или борьбы двух рук не описано.",
      "No alien-feeling movement or struggle between hands is described.",
      "Өзіне жат қол қимылы не екі қолдың қайшылығы сипатталмаған."
    ],
    "task": [
      "Что точнее отличает этот случай?",
      "What best distinguishes this case?",
      "Бұл жағдайды не дәлірек ажыратады?"
    ],
    "mechanism": [
      "Предметно-зависимое действие не равно переживанию чуждости движения или межручному конфликту.",
      "Object-driven action is not the same as alien agency or intermanual conflict.",
      "Заттан туындаған әрекет қимылдың жат сезілуімен не қолдар қақтығысымен бірдей емес."
    ],
    "options": [
      [
        "1",
        [
          "Две руки постоянно борются",
          "Both hands constantly fight",
          "Екі қол үнемі күреседі"
        ],
        [
          "Межручный конфликт не описан.",
          "The chart reports no intermanual conflict.",
          "Қолдар қақтығысы жазылмаған."
        ],
        [
          "Не добавляйте отсутствующий феномен.",
          "Do not add an undocumented finding.",
          "Жазылмаған құбылысты қоспау керек."
        ]
      ],
      [
        "2",
        [
          "Он считает действие своим, но переоценивает подсказку предмета",
          "He owns the action but overweights the object cue",
          "Әрекетті өзінікі санайды, зат белгісіне артық мән береді"
        ],
        [
          "Пациент связывает поступок с ожиданием.",
          "He relates the action to perceived expectation.",
          "Әрекетті күтілген іс деп түсіндіреді."
        ],
        [
          "Смысл жалобы связан с выбором цели.",
          "The complaint concerns goal selection.",
          "Шағым мақсат таңдауға қатысты."
        ]
      ],
      [
        "3",
        [
          "Нет организованного действия",
          "There is no organized action",
          "Ұйымдасқан әрекет жоқ"
        ],
        [
          "Надевание очков имеет правильную последовательность.",
          "Putting on glasses follows an organized sequence.",
          "Көзілдірік кию реттелген әрекет."
        ],
        [
          "Контекст, а не порядок жестов, неуместен.",
          "The context, not gesture order, is wrong.",
          "Қимыл реті емес, жағдай орынсыз."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Что известно о сети",
      "What is known about the network",
      "Желі туралы не белгілі?"
    ],
    "situation": [
      "МРТ после травмы описывает нижние медиальные лобные изменения.",
      "Postinjury MRI notes inferior medial frontal changes.",
      "Жарақаттан кейінгі МРТ төменгі медиалды маңдай өзгерісін сипаттайды."
    ],
    "newData": [
      "Детальной функциональной карты отдельных путей нет.",
      "No detailed functional map of individual pathways is available.",
      "Жеке жолдардың егжей-тегжейлі қызметтік картасы жоқ."
    ],
    "task": [
      "Как описать итог без чрезмерной локализации?",
      "How can we summarize without overlocalizing?",
      "Тым нақты орын айтпай, қалай қорытындылаймыз?"
    ],
    "mechanism": [
      "Лобные сети помогают удерживать цель вопреки стимулам, но один очаг не даёт координат конкретной операции контроля.",
      "Frontal networks help maintain goals against cues, but one lesion cannot pinpoint a particular control operation.",
      "Маңдай желілері сыртқы белгілерге қарамай мақсатты ұстауға көмектеседі, бірақ бір ошақ бақылаудың нақты операциясын көрсетпейді."
    ],
    "options": [
      [
        "1",
        [
          "Предметно-зависимое нарушение выбора с лобным контекстом",
          "Object-dependent action selection in a frontal clinical context",
          "Маңдайлық клиникалық контексте затқа тәуелді әрекет таңдау"
        ],
        [
          "Формулировка сохраняет наблюдение и клинический контекст.",
          "The wording retains both observation and context.",
          "Тұжырым бақылау мен жағдайды сақтайды."
        ],
        [
          "Она не рисует непроверенный путь.",
          "It does not invent an untested pathway.",
          "Ол тексерілмеген жолды қоспайды."
        ]
      ],
      [
        "2",
        [
          "Определён единственный нейронный узел",
          "A unique neural node has been identified",
          "Жалғыз нейрондық түйін анықталған"
        ],
        [
          "Отдельный узел не измерялся.",
          "No individual node was measured.",
          "Жеке түйін өлшенбеген."
        ],
        [
          "МРТ поражения недостаточно для такого вывода.",
          "Lesion imaging alone cannot prove that.",
          "Зақым кескіні мұны жалғыз дәлелдемейді."
        ]
      ],
      [
        "3",
        [
          "Любой такой поступок подтверждает лобную травму",
          "Any such action proves frontal injury",
          "Кез келген мұндай қимыл маңдай жарақатын дәлелдейді"
        ],
        [
          "Один случай не определяет специфичность признака.",
          "One case does not establish specificity.",
          "Бір жағдай белгінің нақтылығын анықтамайды."
        ],
        [
          "Похожее поведение имеет разные контексты.",
          "Similar behaviour has different contexts.",
          "Ұқсас мінез әртүрлі жағдайда болады."
        ]
      ]
    ]
  }
] as const;

export function m1R40(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m1R40Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-1-"+m1R40Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
