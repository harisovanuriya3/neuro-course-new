import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m20R34Id = "hemifield-size-distortion";
const steps:Step[] = [
 {
  "key": "complaint",
  "correct": 1,
  "title": [
   "Что изменилось в восприятии?",
   "What changed in perception?",
   "Қабылдауда не өзгерді?"
  ],
  "data": [
   "Человек сообщал, что предметы в левой половине зрительного поля иногда выглядят уменьшенными.",
   "The person reported that objects in the left visual hemifield sometimes looked smaller.",
   "Адам көру өрісінің сол жартысындағы заттар кейде кішірек көрінгенін айтқан."
  ],
  "task": [
   "Какое различие здесь важно?",
   "What distinction matters here?",
   "Мұнда қай айырма маңызды?"
  ],
  "mechanism": [
   "Восприятие размера — характеристика видимого предмета. Это не то же самое, что его полное выпадение из поля.",
   "Perceived size is a property of a visible item. It differs from complete loss of that item from the field.",
   "Қабылданған өлшем — көрінетін заттың қасиеті. Бұл заттың көру өрісінен толық жоғалуымен бірдей емес."
  ],
  "options": [
   [
    "loss",
    [
     "Слева все предметы исчезали.",
     "All items disappeared on the left.",
     "Сол жақтағы барлық зат жоғалған."
    ],
    [
     "В сообщении слева предметы были видны, но казались меньше.",
     "Items were reported visible but smaller on the left.",
     "Сол жақтағы заттар көрінген, бірақ кішірек болған."
    ],
    [
     "Уменьшение — изменение качества, не выпадение.",
     "Size distortion is qualitative alteration, not absence.",
     "Кішірею — сапалық өзгеріс, жоғалу емес."
    ]
   ],
   [
    "size",
    [
     "Нарушена воспринимаемая величина видимых объектов.",
     "Perceived size of visible objects was altered.",
     "Көрінетін заттардың қабылданған өлшемі өзгерген."
    ],
    [
     "Жалоба относится именно к размеру слева.",
     "The symptom describes size in the left field.",
     "Шағым сол жақтағы өлшемге қатысты."
    ],
    [
     "Это подходит к термину геми­микропсия.",
     "This fits hemimicropsia.",
     "Бұл гемимикропсияға сәйкес."
    ]
   ],
   [
    "distanceonly",
    [
     "Сообщалось только о потере ориентации в комнате.",
     "The report described only disorientation in the room.",
     "Тек бөлмеде бағдардан айырылу сипатталған."
    ],
    [
     "Исходная жалоба прямо касается величины.",
     "The complaint explicitly concerns size.",
     "Шағым тікелей өлшемге қатысты."
    ],
    [
     "Не нужно менять описанную модальность.",
     "Do not replace the feature reported.",
     "Сипатталған белгіні өзгертпеу керек."
    ]
   ]
  ]
 },
 {
  "key": "field",
  "correct": 2,
  "title": [
   "Видно, но не того размера",
   "Visible, but the wrong size",
   "Көрінеді, бірақ өлшемі бөлек"
  ],
  "data": [
   "Авторы описали изменение оценки размера и расстояния слева без гемианопсии.",
   "The authors reported altered perception of size and distance in the left hemifield without hemianopia.",
   "Авторлар гемианопсиясыз сол көру өрісінде өлшем мен қашықтық қабылдауы өзгергенін сипаттаған."
  ],
  "task": [
   "Какой вывод сохраняет оба результата?",
   "Which interpretation preserves both findings?",
   "Қай түсіндірме екі нәтижені де сақтайды?"
  ],
  "mechanism": [
   "Сохранение обнаружения не гарантирует правильной оценки размера. Гемианопсия и геми­микропсия описывают разные типы зрительного нарушения.",
   "Detection does not guarantee accurate size estimation. Hemianopia and hemimicropsia describe different visual abnormalities.",
   "Көріну дұрыс өлшем бағасына кепіл емес. Гемианопсия мен гемимикропсия әртүрлі көру бұзылысын сипаттайды."
  ],
  "options": [
   [
    "absent",
    [
     "Это полное выпадение левого поля.",
     "This is complete left field loss.",
     "Бұл сол өрістің толық жоғалуы."
    ],
    [
     "Гемианопсии в публикации не было.",
     "The paper reports no hemianopia.",
     "Мақалада гемианопсия болмаған."
    ],
    [
     "Искажение относится к видимому объекту.",
     "The distortion concerns a visible object.",
     "Бұрмалану көрінетін затқа қатысты."
    ]
   ],
   [
    "normal",
    [
     "Нет гемианопсии — нет зрительной проблемы.",
     "No hemianopia means no visual deficit.",
     "Гемианопсия жоқ болса, көру мәселесі жоқ."
    ],
    [
     "Размер и дистанция воспринимаются иначе.",
     "Size and distance perception were affected.",
     "Өлшем мен қашықтық бөлек қабылданған."
    ],
    [
     "Проверка поля не охватывает все свойства восприятия.",
     "Field detection does not cover every perceptual property.",
     "Көру өрісі сынағы қабылдаудың барлық қасиетін қамтымайды."
    ]
   ],
   [
    "dissociate",
    [
     "Объекты в поле обнаруживаются, но их величина и расстояние оцениваются искажённо.",
     "Objects remain detectable while size and distance judgments are distorted.",
     "Өрістегі заттар көрінеді, ал өлшем мен қашықтық бұрмаланып бағаланады."
    ],
    [
     "Оба опубликованных наблюдения сохранены.",
     "Both published findings are retained.",
     "Жарияланған екі бақылау да сақталды."
    ],
    [
     "Это расхождение между обнаружением и оценкой свойства.",
     "This distinguishes detection from feature estimation.",
     "Бұл байқауды қасиетті бағалаудан ажыратады."
    ]
   ]
  ]
 },
 {
  "key": "side",
  "correct": 0,
  "title": [
   "Половина поля не равна глазу",
   "A hemifield is not an eye",
   "Өріс жартысы көзге тең емес"
  ],
  "data": [
   "В статье нарушение привязано к левой половине зрительного пространства, а не сформулировано как потеря зрения левым глазом.",
   "The paper describes left visual-field involvement rather than loss of left-eye vision.",
   "Мақалада сол көздің көрмеуі емес, көру кеңістігінің сол жағы сипатталған."
  ],
  "task": [
   "Как корректно записать сторону?",
   "How should laterality be stated?",
   "Жағын қалай дұрыс жазамыз?"
  ],
  "mechanism": [
   "«Слева от точки фиксации» относится к области зрительного пространства; левый глаз и левое полуполе — разные понятия.",
   "Left of fixation refers to visual space; the left eye and left hemifield are not interchangeable.",
   "Қарау нүктесінің сол жағы көру кеңістігін білдіреді; сол көз бен сол өріс жартысы бірдей емес."
  ],
  "options": [
   [
    "field",
    [
     "Описать левое полуполе, а не левый глаз.",
     "Report the left hemifield, not the left eye.",
     "Сол көз емес, сол өріс жартысын сипаттау."
    ],
    [
     "Формулировка совпадает с источником.",
     "The wording matches the report.",
     "Тұжырым мақалаға сәйкес."
    ],
    [
     "Сторона пространства не подменена стороной глаза.",
     "Field side has not been confused with eye side.",
     "Кеңістік жағы көз жағымен шатастырылмады."
    ]
   ],
   [
    "eye",
    [
     "Записать снижение только в левом глазу.",
     "Report loss only in the left eye.",
     "Төмендеуді тек сол көзде деп көрсету."
    ],
    [
     "Такого монокулярного вывода источник не сообщает.",
     "The source does not report that monocular finding.",
     "Мақала мұндай бір көздік нәтижені бермейді."
    ],
    [
     "Отдельный глаз — другая единица сравнения.",
     "An individual eye is a different comparison unit.",
     "Жеке көз — басқа салыстыру бірлігі."
    ]
   ],
   [
    "whole",
    [
     "Записать уменьшение предметов везде.",
     "Report smaller objects everywhere.",
     "Заттар барлық жерде кішірек деп айту."
    ],
    [
     "Эффект описан в конкретной половине поля.",
     "The effect was reported in a particular hemifield.",
     "Әсер нақты өріс жартысында сипатталған."
    ],
    [
     "Глобальный эффект здесь не следует.",
     "A global effect is not established.",
     "Жалпы әсер дәлелденбейді."
    ]
   ]
  ]
 },
 {
  "key": "anatomy",
  "correct": 1,
  "title": [
   "Правое поражение и левое поле",
   "Right-sided lesion and left field",
   "Оң ошақ және сол өріс"
  ],
  "data": [
   "Правосторонняя затылочно-височная находка локализована авторами в зрительной ассоциативной коре, в области 19 рядом с областью 37.",
   "The authors localized the right occipitotemporal finding to visual association cortex in area 19 adjacent to area 37.",
   "Авторлар оң шүйде-самай ошағын көру ассоциативті қыртысының 19-аймағында, 37-аймаққа жақын деп сипаттаған."
  ],
  "task": [
   "Что связывает находку с жалобой и чего она не измеряет?",
   "What links the finding to the symptom, and what does it not measure?",
   "Нәтижені шағыммен не байланыстырады және ол нені өлшемейді?"
  ],
  "mechanism": [
   "Правые постхиазмальные зрительные области обрабатывают преимущественно левое поле. Согласованность локализации не доказывает отдельный центр кодирования размера.",
   "Right postchiasmal visual regions predominantly represent the left field. Anatomical concordance does not establish a unique size-coding center.",
   "Оң жақ хиазмадан кейінгі көру аймақтары негізінен сол өрісті өңдейді. Анатомиялық сәйкестік өлшемнің бір орталығын дәлелдемейді."
  ],
  "options": [
   [
    "unrelated",
    [
     "Правая ассоциативная область должна относиться только к правому полю.",
     "Right association cortex must represent the right field only.",
     "Оң ассоциативті қыртыс тек оң өріске тиесілі."
    ],
    [
     "Зрительное пространство представлено преимущественно контралатерально за перекрёстом.",
     "Postchiasmal visual representation is predominantly contralateral.",
     "Хиазмадан кейін кеңістік негізінен қарсы жақта бейнеленеді."
    ],
    [
     "Сторона находки совместима с жалобой слева.",
     "The imaging side is compatible with a left-field complaint.",
     "Ошақ жағы сол өріс шағымына сай."
    ]
   ],
   [
    "compatible",
    [
     "Стороны согласуются, но одна находка не выделяет отдельный центр размера.",
     "Laterality fits; one lesion does not define a dedicated size center.",
     "Жақтары сәйкес, бірақ бір ошақ жеке өлшем орталығын анықтамайды."
    ],
    [
     "Структурный и поведенческий результаты оставлены отдельно.",
     "Structural and behavioral findings remain distinct.",
     "Құрылым және мінез-құлық нәтижелері бөлек."
    ],
    [
     "Это согласованность, а не доказательство единственного узла.",
     "This is concordance, not proof of a unique node.",
     "Бұл сәйкестік, жалғыз түйіннің дәлелі емес."
    ]
   ],
   [
    "center",
    [
     "Область 19 доказанно единственный центр размера у всех людей.",
     "Area 19 is proven to be everyone’s only size center.",
     "19-аймақ барлық адамдағы жалғыз өлшем орталығы екені дәлелденді."
    ],
    [
     "Работа описывает сложную находку у одного человека.",
     "The study describes a complex lesion in one person.",
     "Зерттеу бір адамның күрделі ошағын сипаттайды."
    ],
    [
     "Единственная область и универсальность не установлены.",
     "Neither uniqueness nor universality is established.",
     "Жалғыздық пен әмбебаптық дәлелденген жоқ."
    ]
   ]
  ]
 },
 {
  "key": "motion",
  "correct": 2,
  "title": [
   "Был ли профиль строго изолирован?",
   "Was the profile strictly isolated?",
   "Көрініс толық оқшау ма?"
  ],
  "data": [
   "Помимо жалобы на размер и расстояние, авторы описали повышенный порог обнаружения когерентного движения в дополнительной задаче.",
   "Alongside size and distance symptoms, the authors reported an elevated threshold for coherent motion in an additional task.",
   "Өлшем мен қашықтық шағымдарынан бөлек авторлар когерентті қозғалысты байқау табалдырығы жоғарылағанын сипаттады."
  ],
  "task": [
   "Как учесть этот результат?",
   "How should this finding be included?",
   "Бұл нәтижені қалай ескереміз?"
  ],
  "mechanism": [
   "Измеренные особенности одного случая не нужно сводить к единственной качественной жалобе; повышенный порог не означает полного отсутствия восприятия движения.",
   "One case’s measured features should not be reduced to one symptom; an elevated threshold does not imply total loss of motion perception.",
   "Бір жағдайдың өлшенген белгілерін жалғыз шағымға түсірмеу керек; жоғары табалдырық қозғалысты мүлде көрмеу емес."
  ],
  "options": [
   [
    "noeffect",
    [
     "Все другие зрительные тесты были нормальными.",
     "All other visual tests were normal.",
     "Басқа көру сынамалары түгел қалыпты."
    ],
    [
     "Порог когерентного движения был повышен.",
     "Coherent-motion threshold was elevated.",
     "Когерентті қозғалыс табалдырығы жоғары."
    ],
    [
     "Это измеренный дополнительный признак.",
     "This was an additional measured finding.",
     "Бұл қосымша өлшенген белгі."
    ]
   ],
   [
    "nomotion",
    [
     "Человек совершенно не воспринимал движение.",
     "The person perceived no motion at all.",
     "Адам қозғалысты мүлде қабылдамаған."
    ],
    [
     "Повышен порог, не доказана полная утрата.",
     "Threshold elevation, not total loss, was shown.",
     "Табалдырық өскен, толық жоғалу дәлелденбеген."
    ],
    [
     "Эти степени нарушения неравнозначны.",
     "These are different degrees of impairment.",
     "Бұзылыстың бұл деңгейлері тең емес."
    ]
   ],
   [
    "additional",
    [
     "Указать порог движения отдельно, не подменяя им жалобу на размер.",
     "Report motion threshold separately without replacing the size symptom.",
     "Қозғалыс табалдырығын өлшем шағымын алмастырмай бөлек көрсету."
    ],
    [
     "Сохранены два измеряемых аспекта.",
     "Two distinct findings are retained.",
     "Екі бөлек өлшенген белгі сақталды."
    ],
    [
     "Связь с отдельным зрительным участком остаётся интерпретацией авторов.",
     "Linkage to a particular visual region remains an interpretation.",
     "Жеке көру аймағымен байланыс авторлар түсіндірмесі болып қалады."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Предел одного случая",
   "Limits of a single case",
   "Бір жағдайдың шегі"
  ],
  "data": [
   "Случай включал эпизодическое уменьшение объектов слева без гемианопсии и правую затылочно-височную находку.",
   "The case included intermittent left-field micropsia without hemianopia and a right occipitotemporal lesion.",
   "Жағдайда гемианопсиясыз сол өрісте мезгіл-мезгіл микропсия және оң жақ шүйде-самай ошағы болған."
  ],
  "task": [
   "Какой заключительный текст наиболее осторожен?",
   "Which final caption is most cautious?",
   "Қай қорытынды мәтін сақтыққа сай?"
  ],
  "mechanism": [
   "Локальный случай показывает, что видимость и воспринимаемый размер могут расходиться; одной публикации недостаточно для универсального механизма.",
   "This case shows visibility and perceived size can diverge; one report cannot establish a universal mechanism.",
   "Бұл жағдай көріну мен қабылданған өлшемнің алшақтауын көрсетеді; бір мақала әмбебап механизмді анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Левостороннее искажение размера без гемианопсии согласуется с правой ассоциативной находкой у этого человека.",
     "Left-field size distortion without hemianopia accords with a right association-cortex finding in this person.",
     "Гемианопсиясыз сол өріс өлшемінің бұрмалануы осы адамның оң ассоциативті ошағымен үйлеседі."
    ],
    [
     "Сохранены функциональная и структурная стороны.",
     "Functional and structural observations are included.",
     "Қызметтік және құрылымдық деректер сақталды."
    ],
    [
     "Вывод ограничен опубликованным человеком.",
     "The conclusion is limited to the reported individual.",
     "Қорытынды жарияланған адаммен шектелген."
    ]
   ],
   [
    "always",
    [
     "Любая ошибка размера указывает на ту же область.",
     "Any size error indicates the same region.",
     "Кез келген өлшем қатесі осы аймақты көрсетеді."
    ],
    [
     "Другие причины в этой серии не изучались.",
     "Other causes were not tested in this case.",
     "Бұл жағдайда басқа себептер зерттелмеген."
    ],
    [
     "Универсальная локализация неоправданна.",
     "Universal localization is unwarranted.",
     "Әмбебап локализация негізсіз."
    ]
   ],
   [
    "continuous",
    [
     "Явление оставалось неизменным постоянно.",
     "The effect was constantly present.",
     "Құбылыс үнемі өзгеріссіз болған."
    ],
    [
     "В статье явление описано как периодическое.",
     "The paper describes an intermittent symptom.",
     "Мақалада белгі мезгіл-мезгіл болғаны айтылған."
    ],
    [
     "Нельзя менять временной профиль наблюдения.",
     "The temporal profile must be preserved.",
     "Белгінің уақыттық сипатын өзгертпеу керек."
    ]
   ]
  ]
 }
];
const opening:T = ["В опубликованном наблюдении один человек описал зрительные изменения. Сопоставьте жалобу с результатами проверки поля и изображения мозга.", "A published report describes visual changes in one person. Compare the symptom with field findings and brain imaging.", "Жарияланған мақалада бір адамның көру өзгерістері сипатталған. Шағымды көру өрісі мен ми бейнелеу деректерімен салыстырыңыз."];
const title:T = ["Один предмет в разных частях поля", "One object in different parts of the field", "Бір зат көру өрісінің әр бөлігінде"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Разбор ограничен одной публикацией и одним участником. Возраст, изображения, точные баллы и клинические рекомендации не добавлены.", "Only one article and one participant are represented. Age, images, exact scores, and clinical recommendations are not included.", "Талдау бір мақала мен бір қатысушымен шектелген. Жас, суреттер, нақты баллдар және клиникалық ұсынымдар қосылмаған."];
const caption:T = ["В случае искажение размера было связано с правой затылочно-височной ассоциативной областью. Наблюдение не устанавливает универсальный «центр размера».", "In this case size distortion was associated with a right occipitotemporal association region. The report does not establish a universal “size center.”", "Осы жағдайда өлшем бұрмалануы оң жақ шүйде-самай ассоциативті аймағымен байланысты. Мақала әмбебап «өлшем орталығын» анықтамайды."];
export function m20R34(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Участник опубликованного исследования","Participant in the published report","Жарияланған зерттеуге қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник показывает следующую часть опубликованных результатов.","The mentor shows the next set of reported findings.","Тәлімгер жарияланған нәтижелердің келесі бөлігін көрсетеді."];
 return {id:m20R34Id,moduleId:20,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Kassubek, Otte, Wolter, Greenlee, Mergner & Lücking (1999). Brain imaging in a patient with hemimicropsia.",href:"https://pubmed.ncbi.nlm.nih.gov/10606008/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-20-${m20R34Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
