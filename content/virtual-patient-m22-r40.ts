import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m22R40Id = "meal-pressure-fall";
const steps:Step[] = [
 {
  "key": "timeline",
  "correct": 1,
  "title": [
   "Симптом и запись",
   "Symptom and record",
   "Шағым және жазба"
  ],
  "data": [
   "Амбулаторные записи давления авторы сопоставили с повторными обмороками после еды.",
   "The authors compared ambulatory pressure recordings with recurrent post-meal fainting.",
   "Авторлар амбулаториялық қысым жазбасын тамақтан кейінгі қайталама естен танумен салыстырған."
  ],
  "task": [
   "Что делает связь с давлением более убедительной, чем рассказ о времени?",
   "What makes the pressure link more informative than timing alone?",
   "Қысыммен байланыс уақыт туралы шағымнан несімен негіздірек?"
  ],
  "mechanism": [
   "Документированное падение давления при соответствующем клиническом контексте добавляет измеряемый признак.",
   "Documented pressure falls add physiological evidence to the temporal history.",
   "Тіркелген қысым төмендеуі уақыттық тарихқа физиологиялық дерек қосады."
  ],
  "options": [
   [
    "age",
    [
     "Достаточно возраста пациента.",
     "Age alone is sufficient.",
     "Пациенттің жасы жеткілікті."
    ],
    [
     "Возраст не привязывает давление к эпизодам.",
     "Age does not link pressure and episodes.",
     "Жас қысымды эпизодпен байланыстырмайды."
    ],
    [
     "Нужно сопоставление событий.",
     "Event matching matters.",
     "Оқиғаларды салыстыру қажет."
    ]
   ],
   [
    "paired",
    [
     "Сопоставление обмороков и эпизодов низкого давления.",
     "Compare fainting and pressure drops.",
     "Естен тану мен қысым төмендеуін салыстыру."
    ],
    [
     "В карте есть и симптомы, и физиологический ряд.",
     "Symptoms and physiological recordings are in the chart.",
     "Картада шағым да, физиологиялық жазба да бар."
    ],
    [
     "Связь подтверждается не только воспоминанием.",
     "The association is not based only on recall.",
     "Байланыс тек еске алуға негізделмейді."
    ]
   ],
   [
    "parkinson",
    [
     "Диагноз сам объясняет любую потерю сознания.",
     "The diagnosis alone explains every faint.",
     "Диагноздың өзі әр естен тануды түсіндіреді."
    ],
    [
     "Паркинсонизм не определяет все причины обморока.",
     "Parkinson disease does not determine every cause of fainting.",
     "Паркинсон ауруы естен танудың барлық себебін анықтамайды."
    ],
    [
     "Нужна привязка к данным пациента.",
     "Patient-specific observations matter.",
     "Осы пациенттің дерегі керек."
    ]
   ]
  ]
 },
 {
  "key": "position",
  "correct": 2,
  "title": [
   "Нужно ли вставать?",
   "Is standing required?",
   "Тұру міндетті ме?"
  ],
  "data": [
   "В публикации значительное падение давления наблюдалось в покое лёжа. Пульс при нём существенно не изменился.",
   "The report documented a marked pressure fall while resting supine, without a substantial pulse change.",
   "Мақалада жатқан тыныштықта қысым айқын төмендеген, тамыр соғуы көп өзгермеген."
  ],
  "task": [
   "Почему объяснение только вставанием недостаточно?",
   "Why is standing alone insufficient to explain it?",
   "Неге тек орнынан тұру жеткілікті түсіндірме емес?"
  ],
  "mechanism": [
   "Снижение возникло без вертикализации. Это не исключает других автономных нарушений, но показывает, что вставание не было необходимым.",
   "The fall occurred without standing. Other autonomic abnormalities may coexist, but standing was not necessary.",
   "Төмендеу тұрмай-ақ болған. Басқа автономдық бұзылыстар мүмкін, бірақ тұру міндетті болмаған."
  ],
  "options": [
   [
    "standing",
    [
     "Все эпизоды объяснимы только подъёмом.",
     "Every episode requires standing.",
     "Барлық эпизод тек тұрумен түсіндіріледі."
    ],
    [
     "В записи снижение достигалось лёжа.",
     "The recorded fall occurred supine.",
     "Төмендеу жатқанда тіркелді."
    ],
    [
     "Вертикальная нагрузка не обязательна.",
     "Orthostatic loading was not required.",
     "Тік қалып міндетті болмаған."
    ]
   ],
   [
    "tachy",
    [
     "В карте обнаружена выраженная тахикардия.",
     "Marked tachycardia was documented.",
     "Айқын тахикардия тіркелген."
    ],
    [
     "Существенного изменения пульса не описано.",
     "No substantial pulse change was reported.",
     "Тамыр соғуы айқын өзгермеген."
    ],
    [
     "Нельзя добавлять ответ, которого не было.",
     "Do not add an unreported response.",
     "Болмаған жауапты қоспау керек."
    ]
   ],
   [
    "supine",
    [
     "Выраженное падение давления зарегистрировано без вставания.",
     "A marked pressure fall was recorded without standing.",
     "Айқын қысым төмендеуі тұрмай-ақ тіркелді."
    ],
    [
     "Условие положения известно.",
     "Body position is known.",
     "Дене қалпы белгілі."
    ],
    [
     "Это ослабляет чисто ортостатическое объяснение.",
     "This reduces a purely orthostatic explanation.",
     "Бұл тек ортостазға негізделген түсіндірмені әлсіретеді."
    ]
   ]
  ]
 },
 {
  "key": "pulse",
  "correct": 0,
  "title": [
   "Ожидаемая компенсация",
   "Expected compensation",
   "Күтілетін өтем"
  ],
  "data": [
   "При снижении давления пульс существенно не увеличился.",
   "Pulse did not rise substantially as pressure fell.",
   "Қысым түскенде тамыр соғуы айтарлықтай жиілемеген."
  ],
  "task": [
   "Что это добавляет?",
   "What does this add?",
   "Бұл не қосады?"
  ],
  "mechanism": [
   "Обычно учащение пульса может поддерживать сердечный выброс при падении давления. Малый ответ совместим с ограниченной компенсацией, но не определяет одну причину.",
   "Heart-rate acceleration can help compensate for falling pressure. Little change fits limited compensation without identifying one cause.",
   "Қысым төмендегенде жүрек жиілеуі өтем бола алады. Жауаптың аз болуы өтемнің шектелуіне сай, жалғыз себепті анықтамайды."
  ],
  "options": [
   [
    "limited",
    [
     "Совместимо с ограниченным компенсаторным ответом.",
     "It fits limited compensation.",
     "Шектеулі өтемге сай."
    ],
    [
     "При падении давления не отмечено заметного учащения.",
     "There was no marked acceleration during hypotension.",
     "Қысым түскенде айқын жиілеу болмаған."
    ],
    [
     "Это функциональная находка, а не анатомический диагноз.",
     "It is a functional observation, not lesion localization.",
     "Бұл қызметтік дерек, ошақ диагнозы емес."
    ]
   ],
   [
    "normal",
    [
     "Наличие полной компенсации доказано.",
     "Full compensation was proven.",
     "Толық өтем дәлелденген."
    ],
    [
     "Давление существенно снизилось.",
     "Pressure fell substantially.",
     "Қысым айқын төмендеген."
    ],
    [
     "Полная компенсация не следует.",
     "Full compensation does not follow.",
     "Толық өтем деген қорытынды шықпайды."
    ]
   ],
   [
    "index",
    [
     "Из пульса можно вычислить сопротивление сосудов без других показателей.",
     "Pulse alone determines vascular resistance.",
     "Тамыр соғуынан тамыр кедергісі басқа дерексіз анықталады."
    ],
    [
     "Сопротивление напрямую не измерено.",
     "Resistance was not directly measured.",
     "Кедергі тікелей өлшенбеген."
    ],
    [
     "Одного пульса недостаточно.",
     "Pulse alone is insufficient.",
     "Тамыр соғуы ғана жеткіліксіз."
    ]
   ]
  ]
 },
 {
  "key": "marker",
  "correct": 1,
  "title": [
   "Дополнительный маркер",
   "An additional marker",
   "Қосымша көрсеткіш"
  ],
  "data": [
   "Во время выраженной гипотонии повышения норадреналина плазмы не зафиксировано.",
   "Plasma norepinephrine did not rise during marked hypotension.",
   "Айқын гипотонияда плазма норадреналині артпаған."
  ],
  "task": [
   "Как корректно использовать этот показатель?",
   "How should this marker be interpreted?",
   "Бұл көрсеткішті қалай түсіндіреміз?"
  ],
  "mechanism": [
   "Отсутствие увеличения согласуется с ослабленным системным ответом, но не измеряет отдельно активность каждого симпатического волокна.",
   "Absent rise fits a limited systemic response but does not record individual sympathetic fibers.",
   "Артпауы жүйелік жауаптың әлсіздігіне сай, бірақ жеке симпатикалық талшықты өлшемейді."
  ],
  "options": [
   [
    "every",
    [
     "Все симпатические нейроны доказанно замолчали.",
     "All sympathetic neurons were proven silent.",
     "Барлық симпатикалық нейрон үнсіз екені дәлелденген."
    ],
    [
     "Измерен плазменный маркер, не нервная запись.",
     "A plasma marker was measured, not nerve discharge.",
     "Плазма көрсеткіші өлшенген, жүйке жазбасы емес."
    ],
    [
     "Отдельные региональные выходы не известны.",
     "Regional outputs are unmeasured.",
     "Аймақтық жауаптар өлшенбеген."
    ]
   ],
   [
    "support",
    [
     "Показатель поддерживает, но не доказывает гипотезу слабой компенсации.",
     "The marker supports, but does not prove, limited compensation.",
     "Көрсеткіш әлсіз өтем болжамын қолдайды, бірақ дәлелдемейді."
    ],
    [
     "Данные согласуются с малым пульсовым ответом.",
     "The result accompanies a small pulse response.",
     "Нәтиже әлсіз пульстік жауаппен қатар."
    ],
    [
     "Оба наблюдения остаются косвенными.",
     "Both are indirect.",
     "Екеуі де жанама."
    ]
   ],
   [
    "rise",
    [
     "Зафиксирован выраженный подъём норадреналина.",
     "A marked increase in norepinephrine was recorded.",
     "Норадреналиннің айқын өсуі тіркелген."
    ],
    [
     "В публикации подъёма нет.",
     "No rise was reported.",
     "Мақалада өсу болмаған."
    ],
    [
     "Не меняйте направление результата.",
     "Do not reverse the finding.",
     "Нәтиже бағытын өзгертпеу керек."
    ]
   ]
  ]
 },
 {
  "key": "scope",
  "correct": 2,
  "title": [
   "Диагноз и сопутствующий контекст",
   "Diagnosis and context",
   "Диагноз және мәнмәтін"
  ],
  "data": [
   "У пациента был паркинсонизм и другие признаки автономной дисфункции. В карте описан один симптоматический случай.",
   "The patient had Parkinson disease and other evidence of autonomic dysfunction. This was one symptomatic case.",
   "Пациентте Паркинсон ауруы және автономдық бұзылыстың басқа белгілері болған. Бұл бір симптомдық жағдай."
  ],
  "task": [
   "Что нельзя выводить из такого сочетания?",
   "What cannot be inferred from these accompanying findings?",
   "Қатар деректерден нені шығаруға болмайды?"
  ],
  "mechanism": [
   "Один случай не выделяет единственную причину среди болезни, сосудистых реакций и прочих факторов.",
   "One report cannot isolate a sole cause among disease, vascular responses, and other factors.",
   "Бір жағдай ауру, тамыр жауабы және өзге факторлар арасынан жалғыз себепті дараламайды."
  ],
  "options": [
   [
    "context",
    [
     "Автономная дисфункция была сопутствующим контекстом.",
     "Autonomic dysfunction was part of the context.",
     "Автономдық бұзылыс қатар болған."
    ],
    [
     "Это прямо отмечено авторами.",
     "This was noted by the authors.",
     "Мұны авторлар атап өткен."
    ],
    [
     "Контекст сам не доказывает причину.",
     "Context alone does not prove cause.",
     "Мәнмәтін себепті дәлелдемейді."
    ]
   ],
   [
    "pattern",
    [
     "Наблюдалось связанное с едой снижение давления.",
     "Meal-associated pressure falls were observed.",
     "Тамақпен байланысты қысым төмендеуі байқалған."
    ],
    [
     "Это ключевая находка.",
     "That is a main observation.",
     "Бұл негізгі бақылау."
    ],
    [
     "Допустимое описание данного пациента.",
     "It is supported for this patient.",
     "Осы пациентке қатысты негізді."
    ]
   ],
   [
    "all",
    [
     "Все пациенты с болезнью Паркинсона имеют такой же механизм.",
     "All patients with Parkinson disease have the same mechanism.",
     "Паркинсон ауруы бар барлық пациентте механизм бірдей."
    ],
    [
     "Один случай не оценивает всех пациентов.",
     "One case does not assess all patients.",
     "Бір жағдай барлық пациентті бағаламайды."
    ],
    [
     "Универсальный вывод не поддержан.",
     "The universal claim is unsupported.",
     "Әмбебап тұжырым негізсіз."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Краткая запись",
   "Chart conclusion",
   "Қысқа қорытынды"
  ],
  "data": [
   "В опубликованном случае сочетаются обмороки после еды, значимое падение давления и небольшой компенсаторный ответ.",
   "The case combines post-meal fainting, marked pressure falls, and limited measured compensation.",
   "Мақалада тамақтан кейін естен тану, қысымның айқын төмендеуі және өлшенген әлсіз өтем қатар болған."
  ],
  "task": [
   "Что написать без назначения лечения?",
   "What is supported without recommending treatment?",
   "Ем ұсынбай не жазуға болады?"
  ],
  "mechanism": [
   "Описывать временную связь, физиологический ответ и предел причинного вывода.",
   "State timing, physiological response, and the limit of causal inference.",
   "Уақыттық байланысты, физиологиялық жауапты және себептік қорытынды шегін көрсету."
  ],
  "options": [
   [
    "bounded",
    [
     "Находки согласуются с постпрандиальной гипотонией у этого пациента.",
     "The findings fit postprandial hypotension in this patient.",
     "Деректер осы пациенттегі тамақтан кейінгі гипотонияға сай."
    ],
    [
     "Вывод касается опубликованного случая.",
     "The inference concerns the reported case.",
     "Қорытынды жарияланған жағдайға қатысты."
    ],
    [
     "Причина и лечебный выбор не выведены.",
     "No exact cause or treatment is inferred.",
     "Нақты себеп не ем шығарылмаған."
    ]
   ],
   [
    "normal",
    [
     "Давление при жалобах было обычным.",
     "Pressure stayed normal during symptoms.",
     "Шағым кезінде қысым қалыпты болған."
    ],
    [
     "Описаны выраженные падения.",
     "Marked falls were reported.",
     "Айқын төмендеу сипатталған."
    ],
    [
     "Это противоречит записи.",
     "That contradicts the chart.",
     "Бұл жазбаға қайшы."
    ]
   ],
   [
    "prescribe",
    [
     "Из этой карточки следует универсальное лечение.",
     "This card prescribes a universal treatment.",
     "Карточка әмбебап ем белгілейді."
    ],
    [
     "Это учебный разбор наблюдения.",
     "This is a teaching analysis of a case.",
     "Бұл жағдайдың оқу талдауы."
    ],
    [
     "Сравнение лечения не представлено.",
     "No treatment comparison is presented.",
     "Ем салыстырылмаған."
    ]
   ]
  ]
 }
];
const opening:T = ["У пациента с болезнью Паркинсона в истории отмечены эпизоды обморока после еды. Рассмотрите уже записанные показатели.", "The chart of a patient with Parkinson disease records fainting after meals. Review the findings already recorded.", "Паркинсон ауруы бар пациенттің тарихында тамақтан кейін естен тану жазылған. Бұрын тіркелген көрсеткіштерді қараңыз."];
const title:T = ["Давление после еды", "Blood pressure after meals", "Тамақтан кейінгі қысым"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Один пациент по опубликованной аннотации. Дозировки, процедуры, способы провокации и лечение опущены.", "One patient from the published abstract. Doses, procedures, provocation methods, and treatment are omitted.", "Жарияланған аңдатпадағы бір пациент. Доза, рәсім, түрткі сынамасы және ем берілмеген."];
const caption:T = ["Наблюдения согласуются с постпрандиальной гипотонией и недостаточной компенсацией; конкретный вклад всех механизмов не установлен.", "The observations fit postprandial hypotension and limited compensation; individual mechanisms were not isolated.", "Бақылаулар тамақтан кейінгі гипотония мен өтемнің аздығына сай; жеке механизмдердің үлесі анықталмаған."];
export function m22R40(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m22R40Id,moduleId:22,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Hasegawa & Okamoto (1992). Parkinson’s disease with syncope associated with postprandial hypotension.",href:"https://pubmed.ncbi.nlm.nih.gov/1300258/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-22-${m22R40Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
