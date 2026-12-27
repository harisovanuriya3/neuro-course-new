import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m21R29Id = "spoken-written-dissociation";
const rows = [
  {
    "key": "spoken",
    "title": [
      "Устная речь",
      "Spoken language",
      "Ауызша сөйлеу"
    ],
    "data": [
      "Понимание и повторение услышанной речи были нарушены.",
      "Understanding and repeating heard speech were impaired.",
      "Естіген сөзді түсіну мен қайталау бұзылған."
    ],
    "task": [
      "Какие функции оценены?",
      "Which functions were assessed?",
      "Қандай қызметтер бағаланды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Понимание и повторение услышанного.",
          "Auditory comprehension and repetition.",
          "Естігенді түсіну және қайталау."
        ],
        "detail": [
          "Здесь оценивают обработку услышанных слов.",
          "These tasks assess processing of heard words.",
          "Тапсырмалар естілген сөздерді өңдеуді бағалайды."
        ]
      },
      {
        "text": [
          "Только тональный порог.",
          "Pure-tone threshold alone.",
          "Тек таза тон табалдырығы."
        ],
        "detail": [
          "Обнаружение тона не измеряет понимание речи.",
          "Detecting a tone does not measure speech comprehension.",
          "Тонды байқау сөйлеуді түсінуді өлшемейді."
        ]
      },
      {
        "text": [
          "Только чтение.",
          "Reading alone.",
          "Тек оқу."
        ],
        "detail": [
          "В этом наблюдении задания предъявлены на слух.",
          "These observations concern auditory presentation.",
          "Бұл бақылауда тапсырмалар есту арқылы берілген."
        ]
      }
    ]
  },
  {
    "key": "written",
    "title": [
      "Письменная речь",
      "Written language",
      "Жазбаша тіл"
    ],
    "data": [
      "Чтение и письмо были сохранены.",
      "Reading and writing were preserved.",
      "Оқу және жазу сақталған."
    ],
    "task": [
      "Какой контраст полезен для локализации функции?",
      "Which contrast helps identify the functional level?",
      "Қай салыстыру қызмет деңгейін ажыратуға көмектеседі?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Все языковые процессы одинаково нарушены.",
          "All language processes are equally impaired.",
          "Барлық тілдік үдеріс бірдей бұзылған."
        ],
        "detail": [
          "Сохранённые письменные функции не согласуются с общим выпадением языка.",
          "Preserved written functions do not fit a global language loss.",
          "Жазбаша қызметтің сақталуы тілдің жалпы жоғалуына сай емес."
        ]
      },
      {
        "text": [
          "Слуховое понимание хуже при сохранном чтении.",
          "Auditory comprehension is impaired despite preserved reading.",
          "Оқу сақталғанымен естігенді түсіну бұзылған."
        ],
        "detail": [
          "Расхождение предполагает зависимость дефицита от способа предъявления.",
          "The dissociation suggests a deficit that depends on input modality.",
          "Сәйкессіздік бұзылыс енгізу тәсіліне тәуелді екенін көрсетеді."
        ]
      },
      {
        "text": [
          "Утрачено только письмо.",
          "Only writing is lost.",
          "Тек жазу жоғалған."
        ],
        "detail": [
          "Письмо описано как сохранное.",
          "Writing was reported as preserved.",
          "Жазу сақталған деп сипатталған."
        ]
      }
    ]
  },
  {
    "key": "voice",
    "title": [
      "Самостоятельная речь",
      "Spontaneous speech",
      "Өздігінен сөйлеу"
    ],
    "data": [
      "Некоторые компоненты спонтанной речи сохранялись.",
      "Some aspects of spontaneous speech were preserved.",
      "Өздігінен сөйлеудің кейбір құрамдастары сақталған."
    ],
    "task": [
      "Что этот факт говорит о повторении?",
      "How does this finding bear on repetition?",
      "Бұл дерек қайталау туралы не айтады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Повторение обязательно нормально.",
          "Repetition must be normal.",
          "Қайталау міндетті түрде қалыпты."
        ],
        "detail": [
          "Самостоятельная речь и повторение требуют разных входных сигналов.",
          "Spontaneous speech and repetition rely on different input demands.",
          "Өздігінен сөйлеу мен қайталауға әртүрлі кіріс қажет."
        ]
      },
      {
        "text": [
          "Голос полностью утрачен.",
          "Voice is completely lost.",
          "Дауыс толық жоғалған."
        ],
        "detail": [
          "Часть самостоятельной речи сохранилась.",
          "Some spontaneous speech remained.",
          "Өздігінен сөйлеу ішінара сақталған."
        ]
      },
      {
        "text": [
          "Сохранная продукция не гарантирует повторения услышанного.",
          "Preserved production does not guarantee repetition of heard speech.",
          "Сөйлеуді өндірудің сақталуы естігенді қайталауға кепіл емес."
        ],
        "detail": [
          "Для повторения нужно распознать поступившую звуковую последовательность.",
          "Repetition requires processing the incoming sound sequence.",
          "Қайталау үшін келіп түскен дыбыс тізбегін өңдеу қажет."
        ]
      }
    ]
  },
  {
    "key": "nonverbal",
    "title": [
      "Неречевые звуки",
      "Non-speech sounds",
      "Сөйлеуге жатпайтын дыбыстар"
    ],
    "data": [
      "В отчёте также описано нарушение узнавания бытовых звуков и музыки.",
      "The report also describes difficulty recognizing environmental sounds and music.",
      "Есепте тұрмыс дыбыстары мен музыканы тану да бұзылғаны жазылған."
    ],
    "task": [
      "Можно ли считать дефицит исключительно речевым?",
      "Can the deficit be called speech-only?",
      "Бұзылысты тек сөйлеуге тән деуге бола ма?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Нет, описано и неречевое нарушение.",
          "No, a non-speech deficit was also reported.",
          "Жоқ, сөйлеуге жатпайтын дыбыстар да бұзылған."
        ],
        "detail": [
          "Случай не является чистой изоляцией речевого дефицита.",
          "The case is not a perfectly isolated speech deficit.",
          "Бұл жағдайда бұзылыс тек сөйлеумен шектелмейді."
        ]
      },
      {
        "text": [
          "Да, музыка узнавалась нормально.",
          "Yes, music recognition was normal.",
          "Иә, музыка қалыпты танылған."
        ],
        "detail": [
          "Отчёт прямо описывает трудности узнавания музыки.",
          "The report explicitly describes impaired music recognition.",
          "Есеп музыканы тану қиындығын нақты сипаттайды."
        ]
      },
      {
        "text": [
          "Это доказывает полную глухоту.",
          "This proves total deafness.",
          "Бұл толық саңыраулықты дәлелдейді."
        ],
        "detail": [
          "Узнавание звука и его обнаружение — не одно и то же.",
          "Sound recognition and sound detection are different.",
          "Дыбысты тану мен байқау бірдей емес."
        ]
      }
    ]
  },
  {
    "key": "lesion",
    "title": [
      "Анатомия",
      "Anatomy",
      "Анатомия"
    ],
    "data": [
      "Авторы описали двусторонние инфаркты в области латеральных борозд.",
      "The authors describe bilateral infarcts in the Sylvian regions.",
      "Авторлар латералды жүлгелер аймағындағы екіжақты инфаркттарды сипаттаған."
    ],
    "task": [
      "Как связать анатомию и поведение?",
      "How should anatomy and behavior be linked?",
      "Анатомия мен мінез-құлықты қалай байланыстыруға болады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Это измерение функции улитки.",
          "This measures cochlear function.",
          "Бұл ұлу қызметінің өлшемі."
        ],
        "detail": [
          "Корковые очаги не измеряют работу наружных волосковых клеток.",
          "Cortical lesions do not measure outer hair cell function.",
          "Қыртыстық ошақтар сыртқы түкті жасушалардың қызметін өлшемейді."
        ]
      },
      {
        "text": [
          "Центральные повреждения согласуются с нарушением слухового распознавания.",
          "Central lesions fit impaired auditory recognition.",
          "Орталық зақым естіп тану бұзылысына сай."
        ],
        "detail": [
          "Экспериментальная диссоциация и центральные очаги поддерживают сетевую интерпретацию.",
          "The behavioral dissociation and central lesions support a network interpretation.",
          "Мінез-құлық айырмасы мен орталық ошақтар желілік түсіндірмені қолдайды."
        ]
      },
      {
        "text": [
          "Место каждой отдельной операции доказано.",
          "Each individual computation is precisely localized.",
          "Әр операцияның нақты орны дәлелденді."
        ],
        "detail": [
          "Один случай не разделяет все компоненты сети.",
          "One case cannot isolate every network component.",
          "Бір жағдай желінің барлық бөлігін ажыратпайды."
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
      "В одном наблюдении сочетались нарушения восприятия услышанной речи и сохранность чтения и письма.",
      "In this case, impaired spoken-language comprehension coexisted with preserved reading and writing.",
      "Бір жағдайда естілген сөзді түсіну бұзылып, оқу мен жазу сақталған."
    ],
    "task": [
      "Что можно сказать без обобщения на других людей?",
      "What can be said without generalizing to other people?",
      "Басқа адамдарға жалпыламай не айтуға болады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Любое поражение височной коры даёт этот рисунок.",
          "Any temporal lesion causes this pattern.",
          "Кез келген самай зақымы осы үлгіні береді."
        ],
        "detail": [
          "Один случай не определяет исход всех очагов.",
          "One case cannot predict all lesion outcomes.",
          "Бір жағдай барлық ошақтың нәтижесін болжамайды."
        ]
      },
      {
        "text": [
          "Сохранное чтение исключает слуховой дефицит.",
          "Preserved reading excludes an auditory deficit.",
          "Оқу сақталса, есту бұзылысы болмайды."
        ],
        "detail": [
          "Чтение проверяет зрительный, а не слуховой вход.",
          "Reading probes visual, not auditory input.",
          "Оқу есту емес, көру кірісін тексереді."
        ]
      },
      {
        "text": [
          "Этот случай иллюстрирует частичную независимость входов.",
          "This case illustrates partial independence of input modalities.",
          "Бұл жағдай енгізу тәсілдерінің ішінара тәуелсіздігін көрсетеді."
        ],
        "detail": [
          "Результаты двух способов предъявления можно сопоставлять, но нельзя считать взаимозаменяемыми.",
          "The modalities can be compared but are not interchangeable.",
          "Екі тәсілді салыстыруға болады, бірақ олар бірін-бірі алмастырмайды."
        ]
      }
    ]
  }
];
export function m21R29(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["В опубликованном случае описаны результаты нескольких языковых и слуховых заданий.","A published case reports several language and hearing tasks.","Жарияланған жағдайда бірнеше тілдік және есту тапсырмасының нәтижелері берілген."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m21R29Id;
 return {id,moduleId:21,title:["Два способа предъявления","Two ways of presenting language","Тілді ұсынудың екі тәсілі"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"I Can Hear the Noise, But Not the Voice: A Case of Bilateral Sylvian Fissure Infarct (2011)",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3357567/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-21-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
