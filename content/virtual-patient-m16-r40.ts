import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m16R40Id = "memory-around-a-spell";
const rows = [
  {
    "key": "pre",
    "title": [
      "Запись до эпизода",
      "Before the observed episode",
      "Эпизодқа дейін"
    ],
    "data": [
      "Во второй оценке до клинически наблюдаемого эпизода обнаружили нарушение кодирования и хранения словесных и зрительных событий.",
      "Before the observed episode, the second assessment found impaired encoding and storage of verbal and visual episodic material.",
      "Бақыланған эпизодқа дейін екінші бағалау сөздік және көру эпизодтық материалын кодтау мен сақтау бұзылысын көрсетті."
    ],
    "task": [
      "Что важно во времени этой находки?",
      "Why does its timing matter?",
      "Бұл деректің уақыты неге маңызды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Нарушение измерено ещё до заметного события.",
          "The deficit was measured before the overt event.",
          "Бұзылыс байқалған оқиғадан бұрын өлшенген."
        ],
        "detail": [
          "Это даёт временную точку для сопоставления с последующим эпизодом.",
          "This provides a time point for comparison with the later spell.",
          "Бұл кейінгі эпизодпен салыстыруға уақыттық нүкте береді."
        ]
      },
      {
        "text": [
          "Данные получены только после события.",
          "The data were obtained only after the event.",
          "Деректер тек оқиғадан кейін алынған."
        ],
        "detail": [
          "Отчёт привязывает измерения к периоду до клинических признаков.",
          "The report places these measures before the overt clinical signs.",
          "Есеп өлшемдерді айқын клиникалық белгілерге дейінгі кезеңге жатқызады."
        ]
      },
      {
        "text": [
          "Словесная память была единственной затронутой сферой.",
          "Verbal memory was the only affected domain.",
          "Сөздік жад жалғыз зақымданған сала болды."
        ],
        "detail": [
          "Авторы описали словесный и зрительный материал.",
          "The authors describe both verbal and visual material.",
          "Авторлар сөздік те, көру де материалын сипаттаған."
        ]
      }
    ]
  },
  {
    "key": "conversation",
    "title": [
      "Изменение в беседе",
      "Change in conversation",
      "Әңгімедегі өзгеріс"
    ],
    "data": [
      "К концу беседы появились неясные ответы и повторение объяснений.",
      "Near the end of the discussion, replies became unclear and explanations repeated.",
      "Әңгіме соңына қарай түсініксіз жауаптар мен түсіндірмелерді қайталау байқалған."
    ],
    "task": [
      "Что добавляет это изменение?",
      "What does the change add?",
      "Бұл өзгеріс не қосады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Доказательство неизменного уровня памяти.",
          "Proof that memory remained unchanged.",
          "Жад деңгейі өзгермегенінің дәлелі."
        ],
        "detail": [
          "Поведение в беседе менялось по мере приближения эпизода.",
          "Conversational behavior changed as the episode approached.",
          "Эпизод жақындағанда әңгімедегі әрекет өзгерген."
        ]
      },
      {
        "text": [
          "Наблюдаемую смену состояния в ходе одной встречи.",
          "An observable change of state within one visit.",
          "Бір кездесудегі күйдің байқалатын өзгерісі."
        ],
        "detail": [
          "Последовательность наблюдалась непосредственно во время одной оценки.",
          "The sequence was directly observed during a single assessment.",
          "Бұл рет бір бағалау кезінде тікелей байқалған."
        ]
      },
      {
        "text": [
          "Доказательство устойчивой утраты речи навсегда.",
          "Proof of permanent speech loss.",
          "Сөйлеудің мәңгі жоғалуының дәлелі."
        ],
        "detail": [
          "Краткая перемена не доказывает постоянного языкового расстройства.",
          "A brief change does not prove a persistent language disorder.",
          "Қысқа өзгеріс тұрақты тіл бұзылысын дәлелдемейді."
        ]
      }
    ]
  },
  {
    "key": "spell",
    "title": [
      "Сам эпизод",
      "The observed spell",
      "Бақыланған эпизод"
    ],
    "data": [
      "В наблюдавшемся эпизоде отмечены бледность, повторное глотание, дезориентация и нарушение понимания.",
      "The observed episode included pallor, repetitive swallowing, disorientation, and impaired comprehension.",
      "Бақыланған эпизодта бозару, қайталама жұтыну, бағдарсыздық және түсіну қиындығы болған."
    ],
    "task": [
      "Какой контраст важен для рабочей гипотезы?",
      "Which contrast matters for the working hypothesis?",
      "Жұмыс болжамына қай айырма маңызды?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Одна жалоба на постепенное забывание.",
          "A single complaint of gradual forgetfulness.",
          "Біртіндеп ұмытудың жалғыз шағымы."
        ],
        "detail": [
          "Наблюдавшийся комплекс шире обычной жалобы на забывание.",
          "The observed combination extends beyond a gradual memory complaint.",
          "Бақыланған үйлесім біртіндеп ұмыту шағымынан кең."
        ]
      },
      {
        "text": [
          "Только изолированное двигательное движение.",
          "An isolated motor movement alone.",
          "Тек оқшау қимыл."
        ],
        "detail": [
          "Одновременно менялись ориентировка, понимание и двигательное поведение.",
          "Orientation, comprehension, and motor behavior changed together.",
          "Бағдарлану, түсіну және қимыл қатар өзгерген."
        ]
      },
      {
        "text": [
          "Краткое изменение состояния с несколькими сопутствующими признаками.",
          "A brief state change with several accompanying signs.",
          "Бірнеше қатар белгісі бар қысқа күй өзгерісі."
        ],
        "detail": [
          "Сочетание помогает рассматривать приступообразный, а не только фоновый дефицит.",
          "The combination supports considering an episodic state change rather than only a baseline deficit.",
          "Үйлесім тек фондық бұзылысты емес, ұстамалы күй өзгерісін қарастыруға негіз береді."
        ]
      }
    ]
  },
  {
    "key": "recovery",
    "title": [
      "После эпизода",
      "After the spell",
      "Эпизодтан кейін"
    ],
    "data": [
      "Примерно через пять минут пациент снова говорил нормально, но не помнил, что повторял фразы.",
      "About five minutes later ordinary speech returned, but he did not remember repeating phrases.",
      "Шамамен бес минуттан соң қалыпты сөйлеу қайтқан, бірақ пациент тіркестерді қайталағанын есіне түсірмеген."
    ],
    "task": [
      "Что разошлось во времени?",
      "What recovered differently?",
      "Қай қызметтер әртүрлі қалпына келді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Речевая функция вернулась, а часть воспоминания отсутствовала.",
          "Speech returned while part of the event memory was absent.",
          "Сөйлеу қайтқанымен, эпизод естелігінің бөлігі сақталмаған."
        ],
        "detail": [
          "Ориентировка и речевой ответ могут меняться иначе, чем запись события в памяти.",
          "Current responses and memory for the event can have different courses.",
          "Ағымдағы жауап пен оқиға естелігі әртүрлі барыспен өзгеруі мүмкін."
        ]
      },
      {
        "text": [
          "Возврат речи означал полное воспоминание.",
          "Speech recovery meant complete recall.",
          "Сөйлеудің қайтуы толық еске түсіруді білдірді."
        ],
        "detail": [
          "Отчёт содержит конкретный пробел памяти при восстановившейся речи.",
          "The report describes a specific memory gap despite returned speech.",
          "Есепте сөйлеу қайтса да, нақты естелік үзілісі сипатталған."
        ]
      },
      {
        "text": [
          "Речь осталась нарушена надолго.",
          "Speech remained impaired long term.",
          "Сөйлеу ұзақ уақыт бұзылған күйде қалған."
        ],
        "detail": [
          "Речь восстановилась в пределах наблюдаемого краткого эпизода.",
          "Speech recovered within the brief observed episode.",
          "Сөйлеу бақыланған қысқа эпизод аясында қалпына келген."
        ]
      }
    ]
  },
  {
    "key": "rival",
    "title": [
      "Альтернативная версия",
      "Alternative explanation",
      "Балама болжам"
    ],
    "data": [
      "Сочетание слабых результатов памяти перед эпизодом, краткого нарушения понимания и последующего улучшения документировано на одной встрече.",
      "Weak memory performance, brief impaired comprehension, and subsequent improvement were documented in one visit.",
      "Эпизод алдындағы төмен жад нәтижесі, қысқа түсіну бұзылысы және кейінгі жақсару бір кездесуде тіркелген."
    ],
    "task": [
      "Почему недостаточно говорить о стабильном дефиците?",
      "Why is a fixed deficit an incomplete explanation?",
      "Тұрақты бұзылыс түсіндірмесі неге жеткіліксіз?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Потому что любые ошибки памяти случайны.",
          "Because every memory error is random.",
          "Себебі жадтың кез келген қатесі кездейсоқ."
        ],
        "detail": [
          "Связь ошибок с наблюдавшимся временем не доказана случайно только фактом ошибки.",
          "An error alone does not establish randomness or timing.",
          "Бір қате кездейсоқтықты не уақыт байланысын анықтамайды."
        ]
      },
      {
        "text": [
          "Потому что функция заметно менялась в пределах одного осмотра.",
          "Because function changed markedly within one assessment.",
          "Себебі қызмет бір тексеру ішінде айқын өзгерген."
        ],
        "detail": [
          "Изменение состояния может повлиять на то, как читать результаты когнитивных проб.",
          "State change can affect how cognitive scores are interpreted.",
          "Күйдің өзгеруі когнитивтік нәтижелерді түсіндіруге әсер етуі мүмкін."
        ]
      },
      {
        "text": [
          "Потому что восстановление автоматически исключает болезнь.",
          "Because recovery automatically rules out illness.",
          "Себебі қалпына келу ауруды автоматты түрде жоққа шығарады."
        ],
        "detail": [
          "Кратковременность является частью клинического профиля, а не исключением болезни.",
          "Transience can be part of a condition rather than excluding one.",
          "Қысқа уақыттық белгі ауруды жоққа шығармай, оның бөлігі болуы мүмкін."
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
      "Авторы интерпретировали наблюдавшееся событие в рамках синдрома транзиторной эпилептической амнезии.",
      "The authors interpreted the observed event within transient epileptic amnesia syndrome.",
      "Авторлар бақыланған оқиғаны өтпелі эпилепсиялық амнезия синдромы аясында түсіндірген."
    ],
    "task": [
      "Как ограничить вывод?",
      "How should the inference be bounded?",
      "Қорытындыны қалай шектеу керек?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Любая слабая проба памяти означает эпилепсию.",
          "Any low memory score means epilepsy.",
          "Кез келген төмен жад бағасы эпилепсияны білдіреді."
        ],
        "detail": [
          "Один балл неспецифичен без истории и сопутствующих признаков.",
          "A score alone is nonspecific without history and associated signs.",
          "Бір балл анамнез бен қатар белгілерсіз арнайы емес."
        ]
      },
      {
        "text": [
          "Этот случай доказал клеточный механизм всех приступов.",
          "The case proved a cellular mechanism for all seizures.",
          "Бұл жағдай барлық ұстаманың жасушалық механизмін дәлелдеді."
        ],
        "detail": [
          "Клиническое наблюдение не измеряло клеточный механизм.",
          "The clinical observation did not measure cellular mechanisms.",
          "Клиникалық бақылау жасушалық механизмді өлшеген жоқ."
        ]
      },
      {
        "text": [
          "Порядок признаков помогает интерпретировать именно этот эпизод.",
          "The sequence helps interpret this specific episode.",
          "Белгілер реті осы нақты эпизодты түсіндіруге көмектеседі."
        ],
        "detail": [
          "Временная привязка ограничивает вывод, не делая его универсальным.",
          "Timing supports a bounded interpretation rather than a universal conclusion.",
          "Уақыттық байланыс қорытындыны әмбебап етпей, оны шектейді."
        ]
      }
    ]
  }
];
export function m16R40(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациента обследовали из-за проблем памяти. Во время повторной оценки возник короткий эпизод спутанности, после которого обычная речь вернулась.","The patient was having memory difficulties evaluated. During repeat assessment he became briefly confused, and ordinary speech returned after the event.","Пациент жад қиындығына байланысты тексерілген. Қайталама бағалауда қысқа шатасу эпизоды болып, кейін әдеттегі сөйлеуі қайтқан."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m16R40Id;
 return {id,moduleId:16,title:["Изменение памяти во времени","Memory over time","Жадтың уақыт бойынша өзгеруі"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Case Report: Cognitive Assessment Before an Amnesic Seizure in Transient Epileptic Amnesia Syndrome (2022), PMC9289512",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9289512/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-16-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
