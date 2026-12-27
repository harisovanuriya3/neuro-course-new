import type { Language } from "./course";

type Kind="comparison"|"sequence";
type Local={label:string;note:string;rows:readonly string[]};
type Media={moduleId:number;intro?:Record<Language,string>;stageId:string;file:string;kind:Kind;values?:readonly number[];max?:number;unit?:string;copy:Record<Language,Local>};
export const batchPatientMedia: Record<string,Media> = {
 "reaching-without-hand-vision": {moduleId:11,stageId:"vp-11-reaching-without-hand-vision-online",file:"m11-reaching-review",kind:"comparison",values:[6,4,2],max:6,unit:"cm",copy:{
  RU:{label:"Как зрительная обратная связь меняет точность",note:"Учебные данные: ошибка конечного положения, см. Меньшее значение означает более точное движение.",rows:["Без курсора","Предварительный показ","Курсор виден в движении"]},
  EN:{label:"How visual feedback affects accuracy",note:"Simulated endpoint errors, in centimeters. Lower values indicate more accurate reaching.",rows:["No cursor","Preview only","Cursor visible during movement"]},
  KZ:{label:"Көру кері байланысы дәлдікке қалай әсер етеді?",note:"Оқу деректері: соңғы қалыптың қатесі, сантиметрмен. Мән аз болған сайын қозғалыс дәлірек.",rows:["Меңзерсіз","Алдын ала көрсету","Қозғалыс кезінде меңзер көрінеді"]},
 }},
 "evaporation-bottleneck-batch":{moduleId:15,stageId:"vp-15-evaporation-bottleneck-batch-evaporation",file:"m15-evaporation-review",kind:"comparison",values:[8,3],max:10,unit:"g/min",copy:{
  RU:{label:"Выделение пота одинаково, испарение различается",note:"Учебные числа. Шкала до 10 г/мин отражает общее потоотделение; столбцы показывают только испарившуюся часть.",rows:["Сухой воздух","Влажный воздух"]},
  EN:{label:"Same sweat production, different evaporation",note:"Simulated values. A scale of 10 g/min represents total secretion; the bars show only what evaporated.",rows:["Dry air","Humid air"]},
  KZ:{label:"Тер бірдей бөлінеді, бірақ булану әртүрлі",note:"Оқу мәндері. 10 г/мин шкаласы бөлінген тердің жалпы мөлшерін, жолақтар тек буланған бөлігін көрсетеді.",rows:["Құрғақ ауа","Ылғалды ауа"]},
 }},
 "fear-two-inputs-published-r1":{moduleId:17,stageId:"vp-17-fear-two-inputs-published-r1-dissociation",file:"m17-two-inputs-review",kind:"sequence",copy:{
  RU:{label:"Один участник, два источника сигналов",note:"Схема сопоставляет два наблюдения из разных исследований. Она не показывает анатомический путь.",rows:["Внешние стимулы: слабая реакция страха","Внутренний сигнал: возникла паника"]},
  EN:{label:"One participant, two sources of signals",note:"A comparison of two observations across separate studies, not an anatomical pathway.",rows:["External stimuli: little fear","Internal signal: panic occurred"]},
  KZ:{label:"Бір қатысушы, сигналдың екі көзі",note:"Екі зерттеудегі бақылаулар салыстырылады. Бұл анатомиялық жол картасы емес.",rows:["Сыртқы әсерлер: қорқыныш әлсіз","Ішкі сигнал: үрей пайда болды"]},
 }},
 "blindsight-route-published":{moduleId:20,stageId:"vp-20-blindsight-route-published-corridor",file:"m20-blindsight-review",kind:"sequence",copy:{
  RU:{label:"Два задания дали разные результаты",note:"Условная схема пробы, не исходная траектория эксперимента. Она не определяет путь сигнала.",rows:["В исходных пробах зрительные стимулы надёжно не обнаруживались","В описанном проходе препятствия обойдены без столкновений"]},
  EN:{label:"Two tasks gave different results",note:"Illustrative diagram, not the recorded trajectory. It cannot identify the signal pathway.",rows:["Visual targets were not reliably detected in baseline tests","Obstacles avoided without collision in the reported trial"]},
  KZ:{label:"Екі тапсырманың нәтижесі әртүрлі",note:"Шартты сызба, жазылған траектория емес. Ол сигналдың жолын анықтамайды.",rows:["Бастапқы сынамаларда көру нысандары сенімді анықталмады","Сипатталған сынамада кедергілерге соғылмай өтті"]},
 }},
 "wrist-emg-motion-check":{moduleId:2,stageId:"vp-2-wrist-emg-motion-check-cable",file:"m02-emg-control-review",kind:"sequence",copy:{
  RU:{label:"Контроль движения кабеля",note:"Учебная схема: похожий выброс не доказывает, что весь сигнал является помехой.",rows:["Кисть движется: появляется широкий выброс","Движется только кабель: похожий выброс повторяется"]},
  EN:{label:"Lead-movement control",note:"A simulated comparison. A similar deflection does not prove that the entire signal is artifact.",rows:["Wrist moves: a broad deflection appears","Only the lead moves: a similar deflection recurs"]},
  KZ:{label:"Сым қозғалысын бақылау",note:"Оқу сызбасы. Ұқсас ауытқу бүкіл сигнал артефакт екенін дәлелдемейді.",rows:["Білезік қозғалады: кең ауытқу пайда болады","Тек сым қозғалады: ұқсас ауытқу қайталанады"]},
 }},
 "caudate-hemichorea-published":{moduleId:12,stageId:"vp-12-caudate-hemichorea-published-laterality",file:"m12-caudate-review",kind:"sequence",copy:{
  RU:{label:"Очаг слева, движения справа",note:"Сопоставление двух наблюдений из статьи, а не доказательство конкретного пути сигнала.",rows:["МРТ: острый очаг в левом хвостатом ядре","Осмотр: непроизвольные движения справа"]},
  EN:{label:"Lesion on the left, movements on the right",note:"Two observations from the publication, not proof of a particular signaling pathway.",rows:["MRI: acute lesion in the left caudate","Examination: right-sided involuntary movements"]},
  KZ:{label:"Ошақ сол жақта, қимылдар оң жақта",note:"Мақаладағы екі бақылау салыстырылған. Бұл нақты сигнал жолын дәлелдемейді.",rows:["МРТ: сол жақтағы құйрықты ядрода жедел ошақ","Тексеру: оң жақтағы еріксіз қимылдар"]},
 }},
 "face-identity-published-r1":{moduleId:18,stageId:"vp-18-face-identity-published-r1-dissociation",file:"m18-face-identity-review",kind:"sequence",copy:{
  RU:{label:"Узнавание лиц и отдельных предметов",note:"Результаты относятся только к заданиям, описанным в статье.",rows:["Определение личности по лицу нарушено","Различение отдельных экземпляров предметов в проверенных задачах сохранено"]},
  EN:{label:"Recognition of faces versus individual objects",note:"These observations apply only to the tasks reported in the article.",rows:["Facial identity recognition was impaired","Individual object recognition was preserved in the tasks used"]},
  KZ:{label:"Бет-әлпетті және жеке заттарды тану",note:"Нәтижелер мақалада сипатталған тапсырмаларға ғана қатысты.",rows:["Адамды бет-әлпетінен тану қиындаған","Тексерілген тапсырмаларда жеке заттарды тану сақталған"]},
 }},
 "cursor-aftereffect-batch":{moduleId:25,stageId:"vp-25-cursor-aftereffect-batch-aftereffect",file:"m25-cursor-adaptation-review",kind:"sequence",copy:{
  RU:{label:"Поворот убран, отклонение осталось",note:"Условные углы. Плюс означает поворот по часовой стрелке, минус — против.",rows:["Поворот курсора +30°, рука −30°, курсор попадает в цель","Без поворота и без видимого курсора: рука −12° при намерении двигаться прямо"]},
  EN:{label:"Rotation removed, deviation remains",note:"Simulated angles. Positive means clockwise and negative means counterclockwise.",rows:["Cursor rotation +30°, hand direction −30°, cursor hits the target","Rotation removed and cursor hidden: hand direction −12° despite aiming straight"]},
  KZ:{label:"Бұрылу өшірілді, ауытқу сақталды",note:"Оқу бұрыштары. Оң мән сағат тілімен, теріс мән сағат тіліне қарсы бұрылуды білдіреді.",rows:["Меңзер +30°, қол −30°, меңзер нысанаға жетеді","Бұрылу өшіріліп, меңзер жасырылғанда: тура көздесе де, қол −12° ауытқиды"]},
 }},
 "quantal-output-or-response":{moduleId:5,stageId:"vp-5-quantal-output-or-response-quanta",file:"m05-quantal-review",kind:"sequence",copy:{
  RU:{label:"Размер одного ответа и число квантов",note:"Учебные числа. Оценка 3 → 1 относится к этому набору условий и не определяет молекулярную причину.",rows:["Миниатюрный ответ: 0,4 мВ в обеих сериях","Вызванный средний ответ: 1,2 → 0,4 мВ с учётом нулевых проб","Учебная оценка числа квантов: 3 → 1 на стимул"]},
  EN:{label:"Quantum size versus number released",note:"Simulated values. The 3 to 1 estimate applies to these conditions and does not identify the molecular cause.",rows:["Miniature response: 0.4 mV in both series","Mean evoked response: 1.2 to 0.4 mV, including failures","Illustrative quantal content: 3 to 1 per stimulus"]},
  KZ:{label:"Бір кванттың жауабы және квант саны",note:"Оқу мәндері. 3-тен 1-ге бағалау осы шарттарға қатысты және молекулалық себепті көрсетпейді.",rows:["Миниатюралық жауап: екі серияда 0,4 мВ","Орташа шақырылған жауап: нөлдік сынамаларды қосқанда 1,2-ден 0,4 мВ-қа","Оқу бағасы: бір стимулға 3-тен 1 квантқа азаю"]},
 }},
 "vmfrontal-knowledge-action-published":{moduleId:16,stageId:"vp-16-vmfrontal-knowledge-action-published-outcomes",file:"m16-knowledge-action-review",kind:"sequence",copy:{
  RU:{label:"Выбрать в жизни и назвать варианты в задании",note:"Наблюдения одного участника не позволяют выделить один механизм или распространить вывод на всех пациентов.",rows:["Повседневные обязанности выполнять стало труднее","В структурированной задаче участник мог назвать варианты и последствия"]},
  EN:{label:"Making daily choices versus naming options",note:"Observations in one participant do not establish a single mechanism or generalize to all patients.",rows:["Everyday responsibilities became more difficult","In structured testing the participant identified options and consequences"]},
  KZ:{label:"Күнделікті таңдау және тапсырмада нұсқаларды атау",note:"Бір қатысушының деректері бір ғана тетікті анықтауға немесе қорытындыны барлық пациентке қолдануға жеткіліксіз.",rows:["Күнделікті міндеттерді орындау қиындады","Құрылымдалған тапсырмада нұсқалар мен салдарларды атады"]},
 }},
 "touch-temperature-published-r1":{moduleId:19,stageId:"vp-19-touch-temperature-published-r1-dissociation",file:"m19-touch-temperature-review",kind:"sequence",copy:{
  RU:{label:"Боль усилилась не для каждого вида стимула",note:"Это сопоставление измерений опубликованного случая, а не диагностический критерий.",rows:["Лёгкое проведение кисточкой вызвало боль слева","Распознавание тепла и прохлады слева было снижено"]},
  EN:{label:"Not every kind of stimulus felt stronger",note:"A comparison of test findings from the published case, not a diagnostic criterion.",rows:["Light brushing elicited left-sided pain","Warm and cool detection was reduced on the left"]},
  KZ:{label:"Әрбір тітіркендіргіштің әсері күшейген жоқ",note:"Бұл жарияланған жағдайдағы сынама нәтижелерін салыстыру, диагностикалық өлшем емес.",rows:["Қылқаламмен жеңіл сипау сол жақта ауырсыну туғызды","Сол жақта жылылық пен салқындықты сезу төмендеді"]},
 }},
 "paired-cue-interference-r19":{moduleId:23,stageId:"vp-23-paired-cue-interference-r19-intrusions",file:"m23-memory-interference-review",kind:"sequence",copy:{
  RU:{label:"Как общая подсказка влияет на извлечение",note:"Числа учебные. Подмены из второго списка согласуются с конкуренцией при извлечении, но не доказывают стирание воспоминания.",rows:["Общая подсказка: 5/10 верных; 3/10 подмены из второго списка","Разные подсказки: 8/10 верных"]},
  EN:{label:"A shared cue changes recall",note:"Simulated values. List 2 intrusions fit retrieval competition; they do not demonstrate memory erasure.",rows:["Shared cue: 5/10 correct; 3/10 intrusions from List 2","Different cues: 8/10 correct"]},
  KZ:{label:"Ортақ белгі еске түсіруге қалай әсер етеді?",note:"Оқу мәндері. Екінші тізімнің жауаптары еске түсірудегі бәсекеге сәйкес келеді, бірақ естеліктің өшкенін дәлелдемейді.",rows:["Ортақ белгі: 5/10 дұрыс, 3/10 жауап екінші тізімнен","Бөлек белгілер: 8/10 дұрыс"]},
 }},
 "median-pattern-cortical-published":{moduleId:1,stageId:"vp-1-median-pattern-cortical-published-pattern",file:"m01-hand-weakness-review",kind:"sequence",copy:{
  RU:{label:"Сопоставьте два вида данных",note:"Карта слабости не устанавливает место нарушения. Следующие исследования пока не раскрыты.",rows:["При пробуждении стало заметно затруднение движения пальцев справа","Чувствительность при осмотре сохранена"]},
  EN:{label:"Compare two types of findings",note:"The weakness map does not establish the site. Later test results are not yet shown.",rows:["Right finger movement difficulty was noticed on waking","Sensation was intact at examination"]},
  KZ:{label:"Екі түрлі деректі салыстырыңыз",note:"Әлсіздік картасы бұзылыс орнын анықтамайды. Кейінгі сынамалар әзірге көрсетілмейді.",rows:["Оянғанда оң қол саусақтарын қозғалту қиындағаны байқалды","Тексергенде сезімталдық сақталған"]},
 }},
 "potassium-return-to-baseline":{moduleId:3,stageId:"vp-3-potassium-return-to-baseline-recovery",file:"m03-potassium-recovery-review",kind:"sequence",copy:{
  RU:{label:"От одинакового пика к разным результатам",note:"Все значения модельные. Сравнивается доля исчезнувшего избытка относительно фона, а не процент всего калия.",rows:["Фон 3,0 мМ; пик 5,0 мМ в обеих моделях","Через 10 с: 3,3 и 4,2 мМ","Исчезло 85% и 40% первоначального избытка"]},
  EN:{label:"Same peak, different recovery",note:"Simulated values. The percentages refer to the initial excess above baseline, not all potassium.",rows:["3.0 mM baseline and 5.0 mM peak in both models","At 10 s: 3.3 versus 4.2 mM","85% versus 40% of the initial excess cleared"]},
  KZ:{label:"Шың мәні бірдей, қалпына келуі әртүрлі",note:"Мәндер модельдік. Пайыз барлық калийді емес, бастапқы деңгейден артық мөлшерді көрсетеді.",rows:["Екі үлгіде де бастапқы мән 3,0 мМ, шың мәні 5,0 мМ","10 секундта: 3,3 және 4,2 мМ","Бастапқы артық мөлшер 85% және 40% азайды"]},
 }},
 "adie-separate-reflex-arcs-published":{moduleId:7,stageId:"vp-7-adie-separate-reflex-arcs-published-arcs",file:"m07-separate-reflexes-review",kind:"sequence",copy:{
  RU:{label:"Разные пробы проверяют разные связи",note:"Сопоставлены наблюдения из статьи; это не инструкция по диагностике.",rows:["На свет левый зрачок не сузился","При взгляде вблизи сузились оба зрачка","Ахиллов рефлекс отсутствовал с обеих сторон"]},
  EN:{label:"Different tests probe different pathways",note:"The figures summarize published observations; they are not diagnostic instructions.",rows:["The left pupil did not constrict to light","Both pupils constricted on near gaze","The Achilles reflex was absent bilaterally"]},
  KZ:{label:"Әртүрлі сынама әртүрлі жолдарды тексереді",note:"Мақаладағы бақылаулар салыстырылған. Бұл диагноз қою нұсқаулығы емес.",rows:["Жарыққа жауап ретінде сол қарашық тарылмады","Жақынға қарағанда екі қарашық та тарылды","Ахилл рефлексі екі жақта да болмады"]},
 }},
 "crossed-cervical-published-r1":{moduleId:8,stageId:"vp-08-crossed-cervical-published-r1-localization",file:"m08-crossed-tracts-review",kind:"sequence",copy:{
  RU:{label:"Двигательные и чувствительные признаки по разным сторонам",note:"Это данные описанного осмотра. О состоянии задних столбов по этому отчёту судить нельзя.",rows:["Справа: слабость, спастичность и повышенные рефлексы","Слева: снижение болевой и температурной чувствительности ниже C5"]},
  EN:{label:"Motor and sensory findings on opposite sides",note:"These are findings from the reported examination. Posterior-column function was not reported.",rows:["Right: weakness, spasticity and brisk reflexes","Left: reduced pain and temperature sensation below C5"]},
  KZ:{label:"Қимыл және сезімталдық белгілері екі бөлек жақта",note:"Бұл сипатталған тексеру деректері. Артқы бағандардың қызметі мақалада көрсетілмеген.",rows:["Оң жақ: әлсіздік, спастика және рефлекстердің күшеюі","Сол жақ: C5 деңгейінен төмен ауырсыну мен температураны сезу төмендеген"]},
 }},
 "two-sleep-pressures-r21":{moduleId:24,stageId:"vp-24-two-sleep-pressures-r21-matrix",file:"m24-sleep-timing-review",kind:"sequence",copy:{
  RU:{label:"Раздельное сравнение фазы суток и времени бодрствования",note:"Время засыпания модельное; это не рекомендации по режиму сна.",rows:["Биологический вечер: 29 мин после 8 ч и 16 мин после 16 ч бодрствования","Биологическая ночь: 17 мин после 8 ч и 7 мин после 16 ч"]},
  EN:{label:"Separate the circadian phase from time awake",note:"The sleep-onset values are simulated; these are not sleep schedule recommendations.",rows:["Biological evening: 29 min after 8 h awake and 16 min after 16 h","Biological night: 17 min after 8 h and 7 min after 16 h"]},
  KZ:{label:"Тәуліктік фазаны сергектік уақытынан ажырату",note:"Ұйқыға кету уақыты модельдік. Бұл ұйқы кестесіне қатысты кеңес емес.",rows:["Биологиялық кеш: 8 сағаттан кейін 29 мин, 16 сағаттан кейін 16 мин","Биологиялық түн: 8 сағаттан кейін 17 мин, 16 сағаттан кейін 7 мин"]},
 }},
 "sodium-reversal-not-rest":{moduleId:4,intro:{"RU":"Сравните записи напряжения на мембране и тока в учебной модели.","EN":"Compare membrane voltage and current records in a teaching model.","KZ":"Оқу үлгісіндегі мембрана кернеуі мен ток жазбаларын салыстырыңыз."},stageId:"vp-4-sodium-reversal-not-rest-propagation",file:"m04-sodium-reversal-review",kind:"sequence",copy:{
  RU:{label:"Три измерения, три разных вывода",note:"Показаны учебные данные. Сохранённый ответ в следующей точке не означает, что так будет при любом снижении Na⁺.",rows:["Покой: около −70 мВ в обеих сериях","Реверсия натриевого тока: +62 → +43 мВ","Пик импульса: +30 → +15 мВ; следующий датчик всё ещё регистрирует ответ"]},
  EN:{label:"Three measurements, different conclusions",note:"Simulated findings. A downstream response here does not imply propagation at every reduced Na⁺ level.",rows:["Rest: about −70 mV in both conditions","Sodium current reversal: +62 to +43 mV","Spike peak: +30 to +15 mV; the downstream sensor still records a response"]},
  KZ:{label:"Үш өлшем, үш түрлі қорытынды",note:"Оқу деректері. Келесі датчиктегі жауап Na⁺ кез келген деңгейге төмендегенде импульс сақталады деген сөз емес.",rows:["Тыныштықта екі серияда да шамамен −70 мВ","Натрий тогының реверсиясы +62-ден +43 мВ-қа өзгерді","Импульс шыңы +30-дан +15 мВ-қа төмендеді, келесі датчикте жауап бар"]},
 }},
 "posterior-sensory-infarct-r22":{moduleId:9,intro:{"RU":"Пациенту внезапно стало трудно стоять и ходить. Какие данные помогут разобраться?","EN":"The participant suddenly has difficulty standing and walking. What evidence would help?","KZ":"Қатысушыға кенет тұру мен жүру қиындады. Қандай дерек көмектеседі?"},stageId:"vp-09-posterior-sensory-infarct-r22-dissociation",file:"m09-position-sense-review",kind:"sequence",copy:{
  RU:{label:"Нарушение ощущения положения при сохранённой мышечной силе",note:"Данные осмотра из статьи; по этой схеме не следует судить о неописанных видах чувствительности.",rows:["Сила конечностей и болевая чувствительность сохранены","Ощущение положения ног и вибрации снижено, заметнее слева"]},
  EN:{label:"Impaired position sense with preserved muscle strength",note:"Exam findings from the article. The diagram does not establish other unreported sensory results.",rows:["Limb strength and pain sensation were preserved","Leg position and vibration sense were reduced, more on the left"]},
  KZ:{label:"Бұлшықет күші сақталған, қалыпты сезу төмендеген",note:"Мақаладағы тексеру деректері. Сызбада сипатталмаған сезім түрлеріне қорытынды жасалмайды.",rows:["Аяқ-қол күші мен ауырсыну сезімі сақталған","Аяқтың қалпы мен дірілді сезу төмендеген, сол жақта айқынырақ"]},
 }},
 "reach-braking-dysmetria-r22":{moduleId:13,intro:{"RU":"В модели участник поворачивает рукоятку к метке. Сравните скорость и точность.","EN":"In the simulation, the participant turns a handle toward a mark. Compare speed and accuracy.","KZ":"Оқу үлгісінде қатысушы тұтқаны белгіге қарай бұрады. Жылдамдық пен дәлдікті салыстырыңыз."},stageId:"vp-13-reach-braking-dysmetria-r22-speed",file:"m13-reach-braking-review",kind:"sequence",copy:{
  RU:{label:"Где движение впервые остановилось?",note:"Цель 20°. Все значения модельные; три пробы не устанавливают диагноз.",rows:["Медленно: 19°, 21°, 23°; среднее 21°","Быстро: 23°, 26°, 29°; среднее 26°"]},
  EN:{label:"Where did movement first stop?",note:"The target is 20°. All values are simulated; three trials do not establish a diagnosis.",rows:["Slow: 19°, 21°, 23°; mean 21°","Fast: 23°, 26°, 29°; mean 26°"]},
  KZ:{label:"Қимыл алғаш қай жерде тоқтады?",note:"Нысана 20°. Барлық мән модельдік; үш сынама диагноз қоюға жеткіліксіз.",rows:["Баяу: 19°, 21°, 23°; орташа 21°","Жылдам: 23°, 26°, 29°; орташа 26°"]},
 }},
 "afferent-pressure-coupling-published":{moduleId:22,intro:{"RU":"В кабинете есть записи давления и частоты сердца. Посмотрите, что можно узнать из их сравнения.","EN":"The chart shows blood pressure and heart rate records. What can we learn by comparing them?","KZ":"Картада қан қысымы мен жүрек жиілігінің жазбалары бар. Оларды салыстырғанда не білеміз?"},stageId:"vp-22-afferent-pressure-coupling-published-contrast",file:"m22-pressure-coupling-review",kind:"sequence",copy:{
  RU:{label:"Два разных вида ответа",note:"Схема показывает наблюдения из статьи. Она не доказывает точное место нарушения.",rows:["При изменении давления ответ частоты сердца был почти отсутствующим","При отдельном стимуле давление и частота сердца смогли увеличиться"]},
  EN:{label:"Two different response patterns",note:"The figure summarizes the published observations. It does not pinpoint the affected site.",rows:["With manipulated pressure, the heart-rate response was nearly absent","A separate stimulus could still raise blood pressure and heart rate"]},
  KZ:{label:"Жауаптың екі түрлі үлгісі",note:"Сызба мақаладағы бақылауларды көрсетеді. Ол бұзылыстың нақты орнын анықтамайды.",rows:["Қысым өзгергенде жүрек жиілігінің жауабы жоққа жуық болды","Бөлек тітіркендіргіш қысым мен жүрек жиілігін арттыра алды"]},
 }},
};
