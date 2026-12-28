import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m18R28Id = "auditory-change-control";
const steps:Step[] = [
 {
  "key": "confound",
  "correct": 1,
  "title": [
   "Что менялось одновременно?",
   "What changed together?",
   "Не бірге өзгерді?"
  ],
  "data": [
   "В ряду 500 Гц встречается часто, 650 Гц — редко. Ответ на редкий тон более отрицателен.",
   "In the sequence, 500 Hz is frequent and 650 Hz is rare. The rare tone elicits a more negative response.",
   "Қатарда 500 Гц жиі, 650 Гц сирек. Сирек дыбысқа жауап көбірек теріс."
  ],
  "task": [
   "Почему исходное сравнение не выделяет нарушение правила ряда?",
   "Why does the initial contrast not isolate rule violation?",
   "Алғашқы салыстыру неге қатар ережесінің бұзылуын жеке ажыратпайды?"
  ],
  "mechanism": [
   "Различаются и акустические признаки, и частота появления. Повторения могут уменьшать ответ на частый тон.",
   "Acoustic features and occurrence rates both differ. Repetition can attenuate responses to the frequent tone.",
   "Акустикалық қасиеттер мен көрсетілу жиілігі әртүрлі. Қайталану жиі дыбысқа жауапты әлсіретуі мүмкін."
  ],
  "options": [
   [
    "amplitude",
    [
     "Различается только амплитуда ответа.",
     "Only response amplitude differs.",
     "Тек жауап амплитудасы әртүрлі."
    ],
    [
     "Журнал показывает две разные частоты тона.",
     "The log shows two different tone frequencies.",
     "Журнал екі түрлі дыбыс жиілігін көрсетеді."
    ],
    [
     "Физическое различие сохраняется.",
     "There is still a physical difference.",
     "Физикалық айырма сақталады."
    ]
   ],
   [
    "mixed",
    [
     "Изменились высота, повторяемость и положение в структуре ряда.",
     "Pitch, repetition rate and role in the sequence all changed.",
     "Дыбыс биіктігі, қайталануы және қатардағы орны бірге өзгерді."
    ],
    [
     "Сравнение объединяет несколько факторов.",
     "The contrast combines several factors.",
     "Салыстыру бірнеше факторды біріктіреді."
    ],
    [
     "Нужен отдельный контроль физического тона и частоты появления.",
     "Physical tone and occurrence rate need separate controls.",
     "Дыбыс пен көрсетілу жиілігін бөлек бақылау қажет."
    ]
   ],
   [
    "timing",
    [
     "Различия частоты не важны, если проба одинаково длинная.",
     "Pitch differences do not matter if trials are equally long.",
     "Сынама ұзақтығы бірдей болса, жиілік айырмасы маңызды емес."
    ],
    [
     "Время совпадает, высота нет.",
     "Duration matches; pitch does not.",
     "Ұзақтығы бірдей, биіктігі әртүрлі."
    ],
    [
     "Равная длина не устраняет разницу стимулов.",
     "Equal duration does not remove the stimulus difference.",
     "Бірдей ұзақтық стимул айырмасын жоймайды."
    ]
   ]
  ]
 },
 {
  "key": "same",
  "correct": 2,
  "title": [
   "Тот же звук, другой контекст",
   "Same tone, different context",
   "Бір дыбыс, басқа контекст"
  ],
  "data": [
   "Один и тот же 650 Гц тон встречается в 15% проб и в ряду с повторяющимся правилом, и в перемежающемся контроле. Условный отклик: −4 и −2 мкВ соответственно.",
   "The same 650 Hz tone occurs in 15% of trials in both the regular sequence and a mixed control. Simulated responses are −4 and −2 µV, respectively.",
   "Бірдей 650 Гц дыбыс ережелі қатарда да, аралас бақылауда да сынамалардың 15%-ында кездеседі. Шартты жауаптар — тиісінше −4 және −2 мкВ."
  ],
  "task": [
   "Какой контраст лучше проверяет вклад контекста ряда?",
   "Which contrast better tests the contribution of sequence context?",
   "Қай салыстыру қатар контексінің үлесін жақсырақ тексереді?"
  ],
  "mechanism": [
   "Сопоставление одинакового физического тона одинаковой общей частоты уменьшает два смешения, но не уравнивает всю историю предшествующих звуков.",
   "Matching physical tone and overall probability reduces two confounds, without equating every aspect of preceding sound history.",
   "Бірдей дыбыс пен жалпы ықтималдықты сәйкестендіру екі шатастырушы факторды азайтады, бірақ алдындағы дыбыстар тарихын толық теңестірмейді."
  ],
  "options": [
   [
    "frequent",
    [
     "Редкий 650 Гц против частого 500 Гц того же ряда.",
     "Rare 650 Hz against frequent 500 Hz in the same sequence.",
     "Бір қатардағы сирек 650 Гц пен жиі 500 Гц."
    ],
    [
     "Различаются и высота, и повторяемость.",
     "Pitch and repetition differ.",
     "Дыбыс биіктігі мен қайталануы әртүрлі."
    ],
    [
     "Контекст остаётся смешанным со свойствами звука.",
     "Context remains confounded with sound properties.",
     "Контекст дыбыс қасиеттерімен араласып қалады."
    ]
   ],
   [
    "mean",
    [
     "Средний отклик на все разные звуки каждой записи.",
     "The mean response to all different sounds in each sequence.",
     "Әр қатардағы барлық әртүрлі дыбысқа орташа жауап."
    ],
    [
     "В средние вошли разные частоты в разных долях.",
     "Averages combine different pitches and proportions.",
     "Орташаларға әртүрлі дыбыстар әртүрлі үлеспен кірді."
    ],
    [
     "Так не выделяется вклад одного звука.",
     "The response to one sound is not isolated.",
     "Бір дыбысқа жауап бөлек анықталмайды."
    ]
   ],
   [
    "same-tone",
    [
     "650 Гц из ряда с правилом против 650 Гц из перемежающегося контроля.",
     "650 Hz from the regular sequence against 650 Hz from the mixed control.",
     "Ережелі қатардағы 650 Гц пен аралас бақылаудағы 650 Гц."
    ],
    [
     "Идентичный тон имеет разные отклики в двух контекстах.",
     "The identical tone has different responses across contexts.",
     "Бірдей дыбыс екі контексте әртүрлі жауап туғызады."
    ],
    [
     "Разность информативна, но контроль не делает историю тонов идентичной.",
     "The difference is informative, but histories are not identical.",
     "Айырма ақпаратты, бірақ дыбыстар тарихы бірдей емес."
    ]
   ]
  ]
 },
 {
  "key": "subtract",
  "correct": 0,
  "title": [
   "Знак разности",
   "Sign of the contrast",
   "Айырманың таңбасы"
  ],
  "data": [
   "Задана разность «ряд с правилом минус контроль» в одном временном окне: −4 мкВ минус −2 мкВ.",
   "The specified contrast is regular minus control in the same time window: −4 µV minus −2 µV.",
   "Бір уақыт терезесінде айырма «ережелі қатар минус бақылау» ретінде берілген: −4 мкВ минус −2 мкВ."
  ],
  "task": [
   "Какой знак и величина у разности?",
   "What are the sign and magnitude of the difference?",
   "Айырманың таңбасы мен шамасы қандай?"
  ],
  "mechanism": [
   "−4 − (−2) = −2 мкВ. Это более отрицательный отклик в этой записи, не прямое измерение торможения.",
   "−4 − (−2) = −2 µV: more negative in this recording, not a direct measure of inhibition.",
   "−4 − (−2) = −2 мкВ. Бұл жазбада жауап көбірек теріс, бірақ тежелудің тікелей өлшемі емес."
  ],
  "options": [
   [
    "minus",
    [
     "−2 мкВ.",
     "−2 µV.",
     "−2 мкВ."
    ],
    [
     "Вычитание отрицательного контроля даёт −2 мкВ.",
     "Subtracting the negative control gives −2 µV.",
     "Теріс бақылауды азайту −2 мкВ береді."
    ],
    [
     "Сохранены знак и порядок вычитания.",
     "The sign and subtraction order are preserved.",
     "Таңба мен азайту реті сақталды."
    ]
   ],
   [
    "plus",
    [
     "+2 мкВ.",
     "+2 µV.",
     "+2 мкВ."
    ],
    [
     "Такой знак получается при обратном вычитании.",
     "That sign results from reversing subtraction.",
     "Бұл таңба азайту ретін ауыстырғанда шығады."
    ],
    [
     "Нельзя менять заданный контраст.",
     "The defined contrast is directional.",
     "Берілген айырма ретін ауыстыруға болмайды."
    ]
   ],
   [
    "sum",
    [
     "−6 мкВ.",
     "−6 µV.",
     "−6 мкВ."
    ],
    [
     "Это алгебраическая сумма двух значений.",
     "That is the algebraic sum of the values.",
     "Бұл екі мәннің алгебралық қосындысы."
    ],
    [
     "Нужно вычесть, а не сложить.",
     "Subtract rather than add.",
     "Қосу емес, азайту қажет."
    ]
   ]
  ]
 },
 {
  "key": "history",
  "correct": 2,
  "title": [
   "Одинаковая доля не равна одинаковой истории",
   "Equal probability is not equal history",
   "Ықтималдық бірдей болғанмен, тарих бірдей емес"
  ],
  "data": [
   "Вперемежку 650 Гц чаще следовал за близким по высоте тоном; в ряду с правилом предыдущим обычно был 500 Гц.",
   "In the mixed sequence, 650 Hz more often followed a nearby pitch; in the regular sequence it usually followed 500 Hz.",
   "Аралас қатарда 650 Гц биіктігі жақын дыбыстан кейін жиірек, ал ережелі қатарда көбіне 500 Гц-тен кейін келді."
  ],
  "task": [
   "Какой контроль уменьшит это различие?",
   "Which control would reduce this difference?",
   "Бұл айырманы қай бақылау азайтады?"
  ],
  "mechanism": [
   "Локальная акустическая история влияет на адаптацию. Сопоставление предыдущего тона и интервала уменьшает эту альтернативу, не доказывая полного её исключения.",
   "Local acoustic history can affect adaptation. Matching the preceding tone and timing reduces this alternative without proving it eliminated.",
   "Жергілікті дыбыс тарихы бейімделуге ықпал етеді. Алдыңғы дыбыс пен аралықты сәйкестендіру баламаны азайтады, бірақ толық жойылғанын дәлелдемейді."
  ],
  "options": [
   [
    "prob",
    [
     "Снова проверить только общую долю 15%.",
     "Recheck only the overall 15% probability.",
     "Тек жалпы 15% үлесін қайта тексеру."
    ],
    [
     "Доля равна, но предшествующие звуки остаются разными.",
     "Probability is matched, but preceding sounds still differ.",
     "Үлес бірдей, ал алдыңғы дыбыстар әртүрлі."
    ],
    [
     "Средняя вероятность не уравнивает локальные переходы.",
     "Overall probability does not match local transitions.",
     "Жалпы ықтималдық жергілікті ауысуларды теңестірмейді."
    ]
   ],
   [
    "loud",
    [
     "Изменить громкость только контроля.",
     "Change the volume of the control alone.",
     "Тек бақылау дыбысын күшейту."
    ],
    [
     "Высоты предыдущих звуков не сбалансированы; меняется громкость.",
     "Pitch histories stay unmatched and volume changes.",
     "Алдыңғы дыбыстар биіктігі теңеспеді, дыбыс деңгейі өзгерді."
    ],
    [
     "Появляется новое смешение.",
     "This introduces a new confound.",
     "Жаңа шатастырушы фактор қосылады."
    ]
   ],
   [
    "match",
    [
     "Сопоставить предыдущую высоту и интервал на сравниваемых пробах.",
     "Match preceding pitch and interstimulus interval on compared trials.",
     "Салыстырылған сынамаларда алдыңғы дыбыс биіктігі мен аралығын сәйкестендіру."
    ],
    [
     "В контрольном расчёте сравниваются более сходные переходы.",
     "The control now compares more similar transitions.",
     "Бақылауда ұқсасырақ ауысулар салыстырылады."
    ],
    [
     "Так уменьшается влияние локального перехода.",
     "This reduces the influence of local transitions.",
     "Бұл жергілікті ауысу ықпалын азайтады."
    ]
   ]
  ]
 },
 {
  "key": "awareness",
  "correct": 1,
  "title": [
   "От отклика к восприятию",
   "From response to perception",
   "Жауаптан қабылдауға"
  ],
  "data": [
   "Участник смотрел на экран; ответа о слышимом изменении не запрашивали.",
   "The participant watched a screen; no report of noticing the tone change was collected.",
   "Қатысушы экранға қарады; дыбыс өзгерісін байқағаны туралы жауап алынбады."
  ],
  "task": [
   "Что известно об осознанном обнаружении?",
   "What is known about conscious detection?",
   "Өзгерісті саналы байқау туралы не белгілі?"
  ],
  "mechanism": [
   "Вызванная разность без поведенческого отчёта не доказывает ни осознание, ни его отсутствие.",
   "An evoked difference without a behavioral report establishes neither awareness nor lack of it.",
   "Мінез-құлық жауабы жоқ шақырылған айырма саналы қабылдауды да, оның болмауын да дәлелдемейді."
  ],
  "options": [
   [
    "yes",
    [
     "Изменение всегда осознано.",
     "The change was always consciously perceived.",
     "Өзгеріс үнемі саналы қабылданды."
    ],
    [
     "Отчёта о восприятии нет.",
     "There is no perception report.",
     "Қабылдау туралы есеп жоқ."
    ],
    [
     "Физиологическая разность сама по себе недостаточна.",
     "The physiological contrast alone is insufficient.",
     "Физиологиялық айырма жеке өзі жеткіліксіз."
    ]
   ],
   [
    "unknown",
    [
     "Осознанное обнаружение по этой записи неизвестно.",
     "Conscious detection is unknown from this record.",
     "Бұл жазбадан саналы анықтау белгісіз."
    ],
    [
     "Зарегистрирован отклик, не субъективный отчёт.",
     "A response was recorded, not a subjective report.",
     "Жауап тіркелді, субъективті есеп алынбады."
    ],
    [
     "Вывод касается регистрируемой реакции.",
     "The inference concerns the recorded response.",
     "Қорытынды тіркелген жауапқа қатысты."
    ]
   ],
   [
    "no",
    [
     "Изменение никогда не осознавалось.",
     "The change was never consciously perceived.",
     "Өзгеріс ешқашан саналы қабылданбады."
    ],
    [
     "Фоновая задача не измеряет осознание звука.",
     "The concurrent task does not measure sound awareness.",
     "Қатар орындалатын тапсырма дыбысты саналы қабылдауды өлшемейді."
    ],
    [
     "Отсутствие отчёта не доказывает отсутствие опыта.",
     "No report does not prove no experience.",
     "Есептің болмауы сезінудің болмауын дәлелдемейді."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Вывод о контексте",
   "Conclusion about context",
   "Контекст туралы қорытынды"
  ],
  "data": [
   "В модели сопоставлен одинаковый тон в двух рядах; источники коркового отклика отдельно не локализовали.",
   "The model compared the same tone across two sequences; its cortical generators were not separately localized.",
   "Модельде бір дыбыс екі қатарда салыстырылды; қыртыстық жауап генераторлары бөлек анықталмаған."
  ],
  "task": [
   "Что можно написать под графиком?",
   "What can the graph caption claim?",
   "График астына не жазуға болады?"
  ],
  "mechanism": [
   "Отклик на сопоставленный тон зависит от ряда, но один контраст не выделяет единственный нейронный механизм или генератор.",
   "The response to the matched tone depends on sequence context, but one contrast does not isolate a single neural mechanism or generator.",
   "Сәйкестендірілген дыбысқа жауап қатар контексіне тәуелді, бірақ бір салыстыру жалғыз нейрондық механизмді не генераторды анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Разность согласуется с вкладом контекста, но не измеряет единственный генератор.",
     "The difference supports a context contribution but does not identify a unique generator.",
     "Айырма контекст үлесіне сай, бірақ жалғыз генераторды анықтамайды."
    ],
    [
     "Подпись сохраняет результат и предел.",
     "The caption states the finding and its limit.",
     "Түсіндірме нәтиже мен шекті көрсетеді."
    ],
    [
     "Интерпретация соответствует контролю.",
     "The interpretation fits the control.",
     "Түсіндірме бақылауға сәйкес."
    ]
   ],
   [
    "exact",
    [
     "График доказывает один конкретный корковый генератор.",
     "The plot proves a specific cortical generator.",
     "График бір нақты қыртыстық генераторды дәлелдейді."
    ],
    [
     "Локализация не измерялась.",
     "Localization was not measured.",
     "Орны өлшенген жоқ."
    ],
    [
     "Нельзя локализовать генератор по одному контрасту.",
     "One contrast cannot locate a generator.",
     "Бір салыстыру генератор орнын анықтамайды."
    ]
   ],
   [
    "invalid",
    [
     "Отрицательный знак доказывает отсутствие ответа.",
     "A negative sign proves there was no response.",
     "Теріс таңба жауап болмағанын дәлелдейді."
    ],
    [
     "На графике зарегистрирована ненулевая разность.",
     "The plot shows a nonzero difference.",
     "Графикте нөлден өзгеше айырма бар."
    ],
    [
     "Знак не равен отсутствию ответа.",
     "Sign is not absence of response.",
     "Таңба жауаптың жоқтығын білдірмейді."
    ]
   ]
  ]
 }
];
const opening:T = ["На экране условные корковые записи для трёх рядов звуков. Сравните ответы, учитывая свойства самих звуков.", "The display shows simulated cortical recordings for three tone sequences. Compare responses while considering the properties of the tones themselves.", "Экранда үш дыбыс қатарының шартты қыртыстық жазбалары бар. Дыбыстардың қасиеттерін ескеріп, жауаптарды салыстырыңыз."];
const title:T = ["Редкий тон и правило ряда", "A rare tone and the sequence rule", "Сирек дыбыс және қатар ережесі"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Работа Jacobsen и Schröger обосновывает контроль различий отклика на высоту звука при изучении реакции на нарушение ряда. Данные и методика этого тренажёра вымышлены.", "Jacobsen and Schröger motivate controlling basic pitch-response differences in studies of sequence violations. This simulator’s data and procedure are fictional.", "Jacobsen мен Schröger жұмысы қатар бұзылуына жауапты зерттеуде дыбыс биіктігінің әсерін бақылауды негіздейді. Бұл симулятордың деректері мен әдісі ойдан шығарылған."];
const caption:T = ["Разность совместима с вкладом структуры ряда, но не доказывает единственный механизм, генератор или осознанное восприятие.", "The difference is consistent with an effect of sequence structure, but does not prove a unique mechanism, generator or conscious perception.", "Айырма қатар құрылымының ықпалына сай, бірақ бір ғана механизмді, генераторды немесе саналы қабылдауды дәлелдемейді."];
export function m18R28(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m18R28Id,moduleId:18,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Jacobsen & Schröger (2001). Is there pre-attentive memory-based comparison of pitch?",href:"https://pubmed.ncbi.nlm.nih.gov/11446587/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-18-${m18R28Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
