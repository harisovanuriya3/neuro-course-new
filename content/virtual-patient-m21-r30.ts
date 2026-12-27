import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m21R30Id = "sound-pressure-window";
const steps:Step[] = [
 {
  "key": "inputs",
  "correct": 1,
  "title": [
   "Что предшествовало эпизодам?",
   "What preceded the episodes?",
   "Ұстамалар алдында не болды?"
  ],
  "data": [
   "В статье описаны краткие эпизоды вращательного головокружения, некоторые были связаны со звуком или изменением давления.",
   "The article reports brief episodes of spinning vertigo, some associated with sound or pressure changes.",
   "Мақалада қысқа айналмалы бас айналу ұстамалары берілген; кейбірі дыбыс не қысым өзгерісімен байланысты."
  ],
  "task": [
   "Какую общую гипотезу предлагают эти два триггера?",
   "What shared hypothesis do the two triggers suggest?",
   "Екі түрткі қандай ортақ болжамды ұсынады?"
  ],
  "mechanism": [
   "Звук и давление могут механически влиять на жидкости внутреннего уха; это проверяемая гипотеза, не локализация по одной жалобе.",
   "Sound and pressure can mechanically affect inner-ear fluids; this is a testable hypothesis, not localization from one symptom.",
   "Дыбыс пен қысым ішкі құлақ сұйықтығына механикалық әсер етуі мүмкін; бұл тексерілетін болжам, бір шағымнан қойылған локализация емес."
  ],
  "options": [
   [
    "speech",
    [
     "Изолированная трудность понимания слов.",
     "Isolated difficulty understanding words.",
     "Сөзді түсінудің оқшау бұзылысы."
    ],
    [
     "В тексте описано вращение, не только речь.",
     "Spinning, not isolated speech difficulty, was reported.",
     "Мәтінде тек сөйлеу емес, айналу сезімі сипатталған."
    ],
    [
     "Слуховой триггер не делает жалобу языковой.",
     "A sound trigger does not make it a language complaint.",
     "Дыбыс түрткісі шағымды тілдік етпейді."
    ]
   ],
   [
    "mechanical",
    [
     "Нетипичная механическая активация системы равновесия.",
     "Atypical mechanical activation of the balance system.",
     "Тепе-теңдік жүйесінің әдеттен тыс механикалық белсенуі."
    ],
    [
     "Оба триггера совместимы с таким объяснением.",
     "Both inputs fit that explanation.",
     "Екі түрткі де осы түсіндірмеге сай."
    ],
    [
     "Для точной причины нужны другие наблюдения.",
     "Other observations are needed for the source.",
     "Нақты себепке қосымша дерек қажет."
    ]
   ],
   [
    "constant",
    [
     "Необходим постоянный симптом, не связанный со стимулами.",
     "A constant stimulus-independent symptom is necessary.",
     "Тұрақты, стимулға тәуелсіз симптом болуы тиіс."
    ],
    [
     "Зафиксированы отдельные приступы.",
     "The report describes discrete episodes.",
     "Мақала жеке ұстамаларды сипаттайды."
    ],
    [
     "Предложение не соответствует течению.",
     "That claim does not fit the timing.",
     "Тұжырым уақыттық көрініске сәйкес емес."
    ]
   ]
  ]
 },
 {
  "key": "audiogram",
  "correct": 2,
  "title": [
   "Что отличает аудиограмма?",
   "What does the audiogram distinguish?",
   "Аудиограмма нені ажыратады?"
  ],
  "data": [
   "Описана очень лёгкая правосторонняя кондуктивная потеря слуха при нормальных разборчивости, тимпанометрии и акустических рефлексах.",
   "A very mild right conductive hearing loss was reported with normal discrimination, tympanometry and acoustic reflexes.",
   "Оң жақта өте жеңіл өткізгіш есту төмендеуі, сөйлеуді ажырату, тимпанометрия және акустикалық рефлекстер қалыпты деп сипатталған."
  ],
  "task": [
   "Что важно не перепутать?",
   "What distinction matters here?",
   "Нені шатастырмау маңызды?"
  ],
  "mechanism": [
   "Кондуктивный рисунок аудиограммы описывает передачу звука, но сам по себе не доказывает конкретную механическую причину в среднем ухе.",
   "A conductive audiometric pattern describes sound transmission but does not prove a particular middle-ear mechanism.",
   "Аудиограммадағы өткізгіш көрініс дыбыс берілуін сипаттайды, бірақ ортаңғы құлақтағы нақты механикалық себепті дәлелдемейді."
  ],
  "options": [
   [
    "neural",
    [
     "Найдена тяжёлая потеря разборчивости речи.",
     "Severe loss of speech discrimination was found.",
     "Сөйлеуді ажыратудың ауыр жоғалуы анықталды."
    ],
    [
     "Разборчивость в публикации нормальна.",
     "Discrimination was normal in the report.",
     "Мақалада ажырату қалыпты."
    ],
    [
     "Нельзя переносить кондуктивный показатель на разборчивость.",
     "Do not equate conduction and discrimination.",
     "Өткізгіштік пен ажыратуды теңеуге болмайды."
    ]
   ],
   [
    "perfect",
    [
     "Все показатели слуха полностью нормальны.",
     "All hearing measures are completely normal.",
     "Естудің барлық көрсеткіші толық қалыпты."
    ],
    [
     "Описана лёгкая асимметрия проведения.",
     "Mild conductive asymmetry was reported.",
     "Жеңіл өткізгіш айырма сипатталған."
    ],
    [
     "Нормальная тимпанометрия не отменяет аудиограмму.",
     "Normal tympanometry does not cancel the audiogram.",
     "Қалыпты тимпанометрия аудиограмманы жоққа шығармайды."
    ]
   ],
   [
    "specific",
    [
     "Кондуктивная особенность зарегистрирована, но её источник нужно сопоставлять с остальными данными.",
     "The conductive feature is documented but its origin requires other evidence.",
     "Өткізгіш ерекшелік тіркелген, себебін басқа дерекпен салыстыру керек."
    ],
    [
     "В публикации приведены раздельные аудиометрические и механические показатели.",
     "The report gives separate audiometric and mechanical measures.",
     "Мақала әртүрлі аудиометриялық және механикалық өлшемдер береді."
    ],
    [
     "Аудиограмма не определяет точный источник одна.",
     "The audiogram alone does not identify an exact source.",
     "Аудиограмма жеке өзі нақты себепті анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "eyes",
  "correct": 0,
  "title": [
   "Субъективный эпизод и движение глаз",
   "Reported vertigo and eye movement",
   "Бас айналу сезімі және көз қозғалысы"
  ],
  "data": [
   "При первоначальном обследовании человек сообщил головокружение без объективного ответа в записи; позже авторы описали восходящее и торсионное движение глаз при воздействии давления справа.",
   "At an initial exam vertigo was reported without an objective recorded response; later the authors observed upward and torsional eye movements with right-sided pressure.",
   "Алғашқы тексеруде жазбада объективті жауапсыз бас айналу сезілген; кейін оң жақ қысыммен жоғары және бұралмалы көз қимылы сипатталған."
  ],
  "task": [
   "Почему более поздняя запись добавляет информацию?",
   "Why does the later observation add information?",
   "Кейінгі бақылау неге қосымша ақпарат береді?"
  ],
  "mechanism": [
   "Вектор глазного движения помогает связать ответ с плоскостью канала. Его отсутствие в первой записи не отменяет жалобу или поздний признак.",
   "The eye-motion vector helps relate the response to a canal plane. Its absence initially does not negate the symptom or later finding.",
   "Көз қимылы бағыты жауапты өзек жазықтығымен байланыстырады. Алғашқы жазбада болмауы шағымды не кейінгі белгіні жоққа шығармайды."
  ],
  "options": [
   [
    "vector",
    [
     "Появился объективный вектор движения, не только ощущение.",
     "An objective motion vector was observed in addition to the sensation.",
     "Сезімге қосымша объективті қозғалыс бағыты байқалды."
    ],
    [
     "Описаны вертикальная и торсионная компоненты.",
     "Vertical and torsional components were reported.",
     "Тік және бұралмалы құрамдастар сипатталған."
    ],
    [
     "Это уточняет геометрию ответа.",
     "This refines response geometry.",
     "Бұл жауап геометриясын нақтылайды."
    ]
   ],
   [
    "cancel",
    [
     "Первая запись отменяет всё последующее наблюдение.",
     "The first recording invalidates all later findings.",
     "Алғашқы жазба кейінгі барлық нәтижелерді жоққа шығарады."
    ],
    [
     "Публикация сообщает оба результата.",
     "The paper reports both results.",
     "Мақала екі нәтижені де береді."
    ],
    [
     "Разные измерения нельзя автоматически аннулировать.",
     "One measurement does not automatically annul another.",
     "Бір өлшем екіншісін өздігінен жоймайды."
    ]
   ],
   [
    "same",
    [
     "Ощущение и вектор — один показатель.",
     "Sensation and motion vector are the same measure.",
     "Сезім мен қозғалыс бағыты бір өлшем."
    ],
    [
     "Один результат сообщён, другой наблюдался.",
     "One was reported and one observed.",
     "Біреуі сезілген, екіншісі бақыланған."
    ],
    [
     "Они различны, хотя связаны.",
     "They are distinct though related.",
     "Олар байланысты, бірақ бөлек."
    ]
   ]
  ]
 },
 {
  "key": "anatomy",
  "correct": 1,
  "title": [
   "Функция и структура",
   "Function and structure",
   "Қызмет пен құрылым"
  ],
  "data": [
   "Авторы соотнесли движение глаз с плоскостью верхнего канала. На КТ описан дефект костной крыши правого верхнего полукружного канала.",
   "The authors related the eye movement to the superior canal plane. CT showed a defect in the right superior canal roof.",
   "Авторлар көз қимылын жоғарғы өзек жазықтығымен байланыстырды. КТ оң жақ жоғарғы жартылай шеңберлі өзек төбесінің ақауын көрсетті."
  ],
  "task": [
   "Что делает эти данные взаимодополняющими?",
   "Why do these findings complement each other?",
   "Бұл деректер неге бірін-бірі толықтырады?"
  ],
  "mechanism": [
   "Функциональный вектор и структурная находка согласуются по анатомической области. Ни ощущение, ни одна картинка не заменяет сопоставления.",
   "The response vector and structural finding agree anatomically. Neither a sensation nor an image substitutes for their comparison.",
   "Жауап бағыты мен құрылым дерегі анатомиялық аймақ бойынша үйлеседі. Сезім не кескін өздігінен салыстыруды алмастырмайды."
  ],
  "options": [
   [
    "opposite",
    [
     "Они указывают на противоположные стороны.",
     "They point to opposite sides.",
     "Олар қарама-қарсы жақты көрсетеді."
    ],
    [
     "Правостороннее воздействие и правый дефект согласуются.",
     "Right-sided input and the right-sided defect agree.",
     "Оң жақ әсер мен оң жақ ақау сәйкес."
    ],
    [
     "Противоположность здесь не показана.",
     "Opposite laterality is not shown.",
     "Қарама-қарсы жақ көрсетілген жоқ."
    ]
   ],
   [
    "converge",
    [
     "Одна запись показывает геометрию движения, другая — положение костного дефекта.",
     "One record shows eye-motion geometry and the other structural location.",
     "Бір жазба көз қимылы геометриясын, екіншісі сүйек ақауы орнын көрсетеді."
    ],
    [
     "Функциональное и структурное наблюдения согласованы.",
     "Functional and structural observations converge.",
     "Қызметтік және құрылымдық бақылаулар үйлеседі."
    ],
    [
     "Это сильнее, чем один неспецифический симптом.",
     "This is stronger than one nonspecific symptom.",
     "Бұл бір бейспецификалық белгіден негіздірек."
    ]
   ],
   [
    "justct",
    [
     "КТ напрямую записывает движения эндолимфы.",
     "CT directly records endolymph movement.",
     "КТ эндолимфа қозғалысын тікелей жазады."
    ],
    [
     "КТ показала костный контур, не движение жидкости.",
     "CT shows bone structure, not fluid movement.",
     "КТ сұйықтық қозғалысын емес, сүйек құрылымын көрсетеді."
    ],
    [
     "Механическая цепь остаётся интерпретацией.",
     "The mechanical pathway remains an interpretation.",
     "Механикалық тізбек түсіндірме болып қалады."
    ]
   ]
  ]
 },
 {
  "key": "window",
  "correct": 2,
  "title": [
   "Гипотеза третьего окна",
   "The third-window hypothesis",
   "Үшінші терезе болжамы"
  ],
  "data": [
   "В опубликованном случае обнаружен дефект костной крыши верхнего канала, на фоне звук- и давление-зависимых симптомов.",
   "The case showed a bony defect in the superior canal roof alongside sound- and pressure-related symptoms.",
   "Жағдайда дыбыс пен қысымға байланысты белгілермен қатар жоғарғы өзек төбесінің сүйек ақауы табылған."
  ],
  "task": [
   "Что означает «третье подвижное окно»?",
   "What does “third mobile window” mean here?",
   "«Үшінші қозғалмалы терезе» нені білдіреді?"
  ],
  "mechanism": [
   "Кроме овального и круглого окон появляется дополнительный податливый путь передачи механической энергии.",
   "Beyond the oval and round windows, an additional compliant pathway changes mechanical energy transmission.",
   "Сопақ және дөңгелек терезелерден бөлек, механикалық энергияны өткізуге әсер ететін қосымша иілгіш жол пайда болады."
  ],
  "options": [
   [
    "nerve",
    [
     "Это третья ветвь слухового нерва.",
     "It is a third auditory-nerve branch.",
     "Бұл есту жүйкесінің үшінші тармағы."
    ],
    [
     "Находка касается кости, не нового нерва.",
     "The finding concerns bone, not a new nerve.",
     "Дерек жаңа жүйкеге емес, сүйекке қатысты."
    ],
    [
     "Речь о механике, не добавочном афференте.",
     "This is mechanical, not an extra afferent.",
     "Бұл қосымша афферент емес, механикалық құбылыс."
    ]
   ],
   [
    "frequency",
    [
     "Это новая частота звука, образованная ухом.",
     "It is a new sound frequency produced by the ear.",
     "Бұл құлақ тудырған жаңа дыбыс жиілігі."
    ],
    [
     "Дефект описан анатомически.",
     "The defect is anatomically described.",
     "Ақау анатомиялық сипатталған."
    ],
    [
     "Термин относится к податливому пути, не к тону.",
     "The term concerns a compliant path, not a tone.",
     "Термин дыбысқа емес, иілгіш жолға қатысты."
    ]
   ],
   [
    "extra",
    [
     "Это дополнительный податливый путь в костном лабиринте.",
     "It is an extra compliant pathway in the bony labyrinth.",
     "Бұл сүйекті лабиринттегі қосымша иілгіш жол."
    ],
    [
     "Такой путь согласуется с передачей давления к вестибулярному аппарату.",
     "Such a pathway is consistent with vestibular pressure transmission.",
     "Мұндай жол қысымның вестибулярлық аппаратқа берілуімен үйлеседі."
    ],
    [
     "Это предлагаемый механизм, не прямая запись потока.",
     "This is a proposed mechanism, not a direct fluid-flow measurement.",
     "Бұл ұсынылған механизм, сұйықтық ағынының тікелей жазбасы емес."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Что известно из одного случая?",
   "What does one case establish?",
   "Бір жағдайдан не белгілі?"
  ],
  "data": [
   "Данные получены от одного человека. Опубликованы симптомы, движение глаз и структурная находка.",
   "Data come from one person. Symptoms, eye movement and a structural finding were reported.",
   "Дерек бір адамнан алынған. Белгілер, көз қозғалысы және құрылымдық нәтиже жарияланған."
  ],
  "task": [
   "Как подписать итог без обобщения на других людей?",
   "How should the conclusion be framed without generalizing to other people?",
   "Басқа адамдарға жалпыламай қорытындыны қалай жазуға болады?"
  ],
  "mechanism": [
   "Согласованность трёх наблюдений поддерживает механизм в этом случае; она не даёт частоту признака и не заменяет клинические критерии.",
   "The converging findings support the mechanism in this case; they do not estimate frequency or replace clinical criteria.",
   "Сәйкес үш бақылау осы жағдайдағы механизмді қолдайды; белгі жиілігін есептемейді және клиникалық критерийлерді алмастырмайды."
  ],
  "options": [
   [
    "bounded",
    [
     "В этом случае данные согласуются с добавочным механическим путём.",
     "In this case, findings agree with an additional mechanical pathway.",
     "Осы жағдайда деректер қосымша механикалық жолмен үйлеседі."
    ],
    [
     "Вывод не переносится на всех людей с головокружением.",
     "The inference is not extended to everyone with vertigo.",
     "Қорытынды басы айналған барлық адамға таратылмайды."
    ],
    [
     "Сохранена область одного наблюдения.",
     "The single-case scope is preserved.",
     "Бір жағдайдың шегі сақталды."
    ]
   ],
   [
    "universal",
    [
     "Любое головокружение от звука имеет ту же причину.",
     "All sound-induced vertigo has this cause.",
     "Дыбыстан болған кез келген бас айналудың себебі осы."
    ],
    [
     "В публикации один случай, не подсчёт всех причин.",
     "The paper reports one case, not every cause.",
     "Мақалада барлық себеп емес, бір жағдай бар."
    ],
    [
     "Симптом сам по себе неспецифичен.",
     "The symptom alone is not specific.",
     "Симптомның өзі бейспецификалық."
    ]
   ],
   [
    "incidence",
    [
     "Из одного случая известна распространённость.",
     "Prevalence is established from this one case.",
     "Бір жағдайдан таралу жиілігі белгілі."
    ],
    [
     "Размер популяции не задан.",
     "No population denominator is defined.",
     "Популяция саны анықталмаған."
    ],
    [
     "Для частоты нужен другой дизайн.",
     "Frequency requires a different design.",
     "Жиілікті білу үшін басқа дизайн қажет."
    ]
   ]
  ]
 }
];
const opening:T = ["В опубликованном наблюдении сопоставили несколько типов записей внутреннего уха у одного человека.", "A published report compared different inner-ear observations in one adult.", "Жарияланған мақалада бір ересек адамның ішкі құлағына қатысты бірнеше дерек салыстырылған."];
const title:T = ["Звук, давление и равновесие", "Sound, pressure and balance", "Дыбыс, қысым және тепе-теңдік"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Использованы только наблюдения одного опубликованного случая; возраст, исходные фотографии и порядок клинических действий опущены.", "Only observations from one published case are used; age, original images and clinical procedure details are omitted.", "Тек бір жарияланған жағдайдың деректері қолданылды; жас, түпнұсқа суреттер және клиникалық әрекет реті берілмеді."];
const caption:T = ["Совместные данные одного случая согласуются с дополнительным путём передачи давления к вестибулярному аппарату; один симптом сам по себе не устанавливает источник.", "Findings from one case fit an extra pathway for pressure transmission into the vestibular apparatus; a single symptom does not identify the source by itself.", "Бір жағдайдағы деректер қысымның вестибулярлық аппаратқа қосымша жолмен берілуіне сай; бір симптом өздігінен себепті орынды анықтамайды."];
export function m21R30(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m21R30Id,moduleId:21,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Mong, Loevner, Solomon & Bigelow (1999). Sound- and pressure-induced vertigo associated with dehiscence of the roof of the superior semicircular canal.",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7657793/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-21-${m21R30Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
