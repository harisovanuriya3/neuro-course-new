import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m24R40Id = "cycling-insomnia-phase";
const steps:Step[] = [
 {
  "key": "history",
  "correct": 1,
  "title": [
   "Почему история не сводится к позднему сну?",
   "Why is this not simply a late bedtime?",
   "Неге бұл тек кеш жату емес?"
  ],
  "data": [
   "В истории описаны повторяющиеся периоды бессонницы и ремиссии при регулярном расписании.",
   "History describes recurring insomnia and remissions on a regular schedule.",
   "Тарихта тұрақты кестеде қайталанатын ұйқысыздық және басылу кезеңдері бар."
  ],
  "task": [
   "Что требует объяснения?",
   "What needs explaining?",
   "Нені түсіндіру керек?"
  ],
  "mechanism": [
   "При стабильном часе сна циклы жалоб могут указывать на меняющееся положение сна относительно внутреннего ритма.",
   "With stable sleep timing, symptom cycles may reflect changing alignment with internal rhythms.",
   "Ұйқы уақыты тұрақты болса, шағым циклдері ішкі ырғақпен сәйкестіктің өзгеруін көрсетуі мүмкін."
  ],
  "options": [
   [
    "constant",
    [
     "Постоянная бессонница без ремиссии.",
     "Unremitting insomnia without improvement.",
     "Басылусыз тұрақты ұйқысыздық."
    ],
    [
     "Авторы описали и ремиссии.",
     "Remissions were documented.",
     "Басылу кезеңдері сипатталған."
    ],
    [
     "Временной цикл важен.",
     "The cyclical pattern matters.",
     "Уақыттық цикл маңызды."
    ]
   ],
   [
    "cyclic",
    [
     "Чередование плохого и более благополучного сна при неизменном графике.",
     "Alternating poor and better sleep under a fixed schedule.",
     "Тұрақты кестеде нашар және жақсырақ ұйқының алмасуы."
    ],
    [
     "Периоды жалоб не совпадали с изменением часа сна.",
     "Symptoms did not require a changing bedtime.",
     "Шағымға ұйқы сағатының өзгеруі міндетті болмаған."
    ],
    [
     "Это мотивирует сопоставление с внутренней фазой.",
     "This motivates comparison with internal phase.",
     "Бұл ішкі фазамен салыстыруға негіз."
    ]
   ],
   [
    "delayonly",
    [
     "Регулярный перенос сна на более поздний час.",
     "Repeated deliberate postponement of bedtime.",
     "Ұйқыны әдейі кешке жылжыту."
    ],
    [
     "Расписание оставалось 24-часовым.",
     "Schedule stayed on a 24-hour cycle.",
     "Кесте 24 сағаттық күйде қалған."
    ],
    [
     "Положение графика не объясняет весь цикл.",
     "Scheduled timing alone does not explain the cycle.",
     "Кесте уақыты бүкіл циклді түсіндірмейді."
    ]
   ]
  ]
 },
 {
  "key": "drift",
  "correct": 2,
  "title": [
   "Фиксированные часы и свободная фаза",
   "Fixed clock time and free-running phase",
   "Тұрақты сағат және еркін фаза"
  ],
  "data": [
   "Температура, кортизол и другие измеренные маркеры показывали периоды 24,22–24,27 часа при фиксированном расписании в 24 часа.",
   "Temperature, cortisol, and other measured markers had periods of 24.22–24.27 hours on a fixed 24-hour schedule.",
   "Температура, кортизол және басқа өлшенген белгілер тұрақты 24 сағаттық кестеде 24,22–24,27 сағаттық кезең көрсеткен."
  ],
  "task": [
   "Как это читать?",
   "How should this be read?",
   "Мұны қалай түсінеміз?"
  ],
  "mechanism": [
   "Период дольше 24 часов даёт постепенный сдвиг фазы относительно социальных часов, даже когда пациент ложится в одно и то же время.",
   "A period longer than 24 hours gradually shifts relative to clock time even when bedtime is fixed.",
   "24 сағаттан ұзақ кезең ұйқы уақыты өзгермесе де сағатқа қатысты біртіндеп ығысады."
  ],
  "options": [
   [
    "normal",
    [
     "Биологический период точно 24 часа.",
     "The biological period was exactly 24 hours.",
     "Биологиялық кезең дәл 24 сағат."
    ],
    [
     "В источнике приводится диапазон выше 24.",
     "All reported values exceed 24.",
     "Берілген аралық 24-тен жоғары."
    ],
    [
     "Синхронизация не следует из режима.",
     "A fixed schedule does not prove entrainment.",
     "Тұрақты кесте синхрондалуды дәлелдемейді."
    ]
   ],
   [
    "random",
    [
     "Фаза не имела измеряемой регулярности.",
     "The phase had no measurable regularity.",
     "Фазаның өлшенетін тұрақтылығы болмаған."
    ],
    [
     "Обнаружены близкие периоды разных маркеров.",
     "Different markers had similar measurable periods.",
     "Әртүрлі көрсеткіштер ұқсас кезеңдер көрсеткен."
    ],
    [
     "Дрейф отличается от случайных скачков.",
     "Drift differs from random jumps.",
     "Біртіндеп ығысу кездейсоқ секіруден бөлек."
    ]
   ],
   [
    "independent",
    [
     "Время сна фиксировано, а физиологические циклы длиннее суток.",
     "Sleep timing is fixed while physiological cycles exceed one day.",
     "Ұйқы уақыты тұрақты, физиологиялық цикл тәуліктен ұзақ."
    ],
    [
     "Поэтому одна и та же ночь по часам попадает на меняющуюся внутреннюю фазу.",
     "The same clock bedtime can fall at changing internal phases.",
     "Сағат бойынша бір ұйқы уақыты өзгермелі ішкі фазаға түседі."
    ],
    [
     "Это объясняет смысл свободного хода.",
     "This is the relevant free-running relationship.",
     "Бұл еркін ырғақтың мәнін түсіндіреді."
    ]
   ]
  ]
 },
 {
  "key": "sleep",
  "correct": 0,
  "title": [
   "Что менялось в ночной записи?",
   "What varied in the sleep recording?",
   "Түнгі жазбада не өзгерді?"
  ],
  "data": [
   "При фиксированном времени сна латентность засыпания, длительность и некоторые параметры REM зависели от внутренней фазы.",
   "With fixed sleep timing, sleep latency, duration, and some REM variables depended on internal phase.",
   "Ұйқы уақыты бірдей болса да, ұйықтау кідірісі, ұзақтығы және кей REM көрсеткіштері ішкі фазаға тәуелді болған."
  ],
  "task": [
   "Почему сравнение с расписанием важно?",
   "Why does the stable schedule matter?",
   "Тұрақты кесте неге маңызды?"
  ],
  "mechanism": [
   "При том же часе сна изменение параметров показывает, что один социальный график не описывает ночное состояние.",
   "Sleep can vary at the same scheduled time, so the clock schedule alone cannot describe the night.",
   "Белгіленген уақыт бірдей болса да, ұйқы өзгеруі мүмкін, сондықтан кесте түнгі күйді толық сипаттамайды."
  ],
  "options": [
   [
    "phase",
    [
     "Один и тот же час сна соответствовал разному внутреннему времени.",
     "The same bedtime corresponded to different internal phases.",
     "Бір ұйқы сағаты әртүрлі ішкі фазаға сәйкес келген."
    ],
    [
     "Структура менялась при фиксированном расписании.",
     "Structure varied under the fixed schedule.",
     "Кесте тұрақты болғанда ұйқы құрылымы өзгерген."
    ],
    [
     "Внутренняя фаза информативна отдельно от часов.",
     "Internal phase matters separately from clock time.",
     "Ішкі фазаның мәні сағаттан бөлек."
    ]
   ],
   [
    "fixed",
    [
     "Все характеристики сна были неизменны.",
     "All sleep characteristics stayed constant.",
     "Ұйқының барлық қасиеті өзгермеген."
    ],
    [
     "Латентность и длительность менялись.",
     "Latency and duration varied.",
     "Кідіріс пен ұзақтық өзгерген."
    ],
    [
     "Утверждение противоречит записи.",
     "That contradicts the recording.",
     "Бұл жазбаға қайшы."
    ]
   ],
   [
    "bedtime",
    [
     "Пациент каждый день выбирал другое время сна.",
     "The patient chose a different bedtime daily.",
     "Пациент күнде басқа уақытта жатқан."
    ],
    [
     "В исследовании график оставался фиксированным.",
     "The schedule stayed fixed.",
     "Зерттеуде кесте тұрақты болған."
    ],
    [
     "Менялась фаза, не запланированный час.",
     "Phase changed, not scheduled timing.",
     "Жоспар уақыты емес, фаза өзгерген."
    ]
   ]
  ]
 },
 {
  "key": "markers",
  "correct": 1,
  "title": [
   "Физиология и дневник",
   "Physiology and diary",
   "Физиология және күнделік"
  ],
  "data": [
   "В истории был дневник сна; фазовый дрейф позднее подтверждался несколькими физиологическими показателями.",
   "The history included a diary; several physiological markers later documented drift.",
   "Тарихта ұйқы күнделігі болған; кейін бірнеше физиологиялық көрсеткіш ығысуды растаған."
  ],
  "task": [
   "Что добавляет совпадение разных измерений?",
   "What do converging measurements add?",
   "Әртүрлі өлшемнің сәйкесуі не қосады?"
  ],
  "mechanism": [
   "Объективные маркеры уменьшают вероятность объяснения только субъективным ощущением или способом ведения дневника.",
   "Physiological markers weaken an explanation based only on subjective sense or diary habits.",
   "Физиологиялық көрсеткіштер тек субъективті сезім не күнделік жүргізу әдеті деген түсіндірмені әлсіретеді."
  ],
  "options": [
   [
    "one",
    [
     "Одного впечатления пациента достаточно для точного периода.",
     "A single subjective impression gives the exact period.",
     "Бір субъективті пікір нақты кезеңді анықтайды."
    ],
    [
     "Период оценивали по многим данным.",
     "Multiple measurements informed the period.",
     "Кезең бірнеше дерекпен бағаланған."
    ],
    [
     "Дневник не заменяет физиологическую оценку.",
     "A diary alone is not objective phase measurement.",
     "Күнделік физиологиялық өлшеуді алмастырмайды."
    ]
   ],
   [
    "agree",
    [
     "Согласованные объективные маркеры усиливают вывод о сдвиге фазы.",
     "Converging physiological markers support phase drift.",
     "Сәйкес физиологиялық белгілер фаза ығысуын қолдайды."
    ],
    [
     "Картина не ограничена одним каналом.",
     "The pattern is not confined to one channel.",
     "Көрініс бір арнамен шектелмейді."
    ],
    [
     "Триангуляция полезна для различения альтернатив.",
     "Convergence helps weigh alternative explanations.",
     "Сәйкестік баламаларды бағалауға көмектеседі."
    ]
   ],
   [
    "unnecessary",
    [
     "Дневник не содержит никакой полезной информации.",
     "The diary provides no useful information.",
     "Күнделік еш пайдалы дерек бермейді."
    ],
    [
     "Дневник показал повторность жалоб.",
     "The diary helped show recurrence.",
     "Күнделік шағымның қайталануын көрсетті."
    ],
    [
     "Он дополняет, а не заменяет физиологию.",
     "It complements rather than replaces physiology.",
     "Ол физиологияны алмастырмай, толықтырады."
    ]
   ]
  ]
 },
 {
  "key": "bounds",
  "correct": 2,
  "title": [
   "Роль отсутствия световосприятия",
   "Role of absent light perception",
   "Жарықты қабылдамаудың рөлі"
  ],
  "data": [
   "Человек не воспринимал свет и жил по регулярному суточному режиму; ритм всё же не привязался к 24 часам.",
   "The person lacked light perception and followed a regular daily schedule, yet showed a non-24-hour rhythm.",
   "Адам жарықты қабылдамаған және тұрақты тәуліктік кестені ұстанған, бірақ 24 сағаттық синхрондалу болмаған."
  ],
  "task": [
   "Какое обобщение выходит за источник?",
   "Which generalization exceeds the source?",
   "Қай жалпылау деректен асып кетеді?"
  ],
  "mechanism": [
   "Наблюдение одного человека не показывает, что все незрячие люди имеют одинаковый период или симптомы.",
   "One person’s findings do not imply that every blind person has the same period or symptoms.",
   "Бір адамның дерегі барлық көрмейтін адамның кезеңі не белгілері бірдей екенін білдірмейді."
  ],
  "options": [
   [
    "one",
    [
     "У этого пациента режим сам не синхронизировал маркеры.",
     "The schedule did not entrain this patient’s markers.",
     "Осы пациенттің кестесі көрсеткіштерді синхрондамаған."
    ],
    [
     "Это конкретное опубликованное наблюдение.",
     "That is specific to this report.",
     "Бұл нақты жарияланған бақылау."
    ],
    [
     "Граница одного пациента сохранена.",
     "The single-case scope remains intact.",
     "Бір пациент шегі сақталған."
    ]
   ],
   [
    "variables",
    [
     "Симптомы и маркеры нужно отличать.",
     "Symptoms and physiological markers are distinct.",
     "Шағым мен физиологиялық белгі бөлек."
    ],
    [
     "Это помогает описать случай.",
     "This helps describe the case.",
     "Бұл жағдайды сипаттауға көмектеседі."
    ],
    [
     "Оба типа данных в публикации.",
     "The paper includes both kinds of observations.",
     "Мақалада екі дерек түрі бар."
    ]
   ],
   [
    "all",
    [
     "Все незрячие люди имеют тот же период и жалобы.",
     "Every blind person has the same period and symptoms.",
     "Барлық көрмейтін адамның кезеңі мен шағымы бірдей."
    ],
    [
     "Оценивается один случай.",
     "The data concern one case.",
     "Дерек бір жағдайға қатысты."
    ],
    [
     "Такое обобщение необоснованно.",
     "That generalization is not warranted.",
     "Мұндай жалпылау негізсіз."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Итог клинического разбора",
   "Clinical case conclusion",
   "Клиникалық талдау қорытындысы"
  ],
  "data": [
   "Описаны циклическая бессонница и дрейф нескольких ритмов при обычном расписании.",
   "The report describes cyclic insomnia and drift of several rhythms under regular sleep timing.",
   "Мақалада тұрақты кестеде циклдік ұйқысыздық пен бірнеше ырғақтың ығысуы сипатталған."
  ],
  "task": [
   "Какая итоговая фраза верна?",
   "Which conclusion fits?",
   "Қай қорытынды сәйкес?"
  ],
  "mechanism": [
   "В этом случае выраженность нарушений сна зависела от внутренней фазы. Это не устанавливает лечение и частоту для популяции.",
   "In this case sleep disturbance varied with internal phase. It does not establish treatment or prevalence.",
   "Осы жағдайда ұйқы бұзылысы ішкі фазаға тәуелді. Бұл емді не таралуын анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Рецидивы бессонницы соотносились с внутренним дрейфом, несмотря на стабильное расписание.",
     "Insomnia recurred with internal drift despite a stable schedule.",
     "Тұрақты кестеге қарамастан ұйқысыздық ішкі ығысумен қатар қайталанған."
    ],
    [
     "Сохранены и жалоба, и фазовые данные.",
     "Both symptoms and phase findings are preserved.",
     "Шағым мен фаза деректері сақталған."
    ],
    [
     "Вывод относится к одному человеку.",
     "The inference stays with one person.",
     "Қорытынды бір адамға қатысты."
    ]
   ],
   [
    "nothing",
    [
     "Симптомы отсутствовали.",
     "There were no symptoms.",
     "Белгілер болмаған."
    ],
    [
     "В анамнезе повторная бессонница.",
     "Recurrent insomnia was reported.",
     "Тарихта қайталама ұйқысыздық бар."
    ],
    [
     "Опускать жалобу нельзя.",
     "The presenting complaint must not be omitted.",
     "Бастапқы шағымды алып тастауға болмайды."
    ]
   ],
   [
    "prescribe",
    [
     "Из этого наблюдения следует конкретное назначение.",
     "This observation determines a treatment prescription.",
     "Бақылаудан нақты ем тағайындалады."
    ],
    [
     "Разобрана связь фазы со сном.",
     "The record concerns phase and sleep.",
     "Жазба фаза мен ұйқыға қатысты."
    ],
    [
     "Сравнения лечения нет.",
     "No treatment comparison is included.",
     "Ем салыстырылмаған."
    ]
   ]
  ]
 }
];
const opening:T = ["Пациент без световосприятия много лет отмечал повторяющиеся периоды бессонницы, хотя час сна оставался регулярным.", "A patient without light perception reported years of cyclic insomnia despite keeping regular sleep hours.", "Жарықты қабылдамайтын пациент бірнеше жыл бойы тұрақты ұйқы кестесіне қарамастан қайталанатын ұйқысыздықты айтқан."];
const title:T = ["Когда возвращается бессонница", "When insomnia returns", "Ұйқысыздық қашан қайтады?"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Включено одно симптоматическое клиническое наблюдение. Возраст, работа, личная история, исследовательские инструкции и лечебные рекомендации опущены.", "One symptomatic clinical case is represented. Age, occupation, personal history, study procedures, and treatment guidance are omitted.", "Бір симптомдық клиникалық жағдай берілді. Жас, кәсіп, жеке тарих, зерттеу рәсімі және ем кеңесі енгізілмеген."];
const caption:T = ["При одном времени сна его структура и выраженность жалоб менялись с внутренней фазой. Это наблюдение одного пациента, не указание для лечения.", "At fixed sleep timing, sleep structure and symptom severity changed with internal phase. This is one observed patient, not treatment advice.", "Ұйқы уақыты бірдей болса да, құрылымы мен шағым күші ішкі фазамен өзгерген. Бұл бір пациенттің бақылауы, емдеу нұсқауы емес."];
export function m24R40(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m24R40Id,moduleId:24,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Klein, Martens, Dijk, Kronauer, Seely & Czeisler (1993). Circadian sleep regulation in the absence of light perception.",href:"https://pubmed.ncbi.nlm.nih.gov/8341894/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-24-${m24R40Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
