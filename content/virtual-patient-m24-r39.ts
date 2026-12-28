import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m24R39Id = "rem-breathing-effort";
const steps:Step[] = [
 {
  "key": "history",
  "correct": 1,
  "title": [
   "Симптомы и механизм",
   "Symptoms versus mechanism",
   "Шағым және механизм"
  ],
  "data": [
   "Исходная жалоба: сонливость, храп, замеченные близкими паузы дыхания.",
   "Baseline history includes sleepiness, snoring, and witnessed pauses.",
   "Бастапқыда ұйқышылдық, қорыл және байқалған тыныс үзілістері болған."
  ],
  "task": [
   "Какого вывода недостаточно из одного храпа?",
   "What cannot be concluded from snoring alone?",
   "Қорылдың өзінен нені тұжырымдау жеткіліксіз?"
  ],
  "mechanism": [
   "Храп не показывает, сохранялось ли дыхательное усилие во время конкретной паузы.",
   "Snoring cannot show whether effort persists through a specific pause.",
   "Қорыл нақты үзілісте тыныс күшінің сақталуын көрсетпейді."
  ],
  "options": [
   [
    "awake",
    [
     "Наличие дневной сонливости.",
     "Presence of reported sleepiness.",
     "Күндізгі ұйқышылдықтың болуы."
    ],
    [
     "Это отдельно указано в анамнезе.",
     "That was independently reported.",
     "Бұл тарихта бөлек айтылған."
    ],
    [
     "Жалобу не нужно выводить из храпа.",
     "It need not be inferred from snoring.",
     "Шағым қорылдан шығарылмайды."
    ]
   ],
   [
    "type",
    [
     "Точный тип каждой дыхательной паузы.",
     "The exact type of each pause.",
     "Әр тыныс үзілісінің нақты түрі."
    ],
    [
     "Для классификации важны каналы усилия и потока.",
     "Classification uses effort and airflow traces.",
     "Жіктеу күш пен ағын жазбасына сүйенеді."
    ],
    [
     "Один звук не даёт этих каналов.",
     "Sound alone does not supply those traces.",
     "Дыбыстың өзі жазбаларды бермейді."
    ]
   ],
   [
    "chart",
    [
     "Наличие готовой записи в карте.",
     "Whether a trace already exists.",
     "Картада жазбаның бар-жоғы."
    ],
    [
     "Запись описана в публикации.",
     "The tracing is documented.",
     "Жазба жарияланған."
    ],
    [
     "Наличие записи не зависит от интерпретации.",
     "Its presence is independent of interpretation.",
     "Жазбаның болуы түсіндіруге тәуелсіз."
    ]
   ]
  ]
 },
 {
  "key": "effort",
  "correct": 2,
  "title": [
   "Усилие во время паузы",
   "Effort during the pause",
   "Үзіліс кезіндегі тыныс күші"
  ],
  "data": [
   "Исходная полисомнография показала оба типа событий. При отчётливо центральных паузах в REM поток и дыхательное усилие отсутствовали.",
   "Baseline polysomnography contained both event types. During clear central REM pauses, airflow and breathing effort were absent.",
   "Бастапқы полисомнографияда екі түр де болған. REM-дегі айқын орталық үзілістерде ағын мен тыныс күші болмаған."
  ],
  "task": [
   "Какое наблюдение различает центральное и обструктивное событие?",
   "What distinguishes central from obstructive events?",
   "Орталық пен обструкциялық оқиғаны не ажыратады?"
  ],
  "mechanism": [
   "Если поток отсутствует, канал усилия различает отсутствие дыхательного привода от сохраняющейся попытки вдоха.",
   "When airflow stops, effort distinguishes reduced drive from persisting attempts to breathe.",
   "Ағын тоқтағанда күш арнасы тыныс пәрменінің жоқтығын сақталған дем алу әрекетінен ажыратады."
  ],
  "options": [
   [
    "oxygen",
    [
     "Одна десатурация классифицирует механизм.",
     "Desaturation alone classifies the mechanism.",
     "Десатурация механизмді өзі жіктейді."
    ],
    [
     "Насыщение может уменьшаться в обоих типах событий.",
     "Both types can lower saturation.",
     "Оттегі деңгейі екі түрде де түсуі мүмкін."
    ],
    [
     "Нужны запись потока и усилия.",
     "Airflow and effort are needed.",
     "Ағын мен күш жазбасы қажет."
    ]
   ],
   [
    "noise",
    [
     "Достаточно громкости храпа за всю ночь.",
     "Overall snoring loudness is sufficient.",
     "Бүкіл түнгі қорыл қаттылығы жеткілікті."
    ],
    [
     "Храп не отмечает усилие в конкретной паузе.",
     "Snoring does not track effort during a pause.",
     "Қорыл үзіліс кезіндегі күшті көрсетпейді."
    ],
    [
     "Данные должны совпадать по времени.",
     "Signals must be compared at the same time.",
     "Сигналдар бір уақытта салыстырылуы керек."
    ]
   ],
   [
    "driver",
    [
     "При отсутствии потока проверить, сохранилось ли усилие в ту же паузу.",
     "With absent airflow, compare breathing effort in that same pause.",
     "Ағын жоқ кезде сол үзілісте тыныс күші сақталды ма, соны қарау."
    ],
    [
     "В центральном примере отсутствуют оба сигнала.",
     "Both are absent in the central example.",
     "Орталық мысалда екі сигнал да жоқ."
    ],
    [
     "В обструктивном эпизоде усилие может сохраняться.",
     "Effort can persist in obstruction.",
     "Обструкцияда тыныс күші сақталуы мүмкін."
    ]
   ]
  ]
 },
 {
  "key": "stage",
  "correct": 0,
  "title": [
   "Паузы и стадия",
   "Pauses and stage",
   "Үзіліс пен кезең"
  ],
  "data": [
   "Отчётливо центральные паузы на исходной записи отмечались только в REM; общая запись содержала и обструктивные события.",
   "Clear baseline central events were seen only in REM; the recording also contained obstructive events.",
   "Айқын орталық үзілістер бастапқыда тек REM-де, ал жалпы жазбада обструкциялық оқиғалар да болған."
  ],
  "task": [
   "Какая формулировка сохраняет область наблюдения?",
   "Which wording preserves the scope?",
   "Қай тұжырым бақылау шегін сақтайды?"
  ],
  "mechanism": [
   "Стадийное ограничение центральных событий в данной ночи не означает отсутствия обструктивных событий или универсального правила.",
   "Stage specificity of central events on this night does not imply no obstruction or a universal REM rule.",
   "Осы түнде орталық оқиғалардың кезеңге тәуелді болуы обструкция жоқ не әмбебап ереже деген емес."
  ],
  "options": [
   [
    "correct",
    [
     "Центральные события отмечены в REM именно в этой записи.",
     "Central events occurred in REM in this recording.",
     "Осы жазбада орталық оқиғалар REM-де тіркелген."
    ],
    [
     "Сохранена граница одной записи.",
     "The claim stays within one trace.",
     "Бір жазба шегі сақталды."
    ],
    [
     "Наличие другого типа не отрицается.",
     "The other event type is not denied.",
     "Басқа оқиға түрі жоққа шығарылмайды."
    ]
   ],
   [
    "every",
    [
     "Центральные паузы всегда возможны только в REM.",
     "Central pauses occur only in REM in all patients.",
     "Орталық үзілістер барлық пациентте тек REM-де болады."
    ],
    [
     "Публикация описывает необычное наблюдение.",
     "The paper describes an unusual case.",
     "Мақала ерекше жағдайды сипаттайды."
    ],
    [
     "Один случай не задаёт универсального правила.",
     "One case cannot establish a universal rule.",
     "Бір жағдай әмбебап ереже бермейді."
    ]
   ],
   [
    "sole",
    [
     "Обструктивных событий у пациента не было.",
     "There were no obstructive events.",
     "Пациентте обструкциялық оқиғалар болмаған."
    ],
    [
     "Оба типа документированы исходно.",
     "Both types were recorded at baseline.",
     "Бастапқыда екі түр де тіркелген."
    ],
    [
     "Классифицируют эпизоды, а не всю ночь одной меткой.",
     "Classify events rather than assigning one label to the night.",
     "Бүкіл түнді бір атпен емес, оқиғаларды бөлек жіктейді."
    ]
   ]
  ]
 },
 {
  "key": "phase",
  "correct": 1,
  "title": [
   "Два участка REM",
   "Two parts of REM",
   "REM-нің екі бөлігі"
  ],
  "data": [
   "Центральные события были преимущественно в фазическом REM; меньшая часть описана и в тоническом REM.",
   "Central pauses occurred mainly in phasic REM, with a minority in tonic REM.",
   "Орталық үзілістер көбіне фазалық REM-де, азы тоникалық REM-де де болған."
  ],
  "task": [
   "Что означает «преимущественно» в этой записи?",
   "What does “mainly” mean here?",
   "Бұл жазбада «көбіне» нені білдіреді?"
  ],
  "mechanism": [
   "Тонические события не следует удалять из вывода, даже если фазические встречались чаще.",
   "Tonic events remain part of the report even when phasic events predominate.",
   "Фазалық оқиғалар жиірек болса да, тоникалық оқиғалар қорытындыда сақталады."
  ],
  "options": [
   [
    "only",
    [
     "В тоническом REM не было центральных событий.",
     "There were no tonic-REM central events.",
     "Тоникалық REM-де орталық оқиға болмаған."
    ],
    [
     "В рисунке статьи показаны оба подтипа.",
     "The paper illustrates both subtypes.",
     "Мақала екі кіші түрді де көрсетеді."
    ],
    [
     "Преобладание не равно исключительности.",
     "Predominance is not exclusivity.",
     "Басымдық жалғыздыққа тең емес."
    ]
   ],
   [
    "mostly",
    [
     "Чаще фазический, но также тонический REM.",
     "Mostly phasic, also tonic REM.",
     "Көбіне фазалық, бірақ тоникалық REM де бар."
    ],
    [
     "Описаны обе группы с разной частотой.",
     "Both groups are represented with different frequency.",
     "Екі топ та әртүрлі жиілікпен сипатталған."
    ],
    [
     "Сохранено исходное распределение.",
     "The reported distribution is preserved.",
     "Жарияланған таралу сақталды."
    ]
   ],
   [
    "same",
    [
     "Доказана одинаковая частота в двух подтипах.",
     "Equal frequency in both subtypes was proven.",
     "Екі түрдің жиілігі бірдей екені дәлелденген."
    ],
    [
     "Большинство приходилось на фазический REM.",
     "Most occurred in phasic REM.",
     "Көбі фазалық REM-де болған."
    ],
    [
     "Уравнять их нельзя.",
     "Do not make the frequencies equal.",
     "Оларды теңестіруге болмайды."
    ]
   ]
  ]
 },
 {
  "key": "alternative",
  "correct": 2,
  "title": [
   "Поза и периодическое дыхание",
   "Posture and periodic breathing",
   "Қалып және кезеңді тыныс"
  ],
  "data": [
   "На исходной записи отмечен сон на боку; дыхание Чейна–Стокса не описано.",
   "The baseline trace recorded lateral sleep and no Cheyne–Stokes respiration.",
   "Бастапқы жазбада бүйірмен ұйқы болған, Чейн–Стокс тынысы сипатталмаған."
  ],
  "task": [
   "Как использовать эти данные, не добавляя непроверенного?",
   "How should these findings limit interpretation?",
   "Бұл деректер түсіндірмені қалай шектейді?"
  ],
  "mechanism": [
   "Нет сравнения с положением на спине и нет основания объявлять данный рисунок дыханием Чейна–Стокса.",
   "There is no supine comparison and no basis to label this pattern Cheyne–Stokes.",
   "Арқамен жату салыстырылмаған және көріністі Чейн–Стокс тынысы деуге негіз жоқ."
  ],
  "options": [
   [
    "supine",
    [
     "Показано, что спина вызывает больше пауз.",
     "The supine position was shown to cause more pauses.",
     "Арқамен жатқанда үзіліс көп екені көрсетілген."
    ],
    [
     "В исходной записи отмечен только бок.",
     "Only lateral sleep was recorded at baseline.",
     "Бастапқыда тек бүйірмен ұйқы жазылған."
    ],
    [
     "Эффект позы требует сравнения.",
     "A posture effect requires comparative data.",
     "Қалып әсерін салыстыру керек."
    ]
   ],
   [
    "cheyne",
    [
     "Любая центральная пауза — дыхание Чейна–Стокса.",
     "Every central pause is Cheyne–Stokes breathing.",
     "Кез келген орталық үзіліс — Чейн–Стокс тынысы."
    ],
    [
     "Такой рисунок исходно не описан.",
     "That pattern was not reported at baseline.",
     "Бастапқыда мұндай көрініс берілмеген."
    ],
    [
     "Один эпизод не равен периодическому циклу.",
     "A pause is not a periodic pattern.",
     "Бір үзіліс кезеңдік өрнек емес."
    ]
   ],
   [
    "limited",
    [
     "Поза не сравнена; указанный периодический рисунок отсутствовал.",
     "Position was not compared; that periodic pattern was not present.",
     "Қалып салыстырылмаған; аталған кезеңдік көрініс болмаған."
    ],
    [
     "Границы исходной ночи сохранены.",
     "Limits of the baseline night are retained.",
     "Бастапқы түннің шегі сақталды."
    ],
    [
     "Причину этой записью не установили.",
     "This tracing does not establish cause.",
     "Себеп бұл жазбамен анықталмайды."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Итог исходной записи",
   "Baseline conclusion",
   "Бастапқы қорытынды"
  ],
  "data": [
   "У одного пациента зарегистрированы разные механизмы событий, часть которых зависит от стадии сна.",
   "One patient showed different event mechanisms, with some stage dependence.",
   "Бір пациентте әртүрлі оқиға механизмі байқалған, кейбірі ұйқы кезеңіне тәуелді."
  ],
  "task": [
   "Какая строка итогового разбора корректна?",
   "Which final statement is accurate?",
   "Қай қорытынды дұрыс?"
  ],
  "mechanism": [
   "Ночная регистрация уточняет механизм отдельных пауз, но без дополнительных данных не объясняет их причину.",
   "The recording helps classify individual pauses without proving their cause.",
   "Жазба жеке үзілістерді жіктеуге көмектеседі, бірақ себебін дәлелдемейді."
  ],
  "options": [
   [
    "bounded",
    [
     "В этой записи различены обструктивные и центральные паузы; последние отмечались в REM.",
     "This trace distinguishes obstructive and central pauses; the latter were seen in REM.",
     "Осы жазбада обструкциялық және орталық үзілістер ажыратылған; соңғысы REM-де байқалған."
    ],
    [
     "Указан механизм уровня события и стадия.",
     "Event-level mechanism and stage are stated.",
     "Оқиға деңгейінің механизмі мен кезеңі көрсетілген."
    ],
    [
     "Из этого не назначают терапию и не выводят точную причину.",
     "No treatment or exact cause follows from that alone.",
     "Осыдан ем тағайындалмайды, нақты себеп анықталмайды."
    ]
   ],
   [
    "uniform",
    [
     "Все паузы вызваны только обструкцией.",
     "All pauses were purely obstructive.",
     "Барлық үзіліс тек обструкциядан болған."
    ],
    [
     "В исходном исследовании были и центральные события.",
     "Central events were also recorded.",
     "Орталық оқиғалар да тіркелген."
    ],
    [
     "Нельзя игнорировать один тип.",
     "One type must not be omitted.",
     "Бір түрді елемеуге болмайды."
    ]
   ],
   [
    "site",
    [
     "Точный очаг ствола уже локализован.",
     "A precise brainstem lesion was localized.",
     "Ми бағанындағы нақты ошақ анықталған."
    ],
    [
     "Запись не содержит такого доказательства.",
     "The tracing supplies no such evidence.",
     "Жазба мұндай дәлел бермейді."
    ],
    [
     "Отсутствие усилия не определяет анатомический очаг.",
     "Absent effort does not locate a lesion.",
     "Күштің болмауы анатомиялық ошақты анықтамайды."
    ]
   ]
  ]
 }
];
const opening:T = ["Пациент сообщил о дневной сонливости и храпе; близкие замечали паузы дыхания. В карте уже есть ночная запись.", "The patient reported daytime sleepiness and snoring, with witnessed breathing pauses. An overnight tracing is already in the chart.", "Пациент күндіз ұйқышылдық пен қорылды айтқан; жақындары тыныс үзілістерін байқаған. Картада түнгі жазба бар."];
const title:T = ["Паузы дыхания ночью", "Breathing pauses at night", "Түнгі тыныс үзілістері"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Включены только исходные наблюдения до лечения, без идентифицирующих деталей и клинических указаний.", "Only baseline findings before treatment are represented; identifying details and clinical instructions are omitted.", "Емге дейінгі бастапқы деректер ғана берілген; сәйкестендіретін мәліметтер мен клиникалық нұсқау жоқ."];
const caption:T = ["Сопоставление усилия, потока и стадии различает эпизоды в этой записи, но не устанавливает причину для всех людей.", "Matching effort, airflow and stage distinguishes events in this tracing without assigning a universal cause.", "Күш, ағын және кезеңді салыстыру осы жазбадағы эпизодтарды ажыратады, бірақ жалпы себепті анықтамайды."];
export function m24R39(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m24R39Id,moduleId:24,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Jouett et al. (2017). Rapid-eye-movement sleep-predominant central sleep apnea: baseline case and figure 1.",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5430122/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-24-${m24R39Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
