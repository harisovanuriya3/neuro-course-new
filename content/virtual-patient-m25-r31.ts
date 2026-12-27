import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m25R31Id = "size-weight-recalibration";
const steps:Step[] = [
 {
  "key": "mass",
  "correct": 1,
  "title": [
   "Контроль физической нагрузки",
   "Controlling physical load",
   "Физикалық жүктемені бақылау"
  ],
  "data": [
   "Один предмет крупнее другого; симулятор установил равные массы и одинаковую поверхность захвата.",
   "One object is larger; the model holds mass and grip surface constant.",
   "Бір зат үлкенірек; модель масса мен ұстайтын бетті бірдей ұстады."
  ],
  "task": [
   "Зачем масса и поверхность одинаковы?",
   "Why match mass and contact surface?",
   "Масса мен ұстау беті неге бірдей?"
  ],
  "mechanism": [
   "Иначе меняются фактическая нагрузка или трение, которые сами требуют иной силы захвата.",
   "Actual load or friction would otherwise change and could independently alter grip force.",
   "Әйтпесе жүктеме не үйкеліс өзгеріп, ұстау күшін бөлек өзгертеді."
  ],
  "options": [
   [
    "more",
    [
     "Большой предмет обязан быть тяжелее.",
     "The large object must be heavier.",
     "Үлкен зат міндетті түрде ауыр."
    ],
    [
     "В модели массы равны.",
     "The simulated masses are equal.",
     "Модельде массалар тең."
    ],
    [
     "Объём не определяет массу при разной плотности.",
     "Size does not determine mass across densities.",
     "Тығыздық бөлек болса, өлшем массаны анықтамайды."
    ]
   ],
   [
    "control",
    [
     "Так размер меняется без разницы массы и поверхности контакта.",
     "This changes size without differences in mass or contact surface.",
     "Өлшем өзгергенмен, масса мен жанасу беті өзгермейді."
    ],
    [
     "Силу можно сравнивать при одинаковой нагрузке.",
     "Force can be compared at matched loads.",
     "Күшті бірдей жүктемеде салыстыруға болады."
    ],
    [
     "Контроль уменьшает механические альтернативы.",
     "The control reduces mechanical alternatives.",
     "Бақылау механикалық баламаларды азайтады."
    ]
   ],
   [
    "illusion",
    [
     "Чтобы автоматически убрать иллюзию.",
     "To automatically remove the illusion.",
     "Иллюзияны автоматты түрде жою үшін."
    ],
    [
     "Равная масса не означает равное ощущение.",
     "Equal mass does not ensure equal perception.",
     "Тең масса тең сезімге кепіл емес."
    ],
    [
     "Равенство массы и субъективный ответ — разные уровни.",
     "Mass equality and judgment are different levels.",
     "Масса теңдігі мен сезімдік жауап бөлек деңгейлер."
    ]
   ]
  ]
 },
 {
  "key": "early",
  "correct": 2,
  "title": [
   "Первое поднятие",
   "First lift",
   "Алғаш көтеру"
  ],
  "data": [
   "В первой условной пробе усилие нарастает быстрее для крупного предмета ещё до отрыва. Оба предмета имеют равную массу.",
   "In the first simulated trial force builds faster for the large object before lift-off. Objects have equal mass.",
   "Бірінші шартты сынамада үлкен зат ажырамай тұрып күш тезірек өседі. Екі заттың массасы тең."
  ],
  "task": [
   "Какая интерпретация согласуется со временем эффекта?",
   "Which interpretation fits the timing?",
   "Әсер уақытына қай түсіндірме сай?"
  ],
  "mechanism": [
   "До отрыва моторная команда может учитывать зрительное ожидание тяжести. Это не полное исключение ранней обратной связи от контакта.",
   "Before lift-off, motor output can reflect visually informed load expectation. This does not exclude all early contact feedback.",
   "Зат ажырамай тұрып моторлық пәрмен көру арқылы күтілген салмақты ескеруі мүмкін. Бұл ерте жанасу кері байланысын түгел жоққа шығармайды."
  ],
  "options": [
   [
    "weight",
    [
     "Это прямое измерение большей массы.",
     "It directly measures greater mass.",
     "Бұл үлкен массаның тікелей өлшемі."
    ],
    [
     "Симулятор задаёт одинаковую массу.",
     "The simulator sets equal masses.",
     "Симулятор массаны тең қойды."
    ],
    [
     "Приложенная сила не равна массе предмета.",
     "Applied force is not object mass.",
     "Қолданылған күш зат массасына тең емес."
    ]
   ],
   [
    "late",
    [
     "Эффект начинается только после отрыва.",
     "The effect starts only after lift-off.",
     "Әсер зат ажырағаннан кейін ғана басталады."
    ],
    [
     "Различие уже отмечено до отрыва.",
     "The difference is recorded before lift-off.",
     "Айырма зат ажырамай тұрып тіркелген."
    ],
    [
     "Время против такого объяснения.",
     "The timing contradicts this account.",
     "Уақыт мұндай түсіндірмеге қайшы."
    ]
   ],
   [
    "prediction",
    [
     "Видимый размер, вероятно, влияет на раннюю настройку усилия.",
     "Visible size plausibly influences early force scaling.",
     "Көрінетін өлшем күштің ерте бапталуына ықпал етуі мүмкін."
    ],
    [
     "Различие возникло до подъёма равных масс.",
     "Difference precedes lifting the matched masses.",
     "Айырма тең массалар көтерілмей тұрып шыққан."
    ],
    [
     "Это совместимо с предсказанием нагрузки.",
     "This fits anticipatory load scaling.",
     "Бұл жүктемені алдын ала болжауға сай."
    ]
   ]
  ]
 },
 {
  "key": "late",
  "correct": 0,
  "title": [
   "Две поздние оценки",
   "Two late measures",
   "Кейінгі екі өлшем"
  ],
  "data": [
   "В поздних условных пробах усилие до отрыва сходно для обоих предметов; в 8 из 10 сравнений малый предмет назван более тяжёлым.",
   "In later model trials pre-lift force is similar for both objects; the small object was judged heavier in 8 of 10 comparisons.",
   "Кейінгі шартты сынамаларда ажырауға дейінгі күш екі затта ұқсас; 10 салыстырудың 8-інде кішісі ауыр деп бағаланған."
  ],
  "task": [
   "Как прочитать сочетание результатов?",
   "How should the combination be read?",
   "Екі нәтиже қалай түсіндіріледі?"
  ],
  "mechanism": [
   "Ранний профиль силы приспосабливается к одинаковой нагрузке, а ощущение размера и веса всё ещё может расходиться с массой.",
   "Early force recalibrates to matched loads while perceived heaviness can still diverge from actual mass.",
   "Ерте күш тең жүктемеге бейімделеді, бірақ сезілетін салмақ нақты массадан әлі алшақ болуы мүмкін."
  ],
  "options": [
   [
    "dissociate",
    [
     "Сближение усилия сосуществует с устойчивым различием в оценке тяжести.",
     "Force convergence coexists with a persistent heaviness judgment difference.",
     "Күштің жуықтасуы ауырлық бағасындағы тұрақты айырмамен қатар."
    ],
    [
     "Сохранены и запись датчика, и ответы.",
     "Both sensor data and reports are retained.",
     "Датчик дерегі мен жауаптар сақталған."
    ],
    [
     "Один показатель не заменяет другой.",
     "One outcome does not replace the other.",
     "Бір көрсеткіш екіншісін алмастырмайды."
    ]
   ],
   [
    "none",
    [
     "Ощущение уравнялось одновременно с силой.",
     "Perception equalized when force did.",
     "Күшпен бірге сезім де теңесті."
    ],
    [
     "Малый назван тяжелее в большинстве проб.",
     "The small object is judged heavier most times.",
     "Көп сынамада кіші зат ауыр делінді."
    ],
    [
     "Субъективное различие сохраняется.",
     "The subjective difference persists.",
     "Субъективті айырма сақталды."
    ]
   ],
   [
    "never",
    [
     "Сила не перестроилась.",
     "Force never recalibrated.",
     "Күш қайта бапталмады."
    ],
    [
     "Поздние усилия сблизились.",
     "Late forces converged.",
     "Кейінгі күштер жуықтасты."
    ],
    [
     "Датчик регистрирует изменение.",
     "The sensor records change.",
     "Датчик өзгерісті тіркейді."
    ]
   ]
  ]
 },
 {
  "key": "change",
  "correct": 1,
  "title": [
   "Повторение и обратная связь",
   "Repetition and feedback",
   "Қайталау және кері байланыс"
  ],
  "data": [
   "Усилие изменилось после повторений; какой сенсорный канал был решающим, отдельно не отключали.",
   "Force changed with repetition; no sensory channel was separately removed.",
   "Қайталаудан кейін күш өзгерді; шешуші сезім арнасы бөлек ажыратылмаған."
  ],
  "task": [
   "Что можно сказать о механизме обновления?",
   "What can be said about the updating mechanism?",
   "Жаңару механизмі туралы не айтуға болады?"
  ],
  "mechanism": [
   "Опыт подъёма даёт сведения о нагрузке и может обновить предсказание. Эта серия не выделяет один необходимый сенсорный канал.",
   "Lift experience supplies load information that can update prediction. The series does not isolate one indispensable sensory channel.",
   "Көтеру тәжірибесі жүктеме дерегін беріп, болжамды жаңарта алады. Серия жалғыз міндетті сезім арнасын анықтамайды."
  ],
  "options": [
   [
    "visiononly",
    [
     "Доказана единственная роль зрения.",
     "Vision is proven to be the only input.",
     "Тек көрудің рөлі дәлелденді."
    ],
    [
     "Ни один канал не исключён.",
     "No channel was selectively excluded.",
     "Еш арна арнайы ажыратылған жоқ."
    ],
    [
     "Необходимость зрения не проверена отдельно.",
     "Visual necessity was not isolated.",
     "Көрудің қажеттілігі бөлек тексерілмеген."
    ]
   ],
   [
    "update",
    [
     "Наблюдалось обновление силы с практикой; вклад отдельных каналов неизвестен.",
     "Force updated with practice; individual channel contributions are unknown.",
     "Қайталаумен күш жаңарды; жеке арналардың үлесі белгісіз."
    ],
    [
     "Результат есть, селективного вмешательства нет.",
     "An outcome exists, but no selective intervention.",
     "Нәтиже бар, іріктемелі араласу жоқ."
    ],
    [
     "Это обоснованный уровень объяснения.",
     "This is a justified level of inference.",
     "Бұл түсіндірудің негізді деңгейі."
    ]
   ],
   [
    "immediate",
    [
     "Одно высказывание вызвало всю перестройку.",
     "One verbal judgment caused all recalibration.",
     "Бір ауызша баға бүкіл бапталуға себеп болды."
    ],
    [
     "Причинное вмешательство в ответ не проводилось.",
     "Verbal judgments were not manipulated independently.",
     "Ауызша пікір тәуелсіз өзгертілмеген."
    ],
    [
     "Сочетание показателей не доказывает причину.",
     "Co-occurrence does not show causality.",
     "Қатар бақылау себепті дәлелдемейді."
    ]
   ]
  ]
 },
 {
  "key": "transfer",
  "correct": 2,
  "title": [
   "Другой предмет — новый вопрос",
   "A new object is a new question",
   "Жаңа зат — жаңа сұрақ"
  ],
  "data": [
   "После повторений проверялись те же два предмета. Третий объект не предъявлялся.",
   "The same two objects were tested after practice. No third object was presented.",
   "Жаттығудан кейін сол екі зат тексерілді. Үшінші зат көрсетілмеді."
  ],
  "task": [
   "Что можно сказать о переносе?",
   "What can be inferred about transfer?",
   "Тасымал туралы не айтуға болады?"
  ],
  "mechanism": [
   "Изменение на знакомых предметах не измеряет обобщение на новый размер, материал или контекст.",
   "Change on familiar objects does not measure generalization to a new size, material, or context.",
   "Таныс заттардағы өзгеріс жаңа өлшемге, материалға немесе жағдайға тасымалды өлшемейді."
  ],
  "options": [
   [
    "all",
    [
     "Настройка переносится на любой предмет.",
     "Recalibration transfers to every object.",
     "Бапталу кез келген затқа таралады."
    ],
    [
     "Нового предмета в записи нет.",
     "There is no novel object in the record.",
     "Жазбада жаңа зат жоқ."
    ],
    [
     "Универсальный перенос не проверен.",
     "Universal transfer was not tested.",
     "Әмбебап тасымал тексерілмеді."
    ]
   ],
   [
    "none",
    [
     "Перенос строго невозможен.",
     "Transfer is impossible.",
     "Тасымал мүмкін емес."
    ],
    [
     "Не было пробы переноса.",
     "There was no transfer test.",
     "Тасымал сынамасы болмаған."
    ],
    [
     "Неизвестность не доказывает отсутствия.",
     "Unknown does not prove absent.",
     "Белгісіздік жоқтығын дәлелдемейді."
    ]
   ],
   [
    "unknown",
    [
     "Перенос не измерен; нужна отдельная проба нового предмета.",
     "Transfer is unmeasured; a novel-object trial would test it.",
     "Тасымал өлшенбеген; жаңа затпен бөлек сынама керек."
    ],
    [
     "Это новый дизайн, не новый результат.",
     "That is a proposed test, not a new result.",
     "Бұл ұсынылған сынама, жаңа нәтиже емес."
    ],
    [
     "Предел наблюдений сохранён.",
     "The evidence boundary is preserved.",
     "Бақылау шегі сақталды."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Подпись к двум графикам",
   "Caption for two outputs",
   "Екі өлшемнің сипаттамасы"
  ],
  "data": [
   "Силовые и словесные показатели получены из вымышленной серии; анатомические записи отсутствуют.",
   "Force and judgments come from a fictional series; anatomy was not recorded.",
   "Күш пен ауызша баға ойдан шығарылған сериядан; анатомиялық жазба жоқ."
  ],
  "task": [
   "Что разумно написать под графиком?",
   "What should the caption say?",
   "График астында не жазуға болады?"
  ],
  "mechanism": [
   "Сенсомоторная перенастройка и сознательная оценка могут различаться. Тренажёр не определяет нейронный центр и не задаёт клинических порогов.",
   "Sensorimotor recalibration can diverge from conscious judgment. The simulation defines neither a neural center nor clinical cutoffs.",
   "Сенсомоторлық бапталу саналы бағадан алшақтай алады. Симуляция нейрондық орталық не клиникалық шек анықтамайды."
  ],
  "options": [
   [
    "limited",
    [
     "В модели сила сблизилась, а субъективная разница осталась.",
     "In the model force converged while judged heaviness still differed.",
     "Модельде күш жуықтасты, сезілген ауырлық айырмасы қалды."
    ],
    [
     "Обе меры перечислены отдельно.",
     "Both measures are listed separately.",
     "Екі өлшем бөлек аталған."
    ],
    [
     "Так сохраняется диссоциация.",
     "This preserves the dissociation.",
     "Алшақтау сақталған."
    ]
   ],
   [
    "center",
    [
     "Определена точная область сенсомоторной пластичности.",
     "The precise site of sensorimotor plasticity is established.",
     "Сенсомоторлық икемділіктің нақты орны анықталды."
    ],
    [
     "Анатомических данных нет.",
     "Anatomical data are absent.",
     "Анатомиялық деректер жоқ."
    ],
    [
     "По поведению нельзя назвать один центр.",
     "Behavior alone does not identify one center.",
     "Мінез-құлықтан бір орталық анықталмайды."
    ]
   ],
   [
    "clinical",
    [
     "Восемь ответов задают диагностический порог.",
     "Eight responses define a diagnostic threshold.",
     "Сегіз жауап диагностикалық шек береді."
    ],
    [
     "Число условное и не нормативное.",
     "The count is fictional, not normative.",
     "Сан шартты, норма емес."
    ],
    [
     "Тренажёр не валидирует диагноз.",
     "Simulation does not validate a diagnosis.",
     "Симуляция диагнозды растамайды."
    ]
   ]
  ]
 }
];
const opening:T = ["Виртуальный участник поочерёдно поднимает два предмета. Датчики показывают усилие отдельно от словесного ответа.", "A virtual participant alternately lifts two objects. Sensors record force separately from the verbal response.", "Виртуалды қатысушы екі затты кезекпен көтереді. Датчик күшті ауызша жауаптан бөлек жазады."];
const title:T = ["Размер, ощущение и настройка усилия", "Size, sensation and force recalibration", "Өлшем, сезім және күшті қайта баптау"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Работа показала расхождение калибровки силы и иллюзии веса. Здесь размеры, сила, число проб и частота ответов вымышлены.", "The study showed dissociation of force recalibration from the weight illusion. Sizes, force, trial counts, and responses here are fictional.", "Зерттеу күштің қайта бапталуы мен салмақ иллюзиясының алшақтығын көрсетті. Өлшем, күш, сынама саны және жауаптар ойдан шығарылған."];
const caption:T = ["Моторная настройка может измениться без исчезновения ощущения. Нарушение или место конкретного нейронного механизма из модели не следуют.", "Motor calibration can change without eliminating a perceptual effect. The simulation establishes neither impairment nor a unique neural locus.", "Қимыл бапталуы сезімдік әсер жойылмай-ақ өзгеруі мүмкін. Симуляция бұзылыс не нақты нейрондық орын туралы қорытынды бермейді."];
export function m25R31(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m25R31Id,moduleId:25,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Flanagan & Beltzner (2000). Independence of perceptual and sensorimotor predictions in the size-weight illusion.",href:"https://pubmed.ncbi.nlm.nih.gov/10862708/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-25-${m25R31Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
