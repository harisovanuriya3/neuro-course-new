import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m3R40Id = "burning-through-the-socks";
const meta = {
  "title": [
    "Ощущение под носками",
    "A Feeling Under the Socks",
    "Шұлық астындағы сезім"
  ],
  "opening": [
    "Вымышленная пациентка, 52 года, несколько месяцев чувствует жжение в обеих стопах по вечерам. Иногда даже мягкие носки неприятны, но ходить и подниматься по лестнице она может.",
    "A fictional 52-year-old woman has had burning in both feet for several months in the evening. Even soft socks sometimes hurt, but she can walk and climb stairs.",
    "Ойдан шығарылған 52 жастағы әйелдің бірнеше ай бойы кешке екі табаны ашиды. Кейде жұмсақ шұлық та жайсыз, бірақ жүріп, баспалдақпен көтеріле алады."
  ],
  "summary": [
    "Болевые и температурные сигналы тонких волокон могут нарушаться при нормальном стандартном исследовании крупных волокон; сочетание признаков не определяет этиологию.",
    "Pain and temperature signaling through small fibres can be abnormal despite preserved routine large-fibre conduction; the pattern does not establish etiology.",
    "Ірі талшықтардың стандартты өткізуі қалыпты болса да, жіңішке талшықтардың ауырсыну және температура сигналы бұзылуы мүмкін; үлгі этиологияны анықтамайды."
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
  "citation": "Devigili et al. (2008), The diagnostic criteria for small fibre neuropathy: from symptoms to neuropathology",
  "href": "https://pubmed.ncbi.nlm.nih.gov/18524793/"
} as const;
const rows = [
  {
    "key": "socks",
    "correct": 1,
    "title": [
      "Ощущение и нагрузка",
      "Sensation and workload",
      "Сезім және жүктеме"
    ],
    "situation": [
      "Пациентка описывает стопы в покое вечером.",
      "She describes her feet at rest in the evening.",
      "Пациент кешкі тыныштықтағы табанын сипаттайды."
    ],
    "newData": [
      "Лёгкий контакт носка иногда вызывает боль, хотя нагрузка ходьбой переносится.",
      "Light sock contact sometimes hurts, although walking is tolerated.",
      "Шұлықтың жеңіл жанасуы кейде ауырады, бірақ жүре алады."
    ],
    "task": [
      "Что точнее описывает симптом?",
      "What best describes this symptom?",
      "Белгіні не дәлірек сипаттайды?"
    ],
    "mechanism": [
      "Боль от обычно безболезненного прикосновения — сенсорный феномен, не признак утраты силы.",
      "Pain from ordinarily innocuous touch is a sensory phenomenon, not loss of motor strength.",
      "Әдетте ауыртпайтын жанасудан ауырсыну — сезімталдық құбылысы, күштің жоғалуы емес."
    ],
    "options": [
      [
        "1",
        [
          "Боль возникает только при нагрузке",
          "Only workload causes pain",
          "Ауырсыну тек жүктемеден"
        ],
        [
          "Жжение появляется и в покое.",
          "Burning also occurs at rest.",
          "Ашу тыныштықта да болады."
        ],
        [
          "Нагрузка не обязательна для жалобы.",
          "Exertion is not necessary for the symptom.",
          "Шағым үшін жүктеме міндетті емес."
        ]
      ],
      [
        "2",
        [
          "Обычное касание иногда болезненно",
          "Ordinary touch is sometimes painful",
          "Әдеттегі жанасу кейде ауыртады"
        ],
        [
          "Триггер лёгкий, а ощущение болезненное.",
          "The trigger is light but the sensation hurts.",
          "Әсер жеңіл, бірақ сезім ауыртады."
        ],
        [
          "Это совместимо с механической аллодинией, не специфичной для одной причины.",
          "This fits mechanical allodynia, not unique to one cause.",
          "Бұл механикалық аллодинияға сай, бір себепке ғана тән емес."
        ]
      ],
      [
        "3",
        [
          "Стопы неизменно парализованы",
          "The feet are persistently paralyzed",
          "Табандар тұрақты салданған"
        ],
        [
          "Пациентка свободно ходит.",
          "She walks independently.",
          "Пациент өздігінен жүреді."
        ],
        [
          "Сенсорная жалоба не равна параличу.",
          "A sensory complaint is not paralysis.",
          "Сезімдік шағым салдану емес."
        ]
      ]
    ]
  },
  {
    "key": "modal",
    "correct": 2,
    "title": [
      "Граница у пальцев",
      "A boundary at the toes",
      "Башпай маңындағы шек"
    ],
    "situation": [
      "В карте разные ощущения отмечены раздельно.",
      "The chart separates sensory modalities.",
      "Карта сезім түрлерін бөлек көрсетеді."
    ],
    "newData": [
      "На обеих стопах холод и укол ощущаются слабее дистально; вибрация и положение пальца распознаются.",
      "Both feet show reduced distal cold and pin sensation; vibration and toe position are recognized.",
      "Екі табан ұшында суық пен шаншу әлсіз, діріл мен башпай қалпы танылады."
    ],
    "task": [
      "Какие функции выбиваются из общего рисунка?",
      "Which modalities stand out as impaired?",
      "Қай сезім түрлері бұзылған?"
    ],
    "mechanism": [
      "Холод и укол вовлекают тонкие волокна, тогда как вибрация и положение существенно опираются на крупные.",
      "Cold and pin sensation involve small fibres, while vibration and position strongly depend on large fibres.",
      "Суық пен шаншуға жіңішке талшықтар қатысады; діріл мен қалыпты сезу көбіне ірі талшыққа сүйенеді."
    ],
    "options": [
      [
        "1",
        [
          "Только положение пальца",
          "Toe position alone",
          "Тек башпай қалпы"
        ],
        [
          "Положение распознаётся.",
          "Position is recognized.",
          "Қалып танылады."
        ],
        [
          "Это сохранная функция в карте.",
          "This function is retained in the chart.",
          "Бұл қызмет картада сақталған."
        ]
      ],
      [
        "2",
        [
          "Все модальности одинаково снижены",
          "All modalities are equally impaired",
          "Барлық сезім бірдей төмен"
        ],
        [
          "Показатели расходятся.",
          "The measures differ.",
          "Көрсеткіштер әртүрлі."
        ],
        [
          "Рисунок избирательный, не общий.",
          "Loss is selective, not uniform.",
          "Бұзылыс таңдамалы, жалпы емес."
        ]
      ],
      [
        "3",
        [
          "Преимущественно холод и укол",
          "Mainly cold and pin sensation",
          "Негізінен суық пен шаншу"
        ],
        [
          "Они снижены у пальцев ног.",
          "They are reduced at the toes.",
          "Олар башпайда төмен."
        ],
        [
          "Избирательность помогает сформулировать гипотезу.",
          "Selectivity guides the hypothesis.",
          "Таңдамалылық жорамал жасауға көмектеседі."
        ]
      ]
    ]
  },
  {
    "key": "routine",
    "correct": 0,
    "title": [
      "Нормальная строка отчёта",
      "A normal report line",
      "Есептегі қалыпты жол"
    ],
    "situation": [
      "Пациентка приносит обычный отчёт по проведению нервов ног.",
      "She brings a routine leg nerve conduction report.",
      "Пациент аяқ жүйкелерінің стандартты өткізу есебін әкелді."
    ],
    "newData": [
      "Лаборатория не отметила снижения стандартных моторных и чувствительных ответов.",
      "The laboratory reports no reduction in routine motor or sensory responses.",
      "Зертхана стандартты моторлық пен сезімтал жауаптың төмендеуін таппаған."
    ],
    "task": [
      "Исключает ли это участие тонких волокон?",
      "Does this rule out small-fibre involvement?",
      "Бұл жіңішке талшық қатысын жоққа шығара ма?"
    ],
    "mechanism": [
      "Стандартные ответы преимущественно отражают крупные миелинизированные волокна и обычно не оценивают тонкие напрямую.",
      "Routine responses primarily reflect large myelinated fibres and do not directly assess small fibres.",
      "Стандартты жауаптар негізінен ірі миелинді талшықты көрсетеді, жіңішке талшықты тікелей бағаламайды."
    ],
    "options": [
      [
        "1",
        [
          "Нет, эти ответы не измеряют тонкие волокна напрямую",
          "No, these responses do not directly measure small fibres",
          "Жоқ, бұл жауаптар жіңішке талшықты тікелей өлшемейді"
        ],
        [
          "Отчёт и жалоба могут сосуществовать.",
          "The report and symptom can coexist.",
          "Есеп пен шағым қатар болуы мүмкін."
        ],
        [
          "Нормальный показатель имеет ограниченную область применения.",
          "A normal result has a limited scope.",
          "Қалыпты нәтиженің қолдану аясы шектеулі."
        ]
      ],
      [
        "2",
        [
          "Да, любой нервный механизм исключён",
          "Yes, every neural mechanism is excluded",
          "Иә, кез келген жүйкелік механизм жоққа шықты"
        ],
        [
          "Отчёт охватывает не все классы волокон.",
          "The report does not cover all fibre classes.",
          "Есеп талшықтың барлық түрін қамтымайды."
        ],
        [
          "Нельзя расширять отрицательный вывод за пределы метода.",
          "A negative inference cannot exceed the method.",
          "Теріс қорытынды әдіс шегінен аспауы керек."
        ]
      ],
      [
        "3",
        [
          "Нормальный ответ доказывает поломку аппаратуры",
          "Normal responses prove equipment failure",
          "Қалыпты жауап аспап ақауын дәлелдейді"
        ],
        [
          "В протоколе технической ошибки нет.",
          "No technical error is documented.",
          "Хаттамада техникалық қате жоқ."
        ],
        [
          "Разные методы оценивают разные функции.",
          "Different methods assess different functions.",
          "Әртүрлі әдіс түрлі қызметті бағалайды."
        ]
      ]
    ]
  },
  {
    "key": "pattern",
    "correct": 1,
    "title": [
      "Обе стопы",
      "Both feet",
      "Екі табан"
    ],
    "situation": [
      "История началась с пальцев обеих стоп.",
      "The history began in the toes on both sides.",
      "Тарих екі аяқтың башпайынан басталған."
    ],
    "newData": [
      "Голени вовлечены меньше, кисти пока не беспокоят.",
      "Shins are less affected; the hands are not yet symptomatic.",
      "Сирақ аз зақымданған, қол басы әзірше мазаламайды."
    ],
    "task": [
      "Какой рисунок поддержан?",
      "Which distribution is supported?",
      "Қай таралу үлгісі қолдау табады?"
    ],
    "mechanism": [
      "Длина-зависимые нарушения могут начинаться в наиболее удалённых участках обеих ног.",
      "Length-dependent disturbances can begin in the most distal parts of both legs.",
      "Ұзындыққа тәуелді бұзылыс екі аяқтың ең ұшқы бөлігінен басталуы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Один дерматом одной ноги",
          "One dermatome in one leg",
          "Бір аяқтың бір дерматомы"
        ],
        [
          "Рисунок симметричен и дистален.",
          "The pattern is symmetric and distal.",
          "Үлгі симметриялы әрі ұштық."
        ],
        [
          "Один односторонний корешок хуже объясняет жалобу.",
          "A single unilateral root fits less well.",
          "Біржақты бір түбір шағымды нашар түсіндіреді."
        ]
      ],
      [
        "2",
        [
          "Двусторонний дистальный градиент",
          "A bilateral distal gradient",
          "Екіжақты ұштық градиент"
        ],
        [
          "Дальние участки вовлечены сильнее.",
          "Farther distal areas are more affected.",
          "Ұшқы аймақтар көбірек әсерленген."
        ],
        [
          "Это совместимо с длина-зависимым паттерном.",
          "This fits a length-dependent pattern.",
          "Бұл ұзындыққа тәуелді үлгіге сәйкес."
        ]
      ],
      [
        "3",
        [
          "Изолированное поражение кистей",
          "Isolated hand involvement",
          "Тек қол басы зақымданған"
        ],
        [
          "Кисти не беспокоят.",
          "Hands are not symptomatic.",
          "Қол басы мазаламайды."
        ],
        [
          "Распределение относится прежде всего к стопам.",
          "The distribution mainly involves the feet.",
          "Таралу негізінен табанға қатысты."
        ]
      ]
    ]
  },
  {
    "key": "structure",
    "correct": 2,
    "title": [
      "Независимое наблюдение",
      "Independent evidence",
      "Тәуелсіз бақылау"
    ],
    "situation": [
      "В архив добавлено уже готовое морфологическое заключение.",
      "An existing pathology report is added to the chart.",
      "Картаға дайын морфологиялық қорытынды қосылды."
    ],
    "newData": [
      "В коже дистальной голени внутриэпидермальных нервных волокон меньше ожидаемого по референсу лаборатории.",
      "Distal-leg skin contains fewer intraepidermal nerve fibres than expected by the laboratory reference.",
      "Сирақтың ұшқы терісінде эпидермисішілік жүйке талшығы зертхана референсінен аз."
    ],
    "task": [
      "Что добавляет это наблюдение?",
      "What does this finding add?",
      "Бұл бақылау нені қосады?"
    ],
    "mechanism": [
      "Структурный показатель дополняет клинические признаки тонковолоконного нарушения, не определяя его причину.",
      "Structural evidence complements clinical signs of small-fibre dysfunction without identifying the cause.",
      "Құрылымдық дерек жіңішке талшық бұзылысының клиникалық белгісін толықтырады, себебін анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Подтверждает отсутствие сенсорного нарушения",
          "It confirms no sensory disorder",
          "Сезім бұзылысы жоқ екенін растайды"
        ],
        [
          "Число волокон снижено по отчёту.",
          "The report flags reduced density.",
          "Есеп тығыздықтың азайғанын көрсетті."
        ],
        [
          "Это не отрицательная находка.",
          "This is not a negative finding.",
          "Бұл теріс нәтиже емес."
        ]
      ],
      [
        "2",
        [
          "Доказывает одну определённую причину",
          "It proves a specific cause",
          "Бір нақты себепті дәлелдейді"
        ],
        [
          "В отчёте указан показатель структуры, не причина.",
          "The report measures structure, not cause.",
          "Есеп себепті емес, құрылымды көрсетеді."
        ],
        [
          "Сходная находка возможна при разных причинах.",
          "Different causes can produce similar findings.",
          "Әртүрлі себеп ұқсас белгі бере алады."
        ]
      ],
      [
        "3",
        [
          "Согласуется с вовлечением тонких волокон",
          "It supports small-fibre involvement",
          "Жіңішке талшық қатысын қолдайды"
        ],
        [
          "Находка дополняет болевые и температурные признаки.",
          "It complements pain and temperature findings.",
          "Бұл ауырсыну мен температура белгілерін толықтырады."
        ],
        [
          "Два источника указывают в одном направлении.",
          "Two sources point in the same direction.",
          "Екі дерек бір бағытты көрсетеді."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Итог для карты",
      "Chart summary",
      "Карта қорытындысы"
    ],
    "situation": [
      "Пациентка спрашивает, что удалось объяснить.",
      "She asks what has been explained.",
      "Пациент нені түсіндіре алғанын сұрайды."
    ],
    "newData": [
      "Симптомы и данные сходятся на дистальном вовлечении тонких волокон, этиология не установлена.",
      "Symptoms and findings converge on distal small-fibre involvement; etiology remains unknown.",
      "Белгілер мен дерек жіңішке ұштық талшықтың қатысына сай; этиология белгісіз."
    ],
    "task": [
      "Какой итог годится?",
      "Which summary is appropriate?",
      "Қай қорытынды орынды?"
    ],
    "mechanism": [
      "Тип и распределение волокон можно описать отдельно от причины их поражения.",
      "Fibre type and distribution can be described separately from cause.",
      "Талшық түрі мен таралуын зақым себебінен бөлек сипаттауға болады."
    ],
    "options": [
      [
        "1",
        [
          "Дистальное тонковолоконное нарушение поддержано; причина не установлена",
          "Distal small-fibre dysfunction is supported; cause unestablished",
          "Ұштық жіңішке талшық бұзылысы қолдау тапқан; себеп анықталмаған"
        ],
        [
          "Вывод сохраняет сходящиеся признаки.",
          "The note retains the converging findings.",
          "Қорытынды үйлесетін деректерді сақтайды."
        ],
        [
          "Не названо заболевание без подтверждения.",
          "No unconfirmed cause is named.",
          "Расталмаған себеп аталмайды."
        ]
      ],
      [
        "2",
        [
          "Обычный отчёт обесценивает кожное заключение",
          "Routine conduction invalidates the skin evidence",
          "Стандартты өткізу тері дерегін жарамсыз етеді"
        ],
        [
          "Они оценивают разные популяции волокон.",
          "They assess different fibre populations.",
          "Олар талшықтың бөлек топтарын бағалайды."
        ],
        [
          "Нормальная строка не противоречит отдельному показателю.",
          "A normal result does not contradict a different measure.",
          "Қалыпты жол басқа өлшемге қайшы емес."
        ]
      ],
      [
        "3",
        [
          "Причина установлена по одному жжению",
          "The cause is established from burning alone",
          "Себеп тек ашудан анықталды"
        ],
        [
          "Жжение относится к нескольким возможным состояниям.",
          "Burning can occur in several conditions.",
          "Ашу бірнеше жағдайда болуы мүмкін."
        ],
        [
          "Симптом не определяет этиологию.",
          "A symptom does not identify etiology.",
          "Белгі этиологияны анықтамайды."
        ]
      ]
    ]
  }
] as const;

export function m3R40(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m3R40Id,moduleId:3,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R40Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
