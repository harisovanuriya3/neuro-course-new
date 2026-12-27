import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m20R32Id = "chromatic-edge";
const steps:Step[] = [
 {
  "key": "measure",
  "correct": 1,
  "title": [
   "Назвать или найти границу?",
   "Identify or detect a border?",
   "Атау ма, шекараны табу ма?"
  ],
  "data": [
   "Авторы проверяли идентификацию цвета и обнаружение хроматической границы у одного участника.",
   "The authors tested color identification and chromatic border detection in one person.",
   "Авторлар бір қатысушыда түсті анықтау мен хроматикалық шекараны табуды тексерді."
  ],
  "task": [
   "Зачем нужны отдельные задачи?",
   "Why are separate tasks needed?",
   "Бөлек тапсырмалар неге қажет?"
  ],
  "mechanism": [
   "Название или упорядочивание оттенков требует другой информации, чем обнаружение места раздела между соседними полями.",
   "Naming or ordering hues requires a different output from locating the junction between adjacent fields.",
   "Реңкті атау не реттеу көрші өрістердің түйісу орнын табудан басқа нәтиже талап етеді."
  ],
  "options": [
   [
    "same",
    [
     "Обе задачи измеряют строго одно и то же.",
     "Both tasks measure exactly the same thing.",
     "Екі тапсырма дәл бір нәрсені өлшейді."
    ],
    [
     "В одной задаче нужен ответ о цвете, в другой — о пространстве.",
     "One task asks about color identity, the other about location.",
     "Бірінде түс, екіншісінде орын туралы жауап қажет."
    ],
    [
     "Разные требования позволяют обнаружить диссоциацию.",
     "Distinct demands permit a dissociation.",
     "Бөлек талаптар алшақтауды көрсете алады."
    ]
   ],
   [
    "separate",
    [
     "Обнаружение границы может сохраниться при нарушенной идентификации цвета.",
     "Finding a boundary can be spared when color identification is impaired.",
     "Түсті анықтау бұзылса да, шекараны табу сақталуы мүмкін."
    ],
    [
     "Определены две независимые поведенческие оценки.",
     "Two distinguishable behavioral outcomes are defined.",
     "Мінез-құлықтың екі бөлек өлшемі анықталды."
    ],
    [
     "Нарушение одного ответа не предполагает автоматически нарушение другого.",
     "Failure on one task does not guarantee failure on the other.",
     "Бір тапсырмадағы қиындық екіншісінің бұзылуын міндетті етпейді."
    ]
   ],
   [
    "acuity",
    [
     "Обе задачи дают точную величину остроты зрения.",
     "Both tasks give a precise visual-acuity value.",
     "Екі тапсырма көру өткірлігінің нақты мәнін береді."
    ],
    [
     "Тесты сравнивают цветовую информацию и границы.",
     "The tasks compare color information and borders.",
     "Сынамалар түс ақпараты мен шекараны салыстырады."
    ],
    [
     "Из них нельзя вывести показатель остроты.",
     "They do not yield an acuity score.",
     "Олар өткірлік баллын бермейді."
    ]
   ]
  ]
 },
 {
  "key": "contact",
  "correct": 2,
  "title": [
   "Условие соприкосновения",
   "When patches touch",
   "Өрістер түйіскенде"
  ],
  "data": [
   "В исследовании не удавалось идентифицировать отдельные цвета, но лишний цветовой участок находили при соприкосновении полей даже при одинаковой яркости.",
   "Individual colors could not be identified, but the odd patch could be selected when patches abutted, even at matched luminance.",
   "Жеке түстер анықталмады, бірақ өрістер түйіскенде жарықтығы тең болса да артық түс өрісі табылды."
  ],
  "task": [
   "Какой вывод поддерживает это сравнение?",
   "Which conclusion does this support?",
   "Бұл салыстыру қай тұжырымды қолдайды?"
  ],
  "mechanism": [
   "Сохранённая чувствительность к хроматическому переходу не равна обычному распознаванию цвета поверхности.",
   "Sensitivity to a chromatic transition is not the same as normal perception of surface hue.",
   "Хроматикалық ауысуға сезімталдық бет реңкін қалыпты қабылдауға тең емес."
  ],
  "options": [
   [
    "no",
    [
     "Хроматическая информация не использовалась ни в одном задании.",
     "No chromatic information was used in any task.",
     "Еш тапсырмада хроматикалық ақпарат қолданылмаған."
    ],
    [
     "При соприкосновении хроматический переход обнаруживался.",
     "A chromatic transition was detected when fields touched.",
     "Өрістер түйіскенде хроматикалық ауысу байқалды."
    ],
    [
     "Утрата называния не означает утраты всех сигналов.",
     "Failure to identify does not imply loss of all signals.",
     "Түсті атаудың жоғалуы барлық сигналдың жоғалуын білдірмейді."
    ]
   ],
   [
    "full",
    [
     "Правильный выбор доказывает нормальное видение оттенков.",
     "A correct choice proves normal hue perception.",
     "Дұрыс таңдау реңкті қалыпты көруді дәлелдейді."
    ],
    [
     "Отдельные цвета не идентифицировались.",
     "Individual colors could not be identified.",
     "Жеке түстер анықталмаған."
    ],
    [
     "Выбор мог опираться на границу.",
     "Choice could use a boundary rather than hue identity.",
     "Таңдау реңкке емес, шекараға сүйенуі мүмкін."
    ]
   ],
   [
    "border",
    [
     "Доступна информация о границе даже при трудности распознавания оттенка.",
     "Border information remains usable despite failure to identify hue.",
     "Реңкті анықтау қиын болса да, шекара ақпараты қолжетімді."
    ],
    [
     "Совместимость двух результатов показана в одном человеке.",
     "Both outcomes coexist in one person.",
     "Екі нәтиже бір адамда қатар байқалды."
    ],
    [
     "Эта диссоциация привязана к условиям пробы.",
     "The dissociation depends on test conditions.",
     "Алшақтау сынама жағдайына қатысты."
    ]
   ]
  ]
 },
 {
  "key": "luminance",
  "correct": 0,
  "title": [
   "Что контролирует равная яркость?",
   "What does luminance matching control?",
   "Жарықтықты теңестіру нені бақылайды?"
  ],
  "data": [
   "Авторы включили соприкасающиеся поля, подобранные по яркости.",
   "The authors included abutting fields matched for luminance.",
   "Авторлар жарықтығы тең түйіскен өрістерді қолданған."
  ],
  "task": [
   "Какую простую альтернативу это уменьшает?",
   "Which simple alternative does this reduce?",
   "Бұл қай қарапайым баламаны азайтады?"
  ],
  "mechanism": [
   "При равной яркости простой перепад светлого и тёмного не служит достаточным объяснением обнаруженной границы.",
   "Matching luminance reduces a simple bright-versus-dark explanation of the edge.",
   "Жарықтық тең болса, ашық пен қараңғының жай айырмасы шекараны түсіндіруге жеткіліксіз."
  ],
  "options": [
   [
    "brightness",
    [
     "Ответ только по перепаду светлоты.",
     "Responding only to a brightness step.",
     "Тек жарықтық айырмасына жауап беру."
    ],
    [
     "Поля были подобраны по яркости.",
     "Fields were matched in luminance.",
     "Өрістер жарықтығы теңестірілген."
    ],
    [
     "Так уменьшена простая яркостная подсказка.",
     "A basic luminance cue is reduced.",
     "Қарапайым жарықтық ишарасы азаяды."
    ]
   ],
   [
    "distance",
    [
     "Ответ только по расстоянию от экрана.",
     "Responding solely to screen distance.",
     "Тек экран қашықтығына жауап беру."
    ],
    [
     "Подбор касается светимости, не геометрии помещения.",
     "Matching concerns luminance, not viewing distance.",
     "Теңестіру жарықтыққа қатысты, қашықтыққа емес."
    ],
    [
     "Это не контроль расстояния.",
     "It is not a distance control.",
     "Бұл қашықтық бақылауы емес."
    ]
   ],
   [
    "all",
    [
     "Убираются все возможные зрительные различия.",
     "All possible visual differences are removed.",
     "Барлық көру айырмасы жойылады."
    ],
    [
     "Хроматический состав полей всё ещё разный.",
     "Chromatic content still differs.",
     "Өрістердің хроматикалық құрамы әлі әртүрлі."
    ],
    [
     "Контроль удаляет не сам цветовой переход.",
     "The control does not remove the chromatic transition.",
     "Бақылау хроматикалық ауысуды жоймайды."
    ]
   ]
  ]
 },
 {
  "key": "naming",
  "correct": 1,
  "title": [
   "Не только словесное называние",
   "Beyond naming aloud",
   "Ауызша атаудан бөлек"
  ],
  "data": [
   "В отчёте также описаны затруднения при упорядочивании цветов и при выборе отличающегося цвета среди раздельных образцов.",
   "The report also describes difficulty ordering colors and selecting the odd color from separated samples.",
   "Мақалада түстерді реттеу және бөлек үлгілер арасынан өзгеше түсті таңдау қиын болғаны сипатталған."
  ],
  "task": [
   "Почему это важно для объяснения через называние?",
   "Why does this matter to a naming-only explanation?",
   "Бұл тек атау арқылы түсіндіруге неге маңызды?"
  ],
  "mechanism": [
   "Невербальные ошибки ослабляют гипотезу, что затруднение сводится к поиску названия.",
   "Nonverbal errors weaken the idea that the difficulty is only retrieving a color word.",
   "Сөзсіз тапсырмадағы қате қиындық тек түс атауын табуда деген болжамды әлсіретеді."
  ],
  "options": [
   [
    "onlywords",
    [
     "Никаких невербальных проб не было.",
     "There were no nonverbal tests.",
     "Сөзсіз сынамалар болмаған."
    ],
    [
     "Упорядочивание и выбор могут выполняться без называния.",
     "Ordering and odd-one-out selection need no spoken name.",
     "Реттеу мен өзгеше үлгіні таңдау атаусыз орындалады."
    ],
    [
     "Гипотеза учитывает не весь протокол.",
     "That account omits part of the protocol.",
     "Бұл түсіндірме хаттаманың бәрін қамтымайды."
    ]
   ],
   [
    "nonverbal",
    [
     "Трудность проявилась и в задачах без поиска названия.",
     "Difficulty occurred even without naming.",
     "Қиындық түс атауын іздеуді қажет етпейтін сынамаларда да бар."
    ],
    [
     "Расположение образцов и оценка сходства не требуют словесного ответа.",
     "Arranging samples and judging similarity do not require naming.",
     "Үлгілерді реттеу мен ұқсастықты бағалау атауды қажет етпейді."
    ],
    [
     "Это ограничивает объяснение через называние.",
     "This limits a naming-only account.",
     "Бұл тек атау арқылы түсіндіруді шектейді."
    ]
   ],
   [
    "noaccess",
    [
     "Поведение доказывает отсутствие любого сигнала цвета.",
     "Behavior proves that all color information is absent.",
     "Мінез-құлық барлық түс сигналы жоқ екенін дәлелдейді."
    ],
    [
     "Граница в условиях соприкосновения обнаруживалась.",
     "A border was detected with abutting samples.",
     "Үлгілер түйіскенде шекара байқалды."
    ],
    [
     "Потеря не является полной при всех условиях.",
     "Loss is not complete across all conditions.",
     "Жоғалу барлық жағдайда толық емес."
    ]
   ]
  ]
 },
 {
  "key": "pathway",
  "correct": 2,
  "title": [
   "Можно ли назвать проводящий путь?",
   "Can a pathway be identified?",
   "Өткізгіш жолды атауға бола ма?"
  ],
  "data": [
   "Авторы описали сохранение нахождения границ без обычного распознавания цвета. Здесь обсуждаются только поведенческие пробы этой статьи.",
   "The authors describe preserved edge finding without ordinary color identification. This case discusses the behavioral tests in that paper only.",
   "Авторлар түсті әдеттегідей анықтамай-ақ шекара табу сақталғанын сипаттады. Мұнда тек сол мақаланың мінез-құлық сынамалары талданады."
  ],
  "task": [
   "Какой анатомический вывод допустим?",
   "What anatomical inference is warranted?",
   "Қай анатомиялық қорытынды негізді?"
  ],
  "mechanism": [
   "Диссоциация показывает различие прочтения сигналов, но не изолирует анатомический путь отдельным вмешательством.",
   "The dissociation distinguishes how signals are used but does not selectively isolate an anatomical pathway.",
   "Алшақтау сигналдардың қолданылуын ажыратады, бірақ анатомиялық жолды бөлек араласумен дараламайды."
  ],
  "options": [
   [
    "one",
    [
     "Доказан ровно один передающий путь.",
     "One unique transmission route is proven.",
     "Жалғыз өткізгіш жол дәлелденді."
    ],
    [
     "Селективного вмешательства в путь в этой задаче нет.",
     "No pathway was selectively manipulated in this account.",
     "Бұл сынамада жолға іріктемелі араласу жоқ."
    ],
    [
     "Один поведенческий контраст не определяет путь.",
     "One behavioral contrast cannot identify a pathway.",
     "Бір мінез-құлық салыстыруы жолды анықтамайды."
    ]
   ],
   [
    "retina",
    [
     "Доказано отсутствие всех хроматических сигналов в сетчатке.",
     "All retinal chromatic signals are proven absent.",
     "Торқабықтағы барлық хроматикалық сигнал жоқ деп дәлелденген."
    ],
    [
     "Границу в некоторых условиях различали.",
     "A chromatic border was detected in some conditions.",
     "Кей жағдайда хроматикалық шекара ажыратылған."
    ],
    [
     "В отчёте нет такого измерения сетчатки.",
     "The report supplies no such retinal measurement.",
     "Мақалада торқабықтың мұндай өлшемі жоқ."
    ]
   ],
   [
    "limited",
    [
     "Доступ к границе и к оттенку расходится; единственный путь не установлен.",
     "Edge and hue access diverge; a unique pathway is not established.",
     "Шекара мен реңк ақпараты алшақтайды; жалғыз жол анықталмаған."
    ],
    [
     "Описано сохранное различение без сверхлокализации.",
     "Spared discrimination is stated without overlocalization.",
     "Сақталған ажырату артық локализациясыз айтылған."
    ],
    [
     "Так можно обсуждать функциональный контраст.",
     "This supports a functional contrast.",
     "Бұл қызметтік айырманы талқылауға негіз болады."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Подпись к одному наблюдению",
   "Caption for a single observation",
   "Бір жағдайға түсіндірме"
  ],
  "data": [
   "Источник описывает одного человека и конкретные конструкции образцов. Числа отдельных проб в учебной карточке не добавлены.",
   "The source concerns one person and specific stimulus configurations. Trial scores are not added in the teaching summary.",
   "Дереккөз бір адам мен нақты үлгі құрылымдарын сипаттайды. Оқу карточкасына жеке сынама баллдары қосылмаған."
  ],
  "task": [
   "Какая подпись соответствует объёму данных?",
   "Which caption matches the evidence scope?",
   "Қай түсіндірме дерек ауқымына сай?"
  ],
  "mechanism": [
   "У одного человека хроматическая граница обнаруживалась там, где идентификация поверхности была нарушена. Не следует переносить это на все случаи.",
   "One person detected chromatic borders despite impaired surface identification. This should not be extended to every case.",
   "Бір адам бет түсін анықтай алмаса да, хроматикалық шекараны байқаған. Бұл барлық жағдайға жалпыланбайды."
  ],
  "options": [
   [
    "scoped",
    [
     "При некоторых стимулах граница обнаруживалась без нормального определения оттенка.",
     "Some stimuli supported border detection without normal hue identification.",
     "Кей стимулда реңк қалыпты анықталмай-ақ шекара байқалған."
    ],
    [
     "Подпись сохраняет условие и характер различия.",
     "The caption retains the stimulus condition and distinction.",
     "Түсіндірме жағдай мен айырманы сақтайды."
    ],
    [
     "Граница одного наблюдения ясна.",
     "The single-case scope remains clear.",
     "Бір жағдайдың шегі анық."
    ]
   ],
   [
    "every",
    [
     "Каждый человек с ахроматопсией показывает такой профиль.",
     "Everyone with achromatopsia shows this pattern.",
     "Ахроматопсиясы бар әр адамда осындай көрініс болады."
    ],
    [
     "В разборе нет выборки разных людей.",
     "No sample of different individuals is represented.",
     "Талдауда әртүрлі адамдар іріктемесі жоқ."
    ],
    [
     "Один случай не устанавливает распространённость.",
     "One case does not establish prevalence.",
     "Бір жағдай жиілікті анықтамайды."
    ]
   ],
   [
    "numeric",
    [
     "Точный балл следует из слов «мог различать».",
     "An exact score follows from “could discriminate.”",
     "«Ажырата алды» дегеннен нақты балл шығады."
    ],
    [
     "Такое описание не содержит числа.",
     "That description is not numerical.",
     "Бұл сипаттамада сан жоқ."
    ],
    [
     "Нельзя вводить точность, которой нет в карточке.",
     "Do not invent precision absent from the report.",
     "Карточкада жоқ дәлдікті ойдан қоспау керек."
    ]
   ]
  ]
 }
];
const opening:T = ["В опубликованном наблюдении один человек решал несколько задач со зрительными образцами.", "In a published report, one person completed several tasks with visual samples.", "Жарияланған мақалада бір адам көру үлгілерімен бірнеше тапсырма орындаған."];
const title:T = ["Цвет поверхности и её граница", "Surface color and its edge", "Бет түсі және оның шекарасы"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Использовано только одно опубликованное наблюдение. Вопросы и формулировки ответов учебные; изображения, баллы и биография не добавлены.", "This uses one published observation. Questions and response choices are educational; no figures, scores, or biography were added.", "Бір жарияланған жағдай ғана пайдаланылды. Сұрақтар мен жауап нұсқалары оқу үшін; суреттер, баллдар мен өмірбаян қосылған жоқ."];
const caption:T = ["Граница несёт зрительную информацию без полноценного восприятия оттенка; по этому случаю нельзя установить единственный анатомический путь.", "A border can carry visual information without full hue perception; one case cannot establish a unique anatomical pathway.", "Шекара реңкті толық қабылдамай-ақ көру ақпаратын таси алады; бір жағдай жалғыз анатомиялық жолды анықтамайды."];
export function m20R32(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m20R32Id,moduleId:20,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Heywood, Cowey & Newcombe (1991). Chromatic discrimination in a cortically colour blind observer.",href:"https://pubmed.ncbi.nlm.nih.gov/12106466/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-20-${m20R32Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
