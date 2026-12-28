import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m23R36Id = "words-and-meaning-course";
const rows = [
  {
    "key": "baseline",
    "title": [
      "Первая оценка",
      "Initial assessment",
      "Алғашқы бағалау"
    ],
    "data": [
      "При первой оценке стандартные нейропсихологические показатели были нормальными.",
      "Standard neuropsychological measures were initially normal.",
      "Алғашқы стандартты нейропсихологиялық көрсеткіштер қалыпты болған."
    ],
    "task": [
      "Что можно заключить?",
      "What can be concluded?",
      "Қандай қорытынды жасауға болады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Конкретные пробы не выявили отклонений.",
          "The specific tests detected no abnormalities.",
          "Нақты сынамалар ауытқу анықтамаған."
        ],
        "detail": [
          "Это вывод о первой оценке, а не обо всём периоде.",
          "This describes the initial assessment, not the entire course.",
          "Бұл бүкіл барысты емес, алғашқы бағалауды сипаттайды."
        ]
      },
      {
        "text": [
          "Любое нарушение исключено навсегда.",
          "All impairment is permanently excluded.",
          "Кез келген бұзылыс мәңгі жоққа шығарылған."
        ],
        "detail": [
          "Одна оценка не предсказывает динамику.",
          "One assessment cannot predict the course.",
          "Бір бағалау кейінгі барысты болжамайды."
        ]
      },
      {
        "text": [
          "Жалоба сама установила диагноз.",
          "The complaint established the diagnosis.",
          "Шағым диагнозды өзі анықтады."
        ],
        "detail": [
          "Общая жалоба не определяет затронутую функцию.",
          "A general complaint does not identify the affected function.",
          "Жалпы шағым зақымданған қызметті анықтамайды."
        ]
      }
    ]
  },
  {
    "key": "naming",
    "title": [
      "Поиск названия",
      "Finding a name",
      "Атауды табу"
    ],
    "data": [
      "Позднее развилась выраженная аномия.",
      "Marked anomia developed later.",
      "Кейін айқын аномия дамыған."
    ],
    "task": [
      "Какое затруднение описано?",
      "What difficulty is described?",
      "Қандай қиындық сипатталған?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Обнаружение звука.",
          "Sound detection.",
          "Дыбысты байқау."
        ],
        "detail": [
          "Аномия не измеряет слуховой порог.",
          "Anomia does not measure auditory threshold.",
          "Аномия есту табалдырығын өлшемейді."
        ]
      },
      {
        "text": [
          "Подбор названия.",
          "Retrieval of a name.",
          "Атауды табу."
        ],
        "detail": [
          "Аномия описывает затруднённое называние.",
          "Anomia describes impaired naming.",
          "Аномия атаудағы қиындықты білдіреді."
        ]
      },
      {
        "text": [
          "Сохранение равновесия.",
          "Maintaining balance.",
          "Тепе-теңдікті сақтау."
        ],
        "detail": [
          "Языковое наблюдение не является постуральной пробой.",
          "A naming finding is not a postural test.",
          "Тілдік бақылау дене қалпының сынамасы емес."
        ]
      }
    ]
  },
  {
    "key": "meaning",
    "title": [
      "Значение слова",
      "Word meaning",
      "Сөз мағынасы"
    ],
    "data": [
      "Авторы отмечали утрату значения слов наряду с аномией.",
      "The authors noted loss of word meaning in addition to anomia.",
      "Авторлар аномиямен қатар сөз мағынасының жоғалғанын байқаған."
    ],
    "task": [
      "Что добавляет эта находка?",
      "What does this finding add?",
      "Бұл нәтиже не қосады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Все значения сохранены.",
          "All meanings are preserved.",
          "Барлық мағына сақталған."
        ],
        "detail": [
          "Отчёт прямо сообщает об утрате значения.",
          "The report explicitly documents loss of meaning.",
          "Есеп мағынаның жоғалуын нақты сипаттайды."
        ]
      },
      {
        "text": [
          "Нарушены только артикуляционные движения.",
          "Only articulation is impaired.",
          "Тек артикуляциялық қимыл бұзылған."
        ],
        "detail": [
          "Движения речи и понимание значения относятся к разным уровням.",
          "Speech movements and semantic comprehension are distinct.",
          "Сөйлеу қимылы мен мағынаны түсіну бөлек деңгейлер."
        ]
      },
      {
        "text": [
          "Нарушено и знание значения слова.",
          "Word-meaning knowledge is impaired too.",
          "Сөз мағынасын білу де бұзылған."
        ],
        "detail": [
          "Находка выходит за пределы одного затруднения называния.",
          "The finding extends beyond name retrieval alone.",
          "Нәтиже бір ғана атау қиындығынан кең."
        ]
      }
    ]
  },
  {
    "key": "imaging",
    "title": [
      "Динамика МРТ",
      "MRI over time",
      "МРТ динамикасы"
    ],
    "data": [
      "Ранняя слабо выраженная атрофия левой передней височной области при наблюдении усилилась.",
      "Subtle early left anterior temporal atrophy progressed during follow-up.",
      "Сол алдыңғы самай аймағының бастапқы жеңіл атрофиясы бақылау кезінде үдеген."
    ],
    "task": [
      "Что добавляет ряд МРТ?",
      "What does serial MRI add?",
      "МРТ қатары не қосады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Анатомическую картину изменений во времени.",
          "An anatomical picture of change over time.",
          "Уақыт бойынша анатомиялық өзгеріс көрінісін."
        ],
        "detail": [
          "Повторные снимки показали прогрессирование атрофии.",
          "Repeat scans showed progression of atrophy.",
          "Қайталама МРТ атрофияның үдегенін көрсетті."
        ]
      },
      {
        "text": [
          "Точный объём словаря.",
          "Exact vocabulary size.",
          "Сөздік қордың дәл көлемін."
        ],
        "detail": [
          "Словарь оценивают заданиями, не размером структуры на МРТ.",
          "Vocabulary is assessed with tasks, not structural size on MRI.",
          "Сөздік қор МРТ өлшемімен емес, тапсырмамен бағаланады."
        ]
      },
      {
        "text": [
          "Доказательство клеточной причины.",
          "Proof of a cellular cause.",
          "Жасушалық себептің дәлелін."
        ],
        "detail": [
          "Структурная МРТ не заменяет гистологию.",
          "Structural MRI does not substitute for histology.",
          "Құрылымдық МРТ гистологияны алмастырмайды."
        ]
      }
    ]
  },
  {
    "key": "event",
    "title": [
      "Позднее наблюдение",
      "Later observation",
      "Кейінгі бақылау"
    ],
    "data": [
      "Позже авторы также описали нарушение памяти на новые события.",
      "Later, the authors also described impaired memory for new events.",
      "Кейін авторлар жаңа оқиғаларды есте сақтау бұзылысын да сипаттаған."
    ],
    "task": [
      "Как соотнести эти данные со значением слов?",
      "How does this relate to word-meaning loss?",
      "Бұл сөз мағынасының жоғалуымен қалай байланысты?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Это одна и та же операция.",
          "They are the same operation.",
          "Бұл бір амал."
        ],
        "detail": [
          "Фиксация события отличается от знания значения слова.",
          "Recording a new event differs from knowing word meaning.",
          "Жаңа оқиғаны сақтау сөз мағынасын білуден бөлек."
        ]
      },
      {
        "text": [
          "Обе функции могут быть нарушены на разных этапах.",
          "Both functions can be impaired at different times.",
          "Екі қызмет әртүрлі кезеңде бұзылуы мүмкін."
        ],
        "detail": [
          "Поздняя трудность запоминания не отменяет более раннюю потерю значения.",
          "Later difficulty learning does not negate earlier semantic loss.",
          "Кейінгі есте сақтау қиындығы ертеректегі мағына жоғалуын жоққа шығармайды."
        ]
      },
      {
        "text": [
          "Память на события не обсуждалась.",
          "Event memory was not discussed.",
          "Оқиға жады талқыланбаған."
        ],
        "detail": [
          "Более позднее антероградное нарушение явно указано в отчёте.",
          "The report explicitly describes later anterograde impairment.",
          "Есепте кейінгі антероградтық бұзылыс нақты сипатталған."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница вывода",
      "Limits of inference",
      "Қорытынды шегі"
    ],
    "data": [
      "В наблюдении сочетаются языковая динамика и изменения передних височных областей.",
      "The case pairs progressive language changes with anterior temporal changes.",
      "Жағдайда үдемелі тіл өзгерістері алдыңғы самай өзгерістерімен қатар байқалған."
    ],
    "task": [
      "Как ограничить вывод?",
      "How should the conclusion be bounded?",
      "Қорытындыны қалай шектейміз?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Все жалобы на память имеют эту причину.",
          "All memory complaints have this cause.",
          "Жад шағымдарының бәрінің себебі осы."
        ],
        "detail": [
          "Один случай не объясняет других пациентов.",
          "One observation cannot explain other patients.",
          "Бір бақылау басқа пациенттерді түсіндірмейді."
        ]
      },
      {
        "text": [
          "Установлен единственный центр всех слов.",
          "One center for all words is proven.",
          "Барлық сөздің жалғыз орталығы дәлелденді."
        ],
        "detail": [
          "Анатомическое совпадение не картирует целую языковую сеть.",
          "Anatomical correlation does not map the entire language network.",
          "Анатомиялық сәйкестік бүкіл тіл желісін картаға түсірмейді."
        ]
      },
      {
        "text": [
          "Память о событиях и знание значений нужно различать.",
          "Event memory and knowledge of meanings should be distinguished.",
          "Оқиға жады мен мағыналық білімді ажырату қажет."
        ],
        "detail": [
          "Широкая жалоба на память может относиться к разным когнитивным функциям.",
          "A general memory complaint can involve different cognitive functions.",
          "Жад туралы жалпы шағым әртүрлі когнитивтік қызметке қатысты болуы мүмкін."
        ]
      }
    ]
  }
];
export function m23R36(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациентку беспокоили изменения памяти. В опубликованном случае наблюдение продолжалось несколько лет.","The patient was concerned about changes in memory. The published case was followed over several years.","Пациентті жадтағы өзгерістер алаңдатқан. Жарияланған бақылау бірнеше жыл жалғасқан."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m23R36Id;
 return {id,moduleId:23,title:["Слова в разговоре","Words in conversation","Әңгімедегі сөздер"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Very Early Semantic Dementia With Progressive Left≫Right Temporal Lobe Atrophy (2008), PMC2902001",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2902001/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-23-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
