import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m22R39Id = "one-sided-heat-response";
const steps:Step[] = [
 {
  "key": "rest",
  "correct": 1,
  "title": [
   "Покой и жалоба",
   "Rest and symptoms",
   "Тыныштық пен шағым"
  ],
  "data": [
   "В покое асимметрии покраснения или пота не обнаружено.",
   "At rest there was no asymmetric facial flushing or sweating.",
   "Тыныштықта беттің қызаруы не терлеу асимметриясы байқалмаған."
  ],
  "task": [
   "Отменяет ли это описанные эпизоды?",
   "Does that invalidate the reported episodes?",
   "Бұл айтылған эпизодтарды жоққа шығара ма?"
  ],
  "mechanism": [
   "Автономный выход меняется между покоем и состоянием тепловой нагрузки.",
   "Autonomic output varies between rest and thermal challenge.",
   "Автономдық жауап тыныштық пен жылулық жүктемеде өзгеше."
  ],
  "options": [
   [
    "yes",
    [
     "Да, любой автономный симптом постоянен.",
     "Yes, autonomic symptoms must be constant.",
     "Иә, автономдық белгі тұрақты болуы тиіс."
    ],
    [
     "Жалоба возникала в особых условиях.",
     "Symptoms occurred under particular conditions.",
     "Шағым белгілі шарттарда пайда болған."
    ],
    [
     "Условность реакции ожидаема.",
     "A state-dependent sign is possible.",
     "Күйге тәуелді белгі болуы мүмкін."
    ]
   ],
   [
    "state",
    [
     "Нет; сравнить запись покоя с эпизодами.",
     "No; compare resting records with the episodes.",
     "Жоқ; тыныштық пен эпизод жазбаларын салыстыру."
    ],
    [
     "Данные относятся к разным состояниям.",
     "Records describe different states.",
     "Деректер әртүрлі күйге қатысты."
    ],
    [
     "Оба наблюдения сохраняются.",
     "Both findings are retained.",
     "Екі бақылау да сақталады."
    ]
   ],
   [
    "fever",
    [
     "Доказана постоянная лихорадка.",
     "A persistent fever is established.",
     "Тұрақты қызба дәлелденді."
    ],
    [
     "Постоянной красноты не было.",
     "Persistent flushing was absent.",
     "Тұрақты қызару болмаған."
    ],
    [
     "Эпизоды не устанавливают лихорадку.",
     "Episodes do not establish fever.",
     "Эпизодтар қызбаны дәлелдемейді."
    ]
   ]
  ]
 },
 {
  "key": "side",
  "correct": 2,
  "title": [
   "Покрасневшая и менее активная стороны",
   "Flushed versus less responsive side",
   "Қызарған және әлсіз жауап жағы"
  ],
  "data": [
   "В анамнезе при нагрузке и согревании краснела и потела левая половина лица. Авторы заподозрили уменьшение правого симпатического ответа.",
   "History described left flushing and sweating with exertion or warming. The authors suspected reduced right sympathetic response.",
   "Күш түсу не жылынуда беттің сол жағы қызарып, терлеген. Авторлар оң симпатикалық жауап төмен болуы мүмкін деп болжаған."
  ],
  "task": [
   "Какая интерпретация сохраняет разницу между признаком и гипотезой?",
   "Which reading separates the observed side from the suspected side?",
   "Қай түсіндірме байқалған жағын болжамдағы жақтан ажыратады?"
  ],
  "mechanism": [
   "Сохранная сторона может выглядеть более активной из-за снижения ответа противоположной, менее заметной стороны.",
   "The more visible response may come from the relatively preserved side if output is reduced contralaterally.",
   "Қарсы жақтың жауабы әлсіресе, сақталған жақ белсендірек көрінуі мүмкін."
  ],
  "options": [
   [
    "mustleft",
    [
     "Краснота сама доказывает повреждение слева.",
     "Flushing proves damage on the left.",
     "Қызару сол жақ зақымды дәлелдейді."
    ],
    [
     "Краснота слева — наблюдение, не локализация повреждения.",
     "Left flushing is an observation, not lesion localization.",
     "Сол жақ қызару — бақылау, зақым орны емес."
    ],
    [
     "Нужна интерпретация сравнения сторон.",
     "Side comparison needs interpretation.",
     "Екі жақты түсіндіру керек."
    ]
   ],
   [
    "same",
    [
     "Пот и цвет были одинаковыми справа и слева.",
     "Sweat and color were identical on both sides.",
     "Тер мен түс екі жақта бірдей болған."
    ],
    [
     "В эпизодах описана левая асимметрия.",
     "Episodes showed left-sided predominance.",
     "Эпизодта сол жақ басым болған."
    ],
    [
     "Это исключает описание как симметричное.",
     "It is not a symmetric episode.",
     "Бұл симметриялы эпизод емес."
    ]
   ],
   [
    "contralateral",
    [
     "Левый видимый ответ совместим с более слабой правой симпатической реакцией.",
     "Visible left output is compatible with reduced right sympathetic response.",
     "Көрінген сол жауап оң симпатикалық реакция әлсіздігіне сай."
    ],
    [
     "Это соответствует гипотезе авторов.",
     "This matches the authors’ hypothesis.",
     "Бұл авторлар болжамына сай."
    ],
    [
     "Гипотеза не объявлена измеренной локализацией.",
     "The hypothesis is not stated as measured localization.",
     "Болжам өлшенген орналасу деп айтылмайды."
    ]
   ]
  ]
 },
 {
  "key": "context",
  "correct": 0,
  "title": [
   "Что запускало эпизоды?",
   "What accompanied episodes?",
   "Эпизодтар қашан болған?"
  ],
  "data": [
   "Эпизоды описаны при физической нагрузке и согревании; в покое их не видели.",
   "Episodes were linked to exertion and warming, not observed at rest.",
   "Эпизодтар күш түскенде және жылынғанда болған, тыныштықта байқалмаған."
  ],
  "task": [
   "Какой физиологический контекст лучше соответствует жалобе?",
   "Which physiological context best fits the report?",
   "Шағымға қай физиологиялық контекст сәйкес?"
  ],
  "mechanism": [
   "Нагрузка и тепло требуют регулирования кровотока кожи и потоотделения, проявляя асимметрию выхода.",
   "Heat and exertion engage cutaneous blood flow and sweat regulation, revealing asymmetric output.",
   "Жылу мен күш тері қан ағыны мен терлеуді реттеуді қажет етіп, жауап асимметриясын көрсетеді."
  ],
  "options": [
   [
    "thermal",
    [
     "Терморегуляторная нагрузка сопровождается кожным ответом.",
     "Thermoregulatory demand accompanies skin responses.",
     "Жылулық жүктеме тері жауабымен қатар жүреді."
    ],
    [
     "В истории указаны тепло и физическая нагрузка.",
     "History lists warmth and exertion.",
     "Тарихта жылу мен күш көрсетілген."
    ],
    [
     "Контекст согласуется с функцией симпатического выхода.",
     "The context fits sympathetic skin output.",
     "Контекст симпатикалық тері жауабына сай."
    ]
   ],
   [
    "gustatory",
    [
     "Реакцию документировали только при еде.",
     "Only meals accompanied reactions.",
     "Реакция тек тамақтанғанда болған."
    ],
    [
     "Такой триггер в этой истории не отмечен.",
     "A meal trigger was not reported.",
     "Тамақ түрткісі сипатталмаған."
    ],
    [
     "Не смешивайте разные причины лицевого пота.",
     "Do not conflate different patterns of facial sweating.",
     "Бет терлеуінің әртүрлі көрінісін шатастырмаңыз."
    ]
   ],
   [
    "constant",
    [
     "Это постоянное изменение цвета вне условий.",
     "The facial pattern is constant across states.",
     "Бет түсі барлық күйде тұрақты өзгерген."
    ],
    [
     "В покое различие не отметили.",
     "No asymmetry was detected at rest.",
     "Тыныштықта асимметрия байқалмаған."
    ],
    [
     "Признак зависит от состояния.",
     "The sign depends on state.",
     "Белгі күйге тәуелді."
    ]
   ]
  ]
 },
 {
  "key": "eyes",
  "correct": 1,
  "title": [
   "Другие признаки",
   "Other signs",
   "Басқа белгілер"
  ],
  "data": [
   "Авторы не обнаружили птоза или миоза. Неврологический осмотр описан как нормальный.",
   "The authors found no ptosis or miosis; the neurological examination was described as normal.",
   "Авторлар птоз не миоз таппаған; неврологиялық тексеру қалыпты деп сипатталған."
  ],
  "task": [
   "Как использовать отрицательные находки?",
   "How should the negative findings be used?",
   "Теріс деректерді қалай қолданамыз?"
  ],
  "mechanism": [
   "Нет оснований добавлять глазные проявления, которых не наблюдали. Их отсутствие не отменяет отдельно описанный кожный ответ.",
   "Do not add ocular signs that were not observed. Their absence does not negate the skin findings.",
   "Байқалмаған көз белгілерін қоспау керек. Олардың жоқтығы тері жауабын жоққа шығармайды."
  ],
  "options": [
   [
    "horner",
    [
     "Птоз и миоз наблюдались.",
     "Ptosis and miosis were present.",
     "Птоз және миоз байқалған."
    ],
    [
     "Статья прямо сообщает их отсутствие.",
     "Their absence is stated.",
     "Мақала олардың жоқтығын айтады."
    ],
    [
     "Нельзя дописывать признаки.",
     "Do not add unreported findings.",
     "Жоқ белгілерді қоспау керек."
    ]
   ],
   [
    "separate",
    [
     "Указать сохранность наблюдавшихся глазных признаков и отдельно кожную асимметрию.",
     "Record the absence of ocular findings separately from the cutaneous asymmetry.",
     "Көз белгілерінің жоқтығын тері асимметриясынан бөлек көрсету."
    ],
    [
     "Две системы описаны раздельно.",
     "The findings are kept separate.",
     "Екі дерек бөлек сақталған."
    ],
    [
     "Отрицательные данные не аннулируют жалобу.",
     "Negative findings do not invalidate the complaint.",
     "Теріс дерек шағымды жоққа шығармайды."
    ]
   ],
   [
    "all",
    [
     "Нормальный осмотр исключает все симпатические нарушения.",
     "A normal exam excludes all sympathetic dysfunction.",
     "Қалыпты тексеру барлық симпатикалық бұзылысты жоққа шығарады."
    ],
    [
     "Кожный эпизод всё равно описан.",
     "The skin episodes remain documented.",
     "Тері эпизодтары бәрібір берілген."
    ],
    [
     "Один набор признаков не проверяет все выходы.",
     "One set of signs does not test all outputs.",
     "Бір белгілер тобы барлық шығысты тексермейді."
    ]
   ]
  ]
 },
 {
  "key": "cause",
  "correct": 2,
  "title": [
   "Анамнез и причинность",
   "History versus cause",
   "Тарих және себеп"
  ],
  "data": [
   "Эпизоды начались после перенесённого вмешательства. Авторы заподозрили правостороннее симпатическое повреждение.",
   "Episodes began after a prior intervention. The authors suspected right sympathetic injury.",
   "Эпизодтар бұрынғы араласудан кейін басталған. Авторлар оң симпатикалық зақымды болжаған."
  ],
  "task": [
   "Порядок событий доказывает точный очаг?",
   "Does event order establish the exact injury site?",
   "Оқиға реті нақты ошақты дәлелдей ме?"
  ],
  "mechanism": [
   "Временная связь поддерживает подозрение, но не анатомическую верификацию или исключение других причин.",
   "Timing supports suspicion but not anatomical confirmation or exclusion of alternatives.",
   "Уақыттық байланыс болжамды қолдайды, анатомиялық дәлел не баламаларды жоққа шығармайды."
  ],
  "options": [
   [
    "certain",
    [
     "Точный узел подтверждён одним анамнезом.",
     "History alone confirms the exact ganglion.",
     "Тарихтың өзі нақты түйінді растайды."
    ],
    [
     "Прямой верификации уровня нет.",
     "The exact level was not verified.",
     "Нақты деңгей расталмаған."
    ],
    [
     "Время не локализует повреждение.",
     "Timing does not localize injury.",
     "Уақыт зақым орнын анықтамайды."
    ]
   ],
   [
    "none",
    [
     "Временная последовательность не имеет значения.",
     "Timing is irrelevant.",
     "Уақыт ретінің маңызы жоқ."
    ],
    [
     "Авторы использовали её как контекст гипотезы.",
     "The authors used it to inform their hypothesis.",
     "Авторлар оны болжамға мәнмәтін ретінде қолданған."
    ],
    [
     "Поддержка гипотезы отличается от доказательства.",
     "Support differs from proof.",
     "Қолдау дәлелден бөлек."
    ]
   ],
   [
    "qualified",
    [
     "История поддерживает гипотезу, но не доказывает уровень или причину.",
     "History supports the hypothesis without proving level or cause.",
     "Тарих болжамды қолдайды, деңгей мен себепті дәлелдемейді."
    ],
    [
     "Неопределённость сохранена.",
     "Uncertainty is retained.",
     "Белгісіздік сақталған."
    ],
    [
     "Это соответствует языку авторского подозрения.",
     "This matches the authors’ tentative interpretation.",
     "Бұл авторлар болжамының тіліне сай."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Краткая запись",
   "Concise chart statement",
   "Қысқа жазба"
  ],
  "data": [
   "В одном опубликованном наблюдении проявлялась асимметрия, зависевшая от состояния.",
   "In one report, facial asymmetry depended on the state.",
   "Бір жарияланған жағдайда бет асимметриясы күйге тәуелді болған."
  ],
  "task": [
   "Что включить в заключение?",
   "What belongs in the conclusion?",
   "Қорытындыға не кіреді?"
  ],
  "mechanism": [
   "Указать наблюдаемую сторону, условия и гипотезу отдельно. Один случай не даёт универсального диагноза.",
   "Separate the observed side, context and hypothesis. A single report does not establish a universal rule.",
   "Байқалған жақты, жағдайды және болжамды бөлек көрсету. Бір жағдай әмбебап ереже бермейді."
  ],
  "options": [
   [
    "bounded",
    [
     "Слева виден ответ в описанных условиях; более слабый правый выход возможен.",
     "Left-sided response occurred under the reported conditions; reduced right output is possible.",
     "Сипатталған шартта сол жауап байқалған; оң жауап әлсіз болуы мүмкін."
    ],
    [
     "Подпись разделяет наблюдение и гипотезу.",
     "Facts and hypothesis are separate.",
     "Бақылау мен болжам бөлек."
    ],
    [
     "Это уровень выводов одного случая.",
     "It stays within a single case.",
     "Бұл бір жағдай деңгейіндегі тұжырым."
    ]
   ],
   [
    "bilat",
    [
     "Выход одинаково отсутствовал с двух сторон.",
     "Both sides had equally absent output.",
     "Екі жақтағы жауап бірдей болмаған."
    ],
    [
     "Слева были видимыми пот и краснота.",
     "Left sweating and flushing were visible.",
     "Сол жақ терлеп, қызарған."
    ],
    [
     "Сторонняя разница не должна исчезнуть из описания.",
     "The asymmetry belongs in the summary.",
     "Асимметрияны сипаттамадан алып тастамау керек."
    ]
   ],
   [
    "every",
    [
     "Любая краснота на одной стороне имеет ту же причину.",
     "All one-sided flushing has this cause.",
     "Біржақты қызарудың себебі әрқашан осы."
    ],
    [
     "Разобран один человек.",
     "Only one person is discussed.",
     "Бір адам ғана талданған."
    ],
    [
     "Другие причины остаются возможны.",
     "Other causes remain possible.",
     "Басқа себептер мүмкін."
    ]
   ]
  ]
 }
];
const opening:T = ["Пациент сообщил, что при согревании или нагрузке одна сторона лица краснеет и потеет заметнее другой.", "The patient reported that warming or exertion made one side of the face flush and sweat more than the other.", "Пациент жылынғанда не күш түскенде бетінің бір жағы көбірек қызарып, терлейтінін айтқан."];
const title:T = ["Две стороны лица", "Two sides of the face", "Беттің екі жағы"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Включено одно опубликованное наблюдение. Возраст, фотографии, подробности операции и рекомендации исключены.", "One published case is included. Age, photographs, procedure details, and recommendations are omitted.", "Бір жарияланған жағдай қамтылды. Жас, фотосурет, операция бөлшектері және ұсынымдар берілмейді."];
const caption:T = ["Заметная сторона не обязательно повреждённая; причина и уровень симпатического нарушения остаются предположениями.", "The more visible side is not necessarily the impaired side; cause and level of sympathetic dysfunction remain hypotheses.", "Айқын көрінген жақ міндетті түрде зақымдалған жақ емес; симпатикалық бұзылыстың себебі мен деңгейі болжам болып қалады."];
export function m22R39(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m22R39Id,moduleId:22,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Jung et al. (2015). Iatrogenic Harlequin syndrome: a new case.",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4323587/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-22-${m22R39Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
