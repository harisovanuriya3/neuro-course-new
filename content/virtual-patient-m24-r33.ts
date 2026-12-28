import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m24R33Id = "rem-coded-reply";
const steps:Step[] = [
 {
  "key": "stage",
  "correct": 1,
  "title": [
   "Стадия и отклик",
   "Stage and response",
   "Кезең және жауап"
  ],
  "data": [
   "На рисунке 2 отдельно видны гипнограмма, ЭЭГ, глазные дорожки и ЭМГ.",
   "Figure 2 separately shows a hypnogram, EEG, eye traces, and EMG.",
   "2-суретте гипнограмма, ЭЭГ, көз жолақтары және ЭМГ бөлек көрсетілген."
  ],
  "task": [
   "Как избегают кругового определения стадии?",
   "How is circular staging avoided?",
   "Кезеңді тұйық дәлелмен анықтаудан қалай сақтанады?"
  ],
  "mechanism": [
   "Стадию оценивают по полисомнографическому контексту, а не по одному кодированному ответу.",
   "Sleep stage is assessed from polysomnographic context, not one coded response.",
   "Ұйқы кезеңі бір кодталған жауаппен емес, полисомнографиялық контекспен бағаланады."
  ],
  "options": [
   [
    "signal",
    [
     "Любой взгляд объявить признаком REM.",
     "Label any eye movement as REM.",
     "Кез келген көз қимылын REM деу."
    ],
    [
     "В статье показан и контрольный сигнал наяву.",
     "The figure also shows a waking reference signal.",
     "Суретте ояу күйдегі салыстыру сигналы да бар."
    ],
    [
     "Движение глаза может быть и наяву.",
     "Eye movements occur in wake too.",
     "Көз ояуда да қимылдайды."
    ]
   ],
   [
    "multi",
    [
     "Сверить независимую разметку сна и соответствующие физиологические каналы.",
     "Check stage scoring and the associated physiological channels.",
     "Ұйқы кезеңінің белгісі мен тиісті физиологиялық арналарды салыстыру."
    ],
    [
     "Метка REM отделена от разметки сообщения.",
     "The REM label is separate from response annotation.",
     "REM белгісі жауаптан бөлек қойылған."
    ],
    [
     "Так проверяют и состояние, и сам ответ.",
     "This checks state and response separately.",
     "Күй мен жауап бөлек тексеріледі."
    ]
   ],
   [
    "clock",
    [
     "Назвать REM по времени ночи.",
     "Infer REM from clock time alone.",
     "Тек түн уақыты бойынша REM деу."
    ],
    [
     "В гипнограмме отдельно отмечены разные стадии.",
     "The hypnogram identifies different stages.",
     "Гипнограммада кезеңдер бөлек белгіленген."
    ],
    [
     "Часы не заменяют стадию сигнала.",
     "Clock time does not establish sleep stage.",
     "Сағат ұйқы кезеңін анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "code",
  "correct": 2,
  "title": [
   "Код и ответ",
   "Code and answer",
   "Код және жауап"
  ],
  "data": [
   "В одном эпизоде на рисунке 2 задан вопрос «8 минус 6», а зарегистрированы два цикла ответа глазами во время REM.",
   "In one figure 2 example the prompt is “8 minus 6” and two eye-response cycles are recorded during REM.",
   "2-суреттегі бір эпизодта «8 азайту 6» сұрағы қойылып, REM кезінде екі көз жауабы циклі тіркелген."
  ],
  "task": [
   "Как проверить соответствие сигнала ответу?",
   "How is signal-to-answer alignment tested?",
   "Сигналдың жауапқа сәйкестігі қалай тексеріледі?"
  ],
  "mechanism": [
   "Согласованный заранее код связывает один цикл с одной единицей ответа. Два цикла совпадают с результатом 2.",
   "A prespecified code maps one eye cycle to one count. Two cycles match the result 2.",
   "Алдын ала келісілген код бір циклді бір жауап бірлігімен байланыстырады. Екі цикл 2 нәтижесіне сәйкес."
  ],
  "options": [
   [
    "any",
    [
     "Любые движения подтверждают правильный ответ.",
     "Any movement confirms the correct answer.",
     "Кез келген қимыл дұрыс жауапты растайды."
    ],
    [
     "В записи важен счёт циклов.",
     "The number of cycles matters.",
     "Жазбада цикл саны маңызды."
    ],
    [
     "Без кода движения неоднозначны.",
     "Without the code, movements are ambiguous.",
     "Кодсыз қимыл бірмәнді емес."
    ]
   ],
   [
    "six",
    [
     "На дорожке должно быть шесть циклов.",
     "Six cycles should appear.",
     "Алты цикл болуы керек."
    ],
    [
     "Шесть — вычитаемое, не результат.",
     "Six is the subtrahend, not the answer.",
     "Алты — азайтқыш, нәтиже емес."
    ],
    [
     "Нужно декодировать результат вопроса.",
     "Decode the answer to the prompt.",
     "Сұрақтың нәтижесін кодтан оқу керек."
    ]
   ],
   [
    "two",
    [
     "Два цикла в заранее согласованном коде соответствуют ответу 2.",
     "Two cycles under the agreed code correspond to answer 2.",
     "Келісілген кодтағы екі цикл 2 жауабына сәйкес."
    ],
    [
     "Сигнал совпал с расчётом.",
     "The signal matches the calculation.",
     "Сигнал есепке сәйкес."
    ],
    [
     "Признак — содержание кода, не только его появление.",
     "The code conveys content, not merely its occurrence.",
     "Белгінің мазмұны маңызды, тек пайда болуы емес."
    ]
   ]
  ]
 },
 {
  "key": "time",
  "correct": 0,
  "title": [
   "Оперативный ответ и поздний рассказ",
   "Live response and later report",
   "Сол сәттегі жауап және кейінгі есеп"
  ],
  "data": [
   "На рисунке вопрос и глазной ответ показаны в одной временной записи.",
   "Prompt and eye response share one recording timeline in the figure.",
   "Суретте сұрақ пен көз жауабы бір уақыт жолағында көрсетілген."
  ],
  "task": [
   "Почему важно их временное соседство?",
   "Why does timing relative to the prompt matter?",
   "Неге олардың уақыттық жақындығы маңызды?"
  ],
  "mechanism": [
   "Сопоставление ответа с вопросом в записи не сводится к рассказу после пробуждения.",
   "Aligning signal and prompt in the trace is different from a retrospective report after waking.",
   "Жазбада белгі мен сұрақты сәйкестендіру оянғаннан кейінгі есеппен бірдей емес."
  ],
  "options": [
   [
    "sync",
    [
     "Оно привязывает измеряемый ответ к конкретному предъявлению.",
     "It links the measured signal to a particular prompt.",
     "Ол өлшенген жауапты нақты берілген сұрақпен байланыстырады."
    ],
    [
     "На общей оси видны и стимул, и ответ.",
     "The shared timeline shows both events.",
     "Ортақ уақыт жолағында стимул да, жауап та көрінеді."
    ],
    [
     "Поздний пересказ не единственная опора.",
     "A later recollection is not the sole evidence.",
     "Кейінгі әңгіме жалғыз тірек емес."
    ]
   ],
   [
    "awake",
    [
     "Оно доказывает ответ только после полного пробуждения.",
     "It proves the answer only occurred after full awakening.",
     "Бұл жауап толық оянғаннан кейін болғанын дәлелдейді."
    ],
    [
     "Сегмент размечен как REM.",
     "The segment is scored as REM.",
     "Бөлік REM деп белгіленген."
    ],
    [
     "Оперативная метка противоречит такому утверждению.",
     "The recorded stage does not support that claim.",
     "Тіркелген кезең бұл пікірге сай емес."
    ]
   ],
   [
    "unneeded",
    [
     "Временной порядок можно не учитывать.",
     "Event order is unnecessary.",
     "Оқиға ретін ескермеуге болады."
    ],
    [
     "Без времени нельзя надёжно связать сигнал с вопросом.",
     "Without timing one cannot align signal and prompt.",
     "Уақытсыз сигналды сұрақпен сәйкестендіру қиын."
    ],
    [
     "Временная связь важна для интерпретации.",
     "Timing matters for interpretation.",
     "Уақыттық байланыс түсіндіру үшін маңызды."
    ]
   ]
  ]
 },
 {
  "key": "stop",
  "correct": 1,
  "title": [
   "Информация и возможные помехи",
   "Signals and possible artifacts",
   "Белгілер және ықтимал кедергі"
  ],
  "data": [
   "На рисунке отдельно обозначены глазные каналы. Быстрые непроизвольные движения глаз также могут встречаться при REM.",
   "The figure shows eye channels. Spontaneous rapid eye movements also occur in REM.",
   "Суретте көз арналары бөлек. REM-де еріксіз жылдам көз қимылдары да болады."
  ],
  "task": [
   "Что отличает методически содержательный ответ?",
   "What helps distinguish a meaningful response?",
   "Мазмұнды жауапты не ажыратады?"
  ],
  "mechanism": [
   "Заранее заданный рисунок, число циклов и соответствие предъявленному вопросу уменьшают риск спутать случайное движение с кодом.",
   "Prespecified pattern, count, and prompt matching reduce confusion with spontaneous eye movements.",
   "Алдын ала белгіленген өрнек, цикл саны және сұраққа сәйкестік кездейсоқ қимылмен шатасуды азайтады."
  ],
  "options": [
   [
    "big",
    [
     "Достаточна любая крупная амплитуда.",
     "Any large amplitude is sufficient.",
     "Кез келген үлкен амплитуда жеткілікті."
    ],
    [
     "Размер движения не говорит, какой ответ закодирован.",
     "Amplitude does not reveal the intended answer.",
     "Қимыл шамасы қандай жауап кодталғанын көрсетпейді."
    ],
    [
     "Важен структурированный рисунок, не одна вершина.",
     "A structured pattern matters, not a single peak.",
     "Бір шың емес, құрылымды өрнек маңызды."
    ]
   ],
   [
    "pattern",
    [
     "Проверить кодовый рисунок и соответствие вопросу.",
     "Check the coded pattern against the prompt.",
     "Код өрнегін сұрақпен салыстыру."
    ],
    [
     "В записи можно сравнить последовательность и момент ответа.",
     "Sequence and timing can both be checked.",
     "Рет пен жауап уақытын тексеруге болады."
    ],
    [
     "Так случайная активность менее правдоподобна.",
     "Spontaneous activity is then a less plausible account.",
     "Кездейсоқ белсенділік ықтималы төменірек."
    ]
   ],
   [
    "sleep",
    [
     "Любой быстрый глазной сигнал при REM произволен.",
     "Every rapid eye movement in REM is voluntary.",
     "REM-дегі әр жылдам көз қозғалысы ерікті."
    ],
    [
     "Непроизвольные движения ожидаемы в REM.",
     "Spontaneous movements are expected in REM.",
     "REM-де еріксіз қимылдар күтіледі."
    ],
    [
     "Стадия сама по себе не определяет намеренность.",
     "Stage alone does not show intention.",
     "Кезең ниетті жеке өзі анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "scope",
  "correct": 2,
  "title": [
   "Сколько информации получено?",
   "How much information was obtained?",
   "Қанша ақпарат алынды?"
  ],
  "data": [
   "На рисунке дан конкретный вопрос и ограниченный числовой сигнал. Это не непрерывное чтение сновидения.",
   "The figure presents a specific question and limited numerical signal, not continuous dream reading.",
   "Суретте нақты сұрақ пен шектеулі сандық белгі бар, түс үздіксіз оқылмаған."
  ],
  "task": [
   "Что является установленным уровнем обмена?",
   "What level of exchange is demonstrated?",
   "Алмасудың қай деңгейі көрсетілген?"
  ],
  "mechanism": [
   "Определённый условный сигнал после конкретного стимула показывает ограниченный обмен, а не доступ ко всему субъективному содержанию.",
   "A specified signal following a prompt shows limited exchange, not access to all subjective content.",
   "Нақты сұрақтан кейінгі келісілген белгі шектеулі алмасуды көрсетеді, бүкіл субъективті мазмұнды емес."
  ],
  "options": [
   [
    "all",
    [
     "Запись восстанавливает весь сон.",
     "The trace recovers the entire dream.",
     "Жазба түсті толық жаңғыртады."
    ],
    [
     "Код передаёт только ограниченный ответ.",
     "The code carries only a limited response.",
     "Код тек шектеулі жауап береді."
    ],
    [
     "Неизвестный сюжет не восстановлен.",
     "The remaining dream narrative is not recovered.",
     "Түстің қалған желісі жаңғыртылған жоқ."
    ]
   ],
   [
    "none",
    [
     "Отсутствует даже предъявленный вопрос.",
     "No question was presented at all.",
     "Сұрақ мүлдем қойылмаған."
    ],
    [
     "На рисунке есть вопрос.",
     "A prompt appears on the figure.",
     "Суретте сұрақ бар."
    ],
    [
     "Нельзя отрицать зарегистрированное событие.",
     "A recorded event cannot be ignored.",
     "Тіркелген оқиғаны жоққа шығаруға болмайды."
    ]
   ],
   [
    "specific",
    [
     "В этом эпизоде зарегистрирован ответ на конкретное задание.",
     "A response to one specific question is recorded in this episode.",
     "Осы эпизодта нақты сұраққа жауап тіркелген."
    ],
    [
     "Формулировка не расширяет диапазон информации.",
     "This does not expand the information range.",
     "Тұжырым ақпарат ауқымын кеңейтпейді."
    ],
    [
     "Одна запись демонстрирует возможность, не типичность.",
     "One example shows possibility, not typicality.",
     "Бір мысал мүмкіндікті көрсетеді, әдеттілікті емес."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Граница урока",
   "Teaching conclusion",
   "Оқу қорытындысы"
  ],
  "data": [
   "Здесь рассмотрена одна запись, не все попытки исследования.",
   "This analysis uses one recording, not all attempts in the study.",
   "Мұнда зерттеудің барлық әрекеті емес, бір жазба қаралды."
  ],
  "task": [
   "Какой вывод корректен?",
   "Which conclusion is justified?",
   "Қай тұжырым негізделген?"
  ],
  "mechanism": [
   "Одна подтверждённая последовательность не показывает частоту успеха для других людей или всех периодов сна.",
   "One documented sequence does not determine success rates in other people or throughout sleep.",
   "Бір құжатталған рет басқа адамдардағы не бүкіл ұйқы кезеңдеріндегі табыс жиілігін анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Один эпизод поддерживает возможность кодированного ответа в REM.",
     "One episode supports the possibility of a coded response in REM.",
     "Бір эпизод REM кезінде кодталған жауаптың мүмкіндігін қолдайды."
    ],
    [
     "Указаны и возможность, и масштаб примера.",
     "Both possibility and scope are stated.",
     "Мүмкіндік пен мысал шегі көрсетілген."
    ],
    [
     "Не заявлена универсальная способность.",
     "A universal ability is not claimed.",
     "Әмбебап қабілет айтылмаған."
    ]
   ],
   [
    "always",
    [
     "Все спящие всегда отвечают правильно.",
     "All sleepers always answer correctly.",
     "Барлық ұйықтаған адам үнемі дұрыс жауап береді."
    ],
    [
     "Одна запись не даёт знаменателя для такого утверждения.",
     "One record cannot supply a denominator for that claim.",
     "Бір жазба мұндай тұжырымның бөлімін бермейді."
    ],
    [
     "Обобщение выходит за пределы случая.",
     "That exceeds the single case.",
     "Бұл бір жағдайдан асып кетеді."
    ]
   ],
   [
    "stage",
    [
     "Эта запись показывает такой же ответ в любой стадии.",
     "The recording shows the same response in every stage.",
     "Жазба әр кезеңде дәл сол жауапты көрсетеді."
    ],
    [
     "Описанный ответ отнесён к REM.",
     "The reported reply is assigned to REM.",
     "Сипатталған жауап REM-ге жатқызылған."
    ],
    [
     "Из одного окна нельзя перенести эффект на другие стадии.",
     "The effect cannot be extended across stages.",
     "Бір терезеден басқа кезеңдерге әсер таратылмайды."
    ]
   ]
  ]
 }
];
const opening:T = ["Рассмотрите одну опубликованную ночную запись. В ней сопоставлены несколько независимых каналов.", "Examine one published sleep recording with several independent recording channels.", "Бірнеше тәуелсіз арнасы бар бір жарияланған ұйқы жазбасын қарастырыңыз."];
const title:T = ["Сигнал в ночной записи", "A signal in the sleep recording", "Түнгі жазбадағы белгі"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Пересказ относится только к одной записи на рисунке 2. Изображения, измерительные настройки и подробности участника не приводятся. Варианты — методический разбор, не новые результаты.", "This retelling is restricted to one recording in figure 2. No figure images, measurement settings or participant details are included. Options are methodological interpretations, not new results.", "Талдау 2-суреттегі бір жазбамен шектелген. Суреттер, өлшеу баптаулары және қатысушы мәліметтері берілмейді. Нұсқалар әдістемелік талдау, жаңа дерек емес."];
const caption:T = ["Сопоставление стимула, стадии и кода поддерживает ограниченный обмен информацией в этом эпизоде, а не полный доступ к содержанию сна.", "Aligning prompt, stage and code supports limited exchange in this episode, not complete access to dream content.", "Сұрақ, кезең және код сәйкестігі осы эпизодта шектеулі ақпарат алмасуды қолдайды, түстің толық мазмұнын ашпайды."];
export function m24R33(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Участник опубликованного исследования","Participant in the published report","Жарияланған зерттеуге қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник показывает следующую часть опубликованных результатов.","The mentor shows the next set of reported findings.","Тәлімгер жарияланған нәтижелердің келесі бөлігін көрсетеді."];
 return {id:m24R33Id,moduleId:24,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Konkoly et al. (2021). Real-time dialogue between experimenters and dreamers during REM sleep, Figure 2 (one recording).",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8162929/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-24-${m24R33Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
