import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m13R40Id = "gait-between-spells";
const rows = [
  {
    "key": "history",
    "title": [
      "Ход жалоб",
      "Symptom course",
      "Шағым барысы"
    ],
    "data": [
      "В начале истории периоды головокружения возникали без других отмеченных симптомов.",
      "Early episodes involved vertigo without other reported symptoms.",
      "Алғашқы эпизодтарда бас айналу басқа сипатталған белгілерсіз болған."
    ],
    "task": [
      "Как читать этот ранний этап?",
      "How should the early stage be understood?",
      "Ерте кезеңді қалай түсінеміз?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Как часть изменявшейся истории.",
          "As one part of an evolving history.",
          "Өзгерген анамнездің бір бөлігі ретінде."
        ],
        "detail": [
          "Набор признаков нужно сравнить с последующими приступами.",
          "The symptom pattern should be compared with later spells.",
          "Белгілер үлгісін кейінгі ұстамалармен салыстыру қажет."
        ]
      },
      {
        "text": [
          "Как доказательство неизменного профиля.",
          "As proof of unchanging features.",
          "Белгілер өзгермегенінің дәлелі ретінде."
        ],
        "detail": [
          "Поздние приступы описаны с дополнительными симптомами.",
          "Later spells included additional symptoms.",
          "Кейінгі эпизодтарда қосымша белгілер сипатталған."
        ]
      },
      {
        "text": [
          "Как диагноз периферического поражения.",
          "As diagnosis of a peripheral lesion.",
          "Шеткі зақым диагнозы ретінде."
        ],
        "detail": [
          "Один неспецифический симптом не локализует механизм.",
          "A single nonspecific symptom does not localize the disturbance.",
          "Бір арнайы емес белгі механизм орнын анықтамайды."
        ]
      }
    ]
  },
  {
    "key": "spell",
    "title": [
      "В приступе",
      "During a spell",
      "Ұстама кезінде"
    ],
    "data": [
      "Поздние приступы включали двоение, головокружение и неустойчивость; типичные описанные эпизоды длились 2–8 часов.",
      "Later spells included diplopia, vertigo, and gait instability; the described episodes lasted 2–8 hours.",
      "Кейінгі ұстамаларда қос көріну, бас айналу, жүріс тұрақсыздығы болған; сипатталған эпизодтар 2–8 сағатқа созылған."
    ],
    "task": [
      "Какой признак структуры анамнеза важен?",
      "What feature of the history matters?",
      "Анамнездің қай белгісі маңызды?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Один симптом постоянен с детства.",
          "One symptom is continuously present from childhood.",
          "Бір белгі бала кезден тұрақты."
        ],
        "detail": [
          "История описывает отдельные периоды, не неизменное состояние.",
          "The history describes distinct spells, not a fixed illness state.",
          "Анамнез тұрақты күйді емес, бөлек эпизодтарды сипаттайды."
        ]
      },
      {
        "text": [
          "Несколько симптомов повторяются в ограниченных по времени эпизодах.",
          "Several symptoms recur in time-limited episodes.",
          "Бірнеше белгі мерзімі шектеулі эпизодтарда қайталанады."
        ],
        "detail": [
          "Сочетание и длительность помогают выделить приступообразный профиль.",
          "The cluster and duration define an episodic pattern.",
          "Белгілер жиынтығы мен ұзақтығы ұстамалы үлгіні анықтауға көмектеседі."
        ]
      },
      {
        "text": [
          "Приступы длились лишь секунды.",
          "Spells lasted only seconds.",
          "Ұстамалар тек секундтарға созылған."
        ],
        "detail": [
          "Авторы сообщают часы, а не секунды.",
          "The report gives hours rather than seconds.",
          "Есеп секунд емес, сағат көрсетеді."
        ]
      }
    ]
  },
  {
    "key": "between",
    "title": [
      "Между приступами",
      "Between spells",
      "Ұстамалар арасында"
    ],
    "data": [
      "Между приступами пациент возвращался к обычному состоянию, кроме лёгкого сохраняющегося двоения.",
      "Between spells he returned to baseline except for persistent mild diplopia.",
      "Ұстамалар арасында жеңіл қос көріну қалып, басқа күйі бастапқы деңгейге қайтқан."
    ],
    "task": [
      "Что позволяет это уточнить?",
      "What does this clarify?",
      "Бұл нені нақтылайды?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Двоение полностью исчезало.",
          "Diplopia resolved entirely.",
          "Қос көріну толық жоғалған."
        ],
        "detail": [
          "Лёгкое двоение оставалось.",
          "Mild diplopia remained.",
          "Жеңіл қос көріну сақталған."
        ]
      },
      {
        "text": [
          "Все симптомы сохранялись одинаково.",
          "Every symptom persisted equally.",
          "Барлық белгі бірдей сақталған."
        ],
        "detail": [
          "Большая часть проявлений проходила.",
          "Most manifestations resolved.",
          "Белгілердің көбі басылған."
        ]
      },
      {
        "text": [
          "Межприступное состояние отличается от приступа, но не полностью бессимптомно.",
          "The interictal state differs from the spell but is not entirely symptom-free.",
          "Ұстамалар арасындағы күй ұстамадан өзгеше, бірақ толық белгісіз емес."
        ],
        "detail": [
          "Раздельный учёт двух состояний сохраняет важное исключение из восстановления.",
          "Separating the two states captures the important exception to recovery.",
          "Екі күйді бөлек қарау қалпына келудегі маңызды ерекшелікті сақтайды."
        ]
      }
    ]
  },
  {
    "key": "speech",
    "title": [
      "Речь во время эпизода",
      "Speech during a spell",
      "Эпизодтағы сөйлеу"
    ],
    "data": [
      "Дизартрия присоединилась к более поздним приступам.",
      "Dysarthria appeared during later spells.",
      "Кейінгі ұстамаларда дизартрия қосылған."
    ],
    "task": [
      "Как описать её место в истории?",
      "How does it fit the history?",
      "Бұл анамнезге қалай сәйкеседі?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Дополнительный признак поздних приступов.",
          "An additional feature of later spells.",
          "Кейінгі ұстамалардың қосымша белгісі."
        ],
        "detail": [
          "Она расширила профиль приступов наряду с двигательными и глазодвигательными трудностями.",
          "It added to the later motor and ocular symptoms.",
          "Ол кейінгі қимыл мен көз қимылы белгілерін толықтырды."
        ]
      },
      {
        "text": [
          "Исходный единственный симптом.",
          "The sole initial symptom.",
          "Алғашқы жалғыз белгі."
        ],
        "detail": [
          "Первоначально описано изолированное головокружение.",
          "Initially the report describes isolated vertigo.",
          "Алғашында тек бас айналу сипатталған."
        ]
      },
      {
        "text": [
          "Доказательство утраты понимания слов.",
          "Proof of lost word comprehension.",
          "Сөз түсінудің жоғалғанының дәлелі."
        ],
        "detail": [
          "Дизартрия касается произнесения, не автоматически понимания.",
          "Dysarthria affects articulation, not necessarily comprehension.",
          "Дизартрия дыбыстауға қатысты, түсінудің бұзылуын міндетті көрсетпейді."
        ]
      }
    ]
  },
  {
    "key": "rival",
    "title": [
      "Сопоставление гипотез",
      "Comparing hypotheses",
      "Болжамдарды салыстыру"
    ],
    "data": [
      "За годы наблюдения повторялись сочетания походочной неустойчивости, двоения и дизартрии.",
      "Over years, spells included gait instability, diplopia, and dysarthria.",
      "Бірнеше жыл бойы жүріс тұрақсыздығы, қос көріну мен дизартрия ұстамада қатар байқалған."
    ],
    "task": [
      "Что менее полно объясняет сочетание?",
      "What explains this combination less well?",
      "Бұл үйлесімді не толық түсіндірмейді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Приступообразное нарушение координационной сети.",
          "Episodic dysfunction of a coordination network.",
          "Үйлесім желісінің ұстамалы бұзылысы."
        ],
        "detail": [
          "Координационная сеть связывает походку, взгляд и артикуляцию.",
          "Coordination networks can affect gait, gaze, and articulation.",
          "Үйлесім желісі жүріс, көзқарас пен дыбыстауға әсер етеді."
        ]
      },
      {
        "text": [
          "Только изолированный периферический вестибулярный симптом.",
          "An isolated peripheral vestibular symptom alone.",
          "Тек оқшау шеткі вестибулярлық белгі."
        ],
        "detail": [
          "Одна периферическая жалоба не объясняет весь стереотипный набор.",
          "A peripheral symptom alone does not explain the recurrent cluster.",
          "Бір шеткі белгі қайталанатын үйлесімді толық түсіндірмейді."
        ]
      },
      {
        "text": [
          "Многократные эпизоды с возвращением к исходному уровню.",
          "Repeated spells with return to baseline.",
          "Бастапқы деңгейге қайтатын бірнеше ұстама."
        ],
        "detail": [
          "Приступность соответствует описанному времени проявлений.",
          "An episodic pattern fits the documented time course.",
          "Ұстамалы үлгі сипатталған уақыт барысына сай."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница вывода",
      "Limits",
      "Қорытынды шегі"
    ],
    "data": [
      "Авторы представили один случай эпизодической атаксии второго типа.",
      "The authors presented one case of episodic ataxia type 2.",
      "Авторлар екінші типтегі эпизодтық атаксияның бір жағдайын ұсынған."
    ],
    "task": [
      "Как ограничить вывод?",
      "How should the conclusion be bounded?",
      "Қорытындыны қалай шектеу керек?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Любое повторное головокружение имеет ту же причину.",
          "Any recurring dizziness has the same cause.",
          "Кез келген қайталанатын бас айналудың себебі бірдей."
        ],
        "detail": [
          "Головокружение само по себе не определяет этиологию.",
          "Vertigo alone does not establish etiology.",
          "Бас айналу өздігінен себепті анықтамайды."
        ]
      },
      {
        "text": [
          "Межприступное улучшение исключает неврологическое заболевание.",
          "Interictal improvement excludes neurological disease.",
          "Ұстамалар арасындағы жақсару неврологиялық ауруды жоққа шығарады."
        ],
        "detail": [
          "В этом случае улучшение между приступами было частью профиля.",
          "Here interictal improvement formed part of the syndrome.",
          "Бұл жағдайда ұстамалар арасындағы жақсару профиль бөлігі болды."
        ]
      },
      {
        "text": [
          "Важны сочетание признаков и их ход во времени.",
          "The symptom combination and timing matter.",
          "Белгілер үйлесімі мен уақыттық барысы маңызды."
        ],
        "detail": [
          "Наблюдение иллюстрирует различие между приступом и фоновым состоянием, не давая диагноза другим людям.",
          "The case illustrates spell versus baseline without diagnosing other people.",
          "Жағдай ұстама мен фондық күй айырмасын көрсетеді, басқа адамға диагноз қоймайды."
        ]
      }
    ]
  }
];
export function m13R40(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациента беспокоили всё более частые приступы неустойчивости, двоения и головокружения; история началась ещё в подростковом возрасте.","The patient sought care for increasingly frequent spells of unsteadiness, double vision and vertigo dating back to adolescence.","Пациентті жасөспірім кезінен басталған, жиілей түскен теңселу, қос көріну және бас айналу ұстамалары мазалаған."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m13R40Id;
 return {id,moduleId:13,title:["Повторные периоды неустойчивости","Recurring unsteadiness","Қайталанатын тұрақсыздық"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Pearls & Oy-sters: Episodic ataxia type 2: Case report and review (2016), PMC4898315",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4898315/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-13-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
