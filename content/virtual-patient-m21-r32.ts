import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m21R32Id = "regional-taste-map";
const steps:Step[] = [
 {
  "key": "scale",
  "correct": 1,
  "title": [
   "Где измеряли?",
   "Where was it measured?",
   "Қай жерде өлшенді?"
  ],
  "data": [
   "В условном журнале есть общая оценка и четыре отдельные области языка. Детали медицинского теста не заданы.",
   "The fictional chart contains a whole-mouth rating and results for four tongue regions. No clinical testing details are provided.",
   "Шартты журналда жалпы баға және тілдің төрт аймағы бар. Клиникалық сынама қадамдары берілмеген."
  ],
  "task": [
   "Что покажет ограниченный односторонний эффект?",
   "What would reveal a limited one-sided effect?",
   "Шектеулі біржақты әсерді не көрсетеді?"
  ],
  "mechanism": [
   "Общая оценка объединяет несколько источников вкусового входа, а сопоставление сторон сохраняет пространственную информацию.",
   "Whole-mouth ratings combine multiple areas of input; a side-by-side comparison retains spatial information.",
   "Жалпы баға бірнеше дәм аймағының ақпаратын біріктіреді; екі жақты салыстыру кеңістіктік деректі сақтайды."
  ],
  "options": [
   [
    "whole",
    [
     "Открыть только общий ответ.",
     "Open only the whole-mouth rating.",
     "Тек жалпы бағаны ашу."
    ],
    [
     "Виден итог без координат.",
     "The overall result has no spatial coordinates.",
     "Жалпы нәтиженің орны белгісіз."
    ],
    [
     "Сторону по общей оценке определить нельзя.",
     "A global rating cannot identify the side.",
     "Жалпы бағадан жағын анықтау мүмкін емес."
    ]
   ],
   [
    "regional",
    [
     "Сопоставить одинаковые области слева и справа.",
     "Compare matching regions on the left and right.",
     "Сол және оң жақтағы сәйкес аймақтарды салыстыру."
    ],
    [
     "У каждой оценки сохранено место измерения.",
     "Each rating retains its location.",
     "Әр бағаның өлшеу орны сақталған."
    ],
    [
     "Так можно выявить асимметрию.",
     "This can show asymmetry.",
     "Бұл асимметрияны көрсете алады."
    ]
   ],
   [
    "olfaction",
    [
     "Использовать только ответы на запах.",
     "Use odor answers only.",
     "Тек иіс жауаптарын қолдану."
    ],
    [
     "Региональных вкусовых результатов нет.",
     "No regional taste outcomes are obtained.",
     "Аймақтық дәм нәтижесі алынбады."
    ],
    [
     "Запах не заменяет вкус в этой задаче.",
     "Odor does not replace taste here.",
     "Мұнда иіс дәмді алмастырмайды."
    ]
   ]
  ]
 },
 {
  "key": "map",
  "correct": 2,
  "title": [
   "Карта условных оценок",
   "Simulated ratings map",
   "Шартты бағалар картасы"
  ],
  "data": [
   "Для одного вкусового качества оценки спереди слева 2, справа 6, сзади 6 и 6, общая оценка 6. Шкала вымышлена.",
   "For one taste quality the ratings are anterior left 2, anterior right 6, posterior 6 and 6, and whole-mouth 6. The scale is fictional.",
   "Бір дәм сапасында алдыңғы сол баға 2, алдыңғы оң 6, артқы 6 және 6, жалпы 6. Шкала ойдан шығарылған."
  ],
  "task": [
   "Как описать рисунок без диагноза?",
   "How should this pattern be described without a diagnosis?",
   "Көріністі диагнозсыз қалай сипаттаймыз?"
  ],
  "mechanism": [
   "Низкий результат ограничен передней левой областью в данной записи. Общая оценка такой асимметрии не показывает.",
   "The low result is restricted to the anterior left site in this record. The whole-mouth rating does not show that asymmetry.",
   "Бұл жазбада төмен нәтиже алдыңғы сол аймақпен шектеледі. Жалпы баға асимметрияны көрсетпейді."
  ],
  "options": [
   [
    "posterior",
    [
     "Ниже оценка задней правой области.",
     "The posterior right rating is lower.",
     "Артқы оң баға төмен."
    ],
    [
     "Обе задние оценки равны 6.",
     "Both posterior ratings are 6.",
     "Екі артқы баға да 6."
    ],
    [
     "Задняя асимметрия здесь не показана.",
     "Posterior asymmetry is not shown.",
     "Артқы асимметрия көрсетілмеген."
    ]
   ],
   [
    "global",
    [
     "Все участки отвечают слабее.",
     "Every region responds more weakly.",
     "Барлық аймақта жауап әлсіз."
    ],
    [
     "Три локальные оценки и общая оценка равны 6.",
     "Three local ratings and the global rating are 6.",
     "Үш жергілікті баға мен жалпы баға 6."
    ],
    [
     "Снижение не выглядит глобальным.",
     "This is not a global reduction.",
     "Төмендеу жалпы емес."
    ]
   ],
   [
    "left",
    [
     "В модели есть локальное снижение передней левой оценки при том же общем ответе.",
     "The model shows a lower anterior left rating despite the same overall rating.",
     "Модельде жалпы баға өзгермесе де, алдыңғы сол жергілікті баға төмен."
    ],
    [
     "Учитываются и сторона, и масштаб.",
     "Both side and scale are retained.",
     "Жағы мен өлшем ауқымы ескерілді."
    ],
    [
     "Описан профиль, не установлен очаг.",
     "This describes a profile, not a lesion diagnosis.",
     "Бұл көрініс сипаттамасы, ошақ диагнозы емес."
    ]
   ]
  ]
 },
 {
  "key": "path",
  "correct": 0,
  "title": [
   "Территории нервных путей",
   "Nerve territories",
   "Жүйке аймақтары"
  ],
  "data": [
   "В модели сравниваются передняя и задняя поверхности языка; другие функции нервов не измерены.",
   "The model compares anterior and posterior tongue surfaces; other nerve functions were not measured.",
   "Модель тілдің алдыңғы және артқы аймақтарын салыстырады; жүйкенің басқа қызметтері өлшенген жоқ."
  ],
  "task": [
   "Какое объяснение анатомически согласуется с разделением областей?",
   "Which anatomical distinction fits the separation of regions?",
   "Аймақтардың бөлінуіне қандай анатомиялық айырма сай?"
  ],
  "mechanism": [
   "Барабанная струна VII обычно проводит вкус от передней части языка, IX — от задней; простое деление имеет исключения, а задача не локализует травму.",
   "The chorda tympani of VII generally carries anterior taste, and IX carries posterior taste; this simple map has exceptions and does not locate an injury.",
   "VII жүйкенің дабыл ішегі негізінен тілдің алдыңғы дәмін, IX артқы дәмін өткізеді; бұл қарапайым бөліністің ерекшеліктері бар, модель жарақат орнын анықтамайды."
  ],
  "options": [
   [
    "regions",
    [
     "Разные региональные входы согласуются с раздельными путями VII и IX.",
     "Regional differences fit separate VII and IX gustatory inputs.",
     "Аймақ айырмасы VII және IX бөлек дәм жолдарына сай."
    ],
    [
     "Эта гипотеза совместима с местом изменения.",
     "The hypothesis is compatible with the regional pattern.",
     "Болжам аймақтық көрініске сай."
    ],
    [
     "Номер нерва — анатомический ориентир, не диагноз.",
     "Nerve numbers guide anatomy, not diagnosis.",
     "Жүйке нөмірі анатомиялық бағдар, диагноз емес."
    ]
   ],
   [
    "same",
    [
     "Перед и зад всегда идут только по одному нерву.",
     "Anterior and posterior taste always use just one nerve.",
     "Алдыңғы және артқы дәм әрдайым бір жүйкемен ғана өтеді."
    ],
    [
     "Данные анатомии разделяют передний и задний вход.",
     "Known anatomy distinguishes anterior and posterior inputs.",
     "Анатомия алдыңғы және артқы кірістерді ажыратады."
    ],
    [
     "Один путь не объясняет обычную организацию.",
     "One route does not describe normal organization.",
     "Бір жол қалыпты құрылымды түсіндірмейді."
    ]
   ],
   [
    "motor",
    [
     "Главный вкусовой нерв — двигательный подъязычный.",
     "The main taste nerve is the motor hypoglossal nerve.",
     "Негізгі дәм жүйкесі — қимылдық тіласты жүйкесі."
    ],
    [
     "Подъязычный участвует прежде всего в движениях языка.",
     "The hypoglossal nerve is chiefly motor to the tongue.",
     "Тіласты жүйкесі негізінен тіл қозғалысына қатысады."
    ],
    [
     "Движение и вкусовой вход различны.",
     "Motor output and taste input are distinct.",
     "Қимыл мен дәм кірісі бөлек."
    ]
   ]
  ]
 },
 {
  "key": "quality",
  "correct": 2,
  "title": [
   "Вкус, касание и аромат",
   "Taste, touch and aroma",
   "Дәм, жанасу және иіс"
  ],
  "data": [
   "Оценки относятся к одному вкусовому качеству. Осязание, запах и другие вкусовые качества не оценивали.",
   "Ratings concern one taste quality. Touch, smell and other taste qualities were not assessed.",
   "Бағалар бір дәм сапасына қатысты. Жанасу, иіс және өзге дәм сапалары тексерілмеген."
  ],
  "task": [
   "Как не расширить вывод сверх записи?",
   "How do you avoid extending the inference beyond the record?",
   "Қорытындыны жазба шегінен қалай асырмаймыз?"
  ],
  "mechanism": [
   "Локальный результат для одного качества не измеряет осязание, обоняние или все вкусовые качества.",
   "A local result for one quality does not measure touch, smell, or every taste quality.",
   "Бір сапаның жергілікті нәтижесі жанасу, иіс не барлық дәм түрлерін өлшемейді."
  ],
  "options": [
   [
    "all",
    [
     "Ослабли вкус, осязание и запах одновременно.",
     "Taste, touch, and smell all declined.",
     "Дәм, жанасу және иіс бірге әлсіреді."
    ],
    [
     "Из этих трёх измерялся только один вкусовой показатель.",
     "Of these systems only one taste measure was recorded.",
     "Бұл жүйелердің бір ғана дәм көрсеткіші өлшенген."
    ],
    [
     "Нельзя объявлять непроверенное изменённым.",
     "Untested outcomes cannot be declared altered.",
     "Тексерілмеген нәтижені өзгерген деуге болмайды."
    ]
   ],
   [
    "aroma",
    [
     "Общая оценка доказывает восстановление обоняния.",
     "The whole-mouth rating proves olfaction recovered.",
     "Жалпы баға иістің қалпына келгенін дәлелдейді."
    ],
    [
     "Обонятельной пробы нет.",
     "No smell test is recorded.",
     "Иіс сынамасы жоқ."
    ],
    [
     "Общая оценка вкуса не является обонятельным тестом.",
     "Whole-mouth taste is not an olfactory test.",
     "Жалпы дәм бағасы иіс сынамасы емес."
    ]
   ],
   [
    "limited",
    [
     "Описать только локальную оценку проверенного вкусового качества.",
     "Report only the local rating for the tested quality.",
     "Тек тексерілген дәм сапасының жергілікті бағасын сипаттау."
    ],
    [
     "Модальность и область указаны вместе.",
     "Modality and area are specified together.",
     "Модальдік пен аймақ бірге көрсетілген."
    ],
    [
     "Так сохраняется измеренный масштаб.",
     "This preserves measurement scope.",
     "Өлшенген ауқым сақталады."
    ]
   ]
  ]
 },
 {
  "key": "mechanism",
  "correct": 1,
  "title": [
   "Суммарная оценка и компенсация",
   "Whole-mouth responses and compensation",
   "Жалпы баға және өтем"
  ],
  "data": [
   "Другие локальные оценки в симуляции высоки, общая оценка тоже; механизмы центрального взаимодействия отдельно не измерялись.",
   "Other regional ratings and the overall rating are high; central interactions were not measured separately.",
   "Басқа жергілікті және жалпы бағалар жоғары; орталық өзара әсер бөлек өлшенбеді."
  ],
  "task": [
   "Можно ли назвать конкретный компенсаторный механизм доказанным?",
   "Can one compensatory mechanism be called proven?",
   "Нақты өтем механизмі дәлелденді деуге бола ма?"
  ],
  "mechanism": [
   "Вход нескольких областей совместим с высоким общим результатом. Специфическая центральная компенсация остаётся гипотезой без отдельной проверки.",
   "Multiple regional inputs can support a high whole-mouth rating; a specific central compensation remains a hypothesis without independent testing.",
   "Бірнеше аймақ кірісі жоғары жалпы бағаға сай. Нақты орталық өтем бөлек тексерусіз болжам болып қалады."
  ],
  "options": [
   [
    "inhibition",
    [
     "Доказано ослабление торможения в одном ядре.",
     "Disinhibition in a specific nucleus was proven.",
     "Нақты ядрода тежелудің азаюы дәлелденді."
    ],
    [
     "Активность ядер не записана.",
     "No nuclear activity was recorded.",
     "Ядро белсенділігі жазылмаған."
    ],
    [
     "Из рейтинга нельзя вывести один механизм.",
     "A rating does not establish one mechanism.",
     "Баға жалғыз механизмді анықтамайды."
    ]
   ],
   [
    "compatible",
    [
     "Другие входы могут поддерживать общую оценку, но конкретный механизм не установлен.",
     "Other inputs may sustain the overall rating, but the mechanism is not established.",
     "Басқа кірістер жалпы бағаны сақтауы мүмкін, бірақ нақты механизм анықталмаған."
    ],
    [
     "Запись согласуется с более чем одним объяснением.",
     "The record fits more than one explanation.",
     "Жазба бірнеше түсіндірмемен үйлеседі."
    ],
    [
     "Это сохраняет неопределённость.",
     "This retains uncertainty.",
     "Белгісіздік сақталады."
    ]
   ],
   [
    "nochange",
    [
     "Локальная оценка не менялась, раз общая высока.",
     "No local change occurred if the global rating was high.",
     "Жалпы баға жоғары болса, жергілікті өзгеріс болмаған."
    ],
    [
     "Передняя левая оценка отличается от соседней.",
     "The anterior left rating differs from the matching site.",
     "Алдыңғы сол баға сәйкес аймақтан өзгеше."
    ],
    [
     "Общий итог не исключает местное снижение.",
     "A global rating does not rule out a regional reduction.",
     "Жалпы баға жергілікті төмендеуді жоққа шығармайды."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Заключение по карте",
   "Conclusion from the map",
   "Карта қорытындысы"
  ],
  "data": [
   "Карта и общая оценка условны. Клинического обследования или прямой записи нервов нет.",
   "The ratings and map are fictional. No clinical examination or nerve recording is provided.",
   "Карта мен бағалар шартты. Клиникалық тексеру не жүйке жазбасы жоқ."
  ],
  "task": [
   "Какой вывод остаётся в этих границах?",
   "Which conclusion stays within these limits?",
   "Қай қорытынды осы шекте қалады?"
  ],
  "mechanism": [
   "Региональная проба и суммарная оценка отвечают на разные вопросы; по одному условному рисунку нельзя ставить диагноз.",
   "Regional tests and a whole-mouth rating answer different questions. A simulated pattern cannot diagnose.",
   "Аймақтық сынама мен жалпы баға бөлек сұраққа жауап береді. Шартты көрініс диагноз қоймайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Модель иллюстрирует локальную вкусовую асимметрию, скрытую общей оценкой.",
     "The model illustrates regional taste asymmetry obscured in a whole-mouth rating.",
     "Модель жалпы бағадан көрінбеген жергілікті дәм асимметриясын көрсетеді."
    ],
    [
     "Два масштаба измерения оставлены отдельно.",
     "The two scales of measurement remain separate.",
     "Өлшеудің екі ауқымы бөлек қалды."
    ],
    [
     "Так сохранён механизм без диагноза.",
     "The mechanism is illustrated without a diagnosis.",
     "Механизм диагнозсыз көрсетілген."
    ]
   ],
   [
    "cause",
    [
     "Установлена конкретная причина поражения нерва.",
     "A specific cause of nerve injury is established.",
     "Жүйке зақымының нақты себебі анықталды."
    ],
    [
     "Причины и клинические данные не измерялись.",
     "Etiology and clinical findings were not measured.",
     "Себеп пен клиникалық деректер өлшенбеді."
    ],
    [
     "Учебная карта не определяет этиологию.",
     "A teaching map does not identify etiology.",
     "Оқу картасы этиологияны анықтамайды."
    ]
   ],
   [
    "threshold",
    [
     "Условный балл 2 — общий диагностический порог.",
     "A simulated rating of 2 is a universal diagnostic cutoff.",
     "Шартты 2 балл — әмбебап диагностикалық шек."
    ],
    [
     "Шкала вымышлена.",
     "The scale is fictional.",
     "Шкала ойдан шығарылған."
    ],
    [
     "Учебные числа не являются нормами.",
     "Teaching values are not norms.",
     "Оқу сандары норма емес."
    ]
   ]
  ]
 }
];
const opening:T = ["В условной лаборатории сравнивают ответы из разных участков рта и оценку вкуса в целом.", "A simulated laboratory compares responses at different oral sites with whole-mouth taste ratings.", "Шартты зертхана ауыздың әртүрлі аймағындағы жауаптар мен жалпы дәм бағасын салыстырады."];
const title:T = ["Вкус языка и вкус во рту", "Regional taste and whole-mouth taste", "Тіл аймағындағы және бүкіл ауыздағы дәм"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Первичная работа исследовала региональное изменение вкуса после одностороннего повреждения барабанной струны. Участник и все числа ниже вымышлены; тест не является клиническим протоколом.", "The primary study examined regional taste changes after unilateral chorda tympani damage. The participant and values here are fictional; this is not a clinical testing protocol.", "Бастапқы зерттеу дабыл ішегінің біржақты зақымынан кейінгі аймақтық дәм өзгерісін қарастырды. Мұндағы қатысушы мен сандар ойдан шығарылған; бұл клиникалық сынама хаттамасы емес."];
const caption:T = ["Общая оценка вкуса может скрыть локальное снижение; отдельное сравнение участков не доказывает конкретный очаг или механизм компенсации.", "A whole-mouth rating can hide a local reduction; regional differences do not establish a lesion site or compensatory mechanism.", "Жалпы дәм бағасы жергілікті төмендеуді жасыруы мүмкін; аймақ айырмасы зақым орнын не өтем механизмін дәлелдемейді."];
export function m21R32(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m21R32Id,moduleId:21,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Kveton & Bartoshuk (1994). The effect of unilateral chorda tympani damage on taste.",href:"https://pubmed.ncbi.nlm.nih.gov/8295453/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-21-${m21R32Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
