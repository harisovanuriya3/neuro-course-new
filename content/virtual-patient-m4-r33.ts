import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m4R33Id = "a-bend-in-the-line";
const meta = {
  "title": [
    "Изгиб линии",
    "A Bend in the Trace",
    "Сызықтың иілімі"
  ],
  "opening": [
    "Цифровая модель показывает напряжение мембраны и отдельную дорожку входного сигнала.",
    "A digital model shows membrane voltage alongside a separate input trace.",
    "Цифрлық модель мембрана кернеуін және кіріс сигналын бөлек көрсетеді."
  ],
  "summary": [
    "Ih медленно активируется при гиперполяризации; ниже его потенциала разворота ток направлен внутрь и частично возвращает напряжение к исходному уровню.",
    "Ih slowly activates on hyperpolarization; below its reversal potential inward current partially restores voltage toward baseline.",
    "Ih гиперполяризация кезінде баяу белсенеді; реверсия потенциалынан төмен ішке бағытталған ток кернеуді бастапқы деңгейге қарай ішінара қайтарады."
  ],
  "profile": [
    "Цифровая учебная модель",
    "Digital teaching model",
    "Цифрлық оқу моделі"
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
  "citation": "Funahashi et al. (2003), Role of the hyperpolarization-activated cation current (Ih) in pacemaker activity in area postrema neurons of rat brain slices",
  "href": "https://pubmed.ncbi.nlm.nih.gov/12897173/"
} as const;
const rows = [
  {
    "key": "trace",
    "correct": 0,
    "title": [
      "Две дорожки",
      "Two traces",
      "Екі із"
    ],
    "situation": [
      "Панель показывает вход и напряжение мембраны.",
      "The panel shows input and membrane voltage.",
      "Панель кіріс пен мембрана кернеуін көрсетеді."
    ],
    "newData": [
      "При начале отрицательной ступени напряжение сдвигается от −60 до −82 мВ.",
      "At negative input onset, voltage moves from −60 to −82 mV.",
      "Теріс кіріс басталғанда кернеу −60-тан −82 мВ-қа өзгереді."
    ],
    "task": [
      "Как назвать начальное изменение?",
      "What is the initial change called?",
      "Бастапқы өзгеріс қалай аталады?"
    ],
    "mechanism": [
      "Гиперполяризация означает, что внутри стало более отрицательно относительно внешней стороны.",
      "Hyperpolarization means the inside becomes more negative relative to the outside.",
      "Гиперполяризацияда ішкі жағы сыртқысына қарағанда терісірек болады."
    ],
    "options": [
      [
        "1",
        [
          "Гиперполяризация на 22 мВ",
          "22 mV hyperpolarization",
          "22 мВ гиперполяризация"
        ],
        [
          "Напряжение уменьшилось на 22 мВ.",
          "Voltage decreased by 22 mV.",
          "Кернеу 22 мВ-қа кеміді."
        ],
        [
          "Чем отрицательнее значение, тем ниже потенциал.",
          "A more negative value is a lower potential.",
          "Терісірек мән төмен потенциалға сай."
        ]
      ],
      [
        "2",
        [
          "Деполяризация на 22 мВ",
          "22 mV depolarization",
          "22 мВ деполяризация"
        ],
        [
          "Линия идёт вниз, а не вверх.",
          "The trace goes downward, not upward.",
          "Із жоғары емес, төмен кетеді."
        ],
        [
          "Деполяризация сделала бы напряжение менее отрицательным.",
          "Depolarization would make voltage less negative.",
          "Деполяризация кернеуді азырақ теріс етер еді."
        ]
      ],
      [
        "3",
        [
          "Изменения нет",
          "No change",
          "Өзгеріс жоқ"
        ],
        [
          "На панели два различных значения.",
          "The display has two different values.",
          "Панельде екі түрлі мән бар."
        ],
        [
          "Два отрицательных числа могут различаться.",
          "Two negative values can still differ.",
          "Екі теріс сан да әртүрлі болуы мүмкін."
        ]
      ]
    ]
  },
  {
    "key": "bend",
    "correct": 2,
    "title": [
      "До конца ступени",
      "Before the step ends",
      "Кіріс аяқталмай тұрып"
    ],
    "situation": [
      "Напряжение меняется спустя некоторое время.",
      "Voltage changes after some time.",
      "Біраз уақыттан соң кернеу өзгереді."
    ],
    "newData": [
      "Оно поднимается с −82 до −72 мВ, пока вход по-прежнему отрицательный и постоянный.",
      "It rises from −82 to −72 mV while input is still negative and constant.",
      "Кіріс әлі теріс әрі тұрақты кезде −82-ден −72 мВ-қа көтеріледі."
    ],
    "task": [
      "Как описать этот участок без догадки о канале?",
      "How can we describe this segment without naming a channel?",
      "Арнаны болжамай бұл бөлікті қалай сипаттаймыз?"
    ],
    "mechanism": [
      "Частичное уменьшение гиперполяризации при постоянном входе указывает на изменение внутреннего баланса токов.",
      "Partial recovery during constant input points to a changing balance of internal currents.",
      "Тұрақты кірісте гиперполяризацияның бәсеңдеуі ішкі токтар теңгерімінің өзгерісін көрсетеді."
    ],
    "options": [
      [
        "1",
        [
          "Закончился вход",
          "The input ended",
          "Кіріс аяқталды"
        ],
        [
          "Входная дорожка ещё на ступени.",
          "The input trace is still on the step.",
          "Кіріс ізі әлі сатыда тұр."
        ],
        [
          "Напряжение не является дорожкой входа.",
          "Voltage and input are separate traces.",
          "Кернеу мен кіріс бөлек іздер."
        ]
      ],
      [
        "2",
        [
          "Напряжение вернулось к исходному",
          "Voltage returned to baseline",
          "Кернеу бастапқыға оралды"
        ],
        [
          "−72 мВ всё ещё ниже −60 мВ.",
          "−72 mV is still below −60 mV.",
          "−72 мВ әлі −60 мВ-тан төмен."
        ],
        [
          "Возврат неполный.",
          "Recovery is partial.",
          "Қалпына келу толық емес."
        ]
      ],
      [
        "3",
        [
          "Частичный подъём при продолжающемся входе",
          "Partial recovery while input persists",
          "Кіріс сақталғанда ішінара көтерілу"
        ],
        [
          "От минимума напряжение возросло на 10 мВ.",
          "Voltage rose 10 mV from the minimum.",
          "Кернеу минимумнан 10 мВ-қа көтерілді."
        ],
        [
          "Это описание формы, а не идентификация тока.",
          "This describes shape without identifying the current.",
          "Бұл токты анықтамай, пішінді сипаттайды."
        ]
      ]
    ]
  },
  {
    "key": "switch",
    "correct": 1,
    "title": [
      "Два режима модели",
      "Two model modes",
      "Модельдің екі режимі"
    ],
    "situation": [
      "Модель повторяет тот же вход с отключённым компонентом Ih. Исходный уровень в обоих режимах уравнен.",
      "The model repeats the same input with Ih disabled. Baseline is matched across modes.",
      "Модель сол кірісті Ih өшірілгенде қайталайды. Екі режимнің бастапқы деңгейі теңестірілген."
    ],
    "newData": [
      "Минимум −82 мВ при обоих режимах; позднее −72 с Ih и −81 мВ без Ih.",
      "Minimum −82 mV in both; later −72 with Ih and −81 mV without Ih.",
      "Екеуінде минимум −82 мВ; кеште Ih барда −72, онсыз −81 мВ."
    ],
    "task": [
      "Какой вывод поддерживает контроль?",
      "Which conclusion is supported by the control?",
      "Бақылау қай қорытындыны қолдайды?"
    ],
    "mechanism": [
      "Медленно активируемый Ih прежде всего объясняет позднее расхождение в этом цифровом сравнении.",
      "Slowly activating Ih mainly explains the late divergence in this digital comparison.",
      "Баяу белсенетін Ih осы цифрлық салыстырудағы кеш айырманы басым түсіндіреді."
    ],
    "options": [
      [
        "1",
        [
          "Ih создаёт начальный минимум",
          "Ih creates the early minimum",
          "Ih ерте минимумды жасайды"
        ],
        [
          "Ранний минимум одинаков с компонентом и без него.",
          "The early minimum is identical with and without the component.",
          "Компонент барда да, жоқта да ерте минимум бірдей."
        ],
        [
          "Эти числа не показывают отдельного раннего эффекта.",
          "The numbers do not show a distinct early effect.",
          "Сандар бөлек ерте әсерді көрсетпейді."
        ]
      ],
      [
        "2",
        [
          "Ih даёт большую часть позднего подъёма",
          "Ih accounts for most late recovery",
          "Ih кеш көтерілудің көбін береді"
        ],
        [
          "Поздняя разница между режимами 9 мВ.",
          "The late difference between modes is 9 mV.",
          "Режимдердің кеш айырмасы 9 мВ."
        ],
        [
          "Уравненный старт позволяет сравнить форму после начала.",
          "Matched baseline allows comparison of trace shape after onset.",
          "Тең бастапқы деңгей басталғаннан кейінгі пішінді салыстыруға мүмкіндік береді."
        ]
      ],
      [
        "3",
        [
          "Ih действует только после окончания входа",
          "Ih acts only after input ends",
          "Ih кіріс аяқталғанда ғана әсер етеді"
        ],
        [
          "Расхождение видно до окончания ступени.",
          "The traces diverge before the step ends.",
          "Іздер кіріс сатысы аяқталмай тұрып ажырайды."
        ],
        [
          "Эффект уже развивается при отрицательном входе.",
          "The effect is already developing during negative input.",
          "Әсер теріс кіріс кезінде-ақ дамиды."
        ]
      ]
    ]
  },
  {
    "key": "direction",
    "correct": 0,
    "title": [
      "Знак движущей силы",
      "Sign of the driving force",
      "Қозғаушы күш таңбасы"
    ],
    "situation": [
      "Добавлена карточка свойств модельной проводимости.",
      "A property card is added for the model conductance.",
      "Модель өткізгіштігінің сипаттамасы қосылды."
    ],
    "newData": [
      "Ih переносит катионы; его модельный потенциал разворота −35 мВ. Мембрана сейчас −80 мВ.",
      "Ih carries cations; its model reversal potential is −35 mV. Membrane voltage is −80 mV.",
      "Ih катиондарды өткізеді; модельдегі реверсия потенциалы −35 мВ. Мембрана −80 мВ-та."
    ],
    "task": [
      "Куда направлен суммарный ток через открытые каналы?",
      "Which way does net current through open channels flow?",
      "Ашық арналардағы қорытқы ток қайда бағытталады?"
    ],
    "mechanism": [
      "При положительной проводимости знак тока определяется Vm − Erev; отрицательный ток здесь направлен внутрь.",
      "For positive conductance, Vm − Erev sets current sign; negative current here is inward.",
      "Оң өткізгіштікте ток таңбасын Vm − Erev анықтайды; теріс ток мұнда ішке бағытталады."
    ],
    "options": [
      [
        "1",
        [
          "Внутрь; разность −45 мВ",
          "Inward; difference −45 mV",
          "Ішке; айырма −45 мВ"
        ],
        [
          "Положительный заряд поступает внутрь в сумме.",
          "Net positive charge enters.",
          "Жиынтық оң заряд ішке кіреді."
        ],
        [
          "Такой ток противодействует гиперполяризации.",
          "That current opposes hyperpolarization.",
          "Бұл ток гиперполяризацияға қарсы әсер етеді."
        ]
      ],
      [
        "2",
        [
          "Наружу; разность +45 мВ",
          "Outward; difference +45 mV",
          "Сыртқа; айырма +45 мВ"
        ],
        [
          "Для +45 мВ вычитание выполнено наоборот.",
          "The subtraction was reversed to get +45 mV.",
          "+45 мВ алу үшін азайту кері орындалған."
        ],
        [
          "Считается −80 − (−35), а не наоборот.",
          "Use −80 − (−35), not the reverse.",
          "−80 − (−35) есептеледі, керісінше емес."
        ]
      ],
      [
        "3",
        [
          "Нулевой, поскольку оба значения отрицательны",
          "Zero because both voltages are negative",
          "Екі кернеу теріс, сондықтан нөл"
        ],
        [
          "На панели напряжение не равно потенциалу разворота.",
          "Voltage does not equal reversal potential.",
          "Кернеу реверсия потенциалына тең емес."
        ],
        [
          "Знак каждого уровня не определяет равенство.",
          "The signs do not make the levels equal.",
          "Таңбалары мәндерді тең қылмайды."
        ]
      ]
    ]
  },
  {
    "key": "duration",
    "correct": 2,
    "title": [
      "Короткое окно",
      "The brief window",
      "Қысқа терезе"
    ],
    "situation": [
      "На экране две отрицательные ступени одинаковой амплитуды.",
      "Two negative inputs have the same amplitude.",
      "Екі теріс кірістің амплитудасы бірдей."
    ],
    "newData": [
      "Короткая ступень заканчивается на 20 мс, длинная — на 200 мс. Модельный Ih развивается в течение десятков миллисекунд.",
      "The short step ends at 20 ms and the long one at 200 ms. Model Ih develops over tens of milliseconds.",
      "Қысқа саты 20 мс-та, ұзын саты 200 мс-та бітеді. Модельдегі Ih ондаған миллисекундта дамиды."
    ],
    "task": [
      "Где до окончания ступени ожидается более выраженный поздний подъём?",
      "Which step should have more late recovery before the step ends?",
      "Саты бітпей тұрып кеш көтерілу қайсысында айқынырақ болады?"
    ],
    "mechanism": [
      "При сходном начальном сдвиге более длинное воздействие даёт больше времени для медленной активации.",
      "With comparable initial deflection, longer input allows more time for slow activation.",
      "Бастапқы ығысу ұқсас болса, ұзақ кіріс баяу белсенуге көбірек уақыт береді."
    ],
    "options": [
      [
        "1",
        [
          "В короткой, поскольку её амплитуда больше",
          "Short step, because it is larger",
          "Қысқа сатыда, өйткені амплитудасы үлкен"
        ],
        [
          "Амплитуды входа одинаковы.",
          "Input amplitudes are equal.",
          "Кіріс амплитудалары бірдей."
        ],
        [
          "Меняется время, а не амплитуда.",
          "Duration differs, not amplitude.",
          "Амплитуда емес, ұзақтық өзгереді."
        ]
      ],
      [
        "2",
        [
          "Одинаково, раз амплитуды равны",
          "Identical because amplitudes match",
          "Бірдей, амплитудалары тең"
        ],
        [
          "Короткая ступень пропускает позднюю часть записи.",
          "The brief step lacks the late segment.",
          "Қысқа сатыда кеш бөлік жоқ."
        ],
        [
          "Кинетика проводимости создаёт зависимость от времени.",
          "Conductance kinetics introduce time dependence.",
          "Өткізгіштік кинетикасы уақытқа тәуелділік тудырады."
        ]
      ],
      [
        "3",
        [
          "В длинной, поскольку есть время для активации",
          "Long step, because activation has time",
          "Ұзын сатыда, өйткені белсенуге уақыт бар"
        ],
        [
          "У длинной ступени доступен поздний участок.",
          "A late segment exists in the long step.",
          "Ұзын сатының кеш бөлігі бар."
        ],
        [
          "Механизм предсказывает различие и при равных амплитудах.",
          "The mechanism predicts a difference even at equal amplitudes.",
          "Механизм амплитудалар тең болса да айырма болатынын болжайды."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 1,
    "title": [
      "Незнакомая кривая",
      "An unfamiliar trace",
      "Бейтаныс із"
    ],
    "situation": [
      "Другой симулятор выдаёт похожий изгиб, но не показывает состав токов.",
      "Another simulator shows a similar bend but does not display the currents.",
      "Басқа симулятор ұқсас иілім көрсетеді, бірақ ток құрамы белгісіз."
    ],
    "newData": [
      "Известна только форма напряжения; сравнения с отключением нет.",
      "Only voltage shape is known; there is no current-off comparison.",
      "Тек кернеу пішіні белгілі; токты өшіріп салыстыру жоқ."
    ],
    "task": [
      "Можно ли по одному изгибу назвать именно Ih?",
      "Can a single bend establish Ih specifically?",
      "Бір иілімнен дәл Ih екенін анықтауға бола ма?"
    ],
    "mechanism": [
      "Форма совместима с Ih, но изменение другого встречного тока также может создать частичный подъём.",
      "The trace is consistent with Ih, but a change in another opposing current could also produce partial recovery.",
      "Із Ih әсеріне сәйкес, бірақ басқа қарсы токтың өзгеруі де ішінара көтерілу тудыруы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Да, изгиб исключает любую альтернативу",
          "Yes, the bend rules out every alternative",
          "Иә, иілім барлық баламаны жоққа шығарады"
        ],
        [
          "Разложения на компоненты нет.",
          "No decomposition into current components is available.",
          "Ток құрамдастарына жіктеу жоқ."
        ],
        [
          "Сходство формы не делает механизм уникальным.",
          "Similar shape does not make the mechanism unique.",
          "Ұқсас пішін механизмді бірегей етпейді."
        ]
      ],
      [
        "2",
        [
          "Нет; это гипотеза, которую поддержал контроль только в первом симуляторе",
          "No; that hypothesis was supported by a control only in the first simulator",
          "Жоқ; бұл жорамал бірінші симуляторда ғана бақылаумен қолдау тапты"
        ],
        [
          "Для второго симулятора вывод остаётся условным.",
          "The second simulator’s interpretation stays provisional.",
          "Екінші симулятордың түсіндірмесі шартты қалады."
        ],
        [
          "Причинная проверка не переносится автоматически между моделями.",
          "A causal control does not automatically transfer across models.",
          "Себептік бақылау модельдер арасында автоматты көшпейді."
        ]
      ],
      [
        "3",
        [
          "Нет; значит Ih наверняка отсутствует",
          "No; therefore Ih must be absent",
          "Жоқ; демек Ih міндетті түрде жоқ"
        ],
        [
          "Неопределённость остаётся в обе стороны.",
          "Uncertainty remains both ways.",
          "Белгісіздік екі бағытта да сақталады."
        ],
        [
          "Недоказанное присутствие не доказывает отсутствие.",
          "Unproven presence does not prove absence.",
          "Бар екені дәлелденбесе, жоқтығы дәлелденбейді."
        ]
      ]
    ]
  }
] as const;

export function m4R33(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m4R33Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-4-"+m4R33Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
