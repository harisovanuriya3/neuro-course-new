import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m23R29Id = "verbal-span-dissociation";
const steps:Step[] = [
 {
  "key": "span",
  "correct": 1,
  "title": [
   "Что измеряет объём?",
   "What does span measure?",
   "Жад көлемі нені өлшейді?"
  ],
  "data": [
   "В статье у участника резко снижен словесный кратковременный объём.",
   "The paper reports markedly reduced immediate verbal span.",
   "Мақалада қысқа мерзімді сөздік жад көлемі айқын төмен болғаны хабарланған."
  ],
  "task": [
   "К чему прямо относится этот результат?",
   "What does this directly concern?",
   "Бұл нәтиже тікелей неге қатысты?"
  ],
  "mechanism": [
   "Словесный объём проверяет кратковременное удержание последовательности, не всю память и не понимание языка.",
   "Verbal span tests brief retention of sequences, not all memory or language comprehension.",
   "Сөздік жад көлемі ретті қысқа уақыт есте ұстауды тексереді, бүкіл жадты не тілді түсінуді емес."
  ],
  "options": [
   [
    "long",
    [
     "К сохранению любых событий спустя годы.",
     "Retention of any events years later.",
     "Оқиғаларды жылдар бойы сақтау."
    ],
    [
     "Таких данных это задание не даёт.",
     "The task does not supply such evidence.",
     "Тапсырма мұндай дерек бермейді."
    ],
    [
     "Временные масштабы различны.",
     "The timescales differ.",
     "Уақыт ауқымы әртүрлі."
    ]
   ],
   [
    "immediate",
    [
     "К удержанию последовательности словесных единиц на короткое время.",
     "Holding sequences of verbal units briefly.",
     "Сөздік бірліктер ретін қысқа уақыт есте ұстау."
    ],
    [
     "Так описан сниженный показатель в статье.",
     "This is the measure reported as reduced.",
     "Мақалада осы көрсеткіш төмендеген."
    ],
    [
     "Вы точно назвали измеряемый компонент.",
     "The measured component is specified.",
     "Өлшенген құрамдас дәл көрсетілген."
    ]
   ],
   [
    "speech",
    [
     "К способности произносить отдельный звук.",
     "Producing an isolated sound.",
     "Жеке дыбыс шығару қабілеті."
    ],
    [
     "Измерялся объём последовательности, не один звук.",
     "A sequence span was measured, not one sound.",
     "Жеке дыбыс емес, реттің көлемі өлшенді."
    ],
    [
     "Тест нельзя свести к артикуляции.",
     "The test is not equivalent to articulation.",
     "Сынама тек артикуляцияға тең емес."
    ]
   ]
  ]
 },
 {
  "key": "dissociation",
  "correct": 2,
  "title": [
   "Сопоставление двух результатов",
   "Compare two outcomes",
   "Екі нәтижені салыстыру"
  ],
  "data": [
   "Словесный кратковременный объём резко снижен, а результаты проверенных задач на долговременную память описаны как нормальные.",
   "Immediate verbal span was markedly reduced, while performance on the long-term memory tasks administered was described as normal.",
   "Қысқа мерзімді сөздік жад көлемі айқын төмендеген, ал тексерілген ұзақ мерзімді жад нәтижелері қалыпты деп сипатталған."
  ],
  "task": [
   "Какой рисунок описан?",
   "Which pattern was reported?",
   "Қандай көрініс сипатталған?"
  ],
  "mechanism": [
   "У одного человека два показателя расходятся. Это одиночная диссоциация, а не доказательство сохранности всех видов долгой памяти.",
   "The two measures diverge within one person. This is a single dissociation, not proof that all long-term memory is intact.",
   "Бір адамның екі көрсеткіші алшақтайды. Бұл дара диссоциация, ұзақ жадтың барлық түрі сақталғанының дәлелі емес."
  ],
  "options": [
   [
    "both",
    [
     "Оба вида задач резко нарушены.",
     "Both task types are markedly impaired.",
     "Екі тапсырма түрі де айқын бұзылған."
    ],
    [
     "Долговременные задания описаны как нормальные.",
     "Long-term task performance was described as normal.",
     "Ұзақ мерзімді тапсырмалар нәтижесі қалыпты деп сипатталған."
    ],
    [
     "Это не совпадает с опубликованным сравнением.",
     "That contradicts the reported comparison.",
     "Бұл жарияланған салыстыруға сай емес."
    ]
   ],
   [
    "inverse",
    [
     "Словесный объём нормален, а долгая память нарушена.",
     "Span is normal and long-term memory impaired.",
     "Сөздік жад көлемі қалыпты, ұзақ жад бұзылған."
    ],
    [
     "Эта формулировка обращает оба исхода.",
     "That reverses both findings.",
     "Бұл екі нәтижені керісінше көрсетеді."
    ],
    [
     "Направление диссоциации важно.",
     "The direction of dissociation matters.",
     "Диссоциация бағыты маңызды."
    ]
   ],
   [
    "single",
    [
     "Сниженный объём при нормальном выполнении проверенных долговременных задач.",
     "Reduced span despite normal performance on the long-term tasks tested.",
     "Тексерілген ұзақ жад тапсырмалары қалыпты, сөздік жад көлемі төмен."
    ],
    [
     "Оба результата относятся к одному участнику.",
     "Both findings are from the same individual.",
     "Екі нәтиже бір қатысушыға қатысты."
    ],
    [
     "Это сохраняет границы опубликованного наблюдения.",
     "This preserves the scope of the report.",
     "Бұл жарияланған бақылау шегін сақтайды."
    ]
   ]
  ]
 },
 {
  "key": "retrieve",
  "correct": 0,
  "title": [
   "Не только свободный ответ",
   "Beyond free recall",
   "Еркін еске түсіруден тыс"
  ],
  "data": [
   "Авторы дополнительно использовали узнавание предъявленного зонда и задачу поиска пропущенного элемента.",
   "The authors also used probe recognition and a missing-item task.",
   "Авторлар қосымша зондты тану және жетіспейтін элементті табу тапсырмасын қолданған."
  ],
  "task": [
   "Какую альтернативу эти задания помогли оценить?",
   "Which alternative did these tasks help assess?",
   "Бұл тапсырмалар қай баламаны бағалауға көмектесті?"
  ],
  "mechanism": [
   "Если трудность касается только самостоятельного извлечения, иной формат ответа может изменить картину. Авторы не сочли простой сбой извлечения достаточным объяснением.",
   "If difficulty concerns only self-generated retrieval, another response format can change the pattern. The authors did not consider simple retrieval failure sufficient.",
   "Қиындық тек өздігінен еске түсіруге қатысты болса, басқа жауап пішіні нәтижені өзгертуі мүмкін. Авторлар жай еске түсіру ақауын жеткілікті деп санамаған."
  ],
  "options": [
   [
    "retrieval",
    [
     "Проверить, не объясняется ли картина только трудностью свободного извлечения.",
     "Test whether free retrieval difficulty alone explains the pattern.",
     "Көріністі тек еркін еске түсіру қиындығы түсіндіре ме, соны тексеру."
    ],
    [
     "В работе есть результаты другого формата ответа.",
     "The paper includes results from another response format.",
     "Мақалада басқа жауап пішінінің нәтижесі бар."
    ],
    [
     "Так проверена конкретная альтернатива.",
     "That addresses a specific alternative.",
     "Бұл нақты баламаны тексереді."
    ]
   ],
   [
    "lesion",
    [
     "Назвать точное анатомическое место.",
     "Identify the exact anatomical location.",
     "Нақты анатомиялық орынды атау."
    ],
    [
     "Формат задания не является изображением мозга.",
     "Response format is not brain imaging.",
     "Жауап пішіні ми бейнесі емес."
    ],
    [
     "Это поведенческий контроль.",
     "This is a behavioral control.",
     "Бұл мінез-құлықтық бақылау."
    ]
   ],
   [
    "language",
    [
     "Измерить весь словарный запас.",
     "Measure the whole vocabulary.",
     "Барлық сөздік қорды өлшеу."
    ],
    [
     "Пробы используют ограниченный набор элементов.",
     "The trials use limited item sets.",
     "Сынамалар шектеулі элементтерді қолданады."
    ],
    [
     "Задание не является словарным тестом.",
     "This is not a vocabulary inventory.",
     "Тапсырма сөздік қор сынамасы емес."
    ]
   ]
  ]
 },
 {
  "key": "model",
  "correct": 1,
  "title": [
   "Проверка строгой схемы",
   "Testing a strict architecture",
   "Қатаң үлгіні тексеру"
  ],
  "data": [
   "В одном случае результаты кратковременных и долгосрочных заданий разошлись.",
   "Short- and long-term task outcomes diverged in one case.",
   "Бір жағдайда қысқа және ұзақ мерзімді тапсырма нәтижелері алшақтады."
  ],
  "task": [
   "Какой теоретический вывод наиболее осторожен?",
   "Which theoretical inference is most cautious?",
   "Қай теориялық тұжырым сақтыққа сай?"
  ],
  "mechanism": [
   "Случай затрудняет простую модель единственного обязательного кратковременного шлюза к долгосрочной памяти, но не выбирает единственную замену.",
   "The case challenges a simple obligatory short-term gateway to long-term memory but does not select a unique replacement.",
   "Жағдай ұзақ жадқа апаратын жалғыз міндетті қысқа жад буыны үлгісін әлсіретеді, бірақ жалғыз баламаны таңдамайды."
  ],
  "options": [
   [
    "proof",
    [
     "Доказаны только параллельные входы, других моделей нет.",
     "Only parallel inputs are proven; no other models remain.",
     "Тек параллель кірістер дәлелденді, басқа үлгі жоқ."
    ],
    [
     "Авторы обсуждают поддержку, не исключение всех моделей.",
     "The authors discuss support, not exclusion of every model.",
     "Авторлар барлық үлгіні жоққа шығармай, қолдауды талқылайды."
    ],
    [
     "Одно наблюдение не идентифицирует всю архитектуру.",
     "One case does not identify the entire architecture.",
     "Бір жағдай бүкіл құрылымды анықтамайды."
    ]
   ],
   [
    "challenge",
    [
     "Наблюдение ставит под сомнение простую строгую последовательную схему.",
     "The finding challenges a simple strict serial model.",
     "Бақылау қарапайым қатаң тізбекті үлгіні күмәнді етеді."
    ],
    [
     "Слабый объём сосуществует с нормальным выполнением измеренных долгих задач.",
     "Low span coexists with normal performance on the tested long-term tasks.",
     "Жад көлемі төмен болса да, тексерілген ұзақ тапсырмалар қалыпты."
    ],
    [
     "Это различает предсказания моделей, но не доказывает одну из них.",
     "This distinguishes predictions without proving one model.",
     "Бұл болжамдарды ажыратады, бірақ бір үлгіні дәлелдемейді."
    ]
   ],
   [
    "same",
    [
     "Результаты требуют полностью единого хранилища.",
     "The results require entirely unitary storage.",
     "Нәтижелер толығымен бір қойманы талап етеді."
    ],
    [
     "Два показателя меняются неодинаково.",
     "The two measures do not track one another.",
     "Екі көрсеткіш бірдей өзгермейді."
    ],
    [
     "Единство нельзя вывести без дополнительных допущений.",
     "A unitary interpretation needs additional assumptions.",
     "Бірлік туралы тұжырымға қосымша жорамал қажет."
    ]
   ]
  ]
 },
 {
  "key": "double",
  "correct": 2,
  "title": [
   "Достаточно ли одного случая?",
   "Is one case enough?",
   "Бір жағдай жеткілікті ме?"
  ],
  "data": [
   "В этом разборе приведён один участник. Противоположный профиль другого участника здесь не приведён.",
   "This analysis reports one participant. No second individual with the reverse pattern is presented here.",
   "Бұл талдауда бір қатысушы берілген. Кері көріністегі екінші адам келтірілмеген."
  ],
  "task": [
   "Что требовалось бы для демонстрации двойной диссоциации?",
   "What would demonstrate a double dissociation?",
   "Қос диссоциацияны көрсету үшін не қажет?"
  ],
  "mechanism": [
   "Для двойной диссоциации нужен встречный профиль на сопоставимых задачах, а не повтор одного и того же различия.",
   "A double dissociation needs a reverse pattern on comparable measures, not repetition of the same contrast.",
   "Қос диссоциация үшін сол айырманы қайталау емес, салыстырмалы тапсырмалардағы кері көрініс қажет."
  ],
  "options": [
   [
    "repeat",
    [
     "Ещё раз измерить тот же низкий словесный объём.",
     "Re-measure the same low span.",
     "Сол төмен сөздік көлемді қайта өлшеу."
    ],
    [
     "Повтор подтвердил бы то же направление.",
     "Replicating it would preserve the same direction.",
     "Қайталау сол бағытты растар еді."
    ],
    [
     "Это поддерживает воспроизводимость, но не двойное разведение.",
     "That supports repeatability, not a double dissociation.",
     "Бұл қайталануды қолдайды, қос диссоциацияны емес."
    ]
   ],
   [
    "difficulty",
    [
     "Удвоить число слов только в первом задании.",
     "Double the word count in only the first task.",
     "Тек бірінші тапсырмада сөз санын екі еселеу."
    ],
    [
     "Меняется трудность одной задачи.",
     "Difficulty changes in one task.",
     "Бір тапсырманың қиындығы өзгереді."
    ],
    [
     "Это не даёт обратного профиля.",
     "This supplies no reverse pattern.",
     "Бұл кері көрініс бермейді."
    ]
   ],
   [
    "opposite",
    [
     "Показать сопоставимый обратный профиль: сохранный объём при нарушении долгосрочной памяти.",
     "Show a comparable reverse profile: preserved span with impaired long-term memory.",
     "Кері салыстырмалы көрініс көрсету: сөздік көлем сақталған, ұзақ мерзімді жад бұзылған."
    ],
    [
     "Так были бы представлены оба направления расхождения.",
     "Both directions of dissociation would then be present.",
     "Алшақтаудың екі бағыты да көрсетілер еді."
    ],
    [
     "Это предложенный критерий, не результат данного участника.",
     "This is a proposed criterion, not a new finding for this individual.",
     "Бұл ұсынылған критерий, осы қатысушының жаңа нәтижесі емес."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Границы пересказа",
   "Bounds of the report",
   "Талдаудың шегі"
  ],
  "data": [
   "Аннотация описывает поведение одного человека и несколько форматов задач, без точных баллов в доступной выдержке.",
   "The abstract reports one individual and several task formats; exact scores are not in the available excerpt.",
   "Аңдатпада бір адам және бірнеше тапсырма пішіні сипатталған; қолжетімді үзіндіде нақты балл жоқ."
  ],
  "task": [
   "Какая подпись наиболее обоснованна?",
   "Which caption is best justified?",
   "Қай түсіндірме негізделген?"
  ],
  "mechanism": [
   "Экспериментальные результаты нужно описать на уровне конкретных задач; отсутствие точных показателей не даёт права их добавлять.",
   "Report findings at specific task level; missing exact scores must not be invented.",
   "Нәтижені нақты тапсырмалар деңгейінде сипаттау керек; жоқ нақты баллдарды қосуға болмайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Описано избирательное снижение словесного объёма при сохранности проверенных долговременных задач.",
     "The reported reduction was in verbal span despite preserved performance on the tested long-term tasks.",
     "Сөздік көлем төмендеген, ал тексерілген ұзақ мерзімді жад тапсырмалары сақталған."
    ],
    [
     "Подпись не придумывает баллы и не расширяет выборку.",
     "The caption neither invents scores nor broadens the sample.",
     "Түсіндірме балл қоспайды және іріктемені кеңейтпейді."
    ],
    [
     "Граница одного случая сохранена.",
     "The single-case scope is preserved.",
     "Бір жағдайдың шегі сақталды."
    ]
   ],
   [
    "localize",
    [
     "Точное место поражения следует из объёма списка.",
     "Exact lesion location follows from list span.",
     "Зақым орны тізім көлемінен дәл шығады."
    ],
    [
     "Приведённая выдержка не содержит локализации.",
     "The excerpt gives no localization.",
     "Үзіндіде орналасу дерегі жоқ."
    ],
    [
     "Поведение не определяет место само по себе.",
     "Behavior alone does not locate a lesion.",
     "Мінез-құлық зақым орнын өзі анықтамайды."
    ]
   ],
   [
    "all",
    [
     "Долговременная память была проверена и сохранна во всех видах.",
     "All forms of long-term memory were tested and intact.",
     "Ұзақ жадтың барлық түрі тексерілген және сақталған."
    ],
    [
     "Описаны конкретные задачи, не все виды.",
     "Specific tasks, not every form, are reported.",
     "Барлық түр емес, нақты тапсырмалар сипатталған."
    ],
    [
     "Нельзя расширять результат за пределы проверенных задач.",
     "Do not generalize beyond tasks administered.",
     "Нәтижені тексерілген тапсырмалардан тыс жалпылауға болмайды."
    ]
   ]
  ]
 }
];
const opening:T = ["В статье одного участника проверяли несколько способов работы со словами. Сопоставьте, что измеряло каждое задание.", "A paper examined several verbal tasks in one participant. Compare what each task measured.", "Мақалада бір қатысушыға бірнеше сөз тапсырмасы берілген. Әр тапсырманың нені өлшегенін салыстырыңыз."];
const title:T = ["Короткий список и долгая память", "A short list and lasting memory", "Қысқа тізім және ұзақ мерзімді жад"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Пересказ ограничен опубликованной аннотацией об одном участнике. Точные баллы, история и анатомия не добавлены.", "This retelling is limited to the published abstract of one individual. No exact scores, history or anatomy were added.", "Мәтін бір қатысушы туралы жарияланған аңдатпамен шектелген. Нақты баллдар, тарих және анатомия қосылған жоқ."];
const caption:T = ["Один случай расходится с простой схемой общей обязательной системы; он не картирует зоны мозга и не доказывает единственную модель.", "One case challenges a simple obligatory common system; it does not map brain areas or prove a unique model.", "Бір жағдай қарапайым ортақ міндетті жүйе үлгісіне сай келмейді; ол ми аймақтарын картаға түсірмейді және жалғыз үлгіні дәлелдемейді."];
export function m23R29(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m23R29Id,moduleId:23,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Shallice & Warrington (1970). Independent functioning of verbal memory stores: a neuropsychological study.",href:"https://doi.org/10.1080/00335557043000203"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-23-${m23R29Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
