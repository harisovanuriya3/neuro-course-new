import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
type T=[string,string,string];
type O=[T,T];
type R=[string,T,T,T,T,0|1|2,[O,O,O]];
export const m24R61Id="exercise-sleep-log-clock-and-motion";
const title:T=[
  "Два журнала одной ночи",
  "Two logs from one night",
  "Бір түннің екі журналы"
];
const opening:T=[
  "В виртуальной лаборатории сравнивают записи движений запястья с учебными метками полисомнографии.",
  "A virtual lab compares wrist movement with simulated polysomnography labels.",
  "Виртуалды зертханада білек қозғалысын полисомнографияның шартты белгілерімен салыстырады."
];
const summary:T=[
  "Сначала синхронизируйте часы. Сравните классификацию по движению с эталоном по каждому равному интервалу. Два типа ошибок могут частично компенсировать друг друга.",
  "Synchronize the clocks first. Compare movement-based classification with the reference for each equal interval. The two error types can partly cancel.",
  "Алдымен сағаттарды сәйкестендіріңіз. Қозғалысқа негізделген жіктеуді әр тең аралықта эталонмен салыстырыңыз. Екі қате түрі бірін-бірі ішінара өтеуі мүмкін."
];
const source={
  "title": "Marino et al. (2013), Sleep. doi:10.5665/sleep.3142",
  "href": "https://pubmed.ncbi.nlm.nih.gov/24179309/"
};
const rows:R[]=[
  [
    "clock",
    [
      "Две шкалы времени",
      "Two time scales",
      "Екі уақыт шкаласы"
    ],
    [
      "Один синхроимпульс: эталон — 22:40, браслет — 22:42. В модели смещение постоянно и равно 2 минутам.",
      "One sync pulse: reference 22:40, wrist device 22:42. The model has a constant 2-minute offset.",
      "Бір синхроимпульс: эталон — 22:40, білезік — 22:42. Модельде ығысу тұрақты және 2 минутқа тең."
    ],
    [
      "Как привести часы браслета к шкале эталона?",
      "How do you align the wrist clock to the reference?",
      "Білезік уақытын эталон шкаласына қалай келтіресіз?"
    ],
    [
      "Для одной и той же метки часы браслета опережают эталон на 2 минуты. Вычитайте 2 минуты из времени браслета, не меняя интервалов.",
      "At the same marker, the wrist clock is 2 minutes ahead. Subtract 2 minutes from wrist timestamps without changing interval durations.",
      "Бір белгіде білезік сағаты эталоннан 2 минут алда. Білезік уақытынан 2 минутты шегеріп, аралық ұзақтығын өзгертпеңіз."
    ],
    1,
    [
      [
        [
          "Прибавить 2 минуты ко времени браслета",
          "Add 2 minutes to wrist timestamps",
          "Білезік уақытына 2 минут қосу"
        ],
        [
          "Сдвиг тогда увеличится.",
          "That would increase the offset.",
          "Онда ығысу ұлғаяды."
        ]
      ],
      [
        [
          "Вычесть 2 минуты из времени браслета",
          "Subtract 2 minutes from wrist timestamps",
          "Білезік уақытынан 2 минут шегеру"
        ],
        [
          "22:42 становится 22:40; общая метка совпадает.",
          "22:42 becomes 22:40, aligning the shared marker.",
          "22:42 уақыты 22:40 болады, ортақ белгі сәйкеседі."
        ]
      ],
      [
        [
          "Укоротить каждый интервал на 2 минуты",
          "Shorten every interval by 2 minutes",
          "Әр аралықты 2 минутқа қысқарту"
        ],
        [
          "Меняется начало шкалы, а не длительность интервала.",
          "Clock origin changes, not interval duration.",
          "Аралық ұзақтығы емес, шкала басы өзгереді."
        ]
      ]
    ]
  ],
  [
    "rule",
    [
      "Условный порог",
      "A toy threshold",
      "Шартты шек"
    ],
    [
      "После синхронизации четыре интервала по 10 мин: 22:40, 22:50, 23:00, 23:10. Средняя активность: 2, 1, 2, 8 отсчётов/мин. Правило модели: ≤3 — «сон».",
      "After alignment, four 10-min intervals start at 22:40, 22:50, 23:00, 23:10. Mean activity: 2, 1, 2, 8 counts/min. Toy rule: ≤3 is ‘sleep’.",
      "Сәйкестендіруден кейін төрт 10 минуттық аралық 22:40, 22:50, 23:00, 23:10-да басталады. Орташа белсенділік: 2, 1, 2, 8 есеп/мин. Модель шарты: ≤3 — «ұйқы»."
    ],
    [
      "Какие интервалы браслет назовёт сном?",
      "Which intervals does the wrist model label sleep?",
      "Білезік моделі қай аралықтарды ұйқы деп белгілейді?"
    ],
    [
      "Порог даёт только классификацию по движению, а не непосредственное измерение сна. Это учебное правило, не клинический порог.",
      "The threshold assigns a movement-based label, not a direct sleep measurement. It is a teaching rule, not a clinical cutoff.",
      "Шек қозғалыс бойынша белгі береді, ұйқыны тікелей өлшемейді. Бұл — клиникалық шек емес, оқу ережесі."
    ],
    0,
    [
      [
        [
          "Первые три",
          "The first three",
          "Алғашқы үшеуі"
        ],
        [
          "2, 1 и 2 удовлетворяют правилу ≤3.",
          "2, 1 and 2 meet the ≤3 rule.",
          "2, 1 және 2 мәндері ≤3 шартына сай."
        ]
      ],
      [
        [
          "Только последний",
          "Only the last",
          "Тек соңғысы"
        ],
        [
          "8 выше порога, а правило присваивает сон при низком значении.",
          "8 exceeds the cutoff; the rule assigns sleep at low values.",
          "8 шектен жоғары; ереже төмен мәндерге ұйқы белгісін береді."
        ]
      ],
      [
        [
          "Все четыре",
          "All four",
          "Төртеуі де"
        ],
        [
          "Последний интервал содержит 8 отсчётов/мин и не проходит порог.",
          "The last interval has 8 counts/min and fails the cutoff.",
          "Соңғы аралықта 8 есеп/мин бар, ол шекке сай емес."
        ]
      ]
    ]
  ],
  [
    "validate",
    [
      "Сверка с эталоном",
      "Check against the reference",
      "Эталонмен тексеру"
    ],
    [
      "Учебные метки полисомнографии для тех же отрезков: бодрствование, бодрствование, сон, сон. Браслет: сон, сон, сон, бодрствование.",
      "Simulated polysomnography for the same intervals: wake, wake, sleep, sleep. Wrist labels: sleep, sleep, sleep, wake.",
      "Сол аралықтардың шартты полисомнография белгілері: сергектік, сергектік, ұйқы, ұйқы. Білезік белгілері: ұйқы, ұйқы, ұйқы, сергектік."
    ],
    [
      "Где модель ошиблась?",
      "Where was the model wrong?",
      "Модель қай жерде қателесті?"
    ],
    [
      "Мало движений при бодрствовании даёт ложные метки сна. Движение во сне может дать ложную метку бодрствования.",
      "Little movement during wake can give false sleep labels. Movement during sleep can give a false wake label.",
      "Сергек кездегі аз қимыл жалған ұйқы белгісін беруі мүмкін. Ұйқыдағы қозғалыс жалған сергектік белгісін беруі мүмкін."
    ],
    2,
    [
      [
        [
          "Ошибок нет",
          "There are no errors",
          "Қате жоқ"
        ],
        [
          "Правило по движению не совпало с референсом в трёх интервалах.",
          "Movement labels disagreed with the reference in three intervals.",
          "Қозғалыс белгілері үш аралықта эталонға сәйкес келмеді."
        ]
      ],
      [
        [
          "Ошибочен только третий интервал",
          "Only the third interval is wrong",
          "Тек үшінші аралық қате"
        ],
        [
          "Третий интервал как раз совпал: оба источника показывают сон.",
          "The third interval agrees: both label it sleep.",
          "Үшінші аралықта екі белгі де сәйкес: ұйқы."
        ]
      ],
      [
        [
          "Ложный сон: первый и второй; пропущенный сон: четвёртый",
          "False sleep: first and second; missed sleep: fourth",
          "Жалған ұйқы: бірінші, екінші; анықталмаған ұйқы: төртінші"
        ],
        [
          "Первые два отрезка — бодрствование по эталону; четвёртый — сон.",
          "The first two are reference wake; the fourth is reference sleep.",
          "Алғашқы екеуі эталонда сергектік, төртіншісі ұйқы."
        ]
      ]
    ]
  ],
  [
    "duration",
    [
      "Минуты, а не метки",
      "Minutes, not just labels",
      "Тек белгі емес, минут"
    ],
    [
      "Четыре интервала одинаковой длительности — по 10 мин. Браслет назвал сном три, эталон — два.",
      "Four equal intervals are 10 min each. The wrist model labels three as sleep; the reference labels two.",
      "Төрт тең аралықтың әрқайсысы 10 минут. Білезік үшеуін ұйқы деп белгіледі, эталон екеуін белгіледі."
    ],
    [
      "На сколько браслет завысил время сна именно в этом окне?",
      "By how much did the wrist model overestimate sleep in this window?",
      "Осы терезеде білезік ұйқы уақытын қаншаға артық бағалады?"
    ],
    [
      "Ошибки 20 мин ложного сна и 10 мин пропущенного сна частично компенсируются: 30 − 20 = 10 мин чистого завышения.",
      "Twenty minutes of false sleep and 10 minutes of missed sleep partly cancel: 30 − 20 = 10 minutes of net overestimation.",
      "20 минут жалған ұйқы мен 10 минут анықталмаған ұйқы ішінара өтеледі: таза артық баға 30 − 20 = 10 минут."
    ],
    1,
    [
      [
        [
          "30 минут",
          "30 minutes",
          "30 минут"
        ],
        [
          "Это оценка устройства, а не её ошибка относительно эталона.",
          "That is the device estimate, not its error against the reference.",
          "Бұл құрылғы бағасы, эталонмен салыстырғандағы қатесі емес."
        ]
      ],
      [
        [
          "10 минут",
          "10 minutes",
          "10 минут"
        ],
        [
          "Разность 30 и 20 минут составляет 10 минут.",
          "Thirty minus twenty gives ten minutes.",
          "30 минут пен 20 минут айырмасы 10 минут."
        ]
      ],
      [
        [
          "20 минут",
          "20 minutes",
          "20 минут"
        ],
        [
          "20 мин — ложноположительное время; часть компенсирована пропущенным сном.",
          "Twenty minutes are false sleep; missed sleep partly offsets them.",
          "20 минут — жалған ұйқы; анықталмаған ұйқы оның бір бөлігін өтейді."
        ]
      ]
    ]
  ],
  [
    "validation",
    [
      "Проверка правила",
      "Validating a rule",
      "Ережені тексеру"
    ],
    [
      "Команда хочет улучшить правило, увидев ошибки на этом коротком отрезке.",
      "The team wants to improve the rule after seeing errors in this short window.",
      "Топ осы қысқа терезедегі қателерді көрген соң ережені жақсартқысы келеді."
    ],
    [
      "Как проверить исправленное правило?",
      "How should a revised rule be checked?",
      "Түзетілген ережені қалай тексерген дұрыс?"
    ],
    [
      "Настройка и проверка на одном коротком наборе завышают убедительность. Проверяйте на отдельных синхронных записях и учитывайте оба типа ошибок.",
      "Tuning and testing on the same short set overstates performance. Test on separate synchronized recordings and count both error types.",
      "Бір қысқа жиында баптау мен тексеру тиімділікті асыра көрсетеді. Бөлек синхрондалған жазбаларда екі қате түрін де санаңыз."
    ],
    2,
    [
      [
        [
          "Настроить правило на этом отрезке и проверить там же",
          "Tune it on this window and test it on the same data",
          "Осы терезеде баптап, сол жерде тексеру"
        ],
        [
          "Оценка будет зависеть от подгонки к этим записям.",
          "The estimate would depend on fitting these records.",
          "Баға осы жазбаға бейімдеуге тәуелді болады."
        ]
      ],
      [
        [
          "Сравнить только общие минуты, без меток",
          "Compare total minutes only, ignoring labels",
          "Белгілерді ескермей, тек жалпы минуттарды салыстыру"
        ],
        [
          "Ошибки могут компенсироваться; нужны обе категории.",
          "Errors can cancel; both categories matter.",
          "Қателер бірін-бірі өтеуі мүмкін; екі санат та маңызды."
        ]
      ],
      [
        [
          "Проверить на отдельной записи относительно эталона",
          "Test on a separate recording against the reference",
          "Бөлек жазбаны эталонмен салыстырып тексеру"
        ],
        [
          "Это даёт независимую проверку правила.",
          "This provides an independent test of the rule.",
          "Бұл ережені тәуелсіз тексеруге мүмкіндік береді."
        ]
      ]
    ]
  ],
  [
    "report",
    [
      "Граница вывода",
      "Limit of the conclusion",
      "Қорытынды шегі"
    ],
    [
      "Доступно только синтетическое 40-минутное окно. Других ночей, людей или медицинских данных нет.",
      "Only a synthetic 40-minute window is available. No other nights, people, or medical data were assessed.",
      "Тек 40 минуттық синтетикалық терезе бар. Басқа түндер, адамдар немесе медициналық деректер бағаланбаған."
    ],
    [
      "Что сообщить об упражнении?",
      "What should be reported about this exercise?",
      "Бұл жаттығу туралы не айтуға болады?"
    ],
    [
      "Оценка сна по движениям не равна диагностике. Направление и величина ошибки здесь относятся только к этим синтетическим данным.",
      "Movement-based sleep estimates are not a diagnosis. The direction and size of error apply only to these synthetic data.",
      "Қозғалысқа негізделген ұйқы бағасы диагноз емес. Қатенің бағыты мен мөлшері тек осы синтетикалық деректерге қатысты."
    ],
    0,
    [
      [
        [
          "Модель ошиблась в этом окне; клинического вывода нет",
          "The model erred in this window; no clinical conclusion follows",
          "Модель осы терезеде қателесті; клиникалық қорытынды жоқ"
        ],
        [
          "Это соответствует объёму и происхождению данных.",
          "This matches the scope and origin of the data.",
          "Бұл деректердің көлемі мен шығу тегіне сәйкес."
        ]
      ],
      [
        [
          "Браслет всегда завышает сон на 10 минут",
          "Wrist devices always overestimate sleep by 10 minutes",
          "Білезік ұйқыны үнемі 10 минут артық бағалайды"
        ],
        [
          "Один придуманный отрезок нельзя обобщить на все записи.",
          "One synthetic window cannot be generalized to all recordings.",
          "Бір синтетикалық терезені барлық жазбаға жалпылауға болмайды."
        ]
      ],
      [
        [
          "По этому окну можно диагностировать бессонницу",
          "This window can diagnose insomnia",
          "Осы тереземен ұйқысыздық диагнозын қоюға болады"
        ],
        [
          "Модель демонстрационная, обследования не было.",
          "This was a demonstration model, not a clinical assessment.",
          "Бұл оқу моделі, клиникалық тексеру жүргізілген жоқ."
        ]
      ]
    ]
  ]
];
const disclosure:T=["Учебная модель. Все числа и ответы синтетические; данных пациентов или участников нет.","Teaching model. All values and responses are synthetic; no patient or participant data are used.","Оқу моделі. Барлық сан мен жауап синтетикалық; пациент не қатысушы деректері қолданылмайды."];
const adaptation:T=["Первичная публикация обосновывает метод. Числа, пороги и результаты придуманы только для задачи.","The primary publication supports the method. Values, cutoffs, and outcomes were constructed solely for this exercise.","Бастапқы жарияланым әдісті негіздейді. Мәндер, шектер мен нәтижелер тек осы жаттығу үшін құрастырылған."];
export function m24R61(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2, L=(v:T)=>v[i], id=m24R61Id;
 return {id,moduleId:24,title:L(title),patient:L(["Учебная модель","Teaching simulation","Оқу моделі"]),profile:L(["Анализ синтетических данных","Synthetic data analysis","Синтетикалық деректерді талдау"]),opening:L(opening),visualProfile:null,syntheticNote:L(disclosure),mechanismSummary:L(summary),provenance:{kind:"simulation",citations:[source],documented:[],adaptationNote:L(adaptation)},stages:rows.map(([key,title,data,task,mechanism,correctOption,options],index):VirtualPatientStage=>{
  const sid="vp-24-"+id+"-"+key;
  return {id:sid,title:L(title),situation:index===0?L(opening):L(["Следующий блок условных данных.","The next set of simulated data.","Шартты деректердің келесі бөлігі."]),newData:L(data),task:L(task),mechanism:L(mechanism),correctOption,mentorPrompt:L(["Обоснуйте выбор по числам и условиям модели.","Explain your choice using the model values and conditions.","Таңдауыңызды модель мәндері мен шарттарына сүйеніп түсіндіріңіз."]),options:options.map(([text,feedback],j)=>({id:sid+"-o"+(j+1),text:L(text),response:L(["Ваш выбор: ","You selected: ","Таңдауыңыз: "])+L(text),feedback:L(feedback)})) as VirtualPatientStage["options"]};
 })};
}
