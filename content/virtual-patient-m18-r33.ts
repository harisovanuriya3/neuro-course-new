import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m18R33Id = "two-hands-praxis";
const rows = [
  {
    "key": "sides",
    "title": [
      "Сторона нарушения",
      "Side of impairment",
      "Бұзылыс жағы"
    ],
    "data": [
      "Авторы описали апраксию, ограниченную левой рукой.",
      "The authors reported apraxia confined to the left hand.",
      "Авторлар тек сол қолмен шектелген апраксияны сипаттады."
    ],
    "task": [
      "Как распределялось нарушение?",
      "How was the impairment distributed?",
      "Бұзылыс қалай таралды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Слева.",
          "Left-sided.",
          "Сол жақта."
        ],
        "detail": [
          "Нарушение освоенных действий описано для левой руки.",
          "The skilled-action difficulty was reported in the left hand.",
          "Меңгерілген әрекет қиындығы сол қолда сипатталған."
        ]
      },
      {
        "text": [
          "Справа.",
          "Right-sided.",
          "Оң жақта."
        ],
        "detail": [
          "Сторона в статье противоположна этому ответу.",
          "The report identifies the opposite side.",
          "Есепте қарама-қарсы жақ көрсетілген."
        ]
      },
      {
        "text": [
          "Одинаково с двух сторон.",
          "Equal on both sides.",
          "Екі жақта бірдей."
        ],
        "detail": [
          "В отчёте нарушение ограничено одной рукой.",
          "The report restricts the deficit to one hand.",
          "Есепте бұзылыс бір қолмен шектелген."
        ]
      }
    ]
  },
  {
    "key": "graph",
    "title": [
      "Дополнительное наблюдение",
      "Another observation",
      "Қосымша бақылау"
    ],
    "data": [
      "Апраксическая аграфия также была ограничена левой рукой.",
      "Apraxic agraphia was also confined to the left hand.",
      "Апраксиялық аграфия да сол қолмен шектелген."
    ],
    "task": [
      "Что добавляет эта находка?",
      "What does this finding add?",
      "Бұл нәтиже не қосады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Она показывает двусторонний дефицит письма.",
          "It shows a bilateral writing deficit.",
          "Ол екіжақты жазу бұзылысын көрсетеді."
        ],
        "detail": [
          "Аграфия описана как односторонняя.",
          "Agraphia was reported as unilateral.",
          "Аграфия біржақты деп сипатталған."
        ]
      },
      {
        "text": [
          "Она отмечает ту же сторону в другой освоенной задаче.",
          "It identifies the same side in another learned task.",
          "Ол басқа меңгерілген тапсырмада да сол жақты көрсетеді."
        ],
        "detail": [
          "Письмо — дополнительное освоенное действие, в котором выявлено то же распределение.",
          "Writing is another learned action with the same distribution.",
          "Жазу — сол таралу байқалған тағы бір меңгерілген әрекет."
        ]
      },
      {
        "text": [
          "Она измеряет понимание речи.",
          "It measures speech comprehension.",
          "Ол сөйлеуді түсінуді өлшейді."
        ],
        "detail": [
          "Данные письма не равнозначны пробе понимания речи.",
          "Writing observations are not a speech comprehension test.",
          "Жазу деректері сөйлеуді түсіну сынамасына тең емес."
        ]
      }
    ]
  },
  {
    "key": "disconnect",
    "title": [
      "Связи полушарий",
      "Interhemispheric connections",
      "Ми сыңарларының байланысы"
    ],
    "data": [
      "В начале наблюдения авторы описали функционально полное разобщение полушарий через мозолистое тело.",
      "Early in the case, the authors described functionally complete callosal disconnection.",
      "Бастапқыда авторлар сүйелді дене арқылы ми сыңарларының қызметтік толық ажырауын сипаттады."
    ],
    "task": [
      "Что предполагает гипотеза разобщения?",
      "What does a disconnection hypothesis propose?",
      "Ажырау болжамы нені білдіреді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Полное повреждение всех мышц руки.",
          "Complete damage to all hand muscles.",
          "Қолдың барлық бұлшықетінің толық зақымы."
        ],
        "detail": [
          "Мышечное повреждение не следует из функциональной межполушарной пробы.",
          "Interhemispheric findings do not establish muscle damage.",
          "Ми сыңарлары арасындағы сынама бұлшықет зақымын анықтамайды."
        ]
      },
      {
        "text": [
          "Мозолистое тело — периферический нерв.",
          "The corpus callosum is a peripheral nerve.",
          "Сүйелді дене — шеткі жүйке."
        ],
        "detail": [
          "Мозолистое тело — центральная комиссура.",
          "The corpus callosum is a central commissure.",
          "Сүйелді дене — орталық комиссура."
        ]
      },
      {
        "text": [
          "Нарушена передача между полушариями.",
          "Information transfer between hemispheres is impaired.",
          "Ми сыңарлары арасында ақпарат берілуі бұзылған."
        ],
        "detail": [
          "Нарушение обмена может мешать доступу моторного выхода к представлению действия.",
          "Impaired transfer can limit motor access to a representation of the learned action.",
          "Ақпарат алмасуы бұзылса, қимыл жүйесінің әрекет бейнесіне қолжетімділігі шектелуі мүмкін."
        ]
      }
    ]
  },
  {
    "key": "change",
    "title": [
      "Наблюдение во времени",
      "Change over time",
      "Уақыт бойынша өзгеріс"
    ],
    "data": [
      "Позднее авторы сообщали о восстановлении функции валика мозолистого тела, а апраксия сменилась с идеаторной на идеомоторную.",
      "Later, the authors reported recovery of splenial function and a change from ideational to ideomotor apraxia.",
      "Кейін авторлар сүйелді дене буылтығының қызметі қалпына келіп, идеаторлық апраксия идеомоторлыққа ауысқанын хабарлады."
    ],
    "task": [
      "Что означает изменение профиля?",
      "What does the change in profile mean?",
      "Профиль өзгерісі нені білдіреді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "В разные моменты наблюдались разные компоненты нарушения практических действий.",
          "Different components of the skilled-action deficit were observed at different times.",
          "Әртүрлі уақытта меңгерілген әрекет бұзылысының әртүрлі құрамдастары байқалды."
        ],
        "detail": [
          "Авторы описали последовательную смену клинического профиля.",
          "The authors reported a temporal change in clinical profile.",
          "Авторлар клиникалық профильдің уақытпен өзгеруін сипаттады."
        ]
      },
      {
        "text": [
          "Левая рука не менялась на протяжении наблюдения.",
          "The left-hand findings never changed.",
          "Сол қол деректері бақылау бойы өзгермеді."
        ],
        "detail": [
          "В отчёте прямо отмечено изменение типа апраксии.",
          "The report explicitly describes a change in apraxia type.",
          "Есепте апраксия түрінің өзгеруі нақты көрсетілген."
        ]
      },
      {
        "text": [
          "Нарушение полностью исчезло при первой оценке.",
          "The deficit disappeared entirely at first assessment.",
          "Бұзылыс алғашқы бағалауда толық жоғалды."
        ],
        "detail": [
          "Позднее ещё описывалась идеомоторная апраксия.",
          "Ideomotor apraxia was still reported later.",
          "Кейін де идеомоторлық апраксия сипатталған."
        ]
      }
    ]
  },
  {
    "key": "scan",
    "title": [
      "Структурная находка",
      "Structural finding",
      "Құрылымдық өзгеріс"
    ],
    "data": [
      "КТ через пять месяцев показала инфаркт, ограниченный телом мозолистого тела.",
      "CT at five months showed an infarct confined to the callosal body.",
      "Бес айдан кейінгі КТ сүйелді дененің денесімен шектелген инфарктты көрсетті."
    ],
    "task": [
      "Что следует отличать от ранней оценки?",
      "What should be distinguished from the early assessment?",
      "Ерте бағалаудан нені ажырату керек?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Поздняя КТ показывает исходную функцию всех отделов.",
          "Late CT shows the initial function of all portions.",
          "Кейінгі КТ барлық бөліктің бастапқы қызметін көрсетеді."
        ],
        "detail": [
          "КТ описывает анатомию на момент исследования, не прежнюю функцию.",
          "CT reports anatomy at the scan time, not earlier function.",
          "КТ ерте қызметті емес, түсіру кезіндегі анатомияны сипаттайды."
        ]
      },
      {
        "text": [
          "Поздняя структурная карта и ранняя функциональная оценка не тождественны.",
          "The later structural finding and early functional assessment are not equivalent.",
          "Кейінгі құрылымдық дерек пен ерте қызметтік бағалау бірдей емес."
        ],
        "detail": [
          "Различаются и методы, и сроки оценки.",
          "Both the methods and timing differ.",
          "Бағалау әдісі де, уақыты да әртүрлі."
        ]
      },
      {
        "text": [
          "КТ выявила поражение обеих кистей.",
          "CT identified a lesion in both hands.",
          "КТ екі қол басының зақымын анықтады."
        ],
        "detail": [
          "Находка описана в центральной комиссуре.",
          "The finding is in a central commissure.",
          "Өзгеріс орталық комиссурада сипатталған."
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
      "Односторонняя апраксия описана вместе с нарушением межполушарных связей.",
      "Unilateral apraxia was reported alongside impaired interhemispheric connections.",
      "Біржақты апраксия ми сыңарлары байланысының бұзылуымен қатар сипатталған."
    ],
    "task": [
      "Какой вывод оправдан?",
      "Which conclusion is justified?",
      "Қандай қорытынды негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Единственный центр всех навыков доказан.",
          "One center for all skills has been proven.",
          "Барлық дағдының жалғыз орталығы дәлелденген."
        ],
        "detail": [
          "Единичное наблюдение не устанавливает универсальный центр навыков.",
          "A single observation cannot establish a universal center for skills.",
          "Бір бақылау дағдының әмбебап орталығын анықтамайды."
        ]
      },
      {
        "text": [
          "Апраксия всегда равна параличу.",
          "Apraxia is always paralysis.",
          "Апраксия әрдайым салдануға тең."
        ],
        "detail": [
          "Апраксия характеризует организацию освоенных действий, а не автоматически утрату силы.",
          "Apraxia concerns skilled action organization, not automatic loss of strength.",
          "Апраксия автоматты түрде күш жоғалуын емес, меңгерілген әрекет ұйымдасуын білдіреді."
        ]
      },
      {
        "text": [
          "Случай поддерживает роль межполушарной передачи в выполнении освоенных действий.",
          "The case supports an interhemispheric contribution to skilled actions.",
          "Жағдай меңгерілген әрекетте ми сыңарлары арасындағы беріліс рөлін қолдайды."
        ],
        "detail": [
          "Разобщение объясняет, почему доступ к навыку может различаться у двух рук.",
          "Disconnection provides a way to explain unequal access to learned actions between hands.",
          "Ажырау екі қолда меңгерілген әрекетке қолжетімділіктің әртүрлі болуын түсіндіреді."
        ]
      }
    ]
  }
];
export function m18R33(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Опубликованный случай сопоставляет выполнение освоенных действий и данные о межполушарных связях.","A published case compares skilled actions and evidence about connections between hemispheres.","Жарияланған жағдайда меңгерілген әрекеттер мен ми сыңарлары байланысының деректері салыстырылады."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m18R33Id;
 return {id,moduleId:18,title:["Действия правой и левой руки","Actions with either hand","Оң және сол қол әрекеттері"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Watson & Heilman (1983). Callosal apraxia. PMID 6850274",href:"https://pubmed.ncbi.nlm.nih.gov/6850274/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-18-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
