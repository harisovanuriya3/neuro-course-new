import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
type T=[string,string,string];
type O=[T,T,T];
type R=[string,T,T,T,T,0|1|2,[O,O,O]];
export const m6R59Id="exercise-paired-times-control";
const title:T=[
  "Один импульс или два?",
  "One pulse or two?",
  "Бір импульс пе, екі импульс пе?"
];
const opening:T=[
  "В учебной лаборатории сопоставляют амплитуды мышечного ответа в нескольких режимах стимуляции.",
  "A teaching lab compares muscle-response amplitudes across several stimulation conditions.",
  "Оқу зертханасы бірнеше стимуляция режиміндегі бұлшықет жауабының амплитудасын салыстырады."
];
const summary:T=[
  "Контроль с одиночным тестом задаёт масштаб. В модели короткий интервал уменьшает, более длинный увеличивает средний ответ. Это пример изменения выхода при разных условиях, а не прямое измерение работы отдельного синапса.",
  "The test-only control sets the scale. In this model the short interval lowers and the longer interval raises the mean response. It illustrates condition-dependent output, not direct measurement of an individual synapse.",
  "Жеке тестік стимул бақылау ауқымын береді. Модельде қысқа аралық орташа жауапты төмендетеді, ұзағы арттырады. Бұл шартқа байланысты шығыс, жеке синапстың тікелей өлшемі емес."
];
const disclosure:T=[
  "Учебная модель. Значения придуманы для упражнения, это не данные участников.",
  "Teaching simulation. Values were invented for the exercise; no participant data are used.",
  "Оқу моделі. Мәндер жаттығу үшін құрастырылған, қатысушы деректері қолданылмайды."
];
const adaptation:T=[
  "Источник обосновывает принцип, но не содержит этих учебных чисел и порогов.",
  "The source supports the principle, but it does not contain these teaching values or thresholds.",
  "Дереккөз қағиданы негіздейді, бірақ бұл оқу мәндері мен шектерін келтірмейді."
];
const source={
  "title": "Kujirai et al. (1993), J Physiol. doi:10.1113/jphysiol.1993.sp019912",
  "href": "https://doi.org/10.1113/jphysiol.1993.sp019912"
};
const rows:R[]=[
  [
    "control",
    [
      "Подпись к оси",
      "Label the axis",
      "Осьті белгілеу"
    ],
    [
      "В таблице А: только тестовый импульс. Б: два импульса с интервалом 3 мс. В: два с интервалом 12 мс. Высота ответа в мВ.",
      "Table A: test pulse only. B: two pulses 3 ms apart. C: two pulses 12 ms apart. Response height is in mV.",
      "Кестеде А: тек тестік импульс. Б: арасы 3 мс екі импульс. В: арасы 12 мс екі импульс. Жауап биіктігі мВ-пен берілген."
    ],
    [
      "Что подписать по горизонтали, чтобы А не оказалось ложной точкой «0 мс»?",
      "How should the horizontal axis be labelled so A does not become a false 0-ms point?",
      "А жалған «0 мс» нүктесі болып қалмауы үшін көлденең осьті қалай белгілеу керек?"
    ],
    [
      "Одиночный тест не имеет межстимульного интервала; он является самостоятельным контрольным режимом.",
      "A test-only response has no interstimulus interval and forms its own control condition.",
      "Жеке тестік импульсте стимулдар аралығы болмайды; ол дербес бақылау режимі."
    ],
    1,
    [
      [
        [
          "Все режимы на числовой оси, А = 0 мс",
          "Place all conditions on a numeric axis with A = 0 ms",
          "Барлық режимді сандық оське қойып, А = 0 мс деу"
        ],
        [
          "0 мс означало бы два одновременных импульса.",
          "Zero milliseconds would describe two simultaneous pulses.",
          "0 мс бір мезеттегі екі импульсті білдірер еді."
        ],
        [
          "У А нет второго импульса.",
          "Condition A has no second pulse.",
          "А режимінде екінші импульс жоқ."
        ]
      ],
      [
        [
          "Показать А отдельной категорией рядом с Б и В",
          "Show A as a separate category alongside B and C",
          "А-ны Б және В жанында бөлек санат ету"
        ],
        [
          "Так сохраняются три разных режима.",
          "This preserves three distinct conditions.",
          "Бұл үш бөлек режимді сақтайды."
        ],
        [
          "На числовой оси интервалов А можно вынести отдельно как контрольную линию.",
          "On a numeric interval plot, A may instead appear as a separate control line.",
          "Сандық аралық осінде А-ны бөлек бақылау сызығы түрінде беруге болады."
        ]
      ],
      [
        [
          "Подписать горизонталь в мВ",
          "Use mV on the horizontal axis",
          "Көлденең оське мВ жазу"
        ],
        [
          "мВ измеряют амплитуду, а не интервал.",
          "mV measures amplitude, not interval.",
          "мВ амплитуданы өлшейді, аралықты емес."
        ],
        [
          "Это смешивает зависимую переменную и условие.",
          "That mixes the outcome variable with the condition.",
          "Бұл нәтиже айнымалысы мен шартты шатастырады."
        ]
      ]
    ]
  ],
  [
    "normalization",
    [
      "Относительный ответ",
      "Relative response",
      "Салыстырмалы жауап"
    ],
    [
      "Средние амплитуды: А = 1,00 мВ, Б = 0,48 мВ, В = 1,27 мВ.",
      "Mean amplitudes: A = 1.00 mV, B = 0.48 mV, C = 1.27 mV.",
      "Орташа амплитудалар: А = 1,00 мВ, Б = 0,48 мВ, В = 1,27 мВ."
    ],
    [
      "Как выразить амплитуду Б в процентах от контроля А?",
      "How should the B amplitude be expressed as a percentage of control A?",
      "Б амплитудасын А бақылауынан пайызбен қалай көрсету керек?"
    ],
    [
      "Нормирование делит амплитуду в парном режиме на амплитуду одиночного теста и умножает на 100.",
      "Normalization divides the paired amplitude by the test-only amplitude and multiplies by 100.",
      "Нормалау жұптық амплитуданы жеке тест амплитудасына бөліп, 100-ге көбейтеді."
    ],
    2,
    [
      [
        [
          "52% от А",
          "52% of A",
          "А-ның 52%-ы"
        ],
        [
          "Это процент уменьшения, не оставшаяся величина.",
          "This is the percentage decrease, not the remaining amplitude.",
          "Бұл қалған шама емес, азаю пайызы."
        ],
        [
          "Амплитуда и изменение относительно исходного значения отвечают на разные вопросы.",
          "The remaining amplitude and the change from baseline answer different questions.",
          "Қалған амплитуда мен бастапқымен салыстырғандағы өзгеріс екі бөлек сұраққа жауап береді."
        ]
      ],
      [
        [
          "208% от А",
          "208% of A",
          "А-ның 208%-ы"
        ],
        [
          "Здесь контроль ошибочно в числителе.",
          "The control was placed in the numerator.",
          "Бақылау қате түрде алымға қойылған."
        ],
        [
          "Деление 1,00 на 0,48 даёт обратное отношение.",
          "Dividing 1.00 by 0.48 gives the reciprocal ratio.",
          "1,00-ді 0,48-ге бөлу кері қатынасты береді."
        ]
      ],
      [
        [
          "48% от А",
          "48% of A",
          "А-ның 48%-ы"
        ],
        [
          "0,48 ÷ 1,00 × 100 = 48.",
          "0.48 ÷ 1.00 × 100 = 48.",
          "0,48 ÷ 1,00 × 100 = 48."
        ],
        [
          "Это величина ответа при 3 мс, а не снижение на 48%.",
          "This is the response magnitude at 3 ms, not a 48% decrease.",
          "Бұл 3 мс кезіндегі жауап шамасы, 48%-ға азаю емес."
        ]
      ]
    ]
  ],
  [
    "directions",
    [
      "Два направления изменения",
      "Two directions of change",
      "Өзгерістің екі бағыты"
    ],
    [
      "На шкале, где одиночный тест принят за 100%, Б находится на отметке 48%, В на 127%.",
      "On a scale where test alone equals 100%, B is at 48% and C is at 127%.",
      "Жеке тест 100% болатын шкалада Б 48%, В 127% деңгейінде."
    ],
    [
      "Как различаются эффекты двух интервалов в этой модели?",
      "How do the two interval effects differ in this model?",
      "Бұл модельде екі аралықтың әсерлері қалай ерекшеленеді?"
    ],
    [
      "Сравнивать каждый режим нужно с общей контрольной величиной, а не только друг с другом.",
      "Each paired condition must be compared with the common control, not just with the other paired condition.",
      "Әр жұптық режимді тек бір-бірімен емес, ортақ бақылаумен салыстыру керек."
    ],
    0,
    [
      [
        [
          "Б ниже контроля, В выше",
          "B is below control and C above",
          "Б бақылаудан төмен, В жоғары"
        ],
        [
          "У режимов противоположные направления относительно А.",
          "The directions relative to A are opposite.",
          "А-ға қатысты өзгеріс бағыттары қарама-қарсы."
        ],
        [
          "Это совместимо с интервал-зависимым изменением ответа в заданных условиях.",
          "This is consistent with interval-dependent response modulation in these conditions.",
          "Бұл берілген шарттарда жауаптың аралыққа тәуелді өзгеруіне сәйкес."
        ]
      ],
      [
        [
          "Оба ниже контроля, поскольку оба парные",
          "Both are below control because both are paired",
          "Екеуі де жұптық болғандықтан бақылаудан төмен"
        ],
        [
          "Отметка В выше 100%.",
          "The C value is above 100%.",
          "В мәні 100%-дан жоғары."
        ],
        [
          "Число импульсов само по себе не задаёт направление изменения.",
          "Pulse count alone does not determine the direction of change.",
          "Импульстер саны өзгеріс бағытын өздігінен анықтамайды."
        ]
      ],
      [
        [
          "Оба выше контроля, поскольку В больше Б",
          "Both are above control because C exceeds B",
          "В Б-дан үлкен болғандықтан екеуі де бақылаудан жоғары"
        ],
        [
          "Порядок Б и В не заменяет сравнение с А.",
          "Ordering B and C does not replace comparison with A.",
          "Б мен В-ны реттеу А-мен салыстырудың орнына жүрмейді."
        ],
        [
          "Б находится на 52 процентных пункта ниже 100%.",
          "B is 52 percentage points below 100%.",
          "Б 100%-дан 52 пайыздық тармаққа төмен."
        ]
      ]
    ]
  ],
  [
    "baseline",
    [
      "Фоновые сокращения",
      "Background activity",
      "Фондық белсенділік"
    ],
    [
      "В новой серии перед В была мышечная активность по ЭМГ; перед А и Б в этой серии мышца была в покое.",
      "In a new series, EMG showed pre-pulse muscle activity for C. The muscle was at rest before A and B.",
      "Жаңа серияда В алдында ЭМГ бұлшықет белсенділігін көрсетті. А және Б алдында бұлшықет тыныш болды."
    ],
    [
      "Как сделать сравнение новой серии информативнее?",
      "How can the new comparison be made more informative?",
      "Жаңа серияны қалай мазмұндырақ салыстыруға болады?"
    ],
    [
      "Предстимульная активность меняет возбудимость и может смешиваться с эффектом интервала.",
      "Pre-stimulus activity changes excitability and can confound the interval effect.",
      "Стимул алдындағы белсенділік қозғыштықты өзгертіп, аралық әсерімен шатасуы мүмкін."
    ],
    1,
    [
      [
        [
          "Вычесть предстимульную ЭМГ из всех пиков",
          "Subtract pre-pulse EMG from every peak",
          "Барлық шыңнан стимул алдындағы ЭМГ-ны шегеру"
        ],
        [
          "Вычитание не делает мышцу физиологически расслабленной.",
          "Subtraction does not restore the relaxed physiological state.",
          "Шегеру физиологиялық босаңсуды қалпына келтірмейді."
        ],
        [
          "Сдвиг фона может менять вызванный ответ, а не только смещение записи.",
          "Activation can change the evoked response, not just the recording offset.",
          "Белсенділік тек жазба ығысуын емес, шақырылған жауапты да өзгерте алады."
        ]
      ],
      [
        [
          "Сравнить записи с сопоставимым фоном ЭМГ",
          "Compare conditions with matched background EMG",
          "ЭМГ фоны ұқсас жазбаларды салыстыру"
        ],
        [
          "Так уменьшается влияние различий исходного состояния.",
          "This reduces the influence of differences in starting state.",
          "Бұл бастапқы күй айырмасының ықпалын азайтады."
        ],
        [
          "Предстимульный фон нужен как критерий сопоставимости, не как исход опыта.",
          "Use the pre-pulse signal to assess comparability, not as the outcome.",
          "Стимул алдындағы сигнал нәтиже емес, салыстырмалылық өлшемі болады."
        ]
      ],
      [
        [
          "Перевести амплитуду из мВ в мкВ",
          "Convert amplitudes from mV to µV",
          "Амплитудаларды мВ-тан мкВ-қа ауыстыру"
        ],
        [
          "Единица не меняет различия в исходной активности.",
          "The unit does not change baseline activation differences.",
          "Өлшем бірлігі бастапқы белсенділік айырмасын өзгертпейді."
        ],
        [
          "Новая единица только умножает числа на постоянный коэффициент.",
          "The new unit merely scales values by a fixed factor.",
          "Жаңа бірлік сандарды тұрақты коэффициентке ғана көбейтеді."
        ]
      ]
    ]
  ],
  [
    "variation",
    [
      "Разброс результатов",
      "Spread of results",
      "Нәтиже шашырауы"
    ],
    [
      "Для первого набора сохранены только средние; отдельные ответы, число проб и разброс недоступны.",
      "Only means remain from the first set; individual responses, trial counts and spread are unavailable.",
      "Бірінші топтамадан тек орташа мәндер қалған; жеке жауаптар, сынақ саны және шашырау жоқ."
    ],
    [
      "Какой вывод выдерживает это ограничение?",
      "Which statement survives this limitation?",
      "Бұл шектеу кезінде қай тұжырым негізді?"
    ],
    [
      "Разность средних показывает описательный эффект, но сама по себе не даёт точности его оценки.",
      "A difference of means describes the effect but not the precision of its estimate.",
      "Орташа мәндер айырмасы әсерді сипаттайды, бірақ бағалау дәлдігін өздігінен көрсетпейді."
    ],
    0,
    [
      [
        [
          "Средние различаются; неопределённость не оценить",
          "The means differ; uncertainty cannot be estimated",
          "Орташа мәндер әртүрлі; белгісіздікті бағалау мүмкін емес"
        ],
        [
          "Это отделяет результат от его статистической точности.",
          "It separates the result from statistical precision.",
          "Бұл нәтижені статистикалық дәлдіктен ажыратады."
        ],
        [
          "Для интервала неопределённости нужны сведения о повторах и разбросе.",
          "An uncertainty interval requires information on repeats and spread.",
          "Белгісіздік аралығына қайталау мен шашырау мәліметтері керек."
        ]
      ],
      [
        [
          "Эффект доказан в каждом повторе",
          "The effect is established for every trial",
          "Әсер әр сынақта дәлелденді"
        ],
        [
          "Ни одного отдельного повтора не видно.",
          "No individual trial is available.",
          "Жеке сынақтың ешқайсысы қолжетімді емес."
        ],
        [
          "Среднее не сообщает знак каждой разности.",
          "A mean does not show the sign of each individual difference.",
          "Орташа мән әр жеке айырманың таңбасын көрсетпейді."
        ]
      ],
      [
        [
          "Средние нельзя даже описательно сравнить",
          "Even a descriptive comparison is impossible",
          "Тіпті сипаттамалық салыстыру мүмкін емес"
        ],
        [
          "Сами значения средних известны.",
          "The means themselves are known.",
          "Орташа мәндердің өзі белгілі."
        ],
        [
          "Неопределённость ограничивает вывод, но не запрещает описание.",
          "Uncertainty limits inference but does not preclude description.",
          "Белгісіздік қорытындыны шектейді, бірақ сипаттауға тыйым салмайды."
        ]
      ]
    ]
  ],
  [
    "limits",
    [
      "Механизм и предел вывода",
      "Mechanism and scope",
      "Механизм және қорытынды шегі"
    ],
    [
      "Короткий интервал снизил, длинный повысил средний вызванный моторный ответ в учебной модели.",
      "The short interval lowered and the longer one increased the mean evoked motor response in the model.",
      "Оқу моделінде қысқа аралық орташа шақырылған моторлық жауапты төмендетті, ұзағы арттырды."
    ],
    [
      "Что именно измеряет эта демонстрация?",
      "What exactly does this demonstration measure?",
      "Бұл көрсетілім нақты нені өлшейді?"
    ],
    [
      "Мышечный ответ отражает выход нескольких уровней моторной системы. Из одной амплитуды нельзя выделить отдельный рецептор или синапс.",
      "The muscle response integrates output across levels of the motor system. A single amplitude cannot isolate one receptor or synapse.",
      "Бұлшықет жауабы моторлық жүйенің бірнеше деңгейінің жиынтық шығысы. Бір амплитудадан жеке рецепторды не синапсты бөліп көрсетуге болмайды."
    ],
    2,
    [
      [
        [
          "Концентрацию ГАМК в отдельном синапсе",
          "GABA concentration at a single synapse",
          "Жеке синапстағы ГАМҚ концентрациясы"
        ],
        [
          "Химические концентрации здесь не измерялись.",
          "No chemical concentration was measured.",
          "Химиялық концентрация өлшенген жоқ."
        ],
        [
          "Ответ в мВ получен на выходе системы.",
          "The mV response is a system output.",
          "мВ жауабы жүйе шығысынан алынған."
        ]
      ],
      [
        [
          "Степень утомления каждого мышечного волокна",
          "Fatigue of each muscle fibre",
          "Әр бұлшықет талшығының қажуы"
        ],
        [
          "Запись не выделяет отдельные волокна.",
          "The recording does not isolate individual muscle fibres.",
          "Жазба жеке бұлшықет талшығын бөліп көрсетпейді."
        ],
        [
          "Амплитуда зависит от совокупной активации и экспериментального контекста.",
          "Amplitude depends on collective activation and the experimental context.",
          "Амплитуда жиынтық белсенділік пен тәжірибе жағдайына тәуелді."
        ]
      ],
      [
        [
          "Изменение суммарного моторного выхода",
          "Change in net motor output",
          "Жиынтық моторлық шығыстың өзгеруі"
        ],
        [
          "Между режимами сравнивается вызванный ответ.",
          "The evoked response is compared across conditions.",
          "Режимдер арасында шақырылған жауап салыстырылады."
        ],
        [
          "Парный протокол чувствителен к торможению и облегчению, но не доказывает механизм отдельного синапса.",
          "The paired protocol is sensitive to inhibition and facilitation but does not prove a single-synapse mechanism.",
          "Жұптық хаттама тежелу мен жеңілдеуге сезімтал, бірақ жеке синапс механизмін дәлелдемейді."
        ]
      ]
    ]
  ]
];
export function m6R59(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2, L=(v:T)=>v[i], id=m6R59Id;
 return {id,moduleId:6,title:L(title),patient:L(["Учебная модель","Teaching simulation","Оқу моделі"]),profile:L(["Анализ синтетических данных","Synthetic data analysis","Синтетикалық деректерді талдау"]),opening:L(opening),visualProfile:null,syntheticNote:L(disclosure),mechanismSummary:L(summary),provenance:{kind:"simulation",citations:[source],documented:[],adaptationNote:L(adaptation)},stages:rows.map(([key,title,data,task,mechanism,correctOption,options],index):VirtualPatientStage=>{
  const sid="vp-06-"+id+"-"+key;
  return {id:sid,title:L(title),situation:index===0?L(opening):L(["Следующий блок данных модели.","Next set of simulated data.","Модель деректерінің келесі бөлігі."]),newData:L(data),task:L(task),mechanism:L(mechanism),correctOption,mentorPrompt:L(["Сошлитесь на значение, ось или контрольное условие.","Cite a value, axis, or control condition.","Мәнді, осьті немесе бақылау шартын көрсетіңіз."]),options:options.map(([text,response,feedback],j)=>({id:sid+"-o"+(j+1),text:L(text),response:L(response),feedback:L(feedback)})) as VirtualPatientStage["options"]};
 })};
}
