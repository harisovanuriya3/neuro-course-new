import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m21R35Id = "auditory-stream-order";
const steps:Step[] = [
 {
  "key": "stream",
  "correct": 1,
  "title": [
   "Стимул и впечатление",
   "Stimulus and percept",
   "Стимул және қабылдау"
  ],
  "data": [
   "Высокие и низкие тоны во времени чередуются. Один слушатель модели описал две последовательности.",
   "High and low tones alternate in time. One simulated listener reports two sequences.",
   "Жоғары және төмен тондар кезектеседі. Бір виртуалды тыңдаушы екі қатарды сипаттады."
  ],
  "task": [
   "Как отличить физический ряд от группировки?",
   "How does physical sequence differ from perceptual grouping?",
   "Физикалық қатар топтасудан қалай ажырайды?"
  ],
  "mechanism": [
   "Один физический ряд событий может восприниматься как несколько потоков по их сходству.",
   "A single physical event sequence can be perceptually grouped into multiple streams.",
   "Бір физикалық оқиға қатары ұқсастығына қарай бірнеше ағын ретінде қабылдануы мүмкін."
  ],
  "options": [
   [
    "actual",
    [
     "Два потока означают два одновременно звучащих тона.",
     "Two streams mean two physically simultaneous tones.",
     "Екі ағын екі тонның қатар естілуін білдіреді."
    ],
    [
     "В журнале тоны следуют один за другим.",
     "The log shows sequential tones.",
     "Журналда тондар бірінен соң бірі берілген."
    ],
    [
     "Число потоков не равно числу одновременных источников.",
     "Perceptual streams do not count simultaneous sources.",
     "Ағын саны бір мезгілдегі дыбыс көзінің саны емес."
    ]
   ],
   [
    "organize",
    [
     "Физически один ряд, но тональные события сгруппированы по высоте.",
     "Physically one sequence, with tones grouped by pitch in perception.",
     "Физикалық қатар бір, қабылдауда тондар биіктігі бойынша топтасқан."
    ],
    [
     "Группировка отличается от порядка подачи.",
     "Grouping differs from presentation order.",
     "Топтасу көрсету ретінен өзгеше."
    ],
    [
     "Это отличает стимул от перцептивного результата.",
     "This separates stimulus and percept.",
     "Бұл стимул мен қабылдауды ажыратады."
    ]
   ],
   [
    "loss",
    [
     "Один диапазон частот оказался полностью неслышим.",
     "One frequency range became entirely inaudible.",
     "Бір жиілік ауқымы мүлде естілмеген."
    ],
    [
     "Слушатель сообщил и о высоких, и о низких тонах.",
     "The listener reported both high and low tones.",
     "Тыңдаушы жоғары және төмен тондарды атады."
    ],
    [
     "Поток не равен отсутствию сигнала.",
     "A stream is not an absent signal.",
     "Ағын сигналдың жоқтығы емес."
    ]
   ]
  ]
 },
 {
  "key": "order",
  "correct": 2,
  "title": [
   "Какой порядок доступен?",
   "Which order is accessible?",
   "Қай рет қолжетімді?"
  ],
  "data": [
   "В быстром модельном ряду обнаружены 19/20 тонов, порядок внутри группы указан верно в 16/20 проб, между группами — в 10/20.",
   "In the simulated fast sequence detection is 19/20, within-group order accuracy 16/20, across-group order 10/20.",
   "Шартты жылдам қатарда тондарды байқау 19/20, топ ішіндегі рет 16/20, топтар арасындағы рет 10/20 дұрыс."
  ],
  "task": [
   "Как описать рисунок?",
   "How should this pattern be described?",
   "Көріністі қалай сипаттаймыз?"
  ],
  "mechanism": [
   "Доступность информации о времени зависит от группировки: при сходной слышимости труднее восстановить полный порядок между группами.",
   "Temporal access depends on grouping: even with good detection, order across groups can be harder to recover.",
   "Уақыт ретін білу топтасуға тәуелді: естілу жақсы болса да, топтар арасындағы толық ретті қалпына келтіру қиынырақ."
  ],
  "options": [
   [
    "inaudible",
    [
     "Большинство тонов не обнаружены.",
     "Most tones were undetected.",
     "Тондардың көпшілігі естілмеген."
    ],
    [
     "Обнаружено 19 из 20.",
     "Detection was 19 of 20.",
     "20-ның 19-ы байқалған."
    ],
    [
     "Ошибка порядка не равна пропуску тонов.",
     "Order errors are not tone misses.",
     "Рет қатесі тонды өткізіп алумен тең емес."
    ]
   ],
   [
    "equal",
    [
     "Точность порядка одинакова внутри и между группами.",
     "Within- and across-group order are equally accurate.",
     "Топ ішіндегі және топтар арасындағы рет дәлдігі бірдей."
    ],
    [
     "16/20 выше 10/20.",
     "16/20 exceeds 10/20.",
     "16/20 саны 10/20-дан жоғары."
    ],
    [
     "В модели результат зависит от сравниваемой пары.",
     "Performance depends on which order is probed.",
     "Нәтиже қай рет тексерілгеніне тәуелді."
    ]
   ],
   [
    "within",
    [
     "Порядок внутри группы точнее, хотя тоны в целом обнаруживаются.",
     "Within-group order is more accurate despite generally good detection.",
     "Тондар жақсы естілсе де, топ ішіндегі рет дәлірек."
    ],
    [
     "Слуховая доступность и порядок описаны отдельно.",
     "Detection and order remain separate in the summary.",
     "Байқау мен рет бөлек сипатталды."
    ],
    [
     "Это сочетается с разделением на потоки.",
     "This is compatible with segregation into streams.",
     "Бұл ағындарға бөлінумен үйлеседі."
    ]
   ]
  ]
 },
 {
  "key": "tempo",
  "correct": 0,
  "title": [
   "Условия разделения",
   "Conditions for segregation",
   "Бөліну жағдайлары"
  ],
  "data": [
   "В дополнительной модельной серии частоты и громкость фиксированы, а интервалы между тонами увеличены. Участник чаще выбирает единый ряд.",
   "In another simulated series, frequency and loudness match while tone intervals increase. The listener reports a single stream more often.",
   "Қосымша шартты серияда жиілік пен қаттылық бірдей, тон аралығы ұзарады. Тыңдаушы бір ағынды жиірек атайды."
  ],
  "task": [
   "Что можно отнести к этому контролю?",
   "What does this control support?",
   "Бұл бақылау нені қолдайды?"
  ],
  "mechanism": [
   "При неизменном спектральном различии темп влияет на группировку в данных условиях; направление эффекта не является универсальным порогом.",
   "With constant frequency separation, tempo can affect grouping in these conditions; this is not a universal boundary.",
   "Жиілік айырмасы тұрақты болса да, қарқын топтасуға әсер етуі мүмкін; бұл әмбебап шек емес."
  ],
  "options": [
   [
    "timing",
    [
     "Группировка зависит не только от частоты, но и от интервалов.",
     "Grouping depends on timing as well as frequency.",
     "Топтасу жиілікке ғана емес, аралыққа да тәуелді."
    ],
    [
     "Изменён темп, не высота.",
     "Tempo changed without changing pitch.",
     "Қарқын өзгерді, биіктік өзгерген жоқ."
    ],
    [
     "Интервал — проверяемый фактор при сопоставимых тонах.",
     "Timing is a testable factor at matched pitches.",
     "Аралық бірдей тондарда тексерілетін фактор."
    ]
   ],
   [
    "pitch",
    [
     "Изменение обязательно возникло из-за новых высоких частот.",
     "The change necessarily reflects new high pitches.",
     "Өзгеріс міндетті түрде жаңа жоғары жиіліктен болды."
    ],
    [
     "Высоты не изменялись.",
     "Pitches were unchanged.",
     "Тон биіктігі өзгермеген."
    ],
    [
     "Темп и частота — разные переменные.",
     "Tempo and frequency are distinct variables.",
     "Қарқын мен жиілік бөлек айнымалы."
    ]
   ],
   [
    "volume",
    [
     "Участник сообщил, что звуки физически стали громче.",
     "The listener reported a physical increase in level.",
     "Тыңдаушы дыбыстың физикалық қаттылығы артқанын айтты."
    ],
    [
     "Уровень удерживали постоянным.",
     "Level was held constant.",
     "Дыбыс деңгейі тұрақты сақталды."
    ],
    [
     "Изолировано изменение интервалов.",
     "Timing is the varied feature.",
     "Өзгерген белгі — уақыт аралығы."
    ]
   ]
  ]
 },
 {
  "key": "matched",
  "correct": 1,
  "title": [
   "Контроль задач на порядок",
   "Controlling the order comparison",
   "Ретті салыстыру бақылауы"
  ],
  "data": [
   "Один черновик спрашивал порядок через короткий интервал внутри группы и через гораздо более долгий между группами.",
   "One draft asked about short gaps within groups and much longer gaps across groups.",
   "Бір жоба топ ішінде қысқа, топтар арасында ұзақ аралықтағы ретті сұраған."
  ],
  "task": [
   "Почему такой дизайн недостаточен для чистого сравнения?",
   "Why is that design insufficient for a clean comparison?",
   "Неге мұндай үлгі таза салыстыруға жеткіліксіз?"
  ],
  "mechanism": [
   "Различия запоминания или времени между целями могут влиять на ответ независимо от потоков. Лучше сбалансировать интервалы и способ ответа.",
   "Memory demands or elapsed time between target tones can affect judgments without streaming. Match delays and response format where possible.",
   "Есте сақтау жүктемесі не нысаналар арасы ағыннан тәуелсіз жауапқа әсер етеді. Аралық пен жауап пішінін теңестірген дұрыс."
  ],
  "options": [
   [
    "fine",
    [
     "Любые интервалы одинаково удобны для определения порядка.",
     "All intervals are equally easy for order judgments.",
     "Кез келген аралықта ретті анықтау бірдей оңай."
    ],
    [
     "Черновик меняет временное требование вместе с группой.",
     "Draft tasks change timing with group relation.",
     "Жоба топ қатынасымен бірге уақыт талабын өзгертеді."
    ],
    [
     "Равную трудность нельзя предположить.",
     "Equal difficulty cannot be assumed.",
     "Қиындық тең деп болжауға болмайды."
    ]
   ],
   [
    "match",
    [
     "Сопоставить задержки и формат ответа между вопросами.",
     "Match question delays and response format.",
     "Сұрақтардың аралығы мен жауап пішінін сәйкестендіру."
    ],
    [
     "Это уменьшит альтернативу разной памяти о паре.",
     "That reduces differing memory demands for pairs.",
     "Бұл жұпты есте сақтау жүктемесінің айырмасын азайтады."
    ],
    [
     "Контроль касается измерения порядка, не слухового порога.",
     "The control concerns order judgments, not hearing thresholds.",
     "Бақылау есту табалдырығына емес, ретті бағалауға қатысты."
    ]
   ],
   [
    "omit",
    [
     "Убрать контроль обнаружения, раз вопросы о порядке.",
     "Remove detection checks because the questions are about order.",
     "Рет сұралғандықтан, байқауды тексермеу."
    ],
    [
     "Тогда остаётся неясно, слышались ли сравниваемые тоны.",
     "Then it remains unclear whether the probed tones were detected.",
     "Онда салыстырылған тондар естілді ме, белгісіз болады."
    ],
    [
     "Контроль слышимости сохраняет нужное различие.",
     "Detection controls preserve the distinction.",
     "Естілу бақылауы қажетті айырманы сақтайды."
    ]
   ]
  ]
 },
 {
  "key": "cause",
  "correct": 2,
  "title": [
   "О чём говорит разделение?",
   "What does segregation establish?",
   "Ағынға бөліну нені көрсетеді?"
  ],
  "data": [
   "Модель даёт перцептивные отчёты и ответы о порядке, без селективной регистрации отдельных нейронов.",
   "The model provides percept reports and order judgments, without selective recordings of neurons.",
   "Модельде қабылдау есебі мен рет жауаптары бар; жеке нейрондар іріктемелі жазылмаған."
  ],
  "task": [
   "Какой механизм можно предложить, но не объявлять единственным?",
   "Which mechanism is plausible without claiming uniqueness?",
   "Қай механизмді жалғыз деп жарияламай ұсынуға болады?"
  ],
  "mechanism": [
   "Организация событий по акустическому сходству совместима с данными. По этим ответам нельзя выделить одно ядро, путь или роль внимания.",
   "Grouping by acoustic similarity fits the data. The judgments cannot isolate one nucleus, route, or role of attention.",
   "Акустикалық ұқсастық бойынша топтасу дерекке сай. Жауаптар бір ядроны, жолды не зейіннің рөлін дараламайды."
  ],
  "options": [
   [
    "exact",
    [
     "По тесту найден точный генератор каждого потока.",
     "The test identifies the exact generator for each stream.",
     "Сынама әр ағынның нақты генераторын анықтады."
    ],
    [
     "Нейронный генератор не регистрировался.",
     "No neural generator was recorded.",
     "Нейрондық генератор тіркелмеген."
    ],
    [
     "Оценки поведения не дают прямую локализацию.",
     "Behavioral judgments do not directly locate generators.",
     "Мінез-құлық жауабы тікелей локализация бермейді."
    ]
   ],
   [
    "unaware",
    [
     "Все эффекты доказанно не зависят от внимания.",
     "All effects are proven independent of attention.",
     "Барлық әсердің зейінге тәуелсіздігі дәлелденген."
    ],
    [
     "Внимание избирательно не изменяли.",
     "Attention was not isolated.",
     "Зейін бөлек өзгертілмеген."
    ],
    [
     "Вклад внимания здесь неизвестен.",
     "Attention’s contribution is undetermined.",
     "Зейіннің үлесі белгісіз."
    ]
   ],
   [
    "compat",
    [
     "Сходные по высоте тоны могут группироваться, но один нейронный механизм не установлен.",
     "Similar pitches may group, but a unique neural mechanism is undetermined.",
     "Биіктігі ұқсас тондар топтасуы мүмкін, бірақ жалғыз нейрондық механизм белгісіз."
    ],
    [
     "Поведенческая группа сохранена в объяснении.",
     "Perceptual grouping remains in the interpretation.",
     "Қабылдаудағы топтасу түсіндірмеде сақталады."
    ],
    [
     "Уровень уверенности соответствует тесту.",
     "Confidence matches the design.",
     "Сенімділік деңгейі сынамаға сай."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Подпись для модели",
   "Model caption",
   "Модель сипаттамасы"
  ],
  "data": [
   "Числа и последовательности вымышлены; клинического обследования нет.",
   "Values and sequences are fictional; there is no clinical examination.",
   "Сандар мен қатарлар ойдан шығарылған; клиникалық тексеру жоқ."
  ],
  "task": [
   "Какая подпись верна?",
   "Which caption fits?",
   "Қай түсіндірме дұрыс?"
  ],
  "mechanism": [
   "Данные иллюстрируют восприятие временного порядка и группировку, а не заболевание уха или универсальный порог.",
   "The data illustrate temporal order and grouping, not ear disease or a universal threshold.",
   "Дерек уақыт ретін және топтасуды мысалдайды, құлақ ауруын не әмбебап шекті емес."
  ],
  "options": [
   [
    "bounded",
    [
     "В модели порядок внутри потока доступнее, чем между потоками, хотя тоны в основном обнаружены.",
     "In the model within-stream order is easier despite generally successful tone detection.",
     "Модельде тондар негізінен байқалса да, ағын ішіндегі рет оңайырақ."
    ],
    [
     "Отражены обе измеренные способности.",
     "Both measures appear in the summary.",
     "Екі өлшем де қамтылған."
    ],
    [
     "Итог не выходит за пределы задачи.",
     "The claim stays within the task.",
     "Қорытынды тапсырма шегінде."
    ]
   ],
   [
    "hearing",
    [
     "Симуляция доказывает заболевание внутреннего уха.",
     "The simulation proves inner-ear disease.",
     "Симуляция ішкі құлақ ауруын дәлелдейді."
    ],
    [
     "Людей не обследовали, значения вымышлены.",
     "There was no examination; values were fictional.",
     "Адам тексерілмеген, мәндер шартты."
    ],
    [
     "Учебный контраст не является диагнозом.",
     "A teaching contrast cannot diagnose.",
     "Оқу салыстыруы диагноз емес."
    ]
   ],
   [
    "all",
    [
     "При любом темпе два потока слышны всегда.",
     "Two streams occur at every tempo.",
     "Кез келген қарқында әрдайым екі ағын естіледі."
    ],
    [
     "В дополнительной модели темп менял отчёты.",
     "The model reports shifted when tempo changed.",
     "Қарқын өзгергенде есептер өзгерді."
    ],
    [
     "Универсальность не установлена.",
     "Universality has not been established.",
     "Әмбебаптық дәлелденбеген."
    ]
   ]
  ]
 }
];
const opening:T = ["В виртуальной лаборатории сравнивают короткие ряды высоких и низких тонов. В журнале отдельно видны ответы о порядке и обнаружении.", "A virtual lab compares short sequences of high and low tones. Detection and order responses appear separately in the log.", "Виртуалды зертхана жоғары және төмен тондардың қысқа қатарларын салыстырады. Журналда байқау мен рет жауаптары бөлек көрсетілген."];
const title:T = ["Один ряд звуков или два потока?", "One sound sequence or two streams?", "Бір дыбыс қатары ма, әлде екі ағын ба?"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Работа обосновывает группировку быстрых звуковых рядов по частоте и различие между порядком внутри и между потоками. Участник, числа и ряды этого тренажёра вымышлены.", "The paper informs frequency-based grouping and the distinction between within-stream and across-stream order. This simulator’s participant, values, and sequences are fictional.", "Мақала жиілікке қарай топтауды және ағын ішіндегі және ағындар арасындағы реттің айырмасын негіздейді. Симулятордағы қатысушы, сандар және қатарлар ойдан шығарылған."];
const caption:T = ["Порядок внутри потока может быть доступнее порядка между потоками даже при слышимых тонах; это не доказывает потерю слуха или единственный механизм.", "Within-stream order may be easier than across-stream order despite audible tones; this does not establish hearing loss or a unique mechanism.", "Тондар естілгенде де ағын ішіндегі рет ағындар арасындағы реттен оңайырақ болуы мүмкін; бұл есту қабілетінің жоғалуын не жалғыз механизмді дәлелдемейді."];
export function m21R35(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m21R35Id,moduleId:21,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Bregman & Campbell (1971). Primary auditory stream segregation and perception of order in rapid sequences of tones.",href:"https://pubmed.ncbi.nlm.nih.gov/5567132/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-21-${m21R35Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
