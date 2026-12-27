import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m3R36Id = "the-toe-on-the-step";
const meta = {
  "title": [
    "Носок на ступени",
    "A Toe on the Step",
    "Баспалдақтағы аяқ ұшы"
  ],
  "opening": [
    "Вымышленная пациентка, 35 лет, заметила, что правый носок цепляется за ступени. Это началось после долгой поездки, во время которой она часто сидела, скрестив ноги.",
    "A fictional 35-year-old patient notices her right toe catching on steps. It began after a long trip during which she often sat with her legs crossed.",
    "Ойдан шығарылған 35 жастағы пациент оң аяғының ұшы баспалдаққа ілінетінін байқады. Бұл аяқтарын айқастырып ұзақ отырған сапардан кейін басталған."
  ],
  "summary": [
    "Сочетание избирательной слабости с падением моторного ответа на коротком периферическом участке поддерживает локальный блок проведения; оно не доказывает чистую демиелинизацию.",
    "Selective weakness with a motor response drop over a short peripheral segment supports focal conduction block, not proof of pure demyelination.",
    "Таңдамалы әлсіздік пен қысқа шеткі бөлікте моторлық жауаптың азаюы жергілікті өткізу блогын қолдайды, бірақ таза демиелинденуді дәлелдемейді."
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
  "citation": "Katirji & Wilbourn (1988), Common peroneal mononeuropathy: a clinical and electrophysiologic study of 116 lesions",
  "href": "https://pubmed.ncbi.nlm.nih.gov/2847078/"
} as const;
const rows = [
  {
    "key": "complaint",
    "correct": 2,
    "title": [
      "При ходьбе",
      "While walking",
      "Жүргенде"
    ],
    "situation": [
      "Пациентка не жалуется на боль при движении сустава.",
      "She reports no pain with ankle movement.",
      "Тобық қозғалғанда ауырсынуға шағымданбайды."
    ],
    "newData": [
      "Пассивный объём движений полный; активно носок поднимается хуже справа.",
      "Passive range is full; active toe lift is weaker on the right.",
      "Буынның енжар қимыл көлемі толық; белсенді көтеру оң жақта әлсіз."
    ],
    "task": [
      "Что описано прежде всего?",
      "What is primarily described?",
      "Ең алдымен не сипатталған?"
    ],
    "mechanism": [
      "Полный пассивный объём при слабом активном движении меньше соответствует механической блокаде сустава.",
      "Full passive range with weak active movement fits a mechanical joint block less well.",
      "Енжар қозғалыс толық әрі белсенді қимыл әлсіз болса, механикалық буын бөгеті азырақ ықтимал."
    ],
    "options": [
      [
        "1",
        [
          "Сустав неподвижен",
          "The joint does not move",
          "Буын қозғалмайды"
        ],
        [
          "Пассивное движение сохранено.",
          "Passive movement is preserved.",
          "Енжар қимыл сақталған."
        ],
        [
          "Тугоподвижность не следует из слабого подъёма.",
          "Weak lifting does not establish stiffness.",
          "Әлсіз көтеру буынның сіресуін дәлелдемейді."
        ]
      ],
      [
        "2",
        [
          "Боль останавливает движение",
          "Pain stops the movement",
          "Қимылды ауырсыну тоқтатады"
        ],
        [
          "Боль при движении не указана.",
          "Movement pain is not reported.",
          "Қимылдағы ауырсыну айтылмаған."
        ],
        [
          "Нельзя добавлять симптом в карту.",
          "A symptom cannot be added to the chart.",
          "Картаға болмаған белгіні қосуға болмайды."
        ]
      ],
      [
        "3",
        [
          "Активный подъём стопы слабее",
          "Active foot lifting is weak",
          "Табанды белсенді көтеру әлсіз"
        ],
        [
          "Правая стопа не поднимается как левая.",
          "The right foot lifts less than the left.",
          "Оң табан сол жақтан нашар көтеріледі."
        ],
        [
          "Это исходный функциональный дефицит.",
          "This is the initial functional deficit.",
          "Бұл бастапқы қызметтік бұзылыс."
        ]
      ]
    ]
  },
  {
    "key": "pattern",
    "correct": 0,
    "title": [
      "Соседние движения",
      "Neighboring movements",
      "Көршілес қимылдар"
    ],
    "situation": [
      "Карта сравнивает несколько действий одной стопы.",
      "The chart compares movements of the same foot.",
      "Карта бір табанның бірнеше қимылын салыстырады."
    ],
    "newData": [
      "Подъём и поворот наружу слабее; поворот внутрь и сгибание вниз сохранены.",
      "Dorsiflexion and eversion are weak; inversion and plantarflexion are preserved.",
      "Жоғары көтеру мен сыртқа бұру әлсіз; ішке бұру мен төмен бүгу сақталған."
    ],
    "task": [
      "Какая гипотеза лучше соответствует рисунку?",
      "Which account fits the pattern best?",
      "Қай жорамал үлгіге жақсы сай?"
    ],
    "mechanism": [
      "Избирательное выпадение функций совместимо с поражением общего малоберцового нерва, а не с одинаковым нарушением всех мышц стопы.",
      "Selective loss fits common fibular nerve involvement better than uniform loss of all foot actions.",
      "Таңдамалы бұзылыс табанның барлық қимылынан гөрі жалпы шыбық жүйкесінің зақымына сай."
    ],
    "options": [
      [
        "1",
        [
          "Общие малоберцовые моторные ветви вовлечены",
          "Common fibular motor branches may be involved",
          "Жалпы шыбық жүйкесінің моторлық тармақтары қатысуы мүмкін"
        ],
        [
          "Слабость охватывает разные действия одной сети.",
          "Weakness spans actions supplied by one nerve.",
          "Әлсіздік бір жүйке қамтитын бірнеше әрекетте бар."
        ],
        [
          "Сохранные движения помогают сузить область.",
          "Preserved movements help narrow localization.",
          "Сақталған қимылдар орынды нақтылауға көмектеседі."
        ]
      ],
      [
        "2",
        [
          "Все мышцы ниже колена одинаково слабы",
          "All muscles below the knee are equally weak",
          "Тізеден төмен барлық бұлшықет бірдей әлсіз"
        ],
        [
          "Часть движений сохранена.",
          "Some actions are preserved.",
          "Кей қимылдар сақталған."
        ],
        [
          "Рисунок не равномерный.",
          "The pattern is not uniform.",
          "Үлгі біркелкі емес."
        ]
      ],
      [
        "3",
        [
          "Нарушена только подошвенная флексия",
          "Only plantarflexion is impaired",
          "Тек төмен бүгу бұзылған"
        ],
        [
          "Сгибание вниз сохранено.",
          "Plantarflexion is preserved.",
          "Төмен бүгу сақталған."
        ],
        [
          "Описанная слабость относится к другим действиям.",
          "Weakness affects other actions.",
          "Әлсіздік басқа әрекеттерге қатысты."
        ]
      ]
    ]
  },
  {
    "key": "segment",
    "correct": 1,
    "title": [
      "Участок у колена",
      "A segment near the knee",
      "Тізе маңындағы бөлік"
    ],
    "situation": [
      "Архив сравнивает моторные ответы одной передней большеберцовой мышцы.",
      "The archive compares responses of the same tibialis anterior muscle.",
      "Архив сол алдыңғы асықты жілік бұлшықетінің жауаптарын салыстырады."
    ],
    "newData": [
      "Ответ ниже участка у головки малоберцовой кости 5,0 мВ, выше 1,8 мВ. Площадь меньше на 58%, длительность больше лишь на 7%.",
      "Response below the fibular head segment is 5.0 mV, above 1.8 mV. Area falls 58%; duration increases only 7%.",
      "Шыбық сүйек басы маңындағы бөліктен төмен жауап 5,0 мВ, жоғары 1,8 мВ. Аудан 58% кем, ұзақтық тек 7% артық."
    ],
    "task": [
      "Как читать различие?",
      "How should the difference be read?",
      "Айырманы қалай түсіндіреміз?"
    ],
    "mechanism": [
      "Сильное падение ответа при небольшом расширении согласуется с тем, что часть импульсов не проходит короткий участок.",
      "A large response reduction with little broadening fits failure of some impulses to traverse the segment.",
      "Жауап қатты азайып, ұзақтығы аз өссе, кей импульстер қысқа бөліктен өтпегеніне сай."
    ],
    "options": [
      [
        "1",
        [
          "Одинаковый ответ с обеих точек",
          "Equal response from both sites",
          "Екі нүктенің жауабы тең"
        ],
        [
          "Разница амплитуд 3,2 мВ.",
          "Amplitude differs by 3.2 mV.",
          "Амплитуда айырмасы 3,2 мВ."
        ],
        [
          "Ответы существенно различаются.",
          "The responses differ substantially.",
          "Жауаптар едәуір бөлек."
        ]
      ],
      [
        "2",
        [
          "Вероятен локальный блок проведения",
          "Focal conduction block is supported",
          "Жергілікті өткізу блогы ықтимал"
        ],
        [
          "Ответ сохранён ниже, но снижен при прохождении участка.",
          "Response is preserved below but reduced across the segment.",
          "Жауап төменде сақталған, бөліктен өткенде азайған."
        ],
        [
          "Небольшое расширение ослабляет объяснение только дисперсией.",
          "Little broadening weakens an explanation based on dispersion alone.",
          "Аз кеңею тек дисперсиямен түсіндіруді әлсіретеді."
        ]
      ],
      [
        "3",
        [
          "Сама мышца не отвечает вообще",
          "The muscle gives no response",
          "Бұлшықет мүлде жауап бермейді"
        ],
        [
          "Снизу регистрируется 5,0 мВ.",
          "There is a 5.0 mV response below.",
          "Төменнен 5,0 мВ жауап бар."
        ],
        [
          "Мышца способна сформировать электрический ответ.",
          "The muscle can produce an electrical response.",
          "Бұлшықет электрлік жауап бере алады."
        ]
      ]
    ]
  },
  {
    "key": "sensory",
    "correct": 2,
    "title": [
      "Соседний сигнал",
      "A neighboring signal",
      "Көршілес сигнал"
    ],
    "situation": [
      "В карте есть умеренное онемение тыла стопы.",
      "The chart notes mild dorsal foot numbness.",
      "Картада табан үстінің аздап ұюы бар."
    ],
    "newData": [
      "Снимок чувствительного ответа сохранён, хотя моторное падение выражено.",
      "The sensory potential is preserved despite a marked motor drop.",
      "Моторлық жауап айқын азайса да, сезімтал жауап сақталған."
    ],
    "task": [
      "Опровергает ли это моторное нарушение?",
      "Does it refute the motor finding?",
      "Бұл моторлық бұзылысты терістей ме?"
    ],
    "mechanism": [
      "Пучки и виды волокон внутри одного нерва могут страдать неравномерно.",
      "Fascicles and fibre types in one nerve can be affected unequally.",
      "Бір жүйкедегі шоғырлар мен талшық түрлері әркелкі зардап шегуі мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Да, нерв обязательно нормален",
          "Yes, the nerve must be normal",
          "Иә, жүйке міндетті түрде қалыпты"
        ],
        [
          "Моторный сигнал всё равно падает на участке.",
          "The motor response still drops across the segment.",
          "Моторлық жауап сол бөлікте бәрібір азаяды."
        ],
        [
          "Один сохранённый сигнал не отменяет другой.",
          "One preserved signal does not cancel another finding.",
          "Бір сақталған сигнал басқа өзгерісті жоймайды."
        ]
      ],
      [
        "2",
        [
          "Значит, чувствительности нет нигде",
          "It means sensation is absent everywhere",
          "Демек, сезімталдық еш жерде жоқ"
        ],
        [
          "Описано ограниченное онемение, а не тотальная потеря.",
          "The chart describes limited numbness, not total loss.",
          "Картада толық жоғалу емес, шектеулі ұю сипатталған."
        ],
        [
          "Локальный симптом нельзя распространить на всю конечность.",
          "A local symptom cannot be generalized to the entire limb.",
          "Жергілікті белгіні бүкіл аяққа таратуға болмайды."
        ]
      ],
      [
        "3",
        [
          "Нет, моторные и чувствительные волокна могут различаться",
          "No, motor and sensory fibres can differ",
          "Жоқ, моторлық және сезімтал талшықтар әртүрлі зақымдануы мүмкін"
        ],
        [
          "Два результата остаются совместимыми.",
          "The two results remain compatible.",
          "Екі нәтиже бір-біріне қайшы емес."
        ],
        [
          "Избирательность не редуцируется к одному показателю.",
          "Selectivity cannot be reduced to one measurement.",
          "Таңдамалылық бір өлшеммен шектелмейді."
        ]
      ]
    ]
  },
  {
    "key": "follow",
    "correct": 0,
    "title": [
      "Поздняя запись",
      "Later record",
      "Кейінгі жазба"
    ],
    "situation": [
      "При последующем визите пациентка реже задевает носком ступени.",
      "At follow-up the toe catches less often.",
      "Кейінгі қаралуда аяқ ұшы баспалдаққа сирек ілінеді."
    ],
    "newData": [
      "Нижний ответ остаётся около 5 мВ, верхний увеличивается до 4,1 мВ.",
      "The lower response remains near 5 mV; the upper rises to 4.1 mV.",
      "Төменгі жауап 5 мВ маңында, жоғарғысы 4,1 мВ-қа өсті."
    ],
    "task": [
      "Что изменилось в наблюдениях?",
      "What changed in the observations?",
      "Бақылауда не өзгерді?"
    ],
    "mechanism": [
      "Сближение ответов вместе с улучшением функции совместимо с восстановлением проведения; скорость или вид клеточного ремонта не измерены.",
      "Converging responses and functional improvement fit recovery of conduction; cellular repair rate or type was not measured.",
      "Жауаптардың жақындауы мен қызметтің жақсаруы өткізудің қалпына келуіне сай; жасушалық жөнделу түрі не жылдамдығы өлшенбеген."
    ],
    "options": [
      [
        "1",
        [
          "Разница между участками уменьшилась",
          "The across-segment gap narrowed",
          "Бөлік арқылы жауап айырмасы азайды"
        ],
        [
          "Верхний ответ приблизился к нижнему.",
          "The upper response approached the lower one.",
          "Жоғарғы жауап төменгіге жақындады."
        ],
        [
          "Это функциональное улучшение, не снимок миелина.",
          "This is functional improvement, not an image of myelin.",
          "Бұл қызмет жақсаруы, миелин кескіні емес."
        ]
      ],
      [
        "2",
        [
          "Нижний ответ исчез",
          "The lower response disappeared",
          "Төменгі жауап жоғалды"
        ],
        [
          "Нижний ответ около 5 мВ сохранён.",
          "The lower response remains near 5 mV.",
          "Төменгі жауап 5 мВ маңында сақталған."
        ],
        [
          "Главное изменение затронуло верхний ответ.",
          "The main change involved the upper response.",
          "Негізгі өзгеріс жоғарғы жауапта."
        ]
      ],
      [
        "3",
        [
          "Все аксоны восстановились доказанно",
          "Every axon has demonstrably recovered",
          "Барлық аксон қалпына келгені дәлелденді"
        ],
        [
          "Волокна индивидуально не подсчитаны.",
          "Fibres were not counted individually.",
          "Талшықтар жеке саналмаған."
        ],
        [
          "Суммарный ответ не показывает судьбу каждого аксона.",
          "A summed response cannot track each axon.",
          "Жиынтық жауап жеке аксон тағдырын көрсетпейді."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 1,
    "title": [
      "Итог карты",
      "Chart conclusion",
      "Карта қорытындысы"
    ],
    "situation": [
      "В архиве есть клиническая динамика и электрофизиология, но нет морфологии.",
      "The archive includes clinical course and physiology but no morphology.",
      "Архивте клиникалық ағым мен физиология бар, морфология жоқ."
    ],
    "newData": [
      "Симптом и моторное падение локальны; часть проведения восстановилась.",
      "The symptom and motor drop are focal; conduction partly recovered.",
      "Белгі мен моторлық төмендеу жергілікті; өткізу ішінара қалпына келген."
    ],
    "task": [
      "Каков предел вывода?",
      "What is the limit of the conclusion?",
      "Қорытындының шегі қандай?"
    ],
    "mechanism": [
      "Проводимость устанавливается функционально; точную долю повреждения миелина и аксонов эти записи не измеряют.",
      "The records show functional conduction, not exact proportions of myelin and axonal damage.",
      "Жазбалар қызметтік өткізуді көрсетеді, миелин мен аксон зақымының дәл үлесін өлшемейді."
    ],
    "options": [
      [
        "1",
        [
          "Ни один аксон не повреждён",
          "No axon is damaged",
          "Бірде-бір аксон зақымданбаған"
        ],
        [
          "Карты отдельных аксонов нет.",
          "There is no map of individual axons.",
          "Жеке аксондардың картасы жоқ."
        ],
        [
          "Смешанный вклад нельзя полностью исключить.",
          "A mixed contribution cannot be fully ruled out.",
          "Аралас үлес толық жоққа шығарылмайды."
        ]
      ],
      [
        "2",
        [
          "Локальный моторный блок с улучшением; тканевый состав не доказан",
          "Focal motor block with improvement; tissue composition unproven",
          "Жақсарған жергілікті моторлық блок; тіндік құрамы дәлелденбеген"
        ],
        [
          "Запись удерживает локализацию и неопределённость.",
          "The note retains both localization and uncertainty.",
          "Жазба орын мен белгісіздікті сақтайды."
        ],
        [
          "Это не превращает вероятный механизм в гистологию.",
          "It does not turn functional evidence into histology.",
          "Бұл қызметтік деректі гистологияға айналдырмайды."
        ]
      ],
      [
        "3",
        [
          "Доказана генерализованная болезнь всех нервов",
          "A generalized disease of all nerves is proven",
          "Барлық жүйкенің жайылған ауруы дәлелденді"
        ],
        [
          "Измеренное падение относится к одному участку.",
          "The measured drop concerns one segment.",
          "Өлшенген азаю бір бөлікке қатысты."
        ],
        [
          "В этой карте для такого обобщения данных нет.",
          "This chart does not support that generalization.",
          "Карта мұндай жалпылауға негіз бермейді."
        ]
      ]
    ]
  }
] as const;

export function m3R36(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m3R36Id,moduleId:3,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R36Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
