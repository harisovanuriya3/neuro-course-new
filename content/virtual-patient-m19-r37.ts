import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m19R37Id = "itch-with-sensory-loss";
const steps:Step[] = [
 {
  "key": "history",
  "correct": 1,
  "title": [
   "Локальная жалоба после зостера",
   "Regional symptom after shingles",
   "Белдемелі теміреткіден кейінгі жергілікті шағым"
  ],
  "data": [
   "После зостера в области лица пациент испытывал выраженный зуд без описанной постгерпетической невралгии.",
   "After facial shingles, the patient experienced severe itch without reported postherpetic neuralgia.",
   "Бет аймағындағы белдемелі теміреткіден кейін қатты қышу болған, постгерпестік невралгия сипатталмаған."
  ],
  "task": [
   "Какие ощущения важно не объединить?",
   "Which sensations should remain separate?",
   "Қай сезімдерді біріктірмеу керек?"
  ],
  "mechanism": [
   "Зуд и невралгическая боль — различимые симптомы; после одного события они не обязаны возникать вместе.",
   "Itch and neuralgic pain are distinct symptoms and need not co-occur after the same event.",
   "Қышу мен невралгиялық ауырсыну — бөлек белгілер; бір оқиғадан кейін екеуі қатар болуы міндетті емес."
  ],
  "options": [
   [
    "pain",
    [
     "Описать жалобу как тяжёлую невралгическую боль.",
     "Describe it as severe neuralgic pain.",
     "Шағымды ауыр невралгиялық ауырсыну деп сипаттау."
    ],
    [
     "В источнике основная жалоба — зуд.",
     "The report identifies itch as the main symptom.",
     "Мақаладағы негізгі шағым — қышу."
    ],
    [
     "Невралгическая боль не описана.",
     "Neuralgic pain was not reported.",
     "Невралгиялық ауырсыну сипатталмаған."
    ]
   ],
   [
    "itch",
    [
     "Отдельно указать зуд и отсутствие описанной невралгии.",
     "Document itch separately from the absence of reported neuralgia.",
     "Қышу мен сипатталмаған невралгияны бөлек көрсету."
    ],
    [
     "Так сохранены оба факта истории.",
     "This preserves both history findings.",
     "Тарихтың екі дерегі де сақталды."
    ],
    [
     "Это не утверждает, что боль не измерялась ни в одном условии.",
     "It does not imply pain was unmeasurable in any condition.",
     "Бұл еш жағдайда ауырсыну өлшенбеді дегенді білдірмейді."
    ]
   ],
   [
    "none",
    [
     "Не регистрировать зуд, если нет невралгии.",
     "Do not record itch when neuralgia is absent.",
     "Невралгия болмаса, қышуды тіркемеу."
    ],
    [
     "Вычеркнута основная жалоба пациента.",
     "The patient’s main complaint is omitted.",
     "Пациенттің негізгі шағымы алынып тасталады."
    ],
    [
     "Отсутствие боли не отменяет зуд.",
     "No neuralgia does not negate itch.",
     "Невралгия жоқтығы қышуды терістемейді."
    ]
   ]
  ]
 },
 {
  "key": "coexist",
  "correct": 2,
  "title": [
   "Сосуществование положительного и отрицательного признаков",
   "Positive and negative findings together",
   "Оң және теріс белгілер қатар"
  ],
  "data": [
   "В зудящей зоне потеря эпидермальной иннервации оценена примерно в 96%; количественная оценка показала выраженное нарушение большинства других сенсорных функций.",
   "The itchy area showed about 96% loss of epidermal innervation; quantitative sensory findings showed severe impairment of most other modalities.",
   "Қышыған аймақта эпидермис жүйкеленуі шамамен 96% азайған; сандық сезім бағалауы басқа модальдіктердің көбі айқын төмендегенін көрсетті."
  ],
  "task": [
   "Что особенно важно в сочетании с жалобой?",
   "What is important about the combined findings?",
   "Шағыммен қатар қай жайт маңызды?"
  ],
  "mechanism": [
   "Интенсивный зуд совместим с уменьшением периферического входа. Его ощущаемая тяжесть не является подсчётом сохранённых нервных окончаний.",
   "Intense itch can coexist with reduced peripheral input. Reported severity is not a count of surviving endings.",
   "Қатты қышу шеткі кірістің азаюымен қатар жүруі мүмкін. Сезім күші сақталған жүйке ұштарының санына тең емес."
  ],
  "options": [
   [
    "intact",
    [
     "Зуд доказывает нормальную иннервацию.",
     "Itch proves normal innervation.",
     "Қышу жүйкеленудің қалыптылығын дәлелдейді."
    ],
    [
     "Морфологическая запись показала выраженную потерю.",
     "Structural evidence showed marked loss.",
     "Құрылым дерегі айқын жоғалуды көрсетті."
    ],
    [
     "Субъективная интенсивность не измеряет строение.",
     "Subjective severity does not measure anatomy.",
     "Сезім қарқыны анатомияны өлшемейді."
    ]
   ],
   [
    "nosensation",
    [
     "Потеря волокон означает отсутствие любых ощущений.",
     "Fiber loss means absence of every sensation.",
     "Талшық жоғалса барлық сезім жоқ."
    ],
    [
     "Сильный зуд сохранялся.",
     "Severe itch persisted.",
     "Қатты қышу сақталған."
    ],
    [
     "Дефицит неодинаков для всех ощущений.",
     "The deficit is not uniform across sensations.",
     "Сезімдердің бәрі бірдей төмендемеген."
    ]
   ],
   [
    "coexist",
    [
     "Положительный симптом сохранялся при выраженной утрате части сенсорного входа.",
     "A positive symptom persisted despite major loss of some sensory input.",
     "Сезім кірісінің елеулі жоғалуына қарамастан оң белгі сақталған."
    ],
    [
     "Объединены жалоба, чувствительность и структурная находка.",
     "Symptom, sensory profile and structural finding are kept together.",
     "Шағым, сезімталдық бейіні және құрылымдық дерек бірге берілген."
    ],
    [
     "Один показатель не отменяет другой.",
     "The findings do not cancel one another.",
     "Бір нәтиже екіншісін жоққа шығармайды."
    ]
   ]
  ]
 },
 {
  "key": "region",
  "correct": 0,
  "title": [
   "Что сравнивали у одного человека?",
   "What was compared within this person?",
   "Бір адамда нелер салыстырылған?"
  ],
  "data": [
   "Исследователи сопоставили сенсорные и морфологические данные зудящей и незудящей области кожи головы у одного пациента.",
   "Investigators compared sensory and structural findings from itchy and non-itchy scalp in the same patient.",
   "Зерттеушілер бір пациенттің қышыған және қышымаған бас тері аймақтарының сезім және құрылым деректерін салыстырған."
  ],
  "task": [
   "Что даёт незудящая область как сравнение?",
   "What does the non-itchy area contribute as a comparison?",
   "Қышымаған аймақ салыстыруға не береді?"
  ],
  "mechanism": [
   "Внутрииндивидуальное сравнение уменьшает влияние различий между людьми, но не устраняет все различия между областями кожи.",
   "Within-person comparison reduces between-person variation without eliminating all differences across skin regions.",
   "Бір адам ішіндегі салыстыру адамдар арасындағы айырманы азайтады, бірақ тері аймақтарының барлық айырмасын жоймайды."
  ],
  "options": [
   [
    "local",
    [
     "Местный ориентир внутри одного пациента.",
     "A reference region within the same person.",
     "Бір пациент ішіндегі жергілікті салыстыру аймағы."
    ],
    [
     "Обе выборки принадлежат одному человеку.",
     "Both sampled regions belong to one person.",
     "Екі аймақ бір адамға тиесілі."
    ],
    [
     "Это позволяет сопоставить региональные находки.",
     "It permits comparison of regional findings.",
     "Бұл аймақтық нәтижелерді салыстыруға мүмкіндік береді."
    ]
   ],
   [
    "cohort",
    [
     "Это большая независимая контрольная группа.",
     "It is a large independent control group.",
     "Бұл үлкен тәуелсіз бақылау тобы."
    ],
    [
     "В статье один описанный человек.",
     "One person is represented.",
     "Мақалада бір адам сипатталған."
    ],
    [
     "Внутренний ориентир не равен когорте.",
     "A within-person comparison is not a cohort.",
     "Бір адам ішіндегі салыстыру когорта емес."
    ]
   ],
   [
    "causal",
    [
     "Это само по себе доказывает причинность связи.",
     "It proves the relationship is causal.",
     "Бұл байланыс себебін өзі дәлелдейді."
    ],
    [
     "Области наблюдали, не изолировали механизм.",
     "Regions were observed, not manipulated to isolate a mechanism.",
     "Аймақтар бақыланған, механизм бөлек өзгертілмеген."
    ],
    [
     "Контраст не равен эксперименту причинности.",
     "A contrast is not proof of causality.",
     "Салыстыру себепті дәлел емес."
    ]
   ]
  ]
 },
 {
  "key": "metric",
  "correct": 1,
  "title": [
   "Что означает 96%?",
   "What does 96% mean?",
   "96% нені білдіреді?"
  ],
  "data": [
   "В публикации число относится к эпидермальным нервным окончаниям в зоне зуда. Это не оценка интенсивности жалобы.",
   "The value refers to epidermal nerve endings in the itchy region, not to itch intensity.",
   "Сан қышыған аймақтағы эпидермис жүйке ұштарына қатысты, қышу қарқынына емес."
  ],
  "task": [
   "Как правильно процитировать величину?",
   "How should the value be stated?",
   "Мәнді қалай дұрыс көрсету керек?"
  ],
  "mechanism": [
   "Морфологический подсчёт не определяет долю утраченных ощущений или силу субъективного зуда.",
   "A structural count does not measure the fraction of lost sensations or reported itch severity.",
   "Құрылымдық санақ жоғалған сезім үлесін не қышу күшін анықтамайды."
  ],
  "options": [
   [
    "percentitch",
    [
     "Зуд уменьшился на 96%.",
     "Itch decreased by 96%.",
     "Қышу 96%-ға азайды."
    ],
    [
     "Жалоба оставалась выраженной.",
     "Itch remained intense.",
     "Қышу айқын сақталған."
    ],
    [
     "Число относится к волокнам, не жалобе.",
     "The percentage refers to innervation, not symptom intensity.",
     "Пайыз шағымға емес, жүйкеленуге қатысты."
    ]
   ],
   [
    "nerves",
    [
     "В этой области описана примерно 96% потеря эпидермальной иннервации.",
     "Approximately 96% loss of epidermal innervation was reported locally.",
     "Осы аймақта эпидермис жүйкеленуінің шамамен 96%-ға азаюы сипатталған."
    ],
    [
     "Указаны объект измерения и область.",
     "The measured property and region are stated.",
     "Өлшенген қасиет пен аймақ көрсетілген."
    ],
    [
     "Цифра не переносится на весь организм.",
     "The value does not generalize to the whole body.",
     "Мән бүкіл денеге таратылмайды."
    ]
   ],
   [
    "allnerves",
    [
     "Потеряно 96% всех нервных волокон тела.",
     "96% of all nerve fibers in the body were lost.",
     "Денедегі барлық талшықтың 96%-ы жоғалған."
    ],
    [
     "Оценка была локальной и эпидермальной.",
     "The estimate was local and epidermal.",
     "Бағалау жергілікті және эпидермиске қатысты."
    ],
    [
     "Такое обобщение не поддержано.",
     "That generalization is unsupported.",
     "Мұндай жалпылау негізсіз."
    ]
   ]
  ]
 },
 {
  "key": "mechanism",
  "correct": 2,
  "title": [
   "Какая гипотеза проверена?",
   "Which mechanism was verified?",
   "Қай механизм тексерілген?"
  ],
  "data": [
   "Авторы обсуждали усиление активности после потери входа, вклад сохранившихся соседних волокон и изменение баланса возбуждения и торможения.",
   "The authors considered increased activity after input loss, contributions of spared neighboring fibers, and altered excitation–inhibition balance.",
   "Авторлар кіріс жоғалғаннан кейін белсенділік өсуін, сақталған көрші талшықтар үлесін және қозу мен тежелу балансының өзгеруін талқылаған."
  ],
  "task": [
   "Что из этого установлено как единственный механизм?",
   "Which of these was established as the sole mechanism?",
   "Осының қайсысы жалғыз механизм деп анықталған?"
  ],
  "mechanism": [
   "Такие гипотезы следует отделять от прямого наблюдения потери волокон и наличия зуда. Одного случая недостаточно, чтобы выбрать объяснение.",
   "These hypotheses are separate from the observed fiber loss and itch. One case cannot identify a unique explanation.",
   "Бұл болжамдар талшық жоғалуы мен қышу бақылауынан бөлек. Бір жағдай жалғыз түсіндірмені анықтамайды."
  ],
  "options": [
   [
    "central",
    [
     "Прямо измерена возросшая активность центральных нейронов.",
     "Increased central neuronal firing was directly measured.",
     "Орталық нейрон белсенділігінің өсуі тікелей өлшенген."
    ],
    [
     "Такой записи нейронов нет.",
     "No such central recording is supplied.",
     "Мұндай орталық жазба жоқ."
    ],
    [
     "Это возможная причина, не измеренный факт.",
     "It is a possible mechanism, not a measured fact.",
     "Бұл ықтимал механизм, өлшенген факт емес."
    ]
   ],
   [
    "neighbor",
    [
     "Сохранившиеся соседние волокна доказанно являются единственным источником.",
     "Spared neighboring fibers are the proven sole source.",
     "Сақталған көрші талшықтар жалғыз көз екені дәлелденген."
    ],
    [
     "Их вклад обсуждается как способность объяснить наблюдение.",
     "Their contribution is discussed as a possibility.",
     "Олардың үлесі мүмкіндік ретінде талқыланған."
    ],
    [
     "Не доказано исключение других путей.",
     "Other pathways were not ruled out.",
     "Басқа жолдар жоққа шығарылмаған."
    ]
   ],
   [
    "uncertain",
    [
     "Ни один; установлено сочетание деафферентации и зуда, а механизмы предложены.",
     "None: deafferentation and itch were observed; several mechanisms were proposed.",
     "Ешқайсысы; деафферентация мен қышу байқалған, бірнеше механизм ұсынылған."
    ],
    [
     "Гипотезы сохранены без превращения в результаты.",
     "Hypotheses are not reported as findings.",
     "Болжамдар нәтиже ретінде берілген жоқ."
    ],
    [
     "Разделены измерение и толкование.",
     "Measurement and interpretation are separate.",
     "Өлшеу мен түсіндіру бөлек."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Итог одного случая",
   "One-case conclusion",
   "Бір жағдай қорытындысы"
  ],
  "data": [
   "В статье описана одна история постгерпетического зуда, с сенсорными и местными морфологическими данными.",
   "The paper describes one history of postherpetic itch with sensory and local structural findings.",
   "Мақала сезім және жергілікті құрылым деректері бар бір постгерпестік қышу жағдайын сипаттайды."
  ],
  "task": [
   "Какая запись достаточно точна?",
   "Which chart wording is accurate?",
   "Қай карта тұжырымы дәл?"
  ],
  "mechanism": [
   "Одна история демонстрирует возможность сильного зуда при потере части сенсорного входа, но не частоту и не универсальную причину.",
   "One case shows that severe itch can coexist with loss of sensory input, without establishing frequency or a universal cause.",
   "Бір жағдай қатты қышу сезім кірісінің азаюымен қатар болатынын көрсетеді, бірақ жиілікті не әмбебап себепті анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "У этого пациента сильный зуд сочетался с локальной потерей иннервации; механизм оставался открытым.",
     "In this patient intense itch coexisted with local loss of innervation; the mechanism remained uncertain.",
     "Осы пациентте қатты қышу жергілікті жүйкелену жоғалуымен қатар, механизм белгісіз қалды."
    ],
    [
     "Сохранены наблюдение и неопределённость.",
     "Both observation and uncertainty are preserved.",
     "Бақылау мен белгісіздік сақталған."
    ],
    [
     "Итог не переносится на все случаи зуда.",
     "The conclusion does not extend to every itch case.",
     "Қорытынды барлық қышу жағдайына таратылмайды."
    ]
   ],
   [
    "every",
    [
     "Каждый зуд означает сильную деафферентацию.",
     "Every itch indicates severe deafferentation.",
     "Кез келген қышу айқын деафферентацияны білдіреді."
    ],
    [
     "Другие причины в этом случае не сравнивались как популяция.",
     "Other causes were not compared across a population.",
     "Өзге себептер популяцияда салыстырылмаған."
    ],
    [
     "Случай не устанавливает правило для всех.",
     "One case does not establish a universal rule.",
     "Бір жағдай жалпы ережені анықтамайды."
    ]
   ],
   [
    "treat",
    [
     "Запись определяет конкретное лечение.",
     "The report determines a specific treatment.",
     "Жазба нақты емді анықтайды."
    ],
    [
     "Представлен клинический механизм и сравнение, не терапевтический тест.",
     "The report concerns observations, not a treatment comparison.",
     "Мақала бақылауды сипаттайды, емді салыстырмайды."
    ],
    [
     "Из механизма нельзя вывести назначение.",
     "Mechanistic observations do not determine treatment.",
     "Механизм бақылауынан ем тағайындалмайды."
    ]
   ]
  ]
 }
];
const opening:T = ["После перенесённого опоясывающего лишая один пациент сообщил о сильном зуде в ранее поражённой области. Сопоставьте жалобу с опубликованными сенсорными находками.", "After shingles, one patient reported intense itching in the previously affected region. Compare the complaint with documented sensory findings.", "Белдемелі теміреткіден кейін бір пациент бұрын зақымданған аймақтың қатты қышуын айтқан. Шағымды жарияланған сезім деректерімен салыстырыңыз."];
const title:T = ["Зуд и ослабленное ощущение", "Itch and reduced sensation", "Қышу және сезімталдықтың төмендеуі"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Один случай по статье Oaklander и соавт.; биографические данные, изображения, подробности повреждения и способы проведения обследования опущены.", "One case from Oaklander and colleagues; biographical data, images, injury details and examination procedures are omitted.", "Oaklander және әріптестерінің бір жағдайы; өмірбаян, суреттер, жарақаттың егжей-тегжейі және тексеру тәсілдері берілмейді."];
const caption:T = ["В этом случае сильная положительная сенсация сопровождала утрату части периферического входа. Данные не выбирают единственный нейронный механизм.", "In this case, a strong positive sensation coexisted with loss of peripheral input. The findings do not isolate a unique neural mechanism.", "Осы жағдайда айқын оң сезім шеткі кірістің азаюымен қатар жүрді. Деректер жалғыз нейрондық механизмді анықтамайды."];
export function m19R37(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m19R37Id,moduleId:19,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Oaklander, Cohen & Raju (2002). Intractable postherpetic itch and cutaneous deafferentation after facial shingles.",href:"https://pubmed.ncbi.nlm.nih.gov/11932056/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-19-${m19R37Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
