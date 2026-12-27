import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m25R36Id = "reaching-with-trunk";
const steps:Step[] = [
 {
  "key": "observe",
  "correct": 1,
  "title": [
   "Сдвиг в повседневной задаче",
   "Change in an everyday task",
   "Күнделікті әрекет өзгерісі"
  ],
  "data": [
   "Наблюдатель отметил наклон туловища при достижении цели.",
   "The observer noted forward trunk lean during reaching.",
   "Бақылаушы нысанаға жеткенде тұлға еңкейгенін белгіледі."
  ],
  "task": [
   "Какой показатель добавить к простому счёту успехов?",
   "What should be recorded alongside success?",
   "Табыс санағына нені қосу керек?"
  ],
  "mechanism": [
   "Один результат движения может достигаться разной координацией сегментов.",
   "The same endpoint can be reached by different combinations of segments.",
   "Бір соңғы нүктеге дене бөліктерінің әртүрлі үйлесімімен жетуге болады."
  ],
  "options": [
   [
    "score",
    [
     "Только число захваченных чашек.",
     "Only the number of successful grasps.",
     "Тек сәтті ұстаулар саны."
    ],
    [
     "Способ выполнения скрыт.",
     "Movement strategy is hidden.",
     "Орындау тәсілі белгісіз."
    ],
    [
     "Исход и стратегия различаются.",
     "Outcome and strategy are distinct.",
     "Нәтиже мен стратегия бөлек."
    ]
   ],
   [
    "joints",
    [
     "Сравнить движение туловища и локтя.",
     "Compare trunk movement and elbow excursion.",
     "Тұлға қимылы мен шынтақтың жазылуын салыстыру."
    ],
    [
     "Записаны разные компоненты одного действия.",
     "Separate components of one action are captured.",
     "Бір әрекеттің бөлек құрамдары тіркелді."
    ],
    [
     "Так можно оценить перераспределение движения.",
     "This assesses redistribution of movement.",
     "Бұл қимылдың қайта бөлінуін бағалайды."
    ]
   ],
   [
    "felt",
    [
     "Использовать только субъективное «легче».",
     "Use only the report that it feels easier.",
     "Тек «жеңілірек» деген есепті алу."
    ],
    [
     "Известна трудность, не траектория.",
     "Difficulty is known, not trajectory.",
     "Қиындық белгілі, траектория емес."
    ],
    [
     "Самоотчёт не заменяет кинематику.",
     "Self-report does not replace kinematics.",
     "Өзіндік есеп кинематиканы алмастырмайды."
    ]
   ]
  ]
 },
 {
  "key": "paired",
  "correct": 2,
  "title": [
   "Что изменилось между визитами?",
   "What changed between visits?",
   "Қабылдаулар арасында не өзгерді?"
  ],
  "data": [
   "При той же цели успех 4/10 → 9/10. Разгибание локтя 24° → 25°, смещение туловища 3 → 10 см. Вымышленные данные.",
   "At the same target, success 4/10 → 9/10; elbow extension 24° → 25°; trunk displacement 3 → 10 cm. Fictional data.",
   "Бір нысанада табыс 4/10 → 9/10, шынтақ жазылуы 24° → 25°, тұлға ығысуы 3 → 10 см. Деректер шартты."
  ],
  "task": [
   "Какое объяснение подходит лучше?",
   "Which explanation fits best?",
   "Қай түсіндірме сәйкес?"
  ],
  "mechanism": [
   "Рост успеха при большем участии туловища и небольшом изменении локтя совместим с компенсацией.",
   "Improved success with more trunk movement and little elbow change fits compensation.",
   "Табыс пен тұлға қимылы артып, шынтақ аз өзгерсе, өтемге сай."
  ],
  "options": [
   [
    "none",
    [
     "Улучшения действия нет.",
     "There was no task improvement.",
     "Әрекет жақсармады."
    ],
    [
     "Успешность заметно выросла.",
     "Task success rose.",
     "Табыс артты."
    ],
    [
     "Польза действия реальна в модели.",
     "Functional gain is present in the model.",
     "Модельде қызметтік пайда бар."
    ]
   ],
   [
    "full",
    [
     "Полностью вернулась прежняя координация руки.",
     "Original arm coordination fully returned.",
     "Бұрынғы қол үйлесімі толық қалпына келді."
    ],
    [
     "Локоть почти не изменился.",
     "Elbow movement barely changed.",
     "Шынтақ қимылы аз өзгерген."
    ],
    [
     "Нормализация не доказана.",
     "Restoration is not shown.",
     "Қалпына келу дәлелденбеген."
    ]
   ],
   [
    "comp",
    [
     "Успех вырос; большую роль могло сыграть туловище.",
     "Success improved, with increased trunk contribution plausible.",
     "Табыс артты; тұлға үлесі артуы ықтимал."
    ],
    [
     "Наблюдения учтены вместе.",
     "The observations are considered together.",
     "Бақылаулар бірге ескерілді."
    ],
    [
     "Совместимо с компенсацией, не единственной причиной.",
     "This supports compensation without proving a sole cause.",
     "Өтемге сай, жалғыз себеп дәлелденбеген."
    ]
   ]
  ]
 },
 {
  "key": "geometry",
  "correct": 0,
  "title": [
   "Сопоставимость цели",
   "Matching the task target",
   "Нысана сәйкестігі"
  ],
  "data": [
   "В обеих записях чашка находилась на той же высоте и расстоянии.",
   "Cup height and distance were matched across recordings.",
   "Екі жазбада шыныаяқ биіктігі мен қашықтығы бірдей."
  ],
  "task": [
   "Зачем отмечать это условие?",
   "Why note this condition?",
   "Бұл шартты неге белгілеу керек?"
  ],
  "mechanism": [
   "Иная геометрия может менять достижимость и степень участия туловища независимо от восстановления.",
   "Different target geometry can change success and trunk use independently of recovery.",
   "Нысана геометриясы өзгерсе, табыс пен тұлға үлесі қалпына келуден тәуелсіз өзгеруі мүмкін."
  ],
  "options": [
   [
    "control",
    [
     "Так уменьшается влияние лёгкости самой цели.",
     "This reduces the effect of changing task geometry.",
     "Бұл тапсырма геометриясының әсерін азайтады."
    ],
    [
     "Цель не стала ближе.",
     "The target did not move closer.",
     "Нысана жақындаған жоқ."
    ],
    [
     "Остальные объяснения всё ещё возможны.",
     "Other explanations remain possible.",
     "Басқа түсіндірмелер әлі мүмкін."
    ]
   ],
   [
    "ignore",
    [
     "Положение не влияет на достижимость.",
     "Location cannot affect reachability.",
     "Орын қолжетімділікке әсер етпейді."
    ],
    [
     "Для дальней цели требуется больший путь.",
     "A farther target requires more displacement.",
     "Алысырақ нысанаға көбірек қимыл керек."
    ],
    [
     "Геометрия влияет на стратегию.",
     "Geometry can affect strategy.",
     "Геометрия стратегияға әсер етеді."
    ]
   ],
   [
    "force",
    [
     "Расстояние напрямую измеряет силу мышцы.",
     "Distance directly measures muscle strength.",
     "Қашықтық бұлшықет күшін тікелей өлшейді."
    ],
    [
     "Расстояние — свойство задания.",
     "Distance describes the task.",
     "Қашықтық тапсырма қасиеті."
    ],
    [
     "Сила измеряется отдельно.",
     "Strength is a separate measure.",
     "Күш бөлек өлшенеді."
    ]
   ]
  ]
 },
 {
  "key": "joint",
  "correct": 1,
  "title": [
   "Изолированный компонент",
   "An isolated movement component",
   "Қимылдың жеке құрамдасы"
  ],
  "data": [
   "В отдельной записи контролируемое разгибание локтя не показало ясного изменения. Достижение чашки улучшилось.",
   "A separate record showed no clear change in controlled elbow extension. Cup reaching improved.",
   "Бөлек жазбада бақыланған шынтақ жазылуы айқын өзгермеген. Шыныаяққа жету жақсарды."
  ],
  "task": [
   "Противоречат ли эти данные друг другу?",
   "Do these records contradict one another?",
   "Деректер бір-біріне қайшы ма?"
  ],
  "mechanism": [
   "Движение одного сустава и функциональная задача с несколькими сегментами измеряют разные свойства.",
   "A single joint and a multisegment task measure different properties.",
   "Бір буын мен бірнеше сегмент қатысатын тапсырма әртүрлі қасиеттерді өлшейді."
  ],
  "options": [
   [
    "auto",
    [
     "Успех автоматически доказывает восстановление локтя.",
     "Success necessarily proves elbow recovery.",
     "Табыс шынтақтың қалпына келгенін міндетті түрде дәлелдейді."
    ],
    [
     "Отдельного изменения локтя не отмечено.",
     "Separate elbow improvement was not clear.",
     "Шынтақтың бөлек жақсаруы айқын емес."
    ],
    [
     "Такой вывод сильнее наблюдения.",
     "That conclusion exceeds the evidence.",
     "Бұл тұжырым деректен асып кетеді."
    ]
   ],
   [
    "levels",
    [
     "Нет: общий успех и возможности одного сустава различны.",
     "No; task success and isolated joint capacity differ.",
     "Жоқ; жалпы табыс пен бір буын мүмкіндігі бөлек."
    ],
    [
     "Туловище может изменить достижение цели.",
     "Trunk motion can change task success.",
     "Тұлға қозғалысы табысқа әсер ете алады."
    ],
    [
     "Два показателя не обязаны меняться вместе.",
     "The measures need not change together.",
     "Екі өлшем бірге өзгеруге міндетті емес."
    ]
   ],
   [
    "nohelp",
    [
     "Раз локоть прежний, чашку теперь не достать.",
     "No elbow change means the cup is unreachable.",
     "Шынтақ өзгермесе, шыныаяққа жету мүмкін емес."
    ],
    [
     "Успешные попытки прибавились.",
     "Successful reaches increased.",
     "Сәтті әрекеттер көбейді."
    ],
    [
     "Обобщение противоречит записи.",
     "This contradicts the record.",
     "Бұл жазбаға қайшы."
    ]
   ]
  ]
 },
 {
  "key": "cause",
  "correct": 2,
  "title": [
   "Причина между визитами",
   "What caused the change?",
   "Қабылдау арасындағы себеп"
  ],
  "data": [
   "Известны два визита. Полной истории практики, усталости и других изменений нет.",
   "Two visits are documented; no complete record of practice, fatigue, or other changes is available.",
   "Екі қабылдау жазылған; жаттығу, шаршау және өзге өзгерістер толық тіркелмеген."
  ],
  "task": [
   "Можно ли приписать улучшение одному воздействию?",
   "Can improvement be attributed to one intervention?",
   "Жақсаруды бір ықпалға жатқызуға бола ма?"
  ],
  "mechanism": [
   "Сравнение траекторий помогает описать стратегию, но два визита не определяют её причинный триггер.",
   "Kinematics describe strategy, but two visits cannot identify its causal trigger.",
   "Кинематика стратегияны сипаттайды, бірақ екі қабылдау оның себебін анықтамайды."
  ],
  "options": [
   [
    "drug",
    [
     "Подтвердить единственную причину лечения.",
     "Confirm one treatment as the cause.",
     "Жалғыз емді себеп деп растау."
    ],
    [
     "Сравнения воздействий нет.",
     "There is no intervention comparison.",
     "Араласулар салыстырылмаған."
    ],
    [
     "По визитам причинность не доказана.",
     "Visits alone do not prove causation.",
     "Қабылдаулар себепті дәлелдемейді."
    ]
   ],
   [
    "synapse",
    [
     "Определить один изменившийся синапс.",
     "Identify the one changed synapse.",
     "Өзгерген жалғыз синапсты анықтау."
    ],
    [
     "Нейронных измерений нет.",
     "No neural measurements were made.",
     "Нейрондық өлшем жоқ."
    ],
    [
     "Траектория не является клеточной записью.",
     "Kinematics are not a cellular recording.",
     "Кинематика жасушалық жазба емес."
    ]
   ],
   [
    "limit",
    [
     "Описать вероятную компенсацию, оставив причину изменения открытой.",
     "Describe likely compensation while leaving the cause undetermined.",
     "Өзгеріс себебін ашық қалдырып, ықтимал өтемді сипаттау."
    ],
    [
     "Вывод остаётся на уровне поведения.",
     "The inference stays at a behavioral level.",
     "Қорытынды мінез-құлық деңгейінде."
    ],
    [
     "Причина требует других данных.",
     "Etiology requires other evidence.",
     "Себепке қосымша дерек керек."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Формулировка в карте",
   "Chart conclusion",
   "Карта қорытындысы"
  ],
  "data": [
   "У виртуального пациента выросло число успешных достижений цели и изменилась стратегия движения.",
   "The fictional patient reached the target more often and changed the movement strategy.",
   "Виртуалды пациент нысанаға жиі жетіп, қозғалыс тәсілі өзгерген."
  ],
  "task": [
   "Что корректно указать в итоге?",
   "What should the chart conclusion state?",
   "Картаға қандай қорытынды дұрыс?"
  ],
  "mechanism": [
   "Достижение цели — полезный функциональный результат, даже если выросла компенсация. Он не доказывает полное восстановление имевшегося ранее движения.",
   "Functional success is valuable even when compensation increases. It does not prove full recovery of the former movement pattern.",
   "Өтем артса да, нысанаға жету пайдалы қызметтік нәтиже. Ол бұрынғы қимылдың толық қалпына келуін дәлелдемейді."
  ],
  "options": [
   [
    "bounded",
    [
     "Улучшение действия сопровождается большим движением туловища; восстановление прежней координации не установлено.",
     "Task improvement accompanies greater trunk movement; restoration of the original pattern is unproven.",
     "Әрекет жақсаруы тұлға қимылының өсуімен қатар; бастапқы үлгінің қалпына келуі дәлелденбеген."
    ],
    [
     "Обе стороны результата присутствуют в выводе.",
     "Both aspects appear in the conclusion.",
     "Қорытындыда екі нәтиже де қамтылған."
    ],
    [
     "Это описание, а не назначение или прогноз.",
     "This is a description, not a prescription or prognosis.",
     "Бұл сипаттама, тағайындау не болжам емес."
    ]
   ],
   [
    "unchanged",
    [
     "Действие и способ исполнения неизменны.",
     "Task success and strategy are unchanged.",
     "Әрекет пен орындалу тәсілі өзгермеген."
    ],
    [
     "В записи меняются и успех, и туловище.",
     "Both success and trunk motion changed.",
     "Табыс пен тұлға қимылы өзгерген."
    ],
    [
     "Подпись противоречит результатам.",
     "The wording contradicts the findings.",
     "Тұжырым нәтижелерге қайшы."
    ]
   ],
   [
    "guarantee",
    [
     "Следующий визит гарантирует полное восстановление.",
     "The next visit guarantees full recovery.",
     "Келесі қабылдау толық қалпына келуге кепіл."
    ],
    [
     "Дальнейшее течение не наблюдали.",
     "Future progression was not observed.",
     "Кейінгі барыс бақыланбаған."
    ],
    [
     "Прогноз не следует из этих цифр.",
     "The values do not establish prognosis.",
     "Сандар болжамды анықтамайды."
    ]
   ]
  ]
 }
];
const opening:T = ["После инсульта пациент отмечает, что чаще может достать чашку. Сопоставьте рассказ с записями двух визитов.", "After a stroke the patient reports reaching a cup more often. Compare the report with notes from two visits.", "Инсульттен кейін пациент шыныаяққа қолы жиірек жететінін айтады. Осы хабарды екі қабылдау жазбасымен салыстырыңыз."];
const title:T = ["Дотянуться до чашки", "Reaching for a cup", "Шыныаяққа қол жеткізу"];
const note:T = ["Виртуальный пациент: история и измерения вымышлены. Статья обосновывает механизм, но не описывает этого пациента.", "Virtual patient: the history and measurements are fictional. The source supports the mechanism, not this patient’s records.", "Виртуалды пациент: тарих пен өлшемдер ойдан шығарылған. Мақала механизмді негіздейді, осы пациенттің деректері емес."];
const adaptation:T = ["Статья различает восстановление движения и компенсацию после инсульта. История, цифры и результаты двух визитов вымышлены.", "The study distinguishes motor recovery from compensation after stroke. History, values, and visits are fictional.", "Зерттеу инсульттен кейінгі қалпына келу мен өтемді ажыратады. Тарих, сандар және қабылдаулар ойдан шығарылған."];
const caption:T = ["Действие улучшилось; большее участие туловища согласуется с компенсацией. Полное восстановление прежней координации не доказано.", "The task improved and added trunk involvement fits compensation. Full restoration of the former joint pattern is unproven.", "Әрекет жақсарды; тұлға үлесінің өсуі өтемге сай. Бұрынғы үлгінің толық қалпына келуі дәлелденбеген."];
export function m25R36(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный пациент","Virtual patient","Виртуалды пациент"];
 const profile:T = ["Вымышленный клинический случай","Fictional clinical encounter","Ойдан шығарылған клиникалық жағдай"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m25R36Id,moduleId:25,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Roby-Brami et al. (2003). Motor compensation and recovery for reaching in stroke patients.",href:"https://pubmed.ncbi.nlm.nih.gov/12713530/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-25-${m25R36Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
