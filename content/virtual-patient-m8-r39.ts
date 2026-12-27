import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m8R39Id = "the-faded-red-sign";
const meta = {
  "title": [
    "Выцветшая вывеска",
    "The Faded Sign",
    "Өңі кеткен маңдайша"
  ],
  "opening": [
    "Вымышленная пациентка, 33 года, после эпизода боли за левым глазом и затуманенного зрения снова читает мелкие буквы. Красная вывеска левым глазом всё ещё кажется бледнее.",
    "A fictional 33-year-old patient can read small print again after an episode of pain behind her left eye and blurred vision. A red sign still looks paler to the left eye.",
    "Ойдан шығарылған 33 жастағы пациент сол көзінің артындағы ауырсыну мен бұлыңғыр көруден кейін ұсақ әріпті қайта оқиды. Сол көзіне қызыл маңдайша әлі солғындау көрінеді."
  ],
  "summary": [
    "Восстановление чтения не требует нормализации задержки во всём зрительном пути; вызванный ответ указывает на функциональную асимметрию, а не на точную тканевую причину.",
    "Reading acuity can recover without normalized visual pathway timing; an evoked response shows functional asymmetry, not its precise tissue cause.",
    "Оқу жітілігі көру жолының уақыт көрсеткіші қалыпқа келмей-ақ жақсаруы мүмкін; шақырылған жауап нақты тіндік себепті емес, қызметтік асимметрияны көрсетеді."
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
  "citation": "Halliday, McDonald & Mushin (1972), Delayed visual evoked response in optic neuritis",
  "href": "https://pubmed.ncbi.nlm.nih.gov/4112367/"
} as const;
const rows = [
  {
    "key": "complaint",
    "correct": 1,
    "title": [
      "Одна вывеска",
      "One sign",
      "Бір маңдайша"
    ],
    "situation": [
      "Эпизод затуманивания уже прошёл.",
      "Blur has already resolved.",
      "Бұлыңғыр көру басылған."
    ],
    "newData": [
      "С коррекцией пациентка читает одинаковую строку каждым глазом, но левым видит красный бледнее.",
      "With correction she reads the same line with either eye, but red looks paler on the left.",
      "Түзетумен екі көз де бір жолды оқиды, бірақ сол көз қызылды солғындау көреді."
    ],
    "task": [
      "Что следует из заметки?",
      "What follows from the note?",
      "Жазбадан не шығады?"
    ],
    "mechanism": [
      "Острота и цветоощущение характеризуют разные стороны зрительной функции.",
      "Acuity and colour appearance capture different visual functions.",
      "Көру жітілігі мен түс сезінуі көру қызметінің бөлек қырлары."
    ],
    "options": [
      [
        "1",
        [
          "Обе функции одинаковы",
          "Both functions are equal",
          "Екі қызмет бірдей"
        ],
        [
          "Восприятие красного различается.",
          "Red appearance differs.",
          "Қызылды қабылдау бөлек."
        ],
        [
          "Совпадение строки не уравнивает цвет.",
          "The same line does not establish equal colour perception.",
          "Бір жолды оқу түсті теңестірмейді."
        ]
      ],
      [
        "2",
        [
          "Чтение восстановилось, цветовое отличие осталось",
          "Reading recovered, colour difference remains",
          "Оқу жақсарған, түс айырмасы қалған"
        ],
        [
          "Показатели расходятся.",
          "The measures dissociate.",
          "Көрсеткіштер бірдей емес."
        ],
        [
          "Один показатель не оценивает весь путь.",
          "One measure cannot characterize the entire pathway.",
          "Бір өлшем бүкіл жолды сипаттамайды."
        ]
      ],
      [
        "3",
        [
          "Левый глаз не видит букв",
          "The left eye cannot see letters",
          "Сол көз әріп көрмейді"
        ],
        [
          "Слева прочитана та же строка.",
          "The same line is read on the left.",
          "Сол көз сол жолды оқиды."
        ],
        [
          "Это не полная потеря зрения.",
          "This is not complete loss of vision.",
          "Бұл көрудің толық жоғалуы емес."
        ]
      ]
    ]
  },
  {
    "key": "eye",
    "correct": 2,
    "title": [
      "Каждый глаз отдельно",
      "Each eye separately",
      "Әр көз бөлек"
    ],
    "situation": [
      "Асимметрия сохраняется при попеременном использовании глаз.",
      "The asymmetry persists when the eyes are used separately.",
      "Көздерді кезек қолданғанда айырма сақталады."
    ],
    "newData": [
      "Красный бледнее при пользовании левым глазом, а не только в левой половине сцены.",
      "Red looks paler through the left eye, not just in the left half of the scene.",
      "Қызыл көріністің сол жартысында ғана емес, сол көзбен қарағанда солғын."
    ],
    "task": [
      "Что лучше описывает распределение?",
      "Which description fits the distribution?",
      "Таралуды не жақсы сипаттайды?"
    ],
    "mechanism": [
      "Различие между глазами поддерживает асимметричный вход до общего представления половин поля, но не локализует его само по себе.",
      "An inter-eye difference supports an asymmetric input before shared hemifield representation, but does not localize on its own.",
      "Көзаралық айырма ортақ өріс көрінісіне дейінгі кіріс асимметриясын қолдайды, бірақ жалғыз өзі орнын көрсетпейді."
    ],
    "options": [
      [
        "1",
        [
          "Слева одно и то же полуполе у обоих глаз",
          "The same left hemifield in both eyes",
          "Екі көзде бірдей сол өріс"
        ],
        [
          "Указан определённый глаз, не сторона сцены.",
          "A particular eye is described, not scene side.",
          "Көрініс жағы емес, нақты көз көрсетілген."
        ],
        [
          "Глаз и полуполе не синонимы.",
          "Eye and hemifield are not synonymous.",
          "Көз бен жарты өріс бір ұғым емес."
        ]
      ],
      [
        "2",
        [
          "Только различие при обоих открытых глазах",
          "Difference only with both eyes open",
          "Айырма тек екі көз ашықта"
        ],
        [
          "Её описали раздельно для каждого глаза.",
          "It was reported with eyes tested separately.",
          "Айырма көздер бөлек қаралғанда айтылған."
        ],
        [
          "Она не требует одновременного пользования глазами.",
          "It does not require both eyes together.",
          "Екі көзді қатар қолдану қажет емес."
        ]
      ],
      [
        "3",
        [
          "Межглазная асимметрия",
          "An inter-eye asymmetry",
          "Көзаралық асимметрия"
        ],
        [
          "Отчёт зависит от используемого глаза.",
          "The report depends on which eye is used.",
          "Жауап қай көз қолданылғанына тәуелді."
        ],
        [
          "Дальнейшие уже записанные данные помогут локализации.",
          "Other archived evidence can refine localization.",
          "Өзге архивтік дерек орынды нақтылай алады."
        ]
      ]
    ]
  },
  {
    "key": "timing",
    "correct": 0,
    "title": [
      "Пики ответа",
      "Response peaks",
      "Жауап шыңдары"
    ],
    "situation": [
      "Карта содержит воспроизводимые ответы на одинаковый рисунок для каждого глаза.",
      "The chart has reproducible responses to the same pattern for each eye.",
      "Картада әр көзге бірдей бейнеден қайталанатын жауап бар."
    ],
    "newData": [
      "Вершина ответа слева 132 мс, справа 104 мс при одинаковой коррекции.",
      "Peak timing is 132 ms left and 104 ms right with matched correction.",
      "Түзету бірдей: шың солда 132 мс, оңда 104 мс."
    ],
    "task": [
      "Что действительно измерено?",
      "What was measured directly?",
      "Тікелей не өлшенді?"
    ],
    "mechanism": [
      "Латентность — время до коркового ответа, а не амплитуда и не число волокон.",
      "Latency is time to a cortical response, not amplitude or fibre count.",
      "Латенттілік — қыртыстық жауапқа дейінгі уақыт, амплитуда не талшық саны емес."
    ],
    "options": [
      [
        "1",
        [
          "Слева пик запаздывает на 28 мс",
          "The left peak is 28 ms later",
          "Сол шың 28 мс кеш"
        ],
        [
          "Разность времён равна 132−104.",
          "The time difference is 132−104.",
          "Уақыт айырмасы 132−104."
        ],
        [
          "Задержка совместима с нарушенной передачей зрительного сигнала.",
          "The delay fits altered visual signal transmission.",
          "Кідіріс көру сигналының өзгерген берілуіне сай."
        ]
      ],
      [
        "2",
        [
          "Слева амплитуда больше на 28 мкВ",
          "Left amplitude is 28 μV higher",
          "Сол амплитуда 28 мкВ жоғары"
        ],
        [
          "Числа даны в миллисекундах.",
          "The values are in milliseconds.",
          "Мәндер миллисекундпен берілген."
        ],
        [
          "Размер сигнала нельзя получить из задержки.",
          "Signal size cannot be obtained from delay.",
          "Сигнал мөлшері кідірістен шықпайды."
        ]
      ],
      [
        "3",
        [
          "Справа пик запаздывает",
          "The right peak is later",
          "Оң шың кеш"
        ],
        [
          "104 мс раньше 132 мс.",
          "104 ms precedes 132 ms.",
          "104 мс 132 мс-тан ерте."
        ],
        [
          "Стороны нельзя поменять местами.",
          "The sides cannot be reversed.",
          "Жақтардың орнын ауыстыруға болмайды."
        ]
      ]
    ]
  },
  {
    "key": "retina",
    "correct": 1,
    "title": [
      "Сведения о сетчатке",
      "Retinal information",
      "Торқабық дерегі"
    ],
    "situation": [
      "Структурная запись не описывает макулярного поражения.",
      "Structural records do not describe a macular lesion.",
      "Құрылымдық жазбада макула зақымы сипатталмаған."
    ],
    "newData": [
      "При этом одно и то же изображение предъявлялось с соответствующей оптической коррекцией.",
      "The same pattern was seen with appropriate optical correction.",
      "Бірдей бейне лайық оптикалық түзетумен көрсетілген."
    ],
    "task": [
      "Что ослабляет этот контроль?",
      "What does this comparison weaken?",
      "Бұл бақылау нені әлсіретеді?"
    ],
    "mechanism": [
      "Сопоставимый оптический вход уменьшает, но не устраняет все альтернативы задержки до зрительного нерва.",
      "Comparable optical input weakens but does not eliminate all alternatives before the optic nerve.",
      "Салыстырмалы оптикалық кіріс көру жүйкесіне дейінгі баламаларды әлсіретеді, толық жоймайды."
    ],
    "options": [
      [
        "1",
        [
          "Любую возможность другой причины",
          "Every possibility of another cause",
          "Басқа себептің кез келген мүмкіндігін"
        ],
        [
          "Отчёт не исследует каждую ткань.",
          "The report does not assess every tissue.",
          "Есеп әр тінді бағаламайды."
        ],
        [
          "Контроль ограничен указанными условиями.",
          "The control applies only to the stated conditions.",
          "Бақылау берілген жағдайлармен шектеледі."
        ]
      ],
      [
        "2",
        [
          "Большую разницу резкости как простое объяснение",
          "Major blur difference as a simple explanation",
          "Айқындықтың үлкен айырмасын қарапайым түсінік ретінде"
        ],
        [
          "Условия коррекции сопоставлены.",
          "Corrected viewing conditions are comparable.",
          "Түзетілген жағдайлар салыстырмалы."
        ],
        [
          "Остаётся рассмотреть передачу вдоль пути.",
          "Transmission along the pathway remains relevant.",
          "Жол бойындағы берілу әлі өзекті."
        ]
      ],
      [
        "3",
        [
          "Замедление при том же входе",
          "Slowing despite matched input",
          "Бірдей кірістегі баяулау"
        ],
        [
          "Временная разница сохранялась в записях.",
          "Timing difference persists in the recordings.",
          "Уақыт айырмасы жазбада сақталған."
        ],
        [
          "Контроль не удаляет наблюдаемое различие.",
          "The comparison does not remove the observed finding.",
          "Салыстыру байқалған айырманы жоймайды."
        ]
      ]
    ]
  },
  {
    "key": "history",
    "correct": 2,
    "title": [
      "Данные предыдущего визита",
      "Previous-visit record",
      "Алдыңғы қаралу дерегі"
    ],
    "situation": [
      "В архиве указан прежний эпизод воспалительного поражения левого зрительного нерва.",
      "Prior left optic neuritis is documented in the archive.",
      "Архивте сол көру жүйкесінің бұрын қабынғаны жазылған."
    ],
    "newData": [
      "Острой боли уже нет; задержка и отличие красного остались на той же стороне.",
      "Acute pain is gone; latency and colour differences remain on the same side.",
      "Жедел ауырсыну жоқ; кідіріс пен түс айырмасы сол жақта қалған."
    ],
    "task": [
      "Как связать записи осторожно?",
      "How should the record be linked cautiously?",
      "Жазбаларды қалай сақтықпен байланыстырамыз?"
    ],
    "mechanism": [
      "После воспаления скорость проведения может оставаться изменённой даже при улучшении остроты.",
      "After inflammation, conduction timing can remain altered despite better acuity.",
      "Қабынудан кейін жітілік жақсарса да өткізу уақыты өзгерген күйде қалуы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Боли нет, значит всё восстановлено",
          "No pain means full recovery",
          "Ауырсыну жоқ, демек толық қалпына келген"
        ],
        [
          "Задержка всё ещё измерима.",
          "A delay is still measurable.",
          "Кідіріс әлі өлшенеді."
        ],
        [
          "Боль и скорость — разные показатели.",
          "Pain and timing are different measures.",
          "Ауырсыну мен уақыт бөлек өлшемдер."
        ]
      ],
      [
        "2",
        [
          "Задержка доказывает новое обострение",
          "Delay proves a new relapse",
          "Кідіріс жаңа өршуді дәлелдейді"
        ],
        [
          "Нового ухудшения в карте нет.",
          "No new decline is recorded.",
          "Картада жаңа нашарлау жоқ."
        ],
        [
          "Остаточный признак не датирует активность воспаления.",
          "A residual finding does not date inflammatory activity.",
          "Қалдық белгі қабыну белсенділігінің уақытын көрсетпейді."
        ]
      ],
      [
        "3",
        [
          "Возможен остаточный функциональный эффект",
          "A residual functional effect is plausible",
          "Қалдық қызметтік әсер ықтимал"
        ],
        [
          "Сторона жалобы и задержки совпадает с прежней записью.",
          "Symptom and delay share the previously affected side.",
          "Белгі мен кідіріс бұрын зақымдалған жақта."
        ],
        [
          "Это связь, не гистологическое доказательство.",
          "This is a link, not histological proof.",
          "Бұл байланыс, гистологиялық дәлел емес."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Итог для пациента",
      "Summary for the patient",
      "Пациентке қорытынды"
    ],
    "situation": [
      "Пациентка спрашивает, означает ли чтение мелких букв полное восстановление.",
      "She asks whether reading small letters means complete recovery.",
      "Ол ұсақ әріп оқу толық қалпына келуді білдіре ме деп сұрайды."
    ],
    "newData": [
      "Запись подтверждает хорошее чтение и разницу времени; тканевая причина прямо не измерена.",
      "The record documents good reading and timing asymmetry, not a direct tissue measurement.",
      "Жазба жақсы оқу мен уақыт айырмасын растайды, тінді тікелей өлшемейді."
    ],
    "task": [
      "Какой вывод корректен?",
      "Which conclusion is sound?",
      "Қай қорытынды дұрыс?"
    ],
    "mechanism": [
      "Поведенческое улучшение и физиологическая задержка могут сосуществовать.",
      "Behavioral recovery and physiological delay can coexist.",
      "Әрекеттік қалпына келу мен физиологиялық кідіріс қатар болуы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Чтение восстановилось, но время ответа не симметрично",
          "Reading recovered but response timing remains asymmetric",
          "Оқу қалпына келген, жауап уақыты әлі асимметриялы"
        ],
        [
          "В итог входят оба наблюдения.",
          "Both observations are retained.",
          "Екі бақылау да сақталады."
        ],
        [
          "Ни одно не отменяет другое.",
          "Neither invalidates the other.",
          "Бірі екіншісін жоққа шығармайды."
        ]
      ],
      [
        "2",
        [
          "Измерен точный объём исчезнувшего миелина",
          "Exact myelin loss was measured",
          "Жоғалған миелиннің дәл көлемі өлшенді"
        ],
        [
          "Наблюдение даёт время ответа.",
          "The measure is response timing.",
          "Өлшем жауап уақытын береді."
        ],
        [
          "Из времени не получают объём ткани.",
          "Timing cannot give tissue volume.",
          "Уақыттан тін көлемі шықпайды."
        ]
      ],
      [
        "3",
        [
          "Весь зрительный путь полностью нормален",
          "The visual pathway is fully normal",
          "Бүкіл көру жолы толық қалыпты"
        ],
        [
          "Межглазная задержка осталась.",
          "An inter-eye delay remains.",
          "Көзаралық кідіріс қалған."
        ],
        [
          "Один хороший результат не отменяет остальные.",
          "One good result does not override other findings.",
          "Бір жақсы нәтиже басқаларын жоймайды."
        ]
      ]
    ]
  }
] as const;

export function m8R39(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m8R39Id,moduleId:8,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-8-"+m8R39Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
