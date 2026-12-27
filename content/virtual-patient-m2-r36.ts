import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m2R36Id = "a-note-in-the-eeg";
const meta = {
  "title": [
    "Пометка в записи",
    "A Note in the Recording",
    "Жазбадағы белгі"
  ],
  "opening": [
    "Вымышленный мужчина, 46 лет, сообщает о коротких эпизодах головокружения. После давней травмы у него остался послеоперационный дефект кости; в карте есть ЭЭГ между эпизодами.",
    "A fictional 46-year-old man reports brief dizzy spells. A skull defect remains from surgery after an old injury; his chart includes an EEG recorded between spells.",
    "Ойдан шығарылған 46 жастағы ер адам қысқа бас айналу эпизодтарын айтады. Бұрын жарақаттан кейін жасалған операциядан сүйек ақауы қалған; картада эпизодтар арасындағы ЭЭГ бар."
  ],
  "summary": [
    "Изменённая передача сигнала через череп может менять амплитуду и контур фоновой ЭЭГ; запись между жалобами не объясняет их сама по себе.",
    "Altered transmission through the skull can change background EEG amplitude and contour; an interspell record alone cannot explain the spells.",
    "Бассүйек арқылы сигналдың өтуі өзгерсе, фондық ЭЭГ амплитудасы мен пішіні өзгереді; эпизод арасындағы жазба олардың себебін өзі анықтамайды."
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
  "citation": "Cobb, Guiloff & Cast (1979), Breach rhythm: the EEG related to skull defects",
  "href": "https://pubmed.ncbi.nlm.nih.gov/90597/"
} as const;
const rows = [
  {
    "key": "spell",
    "correct": 1,
    "title": [
      "Время жалобы",
      "Timing of the complaint",
      "Шағым уақыты"
    ],
    "situation": [
      "Пациент описывает короткие приступы, но не ощущал их в кабинете.",
      "He describes brief spells but felt none in the room.",
      "Ол қысқа эпизодтарды айтады, бірақ кабинетте олар болмаған."
    ],
    "newData": [
      "В журнале ЭЭГ нет отметки головокружения.",
      "The EEG event log has no dizziness marker.",
      "ЭЭГ журналында бас айналу белгісі жоқ."
    ],
    "task": [
      "Как связать запись с жалобой?",
      "How are the record and symptom related?",
      "Жазба мен шағым қалай байланысты?"
    ],
    "mechanism": [
      "Запись без симптома не показывает, что происходит во время эпизода.",
      "A recording without symptoms does not show what happens during a spell.",
      "Белгісіз сәттегі жазба эпизод кезінде не болатынын көрсетпейді."
    ],
    "options": [
      [
        "1",
        [
          "Это запись приступа",
          "It records a spell",
          "Бұл эпизод жазбасы"
        ],
        [
          "Совпадение по времени не отмечено.",
          "No temporal match is documented.",
          "Уақыттық сәйкестік жазылмаған."
        ],
        [
          "Фон нельзя автоматически назвать событием.",
          "Background cannot automatically be labelled an event.",
          "Фонды автоматты түрде оқиға деуге болмайды."
        ]
      ],
      [
        "2",
        [
          "Это запись между эпизодами",
          "It is a between-spell record",
          "Бұл эпизодтар арасындағы жазба"
        ],
        [
          "Отдельного события на дорожке нет.",
          "There is no marked event in the trace.",
          "Ізде белгіленген оқиға жоқ."
        ],
        [
          "Ограничение относится именно к жалобе.",
          "This specifically limits interpretation of the symptom.",
          "Бұл шектеу шағымды түсіндіруге қатысты."
        ]
      ],
      [
        "3",
        [
          "Жалоба опровергнута",
          "The complaint is disproven",
          "Шағым терістелді"
        ],
        [
          "Пациент сообщал об эпизодах в другие дни.",
          "He reported spells on other days.",
          "Ол басқа күндердегі эпизодтарды айтқан."
        ],
        [
          "Отсутствие события в одном окне не опровергает рассказ.",
          "Absence in one window does not disprove the history.",
          "Бір терезеде болмауы анамнезді терістемейді."
        ]
      ]
    ]
  },
  {
    "key": "contour",
    "correct": 0,
    "title": [
      "Контур слева",
      "Contour on the left",
      "Сол жақ пішіні"
    ],
    "situation": [
      "В заключении видна ритмичная активность с резкими вершинами слева.",
      "The report shows rhythmic activity with sharp peaks on the left.",
      "Қорытындыда сол жақта өткір ұшты ырғақты белсенділік көрінеді."
    ],
    "newData": [
      "Эти вершины повторяют форму локального фона; отдельно стоящие разряды не отмечены.",
      "The peaks follow the local background; separate discharges are not reported.",
      "Шыңдар жергілікті фон пішінін қайталайды; оқшау разрядтар белгіленбеген."
    ],
    "task": [
      "Что не стоит заключать по форме одной вершины?",
      "What should not be inferred from one peak shape?",
      "Бір шың пішінінен қандай қорытынды жасалмайды?"
    ],
    "mechanism": [
      "Острота контура сама по себе не отделяет фон от эпилептиформного разряда.",
      "A sharp contour alone does not separate background from an epileptiform discharge.",
      "Өткір пішіннің өзі фонды эпилептиформалық разрядтан ажыратпайды."
    ],
    "options": [
      [
        "1",
        [
          "Острая вершина доказывает разряд",
          "A sharp peak proves a discharge",
          "Өткір шың разрядты дәлелдейді"
        ],
        [
          "Острый контур входит в повторяющийся фон.",
          "The sharp contour is part of repeating background.",
          "Өткір пішін қайталанатын фонға кіреді."
        ],
        [
          "Нужен контекст всей записи.",
          "The context of the full record matters.",
          "Толық жазба контексі маңызды."
        ]
      ],
      [
        "2",
        [
          "Контур нужно оценивать на фоне",
          "Contour should be assessed in context",
          "Пішінді фонмен бірге бағалау керек"
        ],
        [
          "Фон в заключении описан отдельно.",
          "Background is described separately in the report.",
          "Фон қорытындыда бөлек сипатталған."
        ],
        [
          "Это обоснованный способ описания.",
          "This is a sound way to characterize it.",
          "Бұл сипаттаудың негізді жолы."
        ]
      ],
      [
        "3",
        [
          "Сторона записи имеет значение",
          "The recording side matters",
          "Жазба жағы маңызды"
        ],
        [
          "Контур локализован слева.",
          "The contour is localized to the left.",
          "Пішін сол жақта орналасқан."
        ],
        [
          "Локализация позволяет сопоставлять документы.",
          "Localization permits comparison with other records.",
          "Орналасу құжаттарды салыстыруға мүмкіндік береді."
        ]
      ]
    ]
  },
  {
    "key": "map",
    "correct": 2,
    "title": [
      "Два документа",
      "Two records",
      "Екі құжат"
    ],
    "situation": [
      "Старая КТ описывает стабильный дефект кости слева после операции.",
      "An old CT describes a stable left-sided postoperative skull defect.",
      "Бұрынғы КТ сол жақтағы тұрақты операциядан кейінгі сүйек ақауын сипаттайды."
    ],
    "newData": [
      "На ЭЭГ изменённый фон расположен над этой зоной.",
      "The altered EEG background overlies that area.",
      "ЭЭГ-де өзгерген фон осы аймақ үстінде."
    ],
    "task": [
      "Какая гипотеза стала правдоподобнее?",
      "Which account becomes more plausible?",
      "Қай жорамал ықтималырақ болды?"
    ],
    "mechanism": [
      "Обычный фон проходит через неодинаковые ткани и может выглядеть иначе над дефектом.",
      "Ordinary background is transmitted through different tissues and may look altered over a defect.",
      "Қалыпты фон әртүрлі тіндер арқылы өтеді, ақау үстінде басқаша көрінуі мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Глобальное изменение по всей голове",
          "A whole-head effect",
          "Бүкіл басқа таралған әсер"
        ],
        [
          "Изменение локальное.",
          "The change is local.",
          "Өзгеріс жергілікті."
        ],
        [
          "Карта не показывает одинакового эффекта везде.",
          "The map does not show the same effect everywhere.",
          "Карта барлық жерде бірдей әсерді көрсетпейді."
        ]
      ],
      [
        "2",
        [
          "Дефект кости доказал причину головокружения",
          "The defect proves the cause of dizziness",
          "Сүйек ақауы бас айналу себебін дәлелдеді"
        ],
        [
          "Событие с головокружением не записано.",
          "No dizzy spell was recorded.",
          "Бас айналу эпизоды жазылмаған."
        ],
        [
          "Совпадение места не связывает время и симптом.",
          "Spatial overlap does not link timing to symptom.",
          "Орынның сәйкесуі уақыт пен шағымды байланыстырмайды."
        ]
      ],
      [
        "3",
        [
          "Локальная передача сигнала изменилась",
          "Local signal transmission may differ",
          "Сигналдың жергілікті таралуы өзгеруі мүмкін"
        ],
        [
          "Обе записи совпадают по месту.",
          "The records align in location.",
          "Екі жазбаның орны сәйкес."
        ],
        [
          "Это объясняет форму, не устанавливая причину жалобы.",
          "It explains contour without establishing the cause of the symptom.",
          "Бұл пішінді түсіндіреді, шағым себебін анықтамайды."
        ]
      ]
    ]
  },
  {
    "key": "artifact",
    "correct": 1,
    "title": [
      "Устойчивость находки",
      "Stability of the finding",
      "Белгінің тұрақтылығы"
    ],
    "situation": [
      "Два спокойных участка записи относятся к той же стороне.",
      "Two quiet recording segments show the same side.",
      "Жазбаның екі тыныш бөлігінде бір жақ көрінеді."
    ],
    "newData": [
      "Изменение держится в соседних отведениях; предупреждений об обрыве контакта нет.",
      "The finding persists in neighboring channels; no contact-loss flags are recorded.",
      "Белгі көрші арналарда тұрақты; контакт үзілуі белгіленбеген."
    ],
    "task": [
      "Какая версия стала слабее?",
      "Which account is weakened?",
      "Қай нұсқа әлсіреді?"
    ],
    "mechanism": [
      "Постоянный локальный фон хуже объясняется одним случайным разрывом контакта, хотя карта не исключает все артефакты.",
      "Stable local background fits one accidental contact break less well, although the chart cannot exclude all artifacts.",
      "Тұрақты жергілікті фонды бір реттік контакт үзілуі нашар түсіндіреді, бірақ барлық артефакт жоққа шықпайды."
    ],
    "options": [
      [
        "1",
        [
          "Изменение локально",
          "The effect is local",
          "Өзгеріс жергілікті"
        ],
        [
          "Есть соседние, а не все отведения.",
          "Only neighboring channels are involved.",
          "Барлық емес, көрші арналар ғана қатысады."
        ],
        [
          "Локальность остаётся в описании.",
          "Locality remains part of the description.",
          "Жергілікті сипаты сақталады."
        ]
      ],
      [
        "2",
        [
          "Один краткий обрыв контакта",
          "One brief contact break",
          "Контактінің бір қысқа үзілуі"
        ],
        [
          "Паттерн есть в двух спокойных интервалах.",
          "The pattern appears in two quiet intervals.",
          "Үлгі екі тыныш аралықта көрінеді."
        ],
        [
          "Одиночное событие плохо объясняет повторяемость.",
          "A single event poorly explains recurrence.",
          "Бір оқиға қайталануды нашар түсіндіреді."
        ]
      ],
      [
        "3",
        [
          "Связь с областью дефекта",
          "Association with the defect region",
          "Ақау аймағымен байланыс"
        ],
        [
          "Расположение фиксировано между отрезками.",
          "Location stays fixed across segments.",
          "Бөліктерде орын өзгермейді."
        ],
        [
          "Сопоставление с КТ остаётся уместным.",
          "The CT comparison remains relevant.",
          "КТ-мен салыстыру әлі де орынды."
        ]
      ]
    ]
  },
  {
    "key": "amplitude",
    "correct": 0,
    "title": [
      "Выше не значит больше",
      "Higher does not mean more",
      "Биік болуы көбейгенін білдірмейді"
    ],
    "situation": [
      "На изменённом участке высота колебаний больше, чем справа.",
      "The altered segment has taller waves than the right.",
      "Өзгерген бөліктегі толқын оң жақтағынан биік."
    ],
    "newData": [
      "В карте нет прямого измерения числа активных нейронов.",
      "There is no direct count of active neurons.",
      "Белсенді нейрон саны тікелей өлшенбеген."
    ],
    "task": [
      "Почему нельзя пересчитать амплитуду в число нейронов?",
      "Why cannot amplitude give a neuron count?",
      "Амплитудадан нейрон санын неге есептей алмаймыз?"
    ],
    "mechanism": [
      "Амплитуда на скальпе зависит и от генератора, и от передачи через ткани.",
      "Scalp amplitude depends on both the generator and transmission through tissue.",
      "Бас терісіндегі амплитуда генераторға да, тіндер арқылы берілуге де тәуелді."
    ],
    "options": [
      [
        "1",
        [
          "Изменился путь от источника к электроду",
          "The path from source to electrode differs",
          "Көзден электродқа дейінгі жол бөлек"
        ],
        [
          "Один и тот же фон может регистрироваться с разной амплитудой.",
          "The same background may be recorded at different amplitudes.",
          "Бір фон әртүрлі амплитудамен жазылуы мүмкін."
        ],
        [
          "Электрод не считает нейроны.",
          "An electrode does not count neurons.",
          "Электрод нейрон санамайды."
        ]
      ],
      [
        "2",
        [
          "Более высокая волна означает больше нейронов",
          "A taller wave means more neurons",
          "Биік толқын көбірек нейронды білдіреді"
        ],
        [
          "Прямого подсчёта нет.",
          "There is no direct count.",
          "Тікелей санақ жоқ."
        ],
        [
          "Такая связь не следует из амплитуды.",
          "That relationship does not follow from amplitude.",
          "Бұл байланыс амплитудадан шықпайды."
        ]
      ],
      [
        "3",
        [
          "Амплитуда никак не зависит от тканей",
          "Amplitude is independent of tissue",
          "Амплитуда тінге тәуелсіз"
        ],
        [
          "Разница совпадает с изменением черепа.",
          "The difference overlaps the skull change.",
          "Айырма бассүйек өзгерісімен сәйкес."
        ],
        [
          "Ткань может ослаблять и сглаживать сигнал.",
          "Tissue may attenuate and smooth signals.",
          "Тін сигналды әлсіретіп, тегістей алады."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 2,
    "title": [
      "Комментарий для карты",
      "A chart comment",
      "Картаға түсініктеме"
    ],
    "situation": [
      "В момент записи пациент не ощущал головокружения.",
      "The patient felt no dizziness during the EEG.",
      "ЭЭГ жазбасында пациенттің басы айналмаған."
    ],
    "newData": [
      "Есть локальное изменение фона над известным дефектом, без описанного отдельного разряда.",
      "There is altered local background over a known skull defect, with no separate discharge reported.",
      "Белгілі сүйек ақауы үстінде жергілікті фон өзгерген; бөлек разряд сипатталмаған."
    ],
    "task": [
      "Какая формулировка точна?",
      "Which wording is accurate?",
      "Қай тұжырым нақты?"
    ],
    "mechanism": [
      "Находка и жалоба требуют отдельных выводов; межэпизодная запись не подтверждает и не исключает причину приступов.",
      "The finding and complaint warrant separate conclusions; the interspell record cannot confirm or exclude a cause of the spells.",
      "Белгі мен шағым бөлек тұжырымды талап етеді; эпизод арасындағы жазба оның себебін растамайды да, жоққа шығармайды."
    ],
    "options": [
      [
        "1",
        [
          "Эпизоды доказанно эпилептические",
          "The spells are proven epileptic",
          "Эпизодтардың эпилепсиялық екені дәлелденді"
        ],
        [
          "Совпавшего события на записи нет.",
          "No corresponding event is recorded.",
          "Сәйкес оқиға жазылмаған."
        ],
        [
          "Форма фона не заменяет доказательство эпизода.",
          "Background shape is not proof of a spell mechanism.",
          "Фон пішіні эпизод механизмінің дәлелі емес."
        ]
      ],
      [
        "2",
        [
          "Неврологическая причина исключена",
          "A neurological cause is excluded",
          "Неврологиялық себеп жоққа шығарылды"
        ],
        [
          "Запись охватывает только период без жалобы.",
          "The record covers only a symptom-free interval.",
          "Жазба тек шағым жоқ кезеңді қамтиды."
        ],
        [
          "Отсутствие находки вне эпизода не исключает причину.",
          "No finding between spells does not rule out a cause.",
          "Эпизод арасында белгі болмауы себепті жоққа шығармайды."
        ]
      ],
      [
        "3",
        [
          "Локальный фон связан с областью дефекта, причина приступов не установлена",
          "Local background aligns with the defect; spell cause is undetermined",
          "Жергілікті фон ақау аймағымен сәйкес, эпизод себебі анықталмаған"
        ],
        [
          "В итог разделены наблюдение и неопределённость.",
          "The note separates the observation from what is unknown.",
          "Қорытынды бақылауды белгісіздіктен бөледі."
        ],
        [
          "Это не расширяет вывод за пределы записи.",
          "It does not overreach the record.",
          "Бұл жазба шегінен шықпайды."
        ]
      ]
    ]
  }
] as const;

export function m2R36(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m2R36Id,moduleId:2,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-2-"+m2R36Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
