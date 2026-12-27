import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m25R33Id = "directional-stiffness";
const steps:Step[] = [
 {
  "key": "goal",
  "correct": 1,
  "title": [
   "Точность и устойчивость",
   "Accuracy and stability",
   "Дәлдік және орнықтылық"
  ],
  "data": [
   "Ранние и поздние траектории без возмущения заканчиваются в одной цели.",
   "Early and late unperturbed trajectories reach the same target.",
   "Ауытқтырусыз ерте және кеш траекториялар бір нысанаға жетеді."
  ],
  "task": [
   "Какая проба различит, насколько движение устойчиво к отклонению?",
   "Which observation separates resistance to deviation from merely reaching the target?",
   "Қай сынама нысанаға жетуден бөлек ауытқуға төзімділікті бағалайды?"
  ],
  "mechanism": [
   "Хорошая точность без возмущения не измеряет ответ на дополнительную нагрузку.",
   "Accuracy without a disturbance does not measure resistance to a disturbance.",
   "Ауытқыту жоқ кездегі дәлдік қосымша әсерге төзімділікті өлшемейді."
  ],
  "options": [
   [
    "target",
    [
     "Только положение конечной точки без возмущений.",
     "Only the unperturbed endpoint.",
     "Тек ауытқыту жоқ соңғы нүкте."
    ],
    [
     "Конечные точки совпадают.",
     "Endpoints match.",
     "Соңғы нүктелер сәйкес."
    ],
    [
     "Устойчивость этим не различена.",
     "Stability is not distinguished.",
     "Орнықтылық ажыратылмаған."
    ]
   ],
   [
    "matched",
    [
     "Сравнить смещение при одинаковом условном возмущении.",
     "Compare displacement after a matched simulated disturbance.",
     "Бірдей шартты ауытқытудағы орын ауыстыруды салыстыру."
    ],
    [
     "В журнале есть отклонения при одинаковой нагрузке.",
     "The log shows deviations for matched loads.",
     "Журнал бірдей әсердегі ауытқуларды көрсетеді."
    ],
    [
     "Реакция на возмущение измеряется отдельно.",
     "Perturbation response is measured separately.",
     "Ауытқыту жауабы бөлек өлшенеді."
    ]
   ],
   [
    "speed",
    [
     "Сравнить только среднюю скорость.",
     "Compare only average speed.",
     "Тек орташа жылдамдықты салыстыру."
    ],
    [
     "Скорость пройденного пути не описывает боковой ответ.",
     "Travel speed does not describe the lateral response.",
     "Жол жылдамдығы бүйір жауапты сипаттамайды."
    ],
    [
     "Требуется показатель отклонения.",
     "A deviation measure is needed.",
     "Ауытқу өлшемі керек."
    ]
   ]
  ]
 },
 {
  "key": "probe",
  "correct": 2,
  "title": [
   "Боковая и продольная проба",
   "Lateral and longitudinal probes",
   "Бүйір және бойлық сынама"
  ],
  "data": [
   "До и после практики одинаковый боковой толчок дал 8 и 4 мм; одинаковая продольная проба — по 4 мм. Числа условные.",
   "Before and after practice, a matched lateral probe yielded 8 and 4 mm; matched longitudinal probes yielded 4 mm both times. Values are fictional.",
   "Жаттығуға дейін және кейін бірдей бүйір әсер 8 және 4 мм, бойлық әсер екі рет те 4 мм берді. Сандар шартты."
  ],
  "task": [
   "Как описать эффект?",
   "How should the change be described?",
   "Өзгерісті қалай сипаттаймыз?"
  ],
  "mechanism": [
   "Снижение смещения есть для бокового направления, но не для измеренного продольного: эффект направленный.",
   "Displacement falls for lateral but not measured longitudinal probes, showing direction specificity.",
   "Орын ауыстыру бүйірде азайды, өлшенген бойлық бағытта өзгермеді: әсер бағытқа тәуелді."
  ],
  "options": [
   [
    "all",
    [
     "Оба направления улучшились на 4 мм.",
     "Both directions improved by 4 mm.",
     "Екі бағыт та 4 мм жақсарды."
    ],
    [
     "Продольный ответ остался 4 мм.",
     "The longitudinal response stayed 4 mm.",
     "Бойлық жауап 4 мм қалды."
    ],
    [
     "Эффект не следует обобщать.",
     "The effect should not be generalized.",
     "Әсерді жалпылауға болмайды."
    ]
   ],
   [
    "nothing",
    [
     "Смещение ни по одной оси не изменилось.",
     "Displacement did not change along either axis.",
     "Еш бағыттағы ығысу өзгермеді."
    ],
    [
     "Боковое смещение уменьшилось вдвое.",
     "Lateral displacement halved.",
     "Бүйір ығысу екі есе азайды."
    ],
    [
     "Нулевой вывод неверен для боковой оси.",
     "A null claim fails for the lateral axis.",
     "Нөлдік нәтиже бүйір бағытқа сай емес."
    ]
   ],
   [
    "directional",
    [
     "Боковое смещение снизилось, продольное не изменилось.",
     "Lateral displacement fell, longitudinal displacement did not.",
     "Бүйір ығысу азайды, бойлық өзгермеді."
    ],
    [
     "Сопоставлены два направления отдельно.",
     "The directions are compared separately.",
     "Бағыттар бөлек салыстырылды."
    ],
    [
     "Это направленная стабилизация в модели.",
     "This is directional stabilization in the model.",
     "Бұл модельдегі бағыттық тұрақтану."
    ]
   ]
  ]
 },
 {
  "key": "force",
  "correct": 0,
  "title": [
   "Контроль силы",
   "Control input force",
   "Әсер күшін бақылау"
  ],
  "data": [
   "В альтернативном черновике поздний боковой толчок был вдвое слабее раннего.",
   "In an alternative draft, the late lateral probe was half as strong as the early one.",
   "Басқа жобада кейінгі бүйір әсер бастапқыдан екі есе әлсіз болды."
  ],
  "task": [
   "Почему такой черновик не доказывает улучшение?",
   "Why does the draft not establish improved stability?",
   "Неге бұл жоба жақсаруды дәлелдемейді?"
  ],
  "mechanism": [
   "Меньшее перемещение может следовать просто из меньшего внешнего воздействия.",
   "A smaller displacement can result solely from a smaller external input.",
   "Орын ауыстыру сыртқы әсер әлсіз болғандықтан ғана азаюы мүмкін."
  ],
  "options": [
   [
    "confound",
    [
     "Изменились и ответ системы, и предложенная внешняя нагрузка.",
     "The observed response and external input both changed.",
     "Байқалған жауап пен сыртқы әсер бірге өзгерді."
    ],
    [
     "Проба после практики стала менее требовательной.",
     "The later probe was less demanding.",
     "Кейінгі сынама әлсіздеу болды."
    ],
    [
     "Для сравнения нужна совпадающая нагрузка.",
     "A matched input is needed.",
     "Бірдей әсер қажет."
    ]
   ],
   [
    "proof",
    [
     "Меньшее смещение всё равно доказывает увеличение устойчивости.",
     "Smaller displacement still proves improved stability.",
     "Аз ығысу орнықтылық артқанын дәлелдейді."
    ],
    [
     "Меньшего толчка достаточно для альтернативы.",
     "The weaker probe offers another explanation.",
     "Әлсіз әсердің өзі балама түсіндірме."
    ],
    [
     "Устойчивость изолированно не измерена.",
     "Stability is not isolated.",
     "Орнықтылық дара өлшенбеген."
    ]
   ],
   [
    "cancel",
    [
     "Можно игнорировать силу и использовать только направление.",
     "Ignore input strength and use direction alone.",
     "Күшті елемей, тек бағытты қолдануға болады."
    ],
    [
     "При одном направлении величина нагрузки различается.",
     "Magnitude differs even within the same direction.",
     "Бағыт бірдей болса да, әсер шамасы бөлек."
    ],
    [
     "Направление не заменяет величину силы.",
     "Direction does not replace force magnitude.",
     "Бағыт күш шамасын алмастырмайды."
    ]
   ]
  ]
 },
 {
  "key": "impedance",
  "correct": 1,
  "title": [
   "Ранний ответ и поправка",
   "Early response and correction",
   "Ерте жауап және түзету"
  ],
  "data": [
   "Записано максимальное смещение. Датчики не отделяли мышечную преднастройку, упругость, демпфирование и позднюю поправку движения.",
   "Peak displacement is recorded. Sensors did not separate preparation, stiffness, damping, and later corrections.",
   "Ең үлкен ығысу тіркелген. Датчик алдын ала баптауды, серпімділікті, бәсеңдеуді және кеш түзетуді бөле алмады."
  ],
  "task": [
   "Может ли максимум выделить один процесс?",
   "Can the peak isolate one process?",
   "Шың бір үдерісті ғана ажырата ма?"
  ],
  "mechanism": [
   "Максимум зависит от нескольких механических и нейронных составляющих. Их выделяют раздельными по времени и типу измерениями.",
   "The peak depends on several mechanical and neural components. Distinguishing them takes separate measurements by timing and type.",
   "Шың бірнеше механикалық және нейрондық құрамға тәуелді. Оларды уақыт пен өлшем түрі бойынша бөлек тексеру қажет."
  ],
  "options": [
   [
    "stiff",
    [
     "Да, максимум напрямую равен упругости.",
     "Yes, the peak directly equals stiffness.",
     "Иә, шың тура серпімділікке тең."
    ],
    [
     "Один максимум не является кривой сила–смещение.",
     "A peak alone is not a force–displacement curve.",
     "Бір шың күш–ығысу қисығы емес."
    ],
    [
     "Импеданс требует дополнительных сведений.",
     "Impedance needs extra information.",
     "Импедансқа қосымша дерек керек."
    ]
   ],
   [
    "multi",
    [
     "Нет, максимум — совместный результат нескольких вкладов.",
     "No, peak displacement combines multiple contributions.",
     "Жоқ, шың бірнеше үлестің жиынтық нәтижесі."
    ],
    [
     "Ранние и поздние компоненты не разделены.",
     "Early and late contributions were not separated.",
     "Ерте және кеш үлестер ажыратылмаған."
    ],
    [
     "Нельзя объявить один процесс доказанным.",
     "No one component is established.",
     "Бір үдеріс дәлелденді деуге болмайды."
    ]
   ],
   [
    "reflex",
    [
     "Да, он измеряет только рефлекс.",
     "Yes, it measures a reflex only.",
     "Иә, тек рефлексті өлшейді."
    ],
    [
     "Нужных временных и мышечных записей нет.",
     "Timing and muscle measures needed for that claim are absent.",
     "Қажетті уақыт және бұлшықет деректері жоқ."
    ],
    [
     "Один максимум не определяет происхождение поправки.",
     "A peak does not identify the origin of compensation.",
     "Шың түзетудің шығу тегін анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "transfer",
  "correct": 2,
  "title": [
   "Смена направления нестабильности",
   "A different direction of instability",
   "Орнықсыздық бағытының ауысуы"
  ],
  "data": [
   "Отрабатывалось только боковое возмущение; неустойчивость по диагонали в виртуальной серии не проверялась.",
   "Practice used only lateral disturbance; diagonal instability was not tested.",
   "Жаттығуда тек бүйір ауытқыту болды; диагональ орнықсыздық тексерілмеген."
  ],
  "task": [
   "Что известно о переносе на диагональ?",
   "What is known about transfer to the diagonal?",
   "Диагональға тасымал туралы не белгілі?"
  ],
  "mechanism": [
   "Направленность делает перенос отдельным эмпирическим вопросом. Без диагональной пробы он неизвестен.",
   "Direction specificity makes transfer an empirical question. Without diagonal probes, transfer is unknown.",
   "Бағыттық әсер тасымалды бөлек тексеруді қажет етеді. Диагональ сынақсыз ол белгісіз."
  ],
  "options": [
   [
    "all",
    [
     "Навык гарантированно переносится.",
     "Transfer is guaranteed.",
     "Тасымалға кепіл бар."
    ],
    [
     "Диагонального результата нет.",
     "No diagonal result is available.",
     "Диагональ нәтижесі жоқ."
    ],
    [
     "Нельзя гарантировать непроверенный результат.",
     "Unmeasured outcomes cannot be guaranteed.",
     "Өлшенбеген нәтижеге кепіл беруге болмайды."
    ]
   ],
   [
    "none",
    [
     "Перенос строго исключён.",
     "Transfer is conclusively absent.",
     "Тасымал мүлде жоқ."
    ],
    [
     "Новая ось не предъявлялась.",
     "The new axis was never probed.",
     "Жаңа бағыт сыналмаған."
    ],
    [
     "Отсутствие данных не является нулевым эффектом.",
     "Missing data are not a null effect.",
     "Дерек жоқтығы нөл әсерге тең емес."
    ]
   ],
   [
    "unknown",
    [
     "Перенос неизвестен до сравнимой диагональной пробы.",
     "Transfer is unknown pending a matched diagonal probe.",
     "Бірдей жағдайдағы диагональ сынаққа дейін тасымал белгісіз."
    ],
    [
     "Это предложение отдельной проверки, не наблюдение.",
     "This proposes a distinct test, not a finding.",
     "Бұл нәтиже емес, бөлек сынақ ұсынысы."
    ],
    [
     "Граница данных сохранена.",
     "The evidence boundary is respected.",
     "Дерек шегі сақталды."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Осторожный вывод",
   "A qualified conclusion",
   "Сақ қорытынды"
  ],
  "data": [
   "Все перемещения взяты из виртуальной серии. Записи нейронной активности нет.",
   "All displacements come from a simulation; there are no neural recordings.",
   "Барлық ығысулар симуляциядан; нейрондық жазба жоқ."
  ],
  "task": [
   "Как описать достигнутый эффект?",
   "How should the modeled change be described?",
   "Модельдегі әсер қалай сипатталады?"
  ],
  "mechanism": [
   "Направленная устойчивость согласуется с адаптацией к неустойчивой динамике, но точный механизм, перенос и клинический эффект отдельно не установлены.",
   "Directional stability fits adaptation to unstable dynamics; precise mechanism, transfer, and clinical impact remain unestablished.",
   "Бағыттық орнықтылық тұрақсыз динамикаға бейімделумен үйлеседі; нақты механизм, тасымал және клиникалық әсер анықталмаған."
  ],
  "options": [
   [
    "bounded",
    [
     "При сопоставимом толчке боковое смещение уменьшилось; единичный механизм не доказан.",
     "With a matched probe, lateral displacement fell; no unique mechanism is proven.",
     "Бірдей әсерде бүйір ығысу азайды; жалғыз механизм дәлелденген жоқ."
    ],
    [
     "Вывод остаётся привязан к измеренному условию.",
     "The conclusion stays tied to the measured condition.",
     "Қорытынды өлшенген жағдаймен шектеледі."
    ],
    [
     "Это не совет по практике или лечению.",
     "This is not practice or treatment advice.",
     "Бұл жаттығу не ем жөніндегі кеңес емес."
    ]
   ],
   [
    "clinical",
    [
     "Доказано улучшение у реальных пациентов.",
     "Clinical benefit is proven in real patients.",
     "Нақты пациенттерде пайда дәлелденді."
    ],
    [
     "Ни одного реального обследования нет.",
     "There are no real clinical observations.",
     "Нақты клиникалық бақылау жоқ."
    ],
    [
     "Модель не доказывает медицинский эффект.",
     "A model cannot establish clinical benefit.",
     "Модель медициналық әсерді дәлелдемейді."
    ]
   ],
   [
    "synapse",
    [
     "Выявлен конкретный обучившийся синапс.",
     "The synapse that learned is identified.",
     "Үйренген нақты синапс анықталды."
    ],
    [
     "Синапсы не регистрировались.",
     "No synapse was recorded.",
     "Синапс тіркелмеді."
    ],
    [
     "Перемещение не измеряет синапс напрямую.",
     "Displacement is not a synaptic measurement.",
     "Ығысу синапсты тікелей өлшемейді."
    ]
   ]
  ]
 }
];
const opening:T = ["Виртуальная рука перемещается к цели. На экране виден журнал перемещений после кратких условных возмущений.", "A virtual arm moves to a target. The display shows displacements following brief simulated perturbations.", "Виртуалды қол нысанаға қозғалады. Экранда қысқа шартты ауытқытудан кейінгі орын ауыстырулар көрсетілген."];
const title:T = ["Цель и боковое отклонение", "A target and lateral deviation", "Нысана және бүйір ауытқу"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Первичная работа сравнивает управление механическим импедансом при обучении неустойчивой задаче. Журнал, числа и силы симулятора вымышлены.", "The primary study concerns impedance control while learning unstable dynamics. The log, values, and forces are fictional.", "Бастапқы зерттеу орнықсыз тапсырманы үйренуде механикалық импедансты басқаруды қарастырады. Журнал, сандар және күштер ойдан шығарылған."];
const caption:T = ["Улучшение устойчивости может быть направленным; одного перемещения недостаточно, чтобы точно разделить упругость, демпфирование и активную коррекцию.", "Stabilization can be directional; displacement alone does not uniquely separate stiffness, damping, and active correction.", "Тұрақтану бағытқа тәуелді болуы мүмкін; бір орын ауыстыру серпімділік, бәсеңдеу және белсенді түзетуді бөлек толық анықтамайды."];
export function m25R33(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m25R33Id,moduleId:25,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Burdet, Osu, Franklin, Milner & Kawato (2001). The central nervous system stabilizes unstable dynamics by learning optimal impedance.",href:"https://pubmed.ncbi.nlm.nih.gov/11719805/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-25-${m25R33Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
