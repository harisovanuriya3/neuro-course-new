import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m17R28Id = "eye-sampling";
const steps:Step[] = [
 {
  "key": "sample",
  "correct": 1,
  "title": [
   "Взгляд и ответ",
   "Gaze and judgment",
   "Көзқарас және жауап"
  ],
  "data": [
   "При свободном просмотре программа записывает и движения глаз, и выбранную категорию выражения.",
   "During free viewing, the program logs both eye movements and the selected expression category.",
   "Еркін қарауда бағдарлама көз қозғалысын да, таңдалған бет әлпеті санатын да жазады."
  ],
  "task": [
   "Что открыть, чтобы различить выбор участка лица и итоговый ответ?",
   "What should you open to distinguish region sampling from the final judgment?",
   "Беттің қай жеріне қарағанын соңғы жауаптан ажырату үшін нені ашу керек?"
  ],
  "mechanism": [
   "Фиксации показывают доступные зрительные признаки, а ответ — итоговую классификацию. Ни один показатель не заменяет другой.",
   "Fixations show which visual features were sampled, while judgments show categorization. Neither measure replaces the other.",
   "Фиксациялар қандай белгілер қаралғанын, ал жауап санаттауды көрсетеді. Бір өлшем екіншісін алмастырмайды."
  ],
  "options": [
   [
    "label",
    [
     "Только названия эмоций.",
     "Expression labels only.",
     "Тек эмоция атауларын."
    ],
    [
     "Видны ошибки, но область фиксации неизвестна.",
     "Errors are visible; fixation locations are unknown.",
     "Қателер көрінеді, бірақ көздің тоқтаған орны белгісіз."
    ],
    [
     "Ответ не показывает, куда человек смотрел.",
     "The answer does not reveal gaze location.",
     "Жауап адамның қайда қарағанын көрсетпейді."
    ]
   ],
   [
    "paired",
    [
     "Карту фиксаций и ответы к тем же рисункам.",
     "Fixation maps and judgments for the same drawings.",
     "Бірдей суреттердің фиксация карталары мен жауаптарын."
    ],
    [
     "Видно, что на некоторых ошибочных пробах глаза рисунка почти не рассматривались.",
     "Some incorrect trials show little viewing of the depicted eyes.",
     "Кей қате сынамада суреттегі көздер аз қаралған."
    ],
    [
     "Совпадение обоих наблюдений формирует проверяемую гипотезу.",
     "The paired observations generate a testable hypothesis.",
     "Жұп бақылау тексерілетін болжам ұсынады."
    ]
   ],
   [
    "gaze",
    [
     "Только карту фиксаций.",
     "Fixation maps only.",
     "Тек фиксация карталарын."
    ],
    [
     "Есть координаты взгляда, но правильность ответа скрыта.",
     "Gaze locations are visible, but decision accuracy is hidden.",
     "Көзқарас орындары бар, жауап дәлдігі көрінбейді."
    ],
    [
     "По фиксациям нельзя восстановить ответ автоматически.",
     "Fixations alone do not recover the answer.",
     "Фиксациядан жауапты өздігінен білу мүмкін емес."
    ]
   ]
  ]
 },
 {
  "key": "contrast",
  "correct": 2,
  "title": [
   "Сравнение двух указаний",
   "Compare two directions",
   "Екі нұсқауды салыстыру"
  ],
  "data": [
   "На рисунках страха условно верны 4/10 ответов при свободном просмотре, 8/10 при указании смотреть на глаза и 5/10 при указании смотреть ниже; наборы распределены и порядок уравновешен.",
   "For simulated fear drawings the scores are 4/10 free, 8/10 with eye-directed viewing, and 5/10 with lower-face viewing; sets are assigned across conditions and order counterbalanced.",
   "Қорқыныш суреттерінде шартты дәлдік: еркін қарау 4/10, көз маңына қарау 8/10, төмен қарау 5/10. Сурет топтары бөлініп, жағдайлар реті теңестірілген."
  ],
  "task": [
   "Какое сравнение помогает отделить влияние области глаз от эффекта самой команды смотреть?",
   "What comparison helps separate viewing the eyes from merely receiving a gaze instruction?",
   "Көз маңына қараудың әсерін жалпы қарау нұсқауының әсерінен қай салыстыру ажыратады?"
  ],
  "mechanism": [
   "В обоих направляемых условиях дана команда. Сравнение 8/10 и 5/10 лучше отделяет место взгляда от самого наличия подсказки.",
   "Both directed conditions include an instruction. Comparing 8/10 and 5/10 better isolates gaze location from the mere presence of a prompt.",
   "Екі бағытталған жағдайда да нұсқау бар. 8/10 мен 5/10 салыстыру көзқарас орнын нұсқаудың өз әсерінен жақсырақ ажыратады."
  ],
  "options": [
   [
    "free",
    [
     "8/10 против 4/10 — и считать исключённым эффект команды.",
     "Compare 8/10 to 4/10 and assume instruction itself is ruled out.",
     "8/10 мен 4/10 салыстырып, нұсқау әсері жоқ деу."
    ],
    [
     "Сменились и место взгляда, и наличие указания.",
     "Both gaze region and instruction changed.",
     "Қарау орны да, нұсқау да өзгерді."
    ],
    [
     "Это не изолирует выбор области.",
     "This does not isolate the eye-region contrast.",
     "Бұл аймақ таңдауын оқшауламайды."
    ]
   ],
   [
    "single",
    [
     "Взять только результат 8/10.",
     "Use only the 8/10 result.",
     "Тек 8/10 нәтижесін алу."
    ],
    [
     "Доступен один показатель без альтернативы.",
     "Only one score is available without a comparison.",
     "Салыстырусыз бір ғана көрсеткіш бар."
    ],
    [
     "Для отделения эффекта нужно второе условие.",
     "A second condition is needed to separate the effect.",
     "Әсерді ажырату үшін екінші жағдай қажет."
    ]
   ],
   [
    "directed",
    [
     "Сравнить 8/10 в условии глаз с 5/10 в условии нижней части лица.",
     "Compare 8/10 for eyes with 5/10 for lower-face viewing.",
     "Көз маңындағы 8/10-ды беттің төменгі бөлігіндегі 5/10-мен салыстыру."
    ],
    [
     "Указание есть в обеих пробах, область различается.",
     "Both conditions use an instruction; the region changes.",
     "Екі жағдайда да нұсқау бар, аймақ әртүрлі."
    ],
    [
     "Это более информативный контроль общего эффекта указания.",
     "This better controls for the general instruction effect.",
     "Бұл нұсқаудың жалпы әсерін жақсырақ бақылайды."
    ]
   ]
  ]
 },
 {
  "key": "retest",
  "correct": 0,
  "title": [
   "Практика или дополнительный признак?",
   "Practice or added visual information?",
   "Жаттығу ма, әлде қосымша көру ақпараты ма?"
  ],
  "data": [
   "Предлагается повторить те же лучшие десять рисунков только с указанием на глаза.",
   "A proposed retest uses the same ten easiest drawings only in the eye-directed condition.",
   "Қайта сынаққа тек көз маңы жағдайында сол ең оңай он суретті қолдану ұсынылды."
  ],
  "task": [
   "Как уменьшить влияние запоминания и трудности рисунков?",
   "How can practice and drawing difficulty be reduced as confounds?",
   "Жаттығу мен сурет қиындығының ықпалын қалай азайтамыз?"
  ],
  "mechanism": [
   "Новые сопоставимые наборы с уравновешенным назначением и порядком уменьшают эффекты стимулов и тренировки.",
   "New matched sets with counterbalanced assignment and order reduce stimulus and practice effects.",
   "Сәйкес жаңа топтамалар және теңестірілген бөлу мен рет стимул мен жаттығу әсерін азайтады."
  ],
  "options": [
   [
    "balance",
    [
     "Использовать сопоставимые новые наборы и менять порядок условий.",
     "Use matched new sets and vary condition order.",
     "Сәйкес жаңа топтамаларды қолданып, жағдайлар ретін ауыстыру."
    ],
    [
     "Каждый тип набора появляется в разных условиях.",
     "Each set type occurs across conditions.",
     "Әр топтама түрі әртүрлі жағдайларда кездеседі."
    ],
    [
     "Результат меньше зависит от одного набора или порядка.",
     "Performance is less tied to one set or order.",
     "Нәтиже бір топтамаға немесе ретке азырақ тәуелді."
    ]
   ],
   [
    "repeat",
    [
     "Повторить только самый простой набор.",
     "Repeat only the easiest set.",
     "Тек ең оңай топтаманы қайталау."
    ],
    [
     "Набор и условие меняются вместе.",
     "Set and condition change together.",
     "Топтама мен жағдай бірге өзгереді."
    ],
    [
     "Успех может отражать простоту рисунков.",
     "Higher scores may reflect easier drawings.",
     "Жоғары нәтиже суреттердің жеңілдігінен болуы мүмкін."
    ]
   ],
   [
    "long",
    [
     "Увеличить время просмотра только в условии глаз.",
     "Extend viewing time only in the eye condition.",
     "Тек көз маңы жағдайында қарау уақытын ұзарту."
    ],
    [
     "Одновременно меняется время получения сведений.",
     "Evidence accumulation time also changes.",
     "Ақпарат жинау уақыты да өзгерді."
    ],
    [
     "Время — дополнительное объяснение результата.",
     "Duration becomes an additional explanation.",
     "Уақыт нәтижеге балама түсіндірме болады."
    ]
   ]
  ]
 },
 {
  "key": "features",
  "correct": 1,
  "title": [
   "Доступ к признаку",
   "Access to a visual feature",
   "Белгіге қол жеткізу"
  ],
  "data": [
   "Журнал показывает, что при указании взгляд действительно чаще попадает на глаза. Те же правила ответа сохраняются.",
   "The log shows that the instruction increases fixations on the eyes. Response rules are unchanged.",
   "Журнал нұсқаумен көз маңына фиксациялар жиілегенін көрсетеді. Жауап ережесі өзгермеген."
  ],
  "task": [
   "Что подтверждает такое наблюдение?",
   "What does this observation verify?",
   "Бұл бақылау нені растайды?"
  ],
  "mechanism": [
   "Изменение фиксаций подтверждает, что манипуляция сменила выбор зрительных сведений; наличие других механизмов не исключено.",
   "A fixation shift confirms that the manipulation changed visual sampling; other mechanisms are not excluded.",
   "Фиксация өзгерісі нұсқау көру ақпаратын іріктеуді өзгерткенін растайды; басқа механизмдер жоққа шығарылмайды."
  ],
  "options": [
   [
    "stored",
    [
     "Ошибки означают утрату понятия «страх».",
     "Errors mean the concept of fear was lost.",
     "Қателер «қорқыныш» ұғымы жоғалғанын білдіреді."
    ],
    [
     "После изменения взгляда ответ улучшается.",
     "Performance improves when gaze shifts.",
     "Көзқарас өзгергенде жауап жақсарды."
    ],
    [
     "Не доказана утрата знания категории.",
     "Loss of category knowledge is not established.",
     "Санат туралы білімнің жоғалуы дәлелденбеді."
    ]
   ],
   [
    "sampling",
    [
     "Указание повлияло на выбор информативной области.",
     "The instruction changed sampling of an informative region.",
     "Нұсқау ақпаратты аймақты іріктеуді өзгертті."
    ],
    [
     "Записи взгляда различаются при одной шкале ответа.",
     "Gaze records differ despite the same response scale.",
     "Бір жауап шкаласында көзқарас жазбалары ерекшеленеді."
    ],
    [
     "Это проверка манипуляции, а не диагноз.",
     "This verifies the manipulation, not a diagnosis.",
     "Бұл әдістің әсерін тексеру, диагноз емес."
    ]
   ],
   [
    "eyes",
    [
     "Проверка доказала нормальную работу всех зрительных систем.",
     "The check proves that every visual system is normal.",
     "Тексеру барлық көру жүйесінің қалыптылығын дәлелдеді."
    ],
    [
     "Измерена только фиксация в конкретной задаче.",
     "Only fixation in this task was measured.",
     "Тек осы тапсырмадағы фиксация өлшенді."
    ],
    [
     "Она не характеризует всё зрение.",
     "That cannot characterize all visual function.",
     "Бұл бүкіл көру қызметін сипаттамайды."
    ]
   ]
  ]
 },
 {
  "key": "feeling",
  "correct": 2,
  "title": [
   "Чужое выражение и собственное переживание",
   "Others’ expressions and one’s own feelings",
   "Өзгенің әлпеті және өз сезімі"
  ],
  "data": [
   "Участник называл выражения на рисунках. Самочувствие, пульс и кожная проводимость не регистрировались.",
   "The participant labeled expressions. Feelings, heart rate and skin conductance were not recorded.",
   "Қатысушы суреттегі әлпетті атады. Сезімі, жүрек жиілігі және тері өткізгіштігі тіркелмеген."
  ],
  "task": [
   "Что измерено напрямую?",
   "What was directly measured?",
   "Не тікелей өлшенді?"
  ],
  "mechanism": [
   "Распознавание чужого выражения, субъективное чувство и автономный ответ — разные переменные.",
   "Recognition of another’s expression, subjective feeling and autonomic response are distinct variables.",
   "Өзгенің әлпетін тану, субъективті сезім және автономды жауап — бөлек айнымалылар."
  ],
  "options": [
   [
    "fear",
    [
     "Интенсивность страха самого участника.",
     "Intensity of the participant’s own fear.",
     "Қатысушы қорқынышының күші."
    ],
    [
     "Самооценок в журнале нет.",
     "There are no subjective ratings.",
     "Өзіндік бағалар журналда жоқ."
    ],
    [
     "Выбор категории не является самооценкой.",
     "A category judgment is not a self-report.",
     "Санат таңдау өзіндік баға емес."
    ]
   ],
   [
    "autonomic",
    [
     "Сила автономной реакции.",
     "Strength of an autonomic response.",
     "Автономды жауаптың күші."
    ],
    [
     "Физиологические каналы не записаны.",
     "No physiological channels were recorded.",
     "Физиологиялық арналар жазылмаған."
    ],
    [
     "Без измерения автономный ответ не известен.",
     "The autonomic response is unmeasured.",
     "Автономды жауап өлшенген жоқ."
    ]
   ],
   [
    "label",
    [
     "Точность классификации выражения в условной задаче.",
     "Accuracy of expression classification in the simulated task.",
     "Шартты тапсырмадағы бет әлпетін жіктеу дәлдігі."
    ],
    [
     "Журнал связывает категории ответа и рисунка.",
     "The log links chosen and presented categories.",
     "Журнал жауап санатын сурет санатымен байланыстырады."
    ],
    [
     "Этот результат не переносится автоматически на переживание.",
     "This does not automatically generalize to feelings.",
     "Бұл нәтиже сезімге өздігінен қолданылмайды."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Краткий вывод",
   "A qualified conclusion",
   "Қысқа қорытынды"
  ],
  "data": [
   "Различались указания и распределение фиксаций. Нейровизуализации и клинических записей нет.",
   "Instructions and fixation distributions differed. No imaging or clinical records are available.",
   "Нұсқаулар мен фиксация таралуы әртүрлі. Бейнелеу не клиникалық жазба жоқ."
  ],
  "task": [
   "Какой вывод допустим?",
   "Which conclusion is supported?",
   "Қай қорытынды негізделген?"
  ],
  "mechanism": [
   "Задача поддерживает роль активного отбора информации и не доказывает участнику диагноз, причину или конкретный очаг.",
   "The task supports a role for active sampling and establishes no diagnosis, cause, or lesion site.",
   "Тапсырма ақпаратты белсенді іріктеудің маңызын қолдайды, бірақ диагнозды, себепті немесе ошақты анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Изменение взгляда связано с результатом этой задачи без анатомического вывода.",
     "Gaze changes are linked with performance in this task, without an anatomical inference.",
     "Көзқарас өзгерісі осы тапсырма нәтижесімен байланысты, анатомиялық қорытынды жасалмайды."
    ],
    [
     "Сохранены данные взгляда и ответы.",
     "Both gaze and judgments remain in the conclusion.",
     "Көзқарас пен жауап деректері сақталады."
    ],
    [
     "Вывод не выходит за пределы протокола.",
     "This stays within the protocol.",
     "Қорытынды хаттама шегінен шықпайды."
    ]
   ],
   [
    "site",
    [
     "Локализовано поражение миндалины.",
     "Amygdala damage is localized.",
     "Амигдала зақымы анықталды."
    ],
    [
     "Анатомических данных нет.",
     "No anatomical findings are available.",
     "Анатомиялық дерек жоқ."
    ],
    [
     "Симуляция не заменяет оценку поражения.",
     "Simulation does not assess a lesion.",
     "Симуляция ошақты бағаламайды."
    ]
   ],
   [
    "every",
    [
     "Все эмоции требуют смотреть только на глаза.",
     "Every emotion requires viewing only the eyes.",
     "Барлық эмоцияны тану үшін тек көзге қарау керек."
    ],
    [
     "Проверено конкретное различение на этом наборе.",
     "Only this discrimination and stimulus set were tested.",
     "Осы ажырату мен сурет топтамасы ғана тексерілген."
    ],
    [
     "Нельзя обобщить результат на все выражения и ситуации.",
     "This cannot generalize to every expression and context.",
     "Нәтижені барлық әлпет пен жағдайға жалпылауға болмайды."
    ]
   ]
  ]
 }
];
const opening:T = ["В виртуальной лаборатории участник рассматривает рисунки лиц. Сравните условия предъявления.", "A virtual participant views drawings of faces. Compare the presentation conditions.", "Виртуалды қатысушы бет суреттерін қарайды. Көрсету жағдайларын салыстырыңыз."];
const title:T = ["Где ищут эмоциональный сигнал", "Where emotion cues are sampled", "Эмоция белгісін қайдан іздейміз"];
const note:T = ["Учебная симуляция: участник, результаты и протокол вымышлены. Статья обосновывает принцип, но не описывает эти данные.", "Teaching simulation: the participant, protocol and findings are fictional. The cited article informs the principle but does not report these data.", "Оқу симуляциясы: қатысушы, хаттама және нәтижелер ойдан шығарылған. Мақала жалпы қағиданы негіздейді, бірақ бұл деректерді сипаттамайды."];
const adaptation:T = ["Adolphs и соавт. изучили взгляд и распознавание страха у одного человека с поражением миндалины. Здесь только вымышленные рисунки, пробы и числа; данных о поражении нет.", "Adolphs et al. studied gaze and fear recognition in one person with amygdala damage. All drawings, trials, and values here are fictional; no lesion data are provided.", "Adolphs және әріптестері амигдаласы зақымданған бір адамның көзқарасы мен қорқынышты тануын зерттеді. Мұнда суреттер, сынамалар және сандар ойдан шығарылған; зақым дерегі жоқ."];
const caption:T = ["Выбор зрительной информации может влиять на распознавание выражения. Эти данные не измеряют чувство страха и не локализуют поражение.", "Visual sampling can influence expression recognition. These data neither measure felt fear nor localize a lesion.", "Көру ақпаратын іріктеу бет әлпетін тануға ықпал етуі мүмкін. Бұл деректер қорқыныш сезімін өлшемейді және зақым орнын анықтамайды."];
export function m17R28(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Виртуальный участник","Virtual participant","Виртуалды қатысушы"];
 const profile:T = ["Учебное сравнение условий","Teaching comparison of conditions","Жағдайларды оқу мақсатында салыстыру"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Наставник открывает общую сводку модельных проб независимо от предыдущего выбора.","The mentor provides a common summary of the simulated trials regardless of your previous choice.","Алдыңғы таңдауға қарамастан, тәлімгер шартты сынамалардың ортақ жиынтығын ашады."];
 return {id:m17R28Id,moduleId:17,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"simulation",documented:[],adaptationNote:adaptation[i],citations:[{title:"Adolphs et al. (2005). A mechanism for impaired fear recognition after amygdala damage.",href:"https://pubmed.ncbi.nlm.nih.gov/15635411/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-17-${m17R28Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
