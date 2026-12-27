import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m24R31Id = "local-slow-wave";
const steps:Step[] = [
 {
  "key": "match",
  "correct": 1,
  "title": [
   "Сопоставимые окна сна",
   "Matching sleep windows",
   "Салыстырмалы ұйқы терезелері"
  ],
  "data": [
   "На одной записи выделены окна NREM и REM, а на другой есть окна обеих стадий и участок с помехой.",
   "One record includes NREM and REM windows; another includes both and an artifact segment.",
   "Бір жазбада NREM және REM терезелері, екіншісінде екі кезең және кедергі бөлігі бар."
  ],
  "task": [
   "Какие окна подходят для сравнения медленноволновой мощности?",
   "Which windows support a slow-wave-power comparison?",
   "Баяу толқын қуатын қай терезелерде салыстырған дұрыс?"
  ],
  "mechanism": [
   "Стадия, длительность и качество записи влияют на оценку мощности и должны быть сопоставимы.",
   "Stage, duration, and recording quality affect power estimates and should be comparable.",
   "Кезең, ұзақтық және жазба сапасы қуат бағасына әсер етеді, сондықтан салыстырмалы болуы керек."
  ],
  "options": [
   [
    "mix",
    [
     "Сравнить NREM с REM.",
     "Compare NREM with REM.",
     "NREM-ді REM-мен салыстыру."
    ],
    [
     "Состояние сна меняется вместе с условием.",
     "Sleep state changes with condition.",
     "Ұйқы күйі жағдаймен бірге өзгереді."
    ],
    [
     "Разницу можно объяснить стадией сна.",
     "Stage can explain the difference.",
     "Айырманы ұйқы кезеңі түсіндіре алады."
    ]
   ],
   [
    "same",
    [
     "Сопоставить одинаковые длительности NREM без выраженных помех.",
     "Match artifact-free NREM segments of equal duration.",
     "Ұзақтығы бірдей айқын кедергісіз NREM бөліктерін сәйкестендіру."
    ],
    [
     "Выбраны окна одной стадии и качества.",
     "Stage and quality are comparable.",
     "Кезеңі мен сапасы сәйкес бөліктер таңдалды."
    ],
    [
     "Изменение легче отнести к условиям, а не к записи.",
     "The contrast is less confounded by recording conditions.",
     "Айырмаға жазба жағдайының ықпалы азырақ."
    ]
   ],
   [
    "longest",
    [
     "Взять самый длинный отрезок, даже с помехой.",
     "Use the longest segment, including the artifact.",
     "Ең ұзақ бөлікті, кедергісімен қоса алу."
    ],
    [
     "В спектр попадёт помеха.",
     "Artifact enters the spectrum.",
     "Кедергі спектрге кіреді."
    ],
    [
     "Большая длительность не устраняет неверный сигнал.",
     "More data do not remove spurious signal.",
     "Ұзақтық жалған сигналды жоймайды."
    ]
   ]
  ]
 },
 {
  "key": "local",
  "correct": 2,
  "title": [
   "Локально или везде?",
   "Local or global?",
   "Жергілікті ме, әлде түгел ме?"
  ],
  "data": [
   "После условного обучения теменной участок 120 единиц, в контроле 100. Удалённый участок — 100 в обоих условиях.",
   "After simulated learning, parietal power is 120 units versus 100 control. The distant region is 100 in both.",
   "Шартты үйренуден кейін төбе аймағында 120, бақылауда 100 бірлік. Алыс аймақта екеуінде де 100."
  ],
  "task": [
   "Как описать сравнение двух участков?",
   "How should the two-region contrast be described?",
   "Екі аймақ айырмасын қалай сипаттаймыз?"
  ],
  "mechanism": [
   "Прирост составляет 20 в выбранной области и 0 в контрольной области. Это ограниченное пространственное различие, не карта всего мозга.",
   "Increase is 20 at the selected site and 0 at the comparison site. This is a spatial contrast, not a whole-brain map.",
   "Таңдалған аймақта өсу 20, салыстыру аймағында 0. Бұл кеңістіктік айырма, бүкіл мидың картасы емес."
  ],
  "options": [
   [
    "global",
    [
     "Рост одинаково выражен во всех участках.",
     "The increase is equally strong everywhere.",
     "Өсу барлық жерде бірдей."
    ],
    [
     "Контрольный участок не изменился.",
     "The comparison site did not change.",
     "Салыстыру аймағы өзгермеген."
    ],
    [
     "Глобальный рост не подтверждён.",
     "A global rise is not supported.",
     "Жалпы өсу расталмады."
    ]
   ],
   [
    "zero",
    [
     "Оба участка неизменны.",
     "Both regions are unchanged.",
     "Екі аймақ та өзгермеген."
    ],
    [
     "Для теменного участка 120 отличается от 100.",
     "Parietal 120 differs from 100.",
     "Төбе аймағындағы 120 мәні 100-ден өзгеше."
    ],
    [
     "Нулевой эффект неверно описывает карту.",
     "A null effect misstates the map.",
     "Нөлдік әсер картаны қате сипаттайды."
    ]
   ],
   [
    "regional",
    [
     "В модели изменился выбранный участок, а удалённый нет.",
     "The selected site changed in the model; the comparison site did not.",
     "Модельде таңдалған аймақ өзгерді, ал салыстыру аймағы өзгермеді."
    ],
    [
     "Обнаружено различие у двух выбранных участков.",
     "A difference is observed across the two sampled sites.",
     "Екі таңдалған аймақ арасында айырма байқалды."
    ],
    [
     "Это не заявляет полную неизменность всех других участков.",
     "This does not claim all other regions are unchanged.",
     "Бұл барлық қалған аймақ өзгермеді деген сөз емес."
    ]
   ]
  ]
 },
 {
  "key": "motion",
  "correct": 0,
  "title": [
   "Движение и обучение",
   "Movement versus learning",
   "Қимыл және үйрену"
  ],
  "data": [
   "В модели после обучения выполнялось новое правило; в контрольной серии столько же движений, но без нового правила.",
   "Learning uses a new rule; control includes the same amount of movement without the new rule.",
   "Үйренуде жаңа ереже, бақылауда сондай қимыл саны, бірақ жаңа ереже жоқ."
  ],
  "task": [
   "Что уменьшает объяснение одной двигательной нагрузкой?",
   "What reduces a mere movement-load explanation?",
   "Тек қимыл жүктемесі деген түсіндірмені не әлсіретеді?"
  ],
  "mechanism": [
   "Сопоставимое количество движений исключает простое различие количества, но не гарантирует равные усилие и внимание.",
   "Matching movement amount reduces an account based on amount alone; effort and attention might differ.",
   "Қимыл санын теңестіру сан айырмасын азайтады, бірақ күш пен зейін бірдей болмауы мүмкін."
  ],
  "options": [
   [
    "matched",
    [
     "Сравнение равного числа движений с новым правилом и без него.",
     "Contrast matched movements with versus without a new rule.",
     "Жаңа ережемен және онсыз бірдей қимыл санын салыстыру."
    ],
    [
     "Число действий осталось одинаковым.",
     "Movement count stays matched.",
     "Әрекеттер саны бірдей қалады."
    ],
    [
     "Проверяется вклад обучения поверх повторения.",
     "This probes learning beyond repetition.",
     "Бұл қайталаудан бөлек үйрену үлесін тексереді."
    ]
   ],
   [
    "justrest",
    [
     "Сравнение практики с отсутствием любых движений.",
     "Compare practice with no movement.",
     "Жаттығуды қозғалыс жоқ күймен салыстыру."
    ],
    [
     "Сразу меняются и обучение, и моторная нагрузка.",
     "Learning and movement load both change.",
     "Үйрену де, қимыл жүктемесі де өзгереді."
    ],
    [
     "Причины остаются смешанными.",
     "The causes remain confounded.",
     "Себептер араласады."
    ]
   ],
   [
    "site",
    [
     "Только выбор другого электрода.",
     "Choose only a different electrode.",
     "Тек басқа электрод таңдау."
    ],
    [
     "Объём движений от этого не меняется.",
     "That does not address movement exposure.",
     "Бұл қимыл мөлшерін бақыламайды."
    ],
    [
     "Пространственный и поведенческий контроли разные.",
     "Spatial and behavioral controls differ.",
     "Кеңістіктік және мінез-құлықтық бақылау бөлек."
    ]
   ]
  ]
 },
 {
  "key": "change",
  "correct": 1,
  "title": [
   "Как задать изменение поведения?",
   "How should behavioral change be calculated?",
   "Мінез-құлық өзгерісі қалай есептеледі?"
  ],
  "data": [
   "У двух условных серий ошибки до сна составили 8 и 4, после сна — 4 и 3.",
   "Two simulated blocks show 8 and 4 errors before sleep, then 4 and 3 after sleep.",
   "Екі шартты серияда ұйқыға дейін қате саны 8 және 4, кейін 4 және 3 болды."
  ],
  "task": [
   "Почему недостаточно сравнить только утренние ошибки?",
   "Why are post-sleep errors alone insufficient?",
   "Неге ұйқыдан кейінгі қателерді ғана салыстыру жеткіліксіз?"
  ],
  "mechanism": [
   "Утренний результат зависит от начального уровня. Внутрисерийное изменение — уменьшение на 4 и на 1, а не сравнение 4 и 3.",
   "Post-sleep performance depends on baseline. Within-block changes are reductions of 4 and 1, not a comparison of 4 and 3.",
   "Ұйқыдан кейінгі нәтиже бастапқы деңгейге тәуелді. Серия ішіндегі өзгеріс 4 және 1-ге азаю, 4 пен 3-ті салыстыру емес."
  ],
  "options": [
   [
    "after",
    [
     "Три ошибки означают большее улучшение.",
     "Three errors prove the larger improvement.",
     "Үш қате көбірек жақсаруды дәлелдейді."
    ],
    [
     "Вторая серия начиналась с меньшего числа ошибок.",
     "The second block started with fewer errors.",
     "Екінші серияда бастапқы қате аз."
    ],
    [
     "Конечный уровень и изменение не равны.",
     "Endpoint and change differ.",
     "Соңғы деңгей мен өзгеріс бөлек."
    ]
   ],
   [
    "subtract",
    [
     "Сравнить изменение с собственной исходной оценкой: 4 и 1.",
     "Compare each to its own baseline: reductions of 4 and 1.",
     "Әр серияны бастапқы мәнімен салыстыру: 4 және 1-ге азаю."
    ],
    [
     "Исходные различия сохранены в расчёте.",
     "Baseline differences are accounted for.",
     "Бастапқы айырмалар есепке алынды."
    ],
    [
     "Это изменение, а не только итог.",
     "This measures a change, not just an endpoint.",
     "Бұл тек соңғы мән емес, өзгеріс."
    ]
   ],
   [
    "average",
    [
     "Объединить все четыре числа в одно среднее.",
     "Average all four numbers together.",
     "Төрт санды бір орташаға біріктіру."
    ],
    [
     "Так теряются пары «до–после».",
     "The before–after pairing is lost.",
     "Дейін–кейін жұптары жоғалады."
    ],
    [
     "Среднее не описывает улучшение каждой серии.",
     "The mean does not describe improvement by block.",
     "Орташа әр серияның жақсаруын сипаттамайды."
    ]
   ]
  ]
 },
 {
  "key": "causal",
  "correct": 2,
  "title": [
   "Связь — не вмешательство",
   "Association is not intervention",
   "Байланыс араласу емес"
  ],
  "data": [
   "Сводка модели отмечает совместный рост локальной мощности и улучшение задания. Медленные волны независимо не изменяли.",
   "The simulation summary pairs local power gains with better performance. Slow waves were not independently manipulated.",
   "Модельде жергілікті қуат өсуі тапсырма жақсаруымен қатар; баяу толқындарды тәуелсіз өзгертпеген."
  ],
  "task": [
   "Какой вывод возможен?",
   "What inference is possible?",
   "Қай қорытынды мүмкін?"
  ],
  "mechanism": [
   "Совместные изменения совместимы с гипотезой сна, участвующего в закреплении, но не доказывают, что волны сами вызвали улучшение.",
   "Covariation fits a role for sleep in consolidation but does not show that slow waves themselves caused the improvement.",
   "Қатар өзгеру ұйқының бекітудегі ықпалына сай, бірақ баяу толқындардың өзі жақсартқанын дәлелдемейді."
  ],
  "options": [
   [
    "cause",
    [
     "Мощность независимо увеличили и доказали причинность.",
     "Power was manipulated independently and causality proven.",
     "Қуат тәуелсіз арттырылып, себептік байланыс дәлелденді."
    ],
    [
     "Изменения мощности не задавались экспериментом напрямую.",
     "Power was not manipulated directly.",
     "Қуат тікелей өзгертілген жоқ."
    ],
    [
     "Требуемого вмешательства не было.",
     "The needed intervention did not occur.",
     "Қажетті араласу болмаған."
    ]
   ],
   [
    "synapse",
    [
     "Показано точное изменение одного синапса.",
     "A specific synapse change was shown.",
     "Бір нақты синапстың өзгерісі көрсетілген."
    ],
    [
     "Запись пространственно агрегирована.",
     "The signal is spatially aggregated.",
     "Сигнал кеңістікте жинақталған."
    ],
    [
     "Она не измеряет отдельный синапс.",
     "It does not measure a single synapse.",
     "Бұл жеке синапсты өлшемейді."
    ]
   ],
   [
    "association",
    [
     "Данные согласуются с участием сна, но причинность и посредник не определены.",
     "The results fit a role for sleep, but causality and mediation are unresolved.",
     "Дерек ұйқы ықпалына сай, бірақ себеп пен делдал анықталмаған."
    ],
    [
     "В записи осталась связь, но независимого воздействия нет.",
     "The record shows association with no independent manipulation.",
     "Жазбада байланыс бар, тәуелсіз араласу жоқ."
    ],
    [
     "Это корректная степень уверенности.",
     "That is the appropriate certainty level.",
     "Бұл тиісті сенімділік деңгейі."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Подпись к карте",
   "Map caption",
   "Карта сипаттамасы"
  ],
  "data": [
   "Две области, одна модельная задача и условные данные не являются персональной оценкой сна.",
   "Two sites, one task, and fictional data do not constitute a personal sleep assessment.",
   "Екі аймақ, бір шартты тапсырма және ойдан шығарылған дерек жеке ұйқы бағасы емес."
  ],
  "task": [
   "Какой вывод не обещает индивидуальную пользу?",
   "Which conclusion avoids predicting individual benefit?",
   "Қай қорытынды жеке пайда болжамайды?"
  ],
  "mechanism": [
   "Сон может иметь регионально неоднородную динамику; симуляция не устанавливает норму или эффективность вмешательства.",
   "Sleep can have regionally heterogeneous dynamics; a simulation establishes neither a norm nor intervention efficacy.",
   "Ұйқы динамикасы аймақтарда әртүрлі болуы мүмкін; симуляция норма не араласу тиімділігін анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Региональная разница наблюдается в модели, а поведенческая связь не доказывает причину.",
     "The region-specific contrast appears in simulation, without causal proof from behavior.",
     "Аймақтық айырма модельде бар, мінез-құлықтық байланыс себепті дәлелдемейді."
    ],
    [
     "Результат и его ограничения обозначены.",
     "The finding and limits are stated.",
     "Нәтиже мен шектеу көрсетілді."
    ],
    [
     "Подпись не превращает график в рекомендацию.",
     "The graph is not a recommendation.",
     "График ұсынымға айналмайды."
    ]
   ],
   [
    "general",
    [
     "Высокий пик гарантирует обучение любому человеку.",
     "A high peak guarantees learning for everyone.",
     "Биік шың әр адамның үйренуіне кепіл."
    ],
    [
     "Индивидуальный эффект не оценивался.",
     "Individual effects were not assessed.",
     "Жеке әсер бағаланбаған."
    ],
    [
     "Корреляция не гарантирует результат.",
     "Association does not guarantee outcome.",
     "Байланыс нәтижеге кепіл емес."
    ]
   ],
   [
    "threshold",
    [
     "120 единиц — клинический порог.",
     "120 units is a clinical threshold.",
     "120 бірлік — клиникалық шек."
    ],
    [
     "Единицы в этой карте условные.",
     "The units in this map are arbitrary.",
     "Бұл картадағы бірліктер шартты."
    ],
    [
     "Условные значения не образуют нормативов.",
     "Fictional values do not establish norms.",
     "Шартты мәндер норма белгілемейді."
    ]
   ]
  ]
 }
];
const opening:T = ["В виртуальной лаборатории сравнивают дневное задание и карты ночной записи. Все значения условные.", "A virtual lab compares a daytime task with overnight maps. All values are simulated.", "Виртуалды зертхана күндізгі тапсырманы түнгі жазба карталарымен салыстырады. Барлық мән шартты."];
const title:T = ["Локальная карта ночной записи", "A local map of overnight activity", "Түнгі белсенділіктің жергілікті картасы"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Исследование связывает локальную медленноволновую активность после обучения с результатом после сна. Все карты, числа и задания здесь вымышлены.", "The study connects local slow-wave activity after learning with later task performance. All maps, values, and tasks here are fictional.", "Зерттеу үйренуден кейінгі жергілікті баяу толқын белсенділігін ұйқыдан кейінгі нәтижемен байланыстырады. Мұндағы карталар, сандар мен тапсырмалар ойдан шығарылған."];
const caption:T = ["Условный локальный прирост совместим с региональной модуляцией сна, но не измеряет её единственную причину и не доказывает эффект вмешательства.", "A simulated local increase fits regional modulation of sleep but neither identifies a sole cause nor proves an intervention effect.", "Шартты жергілікті өсу ұйқының аймақтық реттелуіне сай, бірақ жалғыз себепті не араласу әсерін дәлелдемейді."];
export function m24R31(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m24R31Id,moduleId:24,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Huber, Ghilardi, Massimini & Tononi (2004). Local sleep and learning.",href:"https://pubmed.ncbi.nlm.nih.gov/15184907/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-24-${m24R31Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
