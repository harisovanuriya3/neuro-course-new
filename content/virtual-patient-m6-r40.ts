import type {Language} from "./course";
import type {VirtualPatientScenario,VirtualPatientStage} from "./virtual-patients";
export const m6R40Id="left-leg-jerks-r40";
type T=[string,string,string]; type O=[string,T,T,T]; type R=[string,T,T,T,T,number,[O,O,O]];
type P={kind:"published-case";citations:{title:string;href:string}[];documented:string[];adaptationNote:string};
export function m6R40(language:Language):VirtualPatientScenario & {provenance:P} {
 const i=language==="RU"?0:language==="EN"?1:2; const L=(x:T)=>x[i]; const id=m6R40Id;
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
const title:T=["Непроизвольные движения ноги","Involuntary leg movements","Аяқтың еріксіз қимылы"];
const opening:T=["У взрослой пациентки подёргивания левой ноги сначала возникали при движении, затем также при обычном прикосновении; со временем они мешали стоять и ходить.","An adult first noticed left leg jerks during movement. Later ordinary touch could also bring them on, and the jerks eventually interfered with standing and walking.","Ересек адам сол аяғының алғаш қимыл кезінде жұлқынғанын, кейін кәдімгі жанасуда да қайталанып, ақырында тұру мен жүруге кедергі келтіргенін байқаған."];
const summary:T=["Связь стимула, коркового предвестника и повторной моторной активности поддерживает гипервозбудимость или синхронизацию в корковой сети, не доказывая отдельный синаптический механизм.","Sensory input, a cortical precursor, and repeated motor output support cortical hyperexcitability or synchronization without establishing a specific synaptic mechanism.","Сезімдік кіріс, қыртыстық алғышарт және қайталама қимыл шығысы қыртыс желісінің жоғары қозғыштығы не синхрондалуын қолдайды, нақты синапс механизмін дәлелдемейді."];
const source={"title":"Ashby et al. (1999) · doi:10.1016/S1388-2457(99)00101-7","href":"https://doi.org/10.1016/S1388-2457(99)00101-7"};
const rows:R[]=[
 [
  "history",
  [
   "Обстоятельства движений",
   "When movements occurred",
   "Қимыл қай кезде болған"
  ],
  [
   "Сначала рывки возникали при попытке двигаться, позднее также при прикосновении.",
   "At first jerks accompanied attempted movement; later touch could also precede them.",
   "Алғашында жұлқыну қимылға талпынғанда, кейін жанасқанда да болған."
  ],
  [
   "Что это добавляет к анамнезу?",
   "What does the pattern add to the history?",
   "Бұл үлгі анамнезге нені қосады?"
  ],
  [
   "Разные виды входного сигнала могут приводить к одному нежелательному выходу.",
   "Different input signals can converge on one unwanted output.",
   "Әртүрлі кіріс сигналдары бір қажетсіз шығысқа тоғысуы мүмкін."
  ],
  0,
  [
   [
    "o1",
    [
     "Записать оба контекста рывков",
     "Record both contexts of the jerks",
     "Жұлқынудың екі контекстін жазу"
    ],
    [
     "Это сохраняет связь с движением и касанием.",
     "Both movement and touch context are retained.",
     "Қимыл мен жанасу байланысы сақталған."
    ],
    [
     "Моторная команда и сенсорный вход могут включать одну уязвимую сеть.",
     "Motor commands and sensory input can recruit the same vulnerable network.",
     "Қимыл командасы мен сезімдік кіріс бір осал желіні іске қоса алады."
    ]
   ],
   [
    "o2",
    [
     "Назвать рывок осознанной реакцией",
     "Treat the jerk as intentional movement",
     "Жұлқынуды әдейі жасалған қимыл деу"
    ],
    [
     "Движение было непроизвольным.",
     "The movement was involuntary.",
     "Қимыл еріксіз болған."
    ],
    [
     "Контекст произвольного движения не делает каждый следующий моторный ответ намеренным.",
     "A voluntary context does not make each subsequent motor output intentional.",
     "Ерікті контекст одан кейінгі әр қимылды әдейі етпейді."
    ]
   ],
   [
    "o3",
    [
     "Считать ни одно событие связанным с внешним входом",
     "Assume no event was linked to external input",
     "Еш оқиға сыртқы кіріске байланысты емес деу"
    ],
    [
     "Жанасание было одним из контекстов.",
     "Touch was one documented context.",
     "Жанасу тіркелген контекстің бірі."
    ],
    [
     "Афферентный вход может инициировать двигательный ответ.",
     "Afferent input can initiate motor output.",
     "Афференттік кіріс қимыл жауабын бастай алады."
    ]
   ]
  ]
 ],
 [
  "exam",
  [
   "Непроизвольный выход",
   "Involuntary motor output",
   "Еріксіз қимыл шығысы"
  ],
  [
   "При осмотре видны рывки левой стопы, колена и бедра; сила, тонус и координация рук и правой ноги нормальны.",
   "Examination showed jerks involving the left foot, knee and hip; strength, tone and coordination in the arms and right leg were normal.",
   "Тексеруде сол табан, тізе және жамбас жұлқынған; қолдар мен оң аяқтың күші, тонусы және үйлесімі қалыпты."
  ],
  [
   "Как описать охват явления?",
   "How should the scope of the movements be described?",
   "Қимылдың ауқымы қалай сипатталады?"
  ],
  [
   "Распределение по соседним группам мышц не равно генерализованному моторному нарушению.",
   "Distribution across neighboring muscles does not imply generalized dysfunction.",
   "Көрші бұлшықет топтарына таралу жалпы қимыл бұзылысына тең емес."
  ],
  1,
  [
   [
    "o1",
    [
     "Записать одинаковые рывки всех конечностей",
     "Record identical jerks in all limbs",
     "Барлық аяқ-қол бірдей жұлқынады деу"
    ],
    [
     "Такого распределения не отмечено.",
     "That distribution was not observed.",
     "Мұндай таралу байқалмаған."
    ],
    [
     "Сегмент очага и моторное представительство ограничивают клинический выход.",
     "Focal circuitry and motor representation can limit the output distribution.",
     "Ошақты тізбек пен қимыл көрінісі шығыс таралуын шектей алады."
    ]
   ],
   [
    "o2",
    [
     "Сохранить односторонний профиль с несколькими мышечными группами",
     "Record a unilateral pattern spanning several muscle groups",
     "Бірнеше бұлшықет топтарындағы біржақты көріністі жазу"
    ],
    [
     "Это согласуется с осмотром.",
     "This matches the examination.",
     "Бұл тексеруге сәйкес."
    ],
    [
     "Одно сетевое событие может иметь выход на несколько мышц одной ноги.",
     "A single network event can recruit several muscles in one leg.",
     "Бір желілік оқиға бір аяқтың бірнеше бұлшықетін қоса алады."
    ]
   ],
   [
    "o3",
    [
     "Считать это одним изолированным сокращением пальца",
     "Limit the finding to one toe muscle",
     "Құбылысты бір саусақ бұлшықетімен шектеу"
    ],
    [
     "В движении участвовали и проксимальные отделы.",
     "Proximal segments also moved.",
     "Проксималды бөліктер де қозғалған."
    ],
    [
     "Наблюдаемое распределение шире одного эффектора.",
     "The recorded distribution exceeds a single effector.",
     "Тіркелген таралу бір атқарушыдан кең."
    ]
   ]
  ]
 ],
 [
  "precursor",
  [
   "Сигнал до движения",
   "Signal before movement",
   "Қимыл алдындағы сигнал"
  ],
  [
   "В усреднённой записи спонтанным рывкам предшествовал корковый потенциал в области предполагаемого моторного представительства.",
   "Averaged recordings showed a cortical potential before spontaneous jerks in the presumed motor representation.",
   "Орташаланған жазбада өздігінен болған жұлқынудан бұрын болжамды қимыл аймағында қыртыстық потенциал көрінген."
  ],
  [
   "Почему порядок событий важен?",
   "Why does their order matter?",
   "Оқиға реті неге маңызды?"
  ],
  [
   "Предшествующий потенциал не может быть обратной связью от движения, ещё не начавшегося.",
   "A precursor cannot represent feedback from movement that has not yet begun.",
   "Алдыңғы потенциал әлі басталмаған қимылдың кері байланысы бола алмайды."
  ],
  2,
  [
   [
    "o1",
    [
     "Кора получила обратный сигнал только после рывка",
     "Cortex received only feedback following the jerk",
     "Қыртыс жұлқынудан кейін ғана кері сигнал алған"
    ],
    [
     "Сигнал обнаружен раньше движения.",
     "The signal preceded the movement.",
     "Сигнал қимылдан бұрын болған."
    ],
    [
     "Временная последовательность против простой версии обратной связи.",
     "The temporal order argues against simple movement feedback.",
     "Уақыт реті тек қимыл кері байланысы деген түсіндірмеге қарсы."
    ]
   ],
   [
    "o2",
    [
     "Временная связь доказывает конкретный тип интернейрона",
     "Timing proves a particular interneuron type",
     "Уақыт реті интернейронның нақты түрін дәлелдейді"
    ],
    [
     "Тип клетки не измеряли.",
     "Cell type was not measured.",
     "Жасуша түрі өлшенбеген."
    ],
    [
     "Групповой потенциал не идентифицирует отдельные нейроны.",
     "A population potential does not identify individual neurons.",
     "Топтық потенциал жеке нейрондарды анықтамайды."
    ]
   ],
   [
    "o3",
    [
     "Предшествующая корковая активность поддерживает ведущую роль коры",
     "A cortical precursor supports cortical involvement upstream",
     "Қыртыстық алғышарт қыртыстың алдыңғы рөлін қолдайды"
    ],
    [
     "Эта связь ограничена записью.",
     "This association is bounded by the recording.",
     "Бұл байланыс жазбамен шектелген."
    ],
    [
     "Совпадение времени и моторной области усиливает гипотезу коркового выхода.",
     "Timing plus motor location strengthens a cortical output hypothesis.",
     "Уақыт пен қимыл аймағының үйлесуі қыртыстық шығыс болжамын күшейтеді."
    ]
   ]
  ]
 ],
 [
  "sequence",
  [
   "Последовательность после входа",
   "Sequence after input",
   "Кірістен кейінгі тізбек"
  ],
  [
   "Перед более крупным потенциалом в предполагаемой моторной зоне регистрировался более ранний сигнал сзади, в предполагаемой сенсорной зоне.",
   "A posterior presumed sensory signal preceded a larger potential in the putative motor region.",
   "Артқы болжамды сезім аймағындағы ерте сигнал болжамды қимыл аймағындағы үлкен потенциалдан бұрын тіркелген."
  ],
  [
   "Как интерпретировать два уровня записи?",
   "How should the two recording sites be related?",
   "Жазбаның екі орнын қалай байланыстырамыз?"
  ],
  [
   "Очередность совместима с сенсорно-моторной передачей, не доказывая единственную прямую связь.",
   "The sequence fits sensory-to-motor transfer without proving one direct connection.",
   "Реттілік сезімнен қимылға беруге сай, бірақ жалғыз тікелей байланысты дәлелдемейді."
  ],
  0,
  [
   [
    "o1",
    [
     "Сенсорная активность предшествует моторному усилению",
     "Sensory activity precedes motor amplification",
     "Сезім белсенділігі қимыл күшеюінен бұрын"
    ],
    [
     "Это сохраняет обе части записи.",
     "This preserves both stages of the recording.",
     "Жазбаның екі кезеңі сақталған."
    ],
    [
     "Ответ сети преобразует вход, а не копирует его по амплитуде.",
     "A network response transforms rather than simply copies input amplitude.",
     "Желі кіріс амплитудасын көшірмей, оны түрлендіреді."
    ]
   ],
   [
    "o2",
    [
     "Обе записи — одна и та же мышечная волна",
     "Both recordings are the same muscle wave",
     "Екі жазба бір бұлшықет толқыны"
    ],
    [
     "Записи сделаны из разных корковых областей.",
     "The signals were recorded in different cortical regions.",
     "Сигналдар қыртыстың бөлек аймағында тіркелген."
    ],
    [
     "Источник электрического сигнала важен для интерпретации.",
     "Electrical signal source matters to interpretation.",
     "Электр сигнал көзі түсіндіруге маңызды."
    ]
   ],
   [
    "o3",
    [
     "Моторный сигнал был первым",
     "Motor activity was recorded first",
     "Алдымен қимыл сигналы тіркелген"
    ],
    [
     "Последовательность обратная.",
     "The order is the reverse.",
     "Реті керісінше."
    ],
    [
     "Порядок измерений ограничивает направление гипотезы.",
     "Temporal order constrains proposed direction of influence.",
     "Уақыт реті әсердің болжамды бағытын шектейді."
    ]
   ]
  ]
 ],
 [
  "threshold",
  [
   "Сторона и порог",
   "Side and threshold",
   "Жақ пен табалдырық"
  ],
  [
   "Порог вызванного моторного ответа был ниже на стороне поражённой ноги.",
   "Motor evoked response threshold was lower for the affected leg.",
   "Шақырылған қимыл жауабының табалдырығы зақымдалған аяқта төмен болған."
  ],
  [
   "Как читать меньший порог?",
   "How should the lower threshold be interpreted?",
   "Төмен табалдырықты қалай түсіндіреміз?"
  ],
  [
   "Меньший порог совместим с более лёгким запуском ответа в исследованных условиях.",
   "Lower threshold fits easier recruitment in the recorded conditions.",
   "Төмен табалдырық жазылған жағдайда жауап оңай басталатынына сай."
  ],
  1,
  [
   [
    "o1",
    [
     "Ответ труднее вызвать",
     "The response is harder to elicit",
     "Жауапты шақыру қиынырақ"
    ],
    [
     "Это обратное толкование.",
     "That reverses the interpretation.",
     "Бұл кері түсіндіру."
    ],
    [
     "Более высокий, а не низкий порог означал бы большую потребность во входе.",
     "A higher, not lower, threshold would require more input.",
     "Көбірек кірісті төмен емес, жоғары табалдырық қажет етеді."
    ]
   ],
   [
    "o2",
    [
     "Результат согласуется с повышенной моторной возбудимостью",
     "The result fits increased motor excitability",
     "Нәтиже жоғары қимыл қозғыштығына сәйкес"
    ],
    [
     "Это независимое наблюдение.",
     "This is an independent finding.",
     "Бұл тәуелсіз дерек."
    ],
    [
     "Более лёгкое включение выхода может сопровождать непроизвольные рывки.",
     "Easier recruitment can accompany involuntary jerks.",
     "Шығыстың оңай қосылуы еріксіз жұлқынумен қатар болуы мүмкін."
    ]
   ],
   [
    "o3",
    [
     "Порог измерил силу произвольного сокращения",
     "The threshold measured voluntary force",
     "Табалдырық ерікті жиырылу күшін өлшеді"
    ],
    [
     "Порог относится к возникновению ответа.",
     "Threshold concerns response onset.",
     "Табалдырық жауаптың басталуына қатысты."
    ],
    [
     "Сила сокращения и необходимый вход не равнозначны.",
     "Force and input required are different properties.",
     "Күш пен қажет кіріс бөлек қасиеттер."
    ]
   ]
  ]
 ],
 [
  "limit",
  [
   "Итог наблюдения",
   "Overall conclusion",
   "Бақылау қорытындысы"
  ],
  [
   "Клиника, корковый предвестник, последовательность сигналов и снижение порога документированы у одного человека.",
   "Clinical signs, a cortical precursor, signal order and lower threshold were documented in one person.",
   "Клиника, қыртыстық алғышарт, сигнал реті және төмен табалдырық бір адамда тіркелген."
  ],
  [
   "Как описать механизм, не обобщая все рывки?",
   "How should the mechanism be described without generalizing to all jerks?",
   "Барлық жұлқынуды жалпыламай механизмді қалай сипаттаймыз?"
  ],
  [
   "Независимые записи согласуются с корковым усилением или синхронизацией у данного человека.",
   "Independent records fit cortical amplification or synchronization in this person.",
   "Тәуелсіз жазбалар осы адамдағы қыртыстық күшею не синхрондалуға сәйкес."
  ],
  2,
  [
   [
    "o1",
    [
     "Любые подёргивания ноги возникают в коре",
     "All leg jerks arise in cortex",
     "Аяқтың барлық жұлқынуы қыртыстан шығады"
    ],
    [
     "Случай не охватывает все причины.",
     "One case does not cover all causes.",
     "Бір жағдай барлық себепті қамтымайды."
    ],
    [
     "Рывки могут происходить при разных уровнях нарушения.",
     "Jerks can emerge from different levels of the motor system.",
     "Жұлқыну қимыл жүйесінің әр деңгейіндегі бұзылыстан болуы мүмкін."
    ]
   ],
   [
    "o2",
    [
     "Считать точный медиатор напрямую измеренным",
     "Claim the precise transmitter was directly measured",
     "Медиатор тікелей өлшенді деу"
    ],
    [
     "Медиатор не измерялся.",
     "No transmitter was directly measured.",
     "Медиатор тікелей өлшенбеген."
    ],
    [
     "Электрофизиология характеризует функцию сети, не определяя молекулу.",
     "Electrophysiology describes network function without naming a molecule.",
     "Электрофизиология нақты молекуланы атамай желі қызметін сипаттайды."
    ]
   ],
   [
    "o3",
    [
     "Ограничить вывод ролью корковой сети в этом случае",
     "Limit the conclusion to cortical involvement in this case",
     "Қорытындыны осы жағдайдағы қыртыс желісімен шектеу"
    ],
    [
     "Объединены данные без универсального правила.",
     "Evidence is integrated without creating a general rule.",
     "Деректер жалпы ереже жасамай біріктірілген."
    ],
    [
     "Гипервозбудимость и синхронизация остаются правдоподобными объяснениями, а не напрямую измеренными синапсами.",
     "Hyperexcitability and synchronization remain plausible explanations, not identified synapses.",
     "Жоғары қозғыштық пен синхрондалу ықтимал түсіндірмелер, анықталған синапстар емес."
    ]
   ]
  ]
 ]
];
const documented=rows.map(r=>r[2]);
const adaptation:T=["Анонимизированные факты первичного сообщения. Развилки учебные и не добавляют результатов.","Anonymized findings from the primary report. Teaching branches add no findings.","Бастапқы мақаланың жеке дерексіз нәтижелері. Оқу тармақтары жаңа дерек қоспайды."];
