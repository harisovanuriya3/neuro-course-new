import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m19R31Id = "forearm-sensory-profile";
const rows = [
  {
    "key": "touch",
    "title": [
      "Прикосновение и боль",
      "Touch and pain",
      "Жанасу және ауырсыну"
    ],
    "data": [
      "Справа на предплечье и кисти снижены прикосновение и боль.",
      "Touch and pain were reduced in the right forearm and hand.",
      "Оң білек пен қол басында жанасу мен ауырсыну сезімі төмендеген."
    ],
    "task": [
      "Какая зона описана?",
      "Which region is described?",
      "Қай аймақ сипатталған?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Правые предплечье и кисть.",
          "Right forearm and hand.",
          "Оң білек пен қол басы."
        ],
        "detail": [
          "Обе сниженные модальности указаны для правой руки.",
          "Both affected modalities are reported in the right arm region.",
          "Екі төмендеген модальдық та оң қол аймағында."
        ]
      },
      {
        "text": [
          "Левая кисть.",
          "Left hand.",
          "Сол қол басы."
        ],
        "detail": [
          "В описании указана правая сторона.",
          "The report specifies the right side.",
          "Есепте оң жақ көрсетілген."
        ]
      },
      {
        "text": [
          "Обе ноги.",
          "Both legs.",
          "Екі аяқ."
        ],
        "detail": [
          "Описанная зона находится на верхней конечности.",
          "The described region is in the upper limb.",
          "Сипатталған аймақ қолда орналасқан."
        ]
      }
    ]
  },
  {
    "key": "position",
    "title": [
      "Положение и вибрация",
      "Position and vibration",
      "Қалып пен діріл"
    ],
    "data": [
      "Чувство положения сустава и вибрация сохранены.",
      "Joint position and vibration sense were preserved.",
      "Буын қалпын және дірілді сезу сақталған."
    ],
    "task": [
      "Что показывает сопоставление?",
      "What does the comparison show?",
      "Салыстыру нені көрсетеді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Все ощущения одинаково снижены.",
          "All sensations are equally reduced.",
          "Барлық сезім бірдей төмен."
        ],
        "detail": [
          "Результаты позиционной и вибрационной проб сохранны.",
          "Position and vibration results are preserved.",
          "Қалып пен діріл сынамаларының нәтижелері сақталған."
        ]
      },
      {
        "text": [
          "Некоторые модальности сохранены при снижении прикосновения.",
          "Some modalities are spared despite reduced touch.",
          "Жанасу төмендесе де, кейбір модальдықтар сақталған."
        ],
        "detail": [
          "Один участок может показать различный результат в разных сенсорных пробах.",
          "One region can yield different outcomes across sensory tests.",
          "Бір аймақта әртүрлі сезім сынамалары бөлек нәтиже беруі мүмкін."
        ]
      },
      {
        "text": [
          "Измерена только боль.",
          "Only pain was assessed.",
          "Тек ауырсыну бағаланған."
        ],
        "detail": [
          "В отчёте отдельно описаны и кожные, и глубокие ощущения.",
          "The report distinguishes cutaneous and deep sensations.",
          "Есеп терілік және терең сезімдерді бөлек сипаттайды."
        ]
      }
    ]
  },
  {
    "key": "symbols",
    "title": [
      "Различение",
      "Discrimination",
      "Ажырату"
    ],
    "data": [
      "Двухточечное различение и графестезия были сохранены.",
      "Two-point discrimination and graphesthesia were preserved.",
      "Екі нүктені ажырату мен графестезия сақталған."
    ],
    "task": [
      "Отменяют ли эти результаты снижение прикосновения?",
      "Do these findings negate reduced touch?",
      "Бұл нәтижелер жанасудың төмендеуін жоққа шығара ма?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Да, все пробы взаимозаменяемы.",
          "Yes, all tests are interchangeable.",
          "Иә, барлық сынама бірін-бірі алмастырады."
        ],
        "detail": [
          "Распознавание рисунка и простое ощущение прикосновения не эквивалентны.",
          "Pattern recognition and simple touch sensation are not equivalent.",
          "Үлгіні тану мен қарапайым жанасуды сезу бірдей емес."
        ]
      },
      {
        "text": [
          "Да, этим доказана целостность всей коры.",
          "Yes, this proves the whole cortex is intact.",
          "Иә, бұл бүкіл қыртыс бүтіндігін дәлелдейді."
        ],
        "detail": [
          "Две сенсорные задачи не проверяют всю кору.",
          "Two sensory tasks do not test the entire cortex.",
          "Екі сезім тапсырмасы бүкіл қыртысты тексермейді."
        ]
      },
      {
        "text": [
          "Нет, сохранены отдельные задачи различения.",
          "No, specific discrimination tasks are spared.",
          "Жоқ, кейбір ажырату тапсырмалары сақталған."
        ],
        "detail": [
          "Сохранность этих задач не отменяет отдельно описанное снижение прикосновения.",
          "Preservation of these tasks does not erase separately documented touch loss.",
          "Бұл тапсырмалардың сақталуы бөлек сипатталған жанасу төмендеуін жоққа шығармайды."
        ]
      }
    ]
  },
  {
    "key": "strength",
    "title": [
      "Движение",
      "Movement",
      "Қимыл"
    ],
    "data": [
      "Авторы не выявили двигательной слабости.",
      "The authors found no motor weakness.",
      "Авторлар қимыл әлсіздігін анықтамаған."
    ],
    "task": [
      "Как связать эти данные с картой ощущений?",
      "How does this relate to the sensory map?",
      "Бұл сезім картасымен қалай байланысты?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Сенсорный дефицит описан без слабости.",
          "Sensory impairment was reported without weakness.",
          "Сезім бұзылысы әлсіздіксіз сипатталған."
        ],
        "detail": [
          "Двигательная и сенсорная функции оценены независимо.",
          "Motor and sensory functions were assessed independently.",
          "Қимыл және сезім қызметтері бөлек бағаланған."
        ]
      },
      {
        "text": [
          "Нормальная сила исключает нарушение ощущения.",
          "Normal strength excludes sensory impairment.",
          "Қалыпты күш сезім бұзылысын жоққа шығарады."
        ],
        "detail": [
          "Нормальная сила может сочетаться со снижением чувствительности.",
          "Normal strength can coexist with reduced sensation.",
          "Қалыпты күш сезімнің төмендеуімен қатар болуы мүмкін."
        ]
      },
      {
        "text": [
          "Слабость объяснила сенсорный рисунок.",
          "Weakness explained the sensory pattern.",
          "Әлсіздік сезім үлгісін түсіндірді."
        ],
        "detail": [
          "Отчёт не выявил моторного дефицита для такого объяснения.",
          "The report found no weakness to support this explanation.",
          "Есеп мұндай түсіндірмені қолдайтын әлсіздікті анықтамаған."
        ]
      }
    ]
  },
  {
    "key": "image",
    "title": [
      "МРТ",
      "MRI",
      "МРТ"
    ],
    "data": [
      "Диффузионная МРТ выявила повышенный сигнал в задней части левой постцентральной извилины.",
      "Diffusion-weighted MRI showed increased signal in the posterior left postcentral gyrus.",
      "Диффузиялық МРТ сол постцентралдық иірімнің артқы бөлігінде жоғары сигнал көрсетті."
    ],
    "task": [
      "Как соотносятся стороны?",
      "How do the sides relate?",
      "Жақтар қалай сәйкеседі?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Они совпадают.",
          "They are the same.",
          "Олар бірдей."
        ],
        "detail": [
          "Отчёт описывает противоположные стороны.",
          "The report describes opposite sides.",
          "Есепте қарама-қарсы жақтар сипатталған."
        ]
      },
      {
        "text": [
          "Находка слева, сенсорный дефицит справа.",
          "The finding is left-sided and sensory loss right-sided.",
          "Өзгеріс сол жақта, сезім бұзылысы оң жақта."
        ],
        "detail": [
          "Это согласуется с контралатеральным представительством тела.",
          "This fits contralateral body representation.",
          "Бұл дененің қарама-қарсы жақта бейнеленуіне сай."
        ]
      },
      {
        "text": [
          "Находка справа в спинном мозге.",
          "The finding is in the right spinal cord.",
          "Өзгеріс жұлынның оң жағында."
        ],
        "detail": [
          "Локализация описана в коре головного мозга.",
          "The reported site is in cerebral cortex.",
          "Өзгеріс ми қыртысында сипатталған."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Вывод",
      "Conclusion",
      "Қорытынды"
    ],
    "data": [
      "В одном случае постцентральный очаг сочетался с диссоциацией сенсорных модальностей.",
      "One case showed a postcentral lesion alongside a sensory modality dissociation.",
      "Бір жағдайда постцентралдық ошақ пен сезім модальдықтарының айырмасы қатар байқалды."
    ],
    "task": [
      "Чего эти данные не устанавливают?",
      "What do these data not establish?",
      "Бұл деректер нені анықтамайды?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Что положение сустава было сохранено.",
          "That position sense was spared.",
          "Буын қалпын сезудің сақталғанын."
        ],
        "detail": [
          "Сохранность позиции прямо сообщается в клинической части.",
          "Spared position sense is directly reported in the clinical examination.",
          "Қалып сезімінің сақталуы клиникалық тексеруде нақты берілген."
        ]
      },
      {
        "text": [
          "Что прикосновение было снижено.",
          "That touch was reduced.",
          "Жанасудың төмендегенін."
        ],
        "detail": [
          "Именно снижение прикосновения зарегистрировано для кисти и предплечья.",
          "Reduced touch is documented for hand and forearm.",
          "Қол басы мен білекте жанасу төмендегені тіркелген."
        ]
      },
      {
        "text": [
          "Точную микроскопическую границу сенсорных полей.",
          "The exact microscopic boundaries of sensory fields.",
          "Сезім өрістерінің нақты микроскопиялық шекарасын."
        ],
        "detail": [
          "Клиническая МРТ и один осмотр не картируют микроструктуру коры.",
          "Clinical MRI and one examination do not map cortical microstructure.",
          "Клиникалық МРТ мен бір тексеру қыртыс микроқұрылымын картаға түсірмейді."
        ]
      }
    ]
  }
];
export function m19R31(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Учебный разбор опубликованного сенсорного осмотра.","Teaching review of a published sensory examination.","Жарияланған сезім тексеруінің оқу талдауы."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m19R31Id;
 return {id,moduleId:19,title:["Ощущения в руке","Sensation in one arm","Қолдағы сезімдер"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Tsukui et al. Postcentral gyrus infarction with spared proprioceptive sensation (2020)",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7479268/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-19-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
