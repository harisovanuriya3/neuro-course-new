import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m23R39Id = "numbers-across-codes";
const steps:Step[] = [
 {
  "key": "symptom",
  "correct": 1,
  "title": [
   "Что было трудно?",
   "What was difficult?",
   "Не қиын болған?"
  ],
  "data": [
   "В статье описана приобретённая выраженная акалькулия.",
   "The report describes severe acquired acalculia.",
   "Мақалада жүре пайда болған айқын акалькулия сипатталған."
  ],
  "task": [
   "Как уточнить жалобу по имеющейся оценке?",
   "How should the complaint be characterized from the assessment?",
   "Бағалау бойынша шағымды қалай нақтылаймыз?"
  ],
  "mechanism": [
   "Разделять обработку чисел и общую успешность задач необходимо по конкретным проверкам.",
   "Distinguish number processing from general task performance using the specific tests.",
   "Сан өңдеу мен жалпы тапсырма нәтижесін нақты сынамалар бойынша ажырату керек."
  ],
  "options": [
   [
    "general",
    [
     "Обозначить как общую утрату интеллекта.",
     "Call it a global loss of intellect.",
     "Жалпы зияткерлік жойылу деу."
    ],
    [
     "Авторы общей деградации не описали.",
     "General decline was not reported.",
     "Жалпы нашарлау сипатталмаған."
    ],
    [
     "Жалоба относится к числам.",
     "The complaint concerns numbers.",
     "Шағым сандарға қатысты."
    ]
   ],
   [
    "numerical",
    [
     "Указать приобретённое нарушение числовых операций и проверить его охват.",
     "Identify acquired numerical impairment and examine its extent.",
     "Жүре пайда болған сандық бұзылысты атап, ауқымын бағалау."
    ],
    [
     "В карте несколько форм числовых задач.",
     "Several numerical formats were assessed.",
     "Картада сан тапсырмасының бірнеше пішіні бар."
    ],
    [
     "Такой разбор не упрощает жалобу до одной ошибки.",
     "This does not reduce the complaint to one error.",
     "Бұл шағымды бір қателікке теңемейді."
    ]
   ],
   [
    "education",
    [
     "Считать это только недостатком обучения в школе.",
     "Attribute it only to inadequate schooling.",
     "Мұны тек мектептегі білім жеткіліксіздігі деу."
    ],
    [
     "Описано приобретённое изменение.",
     "The change was acquired.",
     "Өзгеріс жүре пайда болған."
    ],
    [
     "Нельзя заменить анамнез предположением.",
     "Do not replace the history with conjecture.",
     "Тарихты жорамалмен алмастыруға болмайды."
    ]
   ]
  ]
 },
 {
  "key": "codes",
  "correct": 2,
  "title": [
   "Число в разных формах",
   "Numbers in different forms",
   "Санның әртүрлі пішіні"
  ],
  "data": [
   "Нарушены и арабский, и словесный код, а также понимание и порождение чисел.",
   "Both Arabic and verbal codes were impaired, including comprehension and production of numbers.",
   "Араб және сөздік кодтар, санды түсіну мен шығару бұзылған."
  ],
  "task": [
   "Какое простое объяснение хуже всего подходит?",
   "Which simple explanation is least compatible?",
   "Қай қарапайым түсіндірме ең аз сәйкеседі?"
  ],
  "mechanism": [
   "Дефицит в двух кодах и двух типах ответа не сводится к чтению только арабской цифры.",
   "Impairment across both codes and tasks cannot be reduced to reading Arabic digits alone.",
   "Екі код пен екі жауап түріндегі бұзылыс тек араб цифрын оқумен шектелмейді."
  ],
  "options": [
   [
    "one",
    [
     "Нарушения могут затрагивать и числовые факты.",
     "Numerical facts may also be affected.",
     "Сандық деректер де бұзылуы мүмкін."
    ],
    [
     "Также затронуто понимание числа.",
     "Number comprehension is affected too.",
     "Санды түсіну де бұзылған."
    ],
    [
     "Это шире запоминания таблицы.",
     "The deficit extends beyond memorized facts.",
     "Бұл жатталған деректерден кеңірек."
    ]
   ],
   [
    "accurate",
    [
     "Описан многоуровневый числовой дефицит.",
     "A multilevel numerical deficit is present.",
     "Сан өңдеудің бірнеше деңгейі бұзылған."
    ],
    [
     "Запись включает код и операцию.",
     "Both format and operation appear in the record.",
     "Жазбада код пен әрекет бар."
    ],
    [
     "Так сохранены разные компоненты.",
     "Both components are kept in view.",
     "Екі құрам сақталған."
    ]
   ],
   [
    "digits",
    [
     "Проблема ограничена распознаванием арабских цифр.",
     "The problem is limited to recognizing Arabic digits.",
     "Қиындық араб цифрларын танумен шектелген."
    ],
    [
     "Словесный код также страдал.",
     "Verbal encoding was also impaired.",
     "Сөздік код та бұзылған."
    ],
    [
     "Однокодовое объяснение не соответствует наблюдению.",
     "A single-code account cannot explain the pattern.",
     "Бір кодтық түсіндірме бақылауға сай емес."
    ]
   ]
  ]
 },
 {
  "key": "tasks",
  "correct": 0,
  "title": [
   "Факт и решение задачи",
   "Facts and problem solving",
   "Дерек пен есеп шешу"
  ],
  "data": [
   "Ошибки касались числовых фактов и решения задач.",
   "Numerical facts and problem solving were both affected.",
   "Сандық деректер мен есеп шешу екеуі де бұзылған."
  ],
  "task": [
   "Почему нельзя описать один неудачный пример как всю картину?",
   "Why not describe the whole case from one failed example?",
   "Бір сәтсіз мысал бүкіл көріністі неге сипаттамайды?"
  ],
  "mechanism": [
   "Несколько нарушенных компонентов объясняют широкий числовой профиль.",
   "Multiple impaired components account for the broad numerical profile.",
   "Бірнеше құрамдастың бұзылысы кең сандық көріністі сипаттайды."
  ],
  "options": [
   [
    "broad",
    [
     "Нарушение шире знания одного правила.",
     "The deficit extends beyond one arithmetic rule.",
     "Бұзылыс бір ережеден кең."
    ],
    [
     "Ошибка появляется в разных форматах.",
     "Difficulty appears across formats.",
     "Қиындық бірнеше пішінде байқалады."
    ],
    [
     "Один пример не измеряет ширину профиля.",
     "One example cannot assess breadth.",
     "Бір мысал ауқымды бағаламайды."
    ]
   ],
   [
    "facts",
    [
     "Решение задач было сохранно.",
     "Problem solving was preserved.",
     "Есеп шешу сақталған."
    ],
    [
     "Задачи в источнике описаны как нарушенные.",
     "Problem solving was reported as impaired.",
     "Мақалада есеп шешу бұзылған."
    ],
    [
     "Не нужно сужать опубликованный результат.",
     "Do not narrow the reported deficit incorrectly.",
     "Жарияланған нәтижені қате тарылтпау керек."
    ]
   ],
   [
    "allskills",
    [
     "Нарушены все когнитивные функции.",
     "All cognitive functions were impaired.",
     "Барлық когнитивті қызмет бұзылған."
    ],
    [
     "Общей интеллектуальной деградации не описано.",
     "General intellectual decline was not reported.",
     "Жалпы зияткерлік төмендеу сипатталмаған."
    ],
    [
     "Числовой класс не равен всем классам.",
     "Numbers are not all classes of knowledge.",
     "Сандар білімнің барлық түрі емес."
    ]
   ]
  ]
 },
 {
  "key": "general",
  "correct": 1,
  "title": [
   "Числа и общий интеллект",
   "Numbers and general intellect",
   "Сан және жалпы зият"
  ],
  "data": [
   "Авторы выделяют числовую семантику без общей интеллектуальной деградации.",
   "The authors report number-processing difficulty without general intellectual decline.",
   "Авторлар жалпы зияткерлік төмендеусіз сан өңдеу қиындығын сипаттаған."
  ],
  "task": [
   "Что это уточняет?",
   "What does this clarify?",
   "Бұл нені нақтылайды?"
  ],
  "mechanism": [
   "Сильный дефицит числовых задач не требует ухудшения всех способов понимания и решения.",
   "A marked number deficit need not imply impairment across all understanding and problem solving.",
   "Сандық тапшылық барлық түсіну және есептеу қабілеті бұзылды деген сөз емес."
  ],
  "options": [
   [
    "none",
    [
     "Нарушения нет, если общий интеллект не снижен.",
     "There is no deficit if general intellect is preserved.",
     "Жалпы зият сақталса, бұзылыс жоқ."
    ],
    [
     "Числовые задания были нарушены.",
     "Numerical tasks were impaired.",
     "Сан тапсырмалары бұзылған."
    ],
    [
     "Один сохранный уровень не отменяет частный дефицит.",
     "Preservation at one level does not erase a selective deficit.",
     "Бір деңгейдің сақталуы жеке бұзылысты терістемейді."
    ]
   ],
   [
    "specific",
    [
     "Профиль относительно выделяет обработку чисел.",
     "The profile relatively singles out number processing.",
     "Көрініс сан өңдеуді салыстырмалы даралайды."
    ],
    [
     "Вывод сохраняет указанный авторами контроль.",
     "The reported general comparison is retained.",
     "Авторлардың жалпы салыстыруы сақталған."
    ],
    [
     "Это не утверждает идеальную сохранность всех остальных функций.",
     "It does not claim perfection in every other ability.",
     "Бұл басқа қызметтер түгел мінсіз деген сөз емес."
    ]
   ],
   [
    "progress",
    [
     "Доказано прогрессирование деменции.",
     "Progressive dementia is established.",
     "Үдемелі деменция дәлелденген."
    ],
    [
     "Такого течения не описано.",
     "No such progression is reported.",
     "Мұндай барыс сипатталмаған."
    ],
    [
     "Одно сравнение не определяет течение.",
     "One comparison does not determine course.",
     "Бір салыстыру барысты анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "site",
  "correct": 2,
  "title": [
   "Структура и сеть",
   "Structure and network",
   "Құрылым және желі"
  ],
  "data": [
   "Левый подугловой очаг, по описанию авторов, не разрушил нижнюю теменную дольку.",
   "The authors described a left subangular lesion that spared the inferior parietal lobule.",
   "Авторлар сол жақ бұрышасты ошақтың төменгі төбе бөлігін сақтағанын сипаттаған."
  ],
  "task": [
   "Какая анатомическая интерпретация наиболее осторожна?",
   "Which anatomical interpretation is most cautious?",
   "Қай анатомиялық түсіндірме сақтыққа сай?"
  ],
  "mechanism": [
   "Повреждение соседних путей может нарушать функцию сети даже при сохранной ткани отдельной области; один случай не выделяет единственный проводящий путь.",
   "Adjacent pathway damage can disrupt network function despite spared tissue; one case does not isolate one tract.",
   "Көрші жолдар зақымданса, аймақ тіні сақталғанда да желі қызметі бұзылуы мүмкін; бір жағдай жалғыз жолды анықтамайды."
  ],
  "options": [
   [
    "destroyed",
    [
     "Вся долька была разрушена.",
     "The entire lobule was destroyed.",
     "Бүкіл бөлік жойылған."
    ],
    [
     "В источнике она описана как сохранная.",
     "It was reported as spared.",
     "Мақалада бөлік сақталған."
    ],
    [
     "Нужно сохранить анатомическое различие.",
     "The anatomical distinction matters.",
     "Анатомиялық айырманы сақтау керек."
    ]
   ],
   [
    "center",
    [
     "Установлен один универсальный центр арифметики.",
     "One universal arithmetic center was established.",
     "Арифметиканың жалғыз әмбебап орталығы анықталды."
    ],
    [
     "Опубликован один локальный очаг.",
     "One lesion is reported.",
     "Бір ошақ жарияланған."
    ],
    [
     "Это не карта всех вычислительных функций.",
     "That is not a map of all calculation.",
     "Бұл барлық есептеу қызметінің картасы емес."
    ]
   ],
   [
    "network",
    [
     "Рассмотреть нарушение связей, не называя точный путь доказанным.",
     "Consider network disconnection without claiming an exact tract.",
     "Нақты жол дәлелденді демей, желі байланысын қарастыру."
    ],
    [
     "Ткань дольки сохранна, а функция нарушена.",
     "Lobule tissue is spared despite impairment.",
     "Бөлік сақталғанмен, қызмет бұзылған."
    ],
    [
     "Совместимо с сетевой гипотезой.",
     "This fits a network hypothesis.",
     "Бұл желілік болжамға сай."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Вывод наблюдения",
   "Case conclusion",
   "Жағдай қорытындысы"
  ],
  "data": [
   "Описана выраженная акалькулия с нарушениями нескольких форм числовой обработки.",
   "The report describes marked acalculia affecting several forms of numerical processing.",
   "Мақала сан өңдеудің бірнеше түрін қамтитын айқын акалькулияны сипаттайды."
  ],
  "task": [
   "Какая итоговая запись сохраняет пределы?",
   "Which statement preserves the scope?",
   "Қай қорытынды шекті сақтайды?"
  ],
  "mechanism": [
   "Профиль широк внутри числовой области, но не является всеобщим когнитивным дефицитом.",
   "The deficit is broad within the numerical domain, not global cognitive failure.",
   "Бұзылыс сан саласында кең, бірақ жалпы когнитивтік құлдырау емес."
  ],
  "options": [
   [
    "bounded",
    [
     "У одного пациента нарушены разные числовые коды и операции без указанного общего снижения интеллекта.",
     "One patient had impaired numerical codes and operations without reported general intellectual decline.",
     "Бір пациентте сан кодтары мен әрекеттері бұзылған, жалпы зияткерлік төмендеу сипатталмаған."
    ],
    [
     "Сохранены диагноз уровня функции и граница данных.",
     "The functional profile and evidence limit remain clear.",
     "Қызметтік көрініс пен дерек шегі сақталды."
    ],
    [
     "Это не универсальная схема вычислений.",
     "It does not establish a universal architecture.",
     "Бұл есептеудің әмбебап сызбасы емес."
    ]
   ],
   [
    "arithmetic",
    [
     "Указана только ошибка одного математического факта.",
     "Only one arithmetic fact was impaired.",
     "Бір ғана математикалық дерек бұзылған."
    ],
    [
     "Пострадали несколько задач и форматов.",
     "Several tasks and formats were affected.",
     "Бірнеше тапсырма мен пішін бұзылған."
    ],
    [
     "Нет оснований сузить профиль до одного примера.",
     "The evidence is broader than one item.",
     "Дерек бір мысалдан кең."
    ]
   ],
   [
    "prognosis",
    [
     "Из результата следует точный прогноз.",
     "The results determine exact prognosis.",
     "Нәтиже нақты болжам береді."
    ],
    [
     "Прогноз не измерялся в приведённой оценке.",
     "Prognosis was not measured in this account.",
     "Бұл бағалауда болжам өлшенбеген."
    ],
    [
     "Нельзя добавить неустановленный исход.",
     "Do not add an unestablished outcome.",
     "Анықталмаған нәтижені қоспау керек."
    ]
   ]
  ]
 }
];
const opening:T = ["После приобретённого поражения пациент испытывал трудности с числами. Сопоставьте несколько результатов опубликованной оценки.", "A patient had difficulty with numbers after acquired brain injury. Compare findings from the published assessment.", "Жүре пайда болған ми зақымынан кейін пациент сандармен қиналған. Жарияланған бағалаудың бірнеше нәтижесін салыстырыңыз."];
const title:T = ["Трудность с числами", "Difficulty with numbers", "Сандарды қолдану қиындығы"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Один пациент по аннотации Martory и соавт.; баллы, частные ответы и биография не добавлены.", "One patient from the article abstract; scores, item responses, and biographical details are omitted.", "Мақала аңдатпасындағы бір пациент; балл, жеке жауаптар және өмірбаян қосылмаған."];
const caption:T = ["Выраженный дефицит числовой обработки описан без общей интеллектуальной деградации. Один очаг не определяет единственный центр арифметики.", "Major number-processing deficits occurred without general intellectual decline. One lesion does not establish one arithmetic center.", "Сан өңдеудің айқын бұзылысы жалпы зияткерлік төмендеусіз сипатталған. Бір ошақ арифметиканың жалғыз орталығын анықтамайды."];
export function m23R39(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m23R39Id,moduleId:23,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Martory et al. (2003). Pure global acalculia following a left subangular lesion.",href:"https://pubmed.ncbi.nlm.nih.gov/12925945/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-23-${m23R39Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
