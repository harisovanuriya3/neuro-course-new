import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m23R33Id = "word-ink-conflict";
const steps:Step[] = [
 {
  "key": "rule",
  "correct": 1,
  "title": [
   "Что назвать?",
   "What should be named?",
   "Нені атау керек?"
  ],
  "data": [
   "На карточке слово «красный» печатается синим. Инструкция — назвать цвет чернил.",
   "The word “red” appears in blue. The rule is to name the ink color.",
   "«Қызыл» сөзі көкпен жазылған. Ереже — сияның түсін атау."
  ],
  "task": [
   "Какой ответ соответствует заданию?",
   "Which answer follows the task rule?",
   "Қай жауап ережеге сай?"
  ],
  "mechanism": [
   "Значение слова и цвет чернил могут активировать разные ответы; правило задаёт релевантный признак.",
   "Word meaning and ink may activate different answers; the rule specifies the relevant feature.",
   "Сөз мағынасы мен сия түсі әртүрлі жауапты белсендіруі мүмкін; ереже тиісті белгіні анықтайды."
  ],
  "options": [
   [
    "word",
    [
     "Красный.",
     "Red.",
     "Қызыл."
    ],
    [
     "Названо написанное слово.",
     "The written word was reported.",
     "Жазылған сөз айтылды."
    ],
    [
     "Эта стратегия отвечает на другую инструкцию.",
     "This follows a different instruction.",
     "Бұл басқа нұсқауға сай."
    ]
   ],
   [
    "ink",
    [
     "Синий.",
     "Blue.",
     "Көк."
    ],
    [
     "Ответ соответствует цвету чернил.",
     "The answer matches ink color.",
     "Жауап сия түсіне сәйкес."
    ],
    [
     "Правило требует выбрать нужный признак.",
     "The rule selects the relevant feature.",
     "Ереже тиісті белгіні таңдатады."
    ]
   ],
   [
    "both",
    [
     "Назвать оба цвета одним ответом.",
     "Give both colors as one response.",
     "Екі түсті бір жауапта айту."
    ],
    [
     "Вместо одного ответа даны два.",
     "Two responses are given rather than one.",
     "Бірдің орнына екі жауап берілді."
    ],
    [
     "Это меняет задачу сравнения.",
     "This changes the task being compared.",
     "Бұл салыстыру тапсырмасын өзгертеді."
    ]
   ]
  ]
 },
 {
  "key": "neutral",
  "correct": 2,
  "title": [
   "С чем сравнивать?",
   "What is the baseline?",
   "Немен салыстырамыз?"
  ],
  "data": [
   "Правильные ответы на цвет: несовпадение 690 мс, нейтральные слова 615 мс, совпадение 580 мс. Числа вымышлены.",
   "Correct ink responses: incongruent 690 ms, neutral words 615 ms, congruent 580 ms. Values are fictional.",
   "Дұрыс түс жауаптары: сәйкеспейтін 690 мс, бейтарап сөз 615 мс, сәйкес 580 мс. Сандар ойдан шығарылған."
  ],
  "task": [
   "Как оценить цену конфликта относительно нейтрального условия?",
   "How should conflict cost be estimated against neutral trials?",
   "Қақтығыс құнын бейтарап жағдаймен қалай салыстыру керек?"
  ],
  "mechanism": [
   "690 − 615 = 75 мс. Разность между крайними условиями включает также преимущество совпадения.",
   "690 − 615 = 75 ms. Comparing the extremes includes congruent facilitation as well.",
   "690 − 615 = 75 мс. Шеткі жағдайларды салыстыруға сәйкестік жеңілдігі де кіреді."
  ],
  "options": [
   [
    "extreme",
    [
     "690 − 580 = 110 мс — чистая цена конфликта.",
     "690 − 580 = 110 ms is the pure conflict cost.",
     "690 − 580 = 110 мс — таза қақтығыс құны."
    ],
    [
     "Сравнены оба крайних условия.",
     "Both extreme conditions were compared.",
     "Екі шеткі жағдай салыстырылды."
    ],
    [
     "Разность включает облегчение и конфликт.",
     "The gap includes facilitation and conflict.",
     "Айырма жеңілдеу мен қақтығысты қамтиды."
    ]
   ],
   [
    "facil",
    [
     "615 − 580 = 35 мс — цена несовместимости.",
     "615 − 580 = 35 ms is the incompatibility cost.",
     "615 − 580 = 35 мс — сәйкеспеу құны."
    ],
    [
     "Несовместимые пробы в расчёт не вошли.",
     "Incongruent trials were not used.",
     "Сәйкеспейтін сынамалар есепке кірмеді."
    ],
    [
     "Это оценка облегчения относительно базы.",
     "This estimates facilitation relative to baseline.",
     "Бұл бейтарапқа қатысты жеңілдікті бағалайды."
    ]
   ],
   [
    "cost",
    [
     "690 − 615 = 75 мс.",
     "690 − 615 = 75 ms.",
     "690 − 615 = 75 мс."
    ],
    [
     "Несовместимые пробы сравнены с нейтральными.",
     "Incongruent trials are compared to neutral ones.",
     "Сәйкеспейтін сынамалар бейтараппен салыстырылды."
    ],
    [
     "Учтено заданное контрольное условие.",
     "The specified baseline is used.",
     "Берілген бақылау қолданылды."
    ]
   ]
  ]
 },
 {
  "key": "accuracy",
  "correct": 0,
  "title": [
   "Время и ошибки",
   "Latency and errors",
   "Уақыт және қателер"
  ],
  "data": [
   "В дополнительной условной серии один режим быстрее, но даёт 8 ошибок, другой медленнее и даёт 2 ошибки.",
   "In another simulated block one mode is faster with 8 errors, the other slower with 2 errors.",
   "Басқа шартты блокта бір режим тез және 8 қате, екіншісі баяу және 2 қате береді."
  ],
  "task": [
   "Можно ли назвать быстрый режим безусловно лучшим?",
   "Is the faster mode unambiguously better?",
   "Тез режимді сөзсіз жақсы деуге бола ма?"
  ],
  "mechanism": [
   "Изменение критерия ответа может менять скорость и ошибки в разные стороны. Сравнивают оба показателя.",
   "Response criteria can change speed and errors in opposite directions. Compare both measures.",
   "Жауап өлшемі жылдамдық пен қатені қарама-қарсы өзгерте алады. Екі көрсеткіш те салыстырылады."
  ],
  "options": [
   [
    "trade",
    [
     "Нет, скорость возросла ценой большего числа ошибок.",
     "No, higher speed came with more errors.",
     "Жоқ, жылдамдықпен бірге қате өсті."
    ],
    [
     "Итог зависит от того, что считается успехом.",
     "The ranking depends on which outcome counts.",
     "Баға қандай нәтиже маңызды екеніне тәуелді."
    ],
    [
     "Один показатель не достаточно информативен.",
     "One measure alone is insufficient.",
     "Бір өлшем жеткіліксіз."
    ]
   ],
   [
    "fast",
    [
     "Да, готовность отвечать быстрее всегда лучше.",
     "Yes, faster responding is always better.",
     "Иә, тез жауап әрқашан жақсы."
    ],
    [
     "В быстром режиме больше ошибок.",
     "The faster mode has more errors.",
     "Тез режимде қате көп."
    ],
    [
     "Скорость не гарантирует точность.",
     "Speed does not guarantee accuracy.",
     "Жылдамдық дәлдікке кепіл емес."
    ]
   ],
   [
    "count",
    [
     "Учитывать только ошибки и удалить все времена.",
     "Use only errors and discard timing.",
     "Тек қатені алып, уақытты алып тастау."
    ],
    [
     "Тогда теряется различие времени.",
     "Timing differences are lost.",
     "Уақыт айырмасы жоғалады."
    ],
    [
     "Обе меры нужны для оценки обмена.",
     "Both measures are needed to judge the trade-off.",
     "Ымыраны бағалауға екі өлшем қажет."
    ]
   ]
  ]
 },
 {
  "key": "language",
  "correct": 1,
  "title": [
   "Сравнение языковых вариантов",
   "Comparing language versions",
   "Тіл нұсқаларын салыстыру"
  ],
  "data": [
   "В двух виртуальных версиях длина слов и скорость их обычного чтения различаются.",
   "In two simulated versions word length and ordinary reading speed differ.",
   "Екі шартты нұсқада сөз ұзындығы мен қалыпты оқу жылдамдығы әртүрлі."
  ],
  "task": [
   "Как уменьшить смешение языка и сложности стимула?",
   "How can language and stimulus difficulty be disentangled?",
   "Тіл мен стимул қиындығының араласуын қалай азайтамыз?"
  ],
  "mechanism": [
   "Внутри каждой версии нужен сопоставимый нейтральный контроль и сопоставимость стимулов, а не сравнение сырых времен между языками.",
   "Each version needs a comparable neutral baseline and comparable stimuli rather than raw cross-language times.",
   "Әр нұсқаға салыстырмалы бейтарап бақылау мен үйлесімді стимулдар қажет, шикі уақытты тікелей салыстыру жеткіліксіз."
  ],
  "options": [
   [
    "raw",
    [
     "Сравнить необработанные времена разных языков.",
     "Compare raw times across languages.",
     "Әртүрлі тілдің шикі уақытын салыстыру."
    ],
    [
     "Базовая скорость чтения тоже различается.",
     "Baseline reading speed also differs.",
     "Бастапқы оқу жылдамдығы да әртүрлі."
    ],
    [
     "Различие нельзя приписать только конфликту.",
     "Not all of the difference can be attributed to conflict.",
     "Айырманы тек қақтығысқа жатқызуға болмайды."
    ]
   ],
   [
    "control",
    [
     "Сопоставить слова и сравнить конфликт с местной нейтральной базой.",
     "Match words and compare conflict to a within-language neutral baseline.",
     "Сөздерді сәйкестендіріп, қақтығысты сол тілдің бейтарап бақылауымен салыстыру."
    ],
    [
     "У каждой версии своя сравнимая база.",
     "Each version has a matched baseline.",
     "Әр нұсқаның салыстырмалы бақылауы бар."
    ],
    [
     "Это уменьшает альтернативу общей скорости чтения.",
     "This reduces a baseline-reading-speed explanation.",
     "Бұл жалпы оқу жылдамдығының ықпалын азайтады."
    ]
   ],
   [
    "colors",
    [
     "Сравнить цвет фона экрана вместо ответов.",
     "Compare screen background hues instead of responses.",
     "Жауап орнына экран фонының түсін салыстыру."
    ],
    [
     "Задержки ответа не измерены этим сравнением.",
     "This comparison does not measure response times.",
     "Бұл салыстыру жауап уақытын өлшемейді."
    ],
    [
     "Оно не отвечает на поставленный вопрос.",
     "It does not address the question.",
     "Бұл қойылған сұраққа жауап бермейді."
    ]
   ]
  ]
 },
 {
  "key": "source",
  "correct": 2,
  "title": [
   "Что именно конфликтует?",
   "What competes?",
   "Не бәсекелеседі?"
  ],
  "data": [
   "Наблюдалось замедление при противоречии слова и цвета, но нет прямой записи нейронной активности.",
   "Ink–word mismatch slowed responses, but no neural activity was recorded.",
   "Сөз бен түс сәйкес келмегенде жауап баяулады; нейрондық жазба жоқ."
  ],
  "task": [
   "Какой вывод о механизме допустим?",
   "What mechanistic inference is defensible?",
   "Механизм туралы қай тұжырым негізді?"
  ],
  "mechanism": [
   "Результат согласуется с конкуренцией признаков и ответов, но поведенческое время не выделяет одну нейронную цепь.",
   "The result fits competition between features and responses, but latency does not isolate a neural circuit.",
   "Нәтиже белгі мен жауап бәсекесіне сай, бірақ уақыт бір нейрондық тізбекті дараламайды."
  ],
  "options": [
   [
    "tract",
    [
     "Измерена точная активность одного тракта.",
     "The activity of one specific tract was measured.",
     "Нақты бір жолдың белсенділігі өлшенді."
    ],
    [
     "Нервные сигналы не записывались.",
     "No neural signals were recorded.",
     "Нейрондық сигнал жазылмады."
    ],
    [
     "Это поведенческое измерение.",
     "This is a behavioral measure.",
     "Бұл мінез-құлық өлшемі."
    ]
   ],
   [
    "colorloss",
    [
     "Замедление само доказывает потерю цветового зрения.",
     "Slowing proves loss of color vision.",
     "Баяулау түс көруінің жоғалуын дәлелдейді."
    ],
    [
     "В нейтральных пробах цвет назывался правильно.",
     "Ink was named correctly in neutral trials.",
     "Бейтарапта түс дұрыс аталды."
    ],
    [
     "Интерференция не равна нарушению различения цветов.",
     "Interference is not color-vision loss.",
     "Интерференция түс ажыратудың жоғалуы емес."
    ]
   ],
   [
    "competition",
    [
     "Конкуренция ответа — правдоподобная гипотеза без точной локализации.",
     "Response competition is plausible without precise localization.",
     "Жауап бәсекесі — нақты локализациясыз қисынды болжам."
    ],
    [
     "Ответ формулирует процесс, не очаг.",
     "This names a process, not a lesion.",
     "Бұл ошақты емес, үдерісті атайды."
    ],
    [
     "Такова граница измерения.",
     "That matches the measurement limits.",
     "Бұл өлшем шегіне сай."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Подпись к симуляции",
   "Simulation caption",
   "Симуляция сипаттамасы"
  ],
  "data": [
   "Все числа условные, а данные получены в одном вымышленном задании.",
   "All figures are fictional and concern one simulated task.",
   "Сандар шартты және бір ойдан шығарылған тапсырмаға қатысты."
  ],
  "task": [
   "Какая подпись не переоценивает результат?",
   "Which caption stays within the data?",
   "Қай түсіндірме дерек шегінде қалады?"
  ],
  "mechanism": [
   "Конкретный контраст характеризует выполнение в данных условиях, а не диагноз или стабильную способность человека.",
   "The contrast describes performance under these conditions, not a diagnosis or stable ability.",
   "Айырма осы жағдайдағы орындауды сипаттайды, диагноз не тұрақты қабілет емес."
  ],
  "options": [
   [
    "bounded",
    [
     "В модели несовместимость добавила 75 мс относительно нейтральных проб.",
     "In the model incongruence added 75 ms relative to neutral trials.",
     "Модельде сәйкеспеу бейтарап сынамадан 75 мс ұзақ болды."
    ],
    [
     "Сообщён расчёт и его база.",
     "The estimate and baseline are stated.",
     "Есеп пен оның бақылауы айтылған."
    ],
    [
     "Это описательная модель, не норма.",
     "This is a descriptive model, not a norm.",
     "Бұл сипаттамалық модель, норма емес."
    ]
   ],
   [
    "trait",
    [
     "75 мс — постоянное свойство человека.",
     "75 ms is a fixed personal trait.",
     "75 мс адамның тұрақты қасиеті."
    ],
    [
     "Других условий и сессий нет.",
     "Other settings and sessions are absent.",
     "Басқа жағдай не сессия жоқ."
    ],
    [
     "Устойчивость признака не измерена.",
     "Stability was not measured.",
     "Қасиет тұрақтылығы өлшенбеді."
    ]
   ],
   [
    "disorder",
    [
     "Клиническое расстройство доказано.",
     "A clinical disorder is established.",
     "Клиникалық бұзылыс дәлелденді."
    ],
    [
     "Клинической оценки не было.",
     "No clinical assessment was conducted.",
     "Клиникалық бағалау жүргізілмеді."
    ],
    [
     "Модель не является диагнозом.",
     "A model does not diagnose.",
     "Модель диагноз емес."
    ]
   ]
  ]
 }
];
const opening:T = ["На экране виртуальной лаборатории показаны слова. Правило ответа задаётся отдельно.", "A virtual lab displays words and separately specifies the response rule.", "Виртуалды зертханада сөздер көрсетіліп, жауап ережесі бөлек беріледі."];
const title:T = ["Слово и цвет чернил", "The word and its ink", "Сөз және сия түсі"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Исходная работа обосновывает интерференцию при назывании цвета. Числа и отдельные экраны здесь вымышлены.", "The original study informs interference in color naming. Values and screens are fictional.", "Бастапқы зерттеу түс атауындағы интерференцияны негіздейді. Сандар мен экрандар ойдан шығарылған."];
const caption:T = ["Разница совместима с конкуренцией ответа; сама по себе она не измеряет отдельную нейронную систему, диагноз или устойчивую черту.", "The contrast fits response competition; it does not by itself identify a neural system, diagnosis, or stable trait.", "Айырма жауап бәсекесіне сай, бірақ нейрондық жүйені, диагнозды не тұрақты қасиетті жеке анықтамайды."];
export function m23R33(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m23R33Id,moduleId:23,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Stroop (1935). Studies of interference in serial verbal reactions.",href:"https://doi.org/10.1037/h0054651"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-23-${m23R33Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
