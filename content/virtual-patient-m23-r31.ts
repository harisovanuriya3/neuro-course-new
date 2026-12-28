import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m23R31Id = "life-facts-and-episodes";
const steps:Step[] = [
 {
  "key": "separate",
  "correct": 1,
  "title": [
   "Знать и вспоминать",
   "Knowing and recollecting",
   "Білу және еске түсіру"
  ],
  "data": [
   "Авторы исследовали знание фактов и вспоминание лично пережитых событий у одного участника.",
   "The authors examined factual knowledge and recollection of lived events in one individual.",
   "Авторлар бір қатысушының дерек білімі мен бастан кешкен оқиғаларды еске түсіруін зерттеген."
  ],
  "task": [
   "Как сравнить эти компоненты?",
   "How can these components be compared?",
   "Бұл құрамдастарды қалай салыстырамыз?"
  ],
  "mechanism": [
   "Сообщение факта может не сопровождаться мысленным возвращением к конкретному эпизоду.",
   "A fact can be reported without mentally reliving a specific episode.",
   "Деректі айту нақты эпизодты ойша қайта бастан кешірумен қатар жүрмеуі мүмкін."
  ],
  "options": [
   [
    "date",
    [
     "Спросить только календарную дату.",
     "Ask for a calendar date only.",
     "Тек күнтізбедегі күнді сұрау."
    ],
    [
     "Ответ был бы отдельным фактом.",
     "That response would be an isolated fact.",
     "Жауап жеке дерек болар еді."
    ],
    [
     "Так эпизодичность не проверяется.",
     "This alone does not test episodic recollection.",
     "Бұл эпизодтық естелікті тексермейді."
    ]
   ],
   [
    "pair",
    [
     "Сопоставить точность факта и описание определённого лично пережитого эпизода.",
     "Compare a factual answer with a description of a specific lived episode.",
     "Дерек жауабы мен нақты бастан кешкен эпизод сипаттамасын салыстыру."
    ],
    [
     "Два формата дают разные критерии ответа.",
     "The formats have different response criteria.",
     "Екі пішінде жауап өлшемдері әртүрлі."
    ],
    [
     "Это различает знание и пережитое событие.",
     "This separates knowledge from a lived event.",
     "Бұл білім мен бастан кешкен оқиғаны ажыратады."
    ]
   ],
   [
    "number",
    [
     "Посчитать только число слов в ответе.",
     "Count only the words used.",
     "Тек сөз санын санау."
    ],
    [
     "Длинный ответ возможен без конкретного эпизода.",
     "A long response can lack a specific episode.",
     "Ұзақ жауапта нақты эпизод болмауы мүмкін."
    ],
    [
     "Объём речи не заменяет содержание.",
     "Length does not replace content.",
     "Сөз көлемі мазмұнды алмастырмайды."
    ]
   ]
  ]
 },
 {
  "key": "personal",
  "correct": 2,
  "title": [
   "Два результата одного человека",
   "Two findings in one person",
   "Бір адамның екі нәтижесі"
  ],
  "data": [
   "Описано знание части сведений о прожитой жизни при глубокой утрате возможности вспомнить отдельные лично пережитые события.",
   "Some knowledge of personal history was preserved despite profound loss of recollection of personally experienced events.",
   "Өмір тарихы туралы кей білім сақталған, ал бастан кешкен нақты оқиғаларды еске түсіру айқын жоғалған."
  ],
  "task": [
   "Что здесь расходится?",
   "Which results diverge?",
   "Қай нәтижелер алшақтайды?"
  ],
  "mechanism": [
   "Личные факты могут входить в семантическую память. «Личное» не автоматически означает «эпизодическое».",
   "Personal facts can be semantic memory. Personal does not automatically mean episodic.",
   "Жеке деректер семантикалық жадқа жатуы мүмкін. Жеке дерек автоматты түрде эпизодтық емес."
  ],
  "options": [
   [
    "same",
    [
     "Любой личный факт уже доказывает подробное воспоминание.",
     "Any personal fact proves detailed recollection.",
     "Кез келген жеке дерек толық естелікті дәлелдейді."
    ],
    [
     "В статье эти показатели расходятся.",
     "The report describes a divergence.",
     "Мақалада бұл көрсеткіштер алшақтайды."
    ],
    [
     "Факт не подтверждает воспроизведение эпизода.",
     "A fact does not show event reliving.",
     "Дерек эпизодтың қайта жаңғырғанын дәлелдемейді."
    ]
   ],
   [
    "alllost",
    [
     "Утрачены все знания о собственной жизни.",
     "All personal knowledge is absent.",
     "Өз өмірі туралы білім түгел жоғалған."
    ],
    [
     "Часть таких сведений сохранилась.",
     "Some of that knowledge was preserved.",
     "Мұндай білімнің бөлігі сақталған."
    ],
    [
     "Нельзя объединять сохранное и нарушенное.",
     "Preserved and impaired outcomes should not be merged.",
     "Сақталған мен бұзылғанды біріктіруге болмайды."
    ]
   ],
   [
    "diverge",
    [
     "Фактическое знание может сохраняться без воспоминания о моменте.",
     "Factual knowledge can persist without recollection of the event.",
     "Деректік білім сол сәтті еске түсірмей-ақ сақталуы мүмкін."
    ],
    [
     "В одном наблюдении представлены обе стороны расхождения.",
     "Both sides of the divergence appear in the same case.",
     "Бір жағдайда алшақтаудың екі жағы да бар."
    ],
    [
     "Вывод ограничен проверенными форматами.",
     "The result is limited to the tested formats.",
     "Қорытынды тексерілген пішіндермен шектеледі."
    ]
   ]
  ]
 },
 {
  "key": "scope",
  "correct": 0,
  "title": [
   "Сохранено ли всё знание?",
   "Is all knowledge intact?",
   "Бүкіл білім сақталған ба?"
  ],
  "data": [
   "Сводная работа описывает относительное сохранение ряда семантических знаний, но цель сравнения — не доказать сохранность каждого навыка.",
   "The report describes relative preservation of some semantic knowledge, not universal preservation of every ability.",
   "Шолу кей семантикалық білімнің салыстырмалы сақталғанын сипаттайды, барлық қабілеттің сақталғанын дәлелдемейді."
  ],
  "task": [
   "Как корректно обозначить сохранную сторону?",
   "How should the relatively spared ability be phrased?",
   "Салыстырмалы сақталған қабілетті қалай тұжырымдаймыз?"
  ],
  "mechanism": [
   "Сохранность отдельных знаний не равна норме по всей семантической памяти или по усвоению нового.",
   "Spared knowledge does not imply normal semantic memory overall or normal acquisition of new knowledge.",
   "Жеке білімнің сақталуы бүкіл семантикалық жадтың немесе жаңа білім алудың қалыпты екенін білдірмейді."
  ],
  "options": [
   [
    "some",
    [
     "Сохранены некоторые проверенные знания.",
     "Some tested knowledge was preserved.",
     "Тексерілген кей білім сақталған."
    ],
    [
     "Не добавлено заключение о непроверенных навыках.",
     "No claim was added about untested abilities.",
     "Тексерілмеген қабілет туралы тұжырым қосылған жоқ."
    ],
    [
     "Так указана граница вывода.",
     "This limits the inference.",
     "Қорытындының шегі белгіленді."
    ]
   ],
   [
    "everything",
    [
     "Любое новое знание усваивается нормально.",
     "All new knowledge is learned normally.",
     "Кез келген жаңа білім қалыпты меңгеріледі."
    ],
    [
     "Ответ о ранее известном не измеряет усвоение нового.",
     "Old knowledge does not measure new acquisition.",
     "Бұрынғы білімге жауап жаңаны меңгеруді өлшемейді."
    ],
    [
     "Это отдельная проверка.",
     "That requires a separate test.",
     "Бұл бөлек тексеруді қажет етеді."
    ]
   ],
   [
    "nothing",
    [
     "Ни один факт не остался доступен.",
     "No facts remained accessible.",
     "Ешбір дерек қолжетімді қалмаған."
    ],
    [
     "Публикация описывает сохранные знания.",
     "The report describes spared knowledge.",
     "Мақала сақталған білімді сипаттайды."
    ],
    [
     "Абсолютное отрицание неверно.",
     "The absolute claim is inaccurate.",
     "Абсолютті терістеу дұрыс емес."
    ]
   ]
  ]
 },
 {
  "key": "cues",
  "correct": 1,
  "title": [
   "Общий ответ и конкретный случай",
   "A general answer and a particular event",
   "Жалпы жауап және нақты оқиға"
  ],
  "data": [
   "Авторы различают сведения о себе и реконструкцию конкретного прошлого события.",
   "The authors distinguish personal knowledge from reconstructing a specific past event.",
   "Авторлар өзі туралы дерек пен нақты өткен оқиғаны жаңғыртуды ажыратады."
  ],
  "task": [
   "Что не следует считать эпизодом без дополнительной информации?",
   "What should not count as an episode without additional evidence?",
   "Қосымша дерексіз нені эпизод деп санауға болмайды?"
  ],
  "mechanism": [
   "Знание привычного сценария позволяет выдать правдоподобный рассказ, не показав воспоминание о единичной ситуации.",
   "Knowing a familiar routine can produce a plausible narrative without recollection of a single occurrence.",
   "Таныс әдетті білу нақты бір оқиғаны еске түсірмей-ақ нанымды әңгіме құруға мүмкіндік береді."
  ],
  "options": [
   [
    "specific",
    [
     "Описание единственного события с его конкретными деталями.",
     "A description of a specific event and its individual details.",
     "Нақты бір оқиға мен оның өзіне тән бөлшектерін сипаттау."
    ],
    [
     "Это именно тот тип ответа, который сопоставлялся с фактами.",
     "That is the type contrasted with factual knowledge.",
     "Бұл деректік біліммен салыстырылған жауап түрі."
    ],
    [
     "Конкретность отличается от общего сценария.",
     "Specificity differs from a routine script.",
     "Нақтылық әдеттегі сценарийден бөлек."
    ]
   ],
   [
    "routine",
    [
     "Обобщение о привычном распорядке без единичной ситуации.",
     "A general account of a routine with no specific occurrence.",
     "Нақты бір жағдайсыз үйреншікті тәртіпті жалпылау."
    ],
    [
     "Общий сценарий доступен без воспроизведения момента.",
     "A routine can be reported without recalling a moment.",
     "Әдеттегі тәртіп сәтті еске түсірмей-ақ айтылады."
    ],
    [
     "Такой ответ не подтверждает личный эпизод.",
     "This does not confirm episodic recollection.",
     "Мұндай жауап жеке эпизодты растамайды."
    ]
   ],
   [
    "location",
    [
     "Упоминание места всегда исключает эпизод.",
     "Mentioning a location always rules out episodic recollection.",
     "Орынды атау эпизодтық естелікті әрдайым жоққа шығарады."
    ],
    [
     "Место может входить и в факт, и в эпизод.",
     "A place may be part of either a fact or an episode.",
     "Орын деректе де, эпизодта да болуы мүмкін."
    ],
    [
     "Решает характер всего ответа.",
     "The whole response matters.",
     "Жауаптың жалпы сипаты маңызды."
    ]
   ]
  ]
 },
 {
  "key": "anatomy",
  "correct": 2,
  "title": [
   "Поведение и анатомия",
   "Behavior and anatomy",
   "Мінез-құлық және анатомия"
  ],
  "data": [
   "В работе обсуждаются последствия обширного приобретённого повреждения; сравнение памяти включает одного человека.",
   "The report discusses an extensive acquired injury; the memory comparison concerns one person.",
   "Мақалада жүре пайда болған ауқымды зақым талқыланады; жад салыстыруы бір адамға қатысты."
  ],
  "task": [
   "Можно ли по этому рисунку назвать одну необходимую зону?",
   "Can the pattern establish one necessary area?",
   "Көрініс бір қажетті аймақты анықтай ала ма?"
  ],
  "mechanism": [
   "При обширном поражении отдельный контраст поведения не изолирует вклад узла сети.",
   "With extensive injury, a single behavioral contrast does not isolate the contribution of one network node.",
   "Ауқымды зақымда бір мінез-құлық салыстыруы желінің бір түйінінің үлесін дараламайды."
  ],
  "options": [
   [
    "hippo",
    [
     "Профиль доказывает поражение только одного гиппокампа.",
     "The profile proves damage restricted to one hippocampus.",
     "Көрініс тек бір гиппокамптың зақымын дәлелдейді."
    ],
    [
     "В обзоре описано более широкое повреждение.",
     "The report describes wider damage.",
     "Мақалада ауқымдырақ зақым сипатталған."
    ],
    [
     "Избирательность результата не делает поражение очаговым.",
     "A selective outcome does not imply a focal lesion.",
     "Нәтиже іріктемелі болса да, зақым ошақты деген сөз емес."
    ]
   ],
   [
    "none",
    [
     "Анатомия никак не связана с памятью.",
     "Anatomy has no relation to memory.",
     "Анатомияның жадқа қатысы жоқ."
    ],
    [
     "Конкретный механизм задача не проверила.",
     "This task did not isolate a mechanism.",
     "Бұл тапсырма нақты механизмді анықтамады."
    ],
    [
     "Отсутствие локализации не отменяет связь мозга и функции.",
     "No precise localization does not imply no brain–function link.",
     "Нақты орналасу белгісіз болса да, ми мен қызмет байланысы сақталады."
    ]
   ],
   [
    "noone",
    [
     "Нет; профиль ограничивает теории, но не выделяет необходимую область.",
     "No; the profile informs theories without isolating a necessary region.",
     "Жоқ; көрініс теорияны шектейді, бірақ қажетті аймақты дараламайды."
    ],
    [
     "Остаются и сетевые, и методические альтернативы.",
     "Network and methodological alternatives remain.",
     "Желілік және әдістемелік баламалар сақталады."
    ],
    [
     "Это осторожный уровень анатомического вывода.",
     "This is an appropriately cautious anatomical inference.",
     "Бұл анатомиялық тұрғыдан сақ тұжырым."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Заключение одного наблюдения",
   "Single-case conclusion",
   "Бір жағдай қорытындысы"
  ],
  "data": [
   "Один человек продемонстрировал разное выполнение задач на знание и воспоминание; статья не оценивает частоту такого рисунка.",
   "One individual showed different outcomes for knowing and recollecting; the report does not estimate prevalence.",
   "Бір адам білу мен еске түсіруде әртүрлі нәтиже көрсетті; мақала мұндай көріністің жиілігін бағаламайды."
  ],
  "task": [
   "Какая подпись сохраняет масштаб наблюдения?",
   "Which caption preserves the scope?",
   "Қай түсіндірме бақылау ауқымын сақтайды?"
  ],
  "mechanism": [
   "Одиночное наблюдение показывает возможность раздельного нарушения; оно не устанавливает частоту или единое правило для всех.",
   "A single case can show that a dissociation is possible; it cannot establish prevalence or a universal rule.",
   "Бір жағдай қызметтердің бөлек бұзылуы мүмкін екенін көрсетеді; жиілікті не әмбебап ережені анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Описанная диссоциация демонстрирует различие между знанием о себе и воспоминанием об эпизоде.",
     "The reported dissociation distinguishes personal knowledge from episodic recollection.",
     "Сипатталған алшақтау жеке білім мен эпизодтық естелікті ажыратады."
    ],
    [
     "Вывод привязан к одному наблюдению.",
     "This summary stays with one case.",
     "Қорытынды бір жағдаймен шектелген."
    ],
    [
     "Факты и переживания разделены без чрезмерного обобщения.",
     "It separates knowledge and recollection without overgeneralizing.",
     "Білім мен естелік артық жалпылаусыз ажыратылды."
    ]
   ],
   [
    "all",
    [
     "При любом нарушении памяти будет эта же картина.",
     "All memory disorders produce the same pattern.",
     "Кез келген жад бұзылысында осы көрініс болады."
    ],
    [
     "Данных о других людях в задаче нет.",
     "No findings from other people appear here.",
     "Тапсырмада басқа адамдар туралы дерек жоқ."
    ],
    [
     "Одна диссоциация не задаёт все случаи.",
     "One dissociation does not define all cases.",
     "Бір алшақтау барлық жағдайды сипаттамайды."
    ]
   ],
   [
    "counts",
    [
     "Точный балл можно вывести из общей формулировки.",
     "An exact score can be recovered from a general description.",
     "Жалпы сипаттамадан нақты балл шығаруға болады."
    ],
    [
     "Числа здесь не представлены.",
     "Scores are not presented here.",
     "Мұнда сандар берілмеген."
    ],
    [
     "Нельзя заменять отсутствующие данные догадкой.",
     "Missing values must not be guessed.",
     "Жоқ мәндерді жорамалмен алмастыруға болмайды."
    ]
   ]
  ]
 }
];
const opening:T = ["В опубликованном исследовании человеку задавали разные вопросы о прошлом. Сопоставьте типы ответов.", "A published study asked one person different questions about the past. Compare the types of responses.", "Жарияланған зерттеуде бір адамға өткені туралы әртүрлі сұрақ қойылды. Жауап түрлерін салыстырыңыз."];
const title:T = ["Факт биографии или воспоминание", "A life fact or a remembered event", "Өмірбаян дерегі ме, әлде естелік пе?"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Из статьи использован только опубликованный профиль памяти одного человека; биографические подробности, инициалы в описании и оригинальные изображения опущены.", "Only the published memory profile of one individual is included; biographical details, case initials in the narrative, and original images are omitted.", "Бір адамның жарияланған жад көрінісі ғана қолданылды; өмірбаяндық мәліметтер, баяндаудағы аты-жөнінің әріптері және түпнұсқа суреттер берілмейді."];
const caption:T = ["Личное знание не требует воспроизведения конкретного пережитого момента. Один случай не определяет универсальную анатомическую схему памяти.", "Personal knowledge need not entail recollection of a specific lived moment. One case does not establish a universal memory anatomy.", "Өз өмірі туралы білім нақты бастан кешкен сәтті еске түсіруді міндетті етпейді. Бір жағдай жадтың әмбебап анатомиясын анықтамайды."];
export function m23R31(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m23R31Id,moduleId:23,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Rosenbaum et al. (2005). The case of K.C.: contributions of a memory-impaired person to memory theory.",href:"https://pubmed.ncbi.nlm.nih.gov/15769487/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-23-${m23R31Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
