import type {Language} from "./course";
import type {VirtualPatientScenario,VirtualPatientStage} from "./virtual-patients";
export const m5R40Id="weakness-since-childhood-r40";
type T=[string,string,string]; type O=[string,T,T,T]; type R=[string,T,T,T,T,number,[O,O,O]];
type P={kind:"published-case";citations:{title:string;href:string}[];documented:string[];adaptationNote:string};
export function m5R40(language:Language):VirtualPatientScenario & {provenance:P} {
 const i=language==="RU"?0:language==="EN"?1:2; const L=(x:T)=>x[i]; const id=m5R40Id;
 return {id,moduleId:5,visualProfile:null,title:L(title),opening:L(opening),mechanismSummary:L(summary),
 patient:L(["Учебное наблюдение","Teaching observation","Оқу бақылауы"]),profile:L(["Текстовый разбор","Text-only review","Мәтіндік талдау"]),
 syntheticNote:L(["Разбор опубликованного случая. Выбор и порядок раскрытия учебные; новых результатов нет.","Published-case review. Choices and reveal order are instructional; no findings were added.","Жарияланған жағдайды талдау. Таңдау мен ашылу реті оқу үшін жасалған; жаңа дерек қосылмаған."]),
 provenance:{kind:"published-case",citations:[source],documented:documented.map(L),adaptationNote:L(adaptation)},
 stages:rows.map(([key,title,data,task,mechanism,correctOption,options],index):VirtualPatientStage=>{
  const sid="vp-05-"+id+"-"+key;
  return {id:sid,title:L(title),situation:index===0?L(opening):["Запись "+(index+1)+" из 6","Record "+(index+1)+" of 6","6 жазбаның "+(index+1)+"-і"][i],newData:L(data),task:L(task),mechanism:L(mechanism),correctOption,
   mentorPrompt:L(["Разделите наблюдение и вывод.","Distinguish observation from inference.","Бақылау мен қорытындыны ажыратыңыз."]),
   options:options.map(([key,text,response,feedback])=>({id:sid+"-"+key,text:L(text),response:L(response),feedback:L(feedback)})) as VirtualPatientStage["options"]};
 })};
}
const T3=(s:string)=>s.split("|") as T;
const O3=(key:string,...fields:string[]):O=>{
 const parts=fields.flatMap(field=>field.split("|"));
 if(parts.length!==9||parts.some(part=>!part.trim())) throw new Error("Invalid localization at "+key);
 return [key,parts.slice(0,3) as T,parts.slice(3,6) as T,parts.slice(6,9) as T];
};
const title:T=["Слабость с детства","Weakness since childhood","Бала кезден әлсіздік"];
const opening:T=["Взрослая пациентка описывает медленно нарастающую утомляемую слабость с детства. Она ходила без опоры, но при осмотре разные мышцы были ослаблены неодинаково.","An adult reports slowly progressive fatigable weakness since childhood. She could walk unaided, but examination showed unequal weakness across muscles.","Ересек адам бала кезден біртіндеп күшейген қажығыш әлсіздікті айтады. Өздігінен жүрген, бірақ тексеруде бұлшықеттер әркелкі әлсіреген."];
const summary:T=["Повторный мышечный ответ на единичный вход и вариант CHRNA1 поддерживают затянувшееся постсинаптическое возбуждение, а не повторную внешнюю команду.","Repetitive muscle responses to a single input and the CHRNA1 variant support prolonged postsynaptic excitation rather than repeated external commands.","Бір кіріске қайталама бұлшықет жауабы мен CHRNA1 нұсқасы сырттан қайталанған командадан гөрі созылыңқы постсинапстық қозуды қолдайды."];
const source={"title":"Slow-channel congenital myasthenic syndrome case report (2025) · PMC12681908","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC12681908/"};
const rows:R[]=[
 [
  "history",
  [
   "Личная и семейная история",
   "Personal and family history",
   "Жеке және отбасы анамнезі"
  ],
  [
   "Слабость началась в детстве, постепенно нарастала; у двух родственников описаны похожие симптомы.",
   "Weakness began in childhood and progressed slowly; two relatives had similar symptoms.",
   "Әлсіздік бала кезден баяу күшейген; екі туысында ұқсас белгі болған."
  ],
  [
   "Что выводится из истории, но не считается доказательством?",
   "What does this history suggest without proving it?",
   "Анамнез нені меңзейді, бірақ дәлелдемейді?"
  ],
  [
   "Семейный рисунок повышает обоснованность наследственной гипотезы.",
   "A family pattern makes an inherited mechanism more plausible.",
   "Отбасылық үлгі тұқым қуалайтын механизмді ықтимал етеді."
  ],
  0,
  [
   [
    "o1",
    [
     "Учесть возможный наследственный механизм",
     "Consider a possible inherited mechanism",
     "Ықтимал тұқым қуалайтын механизмді ескеру"
    ],
    [
     "Это гипотеза из длительности и семейности.",
     "This is a hypothesis from duration and family clustering.",
     "Бұл ұзақтық пен отбасы үлгісіне сүйенген болжам."
    ],
    [
     "Общая клиника не заменяет молекулярного подтверждения у родственников.",
     "Shared symptoms do not replace molecular confirmation in relatives.",
     "Ортақ белгілер туыстардағы молекулалық растауды алмастырмайды."
    ]
   ],
   [
    "o2",
    [
     "Назвать общий ген всех родственников уже известным",
     "Claim the shared family variant is already known",
     "Барлық туыстың ортақ нұсқасы белгілі деу"
    ],
    [
     "Тестирование родственников здесь не указано.",
     "No genetic results for relatives are given here.",
     "Туыстардың ген нәтижесі мұнда берілмеген."
    ],
    [
     "Сходные жалобы бывают и при разных причинах.",
     "Similar symptoms can have different causes.",
     "Ұқсас белгілер әртүрлі себептен болады."
    ]
   ],
   [
    "o3",
    [
     "Назвать это внезапной взрослой слабостью",
     "Call this sudden adult weakness",
     "Мұны ересекте кенет әлсіздік деу"
    ],
    [
     "Начало было в детстве.",
     "It began in childhood.",
     "Бала кезден басталған."
    ],
    [
     "Хронология отличает хронический процесс от острой потери функции.",
     "Timeline distinguishes a chronic process from acute loss of function.",
     "Уақыт созылмалы үдерісті жедел тапшылықтан ажыратады."
    ]
   ]
  ]
 ],
 [
  "exam",
  [
   "Карта слабости",
   "Weakness distribution",
   "Әлсіздік картасы"
  ],
  [
   "Тыльное сгибание левой стопы 0/5; в ряде других мышц сила 4/5. Чувствительность и рефлексы нормальны.",
   "Left ankle dorsiflexion was 0/5, with 4/5 strength in several other muscles. Sensation and reflexes were normal.",
   "Сол табанды тыльды бүгу 0/5, басқа бірнеше бұлшықетте 4/5. Сезімталдық пен рефлекстер қалыпты."
  ],
  [
   "Что лучше всего сохраняет распределение?",
   "What best represents the distribution?",
   "Таралуды неғұрлым дәл не көрсетеді?"
  ],
  [
   "Выраженный локальный дефицит может сосуществовать с менее выраженной распределённой слабостью.",
   "A severe focal deficit can coexist with milder widespread weakness.",
   "Айқын ошақты тапшылық жеңілірек таралған әлсіздікпен қатар болуы мүмкін."
  ],
  1,
  [
   [
    "o1",
    [
     "Вся слабость ограничена одним малоберцовым нервом",
     "All weakness is restricted to one fibular nerve",
     "Барлық әлсіздік бір шыбық жүйкесімен шектелген"
    ],
    [
     "Ослаблены и другие конечности.",
     "Other limbs were also affected.",
     "Басқа аяқ-қолдар да әлсіреген."
    ],
    [
     "Один локальный нерв не обслуживает все эти группы.",
     "One local nerve cannot supply all these groups.",
     "Бір жергілікті жүйке барлық топқа қызмет етпейді."
    ]
   ],
   [
    "o2",
    [
     "Сохранить асимметрию и многоочаговую моторную карту",
     "Keep both asymmetry and weakness across multiple groups",
     "Асимметрия мен бірнеше топ әлсіздігін сақтау"
    ],
    [
     "Распределение записано без упрощения.",
     "The distribution is preserved without oversimplification.",
     "Таралу жеңілдетілмей сақталған."
    ],
    [
     "Синаптическое расстройство может неодинаково влиять на разные мышцы.",
     "A synaptic disorder can affect muscles unequally.",
     "Синапстық бұзылыс бұлшықеттерге әркелкі әсер етуі мүмкін."
    ]
   ],
   [
    "o3",
    [
     "Назвать кожу нечувствительной по тяжести слабости",
     "Infer skin anesthesia from the weakness severity",
     "Әлсіздік ауырлығынан тері сезімі жоқ деу"
    ],
    [
     "Сенсорный осмотр был нормальным.",
     "Sensory examination was normal.",
     "Сезім тексеруі қалыпты болған."
    ],
    [
     "Сила не измеряет сенсорное проведение.",
     "Strength does not measure sensory conduction.",
     "Күш сезімдік өткізуді өлшемейді."
    ]
   ]
  ]
 ],
 [
  "trace",
  [
   "Запись мышцы",
   "Muscle recording",
   "Бұлшықет жазбасы"
  ],
  [
   "При единичном возбуждающем сигнале были зарегистрированы повторные составные мышечные ответы в нескольких областях.",
   "A single triggering input elicited repetitive compound muscle responses at multiple sites.",
   "Бір қоздыру кірісінен бірнеше аймақта қайталанған жиынтық бұлшықет жауабы тіркелген."
  ],
  [
   "Почему важно различать число входов и выходов?",
   "Why distinguish the counts of inputs and outputs?",
   "Кіріс пен шығыс санын неге ажыратамыз?"
  ],
  [
   "Несколько ответов на один вход показывают, что повторение возникает после входной команды.",
   "Multiple outputs from one input place repetition downstream of the trigger.",
   "Бір кіріске бірнеше жауап қайталану кіріс командасынан кейін пайда болатынын көрсетеді."
  ],
  2,
  [
   [
    "o1",
    [
     "Считать каждый ответ новой внешней командой",
     "Count each response as a new external command",
     "Әр жауапты жаңа сыртқы команда деу"
    ],
    [
     "Был один вход.",
     "There was one input.",
     "Кіріс бір болған."
    ],
    [
     "Повторный разряд может возникнуть из-за длительного деполяризующего воздействия.",
     "Repeated firing can follow a prolonged depolarizing effect.",
     "Ұзақ деполяризациялық әсер қайталама разряд тудыруы мүмкін."
    ]
   ],
   [
    "o2",
    [
     "Считать запись доказательством отсутствия ответа",
     "Treat the trace as showing no response",
     "Жазба жауап жоқ екенін дәлелдейді деу"
    ],
    [
     "Ответы присутствовали и повторялись.",
     "Responses were present and repeated.",
     "Жауаптар бар және қайталанған."
    ],
    [
     "Число ответов и их отсутствие — противоположные свойства.",
     "Repetition and absence are opposite findings.",
     "Қайталану мен болмау қарама-қарсы нәтижелер."
    ]
   ],
   [
    "o3",
    [
     "Отметить повторный выход после одного входа",
     "Record repeated output after one input",
     "Бір кірістен кейін қайталама шығысты белгілеу"
    ],
    [
     "Это соответствует записи.",
     "This matches the recording.",
     "Бұл жазбаға сәйкес."
    ],
    [
     "Длительный потенциал концевой пластинки способен повторно активировать мышцу.",
     "A prolonged endplate potential can reactivate muscle.",
     "Ұзақ соңғы табақша потенциалы бұлшықетті қайта қоздыра алады."
    ]
   ]
  ]
 ],
 [
  "gene",
  [
   "Генетическая находка",
   "Genetic finding",
   "Генетикалық дерек"
  ],
  [
   "Обнаружен гетерозиготный вариант CHRNA1 p.Ser246Phe.",
   "The heterozygous CHRNA1 p.Ser246Phe variant was found.",
   "CHRNA1 p.Ser246Phe гетерозиготалы нұсқасы анықталған."
  ],
  [
   "На каком уровне действует кодируемый белок?",
   "At what level does the encoded protein act?",
   "Кодталған ақуыз қай деңгейде әрекет етеді?"
  ],
  [
   "CHRNA1 кодирует субъединицу мышечного никотинового рецептора ацетилхолина.",
   "CHRNA1 encodes a subunit of the muscle nicotinic acetylcholine receptor.",
   "CHRNA1 бұлшықеттің никотиндік ацетилхолин рецепторының бөлігін кодтайды."
  ],
  0,
  [
   [
    "o1",
    [
     "На постсинаптической стороне контакта",
     "On the postsynaptic side of the junction",
     "Түйіспенің постсинапстық жағында"
    ],
    [
     "Мишень соответствует концевой пластинке.",
     "The target belongs to the endplate.",
     "Нысана соңғы табақшаға жатады."
    ],
    [
     "Кинетика открытия рецептора определяет длительность ответа на медиатор.",
     "Receptor gating kinetics shape the duration of transmitter response.",
     "Рецептордың ашылу кинетикасы медиатор жауабының ұзақтығын анықтайды."
    ]
   ],
   [
    "o2",
    [
     "В синаптических везикулах как запас медиатора",
     "Inside vesicles as stored transmitter",
     "Медиатор қоры ретінде везикула ішінде"
    ],
    [
     "Это рецептор, а не медиатор.",
     "It is a receptor, not a transmitter.",
     "Бұл медиатор емес, рецептор."
    ],
    [
     "Выброс и распознавание медиатора выполняют разные молекулы.",
     "Different molecules mediate release and reception.",
     "Медиаторды бөлу мен тануды бөлек молекулалар атқарады."
    ]
   ],
   [
    "o3",
    [
     "В периферическом миелине как изоляция",
     "In peripheral myelin as insulation",
     "Шеткі миелин ішінде оқшаулағыш ретінде"
    ],
    [
     "Рецептор расположен в мышечном синапсе.",
     "The receptor is at the muscle synapse.",
     "Рецептор бұлшықет синапсында болады."
    ],
    [
     "Удлинённый синаптический ответ не равнозначен замедлению по миелину.",
     "Prolonged synaptic response is distinct from conduction slowing.",
     "Ұзақ синапстық жауап миелиндік өткізу баяулауынан бөлек."
    ]
   ]
  ]
 ],
 [
  "mechanism",
  [
   "Сочетание ответа и слабости",
   "Repeated activity and weakness",
   "Қайталама жауап пен әлсіздік"
  ],
  [
   "У человека есть утомляемая слабость, хотя электрический ответ иногда повторяется после одного сигнала.",
   "Fatigable weakness coexists with repeated responses after a single input.",
   "Қажығыш әлсіздік бір сигналдан кейінгі қайталама жауаппен қатар байқалған."
  ],
  [
   "Почему повторный ответ не означает хорошую силу?",
   "Why does a repetitive response not imply good force?",
   "Қайталама жауап неге жақсы күшті білдірмейді?"
  ],
  [
   "Продлённая деполяризация может сначала запускать повторения и снижать надёжность дальнейшей передачи.",
   "Prolonged depolarization may trigger repetition and undermine reliable ongoing transmission.",
   "Ұзақ деполяризация қайталану тудырып, кейінгі өткізудің сенімділігін төмендетуі мүмкін."
  ],
  1,
  [
   [
    "o1",
    [
     "Любые повторы делают сокращение надёжнее",
     "All repetitions improve force reliability",
     "Кез келген қайталану күшті сенімді етеді"
    ],
    [
     "Ослабление наблюдалось несмотря на повторы.",
     "Weakness was observed despite repetition.",
     "Қайталануға қарамастан әлсіздік байқалған."
    ],
    [
     "Длительный ответ может препятствовать восстановлению доступности каналов.",
     "A sustained response can impair recovery of channel availability.",
     "Ұзақ жауап арна қолжетімділігінің қалпына келуіне кедергі келтіруі мүмкін."
    ]
   ],
   [
    "o2",
    [
     "Электрическая возбудимость и полезная сила не тождественны",
     "Electrical excitability and useful force are not equivalent",
     "Электрлік қозғыштық пен пайдалы күш тең емес"
    ],
    [
     "Это согласует записи.",
     "This reconciles the findings.",
     "Бұл деректерді үйлестіреді."
    ],
    [
     "Синхронное сокращение требует надёжной активации во времени.",
     "Effective contraction requires reliable timing of activation.",
     "Тиімді жиырылуға уақыт бойынша сенімді белсендіру қажет."
    ]
   ],
   [
    "o3",
    [
     "Повторный ответ доказывает нормальный синапс",
     "Repeated response proves a normal synapse",
     "Қайталама жауап қалыпты синапсты дәлелдейді"
    ],
    [
     "Повторение было необычным.",
     "The repetition was atypical.",
     "Қайталану әдеттен тыс болған."
    ],
    [
     "Нормальное сокращение не требует повторных разрядов после одной команды.",
     "Normal contraction does not require multiple discharges after one command.",
     "Қалыпты жиырылу бір командадан кейін бірнеше разрядты талап етпейді."
    ]
   ]
  ]
 ],
 [
  "limit",
  [
   "Границы вывода",
   "Evidence boundary",
   "Дәлел шегі"
  ],
  [
   "Объединены семейный анамнез, осмотр, электрическая запись и генетический результат.",
   "History, examination, electrical findings and genetics are combined.",
   "Анамнез, тексеру, электрлік жазба және генетика біріктірілген."
  ],
  [
   "Что можно сказать о механизме без лишнего обобщения?",
   "What can be inferred without overgeneralizing?",
   "Артық жалпыламай механизм туралы не айтамыз?"
  ],
  [
   "Эти данные подтверждают механизм данного профиля, не универсальную причину слабости.",
   "The findings support a mechanism for this profile, not for every weakness.",
   "Дерек осы көріністің механизмін қолдайды, барлық әлсіздіктің себебін емес."
  ],
  2,
  [
   [
    "o1",
    [
     "Всем со свисающей стопой нужен тот же диагноз",
     "All foot drop has the same diagnosis",
     "Салбыраған табанның бәрі бір диагноз"
    ],
    [
     "Симптом неспецифичен.",
     "The sign is nonspecific.",
     "Белгі арнайы емес."
    ],
    [
     "Одинаковое движение меняется при разных нарушениях моторной системы.",
     "The same movement can fail for different motor mechanisms.",
     "Бір қимыл әртүрлі қимыл механизмінен бұзылады."
    ]
   ],
   [
    "o2",
    [
     "Длительность открытия каждого канала в клинике измерили",
     "Opening time of every channel was measured clinically",
     "Әр арнаның ашылу уақыты клиникада өлшенді"
    ],
    [
     "Прямых одиночных записей нет.",
     "There were no individual channel recordings.",
     "Жеке арна жазбасы болмаған."
    ],
    [
     "Составной потенциал и ток отдельного рецептора относятся к разным масштабам.",
     "Compound potentials and receptor currents have different scales.",
     "Жиынтық потенциал мен рецептор тогының ауқымы бөлек."
    ]
   ],
   [
    "o3",
    [
     "Случай поддерживает длительный постсинаптический ответ как механизм",
     "This case supports prolonged postsynaptic response as a mechanism",
     "Жағдай ұзақ постсинапстық жауап механизмін қолдайды"
    ],
    [
     "Он объясняет конкретное сочетание результатов.",
     "It explains the observed combination.",
     "Ол байқалған деректер үйлесімін түсіндіреді."
    ],
    [
     "Генетика и форма ответа взаимно дополняют клиническое описание.",
     "Genetics and response shape complement the clinical picture.",
     "Генетика мен жауап пішіні клиникалық көріністі толықтырады."
    ]
   ]
  ]
 ]
];
const documented=rows.map(r=>r[2]);
const adaptation:T=["Анонимизированные факты первичного сообщения. Развилки учебные и не добавляют результатов.","Anonymized findings from the primary report. Teaching branches add no findings.","Бастапқы мақаланың жеке дерексіз нәтижелері. Оқу тармақтары жаңа дерек қоспайды."];
