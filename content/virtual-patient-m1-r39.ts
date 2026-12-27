import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m1R39Id = "the-unmoved-sleeve";
const meta = {
  "title": [
    "Рукав рубашки",
    "The Shirt Sleeve",
    "Жейде жеңі"
  ],
  "opening": [
    "Вымышленный пациент, 64 года, после правополушарного инсульта при одевании считает, что уже поднял левую руку, хотя она осталась внизу.",
    "A fictional 64-year-old patient recovering from a right-hemisphere stroke believes he has lifted his left arm while dressing, although it stays down.",
    "Ойдан шығарылған 64 жастағы пациент оң ми сыңарының инсультінен кейін киінгенде сол қолын көтердім деп ойлайды, бірақ қолы төменде қалады."
  ],
  "summary": [
    "Сохранное понимание слов может сочетаться с нарушенным осознанием собственного двигательного дефицита.",
    "Preserved comprehension can coexist with impaired awareness of one's own motor deficit.",
    "Сөзді түсіну сақталса да, өз қозғалыс бұзылысын аңғару нашарлауы мүмкін."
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
  "citation": "Berti, Làdavas & Della Corte (1996), Anosognosia for hemiplegia, neglect dyslexia, and drawing neglect",
  "href": "https://pubmed.ncbi.nlm.nih.gov/9375168/"
} as const;
const rows = [
  {
    "key": "support",
    "correct": 0,
    "title": [
      "Одна рука",
      "One arm",
      "Бір қол"
    ],
    "situation": [
      "Помощник описывает, как пациент надевает рубашку.",
      "An assistant describes the patient dressing.",
      "Көмекші пациенттің жейде кигенін сипаттайды."
    ],
    "newData": [
      "Правый рукав он продевает сам; слева рука почти не поднимается.",
      "He puts on the right sleeve himself; the left arm barely rises.",
      "Оң жеңін өзі киеді; сол қолы әрең көтеріледі."
    ],
    "task": [
      "Что можно уверенно описать?",
      "What can be described confidently?",
      "Нені сенімді сипаттауға болады?"
    ],
    "mechanism": [
      "Наблюдение действия выявляет асимметрию моторного выхода, независимо от рассказа.",
      "Observed action reveals asymmetry in motor output independently of self-report.",
      "Бақыланған әрекет пациенттің сөзіне тәуелсіз моторлық асимметрияны көрсетеді."
    ],
    "options": [
      [
        "1",
        [
          "Слева действие ограничено",
          "Left action is limited",
          "Сол жақ қимыл шектеулі"
        ],
        [
          "Задача выполнена несимметрично.",
          "The task is completed asymmetrically.",
          "Тапсырма асимметриялы орындалған."
        ],
        [
          "Это наблюдение, ещё не оценка осознания.",
          "This is observation, not yet an awareness assessment.",
          "Бұл бақылау, аңғаруды бағалау емес."
        ]
      ],
      [
        "2",
        [
          "Обе руки не двигаются",
          "Neither arm moves",
          "Екі қол да қимылдамайды"
        ],
        [
          "Правый рукав надет самостоятельно.",
          "He handles the right sleeve alone.",
          "Оң жеңін өзі киеді."
        ],
        [
          "Правое движение сохранено.",
          "Right movement is preserved.",
          "Оң жақ қимыл сақталған."
        ]
      ],
      [
        "3",
        [
          "Ткань объясняет всю трудность",
          "The fabric explains everything",
          "Барлық қиындық матадан"
        ],
        [
          "Ограничен подъём самой руки.",
          "The arm itself does not rise well.",
          "Қолдың өзі нашар көтеріледі."
        ],
        [
          "Ткань не объясняет этот моторный факт.",
          "Fabric does not explain that motor finding.",
          "Мата осы моторлық белгіні түсіндірмейді."
        ]
      ]
    ]
  },
  {
    "key": "words",
    "correct": 1,
    "title": [
      "Понимание слов",
      "Understanding words",
      "Сөзді түсіну"
    ],
    "situation": [
      "Беседу ведут без спешки, пациент отвечает по теме.",
      "He answers a calm conversation on topic.",
      "Асықпай сөйлескенде пациент тақырыпқа сай жауап береді."
    ],
    "newData": [
      "Он повторяет простые указания и выполняет их правой рукой.",
      "He repeats simple instructions and follows them with the right hand.",
      "Қарапайым нұсқауды қайталап, оң қолымен орындайды."
    ],
    "task": [
      "Какая версия ослабевает?",
      "Which explanation is weakened?",
      "Қай түсінік әлсірейді?"
    ],
    "mechanism": [
      "При сохранном понимании ошибки отчёта нельзя автоматически свести к непониманию простых слов.",
      "With comprehension preserved, reporting errors cannot automatically be attributed to misunderstanding simple words.",
      "Түсіну сақталса, өзіндік есеп қатесін қарапайым сөзді түсінбеуге телуге болмайды."
    ],
    "options": [
      [
        "1",
        [
          "Асимметрия движения",
          "Motor asymmetry",
          "Қимыл асимметриясы"
        ],
        [
          "Справа указание выполнено.",
          "The instruction is followed on the right.",
          "Нұсқау оң жақта орындалды."
        ],
        [
          "Это не отменяет левую слабость.",
          "This does not erase left weakness.",
          "Бұл сол әлсіздікті жоймайды."
        ]
      ],
      [
        "2",
        [
          "Глобальное непонимание слов",
          "Global failure to understand words",
          "Сөзді жалпы түсінбеу"
        ],
        [
          "Пациент повторил и понял задание.",
          "He repeated and understood the instruction.",
          "Пациент тапсырманы қайталап, түсінді."
        ],
        [
          "Грубое нарушение понимания менее вероятно.",
          "Severe comprehension failure is less likely.",
          "Ауыр түсіну бұзылысының ықтималы төмен."
        ]
      ],
      [
        "3",
        [
          "Избирательная проблема самооценки",
          "Selective self-assessment difficulty",
          "Өзін бағалаудың таңдамалы қиындығы"
        ],
        [
          "Понимание проверено отдельно.",
          "Comprehension is assessed separately.",
          "Түсіну бөлек бағаланды."
        ],
        [
          "Это оставляет различие между пониманием и самоконтролем.",
          "This leaves comprehension distinct from self-monitoring.",
          "Түсіну мен өзін бақылау бөлек."
        ]
      ]
    ]
  },
  {
    "key": "compare",
    "correct": 2,
    "title": [
      "Отчёт и положение",
      "Report and position",
      "Айтқаны мен қалпы"
    ],
    "situation": [
      "В восстановительной карте отмечено положение руки на опоре.",
      "The rehabilitation chart notes the position of the supported arm.",
      "Қалпына келу картасында тіректегі қол қалпы жазылған."
    ],
    "newData": [
      "Пациент уверен, что поднял руку; левая рука осталась на опоре.",
      "He is sure he lifted it; his left arm stayed on the support.",
      "Ол қолды көтергеніне сенеді; сол қол тіректе қалды."
    ],
    "task": [
      "Где главное несоответствие?",
      "Where is the main mismatch?",
      "Негізгі сәйкессіздік қайда?"
    ],
    "mechanism": [
      "Самоотчёт может отражать намерение или ошибочную оценку вместо фактического результата движения.",
      "Self-report may reflect intention or a mistaken estimate rather than actual movement.",
      "Өзіндік есеп нақты қимыл орнына ниетті не қате бағалауды көрсетуі мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Слова не были слышны",
          "Words were inaudible",
          "Сөз естілмеген"
        ],
        [
          "Пациент ответил о выполнении.",
          "He answered about performance.",
          "Ол орындалуы туралы жауап берді."
        ],
        [
          "Нет свидетельства, что он не слышал вопрос.",
          "There is no evidence he missed the question.",
          "Сұрақты естімегеніне дәлел жоқ."
        ]
      ],
      [
        "2",
        [
          "Движение произошло незаметно",
          "An unnoticed movement occurred",
          "Байқалмаған қимыл болған"
        ],
        [
          "Положение руки на опоре неизменно.",
          "The supported arm did not change position.",
          "Тіректегі қол қалпы өзгермеді."
        ],
        [
          "Уверенность не заменяет наблюдение.",
          "Certainty cannot replace observation.",
          "Сенімділік бақылауды алмастырмайды."
        ]
      ],
      [
        "3",
        [
          "Самооценка не совпала с действием",
          "Self-assessment did not match action",
          "Өзін бағалау әрекетке сәйкес келмеді"
        ],
        [
          "Данные отчёта и осмотра разошлись.",
          "Report and observation disagree.",
          "Айтқаны мен бақылау сәйкес емес."
        ],
        [
          "Это поддерживает нарушение осознания именно данного дефицита.",
          "This supports impaired awareness of this particular deficit.",
          "Бұл нақ осы бұзылысты аңғарудың нашарлауын қолдайды."
        ]
      ]
    ]
  },
  {
    "key": "leg",
    "correct": 1,
    "title": [
      "Другая конечность",
      "Another limb",
      "Басқа аяқ-қол"
    ],
    "situation": [
      "Пациент отдельно обсуждает шаг при вставании.",
      "He separately discusses his step when rising.",
      "Пациент тұрардағы қадамын бөлек талқылайды."
    ],
    "newData": [
      "Он признаёт слабость левой ноги, но продолжает отрицать слабость левой руки.",
      "He acknowledges left leg weakness but continues to deny left arm weakness.",
      "Сол аяқ әлсіздігін мойындайды, сол қол әлсіздігін әлі мойындамайды."
    ],
    "task": [
      "Что добавляет это различие?",
      "What does this difference add?",
      "Бұл айырма нені қосады?"
    ],
    "mechanism": [
      "Осознание нарушений может различаться между функциями и частями тела у одного человека.",
      "Awareness can differ across functions and body parts within one person.",
      "Бір адамда аңғару қызметке және дене бөлігіне қарай өзгере алады."
    ],
    "options": [
      [
        "1",
        [
          "Нет осознания ни о чём",
          "There is awareness of nothing",
          "Ештеңені аңғармайды"
        ],
        [
          "Проблему ноги он называет сам.",
          "He identifies his leg problem himself.",
          "Аяқ қиындығын өзі атайды."
        ],
        [
          "Сохранный отчёт против глобального вывода.",
          "The preserved report argues against a global account.",
          "Сақталған есеп жалпы тұжырымға қарсы."
        ]
      ],
      [
        "2",
        [
          "Осознание избирательно",
          "Awareness is selective",
          "Аңғару таңдамалы"
        ],
        [
          "Отчёты о руке и ноге различаются.",
          "Arm and leg reports differ.",
          "Қол мен аяқ туралы жауаптары бөлек."
        ],
        [
          "Самооценка не единый переключатель.",
          "Self-assessment is not one all-or-none switch.",
          "Өзін бағалау бір ғана қосқыш емес."
        ]
      ],
      [
        "3",
        [
          "Левая нога обязательно сильнее правой",
          "The left leg must be stronger",
          "Сол аяқ міндетті түрде күштірек"
        ],
        [
          "Признана слабость слева, не превосходство силы.",
          "He reports left weakness, not greater strength.",
          "Сол жақтың күші емес, әлсіздігі айтылды."
        ],
        [
          "Это сравнение касается осознания.",
          "This comparison concerns awareness.",
          "Бұл салыстыру аңғаруға қатысты."
        ]
      ]
    ]
  },
  {
    "key": "vision",
    "correct": 2,
    "title": [
      "Рука принадлежит ему",
      "The arm belongs to him",
      "Қол өзінікі"
    ],
    "situation": [
      "При взгляде на левую руку пациент называет её своей.",
      "When looking at his left arm, he identifies it as his own.",
      "Сол қолына қарап, оны өзінікі деп атайды."
    ],
    "newData": [
      "Его ошибка относится к тому, двигалась ли рука, а не чья она.",
      "The error concerns whether it moved, not whose arm it is.",
      "Қате қолдың кімге тиесілігіне емес, қимылдаған-қимылдамағанына қатысты."
    ],
    "task": [
      "Что здесь сохранено?",
      "What is preserved here?",
      "Мұнда не сақталған?"
    ],
    "mechanism": [
      "Ощущение принадлежности части тела и оценка её работы могут расходиться.",
      "Limb ownership and evaluation of its performance can dissociate.",
      "Қолдың өзінікі екенін сезіну мен оның қызметін бағалау бөлек болуы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Точная оценка подъёма",
          "Accurate lift monitoring",
          "Көтеруді дәл бағалау"
        ],
        [
          "Он по-прежнему ошибается насчёт подъёма.",
          "He still misjudges the lift.",
          "Көтеруді әлі қате бағалайды."
        ],
        [
          "Узнавание руки не исправляет моторный отчёт.",
          "Ownership does not correct the motor report.",
          "Қолды тану моторлық есепті түземейді."
        ]
      ],
      [
        "2",
        [
          "Доказанная нормальность всех видов внимания",
          "All attention is proven normal",
          "Зейіннің барлық түрі қалыпты екені дәлелденді"
        ],
        [
          "Распознавание руки касается одного вопроса.",
          "Ownership addresses one question.",
          "Қолды тану бір сұраққа жауап береді."
        ],
        [
          "Оно не проверяет всё внимание.",
          "It does not assess all attention.",
          "Бұл зейіннің бәрін тексермейді."
        ]
      ],
      [
        "3",
        [
          "Узнавание своей руки",
          "Recognition of his own arm",
          "Өз қолын тану"
        ],
        [
          "Он верно называет принадлежность.",
          "He correctly identifies ownership.",
          "Ол қолдың өзінікі екенін дұрыс айтады."
        ],
        [
          "Это независимое от оценки движения наблюдение.",
          "That is independent of judging movement.",
          "Бұл қимылды бағалаудан бөлек бақылау."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Итог визита",
      "Visit summary",
      "Қаралу қорытындысы"
    ],
    "situation": [
      "В карте есть наблюдения и очаг справа, но нет прямой записи нейронов самоконтроля.",
      "The chart has observations and a right-sided lesion, not direct recordings of monitoring neurons.",
      "Картада бақылау мен оң жақ ошақ бар, өзін бақылау нейрондарының тікелей жазбасы жоқ."
    ],
    "newData": [
      "Расхождение повторилось для руки при сохранном понимании.",
      "The hand mismatch recurred despite preserved comprehension.",
      "Түсіну сақталса да қол туралы сәйкессіздік қайталанды."
    ],
    "task": [
      "Какая формулировка точна?",
      "Which wording is accurate?",
      "Қай тұжырым нақты?"
    ],
    "mechanism": [
      "Избирательное нарушение осознания можно описать без предположений о намеренном поведении или единственном нейронном центре.",
      "Selective impaired awareness can be described without assuming deliberate behavior or one neural centre.",
      "Таңдамалы аңғару бұзылысын әдейі әрекет не бір нейрондық орталық деп болжамай сипаттауға болады."
    ],
    "options": [
      [
        "1",
        [
          "Снижение осознания слабости руки; точный контур не установлен",
          "Reduced awareness of arm weakness; exact circuit uncertain",
          "Қол әлсіздігін аңғару төмендеген; нақты тізбек белгісіз"
        ],
        [
          "Это соответствует повторяемому расхождению.",
          "This matches the recurring mismatch.",
          "Бұл қайталанатын сәйкессіздікке сай."
        ],
        [
          "Фенотип отделён от локализации механизма.",
          "Phenotype is separate from exact mechanism localization.",
          "Фенотип механизмнің нақты орнынан бөлек."
        ]
      ],
      [
        "2",
        [
          "Пациент намеренно вводит в заблуждение",
          "The patient is deliberately misleading",
          "Пациент әдейі жаңылдырады"
        ],
        [
          "Намерение обмануть не измерено.",
          "Intent to deceive is not measured.",
          "Алдау ниеті өлшенбеген."
        ],
        [
          "Нельзя выводить мотив из ошибки самооценки.",
          "A reporting error does not establish motive.",
          "Өзін бағалау қатесі ниетті дәлелдемейді."
        ]
      ],
      [
        "3",
        [
          "Найден единственный центр осознания",
          "One centre of awareness was found",
          "Аңғарудың бір орталығы табылды"
        ],
        [
          "Карта не выделяет конкретный контур.",
          "The chart does not isolate a circuit.",
          "Карта нақты тізбекті бөлмейді."
        ],
        [
          "Очаг не доказывает универсальную архитектуру.",
          "One lesion does not prove universal architecture.",
          "Бір ошақ әмбебап құрылымды дәлелдемейді."
        ]
      ]
    ]
  }
] as const;

export function m1R39(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m1R39Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-1-"+m1R39Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
