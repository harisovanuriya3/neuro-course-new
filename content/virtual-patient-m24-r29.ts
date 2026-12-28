import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m24R29Id = "rem-tone-timing";
const steps:Step[] = [
 {
  "key": "staging",
  "correct": 1,
  "title": [
   "Независимая разметка",
   "Independent staging",
   "Кезеңді тәуелсіз белгілеу"
  ],
  "data": [
   "Доступны дорожки ЭЭГ, движений глаз и подбородочной ЭМГ; наблюдение движения размечено отдельно.",
   "EEG, eye movements and chin EMG are displayed; observed movement is annotated separately.",
   "ЭЭГ, көз қозғалысы және иек ЭМГ жолақтары бар; байқалған қозғалыс бөлек белгіленген."
  ],
  "task": [
   "Как не спутать критерий стадии с изучаемым движением?",
   "How do you avoid confusing stage evidence with the movement being studied?",
   "Кезең белгілерін зерттелетін қозғалыспен шатастырмау үшін не істеу керек?"
  ],
  "mechanism": [
   "Стадию оценивают по совокупности физиологических признаков; движение само по себе не служит доказательством REM.",
   "Stage is assigned from combined physiological evidence; movement alone does not demonstrate REM.",
   "Кезең физиологиялық белгілер жиынтығымен бағаланады; қозғалыс өздігінен REM-ді дәлелдемейді."
  ],
  "options": [
   [
    "movement",
    [
     "Назвать REM любое крупное движение.",
     "Call any large movement REM.",
     "Кез келген ірі қозғалысты REM деу."
    ],
    [
     "Крупное движение есть и в бодрствовании.",
     "Large movements also appear during wake.",
     "Ірі қозғалыс ояу кезде де бар."
    ],
    [
     "Амплитуда не определяет стадию.",
     "Amplitude does not determine stage.",
     "Амплитуда кезеңді анықтамайды."
    ]
   ],
   [
    "combined",
    [
     "Сопоставить дорожки ЭЭГ и глаз с контекстом сна, затем сверить с ЭМГ и временем движения.",
     "Use EEG and eye channels in the sleep context, then compare EMG and movement timing.",
     "ЭЭГ мен көз арналарын ұйқы контексінде қарап, кейін ЭМГ және қозғалыс уақытымен салыстыру."
    ],
    [
     "Метка события отделена от выбора стадии.",
     "Event annotation remains separate from staging.",
     "Оқиға белгісі кезең таңдаудан бөлек."
    ],
    [
     "Это уменьшает круговое объяснение.",
     "This reduces circular reasoning.",
     "Бұл тұйық түсіндірмені азайтады."
    ]
   ],
   [
    "clock",
    [
     "Размечать стадию только по времени ночи.",
     "Stage solely by time of night.",
     "Кезеңді тек түн уақытымен белгілеу."
    ],
    [
     "Сходное время содержит разные физиологические состояния.",
     "Similar clock times contain different physiological states.",
     "Ұқсас уақыттарда физиологиялық күйлер әртүрлі."
    ],
    [
     "Время ночи не заменяет дорожки.",
     "Clock time cannot replace traces.",
     "Түн уақыты жазбаларды алмастырмайды."
    ]
   ]
  ]
 },
 {
  "key": "coincide",
  "correct": 2,
  "title": [
   "Совпадение события и тонуса",
   "Does tone overlap the event?",
   "Тонус пен оқиға сәйкес пе?"
  ],
  "data": [
   "В условном REM-окне 12:10–12:20 мышечная активность держится с 12:12 до 12:18; движение отмечено с 12:14 до 12:17. Отсчёт — минуты и секунды симуляции.",
   "In simulated REM window 12:10–12:20, muscle activity runs 12:12–12:18 and movement 12:14–12:17. Times are simulator minutes and seconds.",
   "Шартты REM терезесі 12:10–12:20; бұлшықет белсенділігі 12:12–12:18, қозғалыс 12:14–12:17. Уақыт — симуляция минуты мен секунды."
  ],
  "task": [
   "Как эти окна соотносятся?",
   "How do these windows overlap?",
   "Бұл аралықтар қалай қабаттасады?"
  ],
  "mechanism": [
   "Окно движения целиком входит в условное окно повышенной мышечной активности и в интервал стадии. Это временная связь, не направление причинности.",
   "Movement lies entirely inside increased muscle activity and the stage window. This is temporal association, not causal direction.",
   "Қозғалыс бұлшықет белсенділігі артқан аралықтың және кезеңнің ішінде. Бұл уақыттық байланыс, себеп бағыты емес."
  ],
  "options": [
   [
    "before",
    [
     "Движение завершилось до мышечной активности.",
     "Movement ended before muscle activity began.",
     "Қозғалыс бұлшықет белсенділігінен бұрын аяқталды."
    ],
    [
     "Движение началось в 12:14, позже начала ЭМГ.",
     "Movement starts 12:14, later than EMG onset.",
     "Қозғалыс 12:14-те, ЭМГ басталғаннан кейін басталды."
    ],
    [
     "Порядок отсчётов не совпадает с гипотезой.",
     "The time order contradicts that claim.",
     "Уақыт реті жорамалға сай емес."
    ]
   ],
   [
    "outside",
    [
     "Движение вышло за пределы REM-окна.",
     "Movement extended outside the REM window.",
     "Қозғалыс REM терезесінен шыққан."
    ],
    [
     "12:14–12:17 находится внутри 12:10–12:20.",
     "12:14–12:17 lies inside 12:10–12:20.",
     "12:14–12:17 аралығы 12:10–12:20 ішінде."
    ],
    [
     "Не нужно переносить событие в другую стадию.",
     "No stage change is required by those timestamps.",
     "Уақыт белгілері кезеңді ауыстыруды талап етпейді."
    ]
   ],
   [
    "inside",
    [
     "Движение целиком совпало с частью повышенного тонуса.",
     "Movement fell entirely within part of the elevated activity.",
     "Қозғалыс жоғары белсенділік аралығының ішінде толық өтті."
    ],
    [
     "Событие вложено в оба широких окна.",
     "The event is nested within both larger windows.",
     "Оқиға екі кең аралықтың ішінде."
    ],
    [
     "Поддержано совместное время, не доказана причина.",
     "Overlap is established, not cause.",
     "Қабаттасу белгілі, себеп дәлелденбеді."
    ]
   ]
  ]
 },
 {
  "key": "twitch",
  "correct": 0,
  "title": [
   "Краткий всплеск",
   "A brief burst",
   "Қысқа серпін"
  ],
  "data": [
   "В другом условном REM-окне видна короткая вспышка ЭМГ без устойчивого повышения фона.",
   "Another simulated REM window shows a brief EMG burst without sustained elevation of background tone.",
   "Басқа шартты REM терезесінде тонус тұрақты өспеген қысқа ЭМГ серпіні бар."
  ],
  "task": [
   "Какой результат нельзя приравнять к предыдущему?",
   "Which finding should not be treated as identical to the prior one?",
   "Қай нәтиже алдыңғысына тең емес?"
  ],
  "mechanism": [
   "Короткие фазические всплески и более продолжительная потеря низкого тонуса — разные признаки; вывод зависит от длительности и контекста.",
   "Brief phasic bursts and more sustained loss of low tone are distinct findings; duration and context matter.",
   "Қысқа фазалық серпін мен төмен тонустың ұзақ жоғалуы — бөлек белгілер; ұзақтық пен контекст маңызды."
  ],
  "options": [
   [
    "duration",
    [
     "Отдельно отметить краткий всплеск и фоновый тонус.",
     "Report the brief burst separately from background tone.",
     "Қысқа серпін мен фондық тонусты бөлек көрсету."
    ],
    [
     "Одна дорожка вернулась к низкому фону.",
     "One trace returns to low background tone.",
     "Бір жазба төмен фонға қайтты."
    ],
    [
     "Длительность облегчает различение.",
     "Duration helps distinguish the patterns.",
     "Ұзақтық көріністерді ажыратуға көмектеседі."
    ]
   ],
   [
    "equal",
    [
     "Приравнять любой всплеск к постоянной потере атонии.",
     "Treat any burst as sustained loss of atonia.",
     "Кез келген серпінді атонияның тұрақты жоғалуына теңеу."
    ],
    [
     "Краткая вспышка завершилась быстро.",
     "The brief burst ended quickly.",
     "Қысқа серпін тез аяқталды."
    ],
    [
     "Кратковременность исключает такое приравнивание.",
     "A brief duration does not justify equivalence.",
     "Қысқа ұзақтық мұндай теңестіруді негіздемейді."
    ]
   ],
   [
    "omit",
    [
     "Игнорировать весь канал ЭМГ.",
     "Ignore the entire EMG channel.",
     "ЭМГ арнасын түгел елемеу."
    ],
    [
     "Теряются данные о длительности тонуса.",
     "Evidence about tone duration is lost.",
     "Тонус ұзақтығының дерегі жоғалады."
    ],
    [
     "Этот канал нужен для сравнения.",
     "The channel is needed for comparison.",
     "Бұл арна салыстыру үшін қажет."
    ]
   ]
  ]
 },
 {
  "key": "artifact",
  "correct": 2,
  "title": [
   "Артефакт или сигнал?",
   "Artifact or signal?",
   "Артефакт па, сигнал ма?"
  ],
  "data": [
   "Есть ещё один резкий пик, одновременно с заметкой о сдвиге электрода; в соседних дорожках соответствующего события нет.",
   "A separate sharp peak coincides with an electrode-shift note; neighboring channels show no corresponding event.",
   "Бөлек өткір шың электрод жылжығаны туралы белгімен қатар; көрші арналарда сәйкес оқиға жоқ."
  ],
  "task": [
   "Что делать с объяснением этого пика в учебном отчёте?",
   "How should this peak be interpreted in the teaching report?",
   "Оқу есебінде бұл шыңды қалай түсіндіреміз?"
  ],
  "mechanism": [
   "Пик при движении электрода может быть артефактом. Согласование каналов помогает оценить качество сигнала, но отсутствие согласия не доказывает единственную причину.",
   "Electrode movement can produce an artifact. Channel agreement helps judge signal quality; disagreement alone does not establish a unique cause.",
   "Электрод қозғалысы артефакт тудыруы мүмкін. Арналарды сәйкестендіру сапаны бағалайды; сәйкессіздік жалғыз себепті дәлелдемейді."
  ],
  "options": [
   [
    "definitive",
    [
     "Объявить пик доказанным сокращением мышцы.",
     "Declare the peak a confirmed contraction.",
     "Шыңды дәлелденген бұлшықет жиырылуы деу."
    ],
    [
     "Отметка сдвига электрода остаётся альтернативой.",
     "The electrode-motion annotation remains an alternative.",
     "Электрод қозғалысы туралы белгі балама түсіндірме."
    ],
    [
     "Одиночный пик не достаточен.",
     "One peak is insufficient.",
     "Бір шың жеткіліксіз."
    ]
   ],
   [
    "erase",
    [
     "Удалить всю ночную запись.",
     "Discard the whole recording.",
     "Түні бойғы жазбаны түгел алып тастау."
    ],
    [
     "Другие окна не имеют такой отметки.",
     "Other windows lack this annotation.",
     "Басқа терезелерде мұндай белгі жоқ."
    ],
    [
     "Локальную сомнительную пробу можно отделить.",
     "A local suspect interval can be isolated.",
     "Күмәнді аралықты бөлек қарауға болады."
    ]
   ],
   [
    "flag",
    [
     "Отдельно отметить сомнительный интервал и не считать его доказательством.",
     "Flag the suspect interval separately and do not count it as proof.",
     "Күмәнді аралықты бөлек белгілеп, дәлел деп санамау."
    ],
    [
     "Флаг сохраняется в разборе.",
     "The flag remains visible in the analysis.",
     "Талдауда күмән белгісі қалады."
    ],
    [
     "Так сохраняется неопределённость измерения.",
     "This preserves measurement uncertainty.",
     "Өлшеудің белгісіздігі сақталады."
    ]
   ]
  ]
 },
 {
  "key": "content",
  "correct": 1,
  "title": [
   "Можно ли узнать содержание сна?",
   "Can dream content be inferred?",
   "Түс мазмұнын білуге бола ма?"
  ],
  "data": [
   "Доступно совпадение движения и тонуса. Рассказа участника о сне нет.",
   "The movement-tone overlap is recorded. No dream report is available.",
   "Қозғалыс пен тонус сәйкестігі жазылған. Түс туралы қатысушы есебі жоқ."
  ],
  "task": [
   "Можно ли назвать содержание сновидения?",
   "Can the content of the dream be named?",
   "Түс мазмұнын атауға бола ма?"
  ],
  "mechanism": [
   "Поведенческая форма движения не идентифицирует субъективное содержание сна.",
   "The form of a movement does not identify subjective dream content.",
   "Қозғалыстың түрі түстің субъективті мазмұнын анықтамайды."
  ],
  "options": [
   [
    "yes",
    [
     "Да, жест однозначно раскрывает сюжет.",
     "Yes, the gesture uniquely reveals the plot.",
     "Иә, қимыл оқиғаны бірмәнді ашады."
    ],
    [
     "Жест может иметь разные толкования.",
     "A gesture permits multiple interpretations.",
     "Қимыл әртүрлі түсіндірілуі мүмкін."
    ],
    [
     "Прямая мера содержания отсутствует.",
     "There is no direct content measure.",
     "Мазмұнның тікелей өлшемі жоқ."
    ]
   ],
   [
    "unknown",
    [
     "Нет; известны наблюдение движения и физиологическая метка.",
     "No; only observed movement and physiology are available.",
     "Жоқ; байқалған қозғалыс пен физиологиялық белгі ғана белгілі."
    ],
    [
     "Нет данных самоотчёта.",
     "There is no self-report.",
     "Өзіндік есеп жоқ."
    ],
    [
     "Отделены ощущение и наблюдение.",
     "Experience and observation are distinguished.",
     "Сезім мен бақылау ажыратылған."
    ]
   ],
   [
    "nodream",
    [
     "Доказано отсутствие сновидения.",
     "Absence of dreaming is proven.",
     "Түс болмағаны дәлелденді."
    ],
    [
     "Отсутствие рассказа не равно отсутствию сна.",
     "No report does not mean no dream occurred.",
     "Есептің жоқтығы түс болмағанын білдірмейді."
    ],
    [
     "Этот вывод также выходит за данные.",
     "That too goes beyond the data.",
     "Бұл да дерек шегінен шығады."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Подпись к записи",
   "Trace caption",
   "Жазба сипаттамасы"
  ],
  "data": [
   "Все сигналы и временные интервалы учебные; клинического анамнеза нет.",
   "All signals and timings are simulated; there is no clinical history.",
   "Сигналдар мен уақыт аралықтары шартты; клиникалық тарих жоқ."
  ],
  "task": [
   "Какой вывод допустим?",
   "Which conclusion is supported?",
   "Қай қорытынды негізделген?"
  ],
  "mechanism": [
   "Совместное время тонуса и поведения в условном REM-эпизоде полезно для понимания механизма, но не является достаточным основанием для диагноза.",
   "Timing tone and behavior together in simulated REM illustrates physiology but does not establish a diagnosis.",
   "Шартты REM кезінде тонус пен қозғалыс уақытын салыстыру физиологияны түсіндіреді, бірақ диагнозды дәлелдемейді."
  ],
  "options": [
   [
    "bounded",
    [
     "В модели активность и движение совпали в окне REM; причину и диагноз определить нельзя.",
     "In the model activity and movement overlapped during REM; cause and diagnosis are undetermined.",
     "Модельде белсенділік пен қозғалыс REM-де сәйкес; себеп пен диагноз анықталмаған."
    ],
    [
     "Подпись включает только измеренные условия.",
     "The caption keeps to the measured conditions.",
     "Түсіндірме тек өлшенген жағдайларды атайды."
    ],
    [
     "Сохраняется граница симуляции.",
     "The simulation limit is preserved.",
     "Симуляция шегі сақталады."
    ]
   ],
   [
    "forecast",
    [
     "Из этого строго следует клинический прогноз.",
     "This gives a definitive clinical prognosis.",
     "Бұл нақты клиникалық болжам береді."
    ],
    [
     "Продольные данные отсутствуют.",
     "Longitudinal data are absent.",
     "Ұзақ бақылау дерегі жоқ."
    ],
    [
     "Прогноз в этом дизайне не измерялся.",
     "Prognosis was not studied in this design.",
     "Бұл үлгіде болжам зерттелген жоқ."
    ]
   ],
   [
    "mechanism",
    [
     "График точно определяет повреждённый нейрон.",
     "The trace identifies the exact damaged neuron.",
     "Жазба нақты зақымданған нейронды көрсетеді."
    ],
    [
     "Прямой записи нейронов не было.",
     "No direct neuronal recording was made.",
     "Нейрондар тікелей жазылмаған."
    ],
    [
     "След нельзя локализовать до одного нейрона.",
     "The trace does not localize a single neuron.",
     "Жазба жеке нейрон орнын анықтамайды."
    ]
   ]
  ]
 }
];
const opening:T = ["На экране условные дорожки ночной записи. Сопоставьте время физиологических и поведенческих событий.", "The display shows simulated overnight traces. Compare the timing of physiological and behavioral events.", "Экранда түнгі жазбаның шартты жолақтары бар. Физиологиялық және мінез-құлық оқиғаларының уақытын салыстырыңыз."];
const title:T = ["Движение и стадия сна", "Movement and sleep stage", "Қимыл және ұйқы кезеңі"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Историческая работа касается поведения во время REM. Все дорожки, эпизоды и результаты здесь вымышлены; клинические рекомендации не даются.", "The primary paper concerns behavior during REM sleep. All traces, events and outcomes here are fictional; no clinical guidance is provided.", "Бастапқы мақала REM кезіндегі мінез-құлық туралы. Мұндағы жолақтар, оқиғалар және нәтижелер ойдан шығарылған; клиникалық кеңес берілмейді."];
const caption:T = ["Совпадение стадии, тонуса и движения иллюстрирует связанный с REM механизм; модель не даёт диагноза, причины или прогноза.", "Co-occurring stage, tone and movement illustrate a REM-related mechanism; the simulation supplies no diagnosis, cause or forecast.", "Кезең, тонус және қозғалыс сәйкестігі REM-мен байланысты механизмді мысалдайды; модель диагноз, себеп немесе болжам бермейді."];
export function m24R29(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m24R29Id,moduleId:24,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Schenck et al. (1986). Chronic behavioral disorders of human REM sleep: a new category of parasomnia.",href:"https://pubmed.ncbi.nlm.nih.gov/3505730/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-24-${m24R29Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
