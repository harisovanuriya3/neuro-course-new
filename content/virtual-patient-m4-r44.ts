import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m4R44Id = "vp42plus-m04-03";
const meta = {
 "title": [
  "Первые шаги самые трудные",
  "The first steps are hardest",
  "Алғашқы қадамдар ең қиын"
 ],
 "opening": [
  "У 32-летней пациентки с детства нарастала мышечная скованность. Особенно трудно начать движение после покоя.",
  "A published case describes a 32-year-old woman with gradually increasing muscle stiffness since childhood. Starting movement after rest is especially difficult.",
  "Жарияланған жағдайдағы 32 жастағы әйелдің бала кезінен бұлшықеті біртіндеп сірескен. Тыныштықтан кейін қимылды бастау әсіресе қиын."
 ],
 "profile": [
  "Опубликованный случай: женщина, 32 года",
  "Published case: 32-year-old woman",
  "Жарияланған жағдай: 32 жастағы әйел"
 ],
 "summary": [
  "При дисфункции ClC-1 мышечная мембрана хуже стабилизируется после сокращений. Клеточные данные поддерживают механизм, но не измеряют индивидуальную функцию напрямую.",
  "With ClC-1 dysfunction, the muscle membrane is less electrically stable after contractions. Cell findings support the mechanism without measuring the patient’s fibers directly.",
  "ClC-1 бұзылса, жиырылудан кейін бұлшықет мембранасы электрлік тұрғыда нашар тұрақтанады. Жасуша деректері механизмді қолдайды, бірақ пациент талшығын тікелей өлшемейді."
 ],
 "documented": [
  [
   "Начало симптомов в детстве и прогрессирование скованности.",
   "Childhood onset with increasing stiffness over time.",
   "Балалық шақта басталып, сіресу біртіндеп күшейген."
  ],
  [
   "Лёгкое движение уменьшало симптомы; холод и покой усиливали.",
   "Mild exercise eased symptoms; cold and rest made them worse.",
   "Жеңіл қозғалыс белгіні азайтқан; суық пен тыныштық күшейткен."
  ],
  [
   "В CLCN1 обнаружены варианты p.Phe167Leu и p.Val536Leu.",
   "Two CLCN1 variants, p.Phe167Leu and p.Val536Leu, were identified.",
   "CLCN1 генінде p.Phe167Leu және p.Val536Leu нұсқалары табылған."
  ]
 ],
 "adaptation": [
  "Адаптация описанного случая: стадии и вопросы добавлены для обучения.",
  "Adapted from the published case; stages and questions are teaching additions.",
  "Жарияланған жағдайға бейімделген; кезеңдер мен сұрақтар оқу үшін қосылған."
 ],
 "note": [
  "Клинический разбор, не рекомендация для лечения.",
  "Educational clinical reasoning, not treatment advice.",
  "Оқу мақсатындағы клиникалық талдау; емдеу жөніндегі кеңес емес."
 ],
 "hint": [
  "Сопоставьте жалобу с результатом этого обследования.",
  "Compare the complaint with this examination result.",
  "Шағымды осы тексеру нәтижесімен салыстырыңыз."
 ],
 "citation": "Lucchiari et al. (2013), Clinical evaluation and cellular electrophysiology of a recessive CLCN1 patient. J Physiol Pharmacol 64(5):669–678",
 "href": "https://pubmed.ncbi.nlm.nih.gov/24304580/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Начало движения",
   "Starting to move",
   "Қимылдың басталуы"
  ],
  "situation": [
   "Авторы проследили историю с детского возраста.",
   "The authors traced the history back to childhood.",
   "Авторлар анамнезді балалық шақтан бастап қарастырды."
  ],
  "newData": [
   "Генерализованная скованность и спазмы особенно затрагивали ноги.",
   "Generalized stiffness and cramps particularly affected the legs.",
   "Жалпы сіресу мен түйілу әсіресе аяққа әсер еткен."
  ],
  "task": [
   "Какой признак важно записать отдельно от слабости?",
   "Which symptom should be documented separately from weakness?",
   "Әлсіздіктен бөлек қай белгіні жазу керек?"
  ],
  "mechanism": [
   "Трудность расслабления после сокращения — другой феномен, чем снижение способности сокращаться.",
   "Difficulty relaxing after contraction differs from inability to generate force.",
   "Жиырылудан кейін босаңсу қиындығы күш тудыру қабілетінің төмендеуінен бөлек."
  ],
  "options": [
   [
    "b",
    [
     "Внезапный эпизод односторонней слабости",
     "Sudden unilateral weakness",
     "Кенет біржақты әлсіздік"
    ],
    [
     "История описывает хроническое и более распространённое нарушение.",
     "The history is chronic and more widespread.",
     "Анамнез созылмалы және кеңірек бұзылысты көрсетеді."
    ],
    [
     "Что отличает этот вариант: История описывает хроническое и более распространённое нарушение.",
     "What distinguishes this choice: The history is chronic and more widespread.",
     "Бұл нұсқаның айырмасы: Анамнез созылмалы және кеңірек бұзылысты көрсетеді."
    ]
   ],
   [
    "a",
    [
     "Скованность, связанная с началом движения",
     "Stiffness linked to movement initiation",
     "Қимыл басталуына байланысты сіресу"
    ],
    [
     "Генерализованная скованность и спазмы особенно затрагивали ноги.",
     "Generalized stiffness and cramps particularly affected the legs.",
     "Жалпы сіресу мен түйілу әсіресе аяққа әсер еткен."
    ],
    [
     "Трудность расслабления после сокращения — другой феномен, чем снижение способности сокращаться.",
     "Difficulty relaxing after contraction differs from inability to generate force.",
     "Жиырылудан кейін босаңсу қиындығы күш тудыру қабілетінің төмендеуінен бөлек."
    ]
   ],
   [
    "c",
    [
     "Изолированная утрата слуха",
     "Isolated hearing loss",
     "Естудің оқшау жоғалуы"
    ],
    [
     "В карте описаны мышечные симптомы.",
     "The report describes muscle symptoms.",
     "Мақала бұлшықет белгілерін сипаттайды."
    ],
    [
     "Что отличает этот вариант: В карте описаны мышечные симптомы.",
     "What distinguishes this choice: The report describes muscle symptoms.",
     "Бұл нұсқаның айырмасы: Мақала бұлшықет белгілерін сипаттайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Разминка",
   "Warm-up",
   "Қыздыру"
  ],
  "situation": [
   "В истории указаны условия ухудшения и облегчения.",
   "The record notes provoking and relieving conditions.",
   "Картада белгі күшейіп, жеңілдейтін жағдайлар көрсетілген."
  ],
  "newData": [
   "Покой и холод усиливали скованность, лёгкое движение уменьшало симптомы.",
   "Rest and cold worsened stiffness; mild activity provided relief.",
   "Тыныштық пен суық сіресуді күшейткен, жеңіл қимыл азайтқан."
  ],
  "task": [
   "Какой временной феномен иллюстрирует облегчение?",
   "What temporal phenomenon does this improvement illustrate?",
   "Жеңілдеу уақытқа байланысты қандай құбылысты көрсетеді?"
  ],
  "mechanism": [
   "При феномене разминки повторная активность уменьшает исходную скованность.",
   "In the warm-up phenomenon, subsequent activity reduces initial stiffness.",
   "Қыздыру құбылысында кейінгі қозғалыс бастапқы сіресуді азайтады."
  ],
  "options": [
   [
    "c",
    [
     "Полная независимость от покоя",
     "Complete independence from rest",
     "Тыныштыққа толық тәуелсіздік"
    ],
    [
     "Покой ухудшал симптомы.",
     "Rest made symptoms worse.",
     "Тыныштық белгіні күшейткен."
    ],
    [
     "Что отличает этот вариант: Покой ухудшал симптомы.",
     "What distinguishes this choice: Rest made symptoms worse.",
     "Бұл нұсқаның айырмасы: Тыныштық белгіні күшейткен."
    ]
   ],
   [
    "b",
    [
     "Парадоксальное усиление при каждом движении",
     "Paradoxical worsening with every movement",
     "Әр қимылда парадокстық күшею"
    ],
    [
     "В этой истории движение облегчало симптомы.",
     "Activity eased symptoms in this case.",
     "Бұл жағдайда қозғалыс белгіні жеңілдеткен."
    ],
    [
     "Что отличает этот вариант: В этой истории движение облегчало симптомы.",
     "What distinguishes this choice: Activity eased symptoms in this case.",
     "Бұл нұсқаның айырмасы: Бұл жағдайда қозғалыс белгіні жеңілдеткен."
    ]
   ],
   [
    "a",
    [
     "Феномен разминки при активности",
     "Warm-up with activity",
     "Қимыл кезіндегі қыздыру құбылысы"
    ],
    [
     "Покой и холод усиливали скованность, лёгкое движение уменьшало симптомы.",
     "Rest and cold worsened stiffness; mild activity provided relief.",
     "Тыныштық пен суық сіресуді күшейткен, жеңіл қимыл азайтқан."
    ],
    [
     "При феномене разминки повторная активность уменьшает исходную скованность.",
     "In the warm-up phenomenon, subsequent activity reduces initial stiffness.",
     "Қыздыру құбылысында кейінгі қозғалыс бастапқы сіресуді азайтады."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "local",
  "title": [
   "Генетическое наблюдение",
   "Genetic observation",
   "Генетикалық дерек"
  ],
  "situation": [
   "В отчёте названы два варианта канала.",
   "Two channel variants are reported.",
   "Мақалада арнаның екі нұсқасы аталады."
  ],
  "newData": [
   "Обнаружены p.Phe167Leu и p.Val536Leu в гене CLCN1.",
   "p.Phe167Leu and p.Val536Leu were found in CLCN1.",
   "CLCN1 генінде p.Phe167Leu және p.Val536Leu табылды."
  ],
  "task": [
   "Какой мембранный ток относится к этому каналу?",
   "Which membrane current does this channel carry?",
   "Бұл арна қай мембраналық токты өткізеді?"
  ],
  "mechanism": [
   "ClC-1 обеспечивает значительную часть хлоридной проводимости скелетной мышцы.",
   "ClC-1 provides a major fraction of skeletal muscle chloride conductance.",
   "ClC-1 қаңқа бұлшықетіндегі хлоридтік өткізгіштіктің елеулі бөлігін береді."
  ],
  "options": [
   [
    "a",
    [
     "Ток хлорида через ClC-1",
     "Chloride current through ClC-1",
     "ClC-1 арқылы хлорид тогы"
    ],
    [
     "Обнаружены p.Phe167Leu и p.Val536Leu в гене CLCN1.",
     "p.Phe167Leu and p.Val536Leu were found in CLCN1.",
     "CLCN1 генінде p.Phe167Leu және p.Val536Leu табылды."
    ],
    [
     "ClC-1 обеспечивает значительную часть хлоридной проводимости скелетной мышцы.",
     "ClC-1 provides a major fraction of skeletal muscle chloride conductance.",
     "ClC-1 қаңқа бұлшықетіндегі хлоридтік өткізгіштіктің елеулі бөлігін береді."
    ]
   ],
   [
    "c",
    [
     "Выделение ацетилхолина из моторного окончания",
     "Motor terminal release of acetylcholine",
     "Қимыл ұшынан ацетилхолин бөлінуі"
    ],
    [
     "Это синаптический процесс, а не ток ClC-1.",
     "That is a synaptic process, not a ClC-1 current.",
     "Бұл ClC-1 тогы емес, синапстық үдеріс."
    ],
    [
     "Что отличает этот вариант: Это синаптический процесс, а не ток ClC-1.",
     "What distinguishes this choice: That is a synaptic process, not a ClC-1 current.",
     "Бұл нұсқаның айырмасы: Бұл ClC-1 тогы емес, синапстық үдеріс."
    ]
   ],
   [
    "b",
    [
     "Только быстрый натриевый ток через NaV1.4",
     "Only fast sodium current through NaV1.4",
     "Тек NaV1.4 арқылы жылдам натрий тогы"
    ],
    [
     "Этот ток проходит через другой белок.",
     "That current passes through a different protein.",
     "Бұл ток басқа ақуыз арқылы өтеді."
    ],
    [
     "Что отличает этот вариант: Этот ток проходит через другой белок.",
     "What distinguishes this choice: That current passes through a different protein.",
     "Бұл нұсқаның айырмасы: Бұл ток басқа ақуыз арқылы өтеді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "compare",
  "title": [
   "Потенциалы активации",
   "Activation voltage dependence",
   "Активация потенциалы"
  ],
  "situation": [
   "В клеточном опыте сравнили исследованные варианты и обычный канал.",
   "The cell experiment compared the variants with the reference channel.",
   "Жасуша тәжірибесінде нұсқалар мен қалыпты арна салыстырылды."
  ],
  "newData": [
   "Для обоих вариантов авторы описали изменения воротной кинетики, более выраженные у p.Val536Leu.",
   "The authors described altered gating in both variants, with more marked changes for p.Val536Leu.",
   "Авторлар екі нұсқаның қақпа қызметі өзгергенін, p.Val536Leu нұсқасында өзгеріс айқынырақ болғанын көрсетті."
  ],
  "task": [
   "Как читать различие силы эффектов?",
   "How should this difference in effect size be read?",
   "Әсер көлемінің айырмасы қалай түсіндіріледі?"
  ],
  "mechanism": [
   "Молекулярные варианты одного канала могут неодинаково менять вероятность открытия и его динамику.",
   "Variants of the same channel can affect opening probability and timing to different extents.",
   "Бір арна нұсқалары ашылу ықтималдығы мен уақытын әртүрлі өзгерте алады."
  ],
  "options": [
   [
    "c",
    [
     "Кривая относится только к сердечным клеткам пациента",
     "The curves directly record the patient's heart cells",
     "Қисық пациент жүрек жасушасынан тікелей алынған"
    ],
    [
     "Авторы изучали выраженные в клеточной модели каналы.",
     "The authors studied channels in an expression model.",
     "Авторлар жасушалық модельдегі арналарды зерттеген."
    ],
    [
     "Что отличает этот вариант: Авторы изучали выраженные в клеточной модели каналы.",
     "What distinguishes this choice: The authors studied channels in an expression model.",
     "Бұл нұсқаның айырмасы: Авторлар жасушалық модельдегі арналарды зерттеген."
    ]
   ],
   [
    "a",
    [
     "Эффекты вариантов на открывание не обязаны быть одинаковыми",
     "Variants can have unequal gating effects",
     "Нұсқалардың арна ашылуына әсері әртүрлі болуы мүмкін"
    ],
    [
     "Для обоих вариантов авторы описали изменения воротной кинетики, более выраженные у p.Val536Leu.",
     "The authors described altered gating in both variants, with more marked changes for p.Val536Leu.",
     "Авторлар екі нұсқаның қақпа қызметі өзгергенін, p.Val536Leu нұсқасында өзгеріс айқынырақ болғанын көрсетті."
    ],
    [
     "Молекулярные варианты одного канала могут неодинаково менять вероятность открытия и его динамику.",
     "Variants of the same channel can affect opening probability and timing to different extents.",
     "Бір арна нұсқалары ашылу ықтималдығы мен уақытын әртүрлі өзгерте алады."
    ]
   ],
   [
    "b",
    [
     "Оба варианта полностью убирают всякий ток",
     "Both variants abolish all current",
     "Екі нұсқа да бүкіл токты жояды"
    ],
    [
     "В клеточном опыте токи зарегистрированы.",
     "Currents were recorded in the cell experiment.",
     "Жасуша тәжірибесінде ток тіркелген."
    ],
    [
     "Что отличает этот вариант: В клеточном опыте токи зарегистрированы.",
     "What distinguishes this choice: Currents were recorded in the cell experiment.",
     "Бұл нұсқаның айырмасы: Жасуша тәжірибесінде ток тіркелген."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Зачем нужна хлоридная проводимость",
   "Role of chloride conductance",
   "Хлорид өткізгіштігінің рөлі"
  ],
  "situation": [
   "Обсуждают, почему после сокращения появляются лишние разряды.",
   "The tutor discusses why extra discharges can follow a contraction.",
   "Оқытушы жиырылудан кейін қосымша разряд неге пайда болатынын талқылайды."
  ],
  "newData": [
   "Генетические и клеточные данные согласуются с ухудшением электрической стабилизации мембраны.",
   "Genetic and cell findings fit reduced electrical stability of the membrane.",
   "Генетика мен жасуша деректері мембрананың электрлік тұрақтылығы азаюына сай."
  ],
  "task": [
   "Как снижение стабилизации связано со скованностью?",
   "How can reduced electrical stability lead to stiffness?",
   "Электрлі тұрақтылықтың азаюы сіресуге қалай әкеледі?"
  ],
  "mechanism": [
   "Когда хлоридная проводимость хуже ограничивает колебания потенциала, волокно легче даёт повторные разряды.",
   "If chloride conductance dampens voltage changes less effectively, fibers more readily discharge again.",
   "Хлорид өткізгіштігі потенциал ауытқуын әлсіз тежесе, талшық оңай қайта разряд береді."
  ],
  "options": [
   [
    "a",
    [
     "Повторные разряды мешают быстрому расслаблению",
     "Repeat discharges delay relaxation",
     "Қайталама разрядтар босаңсуды кешіктіреді"
    ],
    [
     "Генетические и клеточные данные согласуются с ухудшением электрической стабилизации мембраны.",
     "Genetic and cell findings fit reduced electrical stability of the membrane.",
     "Генетика мен жасуша деректері мембрананың электрлік тұрақтылығы азаюына сай."
    ],
    [
     "Когда хлоридная проводимость хуже ограничивает колебания потенциала, волокно легче даёт повторные разряды.",
     "If chloride conductance dampens voltage changes less effectively, fibers more readily discharge again.",
     "Хлорид өткізгіштігі потенциал ауытқуын әлсіз тежесе, талшық оңай қайта разряд береді."
    ]
   ],
   [
    "b",
    [
     "Мышечное расслабление требует полного удаления мембраны",
     "Relaxation requires removal of the membrane",
     "Босаңсу үшін мембрана түгел жойылуы керек"
    ],
    [
     "Меняется работа сохранённой мембраны.",
     "Function changes in an intact membrane.",
     "Сақталған мембрананың қызметі өзгереді."
    ],
    [
     "Что отличает этот вариант: Меняется работа сохранённой мембраны.",
     "What distinguishes this choice: Function changes in an intact membrane.",
     "Бұл нұсқаның айырмасы: Сақталған мембрананың қызметі өзгереді."
    ]
   ],
   [
    "c",
    [
     "Ослабление хлоридного тока измеряет эмоции пациента",
     "Reduced chloride current measures the patient's emotions",
     "Хлорид тогының азаюы эмоцияны өлшейді"
    ],
    [
     "Клеточная запись характеризует канал.",
     "The cell recording characterizes the channel.",
     "Жасушалық жазба арнаны сипаттайды."
    ],
    [
     "Что отличает этот вариант: Клеточная запись характеризует канал.",
     "What distinguishes this choice: The cell recording characterizes the channel.",
     "Бұл нұсқаның айырмасы: Жасушалық жазба арнаны сипаттайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "synthesis",
  "title": [
   "Что измерено непосредственно",
   "What was measured directly",
   "Тікелей не өлшенді"
  ],
  "situation": [
   "В выводе разделяют жалобу, генетическое наблюдение и клеточную запись.",
   "The conclusion separates symptoms, genetic findings and recordings from cells.",
   "Қорытындыда шағым, генетикалық дерек және жасуша жазбасы бөлінеді."
  ],
  "newData": [
   "Работу вариантов изучали в клеточной модели, а не путём записи из канала в мышце пациентки.",
   "Variant behavior was tested in a cell model, not by recording a single channel in the patient's muscle.",
   "Нұсқа қызметі пациент бұлшықетіндегі жеке арнадан емес, жасушалық модельде өлшенген."
  ],
  "task": [
   "Какая формулировка отвечает этим данным?",
   "Which wording fits the available evidence?",
   "Қай тұжырым осы дерекке сай?"
  ],
  "mechanism": [
   "Клинические признаки и клеточная модель согласованно поддерживают каналопатию, не давая прямого измерения каждого волокна у пациентки.",
   "Symptoms and cell data support a channelopathy without a direct measurement of every patient fiber.",
   "Белгілер мен жасуша дерегі арна бұзылысын қолдайды, бірақ пациенттің әр талшығын тікелей өлшемейді."
  ],
  "options": [
   [
    "b",
    [
     "В каждой мышце измерена точная доля открытых каналов",
     "The exact open fraction was measured in every muscle",
     "Әр бұлшықеттегі ашық арналардың нақты үлесі өлшенді"
    ],
    [
     "Таких прямых измерений нет.",
     "No such direct clinical measurements are reported.",
     "Ондай тікелей клиникалық өлшемдер көрсетілмеген."
    ],
    [
     "Что отличает этот вариант: Таких прямых измерений нет.",
     "What distinguishes this choice: No such direct clinical measurements are reported.",
     "Бұл нұсқаның айырмасы: Ондай тікелей клиникалық өлшемдер көрсетілмеген."
    ]
   ],
   [
    "c",
    [
     "Варианты не изучались функционально",
     "The variants were not tested functionally",
     "Нұсқалар функционалдық тұрғыда зерттелмеді"
    ],
    [
     "Клеточные токи как раз сравнили экспериментально.",
     "The cell currents were experimentally compared.",
     "Жасуша токтары тәжірибеде салыстырылған."
    ],
    [
     "Что отличает этот вариант: Клеточные токи как раз сравнили экспериментально.",
     "What distinguishes this choice: The cell currents were experimentally compared.",
     "Бұл нұсқаның айырмасы: Жасуша токтары тәжірибеде салыстырылған."
    ]
   ],
   [
    "a",
    [
     "Данные поддерживают нарушение ClC-1 на разных уровнях",
     "Evidence supports ClC-1 dysfunction at different levels",
     "Деректер әр деңгейде ClC-1 бұзылысын қолдайды"
    ],
    [
     "Работу вариантов изучали в клеточной модели, а не путём записи из канала в мышце пациентки.",
     "Variant behavior was tested in a cell model, not by recording a single channel in the patient's muscle.",
     "Нұсқа қызметі пациент бұлшықетіндегі жеке арнадан емес, жасушалық модельде өлшенген."
    ],
    [
     "Клинические признаки и клеточная модель согласованно поддерживают каналопатию, не давая прямого измерения каждого волокна у пациентки.",
     "Symptoms and cell data support a channelopathy without a direct measurement of every patient fiber.",
     "Белгілер мен жасуша дерегі арна бұзылысын қолдайды, бірақ пациенттің әр талшығын тікелей өлшемейді."
    ]
   ]
  ],
  "correct": 2
 }
] as const;
export function m4R44(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m4R44Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"published-case",documented:meta.documented.map(copy),adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-4-"+m4R44Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
