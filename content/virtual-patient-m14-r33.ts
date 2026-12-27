import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m14R33Id = "thalamic-wake-episodes-r33";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Состояния на записи",
    "States on a recording",
    "Жазбадағы күйлер"
  ],
  "intro": [
    "Сопоставьте отметки сна и бодрствования со структурной находкой.",
    "Compare the sleep and wake labels with the structural finding.",
    "Ұйқы мен сергектік белгілерін құрылымдық өзгеріспен салыстырыңыз."
  ],
  "summary": [
    "Нерегулярная смена сна и бодрствования и снижение кратких активаций во сне описывают разные масштабы регуляции в сети с участием таламуса.",
    "Irregular sleep–wake transitions and reduced brief arousals describe different scales of regulation in a network involving the thalamus.",
    "Ұйқы мен сергектіктің ретсіз ауысуы және ұйқыдағы қысқа белсенулердің азаюы таламус қатысатын желі реттелуінің әр масштабын сипаттайды."
  ],
  "facts": [
    [
      "ЭЭГ-мониторинг выполнен через 24 часа после появления симптомов.",
      "EEG monitoring was performed 24 hours after symptoms began.",
      "ЭЭГ мониторингі белгілер басталғаннан 24 сағат өткен соң жүргізілді."
    ],
    [
      "На ЭЭГ отмечены повторяющиеся нерегулярные эпизоды и сна, и бодрствования в дневное и ночное время.",
      "EEG showed irregularly recurring episodes of both sleep and wakefulness during the day and at night.",
      "ЭЭГ-де күндіз де, түнде де ұйқы мен сергектік эпизодтары ретсіз қайталанды."
    ],
    [
      "Опубликован случай двустороннего парамедианного инфаркта таламуса при окклюзии артерии Першерона.",
      "The reported individual had bilateral paramedian thalamic infarction with occlusion of the artery of Percheron.",
      "Жарияланған жағдайда Першерон артериясы бітеліп, таламустың парамедиандық бөлігі екі жақты инфарктке ұшыраған."
    ],
    [
      "Артерия Першерона является вариантом строения: один общий сосуд может снабжать парамедианные отделы обоих таламусов.",
      "The artery of Percheron is a variant in which one vessel can supply the paramedian parts of both thalami.",
      "Першерон артериясы — тамыр құрылысының нұсқасы: бір ортақ тамыр екі таламустың парамедиандық бөлігін қанмен қамтуы мүмкін."
    ],
    [
      "В публикации отдельно сообщается о временном уменьшении кратких активаций (arousals) и нестабильности NREM-сна.",
      "The report separately describes a transient reduction in brief arousals and NREM sleep instability.",
      "Жарияланымда қысқа белсену (arousal) және NREM ұйқысының тұрақсыздығы уақытша азайғаны бөлек сипатталған."
    ],
    [
      "Авторы анализировали острую фазу и период после клинического улучшения; это один опубликованный случай, а не исходная запись до события.",
      "The report compares the acute phase and the period after clinical recovery; this is one published case, not a pre-event baseline recording.",
      "Авторлар жедел кезең мен клиникалық жақсарудан кейінгі кезеңді талдаған; бұл оқиға алдындағы бастапқы жазба емес, бір жарияланған жағдай."
    ]
  ],
  "steps": [
    [
      "onset",
      [
        "Когда получена запись?",
        "When was the record obtained?",
        "Жазба қашан алынды?"
      ],
      0,
      [
        "Что означает отметка 24 часа?",
        "What does 24 hours refer to?",
        "24 сағат нені білдіреді?"
      ],
      [
        "Это интервал от начала симптомов до мониторинга, не время сна и не длительность регистрации.",
        "It is time from symptom onset to monitoring, not sleep time or recording duration.",
        "Бұл белгілер басталғаннан мониторингке дейінгі уақыт, ұйқының не жазбаның ұзақтығы емес."
      ],
      0,
      [
        [
          "start",
          [
            "Интервал от появления симптомов",
            "Interval since symptoms started",
            "Белгілер басталғалы өткен уақыт"
          ],
          0,
          [
            "Привязка к началу симптомов фиксирует фазу наблюдения.",
            "Anchoring to onset places the observation in time.",
            "Белгілер басталған мезетке сүйену бақылау кезеңін анықтайды."
          ]
        ],
        [
          "duration",
          [
            "Точная длительность всей записи",
            "Exact duration of the whole recording",
            "Бүкіл жазбаның нақты ұзақтығы"
          ],
          [
            "Общая длительность в этом фрагменте не указана.",
            "This finding does not specify total duration.",
            "Бұл үзіндіде жалпы ұзақтық көрсетілмеген."
          ],
          [
            "Момент записи и её длительность различаются.",
            "Recording time and duration are distinct.",
            "Жазбаның алынған уақыты мен ұзақтығы екі бөлек ұғым."
          ]
        ],
        [
          "sleep",
          [
            "Человек непрерывно спал сутки",
            "The person slept continuously for a day",
            "Адам бір тәулік үздіксіз ұйықтаған"
          ],
          [
            "Здесь дано время мониторинга, а не время сна.",
            "This gives monitoring timing, not time asleep.",
            "Мұнда ұйқы уақыты емес, бақылау мезеті берілген."
          ],
          [
            "Длительность сна нужна из самой записи.",
            "Sleep duration would need to come from the trace.",
            "Ұйқы ұзақтығын жазбаның өзінен анықтау керек."
          ]
        ]
      ]
    ],
    [
      "timing",
      [
        "Как распределялись состояния?",
        "How were states distributed?",
        "Күйлер қалай таралды?"
      ],
      1,
      [
        "Что теряется при сведении данных к числу часов сна?",
        "What is lost if the data are reduced to total sleep hours?",
        "Деректерді тек ұйқы сағатына шектесек, не жоғалады?"
      ],
      [
        "Суммарная длительность не описывает время и порядок эпизодов.",
        "Total duration does not describe the timing and order of episodes.",
        "Жалпы ұзақтық эпизодтардың уақыты мен ретін сипаттамайды."
      ],
      2,
      [
        [
          "coma",
          [
            "Состояние было непрерывно одним и тем же",
            "The state was continuous and unchanged",
            "Күй үздіксіз және өзгеріссіз болды"
          ],
          [
            "Различили два состояния.",
            "Two states were distinguished.",
            "Екі күй ажыратылды."
          ],
          [
            "Переходы противоречат постоянству одного состояния.",
            "Transitions contradict persistence of a single state.",
            "Ауысулар бір ғана күй сақталды дегенге қайшы."
          ]
        ],
        [
          "reverse",
          [
            "Доказана полная инверсия дня и ночи",
            "A complete day–night reversal is established",
            "Күн мен түннің толық ауысуы дәлелденген"
          ],
          [
            "Сон и бодрствование были в обе части суток.",
            "Sleep and wake occurred in both parts of the day.",
            "Ұйқы да, сергектік те тәуліктің екі бөлігінде байқалған."
          ],
          [
            "Нерегулярность не означает простой переворот фазы.",
            "Irregularity is not a simple phase reversal.",
            "Ретсіздік фазаның жай ауысуы емес."
          ]
        ],
        [
          "alternation",
          [
            "Теряется рисунок чередования",
            "The alternation pattern is lost",
            "Күйлердің кезектесу үлгісі жоғалады"
          ],
          1,
          [
            "Время смены состояний — отдельная характеристика записи.",
            "State transitions provide a separate property of the record.",
            "Күйлердің ауысу уақыты — жазбаның бөлек қасиеті."
          ]
        ]
      ]
    ],
    [
      "site",
      [
        "Где находка?",
        "Where is the lesion?",
        "Ошақ қай жерде?"
      ],
      2,
      [
        "Какой образец локализации описан?",
        "Which localization pattern was reported?",
        "Қандай орналасу үлгісі сипатталған?"
      ],
      [
        "Двусторонняя парамедианная находка согласуется с участием медиальных отделов таламуса в регуляции бодрствования.",
        "The bilateral paramedian finding is compatible with medial thalamic involvement in arousal.",
        "Екі жақты парамедиандық ошақ медиалды таламустың сергектікті реттеуге қатысуына сәйкес."
      ],
      1,
      [
        [
          "one",
          [
            "Только латеральный таламус слева",
            "Only the left lateral thalamus",
            "Тек сол жақ бүйір таламус"
          ],
          [
            "Авторы указали медиальные отделы с двух сторон.",
            "The authors indicated medial areas on both sides.",
            "Авторлар екі жақтағы медиалды бөліктерді көрсеткен."
          ],
          [
            "Односторонняя локализация противоречит описанию.",
            "Unilateral localization contradicts the report.",
            "Бір жақты орналасу сипаттамаға қайшы."
          ]
        ],
        [
          "medial",
          [
            "Парамедианные отделы с обеих сторон",
            "Paramedian regions on both sides",
            "Екі жақтағы парамедиандық бөліктер"
          ],
          2,
          [
            "Локализация поддерживает вклад таламической сети, не изолируя все остальные её узлы.",
            "This supports thalamic network involvement without isolating the other nodes.",
            "Бұл таламус желісінің қатысуын қолдайды, бірақ басқа түйіндердің үлесін дараламайды."
          ]
        ],
        [
          "peripheral",
          [
            "Периферические нервы",
            "Peripheral nerves",
            "Шеткі жүйкелер"
          ],
          [
            "Описан центральный сосудистый очаг.",
            "A central vascular lesion was reported.",
            "Орталық тамырлық ошақ сипатталған."
          ],
          [
            "Периферическая причина не является указанной находкой.",
            "Peripheral nerves are not the reported site.",
            "Көрсетілген ошақ шеткі жүйкелерде емес."
          ]
        ]
      ]
    ],
    [
      "vessel",
      [
        "Один сосуд — две стороны?",
        "One vessel, two sides?",
        "Бір тамыр, екі жақ?"
      ],
      3,
      [
        "Как возможен двусторонний очаг при одной окклюзии?",
        "How could one occlusion affect both sides?",
        "Бір тамыр бітелгенде екі жақ қалай зақымданады?"
      ],
      [
        "Общая перфорирующая артерия может питать две парамедианные зоны.",
        "A common perforating artery can supply both paramedian territories.",
        "Бір ортақ тесіп өтетін артерия екі парамедиандық аймақты қанмен қамтуы мүмкін."
      ],
      1,
      [
        [
          "mandatory",
          [
            "Всегда необходимы две отдельные окклюзии",
            "Two independent occlusions are always required",
            "Әрдайым екі бөлек бітелу қажет"
          ],
          [
            "Вариант предусматривает общий ствол.",
            "This variant has a common trunk.",
            "Бұл нұсқада ортақ тамыр діңі бар."
          ],
          [
            "При общей артерии две зоны не имеют независимых источников в этом сегменте.",
            "With a common artery the territories are not independently supplied at that segment.",
            "Ортақ артерия болса, екі аймақ бұл буында тәуелсіз қан алмайды."
          ]
        ],
        [
          "common",
          [
            "Оба участка зависят от общего сосуда",
            "Both territories depend on a shared vessel",
            "Екі аймақ та ортақ тамырға тәуелді"
          ],
          3,
          [
            "Кровоснабжение общего ствола объясняет анатомическое распределение.",
            "A shared arterial supply accounts for the anatomical distribution.",
            "Ортақ тамырмен қанмен қамтылу ошақтардың таралуын түсіндіреді."
          ]
        ],
        [
          "universal",
          [
            "Этот сосуд устроен так у всех",
            "Everyone has this arterial pattern",
            "Бұл тамыр барлық адамда осылай құрылған"
          ],
          [
            "Это анатомический вариант.",
            "This is an anatomical variant.",
            "Бұл — анатомиялық нұсқа."
          ],
          [
            "Индивидуальную анатомию нельзя считать универсальной.",
            "Individual anatomy is not universal.",
            "Жеке анатомиялық құрылым бәріне ортақ емес."
          ]
        ]
      ]
    ],
    [
      "scales",
      [
        "Минуты и секунды",
        "Longer states and brief events",
        "Ұзақ күйлер және қысқа оқиғалар"
      ],
      4,
      [
        "Противоречит ли спад кратких активаций нерегулярной смене состояний?",
        "Does fewer brief arousals contradict irregular state transitions?",
        "Қысқа белсенудің азаюы күйлердің ретсіз ауысуына қайшы ма?"
      ],
      [
        "Краткая активация внутри сна и эпизоды полноценного сна или бодрствования — разные уровни анализа.",
        "Brief arousal within sleep and episodes of sleep or wake are different levels of analysis.",
        "Ұйқы ішіндегі қысқа белсену мен ұйқы немесе сергектік эпизодтары — талдаудың бөлек деңгейлері."
      ],
      2,
      [
        [
          "contradict",
          [
            "Да, это один показатель",
            "Yes, they are the same measure",
            "Иә, бұл бір ғана көрсеткіш"
          ],
          [
            "Активации описаны отдельно.",
            "Arousals were reported separately.",
            "Белсенулер бөлек сипатталған."
          ],
          [
            "Уровни микро- и макроструктуры не следует складывать в один показатель.",
            "Microstructure and macrostructure are not interchangeable.",
            "Микроқұрылым мен макроқұрылым бірін-бірі алмастырмайды."
          ]
        ],
        [
          "greater",
          [
            "Это доказывает учащение микропробуждений",
            "This proves more brief arousals",
            "Бұл қысқа белсенудің жиілегенін дәлелдейді"
          ],
          [
            "Авторы указали их временное снижение.",
            "The authors report a transient reduction.",
            "Авторлар уақытша азайғанын хабарлаған."
          ],
          [
            "Нерегулярность эпизодов не задаёт направление изменений кратких событий.",
            "Episode irregularity does not specify how brief events change.",
            "Эпизодтардың ретсіздігі қысқа оқиғалардың өзгеріс бағытын көрсетпейді."
          ]
        ],
        [
          "different",
          [
            "Нет, оцениваются разные процессы",
            "No, the measures are distinct",
            "Жоқ, өлшемдер әртүрлі"
          ],
          4,
          [
            "Менее частые краткие активации могут сосуществовать с неупорядоченным распределением сна.",
            "Fewer brief arousals can coexist with disorganized sleep timing.",
            "Қысқа белсенудің азаюы ұйқы уақытының ретсіз таралуымен қатар жүруі мүмкін."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Сравнение во времени",
        "Comparison over time",
        "Уақыт бойынша салыстыру"
      ],
      5,
      [
        "Чего не устанавливает такой дизайн?",
        "What cannot this design establish?",
        "Бұл бақылау нені анықтай алмайды?"
      ],
      [
        "Последовательность одного случая не устанавливает прежнюю индивидуальную норму или общую траекторию восстановления.",
        "One case sequence cannot establish a premorbid baseline or a universal recovery trajectory.",
        "Бір жағдайдың реттілігі оқиға алдындағы жеке норманы да, қалпына келудің ортақ бағытын да анықтай алмайды."
      ],
      0,
      [
        [
          "baseline",
          [
            "Личную норму до события и общий прогноз",
            "Premorbid baseline and a general prognosis",
            "Бұрынғы жеке норма және ортақ болжам"
          ],
          5,
          [
            "Для этих выводов нужны исходные данные и более широкая выборка.",
            "These claims need baseline data and a broader sample.",
            "Бұл тұжырымдарға бастапқы деректер мен кеңірек іріктеме қажет."
          ]
        ],
        [
          "observation",
          [
            "Сам факт сравнения фаз",
            "Whether phases were compared",
            "Кезеңдер салыстырылғаны"
          ],
          [
            "Острая и более поздняя фазы анализировались.",
            "The acute and later phases were analyzed.",
            "Жедел және кейінгі кезеңдер талданған."
          ],
          [
            "Наличие двух фаз как раз следует из построения исследования.",
            "The two phases are explicitly part of the design.",
            "Екі кезеңнің болуы зерттеу құрылымында анық көрсетілген."
          ]
        ],
        [
          "anatomy",
          [
            "Локализацию описанного очага",
            "Location of the reported lesion",
            "Сипатталған ошақтың орны"
          ],
          [
            "Очаг в парамедианных зонах был описан.",
            "The paramedian lesion was documented.",
            "Парамедиандық аймақтағы ошақ сипатталған."
          ],
          [
            "Ограничение касается переноса результатов, не опубликованной анатомии.",
            "The limitation concerns generalization, not the reported anatomy.",
            "Шектеу жарияланған анатомияға емес, нәтижені жалпылауға қатысты."
          ]
        ]
      ]
    ]
  ]
};
export function m14R33(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m14R33Id,moduleId:14,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Luigetti et al. (2011). Bilateral thalamic stroke transiently reduces arousals and NREM sleep instability.","href":"https://pubmed.ncbi.nlm.nih.gov/21059468/"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/14/cases?lang="+language,title:L(["Задачи модуля 14","Module 14 cases","14-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-14-"+m14R33Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
