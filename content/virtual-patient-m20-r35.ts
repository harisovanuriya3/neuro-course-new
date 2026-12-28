import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m20R35Id = "crowded-letter";
const steps:Step[] = [
 {
  "key": "alone",
  "correct": 1,
  "title": [
   "Распознана ли одиночная цель?",
   "Is the isolated target identified?",
   "Жалғыз нысана таныла ма?"
  ],
  "data": [
   "При свободном от соседей предъявлении буквы доступны правильные ответы. Условие с соседями ещё не сравнивали.",
   "Correct letter reports occur for isolated targets. Neighboring symbols have not been compared yet.",
   "Жалғыз әріптерге дұрыс жауап берілген. Көрші таңбалар жағдайы әлі салыстырылмаған."
  ],
  "task": [
   "Какое сравнение отделит влияние соседей от исходной сложности буквы?",
   "What distinguishes a neighbor effect from basic letter difficulty?",
   "Көрші ықпалын әріптің бастапқы қиындығынан не ажыратады?"
  ],
  "mechanism": [
   "Сравнивать следует одинаковую цель в одном месте экрана и с одинаковым временем, меняя только соседей.",
   "Match target, retinal location and timing while varying neighbors.",
   "Нысана, торқабықтағы орны мен уақыт бірдей болып, тек көршілер өзгеруі керек."
  ],
  "options": [
   [
    "small",
    [
     "В условии с соседями уменьшить цель.",
     "Shrink the target only with neighbors.",
     "Көршілер барда нысананы кішірейту."
    ],
    [
     "Теперь меняется и высота буквы.",
     "Letter size now changes too.",
     "Әріп өлшемі де өзгереді."
    ],
    [
     "Размер может сам повлиять на ответ.",
     "Size alone could affect recognition.",
     "Өлшем жауапқа өзі әсер етуі мүмкін."
    ]
   ],
   [
    "matched",
    [
     "Показать ту же букву отдельно и рядом с соседями при прочих равных.",
     "Compare the same letter alone and with neighbors under matched conditions.",
     "Бірдей жағдайда сол әріпті жеке және көршілерімен көрсету."
    ],
    [
     "Цель и место сохраняются, меняются соседи.",
     "Target and location match; neighbors change.",
     "Нысана мен орын сақталады, көршілер өзгереді."
    ],
    [
     "Выделяется её зависимость от окружения.",
     "This isolates dependence on context.",
     "Қоршауға тәуелділік дараланады."
    ]
   ],
   [
    "center",
    [
     "Показать одиночную цель в центре, а соседнюю сбоку.",
     "Put the isolated target centrally and the flanked target off-center.",
     "Жалғыз нысананы ортада, көршілері барын шетте көрсету."
    ],
    [
     "Место цели изменилось одновременно с окружением.",
     "Target location and neighborhood both change.",
     "Нысана орны мен көршілері бірге өзгереді."
    ],
    [
     "Эксцентриситет остаётся объяснением.",
     "Eccentricity remains an alternative.",
     "Эксцентриситет балама болып қалады."
    ]
   ]
  ]
 },
 {
  "key": "spacing",
  "correct": 2,
  "title": [
   "Влияет ли интервал?",
   "Does spacing matter?",
   "Аралық әсер ете ме?"
  ],
  "data": [
   "При неизменных букве и позиции: отдельно верны 18/20, с близкими соседями 9/20, с более далёкими 17/20. Числа условные.",
   "With matched letter and position: isolated 18/20, near flankers 9/20, wide flankers 17/20. Values are fictional.",
   "Әріп пен орны бірдей: жалғыз 18/20, жақын көршілерде 9/20, алыста 17/20 дұрыс. Сандар шартты."
  ],
  "task": [
   "Какое свойство окружения связано со снижением точности?",
   "What property of the context relates to poorer identification?",
   "Қоршаудың қай қасиеті танудың нашарлауымен байланысты?"
  ],
  "mechanism": [
   "Увеличение интервала при той же цели почти вернуло точность одиночного предъявления.",
   "Wider spacing nearly restored isolated identification with the same target.",
   "Сол нысанада аралықты ұлғайту жалғыз көрсетілім дәлдігін дерлік қалпына келтірді."
  ],
  "options": [
   [
    "letter",
    [
     "Буква вообще не различима в этом месте.",
     "The letter cannot be identified at that location at all.",
     "Әріп бұл жерде мүлде танылмайды."
    ],
    [
     "Одиночная цель верно названа в 18 пробах.",
     "The isolated target was identified on 18 trials.",
     "Жеке нысана 18 сынамада дұрыс аталған."
    ],
    [
     "Низкая точность зависит от условия.",
     "Low accuracy depends on condition.",
     "Төмен дәлдік жағдайға тәуелді."
    ]
   ],
   [
    "all",
    [
     "Соседи вредят одинаково на любом расстоянии.",
     "Neighbors impair identification equally at any spacing.",
     "Көршілер кез келген аралықта бірдей кедергі."
    ],
    [
     "Оценки 9 и 17 различаются.",
     "The scores of 9 and 17 differ.",
     "9 және 17 нәтижелері әртүрлі."
    ],
    [
     "Расстояние имеет значение в модели.",
     "Spacing matters in the model.",
     "Аралықтың модельде маңызы бар."
    ]
   ],
   [
    "near",
    [
     "Именно близость соседей связана с потерей точности.",
     "Nearness of neighbors is linked to lower accuracy.",
     "Дәлдіктің төмендеуі көршілердің жақындығымен байланысты."
    ],
    [
     "Цель не менялась, результат зависел от интервала.",
     "The target remained fixed while spacing mattered.",
     "Нысана сақталды, нәтиже аралыққа тәуелді."
    ],
    [
     "Это соответствует зрительному скучиванию.",
     "The pattern fits visual crowding.",
     "Көрініс көру топтасуына сай."
    ]
   ]
  ]
 },
 {
  "key": "detection",
  "correct": 0,
  "title": [
   "Увидеть или назвать?",
   "Detection versus identification",
   "Көру ме, атау ма?"
  ],
  "data": [
   "В дополнительных условных пробах цель обнаружена в 19/20 случаев и отдельно, и с близкими соседями; правильное называние с соседями снижено.",
   "Additional simulated detection is 19/20 both alone and near flankers; correct identification is lower with flankers.",
   "Қосымша шартты сынамада жеке де, жақын көршімен де нысана 19/20 байқалды; көршімен дұрыс атау азайды."
  ],
  "task": [
   "Что показало сопоставление?",
   "What does the comparison show?",
   "Салыстыру нені көрсетті?"
  ],
  "mechanism": [
   "Видимость цели и доступность её пространственно связанной идентичности могут расходиться.",
   "Knowing a target is present and being able to identify it can dissociate.",
   "Нысананың барын байқау мен оның қандай екенін тану алшақтауы мүмкін."
  ],
  "options": [
   [
    "valid",
    [
     "Цель обнаруживается, хотя её символ труднее назвать.",
     "The target remains detectable although harder to identify.",
     "Нысана байқалады, бірақ таңбаны тану қиын."
    ],
    [
     "Детекция стабильна, идентификация меняется.",
     "Detection stays stable while identification changes.",
     "Байқау тұрақты, тану өзгереді."
    ],
    [
     "Цель не стала полностью невидимой.",
     "The target did not become invisible.",
     "Нысана мүлде көрінбей қалған жоқ."
    ]
   ],
   [
    "lost",
    [
     "Обе способности снизились одинаково.",
     "Both abilities declined equally.",
     "Екі қабілет те бірдей төмендеді."
    ],
    [
     "Детекция осталась на 19/20.",
     "Detection remained 19/20.",
     "Байқау 19/20 қалды."
    ],
    [
     "Одинакового снижения нет.",
     "Equal decline was not observed.",
     "Бірдей төмендеу байқалмады."
    ]
   ],
   [
    "sound",
    [
     "Результат отражает слуховую маскировку.",
     "The outcome reflects auditory masking.",
     "Нәтиже есту бүркемелеуін көрсетеді."
    ],
    [
     "Использовались зрительные символы.",
     "Visual symbols were used.",
     "Көру таңбалары қолданылды."
    ],
    [
     "Методика не измеряла слух.",
     "Hearing was not measured.",
     "Есту өлшенбеді."
    ]
   ]
  ]
 },
 {
  "key": "position",
  "correct": 1,
  "title": [
   "Почему контролируют взгляд?",
   "Why control gaze?",
   "Көзқарасты неге бақылаймыз?"
  ],
  "data": [
   "При смене взгляда цель оказывается на другом расстоянии от центральной точки зрения. Условная камера отмечает фиксацию.",
   "A gaze shift places the target at a different distance from the point of fixation. A simulated monitor flags fixation.",
   "Көз қозғалғанда нысана қарау нүктесінен басқа қашықтыққа түседі. Шартты камера фиксацияны белгілейді."
  ],
  "task": [
   "Почему нельзя смешивать такие пробы?",
   "Why should those trials not be pooled indiscriminately?",
   "Мұндай сынамаларды неге араластыруға болмайды?"
  ],
  "mechanism": [
   "Расположение цели относительно взгляда может влиять и на её узнавание, и на действие соседей.",
   "Target position relative to fixation can affect recognition and the influence of neighbors.",
   "Нысананың қарау нүктесіне қатысты орны тануға да, көрші ықпалына да әсер етеді."
  ],
  "options": [
   [
    "timeonly",
    [
     "Фиксация нужна лишь для проверки часов.",
     "Fixation is only a clock check.",
     "Фиксация тек уақытты тексеруге қажет."
    ],
    [
     "Дорожка отражает пространственное положение взгляда.",
     "The trace records spatial position of gaze.",
     "Жазба көзқарастың кеңістіктік орнын көрсетеді."
    ],
    [
     "Это пространственный контроль.",
     "It is a spatial control.",
     "Бұл кеңістіктік бақылау."
    ]
   ],
   [
    "ecc",
    [
     "Смещение взгляда меняет положение цели на сетчатке.",
     "Gaze shifts change retinal target location.",
     "Көзқарас ығысса, торқабықтағы нысана орны өзгереді."
    ],
    [
     "Сопоставление ограничено устойчивой фиксацией.",
     "The contrast is restricted to stable fixation.",
     "Салыстыру тұрақты фиксациямен шектеледі."
    ],
    [
     "Влияние расстояния до фиксации становится контролируемым.",
     "Distance from fixation is better controlled.",
     "Қарау нүктесінен қашықтық жақсырақ бақыланады."
    ]
   ],
   [
    "equal",
    [
     "Положение цели относительно взгляда всегда одно и то же.",
     "Target position relative to gaze is invariant.",
     "Нысананың көзқарасқа қатысты орны әрдайым бірдей."
    ],
    [
     "При заметном сдвиге оно изменилось.",
     "It changes with a gaze shift.",
     "Көз ығысса, орын өзгереді."
    ],
    [
     "Экранные координаты не равны координатам сетчатки.",
     "Screen coordinates are not retinal coordinates.",
     "Экран координаттары торқабық координаттарына тең емес."
    ]
   ]
  ]
 },
 {
  "key": "mechanism",
  "correct": 2,
  "title": [
   "Замена соседом",
   "Reporting a neighbor",
   "Көрші таңбаны айту"
  ],
  "data": [
   "В модели среди ошибок встречаются ответы соседним символом, но есть и другие неверные ответы.",
   "In the model, some errors report a neighboring symbol, but other errors also occur.",
   "Модельде кей қате жауапта көрші таңба айтылады, бірақ басқа қателер де бар."
  ],
  "task": [
   "Доказывает ли это один способ обработки?",
   "Does this prove one processing mechanism?",
   "Бұл жалғыз өңдеу механизмін дәлелдей ме?"
  ],
  "mechanism": [
   "Замены согласуются с нарушенным связыванием позиции и символа, но сходное распределение могут давать и другие процессы.",
   "Substitutions fit impaired binding of symbol and position; other processes can yield similar errors.",
   "Көршіге ауыстыру таңба мен орынды байланыстыру қиындығына сай; ұқсас қатені басқа үдерістер де бере алады."
  ],
  "options": [
   [
    "pool",
    [
     "Доказано единственное усреднение признаков.",
     "A unique feature-averaging process is proven.",
     "Жалғыз белгі орташалау үдерісі дәлелденді."
    ],
    [
     "Процессы не были разделены вмешательством.",
     "Processes were not separated experimentally.",
     "Үдерістер экспериментпен бөлек ажыратылмаған."
    ],
    [
     "Один рисунок ошибок не устанавливает механизм.",
     "One error pattern cannot identify a mechanism.",
     "Бір қате көрінісі механизмді анықтамайды."
    ]
   ],
   [
    "noerror",
    [
     "Соседний символ всегда должен считаться верным.",
     "A neighbor response should always count as correct.",
     "Көрші таңба жауабы үнемі дұрыс саналуы керек."
    ],
    [
     "Инструкция задаёт центральную цель.",
     "The instruction specifies the target.",
     "Ереже ортадағы нысананы белгілейді."
    ],
    [
     "Смена критерия скроет измеряемую ошибку.",
     "Changing the scoring criterion hides the error.",
     "Бағалау өлшемін өзгерту қатені жасырады."
    ]
   ],
   [
    "compatible",
    [
     "Ошибки совместимы с неверной привязкой к позиции, но не доказывают единственный процесс.",
     "The errors fit misassignment of position but do not prove one process.",
     "Қателер орынға қате байланыстыруға сай, бірақ жалғыз үдерісті дәлелдемейді."
    ],
    [
     "Классифицированы ответы, а не записаны нейроны.",
     "Responses, not neurons, were recorded.",
     "Нейрондар емес, жауаптар тіркелген."
    ],
    [
     "Гипотеза остаётся проверяемой.",
     "The mechanism remains a testable hypothesis.",
     "Механизм тексерілетін болжам болып қалады."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Как сообщить результат?",
   "How should the result be reported?",
   "Нәтиже қалай айтылады?"
  ],
  "data": [
   "Числа вымышлены, использованы заданные буквы и позиции; клинической проверки нет.",
   "The values are fictional and refer to specific letters and positions; there was no clinical examination.",
   "Сандар ойдан шығарылған, нақты әріптер мен орындар берілген; клиникалық тексеру жоқ."
  ],
  "task": [
   "Что сохранить в итоговой подписи?",
   "What belongs in the final caption?",
   "Қорытынды түсіндірмеде не сақталады?"
  ],
  "mechanism": [
   "Окружение может влиять на идентификацию при сохранённом обнаружении. Это не универсальный порог и не диагноз.",
   "Neighbors can affect identification with detection preserved. This is not a universal threshold or diagnosis.",
   "Көршілер байқау сақталғанда тануға әсер етуі мүмкін. Бұл әмбебап шек те, диагноз да емес."
  ],
  "options": [
   [
    "bounded",
    [
     "В этой модели близкие соседи мешали идентификации, но не обнаружению.",
     "In this model close flankers impaired identification but not detection.",
     "Бұл модельде жақын көршілер тануға кедергі, байқауға жоқ."
    ],
    [
     "Обе измеренные функции описаны отдельно.",
     "Both measured functions are separated.",
     "Екі өлшенген қызмет бөлек сипатталған."
    ],
    [
     "Граница симуляции ясна.",
     "The simulation scope is clear.",
     "Симуляция шегі анық."
    ]
   ],
   [
    "diagnosis",
    [
     "Так доказано клиническое поражение поля.",
     "This establishes a clinical field deficit.",
     "Бұл көру өрісінің клиникалық ақауын дәлелдейді."
    ],
    [
     "Пациентов и клинических измерений нет.",
     "There are no patients or clinical measures.",
     "Пациенттер мен клиникалық өлшемдер жоқ."
    ],
    [
     "Учебный профиль не даёт диагноза.",
     "A teaching profile cannot diagnose.",
     "Оқу көрінісі диагноз бермейді."
    ]
   ],
   [
    "constant",
    [
     "Все буквы должны вести себя одинаково при любом месте.",
     "Every letter behaves identically at any location.",
     "Кез келген орындағы әріп бірдей сипатталады."
    ],
    [
     "Проверены только примеры модели.",
     "Only the model examples were tested.",
     "Тек модель мысалдары тексерілген."
    ],
    [
     "Обобщение требует отдельной проверки.",
     "Generalization requires separate testing.",
     "Жалпылау бөлек тексеруді қажет етеді."
    ]
   ]
  ]
 }
];
const opening:T = ["Виртуальная лаборатория показывает буквы в разных местах экрана. Сравните результаты нескольких условий.", "A virtual lab shows letters at different screen positions. Compare performance across several conditions.", "Виртуалды зертхана экранның әр жерінде әріптер көрсетеді. Бірнеше жағдайдың нәтижесін салыстырыңыз."];
const title:T = ["Буква среди соседей", "A letter among neighbors", "Көршілер арасындағы әріп"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Bouma исследовал влияние соседних букв на парафовеальное узнавание. Участник, стимулы и все числа в тренажёре вымышлены.", "Bouma examined how neighboring letters affect parafoveal identification. The listener-facing display, participant and values are fictional.", "Bouma көрші әріптердің парафовеалды тануға әсерін зерттеді. Симулятордағы экран, қатысушы және сандар ойдан шығарылған."];
const caption:T = ["Близкие соседи могут затруднять распознавание видимой цели. Такой результат не доказывает утрату остроты, один механизм или клинический дефект поля.", "Near neighbors can impair identification of a visible target. This does not establish reduced acuity, one mechanism, or a clinical field deficit.", "Жақын көршілер көрінетін нысананы тануды қиындатуы мүмкін. Бұл өткірліктің төмендеуін, жалғыз механизмді немесе өріс ақауын дәлелдемейді."];
export function m20R35(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m20R35Id,moduleId:20,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Bouma (1970). Interaction effects in parafoveal letter recognition.",href:"https://pubmed.ncbi.nlm.nih.gov/5437004/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-20-${m20R35Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
