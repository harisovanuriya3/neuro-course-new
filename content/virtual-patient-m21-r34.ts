import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m21R34Id = "elevation-cue-relearning";
const steps:Step[] = [
 {
  "key": "detect",
  "correct": 1,
  "title": [
   "Слышимость или направление?",
   "Audibility or location?",
   "Естілу ме, бағыт па?"
  ],
  "data": [
   "Участник иногда указывает неверную высоту источника, даже когда отмечает, что услышал звук.",
   "The simulated listener sometimes reports the wrong elevation even on detected trials.",
   "Виртуалды тыңдаушы дыбысты естіген сынамада да кейде биіктікті қате көрсетеді."
  ],
  "task": [
   "Что нужно зарегистрировать отдельно?",
   "What should be measured separately?",
   "Нені бөлек тіркеу керек?"
  ],
  "mechanism": [
   "Обнаружение сигнала и определение координаты — разные уровни обработки.",
   "Detection and estimating spatial coordinates are distinct processing outcomes.",
   "Сигналды байқау мен кеңістіктік орнын анықтау — бөлек өңдеу нәтижелері."
  ],
  "options": [
   [
    "global",
    [
     "Записать лишь правильные координаты.",
     "Log only correct location estimates.",
     "Тек дұрыс орындарды тіркеу."
    ],
    [
     "Пропущенные сигналы и ошибочные координаты не разделены.",
     "Missed signals and location errors are not separated.",
     "Жауапсыз сигнал мен орын қатесі бөлінбеген."
    ],
    [
     "Для интерпретации нужны оба исхода.",
     "Both outcomes aid interpretation.",
     "Түсіндіруге екі нәтиже қажет."
    ]
   ],
   [
    "both",
    [
     "Отмечать обнаружение и величину угловой ошибки.",
     "Record detection and size of angular error.",
     "Байқауды және бұрыш қатесінің шамасын тіркеу."
    ],
    [
     "Можно сравнить точность среди услышанных стимулов.",
     "Accuracy can be compared for detected trials.",
     "Естілген сынамаларда дәлдікті салыстыруға болады."
    ],
    [
     "Эти меры разделяют слышимость и пространственную ошибку.",
     "This separates audibility and spatial error.",
     "Бұл естілу мен кеңістік қатесін ажыратады."
    ]
   ],
   [
    "vol",
    [
     "Отмечать только шкалу громкости.",
     "Log only perceived loudness.",
     "Тек дыбыс қаттылығының бағасын тіркеу."
    ],
    [
     "Угловая ошибка в такой шкале не представлена.",
     "The scale does not contain angular error.",
     "Мұндай шкалада бұрыш қатесі жоқ."
    ],
    [
     "Громкость не является координатой.",
     "Loudness is not a coordinate.",
     "Қаттылық кеңістіктік орын емес."
    ]
   ]
  ]
 },
 {
  "key": "filter",
  "correct": 2,
  "title": [
   "Откуда берётся подсказка о высоте?",
   "Where does the elevation cue come from?",
   "Биіктік белгісі қайдан пайда болады?"
  ],
  "data": [
   "При фиксированной высоте в симуляции изменён спектральный профиль у входа в слуховой тракт. Общая громкость и исходное положение удерживаются.",
   "At fixed elevation, the simulator changes the incoming spectral profile. Overall level and source location are held constant.",
   "Биіктік тұрақты кезде модель кіріс спектрін өзгертеді. Жалпы қаттылық пен бастапқы орын бірдей сақталған."
  ],
  "task": [
   "Что такое изменение проверяет?",
   "What does this manipulation test?",
   "Бұл өзгеріс нені тексереді?"
  ],
  "mechanism": [
   "Наружное ухо формирует зависимый от направления спектр; изменение этого профиля может нарушить привычное соответствие сигнал–высота.",
   "The external ear shapes direction-dependent spectra; changing the profile can disrupt the learned cue–elevation mapping.",
   "Сыртқы құлақ бағытқа тәуелді спектр қалыптастырады; бейін өзгерсе, белгі мен биіктік арасындағы үйреншікті байланыс бұзылуы мүмкін."
  ],
  "options": [
   [
    "mustspatial",
    [
     "Изменили реальный угол источника.",
     "The true source angle changed.",
     "Дыбыс көзінің нақты бұрышы өзгерді."
    ],
    [
     "Геометрическое положение удерживалось.",
     "Physical location stayed fixed.",
     "Кеңістіктегі нақты орын өзгерген жоқ."
    ],
    [
     "Манипулировали признаком, а не координатой.",
     "The cue changed, not the coordinate.",
     "Орын емес, белгі өзгертілді."
    ]
   ],
   [
    "deaf",
    [
     "Изменение обязательно исключает слышимость.",
     "The manipulation necessarily abolishes detectability.",
     "Өзгеріс дыбысты міндетті түрде естіртпейді."
    ],
    [
     "Показатель обнаружения проверяется независимо.",
     "Detection is checked independently.",
     "Байқау бөлек тексеріледі."
    ],
    [
     "Искажённая подсказка может сохранять слышимый сигнал.",
     "An altered cue can remain audible.",
     "Өзгерген белгі естілуі мүмкін."
    ]
   ],
   [
    "spectral",
    [
     "Изменение спектра может затронуть определение высоты.",
     "Altering spectrum can affect the elevation estimate.",
     "Спектр өзгерісі биіктікті бағалауға әсер етуі мүмкін."
    ],
    [
     "Физический источник тот же, а признак изменён.",
     "Source position matches while the cue changes.",
     "Дыбыс орны бірдей, белгі өзгерді."
    ],
    [
     "Это проверяет пространственное использование спектра.",
     "This tests use of spectral cues for location.",
     "Бұл спектрдің орынды анықтауда қолданылуын тексереді."
    ]
   ]
  ]
 },
 {
  "key": "calibrate",
  "correct": 0,
  "title": [
   "Улучшение без порогового эффекта",
   "Improvement without a detection shift",
   "Байқау өзгермей жақсару"
  ],
  "data": [
   "В условных пробах ошибка высоты уменьшилась с 22° до 10°, а обнаружение осталось 9/10.",
   "In the simulated trials elevation error fell from 22° to 10°, and detectability remained 9/10.",
   "Шартты сынамаларда биіктік қатесі 22°-тан 10°-қа азайып, байқау 9/10 қалды."
  ],
  "task": [
   "Какой вывод лучше описывает измеренное изменение?",
   "Which conclusion best describes the measured change?",
   "Қай тұжырым өлшенген өзгерісті дұрыс сипаттайды?"
  ],
  "mechanism": [
   "При прежней обнаруживаемости стало точнее сопоставляться звучание и высота. Такой рисунок совместим с перенастройкой пространственного признака.",
   "With detectability unchanged, the sound-to-elevation mapping became more accurate. This fits recalibration of a spatial cue.",
   "Байқау өзгермегенде дыбыс пен биіктік сәйкестігі дәлірек болды. Бұл кеңістік белгісін қайта баптауға сай."
  ],
  "options": [
   [
    "recal",
    [
     "Локализация стала точнее при неизменной обнаруживаемости.",
     "Localization improved while detectability was unchanged.",
     "Байқау өзгермей, орынды анықтау жақсарды."
    ],
    [
     "Ошибка снизилась на 12°, обнаружение не изменилось.",
     "Error fell by 12°; detection held constant.",
     "Қате 12°-қа азайды, байқау өзгермеген."
    ],
    [
     "Меняется пространственная оценка, не число услышанных звуков.",
     "The spatial estimate changes, not the number detected.",
     "Естілген дыбыс саны емес, кеңістік бағасы өзгерді."
    ]
   ],
   [
    "threshold",
    [
     "Улучшился только слуховой порог.",
     "Only the hearing threshold improved.",
     "Тек есту табалдырығы жақсарды."
    ],
    [
     "Обнаружение в этой задаче не выросло.",
     "Detection did not improve on this task.",
     "Сынамада байқау өспеді."
    ],
    [
     "Слуховой порог отдельно не измерялся.",
     "Threshold was not independently measured.",
     "Есту табалдырығы бөлек өлшенбеген."
    ]
   ],
   [
    "none",
    [
     "Поскольку 9/10 не изменилось, улучшения нет.",
     "Unchanged 9/10 means no improvement.",
     "9/10 өзгермегендіктен жақсару жоқ."
    ],
    [
     "Ошибки по высоте уменьшились.",
     "Elevation errors decreased.",
     "Биіктік қатесі азайды."
    ],
    [
     "Отдельные показатели не обязаны двигаться вместе.",
     "The outcomes need not change together.",
     "Көрсеткіштер міндетті түрде бірге өзгермейді."
    ]
   ]
  ]
 },
 {
  "key": "specific",
  "correct": 1,
  "title": [
   "Сохранилась ли старая настройка?",
   "Is the original mapping preserved?",
   "Бастапқы баптау сақталды ма?"
  ],
  "data": [
   "После практики новый профиль проверен. Ответы при старом профиле в этой серии не повторялись.",
   "The new profile was tested after practice. The old profile was not retested in this simulation.",
   "Жаттығудан кейін жаңа бейін тексерілген. Ескі бейін бұл симуляцияда қайта тексерілмеген."
  ],
  "task": [
   "Что нужно сделать, чтобы различить сохранение и замену старого соответствия?",
   "What distinguishes retention of the old mapping from replacement?",
   "Бастапқы сәйкестіктің сақталуын ауысудан не ажыратады?"
  ],
  "mechanism": [
   "Для проверки параллельной сохранности нужна отдельная оценка при прежнем профиле. По одному новому условию её не вывести.",
   "Testing preservation requires a separate assessment with the original profile.",
   "Сақталуды тексеру үшін бастапқы бейінде бөлек бағалау керек. Жаңа жағдайдан оны анықтау мүмкін емес."
  ],
  "options": [
   [
    "replace",
    [
     "Любое обучение новому стирает старое.",
     "Learning always erases the original mapping.",
     "Жаңаны үйрену ескіні әрқашан өшіреді."
    ],
    [
     "Результатов старого профиля после практики нет.",
     "No post-practice result is available for the old profile.",
     "Жаттығудан кейін ескі бейіннің дерегі жоқ."
    ],
    [
     "Из текущей серии стирание не следует.",
     "Erasure does not follow from the available series.",
     "Осы серия өшуді дәлелдемейді."
    ]
   ],
   [
    "retest",
    [
     "Сравнить ответы после практики при исходном и новом профилях.",
     "Compare post-practice responses using both original and new profiles.",
     "Жаттығудан кейін бастапқы және жаңа бейіндегі жауаптарды салыстыру."
    ],
    [
     "Это добавит отсутствующий контроль.",
     "This adds the missing comparison.",
     "Бұл жетіспеген бақылауды қосады."
    ],
    [
     "Удержание старой настройки станет проверяемым.",
     "Retention of the old mapping becomes testable.",
     "Бастапқы баптаудың сақталуы тексерілетін болады."
    ]
   ],
   [
    "onlynew",
    [
     "Проверить ещё раз только новый профиль.",
     "Test only the new profile again.",
     "Тек жаңа бейінді қайта тексеру."
    ],
    [
     "Уточнится новая настройка, старый профиль не измерен.",
     "The new mapping is measured again, the old one is not.",
     "Жаңа баптау нақтыланады, бастапқысы өлшенбейді."
    ],
    [
     "Это не решает вопрос о сосуществовании.",
     "This does not test coexistence.",
     "Бұл екі баптаудың бірге сақталуын тексермейді."
    ]
   ]
  ]
 },
 {
  "key": "distinction",
  "correct": 2,
  "title": [
   "Что остаётся за пределами?",
   "What remains outside the result?",
   "Нәтижеден тыс не қалады?"
  ],
  "data": [
   "Симулятор менял спектр и оценивал вертикальную локализацию. Бинауральные временные и уровневые признаки не изменяли отдельно.",
   "The simulator altered spectrum and assessed vertical localization. Interaural time and level cues were not independently changed.",
   "Модель спектрді өзгертіп, тік бағытты бағалады. Екі құлақ арасындағы уақыт пен деңгей белгілері бөлек өзгертілмеді."
  ],
  "task": [
   "Можно ли перенести вывод на все виды локализации?",
   "Can the result be generalized to all localization?",
   "Нәтижені дыбыс орнын анықтаудың барлық түріне таратуға бола ма?"
  ],
  "mechanism": [
   "Разные пространственные признаки вносят разные вклады; этот контраст проверяет только соответствие спектра и высоты в конкретных условиях.",
   "Spatial cues play different roles; this comparison targets spectral elevation mapping in one setup.",
   "Кеңістік белгілерінің үлесі бөлек; бұл салыстыру бір жағдайда спектр мен биіктік сәйкестігін тексереді."
  ],
  "options": [
   [
    "everything",
    [
     "Все измерения локализации используют только спектр ушной раковины.",
     "All localization uses only pinna spectrum.",
     "Дыбыс орнын анықтау түгел құлақ қалқаны спектріне тәуелді."
    ],
    [
     "Другие признаки в этой модели не исключались.",
     "Other cues were not eliminated.",
     "Модельде басқа белгілер жоққа шығарылмаған."
    ],
    [
     "Из одного контраста нельзя вывести общий механизм пространства.",
     "One contrast cannot define all spatial hearing.",
     "Бір салыстыру бүкіл кеңістіктік естуді анықтамайды."
    ]
   ],
   [
    "interaural",
    [
     "Временные признаки доказанно не участвуют в слухе.",
     "Interaural timing is proven irrelevant to hearing.",
     "Құлақаралық уақыттың естуге қатысы жоқтығы дәлелденді."
    ],
    [
     "Временные признаки не меняли как независимый фактор.",
     "Timing was not manipulated independently.",
     "Уақыт белгісі тәуелсіз өзгертілмеді."
    ],
    [
     "Неизмеренное нельзя объявить бесполезным.",
     "An untested cue cannot be ruled out.",
     "Тексерілмеген белгіні жоққа шығаруға болмайды."
    ]
   ],
   [
    "specific",
    [
     "Вывод ограничен спектральными признаками высоты в данном сравнении.",
     "The finding is limited to spectral elevation cues in this comparison.",
     "Қорытынды осы салыстырудағы биіктіктің спектрлік белгілерімен шектеледі."
    ],
    [
     "Другие оси пространства не проверены отдельно.",
     "Other spatial axes were not separately tested.",
     "Басқа кеңістік осьтері бөлек тексерілмеді."
    ],
    [
     "Так сохраняется соответствующий масштаб.",
     "This preserves the correct scope.",
     "Тиісті ауқым сақталады."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Подпись к условным данным",
   "Caption for simulated data",
   "Шартты дерек сипаттамасы"
  ],
  "data": [
   "Вся серия вымышлена и не оценивает здоровье слуховой системы.",
   "All trials are fictional and do not assess auditory health.",
   "Сынамалар түгел ойдан шығарылған және есту саулығын бағаламайды."
  ],
  "task": [
   "Как сообщить итог?",
   "How should the result be reported?",
   "Нәтиже қалай берілу керек?"
  ],
  "mechanism": [
   "Переобучение оценки высоты совместимо с адаптивной калибровкой, но виртуальные числа не являются нормами или клиническими рекомендациями.",
   "Improved elevation judgments fit adaptive recalibration, but fictional values are neither norms nor clinical guidance.",
   "Биіктікті бағалау жақсаруы бейімделіп бапталуға сай, бірақ шартты сандар норма да, клиникалық кеңес те емес."
  ],
  "options": [
   [
    "bounded",
    [
     "В модели точность высоты улучшилась без изменения показателя обнаружения.",
     "In the model elevation estimates improved without a change in detection.",
     "Модельде байқау өзгермей, биіктік бағасы жақсарды."
    ],
    [
     "Подпись сохраняет оба исхода.",
     "The result preserves both outcomes.",
     "Екі нәтиже де сақталған."
    ],
    [
     "Вывод ограничен моделью.",
     "Inference is limited to the simulation.",
     "Қорытынды модельмен шектеледі."
    ]
   ],
   [
    "normal",
    [
     "10° — нормальный порог для всех людей.",
     "10° is a normal threshold for everyone.",
     "10° барлық адам үшін қалыпты шек."
    ],
    [
     "Числа принадлежат условиям модели.",
     "The values are simulator settings.",
     "Сандар модель жағдайларына тиесілі."
    ],
    [
     "Нормы здесь не валидировались.",
     "Normative values were not validated.",
     "Норма расталмаған."
    ]
   ],
   [
    "therapy",
    [
     "Установлен эффективный способ лечения.",
     "An effective treatment is established.",
     "Тиімді емдеу әдісі анықталған."
    ],
    [
     "Клинического исследования не проводилось.",
     "No clinical study was conducted.",
     "Клиникалық зерттеу жүргізілмеген."
    ],
    [
     "Тренажёр не назначает лечение.",
     "A simulation does not prescribe treatment.",
     "Симуляция ем тағайындамайды."
    ]
   ]
  ]
 }
];
const opening:T = ["На экране условный журнал пространственных ответов на звуки. Сравните высоту источника с тем, что отметил виртуальный участник.", "A simulated log shows spatial responses to sounds. Compare sound-source elevation with the virtual listener’s response.", "Экранда дыбысқа кеңістіктік жауаптардың шартты журналы бар. Дыбыс көзі биіктігін виртуалды тыңдаушы жауабымен салыстырыңыз."];
const title:T = ["Где находится звук?", "Where does the sound come from?", "Дыбыс қай жерден шығады?"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Первичная работа показала переобучение по изменившимся спектральным признакам высоты. Подмены сигнала, числа и виртуальный слушатель — вымышлены; это не домашняя проба.", "The primary study showed recalibration to altered spectral elevation cues. The simulated filtering, listener and values are fictional and not a self-testing protocol.", "Бастапқы зерттеу биіктікке қатысты өзгерген спектрлік белгілерге қайта үйренуді көрсетті. Сүзгілеу, тыңдаушы мен сандар ойдан шығарылған; бұл өз бетінше сынау хаттамасы емес."];
const caption:T = ["Локализация может улучшиться при прежней слышимости. Этот модельный результат не устанавливает место перенастройки и не доказывает перенос на каждый новый профиль.", "Localization can improve with unchanged detectability. The model does not locate recalibration or establish transfer to every new profile.", "Дыбыс бұрынғыдай естілсе де, орнын анықтау жақсаруы мүмкін. Модель қайта бапталу орнын немесе барлық жаңа бейінге тасымалды дәлелдемейді."];
export function m21R34(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m21R34Id,moduleId:21,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Hofman, van Riswick & van Opstal (1998). Relearning sound localization with new ears.",href:"https://pubmed.ncbi.nlm.nih.gov/10196533/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-21-${m21R34Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
