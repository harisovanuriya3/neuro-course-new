import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m3R33Id = "sections-from-two-fibres";
const meta = {
  "title": [
    "Срезы двух волокон",
    "Sections from Two Fibres",
    "Екі талшықтың кесіндісі"
  ],
  "opening": [
    "Виртуальный микроскоп показывает два условных периферических волокна. Нужно сравнить размеры на поперечных срезах.",
    "A virtual microscope displays two fictional peripheral fibres. Compare their dimensions in cross-section.",
    "Виртуалды микроскоп екі шартты шеткі талшықты көрсетеді. Көлденең кесіндідегі өлшемдерді салыстырыңыз."
  ],
  "summary": [
    "В ПНС шванновские клетки формируют миелин; геометрия и аксональные сигналы помогают объяснить различия оболочки, но не доказывают причину сами по себе.",
    "Schwann cells make peripheral myelin; geometry and axonal signals help explain sheath differences, but geometry alone cannot identify the cause.",
    "Шеткі жүйкеде миелинді Шванн жасушалары түзеді; геометрия мен аксон сигналдары қабық айырмасын түсіндіреді, бірақ геометрия себепті жалғыз анықтамайды."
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
  "citation": "Michailov et al. (2004), Axonal neuregulin-1 regulates myelin sheath thickness",
  "href": "https://pubmed.ncbi.nlm.nih.gov/15044753/"
} as const;
const rows = [
  {
    "key": "outline",
    "correct": 0,
    "title": [
      "Две окружности",
      "Two circles",
      "Екі шеңбер"
    ],
    "situation": [
      "В идеализированном срезе видны две концентрические границы.",
      "An idealized section shows two concentric boundaries.",
      "Идеал кесіндіде ортасы ортақ екі шекара көрінеді."
    ],
    "newData": [
      "Аксон окружён непрерывным слоем миелина.",
      "An unbroken myelin layer surrounds the axon.",
      "Аксонды тұтас миелин қабаты қоршайды."
    ],
    "task": [
      "Какие линейки соответствуют границам?",
      "Which ruler belongs to each boundary?",
      "Қай өлшем қай шекараға тиесілі?"
    ],
    "mechanism": [
      "Диаметр аксона ограничен его краем, диаметр волокна включает миелин.",
      "Axon diameter ends at the axon edge; fibre diameter includes myelin.",
      "Аксон диаметрі өз шекарасында аяқталады; талшық диаметріне миелин кіреді."
    ],
    "options": [
      [
        "1",
        [
          "Внутренняя — аксон, наружная — аксон с миелином",
          "Inner is axon, outer includes myelin",
          "Ішкісі аксон, сыртқысы миелинмен бірге"
        ],
        [
          "Обе линейки проходят через общий центр.",
          "Both rulers pass through the common centre.",
          "Екі өлшем де ортақ орталықтан өтеді."
        ],
        [
          "Наружная линейка пересекает слой с двух сторон.",
          "The outer ruler crosses the sheath on both sides.",
          "Сыртқы өлшем қабықты екі жақтан кесіп өтеді."
        ]
      ],
      [
        "2",
        [
          "Внутренняя — миелин, наружная — аксон",
          "Inner is myelin, outer is axon",
          "Ішкісі миелин, сыртқысы аксон"
        ],
        [
          "Границы нанесены в обратном порядке.",
          "The boundaries are assigned in reverse.",
          "Шекаралар кері атаумен берілді."
        ],
        [
          "Миелин расположен снаружи аксона.",
          "Myelin lies outside the axon.",
          "Миелин аксонның сыртында."
        ]
      ],
      [
        "3",
        [
          "Обе границы — один диаметр",
          "Both boundaries are one diameter",
          "Екі шекара бір диаметр"
        ],
        [
          "Расстояние между окружностями потеряно.",
          "The gap between circles disappears.",
          "Шеңберлер аралығы жоғалды."
        ],
        [
          "Разные радиусы задают разные диаметры.",
          "Different radii give different diameters.",
          "Радиустары бөлек болса, диаметрлері де бөлек."
        ]
      ]
    ]
  },
  {
    "key": "same",
    "correct": 2,
    "title": [
      "Подбор пары",
      "Matching a pair",
      "Жұпты таңдау"
    ],
    "situation": [
      "Волокна A и B относятся к одной периферической области модели.",
      "Fibres A and B come from one model peripheral region.",
      "A және B талшығы модельдің бір шеткі аймағынан алынған."
    ],
    "newData": [
      "Аксон 6 мкм в обоих; наружный диаметр 8 и 10 мкм.",
      "Axon 6 μm in both; outer diameters 8 and 10 μm.",
      "Аксон екеуінде 6 мкм; сыртқы диаметрлері 8 және 10 мкм."
    ],
    "task": [
      "Какой фактор уже уравнен?",
      "Which factor is already matched?",
      "Қай фактор теңестірілген?"
    ],
    "mechanism": [
      "Сопоставление калибра аксона позволяет увидеть различие оболочки при одинаковом внутреннем размере.",
      "Matching axon calibre reveals a sheath difference at the same inner size.",
      "Аксон калибрін теңестіру ішкі өлшем бірдей болғандағы қабық айырмасын көрсетеді."
    ],
    "options": [
      [
        "1",
        [
          "Толщина оболочки",
          "Sheath thickness",
          "Қабық қалыңдығы"
        ],
        [
          "Зазоры у двух волокон различаются.",
          "The gaps differ between fibres.",
          "Екі талшықтағы аралық бөлек."
        ],
        [
          "Толщина здесь исследуемый результат.",
          "Thickness is the outcome here.",
          "Мұнда қалыңдық зерттелетін нәтиже."
        ]
      ],
      [
        "2",
        [
          "Наружный диаметр",
          "Outer diameter",
          "Сыртқы диаметр"
        ],
        [
          "Показания 8 и 10 мкм различаются.",
          "The readings of 8 and 10 μm differ.",
          "8 және 10 мкм өлшемдері бөлек."
        ],
        [
          "Наружный диаметр зависит и от оболочки.",
          "Outer diameter also depends on the sheath.",
          "Сыртқы диаметр қабыққа да тәуелді."
        ]
      ],
      [
        "3",
        [
          "Внутренний диаметр",
          "Inner diameter",
          "Ішкі диаметр"
        ],
        [
          "Обе внутренние линейки показывают 6 мкм.",
          "Both inner rulers read 6 μm.",
          "Екі ішкі өлшем де 6 мкм."
        ],
        [
          "Различие нельзя свести к разному калибру этой пары.",
          "Different calibres cannot explain this pair’s difference.",
          "Бұл жұптағы айырманы аксон калибрімен түсіндіре алмаймыз."
        ]
      ]
    ]
  },
  {
    "key": "ratio",
    "correct": 1,
    "title": [
      "Толщина и доля",
      "Thickness and fraction",
      "Қалыңдық пен үлес"
    ],
    "situation": [
      "На схеме можно посчитать толщину с одной стороны и g-отношение.",
      "The scheme gives one-sided thickness and the g-ratio.",
      "Сызбадан бір жақтағы қалыңдықты және g қатынасын есептеуге болады."
    ],
    "newData": [
      "A: 6 внутри и 8 снаружи; B: 6 внутри и 10 снаружи. Единицы — мкм.",
      "A: 6 inner and 8 outer; B: 6 inner and 10 outer. Units are μm.",
      "A: іші 6, сырты 8; B: іші 6, сырты 10. Бірлік — мкм."
    ],
    "task": [
      "Каковы обе пары показателей?",
      "What are both pairs of values?",
      "Екі көрсеткіш жұбы қандай?"
    ],
    "mechanism": [
      "Толщина равна половине разности диаметров; g — безразмерное отношение внутреннего к наружному диаметру.",
      "Thickness is half the diameter difference; g is dimensionless inner diameter divided by outer.",
      "Қалыңдық диаметрлер айырмасының жартысы; g — ішкі диаметрдің сыртқысына өлшемсіз қатынасы."
    ],
    "options": [
      [
        "1",
        [
          "A: 2 мкм; B: 4 мкм",
          "A: 2 μm; B: 4 μm",
          "A: 2 мкм; B: 4 мкм"
        ],
        [
          "Получена разница диаметров.",
          "The diameter differences are obtained.",
          "Диаметр айырмасы табылды."
        ],
        [
          "Это сумма толщин двух сторон.",
          "That sums sheath on both sides.",
          "Бұл екі жақ қалыңдығының қосындысы."
        ]
      ],
      [
        "2",
        [
          "A: 1 мкм и 0,75; B: 2 мкм и 0,60",
          "A: 1 μm and 0.75; B: 2 μm and 0.60",
          "A: 1 мкм және 0,75; B: 2 мкм және 0,60"
        ],
        [
          "У B оболочка толще, а доля аксона меньше.",
          "B has a thicker sheath and smaller axon fraction.",
          "B қабығы қалың, аксон үлесі аз."
        ],
        [
          "При фиксированном аксоне g падает, когда наружный диаметр растёт.",
          "At fixed axon size, g falls as outer diameter rises.",
          "Аксон бірдей болса, сыртқы диаметр өскенде g кемиді."
        ]
      ],
      [
        "3",
        [
          "У B g выше, поскольку волокно шире",
          "B has higher g because its fibre is wider",
          "B талшығы кең, сондықтан g үлкен"
        ],
        [
          "У B знаменатель увеличился, числитель нет.",
          "B has a larger denominator but unchanged numerator.",
          "B бөлімінде сан өсті, алымы өзгермеді."
        ],
        [
          "Направление изменения отношения обратное.",
          "The ratio changes in the opposite direction.",
          "Қатынас кері бағытта өзгереді."
        ]
      ]
    ]
  },
  {
    "key": "signal",
    "correct": 2,
    "title": [
      "Третий срез",
      "A third section",
      "Үшінші кесінді"
    ],
    "situation": [
      "Модель меняет только силу одного сигнала от аксона к шванновской клетке.",
      "The model changes only one axon-to-Schwann-cell signal.",
      "Модель аксоннан Шванн жасушасына жететін бір сигналдың күшін ғана өзгертеді."
    ],
    "newData": [
      "При более слабом сигнале наружный диаметр переходит с 10 на 8 мкм, аксон остаётся 6 мкм.",
      "With weaker signal, outer diameter goes from 10 to 8 μm and axon remains 6 μm.",
      "Сигнал әлсірегенде сыртқы диаметр 10-нан 8 мкм-ге түседі, аксон 6 мкм болып қалады."
    ],
    "task": [
      "Что меняется в этой симуляции?",
      "What changes in this simulation?",
      "Симуляцияда не өзгереді?"
    ],
    "mechanism": [
      "В периферической миелинизации сигнал от аксона может влиять на толщину, которую создаёт шванновская клетка.",
      "In peripheral myelination, an axonal signal can influence the sheath thickness produced by Schwann cells.",
      "Шеткі миелинденуде аксон сигналы Шванн жасушасы түзетін қабық қалыңдығына ықпал ете алады."
    ],
    "options": [
      [
        "1",
        [
          "Уменьшается аксон",
          "The axon shrinks",
          "Аксон кішірейеді"
        ],
        [
          "Внутренний размер остаётся 6 мкм.",
          "The inner size remains 6 μm.",
          "Ішкі өлшем 6 мкм болып қалады."
        ],
        [
          "Наружная граница не совпадает с краем аксона.",
          "The outer boundary is not the axon edge.",
          "Сыртқы шекара аксон жиегі емес."
        ]
      ],
      [
        "2",
        [
          "Теряется весь миелин",
          "All myelin is lost",
          "Барлық миелин жойылады"
        ],
        [
          "Наружный диаметр всё ещё больше внутреннего.",
          "Outer diameter still exceeds inner diameter.",
          "Сыртқы диаметр әлі де ішкіден үлкен."
        ],
        [
          "Ненулевая оболочка сохраняется.",
          "A nonzero sheath remains.",
          "Нөлден үлкен қабық сақталған."
        ]
      ],
      [
        "3",
        [
          "Оболочка становится тоньше при том же аксоне",
          "The sheath thins at fixed axon size",
          "Аксон бірдей, қабық жұқарады"
        ],
        [
          "Толщина меняется с 2 до 1 мкм.",
          "Thickness goes from 2 to 1 μm.",
          "Қалыңдық 2-ден 1 мкм-ге түседі."
        ],
        [
          "Это модель различия сигнала, а не способ установить его у пациента.",
          "It models a signal difference, not a way to identify it in a patient.",
          "Бұл сигнал айырмасының моделі, оны науқаста анықтау тәсілі емес."
        ]
      ]
    ]
  },
  {
    "key": "source",
    "correct": 0,
    "title": [
      "Кто формирует слой",
      "Who forms the sheath",
      "Қабықты кім түзеді?"
    ],
    "situation": [
      "На карточке указана периферическая локализация.",
      "The card specifies a peripheral location.",
      "Карточка шеткі орналасуды көрсетеді."
    ],
    "newData": [
      "Архив обозначает сигнал как пример нейрегулина-1 типа III.",
      "The archive labels the signal as an example of type III neuregulin-1.",
      "Архив сигналды III типті нейрегулин-1 мысалы деп белгілейді."
    ],
    "task": [
      "Какая клетка формирует слой в этой системе?",
      "Which cell forms the sheath in this system?",
      "Бұл жүйеде қабықты қай жасуша түзеді?"
    ],
    "mechanism": [
      "В ПНС миелинизирует шванновская клетка; аксон может подавать ей регулирующий сигнал.",
      "Schwann cells myelinate in the PNS; the axon can provide a regulatory signal.",
      "Шеткі жүйкеде миелинді Шванн жасушасы түзеді; аксон оған реттеуші сигнал бере алады."
    ],
    "options": [
      [
        "1",
        [
          "Шванновская клетка",
          "A Schwann cell",
          "Шванн жасушасы"
        ],
        [
          "Оболочка образована мембраной глиальной клетки.",
          "The sheath is made from glial cell membrane.",
          "Қабық глия жасушасының мембранасынан түзілген."
        ],
        [
          "Сигнал и образование оболочки относятся к разным клеткам.",
          "Signal and sheath production belong to different cells.",
          "Сигнал беру мен қабық түзу бөлек жасушаларға тиесілі."
        ]
      ],
      [
        "2",
        [
          "Олигодендроцит",
          "An oligodendrocyte",
          "Олигодендроцит"
        ],
        [
          "Это вариант миелинизации в ЦНС.",
          "This is the CNS myelinating cell.",
          "Бұл орталық жүйке жүйесінде миелин түзетін жасуша."
        ],
        [
          "Модель показывает ПНС, а не ЦНС.",
          "The model shows PNS, not CNS.",
          "Модель орталық емес, шеткі жүйкені көрсетеді."
        ]
      ],
      [
        "3",
        [
          "Сам аксон",
          "The axon itself",
          "Аксонның өзі"
        ],
        [
          "Аксон отображён как отправитель сигнала.",
          "The axon is shown as the signal sender.",
          "Аксон сигнал жіберуші ретінде көрсетілді."
        ],
        [
          "Отправитель не обязательно создаёт слой.",
          "The sender does not itself make this sheath.",
          "Жіберуші бұл қабықты өзі түзбейді."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 1,
    "title": [
      "Один неизвестный снимок",
      "One unknown image",
      "Бір белгісіз кескін"
    ],
    "situation": [
      "В архив добавлен новый срез без сведений об истории волокна.",
      "An image is added with no fibre history.",
      "Архивке талшық тарихы көрсетілмеген кесінді қосылды."
    ],
    "newData": [
      "Есть только наружный и внутренний диаметры.",
      "Only the outer and inner diameters are available.",
      "Тек сыртқы және ішкі диаметрлер берілген."
    ],
    "task": [
      "Что перенести на неизвестный срез?",
      "What carries over to the unknown section?",
      "Белгісіз кесіндіге нені қолданамыз?"
    ],
    "mechanism": [
      "Геометрия измеряема; она не определяет конкретный сигнал и не даёт точной скорости проведения.",
      "Geometry is measurable but does not identify the particular signal or yield an exact conduction speed.",
      "Геометрия өлшенеді, бірақ нақты сигналды да, дәл өткізу жылдамдығын да анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Вывести концентрацию нейрегулина",
          "Infer neuregulin concentration",
          "Нейрегулин концентрациясын шығару"
        ],
        [
          "Независимой метки сигнала нет.",
          "No independent signal marker is present.",
          "Сигналдың тәуелсіз белгісі жоқ."
        ],
        [
          "Разные причины могут дать сходный срез.",
          "Different causes can produce a similar section.",
          "Әртүрлі себеп ұқсас кесінді бере алады."
        ]
      ],
      [
        "2",
        [
          "Описать геометрию без утверждения причины",
          "Describe geometry without assigning a cause",
          "Себебін айтпай геометрияны сипаттау"
        ],
        [
          "Толщину и g можно рассчитать.",
          "Thickness and g can be calculated.",
          "Қалыңдық пен g есептеледі."
        ],
        [
          "Они характеризуют срез, а не историю волокна.",
          "They characterize the section, not fibre history.",
          "Олар талшық тарихын емес, кесіндіні сипаттайды."
        ]
      ],
      [
        "3",
        [
          "Указать точную скорость",
          "State the exact speed",
          "Дәл жылдамдықты атау"
        ],
        [
          "На срезе нет времени прохождения сигнала.",
          "The section has no signal transit time.",
          "Кесіндіде сигнал өту уақыты жоқ."
        ],
        [
          "На проведение действуют и другие параметры.",
          "Other parameters also affect conduction.",
          "Өткізуге өзге параметрлер де әсер етеді."
        ]
      ]
    ]
  }
] as const;

export function m3R33(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m3R33Id,moduleId:3,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R33Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
