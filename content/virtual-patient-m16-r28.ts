import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m16R28Id = "probabilistic-reversal";
const steps:Step[] = [
 {
  "key": "noise",
  "correct": 1,
  "title": [
   "Один неожиданный исход",
   "One unexpected outcome",
   "Бір күтпеген нәтиже"
  ],
  "data": [
   "До первого промаха A приносила выигрыш в большинстве проб, но оба выбора могут давать и выигрыш, и потерю.",
   "Before the first miss A usually paid off, but either option can win or lose.",
   "Алғашқы сәтсіздікке дейін A көбіне ұтыс әкелді, бірақ екі нұсқа да ұтуы немесе ұтылуы мүмкін."
  ],
  "task": [
   "Что следует из единственной потери при выборе A?",
   "What follows from a single loss on A?",
   "A таңдалғанда бір ұтылыстан қандай қорытынды шығады?"
  ],
  "mechanism": [
   "В вероятностной задаче редкая отрицательная обратная связь возможна без изменения правила; одной пробы недостаточно для уверенного вывода.",
   "In a probabilistic task, an occasional negative outcome can occur without a rule change; one observation is insufficient for certainty.",
   "Ықтималдық тапсырмасында ереже өзгермесе де кейде теріс нәтиже болады; бір бақылау нақты тұжырымға жеткіліксіз."
  ],
  "options": [
   [
    "change",
    [
     "Немедленно объявить, что правило поменялось.",
     "Declare an immediate reversal.",
     "Ереже бірден ауысты деп жариялау."
    ],
    [
     "В журнале прежней фазы уже была единичная потеря.",
     "The previous phase already includes an isolated loss.",
     "Алдыңғы кезеңде де бір ұтылыс болған."
    ],
    [
     "Редкий исход сам по себе неоднозначен.",
     "An isolated outcome is ambiguous.",
     "Жеке нәтиже бірмәнді емес."
    ]
   ],
   [
    "uncertain",
    [
     "Рассматривать исход как сигнал, но сохранить неопределённость.",
     "Treat the outcome as evidence but retain uncertainty.",
     "Нәтижені белгі ретінде ескеріп, белгісіздікті сақтау."
    ],
    [
     "И шум, и смена правила пока совместимы с записью.",
     "Both noise and a change still fit the log.",
     "Кездейсоқтық та, ереже ауысуы да жазбамен үйлеседі."
    ],
    [
     "Это не игнорирование, а взвешивание признака.",
     "This weighs the evidence without ignoring it.",
     "Бұл белгіні елемеу емес, оның салмағын бағалау."
    ]
   ],
   [
    "ignore",
    [
     "Игнорировать все последующие потери.",
     "Ignore all later losses.",
     "Кейінгі барлық ұтылысты елемеу."
    ],
    [
     "Возможность реальной смены остаётся без проверки.",
     "An actual change would go unchecked.",
     "Нақты өзгеріс тексерілмей қалады."
    ],
    [
     "Неопределённость не равна нулевому весу обратной связи.",
     "Uncertainty does not mean feedback has zero value.",
     "Белгісіздік кері байланыстың мәні жоқ деген сөз емес."
    ]
   ]
  ]
 },
 {
  "key": "series",
  "correct": 2,
  "title": [
   "Ряд исходов",
   "A series of outcomes",
   "Нәтижелер қатары"
  ],
  "data": [
   "После возможной смены правила в условных пробах A дала 6 потерь из 8, B — 6 выигрышей из 8. Раньше A выигрывала чаще B.",
   "After a possible change, simulated A lost on 6 of 8 trials and B won on 6 of 8. A had won more often than B before.",
   "Ықтимал өзгерістен кейін шартты сынамаларда A 8-дің 6-уында ұтылды, B 8-дің 6-уында ұтты. Бұрын A жиірек ұтқан."
  ],
  "task": [
   "Что лучше согласуется с записью?",
   "Which interpretation better fits the log?",
   "Қай түсіндірме жазбамен жақсырақ үйлеседі?"
  ],
  "mechanism": [
   "Новые исходы обеих кнопок согласованно меняют оценку их относительной полезности. Небольшая выборка не определяет точные вероятности.",
   "New outcomes on both options consistently shift the estimate of relative value. A small sample does not establish exact probabilities.",
   "Екі нұсқаның жаңа нәтижелері олардың салыстырмалы тиімділігі туралы бағалауды бір бағытта өзгертеді. Шағын іріктеме нақты ықтималдықты анықтамайды."
  ],
  "options": [
   [
    "nochange",
    [
     "Старая оценка A должна остаться прежней при любых новых данных.",
     "A’s old estimate should survive any new evidence.",
     "Кез келген жаңа деректе A-ның ескі бағасы өзгермеуі тиіс."
    ],
    [
     "Несколько наблюдений устойчиво расходятся со старой картиной.",
     "Several observations consistently depart from the old pattern.",
     "Бірнеше бақылау бұрынғы нәтижеден тұрақты алшақтайды."
    ],
    [
     "Обучение требует учитывать новые исходы.",
     "Learning requires considering new outcomes.",
     "Үйрену жаңа нәтижелерді ескеруді қажет етеді."
    ]
   ],
   [
    "certain",
    [
     "B теперь гарантированно выигрывает.",
     "B is now guaranteed to win.",
     "B енді міндетті түрде ұтады."
    ],
    [
     "В записи B выиграла не во всех пробах.",
     "B did not win every trial.",
     "B әр сынамада ұтқан жоқ."
    ],
    [
     "Относительная выгодность не означает гарантии.",
     "Better relative odds do not guarantee a win.",
     "Салыстырмалы тиімділік кепілдік бермейді."
    ]
   ],
   [
    "update",
    [
     "Данные поддерживают пересмотр выбора в пользу B с сохранением неопределённости.",
     "The results support shifting toward B while retaining uncertainty.",
     "Нәтиже белгісіздікті сақтай отырып таңдауды B жағына өзгертуді қолдайды."
    ],
    [
     "Изменение поддержано исходами обеих кнопок.",
     "Outcomes from both options support updating.",
     "Екі батырманың нәтижелері бағалауды жаңартуды қолдайды."
    ],
    [
     "Это обновление оценки, а не доказательство точных вероятностей.",
     "This updates an estimate, not exact probabilities.",
     "Бұл бағалауды жаңарту, нақты ықтималдықты дәлелдеу емес."
    ]
   ]
  ]
 },
 {
  "key": "choice",
  "correct": 0,
  "title": [
   "Смена выбора или смена движения?",
   "Choice reversal or movement change?",
   "Таңдау ма, қозғалыс па өзгереді?"
  ],
  "data": [
   "Расположение A и B чередуется между пробами; в контрольных пробах обе стороны нажимаются одинаково точно.",
   "A and B swap screen positions across trials; both sides can be pressed equally accurately in control trials.",
   "A мен B-нің экрандағы орны сынамалар арасында ауысады; бақылауда екі жақ та бірдей дәл басылады."
  ],
  "task": [
   "Что показывает устойчивый переход к B независимо от её позиции?",
   "What does a consistent shift toward B regardless of position show?",
   "B-нің орнына тәуелсіз тұрақты таңдалуы нені көрсетеді?"
  ],
  "mechanism": [
   "Стабильность выбора идентичности при смене позиции уменьшает объяснение простой моторной привычкой нажимать слева или справа.",
   "Choice following option identity instead of position reduces a simple left/right motor-habit explanation.",
   "Орны ауысқанда да нұсқаның өзі таңдалуы сол не оң жақты басу қимыл әдеті түсіндірмесін әлсіретеді."
  ],
  "options": [
   [
    "identity",
    [
     "Выбор следует за опцией, а не за стороной движения.",
     "Choice follows the option, not movement side.",
     "Таңдау қозғалыс жағына емес, нұсқаға сәйкес."
    ],
    [
     "B выбирают и слева, и справа.",
     "B is chosen at both positions.",
     "B сол жақта да, оң жақта да таңдалады."
    ],
    [
     "Изменение не сводится к нажатию одной стороны.",
     "The change is not a simple side preference.",
     "Өзгеріс бір жақты басуға ғана тірелмейді."
    ]
   ],
   [
    "side",
    [
     "Переход к B доказывает предпочтение правой руки.",
     "Switching to B proves a right-hand preference.",
     "B-ге ауысу оң қол басымдығын дәлелдейді."
    ],
    [
     "Один и тот же выбор сделан при разной позиции.",
     "The same option is selected in different positions.",
     "Бір нұсқа әртүрлі орында таңдалды."
    ],
    [
     "Моторное предпочтение не объясняет такой перенос.",
     "A side preference does not explain this transfer.",
     "Бір жаққа қимыл басымдығы мұндай ауысуды түсіндірмейді."
    ]
   ],
   [
    "cause",
    [
     "По позиции конкретного стимула можно назвать ядро поражения.",
     "Button position identifies the damaged nucleus.",
     "Батырма орны зақымданған ядроны көрсетеді."
    ],
    [
     "В задаче нет данных о поражении.",
     "No lesion data are available.",
     "Тапсырмада зақым дерегі жоқ."
    ],
    [
     "Положение — контроль, не анатомический тест.",
     "Position is a control, not an anatomical measure.",
     "Орналасу — бақылау, анатомиялық сынама емес."
    ]
   ]
  ]
 },
 {
  "key": "error",
  "correct": 1,
  "title": [
   "Ожидание и результат",
   "Expectation and outcome",
   "Күту және нәтиже"
  ],
  "data": [
   "На условной шкале ожидаемый исход после выбора A был +3, а полученный −1. В этой пробе сравнивается результат с ожиданием, без записи нейромедиаторов.",
   "On a toy scale the expected outcome after A was +3 and the received outcome was −1. This trial compares outcome with expectation; no neurotransmitters were measured.",
   "Шартты шкалада A-дан күтілген нәтиже +3, алынғаны −1. Сынамада нәтиже күтумен салыстырылады, нейромедиаторлар өлшенген жоқ."
  ],
  "task": [
   "Какой знак у разности «полученное минус ожидаемое»?",
   "What is the sign of obtained minus expected?",
   "«Алынған нәтиже минус күтілген нәтиже» айырмасының таңбасы қандай?"
  ],
  "mechanism": [
   "−1 − (+3) = −4. Отрицательная ошибка прогноза означает результат хуже ожидаемого, а не прямое измерение дофамина.",
   "−1 − (+3) = −4. Negative prediction error means worse than expected, not a direct dopamine measurement.",
   "−1 − (+3) = −4. Теріс болжам қатесі нәтиженің күткеннен нашар болғанын білдіреді, бұл дофаминнің тікелей өлшемі емес."
  ],
  "options": [
   [
    "absolute",
    [
     "−1, потому что это размер потери.",
     "−1, because that is the loss.",
     "−1, өйткені бұл ұтылыс шамасы."
    ],
    [
     "Сохранён исход, но ожидание не использовано.",
     "Outcome is retained, but expectation is unused.",
     "Нәтиже бар, бірақ күту есепке алынбаған."
    ],
    [
     "Исход и ошибка ожидания — разные величины.",
     "Outcome and prediction error are different quantities.",
     "Нәтиже мен болжам қатесі — әртүрлі шамалар."
    ]
   ],
   [
    "negative",
    [
     "−4, результат хуже ожидаемого.",
     "−4, worse than expected.",
     "−4, нәтиже күткеннен нашар."
    ],
    [
     "Полученный исход ниже ожидания на четыре единицы.",
     "The obtained result is four units below expectation.",
     "Алынған нәтиже күткеннен төрт бірлік төмен."
    ],
    [
     "Сохранены порядок и знак.",
     "Subtraction order and sign are preserved.",
     "Азайту реті мен таңба сақталған."
    ]
   ],
   [
    "reverse",
    [
     "+4, результат лучше ожидаемого.",
     "+4, better than expected.",
     "+4, нәтиже күткеннен жақсы."
    ],
    [
     "Положительное число получилось при обратном вычитании.",
     "The positive number comes from reversing the subtraction.",
     "Оң сан азайту ретін ауыстырғанда шықты."
    ],
    [
     "Контраст был определён как исход минус ожидание.",
     "The contrast was outcome minus expectation.",
     "Айырма нәтиже минус күту деп берілген."
    ]
   ]
  ]
 },
 {
  "key": "phase",
  "correct": 2,
  "title": [
   "Обратная связь и переход",
   "Feedback and switching",
   "Кері байланыс және ауысу"
  ],
  "data": [
   "В условном журнале есть потери до смены выбора и потери на последней пробе со старым выбором. Следующая проба содержит переход на B.",
   "The simulated log contains losses before choice reversal and a loss on the final old choice. The next trial contains the shift to B.",
   "Шартты журналда таңдау ауысуына дейінгі ұтылыстар және ескі таңдау жасалған соңғы сынамадағы ұтылыс бар. Келесі сынамада B-ге ауысу тіркелген."
  ],
  "task": [
   "Как разделить обычную отрицательную обратную связь и переход к новой стратегии?",
   "How can ordinary negative feedback and strategy switching be separated?",
   "Әдеттегі теріс кері байланыс пен жаңа стратегияға ауысуды қалай ажыратамыз?"
  ],
  "mechanism": [
   "Отдельно моделируют отрицательные исходы, после которых старый выбор сохранён, и исходы перед устойчивым переключением. Это временное различение, не доказательство причинности.",
   "Model negative outcomes followed by persistence separately from those preceding a sustained switch. The temporal contrast does not establish causality.",
   "Ескі таңдауды сақтағаннан кейінгі және тұрақты ауысу алдындағы теріс нәтижелер бөлек қаралады. Уақыттық айырма себепті дәлелдемейді."
  ],
  "options": [
   [
    "pool",
    [
     "Объединить все потери.",
     "Pool all losses.",
     "Барлық ұтылысты біріктіру."
    ],
    [
     "Пробы с продолжением и переходом оказались в одной колонке.",
     "Persistence and switch trials enter the same column.",
     "Таңдауды жалғастыру және ауысу сынамалары бір бағанға кірді."
    ],
    [
     "Анализ больше не разделяет этапы поведения.",
     "The analysis no longer separates behavioral phases.",
     "Талдау мінез-құлық кезеңдерін ажыратпайды."
    ]
   ],
   [
    "win",
    [
     "Выбрать только выигрыши после перехода.",
     "Use only wins after switching.",
     "Тек ауысудан кейінгі ұтыстарды алу."
    ],
    [
     "Исходы до переключения исключены.",
     "Pre-switch outcomes are excluded.",
     "Ауысуға дейінгі нәтижелер алынып тасталды."
    ],
    [
     "Это не отвечает на вопрос о типах отрицательной связи.",
     "This does not compare types of negative feedback.",
     "Бұл теріс кері байланыс түрлерін салыстырмайды."
    ]
   ],
   [
    "separate",
    [
     "Разметить реакцию на исход отдельно от последующего выбора.",
     "Code the outcome separately from the following choice.",
     "Нәтижені одан кейінгі таңдаудан бөлек белгілеу."
    ],
    [
     "Появились отдельные ряды потерь с сохранением и сменой выбора.",
     "Losses followed by persistence and by switches are tracked separately.",
     "Ұтылыстан кейін таңдауды сақтау және ауысу бөлек тіркелді."
    ],
    [
     "Так можно проверить, когда меняется выбор.",
     "This makes the timing of choice updates testable.",
     "Бұл таңдаудың қашан ауысатынын тексеруге мүмкіндік береді."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Граница вывода",
   "Limit of inference",
   "Қорытынды шегі"
  ],
  "data": [
   "В исследовании-основании изучались нейронные корреляты фаз, включая вентральный стриатум. В нашем журнале только условные выборы и выигрыши.",
   "The source study examined neural correlates across phases, including ventral striatum. Our log contains only simulated choices and outcomes.",
   "Негізгі зерттеу кезеңдердің нейрондық сәйкестіктерін, соның ішінде вентралды стриатумды зерттеді. Біздің журналда тек шартты таңдаулар мен нәтижелер бар."
  ],
  "task": [
   "Как связать модель с базальными ганглиями без диагностики?",
   "How can the task be related to basal ganglia without diagnosing from behavior?",
   "Тапсырманы диагноз қоймай базальды ганглиялармен қалай байланыстырамыз?"
  ],
  "mechanism": [
   "Обновление выбора по обратной связи иллюстрирует процесс, связанный со стриатальными и другими сетями; поведенческая запись не выделяет отдельную структуру.",
   "Updating choices from feedback illustrates a process associated with striatal and other networks; behavior alone does not isolate a single structure.",
   "Кері байланыс бойынша таңдауды жаңарту стриаталдық және басқа желілермен байланысты үдерісті көрсетеді; мінез-құлық жазбасы бір құрылымды дараламайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Модель показывает обновление выбора и не определяет состояние отдельной структуры.",
     "The model shows choice updating without establishing the condition of a specific structure.",
     "Модель таңдаудың жаңаруын көрсетеді, бірақ жеке құрылымның күйін анықтамайды."
    ],
    [
     "Вывод связывает задачу с физиологией и не выдаёт модель за диагностику.",
     "The conclusion links task and physiology without treating simulation as diagnosis.",
     "Қорытынды тапсырманы физиологиямен байланыстырады, бірақ симуляцияны диагноз орнына қолданбайды."
    ],
    [
     "Это уровень, который поддерживает журнал.",
     "That level of inference is supported by the log.",
     "Журнал осындай тұжырымды қолдайды."
    ]
   ],
   [
    "dopamine",
    [
     "По каждому ответу установлен уровень дофамина.",
     "Dopamine concentration was established from each response.",
     "Әр жауаптан дофамин мөлшері анықталды."
    ],
    [
     "Нейромедиаторы не регистрировались.",
     "Neurotransmitters were not measured.",
     "Нейромедиаторлар өлшенген жоқ."
    ],
    [
     "Поведенческий результат не измеряет концентрацию.",
     "Behavior does not measure concentration.",
     "Мінез-құлық концентрацияны өлшемейді."
    ]
   ],
   [
    "lesion",
    [
     "Ошибки доказывают поражение вентрального стриатума.",
     "The errors prove ventral striatal damage.",
     "Қателер вентралды стриатумның зақымын дәлелдейді."
    ],
    [
     "Модель не содержит анатомического обследования.",
     "The simulation includes no anatomical assessment.",
     "Симуляцияда анатомиялық зерттеу жоқ."
    ],
    [
     "Из числа ошибок нельзя локализовать очаг.",
     "A lesion cannot be localized from this count.",
     "Қате санынан ошақты анықтау мүмкін емес."
    ]
   ]
  ]
 }
];
const opening:T = ["На экране две кнопки и журнал условных выигрышей. Сравните, как выбор меняется от пробы к пробе.", "Two buttons and a simulated outcome log are on screen. Compare how choices change from trial to trial.", "Экранда екі батырма мен шартты ұтыс журналы бар. Таңдаудың сынамадан сынамаға өзгеруін салыстырыңыз."];
const title:T = ["Когда удачный выбор перестаёт работать", "When the better choice stops working", "Тиімді таңдау нәтиже бермей қалғанда"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Cools и соавт. разделили фазы вероятностного переучивания и исследовали их связь с вентральным стриатумом и другими областями. Правила, участник и числа здесь вымышлены.", "Cools et al. distinguished phases of probabilistic reversal learning and studied their relation to ventral striatum and other regions. Rules, participant and values here are fictional.", "Cools және әріптестері ықтималдықпен қайта үйрену кезеңдерін ажыратып, олардың вентралды стриатуммен және басқа аймақтармен байланысын зерттеді. Мұндағы ереже, қатысушы және сандар ойдан шығарылған."];
const caption:T = ["Устойчивое изменение обратной связи поддерживает пересмотр выбора. Оно не доказывает повреждение стриатума, уровень дофамина или единственное правило обучения.", "A persistent feedback shift supports updating choice. It does not prove striatal damage, dopamine levels, or a unique learning rule.", "Кері байланыстың тұрақты өзгеруі таңдауды қайта қарауға негіз болады. Бұл стриатум зақымын, дофамин деңгейін немесе үйренудің бір ғана ережесін дәлелдемейді."];
export function m16R28(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m16R28Id,moduleId:16,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Cools, Clark, Owen & Robbins (2002). Defining the neural mechanisms of probabilistic reversal learning using event-related functional magnetic resonance imaging.",href:"https://pubmed.ncbi.nlm.nih.gov/12040063/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-16-${m16R28Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
