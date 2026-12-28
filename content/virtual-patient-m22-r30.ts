import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m22R30Id = "respiratory-spectrum";
const steps:Step[] = [
 {
  "key": "channels",
  "correct": 1,
  "title": [
   "Что записывает каждый канал?",
   "What does each channel record?",
   "Әр арна нені жазады?"
  ],
  "data": [
   "Доступны ЭКГ и синхронная дорожка дыхания; стрелки ЭКГ показывают положения зубцов R.",
   "ECG and a synchronized respiration trace are available; ECG markers show R-wave times.",
   "ЭКГ және синхронды тыныс жазбасы бар; ЭКГ белгілері R тісшелері уақытын көрсетеді."
  ],
  "task": [
   "Как проверить связь дыхания с вариацией ритма?",
   "How should respiration be related to rhythm variation?",
   "Тыныс пен жүрек ырғағы өзгерісінің байланысын қалай тексереміз?"
  ],
  "mechanism": [
   "Последовательные интервалы R–R измеряют время между ударами; синхронная дорожка даёт независимую частоту дыхания.",
   "Successive R–R intervals measure time between beats; a synchronized trace independently locates breathing cycles.",
   "Кезекті R–R аралықтары жүрек соғуларының уақытын, синхронды жазба тыныс циклдерін тәуелсіз көрсетеді."
  ],
  "options": [
   [
    "ecg",
    [
     "Отсчитывать дыхание только по зубцам R.",
     "Count breaths using only R waves.",
     "Тынысты тек R тісшелерімен санау."
    ],
    [
     "Зубцы R дают сердечные события.",
     "R waves mark cardiac events.",
     "R тісшелері жүрек оқиғаларын белгілейді."
    ],
    [
     "Частота пульса не равна частоте дыхания.",
     "Heart rate is not breathing rate.",
     "Жүрек жиілігі тыныс жиілігіне тең емес."
    ]
   ],
   [
    "paired",
    [
     "Отдельно измерить R–R и циклы дыхания, затем совместить их по времени.",
     "Compute R–R intervals and respiratory cycles independently, then align their timing.",
     "R–R мен тыныс циклдерін бөлек өлшеп, уақыт бойынша сәйкестендіру."
    ],
    [
     "Два канала можно сравнить на общей оси.",
     "The two tracks can be compared on one clock.",
     "Екі арнаны ортақ уақыт бойында салыстыруға болады."
    ],
    [
     "Это не путает измеряемые переменные.",
     "It keeps the variables distinct.",
     "Бұл өлшенетін айнымалыларды шатастырмайды."
    ]
   ],
   [
    "pulse",
    [
     "Сравнить только средний пульс.",
     "Compare mean pulse only.",
     "Тек орташа тамыр соғуын салыстыру."
    ],
    [
     "Внутрисерийные колебания скрыты.",
     "Within-record oscillations are hidden.",
     "Жазба ішіндегі тербелістер көрінбейді."
    ],
    [
     "Среднее не заменяет динамику.",
     "The mean does not replace dynamics.",
     "Орташа шама динамиканы алмастырмайды."
    ]
   ]
  ]
 },
 {
  "key": "frequency",
  "correct": 2,
  "title": [
   "Циклы в минуту и герцы",
   "Cycles per minute and hertz",
   "Минуттағы цикл және герц"
  ],
  "data": [
   "В модели в одной записи 15 дыхательных циклов в минуту, в другой 6. Пики изменения R–R — около 0,25 и 0,10 Гц.",
   "In the model one recording contains 15 respiratory cycles per minute and the other 6. R–R peaks lie near 0.25 and 0.10 Hz.",
   "Модельдің бір жазбасында минутына 15, екіншісінде 6 тыныс циклі бар. R–R шыңдары 0,25 және 0,10 Гц маңында."
  ],
  "task": [
   "Как связать положение пика и частоту дыхания?",
   "How do peak frequency and breathing rate correspond?",
   "Шың орны мен тыныс жиілігі қалай сәйкеседі?"
  ],
  "mechanism": [
   "15/60 = 0,25 и 6/60 = 0,10 цикла в секунду. Совпадение частот делает дыхательный вклад правдоподобным.",
   "15/60 = 0.25 and 6/60 = 0.10 cycles per second. Matching rates support a respiratory contribution.",
   "15/60 = 0,25 және 6/60 = 0,10 цикл/секунд. Жиіліктер сәйкестігі тыныс үлесіне негіз береді."
  ],
  "options": [
   [
    "raw",
    [
     "Пики равны 15 и 6 Гц.",
     "Peaks are 15 and 6 Hz.",
     "Шыңдар 15 және 6 Гц."
    ],
    [
     "Числа 15 и 6 даны за минуту.",
     "15 and 6 count cycles per minute.",
     "15 және 6 саны минутқа берілген."
    ],
    [
     "Нужен перевод единиц.",
     "Unit conversion is needed.",
     "Өлшем бірлігін ауыстыру қажет."
    ]
   ],
   [
    "inverse",
    [
     "Более редкое дыхание связано с более высокой частотой.",
     "Slower breathing aligns with the higher frequency.",
     "Сирек тыныс жоғары жиілікпен сәйкес."
    ],
    [
     "6 циклов в минуту дают более низкую частоту.",
     "Six cycles per minute yield the lower frequency.",
     "Минутына 6 цикл төмен жиілік береді."
    ],
    [
     "Частота уменьшается вместе с числом циклов.",
     "Frequency falls with cycles per minute.",
     "Минуттағы цикл азайғанда жиілік төмендейді."
    ]
   ],
   [
    "align",
    [
     "Оба пика совпадают с частотами дыхания после деления числа циклов на 60.",
     "Both peaks match respiratory frequencies after dividing the cycle counts by 60.",
     "Цикл санын 60-қа бөлгенде екі шың да тыныс жиілігімен сәйкеседі."
    ],
    [
     "Ряд 0,25 → 0,10 следует за дыхательной дорожкой.",
     "The 0.25 → 0.10 shift follows the respiratory trace.",
     "0,25 → 0,10 ығысуы тыныс жазбасына сәйкес."
    ],
    [
     "Это основание проверить дыхательную модуляцию, не причину всех изменений.",
     "This supports checking respiratory modulation, not a sole cause for all changes.",
     "Бұл тыныс модуляциясын тексеруге негіз, барлық өзгерістің жалғыз себебі емес."
    ]
   ]
  ]
 },
 {
  "key": "mean",
  "correct": 0,
  "title": [
   "Среднее и колебания",
   "Mean and fluctuation",
   "Орташа және тербеліс"
  ],
  "data": [
   "Средние интервалы обеих условных записей — 800 мс. Пики спектра отличаются.",
   "Both simulated recordings have mean intervals of 800 ms. Spectral peaks differ.",
   "Екі шартты жазбада да орташа аралық 800 мс. Спектр шыңдары әртүрлі."
  ],
  "task": [
   "Совместимы ли эти результаты?",
   "Are these findings compatible?",
   "Бұл нәтижелер үйлесе ме?"
  ],
  "mechanism": [
   "Совпадение среднего не требует одинаковой вариабельности: колебания могут иметь другую частоту или амплитуду.",
   "The same mean does not imply the same variability: oscillations can differ in rate or amplitude.",
   "Орташа шама бірдей болса да, өзгергіштік бірдей емес: тербеліс жиілігі не амплитудасы өзгеруі мүмкін."
  ],
  "options": [
   [
    "compatible",
    [
     "Да, среднее и частотная структура — разные свойства.",
     "Yes, mean and frequency structure are separate properties.",
     "Иә, орташа мен жиілік құрылымы бөлек қасиеттер."
    ],
    [
     "Средние равны при разных периодах колебаний.",
     "Means agree despite different oscillation periods.",
     "Тербеліс периоды бөлек, орташа мән тең."
    ],
    [
     "Противоречия нет.",
     "There is no contradiction.",
     "Қайшылық жоқ."
    ]
   ],
   [
    "impossible",
    [
     "Нет, любой спектральный сдвиг меняет среднее.",
     "No, any spectral shift changes the mean.",
     "Жоқ, кез келген спектр ығысуы орташаны өзгертеді."
    ],
    [
     "800 мс зарегистрированы в обеих сериях.",
     "800 ms is recorded in both series.",
     "Екі серияда да 800 мс тіркелген."
    ],
    [
     "Частота колебаний не обязана сдвигать центр ряда.",
     "Oscillation frequency need not shift the center.",
     "Тербеліс жиілігі қатар ортасын міндетті түрде өзгертпейді."
    ]
   ],
   [
    "same",
    [
     "Равное среднее доказывает равную модуляцию.",
     "Equal mean proves equal modulation.",
     "Орташа тең болса, модуляция тең."
    ],
    [
     "Пики расположены в разных местах.",
     "Peaks occupy different frequencies.",
     "Шыңдар әртүрлі жиілікте."
    ],
    [
     "Для модуляции нужен анализ отклонений.",
     "Modulation requires analysis of deviations.",
     "Модуляция үшін ауытқулар талданады."
    ]
   ]
  ]
 },
 {
  "key": "depth",
  "correct": 1,
  "title": [
   "Влияние глубины дыхания",
   "Effect of breath depth",
   "Тыныс тереңдігінің ықпалы"
  ],
  "data": [
   "В дополнительной серии частота обеих записей совпадает, но дыхательная дорожка показывает разные объёмы; амплитуда колебаний R–R тоже разная.",
   "In a further comparison, rate matches but the respiratory channel shows different volumes; the R–R oscillation amplitudes differ.",
   "Қосымша салыстыруда тыныс жиілігі бірдей, көлемі әртүрлі; R–R тербелісінің амплитудасы да бөлек."
  ],
  "task": [
   "Какой контроль нужен для сравнения амплитуд по другим факторам?",
   "What control helps isolate other factors in an amplitude comparison?",
   "Амплитудаға басқа факторлардың әсерін ажыратуға қай бақылау көмектеседі?"
  ],
  "mechanism": [
   "Сопоставление частоты без глубины оставляет дыхательную альтернативу; обе характеристики важны для сравнения амплитуд.",
   "Matching rate alone leaves depth as a respiratory alternative; both matter in amplitude comparisons.",
   "Тек жиілікті теңестіру тыныс тереңдігін балама ретінде қалдырады; амплитуданы салыстыруға екеуі де маңызды."
  ],
  "options": [
   [
    "onlytime",
    [
     "Записать только дату.",
     "Record only the date.",
     "Тек күнін жазу."
    ],
    [
     "Объём всё ещё различается.",
     "Volume still differs.",
     "Көлем әлі әртүрлі."
    ],
    [
     "Дата не контролирует дыхательные свойства.",
     "Date does not control respiratory properties.",
     "Күн тыныс қасиеттерін бақыламайды."
    ]
   ],
   [
    "match",
    [
     "Сопоставить и частоту, и дыхательный объём, отмечая положение тела.",
     "Match both rate and tidal volume, noting body position.",
     "Жиілік пен тыныс көлемін сәйкестендіріп, дене қалпын белгілеу."
    ],
    [
     "Две дыхательные характеристики учтены явно.",
     "Both respiratory properties are controlled explicitly.",
     "Екі тыныс қасиеті анық ескерілді."
    ],
    [
     "Дополнительное сравнение становится чище.",
     "The additional comparison is better controlled.",
     "Қосымша салыстыру жақсырақ бақыланады."
    ]
   ],
   [
    "drop",
    [
     "Считать дыхательный канал ненужным.",
     "Drop the respiration channel.",
     "Тыныс арнасын қажетсіз деу."
    ],
    [
     "Исчезает независимая оценка объёма и частоты.",
     "Independent volume and rate information is lost.",
     "Тыныс көлемі мен жиілігінің тәуелсіз дерегі жоғалады."
    ],
    [
     "Так сравнение слабее.",
     "This weakens the comparison.",
     "Бұл салыстыруды әлсіретеді."
    ]
   ]
  ]
 },
 {
  "key": "band",
  "correct": 2,
  "title": [
   "Что означает низкая полоса?",
   "What does a lower band imply?",
   "Төмен жиілік жолағы нені білдіреді?"
  ],
  "data": [
   "Пик 0,10 Гц в модели попадает в низкочастотную полосу и совпадает с дыхательными циклами. Данных прямой записи автономных нервов нет.",
   "The model’s 0.10 Hz peak falls in a low-frequency band and matches respiratory cycles. No direct autonomic nerve activity was recorded.",
   "Модельдегі 0,10 Гц шыңы төмен жиілік жолағында және тынысқа сәйкес. Вегетативтік жүйке белсенділігі тікелей жазылмаған."
  ],
  "task": [
   "Почему нельзя назвать этот пик чистым симпатическим сигналом?",
   "Why can this peak not be called a pure sympathetic signal?",
   "Неге бұл шыңды тек симпатикалық сигнал деп атауға болмайды?"
  ],
  "mechanism": [
   "Дыхательная модуляция может смещаться между частотными полосами. Спектральная метка не идентифицирует одну ветвь автономной регуляции.",
   "Respiratory modulation can move between frequency bands. A spectral label does not identify one autonomic branch.",
   "Тынысқа байланысты модуляция жиілік жолақтары арасында ығысуы мүмкін. Спектр жолағы бір вегетативтік тармақты дараламайды."
  ],
  "options": [
   [
    "symp",
    [
     "Любой низкочастотный пик строго симпатический.",
     "Every low-frequency peak is strictly sympathetic.",
     "Кез келген төмен жиілік шыңы тек симпатикалық."
    ],
    [
     "Пик 0,10 Гц следует за дыханием в этой серии.",
     "The 0.10 Hz peak follows respiration in this series.",
     "Бұл серияда 0,10 Гц шыңы тынысқа сәйкеседі."
    ],
    [
     "Название полосы не устанавливает источник.",
     "A band name does not establish its source.",
     "Жолақ атауы көзін анықтамайды."
    ]
   ],
   [
    "none",
    [
     "Частота дыхания не влияет на спектр.",
     "Respiratory rate cannot affect the spectrum.",
     "Тыныс жиілігі спектрге әсер етпейді."
    ],
    [
     "Частоты дорожек изменились согласованно.",
     "Frequencies shift together across tracks.",
     "Арналардың жиілігі қатар өзгерді."
    ],
    [
     "Дыхание нужно учитывать как альтернативу.",
     "Respiration is a relevant alternative.",
     "Тыныс балама түсіндірме ретінде ескеріледі."
    ]
   ],
   [
    "context",
    [
     "Дыхательный вклад пересекает условные границы полос; ветвь по одному пику не определить.",
     "Respiratory contributions cross band boundaries, and one peak cannot identify the branch.",
     "Тыныс үлесі шартты жолақ шекарасынан өте алады; бір шың тармақты анықтамайды."
    ],
    [
     "Спектр показывает период, не нейронную метку.",
     "The spectrum shows timing, not a neural label.",
     "Спектр уақыттық заңдылықты көрсетеді, жүйкелік таңба емес."
    ],
    [
     "Это ограничивает физиологическое приписывание.",
     "This limits physiological attribution.",
     "Бұл физиологиялық телуді шектейді."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Вывод о записи",
   "Conclusion about the trace",
   "Жазба қорытындысы"
  ],
  "data": [
   "Все записи условные; нет прямой регистрации автономной активности и обследования человека.",
   "All traces are simulated; no direct autonomic recordings or clinical examinations are present.",
   "Барлық жазбалар шартты; тікелей вегетативтік жазба да, клиникалық тексеру де жоқ."
  ],
  "task": [
   "Какой вывод не выходит за пределы модели?",
   "Which conclusion stays within the model?",
   "Қай қорытынды модель шегінен шықпайды?"
  ],
  "mechanism": [
   "Согласованность дыхательной дорожки и спектрального пика поддерживает дыхательный вклад, но не доказывает механизм одной ветви или диагноз.",
   "Agreement between respiration and a spectral peak supports respiratory contribution, not one autonomic branch or a diagnosis.",
   "Тыныс арнасы мен спектр шыңының сәйкестігі тыныс үлесін қолдайды, бірақ бір тармақ механизмін не диагнозды дәлелдемейді."
  ],
  "options": [
   [
    "limited",
    [
     "Показать связь пика с дыханием и отметить невозможность вывода об одной ветви.",
     "Describe the respiratory association and avoid assigning a single branch.",
     "Шыңның тыныспен байланысын көрсетіп, бір тармаққа телемеу."
    ],
    [
     "Формулировка включает обе дорожки.",
     "The caption refers to both recordings.",
     "Түсіндірмеде екі арна да аталған."
    ],
    [
     "Так различаются наблюдение и интерпретация.",
     "Observation and interpretation remain separate.",
     "Бақылау мен түсіндіру бөлек сақталады."
    ]
   ],
   [
    "diagnose",
    [
     "По модели установлен клинический диагноз.",
     "The model establishes a clinical diagnosis.",
     "Модель клиникалық диагнозды дәлелдеді."
    ],
    [
     "Клинических данных нет.",
     "No clinical data are available.",
     "Клиникалық дерек жоқ."
    ],
    [
     "Спектральный тренажёр не диагностирует.",
     "A spectral simulation does not diagnose.",
     "Спектр симуляторы диагноз қоймайды."
    ]
   ],
   [
    "prescribe",
    [
     "Эти числа задают универсальный режим дыхания.",
     "The values prescribe a universal breathing schedule.",
     "Бұл сандар тыныстың әмбебап режимін белгілейді."
    ],
    [
     "Обе частоты — параметры модели.",
     "Both rates are model settings.",
     "Екі жиілік те модель параметрі."
    ],
    [
     "Параметры симуляции не являются советом.",
     "Simulator settings are not advice.",
     "Симулятор параметрлері кеңес емес."
    ]
   ]
  ]
 }
];
const opening:T = ["Открыты две условные записи сердечного ритма и дыхания. Сравните, какие особенности совпадают во времени.", "Two simulated recordings show heart rhythm and respiration. Compare how their features line up.", "Жүрек ырғағы мен тыныстың екі шартты жазбасы ашылды. Қандай белгілер уақыт бойынша сәйкес екенін салыстырыңыз."];
const title:T = ["Дыхание и спектр интервалов R–R", "Respiration and the R–R spectrum", "Тыныс алу және R–R аралықтарының спектрі"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Brown и соавт. изучали влияние частоты и глубины дыхания на спектр R–R. Здесь все числа и графики вымышлены; это не дыхательная инструкция.", "Brown et al. studied effects of respiratory rate and volume on the R–R spectrum. All values and traces here are fictional; this is not a breathing instruction.", "Brown және әріптестері тыныс жиілігі мен көлемінің R–R спектріне әсерін зерттеді. Мұндағы сандар мен жазбалар ойдан шығарылған; бұл тыныс алу нұсқауы емес."];
const caption:T = ["Связь с дыханием мешает приписать спектральную полосу только одной вегетативной ветви. Фиксация условий важна, а диагноз или прямое измерение нервной активности не следуют.", "Respiration complicates assigning a spectral band to one autonomic branch. Monitoring conditions matters, but the spectrum is neither a diagnosis nor a direct neural recording.", "Тыныс әсері спектр жолағын бір вегетативтік тармаққа ғана жатқызуды қиындатады. Жағдайды бақылау маңызды, бірақ бұл диагноз да, жүйкенің тікелей жазбасы да емес."];
export function m22R30(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m22R30Id,moduleId:22,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Brown, Beightol, Koh & Eckberg (1993). Important influence of respiration on human R–R interval power spectra is largely ignored.",href:"https://pubmed.ncbi.nlm.nih.gov/8307890/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-22-${m22R30Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
