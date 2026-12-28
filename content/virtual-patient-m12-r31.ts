import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m12R31Id = "task-dependent-gait-r31";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Два способа двигаться",
    "Two ways of moving",
    "Қозғалудың екі тәсілі"
  ],
  "intro": [
    "Разберите записи двух двигательных задач одного человека.",
    "Compare records of two movement tasks in one person.",
    "Бір адамның екі қимыл тапсырмасы туралы жазбаны салыстырыңыз."
  ],
  "summary": [
    "Доступность циклического движения зависит от задачи; один контраст не раскрывает весь механизм.",
    "The availability of rhythmic movement is task dependent; a single contrast cannot explain the whole mechanism.",
    "Ырғақты қимылдың орындалуы тапсырмаға тәуелді; бір айырмашылық бүкіл механизмді түсіндірмейді."
  ],
  "facts": [
    [
      "Начать ходьбу было трудно; без подсказки наблюдались выраженные замирания.",
      "Starting to walk was difficult, with severe freezing without a cue.",
      "Жүруді бастау қиын болды; белгісіз жүргенде қимыл айқын тоқтап қалды."
    ],
    [
      "При выраженном замирании ходьбы езда на велосипеде была хорошо сохранена.",
      "Despite major freezing of gait, the ability to ride a bicycle was well preserved.",
      "Жүру кезінде қимыл айқын тоқтағанымен, велосипед тебу қабілеті жақсы сақталды."
    ],
    [
      "Зрительная подсказка позволяла сделать лишь несколько шаркающих шагов.",
      "A visual cue enabled only a few shuffling steps.",
      "Көру белгісі аяқты сүйрете бірнеше қадам жасауға ғана мүмкіндік берді."
    ],
    [
      "Попытка ходьбы переходила в учащённые мелкие шаги; разворот тела не удавался.",
      "Walking attempts turned into rapid, short steps; turning the body was not possible.",
      "Жүруге тырысқанда қадамдар қысқарып, жиіледі; денені бұру мүмкін болмады."
    ],
    [
      "После спешивания замирание ходьбы вернулось сразу.",
      "Freezing returned immediately after dismounting.",
      "Велосипедтен түскеннен кейін жүру кезіндегі тоқтау бірден қайта басталды."
    ],
    [
      "У участника ранее была установлена болезнь Паркинсона; в публикации описан один человек.",
      "The participant had an established diagnosis of Parkinson’s disease; the publication describes one person.",
      "Қатысушыға бұрын Паркинсон ауруы диагнозы қойылған; жарияланымда бір адам сипатталған."
    ]
  ],
  "steps": [
    [
      "start",
      [
        "Начало ходьбы",
        "Starting to walk",
        "Жүруді бастау"
      ],
      0,
      [
        "Что напрямую следует из записи?",
        "What follows directly from the record?",
        "Жазбадан тікелей қандай қорытынды шығады?"
      ],
      [
        "Замирание характеризует сбой продолжения или запуска шага, а не измерение мышечной силы.",
        "Freezing describes failure to initiate or continue a step, not a measurement of muscle strength.",
        "Қимылдың тоқтауы қадамды бастау не жалғастыру қиындығын сипаттайды, бұл бұлшықет күшінің өлшемі емес."
      ],
      2,
      [
        [
          "force",
          [
            "Измерена сила ног",
            "Leg strength was measured",
            "Аяқ күші өлшенген"
          ],
          [
            "Динамометрии нет.",
            "There is no dynamometry.",
            "Динамометрия жүргізілмеген."
          ],
          [
            "Для вывода о силе нужна отдельная проба.",
            "Strength requires a separate measure.",
            "Күш туралы қорытынды үшін бөлек өлшем керек."
          ]
        ],
        [
          "balance",
          [
            "Доказана утрата равновесия",
            "Balance loss was established",
            "Тепе-теңдік жоғалғаны дәлелденген"
          ],
          [
            "Здесь описан старт, не отдельная оценка равновесия.",
            "This record describes gait initiation, not balance testing.",
            "Бұл жазбада тепе-теңдікті тексеру емес, жүрудің басталуы сипатталған."
          ],
          [
            "Нельзя отождествлять остановку шага с потерей равновесия.",
            "Failure to step is not the same as loss of balance.",
            "Қадамның тоқтауы тепе-теңдіктің жоғалуымен тең емес."
          ]
        ],
        [
          "gait",
          [
            "Зарегистрирован сбой шага",
            "A stepping failure was recorded",
            "Қадамның үзілуі тіркелген"
          ],
          0,
          [
            "Вывод остаётся на уровне наблюдаемого поведения.",
            "This stays at the level of observed behavior.",
            "Бұл тек байқалған қимылға қатысты тұжырым."
          ]
        ]
      ]
    ],
    [
      "contrast",
      [
        "Другая задача",
        "A different task",
        "Басқа тапсырма"
      ],
      1,
      [
        "Что показывает сравнение?",
        "What does the comparison show?",
        "Салыстыру нені көрсетеді?"
      ],
      [
        "Сохранность педалирования опровергает полную утрату циклических движений ног, но не доказывает норму всех их компонентов.",
        "Preserved pedaling rules out total loss of rhythmic leg movement, not impairment of any component.",
        "Педаль айналдыру аяқтың ырғақты қимылы түгел жоғалмағанын көрсетеді, бірақ барлық құрамдас бөлігі қалыпты деген сөз емес."
      ],
      1,
      [
        [
          "same",
          [
            "Одинаковое нарушение",
            "Identical impairment",
            "Бірдей бұзылыс"
          ],
          [
            "Трудности описаны при шаге, не при езде.",
            "Difficulty was recorded during stepping, not riding.",
            "Қиындық велосипед тепкенде емес, қадам жасағанда сипатталған."
          ],
          [
            "Две задачи дали разные результаты.",
            "The tasks yielded different results.",
            "Екі тапсырма әртүрлі нәтиже берді."
          ]
        ],
        [
          "task",
          [
            "Сохранность зависит от задачи",
            "Preservation depends on task",
            "Қабілеттің сақталуы тапсырмаға тәуелді"
          ],
          1,
          [
            "Паттерн движения доступен в одном контексте лучше, чем в другом.",
            "The movement pattern is more accessible in one context than another.",
            "Қимыл үлгісі бір жағдайда екіншісіне қарағанда оңай орындалады."
          ]
        ],
        [
          "normal",
          [
            "Вся моторика ног нормальна",
            "All leg motor function is normal",
            "Аяқ қимылы толық қалыпты"
          ],
          [
            "Контраст ограничен двумя действиями.",
            "The contrast covers only two activities.",
            "Салыстыру тек екі әрекетті қамтиды."
          ],
          [
            "Сохранность езды нельзя переносить на все движения ног.",
            "Preserved riding does not generalize to all leg movements.",
            "Велосипед тебудің сақталуы аяқтың барлық қимылына таралмайды."
          ]
        ]
      ]
    ],
    [
      "cue",
      [
        "Внешняя подсказка",
        "External cue",
        "Сыртқы белгі"
      ],
      2,
      [
        "Как оценить этот эффект?",
        "How should the cue effect be interpreted?",
        "Белгінің әсерін қалай бағалауға болады?"
      ],
      [
        "Сигнал временно облегчал начало нескольких шагов, но не делал ходьбу устойчивой.",
        "The cue supported a few steps but did not restore sustained walking.",
        "Белгі бірнеше қадамға көмектесті, бірақ тұрақты жүруді қалпына келтірмеді."
      ],
      0,
      [
        [
          "partial",
          [
            "Ограниченное облегчение",
            "Limited facilitation",
            "Шектеулі жеңілдеу"
          ],
          2,
          [
            "Количество и качество шагов указывают на частичный эффект.",
            "Both the number and quality of steps indicate a partial effect.",
            "Қадам саны мен сапасы әсердің ішінара екенін көрсетеді."
          ]
        ],
        [
          "full",
          [
            "Шаг полностью восстановлен",
            "Walking fully restored",
            "Жүру толық қалпына келді"
          ],
          [
            "Шаги остались шаркающими.",
            "The steps remained shuffling.",
            "Қадамдар аяқ сүйретіп жасалды."
          ],
          [
            "Нормальную и устойчивую ходьбу не показали.",
            "Normal sustained walking was not shown.",
            "Қалыпты әрі тұрақты жүру көрсетілген жоқ."
          ]
        ],
        [
          "none",
          [
            "Подсказка не повлияла",
            "No effect of the cue",
            "Белгі әсер етпеді"
          ],
          [
            "Появилось несколько шагов.",
            "A few steps became possible.",
            "Бірнеше қадам жасау мүмкін болды."
          ],
          [
            "Появление шагов отличается от отсутствия эффекта.",
            "The appearance of steps is evidence of some effect.",
            "Қадамның жасалуы әсердің болғанын көрсетеді."
          ]
        ]
      ]
    ],
    [
      "turn",
      [
        "Другие части ходьбы",
        "Other gait components",
        "Жүрудің басқа бөліктері"
      ],
      3,
      [
        "Какие звенья ограничены помимо старта?",
        "What else is limited besides starting?",
        "Бастаудан бөлек қандай бөліктер шектеулі?"
      ],
      [
        "Темп, длина шага и переключение на поворот различимы как разные свойства.",
        "Pace, step length and switching to turning are distinct properties of gait.",
        "Қарқын, қадам ұзындығы және бұрылуға ауысу — жүрудің бөлек қасиеттері."
      ],
      2,
      [
        [
          "start",
          [
            "Только первый шаг",
            "Only the first step",
            "Тек бірінші қадам"
          ],
          [
            "Нарушение проявляется и после начала.",
            "The difficulty also emerges after initiation.",
            "Қиындық жүргеннен кейін де байқалады."
          ],
          [
            "Динамику следующих шагов нельзя исключить из описания.",
            "Subsequent stepping dynamics matter too.",
            "Кейінгі қадамдардың динамикасы да маңызды."
          ]
        ],
        [
          "pace",
          [
            "Только темп",
            "Only cadence",
            "Тек қадам жиілігі"
          ],
          [
            "Есть также невозможность разворота.",
            "Turning also failed.",
            "Бұрылу да орындалмады."
          ],
          [
            "Изменение направления не сводится к частоте шагов.",
            "Switching direction is not simply cadence.",
            "Бағытты өзгерту тек қадам жиілігіне байланысты емес."
          ]
        ],
        [
          "both",
          [
            "Шаги и переключение на поворот",
            "Stepping and switching to turning",
            "Қадам және бұрылуға ауысу"
          ],
          3,
          [
            "Запись охватывает продолжение ходьбы и изменение направления.",
            "The account covers continued stepping and a direction change.",
            "Жазба жүруді жалғастыруды да, бағыт өзгертуді де қамтиды."
          ]
        ]
      ]
    ],
    [
      "return",
      [
        "После смены задачи",
        "After the task switch",
        "Тапсырманы ауыстырғаннан кейін"
      ],
      4,
      [
        "Что отвергает немедленное возвращение симптома?",
        "What does the immediate return of freezing argue against?",
        "Қимылдың бірден қайта тоқтауы нені жоққа шығарады?"
      ],
      [
        "Быстрое возвращение признака не поддерживает перенос преимущества езды на ходьбу.",
        "Immediate recurrence does not support transfer of the benefit from cycling to walking.",
        "Белгінің бірден қайта оралуы велосипед тебудегі артықшылықтың жүруге ауысуын қолдамайды."
      ],
      1,
      [
        [
          "delay",
          [
            "Возврат с длительной задержкой",
            "Relapse after a long delay",
            "Ұзақ кідірістен кейін қайтты"
          ],
          [
            "Возврат назван немедленным.",
            "The recurrence was immediate.",
            "Тоқтау бірден қайта басталды."
          ],
          [
            "Продолжительный эффект здесь не наблюдался.",
            "A prolonged effect was not observed here.",
            "Мұнда ұзақ әсер байқалған жоқ."
          ]
        ],
        [
          "transfer",
          [
            "Стойкий перенос на ходьбу не показан",
            "No lasting transfer to walking shown",
            "Жүруге тұрақты ауысу көрсетілмеді"
          ],
          4,
          [
            "Зависимость от контекста сохранялась после смены действия.",
            "Context dependence persisted after switching tasks.",
            "Әрекет ауысқаннан кейін де жағдайға тәуелділік сақталды."
          ]
        ],
        [
          "cure",
          [
            "Доказано исчезновение основного заболевания",
            "The underlying disease resolved",
            "Негізгі ауру жоғалғаны дәлелденді"
          ],
          [
            "Выраженный признак вернулся.",
            "The prominent sign returned.",
            "Айқын белгі қайта оралды."
          ],
          [
            "Изменение одного действия не доказывает исчезновение болезни.",
            "A change in one activity does not prove remission of disease.",
            "Бір әрекеттің өзгеруі аурудың жойылғанын дәлелдемейді."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Что известно о механизме",
        "What is known about mechanism",
        "Механизм туралы не белгілі"
      ],
      5,
      [
        "Как сформулировать итог?",
        "What is a defensible conclusion?",
        "Қорытындыны қалай тұжырымдаған дұрыс?"
      ],
      [
        "Условия задач менялись вместе: внешний ритм, опора и способ координации не были разделены.",
        "Task features varied together: external rhythm, support and coordination pattern were not isolated.",
        "Сыртқы ырғақ, тірек және үйлестіру тәсілі бірге өзгерді; олардың әсері жеке бөлінбеді."
      ],
      0,
      [
        [
          "one",
          [
            "Один контраст, несколько гипотез",
            "One contrast, several hypotheses",
            "Бір айырмашылық, бірнеше болжам"
          ],
          5,
          [
            "Для выделения причины нужны сравнения, в которых различается один фактор.",
            "Identifying a cause requires contrasts that isolate individual factors.",
            "Себепті анықтау үшін бір ғана фактор өзгеретін салыстырулар қажет."
          ]
        ],
        [
          "only",
          [
            "Причиной доказан только ритм",
            "Rhythm alone was proved causal",
            "Себеп тек ырғақ екені дәлелденді"
          ],
          [
            "Ритм не изолировали от опоры.",
            "Rhythm was not isolated from support.",
            "Ырғақ тіректен бөлек зерттелген жоқ."
          ],
          [
            "Контраст двух действий не позволяет выделить один фактор.",
            "The two-task contrast cannot identify a single factor.",
            "Екі әрекетті салыстыру бір факторды дараламайды."
          ]
        ],
        [
          "all",
          [
            "Это верно для всех пациентов",
            "This holds for every patient",
            "Бұл барлық науқасқа тән"
          ],
          [
            "Описан один человек, не выборка.",
            "One person was described, not a sample.",
            "Іріктеме емес, бір адам сипатталған."
          ],
          [
            "Частота такого контраста из отчёта не следует.",
            "The frequency of this contrast cannot be inferred.",
            "Бұл айырмашылықтың жиілігін есептен анықтау мүмкін емес."
          ]
        ]
      ]
    ]
  ]
};
export function m12R31(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m12R31Id,moduleId:12,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Snijders & Bloem (2010). Cycling for Freezing of Gait.","href":"https://doi.org/10.1056/NEJMicm0810287"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/12/cases?lang="+language,title:L(["Задачи модуля 12","Module 12 cases","12-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-12-"+m12R31Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
