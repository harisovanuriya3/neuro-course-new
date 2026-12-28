import type {Language} from "./course";
import type {VirtualPatientScenario,VirtualPatientStage} from "./virtual-patients";
export const m6R39Id="stiffness-and-sudden-spasms-r39";
type T=[string,string,string]; type O=[string,T,T,T]; type R=[string,T,T,T,T,number,[O,O,O]];
type P={kind:"published-case";citations:{title:string;href:string}[];documented:string[];adaptationNote:string};
export function m6R39(language:Language):VirtualPatientScenario & {provenance:P} {
 const i=language==="RU"?0:language==="EN"?1:2; const L=(x:T)=>x[i]; const id=m6R39Id;
 return {id,moduleId:6,visualProfile:null,title:L(title),opening:L(opening),mechanismSummary:L(summary),
 patient:L(["Учебное наблюдение","Teaching observation","Оқу бақылауы"]),profile:L(["Текстовый разбор","Text-only review","Мәтіндік талдау"]),
 syntheticNote:L(["Разбор опубликованного случая. Выбор и порядок раскрытия учебные; новых результатов нет.","Published-case review. Choices and reveal order are instructional; no findings were added.","Жарияланған жағдайды талдау. Таңдау мен ашылу реті оқу үшін жасалған; жаңа дерек қосылмаған."]),
 provenance:{kind:"published-case",citations:[source],documented:documented.map(L),adaptationNote:L(adaptation)},
 stages:rows.map(([key,title,data,task,mechanism,correctOption,options],index):VirtualPatientStage=>{
  const sid="vp-06-"+id+"-"+key;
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
const title:T=["Скованность и внезапные спазмы","Stiffness and sudden spasms","Сіресу және кенет түйілу"];
const opening:T=["Взрослая пациентка около года замечала нарастающую скованность ног, боль в обоих бёдрах и трудности при ходьбе. Внезапные спазмы после испуга иногда приводили к падениям.","An adult had about a year of progressive leg stiffness, pain in both thighs and difficulty walking. Sudden startle-related spasms sometimes caused falls.","Ересек адам бір жылдай аяқтары біртіндеп сіресіп, екі саны ауырып, жүру қиындағанын байқаған. Селк еткеннен кейінгі кенет түйілу кейде құлауға әкелген."];
const summary:T=["Постоянная совместная активность противоположных мышц при сохранной силе совместима с нарушением тормозного управления моторной сетью; точное звено не измерено.","Continuous activation of opposing muscles despite preserved strength fits disturbed inhibitory motor control, but does not identify the exact circuit defect.","Күш сақталғандағы қарама-қарсы бұлшықеттердің үздіксіз белсенділігі қимылдың тежегіш басқаруы бұзылуына сай, бірақ нақты тізбек анықталмаған."];
const source={"title":"Jung et al. (2014), case 1 · PMC4051723","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4051723/"};
const rows:R[]=[
 [
  "history",
  [
   "Постоянное и внезапное",
   "Persistent and episodic symptoms",
   "Тұрақты және ұстамалы белгілер"
  ],
  [
   "Помимо постоянных болей и скованности были отдельные внезапные эпизоды спазмов и падений.",
   "Alongside persistent pain and stiffness, there were distinct episodes of spasms and falls.",
   "Тұрақты ауырсыну мен сіресуден бөлек түйілу және құлау эпизодтары болған."
  ],
  [
   "Как распределить жалобы по времени?",
   "How should the symptoms be timed?",
   "Шағымдарды уақыт бойынша қалай бөлеміз?"
  ],
  [
   "Фоновый тонус и краткий ответ на стимул могут изменяться отдельно.",
   "Background tone and a brief stimulus-linked response can vary independently.",
   "Фондық тонус пен қысқа стимулдық жауап бөлек өзгере алады."
  ],
  0,
  [
   [
    "o1",
    [
     "Сохранить фоновую скованность и приступы отдельно",
     "Keep baseline stiffness and spasms distinct",
     "Фондық сіресу мен түйілуді бөлек сақтау"
    ],
    [
     "Это отражает два масштаба времени.",
     "This reflects two timescales.",
     "Бұл екі уақыт ауқымын көрсетеді."
    ],
    [
     "Постоянная активность сети может сочетаться с кратким усилением выхода.",
     "Sustained network activity can coexist with brief surges of output.",
     "Тұрақты желі белсенділігі қысқа шығыс күшеюімен қатар болуы мүмкін."
    ]
   ],
   [
    "o2",
    [
     "Назвать жалобы секундной слабостью",
     "Record only momentary weakness",
     "Тек сәттік әлсіздік деп жазу"
    ],
    [
     "Описаны и длительные симптомы.",
     "Persistent symptoms are also documented.",
     "Ұзақ белгілер де тіркелген."
    ],
    [
     "Скованность не равнозначна уменьшению силы.",
     "Stiffness and reduced strength are not the same.",
     "Сіресу күштің төмендеуіне тең емес."
    ]
   ],
   [
    "o3",
    [
     "Считать падения доказательством обморока",
     "Treat falls as proof of fainting",
     "Құлауды естен танудың дәлелі деу"
    ],
    [
     "В описании падения связаны со спазмами.",
     "Falls are linked to spasms in the report.",
     "Жазбада құлау түйілумен байланысты."
    ],
    [
     "Физическая потеря опоры не устанавливает потерю сознания.",
     "Loss of physical support does not establish loss of consciousness.",
     "Тіректі жоғалту естен тануды дәлелдемейді."
    ]
   ]
  ]
 ],
 [
  "exam",
  [
   "Тонус, рефлексы, сила",
   "Tone, reflexes and force",
   "Тонус, рефлекс және күш"
  ],
  [
   "Выявлены общая ригидность и оживлённые рефлексы рук и ног; сила и чувствительность сохранены.",
   "Generalized rigidity and brisk limb reflexes were recorded, with preserved strength and sensation.",
   "Жалпы сіресу және аяқ-қол рефлекстерінің күшеюі тіркелген; күш пен сезім сақталған."
  ],
  [
   "Как объяснить трудную ходьбу при сохранной силе?",
   "How can gait be difficult despite preserved force?",
   "Күш сақталса да жүру неге қиын?"
  ],
  [
   "Движение зависит от правильного включения и выключения мышц, не только от силы.",
   "Movement requires timed recruitment and release, not only force.",
   "Қимыл тек күшті емес, бұлшықетті дер кезінде қосып өшіруді қажет етеді."
  ],
  1,
  [
   [
    "o1",
    [
     "Мышцы не способны развить силу",
     "Muscles cannot generate force",
     "Бұлшықет күш түзе алмайды"
    ],
    [
     "Это противоречит оценке силы.",
     "That conflicts with strength findings.",
     "Бұл күш дерегіне қайшы."
    ],
    [
     "Максимальная сила и гибкость движения измеряют разное.",
     "Maximum force and movement flexibility differ.",
     "Жоғарғы күш пен қимыл икемділігі бөлек."
    ]
   ],
   [
    "o2",
    [
     "Избыточный тонус может мешать согласованию мышц",
     "Excess tone can obstruct coordinated recruitment",
     "Артық тонус бұлшықет үйлесіміне кедергі келтіреді"
    ],
    [
     "Такой ответ согласуется с осмотром.",
     "This fits the examination.",
     "Бұл тексеруге сәйкес."
    ],
    [
     "Избыточная совместная активность увеличивает сопротивление движению.",
     "Excess coactivation increases resistance to movement.",
     "Артық қатар белсенділік қимыл кедергісін арттырады."
    ]
   ],
   [
    "o3",
    [
     "Утрачены все сенсорные входы",
     "All sensory input is absent",
     "Барлық сезімдік кіріс жоғалған"
    ],
    [
     "Чувствительность была сохранена.",
     "Sensation was preserved.",
     "Сезімталдық сақталған."
    ],
    [
     "Сенсорное выпадение не следует из моторной ригидности.",
     "Sensory loss does not follow from motor rigidity.",
     "Қимыл сіресуінен сезім жоғалды деген қорытынды шықпайды."
    ]
   ]
  ]
 ],
 [
  "emg",
  [
   "Электрическая картина",
   "Electrical pattern",
   "Электрлік көрініс"
  ],
  [
   "ЭМГ показала постоянную активность двигательных единиц у агониста и антагониста.",
   "EMG captured continuous motor unit activity in agonist and antagonist muscles.",
   "ЭМГ агонист пен антагонисттің қимыл бірліктерінде үздіксіз белсенділік көрсеткен."
  ],
  [
   "Как это связано со скованностью?",
   "How does this relate to stiffness?",
   "Бұл сіресуге қалай байланысты?"
  ],
  [
   "Противоположные силы могут увеличить жёсткость, не увеличивая полезное движение.",
   "Opposing forces can increase stiffness without producing useful movement.",
   "Қарама-қарсы күш қимыл қоспай-ақ қаттылықты арттыра алады."
  ],
  2,
  [
   [
    "o1",
    [
     "ЭМГ показывает молчание обеих мышц",
     "EMG shows silence in both muscles",
     "ЭМГ екі бұлшықеттің тыныштығын көрсетеді"
    ],
    [
     "Записана длительная активность.",
     "Ongoing activity was recorded.",
     "Ұзақ белсенділік тіркелген."
    ],
    [
     "Электрическая активность и механическая неподвижность могут сосуществовать.",
     "Electrical activity can coexist with little movement.",
     "Электрлік белсенділік қимылдың аздығымен қатар болуы мүмкін."
    ]
   ],
   [
    "o2",
    [
     "Активирован только агонист",
     "Only the agonist is active",
     "Тек агонист белсенді"
    ],
    [
     "Активны оба направления.",
     "Both sets of muscles were active.",
     "Екі бұлшықет тобы да белсенді болған."
    ],
    [
     "Для плавного хода обычно нужна координированная смена их вклада.",
     "Smooth movement normally requires coordinated changes in their relative contributions.",
     "Тегіс қимылға екі топ үлесінің үйлесімді өзгеруі қажет."
    ]
   ],
   [
    "o3",
    [
     "Сохранённая активность обеих мышц поддерживает гипотезу коактивации",
     "Both active groups support a coactivation explanation",
     "Екі топтың белсенділігі қатар белсендіруді қолдайды"
    ],
    [
     "Эта запись согласуется с сопротивлением движению.",
     "The finding fits increased movement resistance.",
     "Дерек қимыл кедергісінің артуына сай."
    ],
    [
     "Недостаточное отпускание антагониста может ограничить движение при нормальной силе.",
     "Failure to release the antagonist can limit movement despite normal force.",
     "Антагонист босаңсымаса, күш қалыпты болса да қимыл шектеледі."
    ]
   ]
  ]
 ],
 [
  "image",
  [
   "Что не видно на снимке",
   "What imaging does not show",
   "Бейнеде көрінбейтін нәрсе"
  ],
  [
   "МРТ мозга и шейно-грудного отдела позвоночника описана как нормальная.",
   "Brain and cervical-thoracic MRI findings were reported normal.",
   "Ми және мойын-кеуде бөлімінің МРТ-сы қалыпты деп сипатталған."
  ],
  [
   "Как сочетать нормальную МРТ и патологическую ЭМГ?",
   "How can normal MRI and abnormal EMG coexist?",
   "Қалыпты МРТ мен өзгерген ЭМГ қалай қатар болады?"
  ],
  [
   "Функциональная ошибка управления не обязательно сопровождается видимым структурным дефектом.",
   "Functional motor dysregulation need not produce a visible structural lesion.",
   "Қимыл басқаруының бұзылысы көрінетін құрылымдық ақау бермеуі мүмкін."
  ],
  0,
  [
   [
    "o1",
    [
     "Методы оценивают разные уровни",
     "The methods assess different levels",
     "Әдістер әртүрлі деңгейді бағалайды"
    ],
    [
     "ЭМГ остаётся информативной.",
     "The EMG remains informative.",
     "ЭМГ әлі ақпарат береді."
    ],
    [
     "Структурная визуализация не отражает текущий разряд каждой моторной единицы.",
     "Structural imaging does not record current motor unit firing.",
     "Құрылымдық бейнелеу қимыл бірлігі разрядын тіркемейді."
    ]
   ],
   [
    "o2",
    [
     "Нормальная МРТ делает ЭМГ невозможной",
     "Normal MRI makes the EMG findings impossible",
     "Қалыпты МРТ ЭМГ дерегін мүмкін емес етеді"
    ],
    [
     "Между записями нет такого противоречия.",
     "The records are not contradictory in that way.",
     "Жазбалар бұлай қайшы келмейді."
    ],
    [
     "Тормозная передача может нарушаться без изменения формы ткани.",
     "Inhibitory transmission can change without altering tissue shape.",
     "Тежегіш өткізу тін пішіні өзгермей бұзылуы мүмкін."
    ]
   ],
   [
    "o3",
    [
     "МРТ напрямую подтвердила мышечные разряды",
     "MRI directly confirmed muscle discharges",
     "МРТ бұлшықет разрядын тікелей растады"
    ],
    [
     "Разряды зарегистрированы другим методом.",
     "Discharges were recorded by a different method.",
     "Разрядтар басқа әдіспен тіркелген."
    ],
    [
     "Электрическую и анатомическую записи нельзя подменять.",
     "Electrical and anatomical records are not interchangeable.",
     "Электрлік пен анатомиялық жазбалар бір-бірін алмастырмайды."
    ]
   ]
  ]
 ],
 [
  "marker",
  [
   "Маркер и механизм",
   "Marker and mechanism",
   "Маркер мен механизм"
  ],
  [
   "Антитела к GAD повышены: 93,57 Ед/мл.",
   "Anti-GAD antibodies were elevated at 93.57 U/mL.",
   "GAD антиденелері жоғары: 93,57 бірлік/мл."
  ],
  [
   "Как связать это с гипотезой торможения?",
   "How can this relate to the inhibition hypothesis?",
   "Мұны тежелу болжамымен қалай байланыстырамыз?"
  ],
  [
   "GAD участвует в образовании тормозного медиатора ГАМК.",
   "GAD participates in synthesis of the inhibitory transmitter GABA.",
   "GAD тежегіш медиатор ГАМҚ түзілуіне қатысады."
  ],
  1,
  [
   [
    "o1",
    [
     "Число напрямую показывает уровень ГАМК в каждом синапсе",
     "The value directly reports GABA at every synapse",
     "Сан әр синапстағы ГАМҚ-ны тікелей көрсетеді"
    ],
    [
     "Измерены антитела, не медиатор.",
     "Antibodies, not transmitter, were measured.",
     "Медиатор емес, антидене өлшенген."
    ],
    [
     "Показатель крови не заменяет локальную синаптическую запись.",
     "A blood marker cannot replace local synaptic recording.",
     "Қан маркері жергілікті синапстық жазбаны алмастырмайды."
    ]
   ],
   [
    "o2",
    [
     "Маркер поддерживает связь с тормозной системой, но не картирует её",
     "The marker supports an inhibitory association without mapping the circuit",
     "Маркер тежегіш жүйе байланысын қолдайды, бірақ тізбекті көрсетпейді"
    ],
    [
     "Это согласуется с клинической и электрической картиной.",
     "This fits the clinical and electrical findings.",
     "Бұл клиникалық және электрлік дерекке сәйкес."
    ],
    [
     "Ослабление торможения — возможное объяснение избыточной активности сети.",
     "Reduced inhibition can explain excessive network activity.",
     "Тежелудің әлсіреуі артық желі белсенділігін түсіндіруі мүмкін."
    ]
   ],
   [
    "o3",
    [
     "Число доказывает первичное поражение сустава",
     "The value proves primary joint injury",
     "Сан бастапқы буын зақымын дәлелдейді"
    ],
    [
     "Это не показатель состояния суставов.",
     "It is not a joint measurement.",
     "Бұл буын өлшемі емес."
    ],
    [
     "Иммунный маркер связан с нервной передачей, а не с суставной механикой.",
     "The immune marker relates to neural signaling, not joint mechanics.",
     "Иммундық маркер буын механикасына емес, жүйкелік сигналға қатысты."
    ]
   ]
  ]
 ],
 [
  "limit",
  [
   "Итог встречи",
   "Encounter conclusion",
   "Кездесу қорытындысы"
  ],
  [
   "Сопоставьте историю падений, скованность, сохранность силы, ЭМГ и иммунный результат.",
   "Relate the falls, stiffness, preserved strength, EMG and immune finding.",
   "Құлауды, сіресуді, сақталған күшті, ЭМГ мен иммундық деректі салыстырыңыз."
  ],
  [
   "Как не сделать универсальный вывод о любой скованности?",
   "How can the conclusion avoid generalizing to all stiffness?",
   "Барлық сіресуге ортақ қорытындыны қалай жасамаймыз?"
  ],
  [
   "Несколько совпадающих признаков поддерживают механизм в данном случае.",
   "Convergent signs support a mechanism in this case.",
   "Бірнеше үйлесімді белгі осы жағдайдағы механизмді қолдайды."
  ],
  2,
  [
   [
    "o1",
    [
     "По одному спазму установить причину",
     "Identify the cause from one spasm",
     "Бір түйілуден себепті анықтау"
    ],
    [
     "Один феномен неспецифичен.",
     "One phenomenon is nonspecific.",
     "Бір құбылыс арнайы белгі емес."
    ],
    [
     "Спазмы возможны при разных изменениях возбудимости.",
     "Spasms can result from different excitability changes.",
     "Түйілу қозғыштықтың әртүрлі өзгерісінен болуы мүмкін."
    ]
   ],
   [
    "o2",
    [
     "Считать каждую мышцу полностью парализованной",
     "Call each muscle completely paralyzed",
     "Әр бұлшықет толық салданған деу"
    ],
    [
     "Сила была сохранена.",
     "Strength was preserved.",
     "Күш сақталған."
    ],
    [
     "Избыточная активность не равна невозможности активировать мышцу.",
     "Excessive activity is not inability to activate muscle.",
     "Артық белсенділік бұлшықетті белсендіре алмауға тең емес."
    ]
   ],
   [
    "o3",
    [
     "Рассмотреть нарушение тормозного контроля для этого сочетания",
     "Consider impaired inhibitory control for this pattern",
     "Осы үйлесімге тежегіш бақылау бұзылуын қарастыру"
    ],
    [
     "Учтены независимые сведения.",
     "Independent findings are combined.",
     "Тәуелсіз деректер біріктірілген."
    ],
    [
     "Коактивация объясняет механическое ограничение при сохранной способности развить силу.",
     "Coactivation explains limited motion despite preserved force generation.",
     "Қатар белсендіру күш сақталса да қимыл шектелуін түсіндіреді."
    ]
   ]
  ]
 ]
];
const documented=rows.map(r=>r[2]);
const adaptation:T=["Анонимизированные факты первичного сообщения. Развилки учебные и не добавляют результатов.","Anonymized findings from the primary report. Teaching branches add no findings.","Бастапқы мақаланың жеке дерексіз нәтижелері. Оқу тармақтары жаңа дерек қоспайды."];
