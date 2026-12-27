import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
type T=[string,string,string];
type O=[T,T,T];
type R=[string,T,T,T,T,0|1|2,[O,O,O]];
export const m22R59Id="exercise-test-movement-artifact";
const title:T=[
  "Скачок на записи",
  "A jump in the recording",
  "Жазбадағы секіріс"
];
const opening:T=[
  "На учебном стенде синхронно записали кожную проводимость и движение датчика. Сопоставьте два сигнала.",
  "A teaching rig records skin conductance and sensor motion on a shared time axis. Compare the two signals.",
  "Оқу стендінде тері өткізгіштігі мен сенсор қозғалысы бір уақыт осінде жазылды. Екі сигналды салыстырыңыз."
];
const summary:T=[
  "Движение датчика может менять контакт и искажать проводимость. Временное совпадение — повод проверить запись, не доказательство причины. Сравнение с контрольными условиями усиливает вывод.",
  "Sensor motion may change contact and distort conductance. Coincidence in time warrants a check but does not establish cause. Comparison with controls strengthens inference.",
  "Сенсор қозғалысы түйісуді өзгертіп, өткізгіштікті бұрмалауы мүмкін. Уақыт бойынша сәйкестік тексеруге негіз, себептің дәлелі емес. Бақылаумен салыстыру қорытындыны күшейтеді."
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
  "title": "Chen et al. (2015), IEEE EMBC. doi:10.1109/EMBC.2015.7319814",
  "href": "https://doi.org/10.1109/EMBC.2015.7319814"
};
const rows:R[]=[
  [
    "axes",
    [
      "Две дорожки",
      "Two tracks",
      "Екі жазба"
    ],
    [
      "Верхняя дорожка — проводимость. Нижняя — ускорение после удаления гравитационной составляющей. Общий диапазон 0–20 с.",
      "Upper track: conductance. Lower: acceleration after gravity removal. Both span 0–20 s.",
      "Жоғарғы жазба — өткізгіштік, төменгісі — ауырлық құраушысы алынған үдеу. Ортақ ауқым 0–20 с."
    ],
    [
      "Как подписать оси, чтобы не смешать величины?",
      "How should the axes be labelled to keep variables distinct?",
      "Шамаларды шатастырмас үшін осьтерді қалай белгілеу керек?"
    ],
    [
      "Проводимость измеряется в микросименсах, ускорение выражено в долях стандартного ускорения g.",
      "Conductance uses microsiemens; acceleration is expressed relative to standard gravity g.",
      "Өткізгіштік микросименспен, үдеу стандартты g үдеуінің үлесімен беріледі."
    ],
    2,
    [
      [
        [
          "Одна общая вертикальная шкала в мкСм",
          "One shared vertical axis in µS",
          "Бір ортақ тік шкала мкСм түрінде"
        ],
        [
          "мкСм не измеряют ускорение.",
          "Microsiemens do not measure acceleration.",
          "Микросименс үдеуді өлшемейді."
        ],
        [
          "Нижняя дорожка — независимый канал движения.",
          "The lower track is a separate motion channel.",
          "Төменгі жазба — бөлек қозғалыс арнасы."
        ]
      ],
      [
        [
          "Обе дорожки в g, раз они синхронны",
          "Both tracks in g because they are synchronized",
          "Синхронды болғандықтан екі жазба да g бірлігінде"
        ],
        [
          "Синхронность относится ко времени.",
          "Synchronization applies to time.",
          "Синхрондық уақытқа қатысты."
        ],
        [
          "Общая ось X не делает единицы Y одинаковыми.",
          "A shared X axis does not make the Y units identical.",
          "Ортақ X осі Y бірліктерін бірдей етпейді."
        ]
      ],
      [
        [
          "Общее время и две подписанные вертикальные оси",
          "Shared time and two labelled vertical axes",
          "Ортақ уақыт және белгіленген екі тік ось"
        ],
        [
          "Так дорожки можно сопоставлять, не смешивая величины.",
          "The tracks can be aligned without mixing measures.",
          "Осылайша шамаларды араластырмай жазбаларды салыстыруға болады."
        ],
        [
          "События сопоставляют по X, амплитуды читают на отдельных шкалах.",
          "Match events on X and read amplitudes against separate scales.",
          "Оқиғаларды X бойынша салыстырып, амплитуданы бөлек шкаладан оқиды."
        ]
      ]
    ]
  ],
  [
    "flag",
    [
      "Синхронный скачок",
      "Synchronized jump",
      "Бір мезеттегі секіріс"
    ],
    [
      "В 4 с проводимость меняется с 2,0 до 3,1 мкСм за отсчёт, движение с 0,0 до 0,7 g. Оба быстро возвращаются.",
      "At 4 s conductance jumps from 2.0 to 3.1 µS in one sample, motion from 0.0 to 0.7 g. Both return quickly.",
      "4 с кезінде өткізгіштік бір өлшемде 2,0-ден 3,1 мкСм-ге, қозғалыс 0,0-ден 0,7 g-ге секіреді. Екеуі де тез қайтады."
    ],
    [
      "Что сделать с этим фрагментом до расчёта реакции?",
      "How should this segment be handled before response calculations?",
      "Жауапты есептемей тұрып бұл бөлікті қалай өңдеу керек?"
    ],
    [
      "Резкий скачок, совпавший с движением, требует проверки контакта. Одного совпадения недостаточно для установления причины.",
      "A sharp jump coinciding with motion warrants a contact check. Coincidence alone does not assign cause.",
      "Қозғалыспен сәйкес күрт секіріс түйісуді тексеруді қажет етеді. Жалғыз сәйкестік себепті анықтамайды."
    ],
    1,
    [
      [
        [
          "Засчитать 1,1 мкСм как подтверждённую реакцию",
          "Count 1.1 µS as a confirmed response",
          "1,1 мкСм-ді расталған жауап деп санау"
        ],
        [
          "Известна разность, но её происхождение не проверено.",
          "The difference is known, but its origin is unverified.",
          "Айырмашылық белгілі, бірақ оның шығу тегі тексерілмеген."
        ],
        [
          "Меняющийся контакт тоже может дать скачок такой величины.",
          "A contact change can also produce a jump of this size.",
          "Түйісудің өзгеруі де осындай секіріс тудыруы мүмкін."
        ]
      ],
      [
        [
          "Отметить возможный артефакт и проверить контакт",
          "Flag a possible artifact and check sensor contact",
          "Ықтимал артефактты белгілеп, сенсор түйісуін тексеру"
        ],
        [
          "Подозрительный участок обозначен, исходная запись сохранена.",
          "The questionable segment is flagged and raw data retained.",
          "Күмәнді бөлік белгіленді, бастапқы жазба сақталған."
        ],
        [
          "Флаг не присваивает причину, а выделяет участок для проверки.",
          "The flag identifies a segment for review, not a proven cause.",
          "Белгі себепті бекітпейді, тек тексерілетін бөлікті көрсетеді."
        ]
      ],
      [
        [
          "Забраковать всю запись",
          "Discard the entire recording",
          "Бүкіл жазбаны жарамсыз санау"
        ],
        [
          "Известен только один подозрительный участок.",
          "Only one segment is suspect so far.",
          "Әзірге бір бөлік қана күмәнді."
        ],
        [
          "Локальный дефект не определяет качество остальных участков.",
          "A local issue does not determine quality elsewhere.",
          "Жергілікті ақау қалған бөліктердің сапасын анықтамайды."
        ]
      ]
    ]
  ],
  [
    "contrast",
    [
      "Плавный подъём",
      "Gradual rise",
      "Біртіндеп көтерілу"
    ],
    [
      "После 12 с проводимость плавно растёт с 2,0 до 2,2 мкСм и затухает; всплеска движения нет.",
      "After 12 s conductance gradually rises from 2.0 to 2.2 µS and subsides; no motion spike appears.",
      "12 с-тан соң өткізгіштік біртіндеп 2,0-ден 2,2 мкСм-ге өсіп, басылады; қозғалыс шыңы жоқ."
    ],
    [
      "Какой комментарий об этом отрезке обоснован?",
      "Which comment on this segment is justified?",
      "Бұл бөлік туралы қай пікір негізді?"
    ],
    [
      "И форма, и дополнительный канал помогают распознать паттерн. Невидимое на датчике движение или другие помехи всё ещё возможны.",
      "Waveform shape and the separate channel both inform interpretation. Unrecorded movement and other interference remain possible.",
      "Сигнал пішіні мен бөлек арна үлгіні тануға көмектеседі. Датчик байқамаған қозғалыс не өзге кедергі әлі де мүмкін."
    ],
    0,
    [
      [
        [
          "Возможный физиологический сигнал, требующий проверки",
          "Possible physiological signal that warrants verification",
          "Тексеруді қажет ететін ықтимал физиологиялық сигнал"
        ],
        [
          "Учитываются форма и отсутствие одновременного выброса.",
          "This considers the shape and lack of a simultaneous spike.",
          "Пішін мен бір мезеттегі шыңның болмауы ескерілді."
        ],
        [
          "Эти признаки поддерживают гипотезу, но не доказывают её.",
          "The features support a hypothesis without proving it.",
          "Бұл белгілер болжамды қолдайды, бірақ оны дәлелдемейді."
        ]
      ],
      [
        [
          "Артефакт, потому что проводимость изменилась",
          "An artifact because conductance changed",
          "Өткізгіштік өзгергендіктен артефакт"
        ],
        [
          "Изменение бывает и в физиологическом ответе.",
          "Conductance also changes in physiological responses.",
          "Өткізгіштік физиологиялық жауапта да өзгереді."
        ],
        [
          "Одинаковое направление изменения не означает одинаковую причину.",
          "The same direction does not mean the same cause.",
          "Бірдей бағыт бірдей себепті білдірмейді."
        ]
      ],
      [
        [
          "Точно незначимый подъём, потому что он мал",
          "An irrelevant rise because it is small",
          "Өсу аз болғандықтан анық мәнсіз"
        ],
        [
          "Малый размер сам по себе не объясняет сигнал.",
          "Small magnitude does not explain signal origin.",
          "Аз шама сигналдың шығу тегін түсіндірмейді."
        ],
        [
          "Воспроизводимый малый сигнал может быть информативен.",
          "A reproducible small signal can be informative.",
          "Қайталанатын шағын сигнал ақпаратты болуы мүмкін."
        ]
      ]
    ]
  ],
  [
    "control",
    [
      "Контрольный прогон",
      "Control recording",
      "Бақылау жазбасы"
    ],
    [
      "На стенде доступны тестовая метка при неподвижном датчике и движение крепления без тестовой метки.",
      "The model rig allows a test marker with the sensor still, and sensor-mount movement without a test marker.",
      "Стендте сенсор қозғалмағандағы сынақ белгісі және сынақ белгісінсіз бекітпе қозғалысы қолжетімді."
    ],
    [
      "Как оценить вклад движения отдельно от теста?",
      "How can motion be evaluated apart from the test?",
      "Қозғалыс әсерін сынақтан бөлек қалай бағалау керек?"
    ],
    [
      "Нужны сопоставимые записи, в которых тест и движение не совпадают по времени.",
      "Comparable recordings should separate the test and movement in time.",
      "Салыстырмалы жазбаларда сынақ пен қозғалыс уақыт бойынша бөлек болуы керек."
    ],
    2,
    [
      [
        [
          "Усилить движение во время тестовой метки",
          "Increase movement at the test marker",
          "Сынақ белгісінде қозғалысты күшейту"
        ],
        [
          "Тест и движение остаются неразделимыми.",
          "Test and movement remain inseparable.",
          "Сынақ пен қозғалыс әлі ажырамайды."
        ],
        [
          "Совпадение двух воздействий мешает выделить их вклады.",
          "Coinciding factors prevent separation of their effects.",
          "Екі әсердің сәйкес келуі олардың ықпалын бөлуге кедергі."
        ]
      ],
      [
        [
          "Оставить только самые высокие пики",
          "Retain only the highest peaks",
          "Тек ең биік шыңдарды қалдыру"
        ],
        [
          "Отбор по амплитуде даёт смещение.",
          "Selecting by amplitude biases the comparison.",
          "Амплитуда бойынша іріктеу салыстыруды бұрмалайды."
        ],
        [
          "Большой пик возможен и при движении, и при реакции.",
          "A large peak may arise from motion or a response.",
          "Үлкен шың қозғалыста да, жауапта да болуы мүмкін."
        ]
      ],
      [
        [
          "Сопоставить обе записи с отдельными метками",
          "Compare the two recordings with distinct event labels",
          "Бөлек оқиға белгілері бар екі жазбаны салыстыру"
        ],
        [
          "Теперь движение видно в отдельном контроле.",
          "Movement alone can now be evaluated.",
          "Енді қозғалыс бөлек бақылауда көрінеді."
        ],
        [
          "Для сравнения нужны одинаковый монтаж и журнал условий.",
          "Use consistent sensor placement and a condition log for comparison.",
          "Салыстыруға сенсордың бірдей орналасуы және шарттар журналы қажет."
        ]
      ]
    ]
  ],
  [
    "selection",
    [
      "Отчёт об обработке",
      "Reporting processing",
      "Өңдеу туралы есеп"
    ],
    [
      "По заранее заданному правилу помечены как ненадёжные 3 с из 20 с. Исходник сохранён.",
      "A predefined rule flags 3 s out of 20 s as unreliable. Raw data are retained.",
      "Алдын ала белгіленген ереже 20 с-тың 3 секундын сенімсіз деп белгілейді. Бастапқы жазба сақталған."
    ],
    [
      "Что нужно сообщить вместе с результатом?",
      "What should be reported with the result?",
      "Нәтижемен бірге нені хабарлау керек?"
    ],
    [
      "Воспроизводимая обработка требует правила исключения, объёма исключённых данных и оценки влияния на вывод.",
      "Reproducible processing needs the exclusion rule, amount excluded and its impact on inference.",
      "Қайталанатын өңдеуге алып тастау ережесі, шығарылған дерек көлемі және қорытындыға ықпалы керек."
    ],
    1,
    [
      [
        [
          "Только очищенный максимум",
          "Only the cleaned maximum",
          "Тек тазаланған максимум"
        ],
        [
          "Неясно, почему исчезли отдельные участки.",
          "It is unclear why segments disappeared.",
          "Кейбір бөліктердің неге жоғалғаны түсініксіз."
        ],
        [
          "По одному максимуму обработку не повторить.",
          "One maximum does not let others reproduce processing.",
          "Бір максимум бойынша өңдеуді қайталау мүмкін емес."
        ]
      ],
      [
        [
          "Правило, исключённые 3 с и изменение итогов",
          "Rule, the excluded 3 s and any change to the result",
          "Ереже, шығарылған 3 с және нәтиже өзгерісі"
        ],
        [
          "Остаётся 17 с; влияние обработки доступно проверке.",
          "Seventeen seconds remain; processing effects can be checked.",
          "17 с қалады; өңдеудің ықпалын тексеруге болады."
        ],
        [
          "3 с — это 15% длительности, не 15% амплитуды.",
          "Three seconds is 15% of duration, not 15% of amplitude.",
          "3 с — ұзақтықтың 15%-ы, амплитуданың емес."
        ]
      ],
      [
        [
          "Заменить плохие секунды нулями без отметки",
          "Replace bad segments with unmarked zeros",
          "Сапасыз бөліктерді белгісіз нөлдермен алмастыру"
        ],
        [
          "Ноль станет ложным наблюдением.",
          "A zero becomes a false observation.",
          "Нөл жалған бақылауға айналады."
        ],
        [
          "Нет измерения — не то же самое, что нулевая проводимость.",
          "Missing measurement is not zero conductance.",
          "Өлшем жоқ болуы нөлдік өткізгіштікке тең емес."
        ]
      ]
    ]
  ],
  [
    "scope",
    [
      "Предел вывода",
      "Scope of inference",
      "Қорытынды шегі"
    ],
    [
      "В стационарном режиме после тестовой метки воспроизводится небольшой подъём проводимости. Это модель, а не запись реального участника.",
      "Under stable mounting, a small conductance rise repeats after the test marker. This is a simulation, not a participant recording.",
      "Тұрақты бекітуде сынақ белгісінен кейін өткізгіштіктің аздап өсуі қайталанады. Бұл модель, нақты қатысушының жазбасы емес."
    ],
    [
      "Что позволяет сказать эта демонстрация?",
      "What does this demonstration allow us to say?",
      "Бұл көрсетілім қандай тұжырымға мүмкіндік береді?"
    ],
    [
      "Кожная проводимость связана с судомоторной регуляцией, но изменение не является специфической меткой эмоции.",
      "Skin conductance relates to sudomotor control but is not a specific marker of any emotion.",
      "Тері өткізгіштігі тер бөлінуінің реттелуіне байланысты, бірақ нақты эмоцияның ерекше белгісі емес."
    ],
    0,
    [
      [
        [
          "В модели видно воспроизводимое, но неспецифическое изменение",
          "The model shows a repeatable but nonspecific change",
          "Модельде қайталанатын, бірақ бейспецификалық өзгеріс бар"
        ],
        [
          "Вывод ограничен смоделированным сигналом.",
          "The statement stays within the simulated evidence.",
          "Тұжырым модельденген сигналмен шектеледі."
        ],
        [
          "Сам сигнал не определяет эмоцию или диагноз.",
          "The signal alone does not determine an emotion or diagnosis.",
          "Сигналдың өзі эмоцияны не диагнозды анықтамайды."
        ]
      ],
      [
        [
          "Доказано, что сигнал отражает страх",
          "The signal is proven to indicate fear",
          "Сигнал қорқынышты білдіретіні дәлелденді"
        ],
        [
          "Эмоцию в опыте не измеряли.",
          "No emotion was measured in the exercise.",
          "Тәжірибеде эмоция өлшенген жоқ."
        ],
        [
          "Сходный кожный ответ возможен при разных состояниях.",
          "Similar skin responses may occur in different states.",
          "Ұқсас тері жауабы әртүрлі күйде болуы мүмкін."
        ]
      ],
      [
        [
          "Все остаточные фрагменты наверняка без помех",
          "All retained segments are surely artifact-free",
          "Қалған бөліктерде кедергі міндетті түрде жоқ"
        ],
        [
          "Контроль повышает уверенность, но не гарантирует чистоту.",
          "Controls improve confidence but cannot guarantee clean data.",
          "Бақылау сенімділікті арттырады, бірақ деректің тазалығына кепіл емес."
        ],
        [
          "Движение — только один источник возможных помех.",
          "Motion is only one potential source of interference.",
          "Қозғалыс — ықтимал кедергінің бір көзі ғана."
        ]
      ]
    ]
  ]
];
export function m22R59(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2, L=(v:T)=>v[i], id=m22R59Id;
 return {id,moduleId:22,title:L(title),patient:L(["Учебная модель","Teaching simulation","Оқу моделі"]),profile:L(["Анализ синтетических данных","Synthetic data analysis","Синтетикалық деректерді талдау"]),opening:L(opening),visualProfile:null,syntheticNote:L(disclosure),mechanismSummary:L(summary),provenance:{kind:"simulation",citations:[source],documented:[],adaptationNote:L(adaptation)},stages:rows.map(([key,title,data,task,mechanism,correctOption,options],index):VirtualPatientStage=>{
  const sid="vp-22-"+id+"-"+key;
  return {id:sid,title:L(title),situation:index===0?L(opening):L(["Следующий блок данных модели.","Next set of simulated data.","Модель деректерінің келесі бөлігі."]),newData:L(data),task:L(task),mechanism:L(mechanism),correctOption,mentorPrompt:L(["Сошлитесь на значение, ось или контрольное условие.","Cite a value, axis, or control condition.","Мәнді, осьті немесе бақылау шартын көрсетіңіз."]),options:options.map(([text,response,feedback],j)=>({id:sid+"-o"+(j+1),text:L(text),response:L(response),feedback:L(feedback)})) as VirtualPatientStage["options"]};
 })};
}
