import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
type T=[string,string,string];
type O=[T,T];
type R=[string,T,T,T,T,0|1|2,[O,O,O]];
export const m20R61Id="exercise-display-contrast-calibration";
const title:T=[
  "Контраст: настройка или измерение?",
  "Contrast: setting or measurement?",
  "Контраст: баптау ма, өлшеу ме?"
];
const opening:T=[
  "В зрительной лаборатории готовят одинаковый стимул для двух мониторов. Сверьте настройки и условные измерения.",
  "A vision lab prepares matching stimuli for two displays. Compare settings with simulated measurements.",
  "Көру зертханасы екі мониторға бірдей стимул дайындайды. Баптауларды шартты өлшемдермен салыстырыңыз."
];
const summary:T=[
  "Совпавшие цифровые коды не гарантируют одинакового светового стимула. Проверяйте яркость, средний уровень, контраст и условия предъявления.",
  "Matching digital codes do not guarantee matching optical stimuli. Check luminance, mean level, contrast, and presentation conditions.",
  "Бірдей цифрлық кодтар жарық стимулының бірдей болуына кепілдік бермейді. Жарықтықты, орташа деңгейді, контрастты және көрсету шарттарын тексеріңіз."
];
const source={
  "title": "Pelli & Zhang (1991), Vision Res. doi:10.1016/0042-6989(91)90055-A",
  "href": "https://pubmed.ncbi.nlm.nih.gov/1891822/"
};
const rows:R[]=[
  [
    "settings",
    [
      "Настройка и измерение",
      "Setting and measurement",
      "Баптау және өлшеу"
    ],
    [
      "На обоих мониторах коды ярких и тёмных полос 75 и 25 по шкале 0–100. Фотометр ещё не использовали.",
      "Both displays use bright and dark stripe codes of 75 and 25 on a 0–100 scale. No photometer reading yet.",
      "Екі мониторда ашық және күңгірт жолақ кодтары 0–100 шкаласында 75 және 25. Фотометр әлі қолданылмаған."
    ],
    [
      "Что пока можно считать одинаковым?",
      "What can we call the same so far?",
      "Әзірге нені бірдей деуге болады?"
    ],
    [
      "Цифровой код — вход прибора. Физическая яркость в кд/м² зависит от его передаточной характеристики.",
      "A digital code is a device input. Physical luminance in cd/m² depends on its transfer function.",
      "Цифрлық код — құрылғы кірісі. кд/м²-пен өлшенетін физикалық жарықтық оның түрлендіру сипаттамасына тәуелді."
    ],
    1,
    [
      [
        [
          "Физические яркости обеих полос",
          "Physical luminance of both stripes",
          "Екі жолақтың физикалық жарықтығы"
        ],
        [
          "Световой выход ещё не измерен.",
          "Light output has not been measured.",
          "Жарық шығысы әлі өлшенген жоқ."
        ]
      ],
      [
        [
          "Цифровые коды",
          "Digital codes",
          "Цифрлық кодтар"
        ],
        [
          "Одинаковая настройка не гарантирует одинаковой яркости.",
          "The same input setting does not ensure the same luminance.",
          "Бірдей баптау бірдей жарықтыққа кепілдік бермейді."
        ]
      ],
      [
        [
          "Контраст и адаптацию участника",
          "Contrast and viewer adaptation",
          "Контраст пен қатысушының бейімделуі"
        ],
        [
          "Пока нет измерений стимула и данных участника.",
          "There are no stimulus measurements or observer data yet.",
          "Стимул өлшемі мен қатысушы деректері әзірге жоқ."
        ]
      ]
    ]
  ],
  [
    "calculate",
    [
      "Измеренный контраст",
      "Measured contrast",
      "Өлшенген контраст"
    ],
    [
      "Фотометр: A — 60 и 20, B — 70 и 10 кд/м². Используйте C = (Lmax − Lmin)/(Lmax + Lmin).",
      "Photometer: A, 60 and 20; B, 70 and 10 cd/m². Use C = (Lmax − Lmin)/(Lmax + Lmin).",
      "Фотометр: A — 60 және 20, B — 70 және 10 кд/м². C = (Lmax − Lmin)/(Lmax + Lmin) формуласын қолданыңыз."
    ],
    [
      "Какие значения контраста получаются?",
      "What contrast values do you get?",
      "Контраст мәндері қандай?"
    ],
    [
      "Контраст Микельсона — нормированная разность. Он безразмерен и рассчитывается из измеренных яркостей, а не из кодов.",
      "Michelson contrast is a normalized difference. It has no unit and uses measured luminances rather than display codes.",
      "Микельсон контрасты — қалыптандырылған айырма. Ол өлшемсіз және монитор кодтарынан емес, өлшенген жарықтықтан есептеледі."
    ],
    0,
    [
      [
        [
          "A: 0,50; B: 0,75",
          "A: 0.50; B: 0.75",
          "A: 0,50; B: 0,75"
        ],
        [
          "A: 40/80; B: 60/80.",
          "A: 40/80; B: 60/80.",
          "A: 40/80; B: 60/80."
        ]
      ],
      [
        [
          "A: 40; B: 60 кд/м²",
          "A: 40; B: 60 cd/m²",
          "A: 40; B: 60 кд/м²"
        ],
        [
          "Это разности яркостей без нормировки.",
          "These are unnormalized luminance differences.",
          "Бұл қалыптандырылмаған жарықтық айырмалары."
        ]
      ],
      [
        [
          "A: 0,50; B: 0,50",
          "A: 0.50; B: 0.50",
          "A: 0,50; B: 0,50"
        ],
        [
          "Средний уровень одинаков, но разность уровней различается.",
          "The mean is the same, but the differences between levels are not.",
          "Орташа деңгей бірдей, бірақ деңгейлердің айырмасы әртүрлі."
        ]
      ]
    ]
  ],
  [
    "match",
    [
      "Подбор условий",
      "Matching conditions",
      "Шарттарды сәйкестендіру"
    ],
    [
      "Полосы равной ширины. Для A целью остаются средняя яркость 40 кд/м² и контраст 0,50. Что измерять на B после настройки?",
      "Stripes have equal width. A remains the target: mean luminance 40 cd/m² and contrast 0.50. What should B measure after adjustment?",
      "Жолақтардың ені бірдей. A үлгі: орташа жарықтық 40 кд/м², контраст 0,50. Баптағаннан кейін B-де не өлшенуі тиіс?"
    ],
    [
      "Какая пара яркостей B совпадёт с A по обоим условиям?",
      "Which B luminance pair matches A on both conditions?",
      "B-дегі қай жарықтық жұбы екі шарт бойынша да A-ға сәйкес?"
    ],
    [
      "При равной площади средняя яркость равна полусумме. При C = 0,50 и среднем 40 нужны уровни 60 и 20, подтверждённые фотометром.",
      "With equal areas, mean luminance is half the sum. A mean of 40 and C = 0.50 require photometer-verified levels of 60 and 20.",
      "Аудандар тең болса, орташа жарықтық қосындының жартысы. Орташа 40 және C = 0,50 үшін 60 пен 20 деңгейін фотометрмен растау керек."
    ],
    2,
    [
      [
        [
          "70 и 10 кд/м²",
          "70 and 10 cd/m²",
          "70 және 10 кд/м²"
        ],
        [
          "Среднее 40, но контраст 0,75.",
          "The mean is 40, but contrast is 0.75.",
          "Орташа 40, бірақ контраст 0,75."
        ]
      ],
      [
        [
          "90 и 30 кд/м²",
          "90 and 30 cd/m²",
          "90 және 30 кд/м²"
        ],
        [
          "Контраст 0,50, но средняя яркость 60.",
          "Contrast is 0.50, but mean luminance is 60.",
          "Контраст 0,50, бірақ орташа жарықтық 60."
        ]
      ],
      [
        [
          "60 и 20 кд/м²",
          "60 and 20 cd/m²",
          "60 және 20 кд/м²"
        ],
        [
          "Пара даёт и среднее 40, и контраст 0,50.",
          "It yields both a mean of 40 and contrast of 0.50.",
          "Жұп орташа 40 пен контраст 0,50 мәндерін де береді."
        ]
      ]
    ]
  ],
  [
    "interpret",
    [
      "Первое сравнение",
      "Initial comparison",
      "Алғашқы салыстыру"
    ],
    [
      "До калибровки условные результаты: A — 12/20, B — 16/20 верных ответов. На B контраст был выше.",
      "Before calibration, synthetic scores were A: 12/20; B: 16/20 correct. B displayed higher contrast.",
      "Калибрлеуге дейінгі шартты нәтиже: A — 12/20, B — 16/20 дұрыс жауап. B-де контраст жоғары болды."
    ],
    [
      "Как ограничить первоначальный вывод?",
      "How should the initial conclusion be limited?",
      "Алғашқы қорытындыны қалай шектеу керек?"
    ],
    [
      "Изменились и монитор, и параметры стимула. Разность числа ответов нельзя отдельно приписать наблюдателю или одному фактору.",
      "Both display identity and stimulus parameters changed. The score difference cannot be assigned to the observer or a single factor in isolation.",
      "Монитор да, стимул параметрлері де өзгерді. Жауап санының айырмасын жеке бақылаушыға немесе бір факторға телуге болмайды."
    ],
    1,
    [
      [
        [
          "B улучшил чувствительность глаза",
          "B improved the eye’s sensitivity",
          "B көздің сезімталдығын арттырды"
        ],
        [
          "Не отделено действие стимула.",
          "The stimulus effect was not separated.",
          "Стимул әсері ажыратылмаған."
        ]
      ],
      [
        [
          "Различие наблюдалось при несопоставимых стимулах",
          "A difference was observed with unmatched stimuli",
          "Айырма сәйкес келмейтін стимулдарда байқалды"
        ],
        [
          "Это описывает, а не объясняет разность.",
          "This describes rather than explains the difference.",
          "Бұл айырманы сипаттайды, бірақ түсіндірмейді."
        ]
      ],
      [
        [
          "Среднее одинаково, поэтому стимулы одинаковы",
          "Equal means prove identical stimuli",
          "Орташа бірдей болғандықтан стимулдар бірдей"
        ],
        [
          "Среднее не задаёт контраст.",
          "The mean does not fix contrast.",
          "Орташа мән контрастты анықтамайды."
        ]
      ]
    ]
  ],
  [
    "repeat",
    [
      "Повторная проба",
      "Repeat test",
      "Қайталау сынағы"
    ],
    [
      "После настройки полосы измерены, но расстояния просмотра на A и B пока различны.",
      "Stripes are calibrated, but A and B still have different viewing distances.",
      "Жолақтар калибрленген, бірақ A мен B мониторын қарау қашықтықтары әлі әртүрлі."
    ],
    [
      "Что ещё сделать перед повтором?",
      "What else should be done before repeating?",
      "Қайталау алдында тағы не істеу керек?"
    ],
    [
      "Расстояние влияет на угловой размер. Для сравнения согласуйте размер в градусах зрительного угла, внешний свет и порядок предъявления.",
      "Viewing distance affects angular size. Match visual angle and ambient illumination, and balance presentation order.",
      "Қарау қашықтығы бұрыштық өлшемге әсер етеді. Көру бұрышы мен сыртқы жарықты сәйкестендіріп, көрсету ретін теңгеріңіз."
    ],
    0,
    [
      [
        [
          "Уравнять зрительный угол и свет, уравновесить порядок",
          "Match visual angle and lighting; balance order",
          "Көру бұрышы мен жарықты, көрсету ретін теңгеру"
        ],
        [
          "Так контролируют дополнительные различия.",
          "This controls additional differences.",
          "Осылайша қосымша айырмалар бақыланады."
        ]
      ],
      [
        [
          "Оставить одинаковое число пикселей",
          "Keep the same pixel count",
          "Пиксель санын бірдей қалдыру"
        ],
        [
          "Пиксели не гарантируют одинакового углового размера.",
          "Pixel count does not guarantee matching visual angle.",
          "Пиксель саны көру бұрышының бірдей болуына кепілдік бермейді."
        ]
      ],
      [
        [
          "Поменять только единицу контраста",
          "Change only the contrast unit",
          "Тек контрасттың өлшем бірлігін өзгерту"
        ],
        [
          "Нормированный контраст уже безразмерен.",
          "Normalized contrast has no unit.",
          "Қалыптандырылған контраст өлшемсіз."
        ]
      ]
    ]
  ],
  [
    "report",
    [
      "Короткий отчёт",
      "Short report",
      "Қысқа есеп"
    ],
    [
      "В одной учебной серии после согласования условий оба экрана дали 14/20 верных ответов.",
      "In one synthetic run after matching conditions, both displays yielded 14/20 correct.",
      "Шарттарды сәйкестендіргеннен кейінгі бір оқу топтамасында екі мониторда да 14/20 дұрыс жауап болды."
    ],
    [
      "Какую запись оставить?",
      "What should the report say?",
      "Есепке не жазу керек?"
    ],
    [
      "Один совпавший счёт не доказывает эквивалентность. Для оценки надёжности нужны повторные серии и заранее заданный критерий.",
      "One matching score does not prove equivalence. Reliability needs repeat runs and a prespecified criterion.",
      "Бірдей бір нәтиже баламалылықты дәлелдемейді. Сенімділікті бағалау үшін қайталап өлшеу және алдын ала белгіленген критерий керек."
    ],
    2,
    [
      [
        [
          "Мониторы эквивалентны для всех стимулов",
          "Displays are equivalent for all stimuli",
          "Мониторлар барлық стимул үшін баламалы"
        ],
        [
          "Проверена только одна демонстрационная серия.",
          "Only one demonstration run was tested.",
          "Тек бір көрсетілім топтамасы тексерілген."
        ]
      ],
      [
        [
          "Нейроны дают одинаковые ответы",
          "Neurons responded identically",
          "Нейрондар бірдей жауап берді"
        ],
        [
          "Регистрировали правильность ответов, не активность нейронов.",
          "Task accuracy was recorded, not neural activity.",
          "Нейрон белсенділігі емес, жауаптың дұрыстығы тіркелген."
        ]
      ],
      [
        [
          "Совпали учебные результаты 14/20; надёжность не оценена",
          "Synthetic scores matched at 14/20; reliability was not estimated",
          "Оқу нәтижелері 14/20 болып сәйкес келді; сенімділік бағаланбады"
        ],
        [
          "Запись разделяет факт и ограничение.",
          "This separates the observation from its limitation.",
          "Бұл бақылауды оның шектеуінен ажыратады."
        ]
      ]
    ]
  ]
];
const disclosure:T=["Учебная модель. Все числа и ответы синтетические; данных пациентов или участников нет.","Teaching model. All values and responses are synthetic; no patient or participant data are used.","Оқу моделі. Барлық сан мен жауап синтетикалық; пациент не қатысушы деректері қолданылмайды."];
const adaptation:T=["Первичная публикация обосновывает метод. Числа, пороги и результаты придуманы только для задачи.","The primary publication supports the method. Values, cutoffs, and outcomes were constructed solely for this exercise.","Бастапқы жарияланым әдісті негіздейді. Мәндер, шектер мен нәтижелер тек осы жаттығу үшін құрастырылған."];
export function m20R61(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2, L=(v:T)=>v[i], id=m20R61Id;
 return {id,moduleId:20,title:L(title),patient:L(["Учебная модель","Teaching simulation","Оқу моделі"]),profile:L(["Анализ синтетических данных","Synthetic data analysis","Синтетикалық деректерді талдау"]),opening:L(opening),visualProfile:null,syntheticNote:L(disclosure),mechanismSummary:L(summary),provenance:{kind:"simulation",citations:[source],documented:[],adaptationNote:L(adaptation)},stages:rows.map(([key,title,data,task,mechanism,correctOption,options],index):VirtualPatientStage=>{
  const sid="vp-20-"+id+"-"+key;
  return {id:sid,title:L(title),situation:index===0?L(opening):L(["Следующий блок условных данных.","The next set of simulated data.","Шартты деректердің келесі бөлігі."]),newData:L(data),task:L(task),mechanism:L(mechanism),correctOption,mentorPrompt:L(["Обоснуйте выбор по числам и условиям модели.","Explain your choice using the model values and conditions.","Таңдауыңызды модель мәндері мен шарттарына сүйеніп түсіндіріңіз."]),options:options.map(([text,feedback],j)=>({id:sid+"-o"+(j+1),text:L(text),response:L(["Ваш выбор: ","You selected: ","Таңдауыңыз: "])+L(text),feedback:L(feedback)})) as VirtualPatientStage["options"]};
 })};
}
