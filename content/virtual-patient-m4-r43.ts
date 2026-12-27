import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m4R43Id = "vp42plus-m04-02";
const meta = {
 "title": [
  "После холода кисть не разжать",
  "A cold hand will not open",
  "Суықта жұдырық жазылмайды"
 ],
 "opening": [
  "У 24-летнего пациента с детства трудно быстро разжать кисть на холоде. Повторное сжатие обычно не облегчает скованность.",
  "A fictional 24-year-old man has struggled to reopen his hand quickly in the cold since childhood. Repeated grip usually does not relieve stiffness.",
  "Ойдан шығарылған 24 жастағы ер адам бала кезінен суықта жұдырығын тез жаза алмайды. Қайталап қысу сіресуді жеңілдетпейді."
 ],
 "profile": [
  "Вымышленный пациент, 24 года",
  "Fictional 24-year-old man",
  "Ойдан шығарылған 24 жастағы ер адам"
 ],
 "summary": [
  "Температурно-зависимое нарушение возбудимости мышечной мембраны может сочетать парадоксальную миотонию и последующую слабость.",
  "Temperature-dependent muscle membrane dysfunction can cause paradoxical myotonia followed by weakness.",
  "Температураға тәуелді бұлшықет мембранасының қозғыштық бұзылысы парадокстық миотония мен кейінгі әлсіздікті қатар туғызуы мүмкін."
 ],
 "documented": [],
 "adaptation": [
  "Вымышленная история. Данные обследования созданы только для обучения.",
  "Fictional patient history. The examination findings are illustrative.",
  "Ойдан шығарылған пациент оқиғасы. Тексеру нәтижелері тек оқу үшін құрастырылған."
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
 "citation": "Fournier et al. (2004), Electromyography guides toward subgroups of mutations in muscle channelopathies. DOI 10.1002/ana.20241",
 "href": "https://pubmed.ncbi.nlm.nih.gov/15389891/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Когда не открывается кисть",
   "When the hand will not open",
   "Жұдырық қашан жазылмайды"
  ],
  "situation": [
   "Пациент отличает начало сжатия от момента отпускания.",
   "He distinguishes starting a grip from releasing one.",
   "Пациент қысудың басталуы мен босатуды ажыратады."
  ],
  "newData": [
   "Сила первого сжатия сохранена; медленно наступает расслабление.",
   "Initial grip is strong; relaxation is delayed.",
   "Алғашқы қысу күші сақталған; босаңсу кешігеді."
  ],
  "task": [
   "Какой феномен виден в жалобе?",
   "What phenomenon is described?",
   "Шағымда қандай құбылыс бар?"
  ],
  "mechanism": [
   "Миотония означает замедленное расслабление после сокращения, не просто слабое сокращение.",
   "Myotonia means delayed relaxation after contraction, rather than weak contraction alone.",
   "Миотония — тек әлсіз жиырылу емес, жиырылудан кейінгі кеш босаңсу."
  ],
  "options": [
   [
    "b",
    [
     "Изолированная утрата исходной силы",
     "Isolated loss of initial force",
     "Бастапқы күштің жеке жоғалуы"
    ],
    [
     "Первое сжатие остаётся сильным.",
     "Initial grip remains strong.",
     "Алғашқы қысу күшті."
    ],
    [
     "Что отличает этот вариант: Первое сжатие остаётся сильным.",
     "What distinguishes this choice: Initial grip remains strong.",
     "Бұл нұсқаның айырмасы: Алғашқы қысу күшті."
    ]
   ],
   [
    "c",
    [
     "Утрата чувствительности кисти",
     "Loss of hand sensation",
     "Қол сезімталдығының жоғалуы"
    ],
    [
     "Шағым относится к движению, а не ощущению.",
     "The complaint concerns movement, not sensation.",
     "Шағым сезімге емес, қимылға қатысты."
    ],
    [
     "Что отличает этот вариант: Шағым относится к движению, а не ощущению.",
     "What distinguishes this choice: The complaint concerns movement, not sensation.",
     "Бұл нұсқаның айырмасы: Шағым сезімге емес, қимылға қатысты."
    ]
   ],
   [
    "a",
    [
     "Задержка мышечного расслабления",
     "Delayed muscle relaxation",
     "Бұлшықеттің кеш босаңсуы"
    ],
    [
     "Сила первого сжатия сохранена; медленно наступает расслабление.",
     "Initial grip is strong; relaxation is delayed.",
     "Алғашқы қысу күші сақталған; босаңсу кешігеді."
    ],
    [
     "Миотония означает замедленное расслабление после сокращения, не просто слабое сокращение.",
     "Myotonia means delayed relaxation after contraction, rather than weak contraction alone.",
     "Миотония — тек әлсіз жиырылу емес, жиырылудан кейінгі кеш босаңсу."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Повторы и температура",
   "Repetition and temperature",
   "Қайталау мен температура"
  ],
  "situation": [
   "Врач сравнил повторные сокращения после пребывания при разной температуре.",
   "The clinician compared repeated contractions after different temperature conditions.",
   "Дәрігер әртүрлі температурадан кейінгі қайталанған жиырылуларды салыстырды."
  ],
  "newData": [
   "В тёплой комнате задержка мала; при охлаждении она нарастает от повтора к повтору.",
   "The delay is small at room warmth but worsens with repeated effort after cooling.",
   "Жылыда кідіріс аз; салқындағаннан кейін әр қайталауда күшейеді."
  ],
  "task": [
   "Как описать реакцию на повторение?",
   "How does repetition affect the response?",
   "Қайталау әсері қандай?"
  ],
  "mechanism": [
   "Усиление скованности при повторе отличается от феномена разминки, при котором она уменьшается.",
   "Worsening with repetition differs from the warm-up phenomenon, which improves stiffness.",
   "Қайталаумен күшею қыздыру құбылысынан бөлек; қыздыруда сіресу азаяды."
  ],
  "options": [
   [
    "b",
    [
     "Классическое уменьшение скованности от разминки",
     "Classic warm-up with less stiffness",
     "Қыздырумен сіресудің бәсеңдеуі"
    ],
    [
     "Наблюдали противоположное изменение.",
     "The observed direction is the opposite.",
     "Бақыланған бағыт кері."
    ],
    [
     "Что отличает этот вариант: Наблюдали противоположное изменение.",
     "What distinguishes this choice: The observed direction is the opposite.",
     "Бұл нұсқаның айырмасы: Бақыланған бағыт кері."
    ]
   ],
   [
    "a",
    [
     "Парадоксальное усиление при повторе",
     "Paradoxical worsening with repetition",
     "Қайталауда парадокстық күшею"
    ],
    [
     "В тёплой комнате задержка мала; при охлаждении она нарастает от повтора к повтору.",
     "The delay is small at room warmth but worsens with repeated effort after cooling.",
     "Жылыда кідіріс аз; салқындағаннан кейін әр қайталауда күшейеді."
    ],
    [
     "Усиление скованности при повторе отличается от феномена разминки, при котором она уменьшается.",
     "Worsening with repetition differs from the warm-up phenomenon, which improves stiffness.",
     "Қайталаумен күшею қыздыру құбылысынан бөлек; қыздыруда сіресу азаяды."
    ]
   ],
   [
    "c",
    [
     "Только повышение кожной чувствительности",
     "Only increased skin sensitivity",
     "Тек тері сезімталдығының артуы"
    ],
    [
     "Измерялось отпускание после сокращения.",
     "Release after contraction was assessed.",
     "Жиырылудан кейінгі босау бағаланды."
    ],
    [
     "Что отличает этот вариант: Измерялось отпускание после сокращения.",
     "What distinguishes this choice: Release after contraction was assessed.",
     "Бұл нұсқаның айырмасы: Жиырылудан кейінгі босау бағаланды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "local",
  "title": [
   "Электрическая активность",
   "Electrical activity",
   "Электр белсенділігі"
  ],
  "situation": [
   "В спокойной фазе после движения остаются серийные разряды.",
   "Runs of discharges persist after the voluntary movement.",
   "Ерікті қимылдан кейін разрядтар тізбегі сақталады."
  ],
  "newData": [
   "Игловая ЭМГ показывает типичные нарастающие и затухающие миотонические разряды.",
   "Needle EMG shows myotonic discharges that wax and wane.",
   "Ине ЭМГ-да күшейіп, кейін бәсеңдейтін миотониялық разрядтар бар."
  ],
  "task": [
   "Как интерпретировать разряды?",
   "How should the discharges be interpreted?",
   "Разрядтарды қалай түсіндіреміз?"
  ],
  "mechanism": [
   "Мышечные волокна могут повторно возбуждаться, когда произвольная команда уже прекратилась.",
   "Muscle fibers can fire repeatedly after voluntary drive has stopped.",
   "Ерікті бұйрық тоқтағаннан кейін бұлшықет талшықтары қайта-қайта қозуы мүмкін."
  ],
  "options": [
   [
    "c",
    [
     "Точно установлен ген по форме разряда",
     "Waveform alone establishes the gene",
     "Разряд пішіні генді дәл анықтайды"
    ],
    [
     "Миотонические разряды встречаются при разных причинах.",
     "Myotonic discharges have several causes.",
     "Миотониялық разрядтың себептері бірнеше."
    ],
    [
     "Что отличает этот вариант: Миотонические разряды встречаются при разных причинах.",
     "What distinguishes this choice: Myotonic discharges have several causes.",
     "Бұл нұсқаның айырмасы: Миотониялық разрядтың себептері бірнеше."
    ]
   ],
   [
    "b",
    [
     "Регистрируются только кожные колебания",
     "Only skin fluctuations are recorded",
     "Тек тері тербелісі тіркеледі"
    ],
    [
     "Запись сделана игольчатым электродом в мышце.",
     "The recording uses a needle electrode in muscle.",
     "Жазба бұлшықеттегі ине электродпен жасалған."
    ],
    [
     "Что отличает этот вариант: Запись сделана игольчатым электродом в мышце.",
     "What distinguishes this choice: The recording uses a needle electrode in muscle.",
     "Бұл нұсқаның айырмасы: Жазба бұлшықеттегі ине электродпен жасалған."
    ]
   ],
   [
    "a",
    [
     "Повторное возбуждение мышечных волокон",
     "Repeated firing of muscle fibers",
     "Бұлшықет талшықтарының қайта қозуы"
    ],
    [
     "Игловая ЭМГ показывает типичные нарастающие и затухающие миотонические разряды.",
     "Needle EMG shows myotonic discharges that wax and wane.",
     "Ине ЭМГ-да күшейіп, кейін бәсеңдейтін миотониялық разрядтар бар."
    ],
    [
     "Мышечные волокна могут повторно возбуждаться, когда произвольная команда уже прекратилась.",
     "Muscle fibers can fire repeatedly after voluntary drive has stopped.",
     "Ерікті бұйрық тоқтағаннан кейін бұлшықет талшықтары қайта-қайта қозуы мүмкін."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "compare",
  "title": [
   "Ответ после короткой нагрузки",
   "Response after short exercise",
   "Қысқа күш салудан кейінгі жауап"
  ],
  "situation": [
   "В лаборатории повторили пробу после охлаждения.",
   "The laboratory repeated the test after cooling.",
   "Зертханада салқындатудан кейін сынаманы қайталады."
  ],
  "newData": [
   "Амплитуда суммарного мышечного ответа после повтора падает сильнее на холоде.",
   "Compound muscle response amplitude falls more after repeated effort in the cold.",
   "Суықта қайталағаннан кейін жинақталған бұлшықет жауабының амплитудасы көбірек түседі."
  ],
  "task": [
   "Что может добавить меньшая амплитуда?",
   "What does the lower amplitude suggest?",
   "Кіші амплитуда нені білдіруі мүмкін?"
  ],
  "mechanism": [
   "Меньший ответ совместим с тем, что часть волокон стала менее доступной для синхронного возбуждения.",
   "A smaller response can reflect fewer fibers available for synchronous excitation.",
   "Кіші жауап синхронды қозуға қолжетімді талшықтың азаюына сай болуы мүмкін."
  ],
  "options": [
   [
    "a",
    [
     "Снизилась доступность части волокон для возбуждения",
     "Fewer fibers are available for excitation",
     "Қозуға қолжетімді талшықтың бір бөлігі азайды"
    ],
    [
     "Амплитуда суммарного мышечного ответа после повтора падает сильнее на холоде.",
     "Compound muscle response amplitude falls more after repeated effort in the cold.",
     "Суықта қайталағаннан кейін жинақталған бұлшықет жауабының амплитудасы көбірек түседі."
    ],
    [
     "Меньший ответ совместим с тем, что часть волокон стала менее доступной для синхронного возбуждения.",
     "A smaller response can reflect fewer fibers available for synchronous excitation.",
     "Кіші жауап синхронды қозуға қолжетімді талшықтың азаюына сай болуы мүмкін."
    ]
   ],
   [
    "c",
    [
     "Изменение само по себе измеряет сокращение сердца",
     "The change directly measures cardiac contraction",
     "Өзгеріс жүрек жиырылуын тікелей өлшейді"
    ],
    [
     "Это электромиографическая проба скелетной мышцы.",
     "This is a skeletal muscle EMG measurement.",
     "Бұл қаңқа бұлшықетінің ЭМГ өлшемі."
    ],
    [
     "Что отличает этот вариант: Это электромиографическая проба скелетной мышцы.",
     "What distinguishes this choice: This is a skeletal muscle EMG measurement.",
     "Бұл нұсқаның айырмасы: Бұл қаңқа бұлшықетінің ЭМГ өлшемі."
    ]
   ],
   [
    "b",
    [
     "Все волокна отвечают с большей амплитудой",
     "All fibers give a larger response",
     "Бүкіл талшық жоғары амплитудамен жауап береді"
    ],
    [
     "Суммарный ответ уменьшился.",
     "The compound response fell.",
     "Жинақталған жауап азайды."
    ],
    [
     "Что отличает этот вариант: Суммарный ответ уменьшился.",
     "What distinguishes this choice: The compound response fell.",
     "Бұл нұсқаның айырмасы: Жинақталған жауап азайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Два состояния мембраны",
   "Two membrane states",
   "Мембрананың екі күйі"
  ],
  "situation": [
   "Сначала есть скованность, после длительного воздействия холода возникает слабость.",
   "Stiffness comes first; weakness develops after longer cold exposure.",
   "Алдымен сіресу, суық ұзағырақ әсер еткенде әлсіздік пайда болады."
  ],
  "newData": [
   "Прямых записей отдельных каналов у пациента нет.",
   "There are no single-channel recordings from this patient.",
   "Пациенттен жеке арналардың жазбасы алынбаған."
  ],
  "task": [
   "Какая модель совместима с двумя фазами?",
   "Which model fits both phases?",
   "Екі кезеңге қандай модель сай?"
  ],
  "mechanism": [
   "Изменение инактивации натриевых каналов может сначала поддерживать повторные разряды, а стойкая деполяризация может затем снизить возбудимость.",
   "Altered sodium-channel inactivation may support repetitive firing first; persistent depolarization can later reduce excitability.",
   "Натрий арналары инактивациясының өзгерісі әуелі қайта разряд туғызады, ал тұрақты деполяризация кейін қозғыштықты төмендетуі мүмкін."
  ],
  "options": [
   [
    "c",
    [
     "Механизм не связан с мембраной",
     "The mechanism excludes the membrane",
     "Механизмнің мембранаға қатысы жоқ"
    ],
    [
     "Электрическая активность и ответ мышечных волокон зависят от мембраны.",
     "Electrical firing and fiber response depend on membranes.",
     "Электр разряды мен талшық жауабы мембранаға тәуелді."
    ],
    [
     "Что отличает этот вариант: Электрическая активность и ответ мышечных волокон зависят от мембраны.",
     "What distinguishes this choice: Electrical firing and fiber response depend on membranes.",
     "Бұл нұсқаның айырмасы: Электр разряды мен талшық жауабы мембранаға тәуелді."
    ]
   ],
   [
    "a",
    [
     "Повторные разряды, затем снижение возбудимости",
     "Repetitive firing followed by reduced excitability",
     "Қайта разряд, кейін қозғыштықтың төмендеуі"
    ],
    [
     "Прямых записей отдельных каналов у пациента нет.",
     "There are no single-channel recordings from this patient.",
     "Пациенттен жеке арналардың жазбасы алынбаған."
    ],
    [
     "Изменение инактивации натриевых каналов может сначала поддерживать повторные разряды, а стойкая деполяризация может затем снизить возбудимость.",
     "Altered sodium-channel inactivation may support repetitive firing first; persistent depolarization can later reduce excitability.",
     "Натрий арналары инактивациясының өзгерісі әуелі қайта разряд туғызады, ал тұрақты деполяризация кейін қозғыштықты төмендетуі мүмкін."
    ]
   ],
   [
    "b",
    [
     "Постоянная одинаковая сверхвозбудимость",
     "Constant unchanging hyperexcitability",
     "Үнемі бірдей аса қозғыштық"
    ],
    [
     "Слабость и спад мышечного ответа требуют объяснить вторую фазу.",
     "Weakness and reduced response require a second phase.",
     "Әлсіздік пен жауаптың түсуін екінші кезең түсіндіреді."
    ],
    [
     "Что отличает этот вариант: Слабость и спад мышечного ответа требуют объяснить вторую фазу.",
     "What distinguishes this choice: Weakness and reduced response require a second phase.",
     "Бұл нұсқаның айырмасы: Әлсіздік пен жауаптың түсуін екінші кезең түсіндіреді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "synthesis",
  "title": [
   "Что остаётся гипотезой",
   "What remains a hypothesis",
   "Не болжам күйінде қалады"
  ],
  "situation": [
   "Генетический результат ещё не внесён.",
   "No genetic test result is in the chart.",
   "Генетикалық нәтиже картаға енгізілген жоқ."
  ],
  "newData": [
   "Картина воспроизводима: холод усиливает скованность и меняет мышечный ответ.",
   "The pattern recurs: cold aggravates stiffness and changes the muscle response.",
   "Үлгі қайталанады: суық сіресуді күшейтіп, бұлшықет жауабын өзгертеді."
  ],
  "task": [
   "Как описать вероятность механизма?",
   "How can the mechanism be described without overclaiming?",
   "Механизмді асыра айтпай қалай сипаттауға болады?"
  ],
  "mechanism": [
   "Фенотип поддерживает парамиотонию, но не доказывает вариант канала или особенности отдельной молекулы.",
   "The phenotype supports paramyotonia, not a specific channel variant or single-molecule behavior.",
   "Фенотип парамиотонияны қолдайды, бірақ арна нұсқасын не молекулалық қасиетті дәлелдемейді."
  ],
  "options": [
   [
    "a",
    [
     "Картина поддерживает парамиотонический фенотип",
     "Findings support a paramyotonic phenotype",
     "Көрініс парамиотониялық фенотипті қолдайды"
    ],
    [
     "Картина воспроизводима: холод усиливает скованность и меняет мышечный ответ.",
     "The pattern recurs: cold aggravates stiffness and changes the muscle response.",
     "Үлгі қайталанады: суық сіресуді күшейтіп, бұлшықет жауабын өзгертеді."
    ],
    [
     "Фенотип поддерживает парамиотонию, но не доказывает вариант канала или особенности отдельной молекулы.",
     "The phenotype supports paramyotonia, not a specific channel variant or single-molecule behavior.",
     "Фенотип парамиотонияны қолдайды, бірақ арна нұсқасын не молекулалық қасиетті дәлелдемейді."
    ]
   ],
   [
    "b",
    [
     "Конкретная мутация доказана одним осмотром",
     "One exam proves the exact mutation",
     "Бір тексеру нақты мутацияны дәлелдеді"
    ],
    [
     "Клинические признаки не читают последовательность ДНК.",
     "Clinical signs do not read DNA sequence.",
     "Клиникалық белгі ДНҚ ретін анықтамайды."
    ],
    [
     "Что отличает этот вариант: Клинические признаки не читают последовательность ДНК.",
     "What distinguishes this choice: Clinical signs do not read DNA sequence.",
     "Бұл нұсқаның айырмасы: Клиникалық белгі ДНҚ ретін анықтамайды."
    ]
   ],
   [
    "c",
    [
     "Проведённая проба исключает все каналопатии",
     "The test excludes all channelopathies",
     "Сынама арна ауруларының бәрін жоққа шығарады"
    ],
    [
     "Результаты как раз совместимы с нарушением возбудимости.",
     "The findings are compatible with altered excitability.",
     "Нәтижелер қозғыштық бұзылысымен үйлеседі."
    ],
    [
     "Что отличает этот вариант: Результаты как раз совместимы с нарушением возбудимости.",
     "What distinguishes this choice: The findings are compatible with altered excitability.",
     "Бұл нұсқаның айырмасы: Нәтижелер қозғыштық бұзылысымен үйлеседі."
    ]
   ]
  ],
  "correct": 0
 }
] as const;
export function m4R43(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m4R43Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-4-"+m4R43Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
