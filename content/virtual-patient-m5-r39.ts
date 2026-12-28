import type {Language} from "./course";
import type {VirtualPatientScenario,VirtualPatientStage} from "./virtual-patients";
export const m5R39Id="weakness-and-dry-mouth-r39";
type T=[string,string,string]; type O=[string,T,T,T]; type R=[string,T,T,T,T,number,[O,O,O]];
type P={kind:"published-case";citations:{title:string;href:string}[];documented:string[];adaptationNote:string};
export function m5R39(language:Language):VirtualPatientScenario & {provenance:P} {
 const i=language==="RU"?0:language==="EN"?1:2; const L=(x:T)=>x[i]; const id=m5R39Id;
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
const title:T=["Слабость и сухость","Weakness and dryness","Әлсіздік пен құрғақтық"];
const opening:T=["Взрослый за два месяца заметил нарастающую слабость в плечах и бёдрах, сухость во рту и глазах. Рассмотрите, какие наблюдения относятся к одному или разным звеньям функции.","Over two months an adult developed progressive proximal limb weakness, a dry mouth, and dry eyes. Review which observations reflect related or separate functions.","Ересек адам екі ай ішінде иық пен сан аймағындағы әлсіздіктің күшейгенін, ауыз бен көздің құрғағанын байқаған. Деректердің қандай қызметке қатысты екенін салыстырыңыз."];
const summary:T=["Проксимальная слабость, арефлексия и зависимый от активности мышечный ответ поддерживают нарушение пресинаптического высвобождения медиатора; мишень антител прямо не измерена.","Proximal weakness, areflexia, and an activity-dependent muscle response support impaired presynaptic release; the suspected antibody target was not directly measured in this case.","Проксималды әлсіздік, арефлексия мен белсенділікке тәуелді бұлшықет жауабы пресинапстық медиатор бөлінуінің бұзылуын қолдайды; ықтимал антидене нысанасы тікелей өлшенбеген."];
const source={"title":"Lee et al. (2012) · PMC3540291","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3540291/"};
const rows:R[]=[
 [
  "history",
  [
   "Группа жалоб",
   "Symptom grouping",
   "Шағымдар тобы"
  ],
  [
   "Слабость конечностей нарастала, при этом отмечалась сухость слизистых.",
   "Limb weakness progressed alongside dryness symptoms.",
   "Аяқ-қол әлсіздігі күшейіп, шырышты қабық құрғаған."
  ],
  [
   "Что полезно оставить в истории?",
   "What belongs in the history?",
   "Анамнезде нені сақтау пайдалы?"
  ],
  [
   "Сила скелетной мышцы и секреция желез отражают разные выходы.",
   "Skeletal force and gland secretion represent different outputs.",
   "Қаңқа бұлшықет күші мен без секрециясы бөлек шығыстар."
  ],
  0,
  [
   [
    "o1",
    [
     "Сохранить оба компонента",
     "Keep both components",
     "Екі бөлікті де сақтау"
    ],
    [
     "Слабость и сухость учтены.",
     "Both weakness and dryness are retained.",
     "Әлсіздік пен құрғақтық ескерілді."
    ],
    [
     "Сопоставление моторного и автономного профиля расширяет объяснение синаптической передачи.",
     "Comparing motor and autonomic findings broadens the account of synaptic transmission.",
     "Қимыл мен автономдық деректерді салыстыру синапстық өткізуді түсіндіруді кеңейтеді."
    ]
   ],
   [
    "o2",
    [
     "Записать только глазные симптомы",
     "Document eye symptoms only",
     "Тек көз белгісін жазу"
    ],
    [
     "Слабость конечностей при этом потеряется.",
     "Limb weakness would be lost.",
     "Аяқ-қол әлсіздігі түсіп қалады."
    ],
    [
     "Локальная жалоба не описывает распределение силы.",
     "A local symptom does not capture strength distribution.",
     "Жергілікті шағым күштің таралуын көрсетпейді."
    ]
   ],
   [
    "o3",
    [
     "Считать сухость измерением силы",
     "Treat dryness as a force measure",
     "Құрғақтықты күш өлшемі деу"
    ],
    [
     "Это разные жалобы.",
     "These are distinct symptoms.",
     "Бұл бөлек шағымдар."
    ],
    [
     "Секреторный ответ не измеряет работу скелетной мышцы.",
     "Secretory output is not a measure of skeletal muscle function.",
     "Секреторлық шығыс қаңқа бұлшықетінің қызметін өлшемейді."
    ]
   ]
  ]
 ],
 [
  "exam",
  [
   "Осмотр конечностей",
   "Limb examination",
   "Аяқ-қол тексеруі"
  ],
  [
   "Проксимальная сила была снижена; глубокие сухожильные рефлексы не вызывались.",
   "Proximal weakness and absent deep tendon reflexes were documented.",
   "Проксималды әлсіздік және терең сіңір рефлекстерінің болмауы тіркелген."
  ],
  [
   "Как связаны сила и рефлекторный ответ?",
   "How do strength and reflex findings relate?",
   "Күш пен рефлекс нәтижесі қалай байланысты?"
  ],
  [
   "Рефлекторное сокращение использует то же нервно-мышечное звено, что и произвольная активация.",
   "Reflex contraction uses the same neuromuscular junction as voluntary activation.",
   "Рефлекстік жиырылу ерікті белсендірумен бір жүйке-бұлшықет түйіспесін пайдаланады."
  ],
  1,
  [
   [
    "o1",
    [
     "Арефлексия доказывает отсутствие всех кожных ощущений",
     "Areflexia proves loss of all skin sensation",
     "Арефлексия тері сезімі түгел жоғалғанын дәлелдейді"
    ],
    [
     "Кожные ощущения этим не измеряли.",
     "Skin sensation was not measured by this finding.",
     "Бұл тері сезімін өлшемеген."
    ],
    [
     "Рефлекторный выход и осознанная чувствительность не совпадают.",
     "Reflex output and conscious sensation are distinct.",
     "Рефлекс шығысы мен саналы сезім бөлек."
    ]
   ],
   [
    "o2",
    [
     "Отметить нарушение двух видов моторного выхода",
     "Record impairment in two forms of motor output",
     "Қимыл шығысының екі түрі бұзылғанын белгілеу"
    ],
    [
     "Сохранены и слабость, и арефлексия.",
     "Weakness and areflexia are both retained.",
     "Әлсіздік те, арефлексия да сақталған."
    ],
    [
     "Неэффективная передача к мышце ухудшает произвольный и рефлекторный ответ.",
     "Poor transmission to muscle can reduce voluntary and reflex responses.",
     "Бұлшықетке нашар өткізу ерікті және рефлекстік жауапты азайта алады."
    ]
   ],
   [
    "o3",
    [
     "Считать усилие при осмотре нормальным",
     "Record normal proximal force",
     "Проксималды күшті қалыпты деу"
    ],
    [
     "Сила была снижена.",
     "Force was reduced.",
     "Күш төмен болған."
    ],
    [
     "Выраженность рефлекса не отменяет отдельную оценку силы.",
     "Reflex grade does not override measured force.",
     "Рефлекс бағасы күш өлшемін алмастырмайды."
    ]
   ]
  ]
 ],
 [
  "electrical",
  [
   "Мышечный ответ",
   "Muscle response",
   "Бұлшықет жауабы"
  ],
  [
   "В опубликованной записи исходный мышечный ответ был мал, а в условиях повторной активации значительно возрастал.",
   "The published trace showed a small baseline muscle response and marked augmentation under repeated activation.",
   "Жарияланған жазбада бастапқы бұлшықет жауабы кіші, қайталама белсендіру жағдайында едәуір өскен."
  ],
  [
   "Почему важен рост ответа?",
   "Why is augmentation informative?",
   "Жауаптың өсуі неге маңызды?"
  ],
  [
   "Быстрый рост после активности совместим с увеличением высвобождения медиатора на пресинаптической стороне.",
   "Rapid activity-dependent augmentation fits increased presynaptic transmitter release.",
   "Белсенділіктен кейін тез өсу пресинапстық медиатор бөлінуінің артуына сай."
  ],
  2,
  [
   [
    "o1",
    [
     "Рост означает структурный ремонт мышцы",
     "Augmentation means structural muscle repair",
     "Өсу бұлшықеттің құрылымдық жөнделуін білдіреді"
    ],
    [
     "Такой вывод по записи невозможен.",
     "The trace cannot show structural repair.",
     "Жазба құрылымдық жөнделуді көрсете алмайды."
    ],
    [
     "Синаптическая эффективность меняется быстрее структуры мышечной ткани.",
     "Synaptic efficacy can change faster than muscle structure.",
     "Синапс тиімділігі бұлшықет құрылымынан жылдам өзгереді."
    ]
   ],
   [
    "o2",
    [
     "Малый исходный ответ доказал полный блок",
     "A small baseline proves complete block",
     "Кіші бастапқы жауап толық бөгелуді дәлелдейді"
    ],
    [
     "Ответ не отсутствовал.",
     "The response was not absent.",
     "Жауап мүлде жоғалмаған."
    ],
    [
     "При частичной ненадёжности часть волокон всё ещё активируется.",
     "With partial failure, some fibers still respond.",
     "Ішінара бұзылыста кей талшықтар жауап береді."
    ]
   ],
   [
    "o3",
    [
     "Динамика поддерживает активностно-зависимую передачу",
     "The change supports activity-dependent transmission",
     "Өзгеріс белсенділікке тәуелді өткізуді қолдайды"
    ],
    [
     "Размер ответа зависит от состояния.",
     "The response depends on activation state.",
     "Жауап белсенділік күйіне тәуелді."
    ],
    [
     "Остаточный кальций в окончании может временно повысить вероятность высвобождения.",
     "Residual terminal calcium can transiently increase release probability.",
     "Терминалдағы қалдық кальций бөліну ықтималдығын уақытша арттыра алады."
    ]
   ]
  ]
 ],
 [
  "serum",
  [
   "Отдельный анализ",
   "Separate assay",
   "Бөлек талдау"
  ],
  [
   "На первом осмотре антитела к AChR были повышены. Антитела к потенциалзависимым кальциевым каналам в данном случае не измеряли.",
   "AChR antibodies were elevated initially. Voltage-gated calcium-channel antibodies were not measured in this case.",
   "Алғашқыда AChR антиденелері жоғары болған. Бұл жағдайда кернеуге тәуелді кальций арналарына антидене өлшенбеген."
  ],
  [
   "Как совместить анализ с электрофизиологией?",
   "How should the assays be reconciled with electrophysiology?",
   "Талдауды электрофизиологиямен қалай салыстырамыз?"
  ],
  [
   "Маркер и локализация функционального нарушения могут давать разные типы свидетельства.",
   "A marker and functional localization provide different kinds of evidence.",
   "Маркер мен қызметтік оқшаулау әртүрлі дәлел береді."
  ],
  0,
  [
   [
    "o1",
    [
     "Оставить функциональную картину и неопределённость маркера",
     "Record the functional pattern and uncertainty of the marker",
     "Қызметтік көрініс пен маркер белгісіздігін сақтау"
    ],
    [
     "Авторы не установили независимый постсинаптический синдром.",
     "The report did not establish a separate postsynaptic syndrome.",
     "Мақала жеке постсинапстық синдромды анықтамаған."
    ],
    [
     "Сывороточный результат сам по себе не объясняет характер усиления ответа.",
     "A serum result alone does not explain the augmentation pattern.",
     "Қан нәтижесі жауаптың күшею үлгісін өзі түсіндірмейді."
    ]
   ],
   [
    "o2",
    [
     "Назвать кальциевые антитела заведомо отрицательными",
     "Record calcium-channel antibodies as known negative",
     "Кальций арнасына антидене теріс деу"
    ],
    [
     "Такой анализ не выполнен.",
     "That assay was not performed.",
     "Бұл талдау орындалмаған."
    ],
    [
     "Отсутствие измерения не равно отрицательному результату.",
     "No measurement is not a negative result.",
     "Өлшеудің жоқтығы теріс нәтижеге тең емес."
    ]
   ],
   [
    "o3",
    [
     "Использовать AChR анализ как прямую запись высвобождения",
     "Use AChR assay as a direct release recording",
     "AChR талдауын тікелей медиатор жазбасы деу"
    ],
    [
     "Метод обнаруживает антитела.",
     "The assay detects antibodies.",
     "Талдау антиденені анықтайды."
    ],
    [
     "Выброс передатчика и концентрация антител — разные уровни.",
     "Transmitter release and antibody concentration are different levels.",
     "Медиатор бөлінуі мен антидене концентрациясы бөлек деңгейлер."
    ]
   ]
  ]
 ],
 [
  "context",
  [
   "Сопутствующая находка",
   "Associated finding",
   "Қатар анықталған дерек"
  ],
  [
   "В том же наблюдении подтверждён мелкоклеточный рак лёгкого.",
   "Small-cell lung cancer was confirmed in the same report.",
   "Осы бақылауда өкпенің ұсақ жасушалы обыры расталған."
  ],
  [
   "Что даёт сочетание находок?",
   "What does this co-occurrence add?",
   "Екі нәтиженің үйлесуі нені қосады?"
  ],
  [
   "Сопутствующая опухоль повышает правдоподобие паранеопластического механизма, не измеряя медиатор напрямую.",
   "An associated tumor makes a paraneoplastic mechanism plausible without measuring transmitter release.",
   "Қатар ісік паранеоплазиялық механизмді ықтимал етеді, бірақ медиаторды тікелей өлшемейді."
  ],
  1,
  [
   [
    "o1",
    [
     "Опухоль обязательно проникла в каждую слабую мышцу",
     "The tumor must have invaded every weak muscle",
     "Ісік әр әлсіз бұлшықетке таралған деу"
    ],
    [
     "Такое распространение не описано.",
     "That pattern was not reported.",
     "Мұндай таралу сипатталмаған."
    ],
    [
     "Удалённое иммунное действие отличается от прямого прорастания.",
     "Remote immune effects differ from local invasion.",
     "Қашық иммундық әсер жергілікті өніп кіруден бөлек."
    ]
   ],
   [
    "o2",
    [
     "Рассмотреть связь опухоли с синаптическим нарушением",
     "Consider a tumor-associated synaptic mechanism",
     "Ісікпен байланысты синапстық механизмді қарастыру"
    ],
    [
     "Связь поддержана клиническим контекстом.",
     "The context supports this association.",
     "Клиникалық контекст байланысты қолдайды."
    ],
    [
     "Общий иммунный механизм может изменить передачу в нескольких мышцах.",
     "A shared immune mechanism can disrupt transmission across several muscles.",
     "Ортақ иммундық механизм бірнеше бұлшықеттегі өткізуді өзгерте алады."
    ]
   ],
   [
    "o3",
    [
     "Отбросить все данные о проведении",
     "Discard all electrophysiology",
     "Электрофизиология деректерін алып тастау"
    ],
    [
     "Они дают отдельную информацию.",
     "They contribute independent evidence.",
     "Олар тәуелсіз дерек береді."
    ],
    [
     "Структурный и функциональный уровни дополняют друг друга.",
     "Structural and functional evidence are complementary.",
     "Құрылымдық пен қызметтік дәлел бірін-бірі толықтырады."
    ]
   ]
  ]
 ],
 [
  "limit",
  [
   "Вывод",
   "Conclusion",
   "Қорытынды"
  ],
  [
   "Задокументированы жалобы, арефлексия, активностно-зависимый ответ и сопутствующая опухоль.",
   "Symptoms, areflexia, muscle response dynamics and the associated tumor are documented.",
   "Шағым, арефлексия, жауап динамикасы және қатар ісік құжатталған."
  ],
  [
   "Какой итог не преувеличивает доказательство?",
   "What conclusion stays within the evidence?",
   "Қай қорытынды дәлел шегінде?"
  ],
  [
   "Синаптический механизм поддерживается совокупностью данных.",
   "The synaptic mechanism is supported by convergent evidence.",
   "Синапстық механизмді үйлесімді бірнеше дерек қолдайды."
  ],
  2,
  [
   [
    "o1",
    [
     "Любая сухость указывает на этот механизм",
     "Any dryness indicates this mechanism",
     "Кез келген құрғақтық осы механизмді білдіреді"
    ],
    [
     "Сухость сама по себе неспецифична.",
     "Dryness alone is not specific.",
     "Құрғақтықтың өзі арнайы белгі емес."
    ],
    [
     "Автономный выход зависит от разных входов.",
     "Autonomic output depends on multiple inputs.",
     "Автономдық шығыс бірнеше кіріске тәуелді."
    ]
   ],
   [
    "o2",
    [
     "Точный выброс каждого окончания установлен",
     "Release from every terminal was determined",
     "Әр терминалдың нақты бөлінуі анықталды"
    ],
    [
     "Отдельные окончания не измерялись.",
     "Individual terminals were not measured.",
     "Жеке терминал өлшенбеген."
    ],
    [
     "Составной мышечный ответ не равен подсчёту везикул.",
     "A compound response does not count vesicles.",
     "Жиынтық жауап везикула санын өлшемейді."
    ]
   ],
   [
    "o3",
    [
     "В данном случае профиль поддерживает пресинаптическое нарушение",
     "This case supports presynaptic dysfunction",
     "Бұл көрініс пресинапстық бұзылысты қолдайды"
    ],
    [
     "Вывод остаётся ограниченным наблюдением.",
     "The conclusion remains case-specific.",
     "Қорытынды осы жағдаймен шектеледі."
    ],
    [
     "Изменённая эффективность выброса объясняет зависимость от предшествующей активности.",
     "Altered release efficacy explains dependence on prior activity.",
     "Бөліну тиімділігінің өзгеруі алдыңғы белсенділікке тәуелділікті түсіндіреді."
    ]
   ]
  ]
 ]
];
const documented=rows.map(r=>r[2]);
const adaptation:T=["Анонимизированные факты первичного сообщения. Развилки учебные и не добавляют результатов.","Anonymized findings from the primary report. Teaching branches add no findings.","Бастапқы мақаланың жеке дерексіз нәтижелері. Оқу тармақтары жаңа дерек қоспайды."];
