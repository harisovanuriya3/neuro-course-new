import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m3R53Id = "field-loss-changes-sides";
const metadata = {
 "patient": [
  "Пациент, 16 лет",
  "Patient, age 16",
  "Пациент, 16 жаста"
 ],
 "title": [
  "Граница поля зрения меняет сторону",
  "A visual field loss changes sides",
  "Көру өрісі ақауы жағын өзгертеді"
 ],
 "opening": [
  "У 16-летней пациентки обследовали приступы и головную боль. При осмотре выявили потерю части поля зрения, которой она сама не замечала.",
  "A 16-year-old was assessed for seizures and headache. Examination identified a visual field loss she had not noticed.",
  "16 жастағы пациенттің ұстамалары мен бас ауруы зерттелді. Тексеруде өзі байқамаған көру өрісі кемістігі табылды."
 ],
 "summary": [
  "Сменяющиеся корковые очаги, церебральный лактат и вариант митохондриальной ДНК поддерживают энергетический механизм инсультоподобных эпизодов, даже при нормальном сывороточном лактате.",
  "Changing cortical lesions, cerebral lactate and a mitochondrial DNA variant support a metabolic mechanism despite normal serum lactate.",
  "Ауысып тұратын қыртыс ошақтары, ми лактаты және митохондриялық ДНҚ нұсқасы сарысу лактаты қалыпты болса да энергетикалық механизмді қолдайды."
 ],
 "note": [
  "Учебная адаптация опубликованного случая. Клинические данные сведены; варианты ответа добавлены авторами.",
  "Teaching adaptation of a published case. Clinical findings are summarized; learner choices are editorial.",
  "Жарияланған жағдайдың оқу бейімдемесі. Клиникалық деректер ықшамдалған; жауап нұсқаларын авторлар қосқан."
 ],
 "adapt": [
  "Данные взяты из статьи; выборы, формулировки и последовательность этапов созданы для обучения.",
  "Findings come from the report; choices, wording and stage sequence are educational adaptations.",
  "Деректер мақаладан алынған; нұсқалар, тұжырымдар және кезеңдер реті оқу үшін бейімделген."
 ],
 "profile": [
  "История, обследование и клинический разбор",
  "History, examination and clinical reasoning",
  "Анамнез, тексеру және клиникалық талдау"
 ],
 "hint": [
  "Сопоставьте данные карты с объяснением.",
  "Tie your inference to the chart findings.",
  "Картадағы деректерді түсіндірмемен салыстырыңыз."
 ],
 "documented": [
  [
   "Пациентке 16 лет; отмечены головная боль и миоклоническая эпилепсия.",
   "Age 16 with headache and myoclonic epilepsy.",
   "16 жаста; бас ауруы мен миоклониялық эпилепсия."
  ],
  [
   "Сначала левая гомонимная верхняя квадрантанопсия и правый затылочный очаг.",
   "Initial left homonymous superior quadrantanopia with a right occipital lesion.",
   "Алғашқы сол гомонимді жоғарғы квадрантанопсия және оң шүйде ошағы."
  ],
  [
   "Церебральный лактат повышен на МР-спектроскопии, сывороточный был нормален.",
   "Cerebral lactate was elevated on MRS with normal serum lactate.",
   "МР-спектроскопияда ми лактаты жоғары, сарысуда қалыпты."
  ],
  [
   "Полное секвенирование выявило T10191C в митохондриальном ND3.",
   "Full sequencing detected mitochondrial ND3 T10191C.",
   "Толық секвенирлеу митохондриялық ND3 T10191C анықтады."
  ]
 ]
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 2,
  "title": [
   "Осмотр, не только жалоба",
   "Exam beyond the complaint",
   "Шағымнан тыс тексеру"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "При головной боли и приступах пациентка не сообщала об утрате зрения; периметрия выявила дефект.",
   "She reported no visual loss despite headache and seizures; perimetry found a deficit.",
   "Бас ауруы мен ұстамаға қарамастан көру кемістігін айтпаған; периметрия ақау тапқан."
  ],
  "task": [
   "Как соотносятся два источника?",
   "How do the sources relate?",
   "Екі дерек қалай байланысты?"
  ],
  "mechanism": [
   "Субъективно незаметный дефект может выявиться при системном измерении поля.",
   "Unnoticed field deficits can emerge on systematic testing.",
   "Байқалмаған өріс кемістігі жүйелі тексеруде көрінуі мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Отсутствие жалобы отменяет периметрию",
     "No complaint cancels perimetry",
     "Шағым болмауы периметрияны жоққа шығарады"
    ],
    [
     "Проверьте вывод: Тест выявил измеримый дефект.",
     "Check the inference: The test identified a measurable deficit.",
     "Қорытындыны тексеріңіз: Сынақ өлшенетін ақауды тапты."
    ],
    [
     "Тест выявил измеримый дефект.",
     "The test identified a measurable deficit.",
     "Сынақ өлшенетін ақауды тапты."
    ]
   ],
   [
    "2",
    [
     "Жалоба доказывает тяжесть дефекта",
     "Her complaint establishes severity",
     "Шағым ауырлықты дәлелдейді"
    ],
    [
     "Проверьте вывод: Такой жалобы первоначально не было.",
     "Check the inference: There was initially no such complaint.",
     "Қорытындыны тексеріңіз: Бастапқыда мұндай шағым болған жоқ."
    ],
    [
     "Такой жалобы первоначально не было.",
     "There was initially no such complaint.",
     "Бастапқыда мұндай шағым болған жоқ."
    ]
   ],
   [
    "3",
    [
     "Дефект объективно зарегистрирован без жалобы",
     "The deficit is documented despite no complaint",
     "Шағымсыз да ақау тіркелген"
    ],
    [
     "В карте отмечено: Периметрия добавила независимый результат.",
     "Chart observation: Perimetry contributed independent evidence.",
     "Картадағы бақылау: Периметрия тәуелсіз дерек берді."
    ],
    [
     "Периметрия добавила независимый результат.",
     "Perimetry contributed independent evidence.",
     "Периметрия тәуелсіз дерек берді."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 1,
  "title": [
   "Поле и сторона",
   "Field and side",
   "Өріс және жақ"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Первичный дефект расположен в верхнем левом квадранте обоих полей; есть правый затылочный очаг.",
   "Initial loss affects the upper-left quadrants of both fields, with a right occipital lesion.",
   "Бастапқы ақау екі өрістің сол жоғарғы ширегінде; оң шүйде ошағы бар."
  ],
  "task": [
   "Какой уровень согласует пару данных?",
   "What level accounts for both findings?",
   "Екі дерекке қай деңгей сай?"
  ],
  "mechanism": [
   "Гомонимное выпадение обычно отражает постхиазмальный путь противоположной стороны.",
   "Homonymous loss generally reflects contralateral postchiasmal dysfunction.",
   "Гомонимді кему әдетте қарсы жақ постхиазмалық бұзылысын көрсетеді."
  ],
  "options": [
   [
    "1",
    [
     "Только левый глаз",
     "Left eye alone",
     "Тек сол көз"
    ],
    [
     "Проверьте вывод: Дефект гомонимный, в обоих полях.",
     "Check the inference: The homologous field is affected in both eyes.",
     "Қорытындыны тексеріңіз: Екі көздің сәйкес өрісі зақымданған."
    ],
    [
     "Дефект гомонимный, в обоих полях.",
     "The homologous field is affected in both eyes.",
     "Екі көздің сәйкес өрісі зақымданған."
    ]
   ],
   [
    "2",
    [
     "Правый постхиазмальный путь",
     "A right postchiasmal pathway",
     "Оң постхиазмалық жол"
    ],
    [
     "В карте отмечено: Затылочное изменение контралатерально дефекту.",
     "Chart observation: Occipital change is opposite the field loss.",
     "Картадағы бақылау: Шүйде өзгерісі ақау жағына қарсы."
    ],
    [
     "Затылочное изменение контралатерально дефекту.",
     "Occipital change is opposite the field loss.",
     "Шүйде өзгерісі ақау жағына қарсы."
    ]
   ],
   [
    "3",
    [
     "Левый глазодвигательный нерв",
     "Left oculomotor nerve",
     "Сол көз қозғалтқыш жүйкесі"
    ],
    [
     "Проверьте вывод: Это не нарушение движения глаза.",
     "Check the inference: This is not an eye movement deficit.",
     "Қорытындыны тексеріңіз: Бұл көз қимылының бұзылысы емес."
    ],
    [
     "Это не нарушение движения глаза.",
     "This is not an eye movement deficit.",
     "Бұл көз қимылының бұзылысы емес."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 0,
  "title": [
   "Несколько зон",
   "Multiple regions",
   "Бірнеше аймақ"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Помимо правого затылочного очага описаны двусторонние перироландические изменения без ограничения диффузии.",
   "Both perirolandic regions also showed abnormalities without diffusion restriction.",
   "Оң шүйдеден бөлек, екі перироланд аймақта диффузия шектелмеген өзгеріс бар."
  ],
  "task": [
   "Почему стоит сравнить с сосудистой моделью?",
   "Why compare with a vascular model?",
   "Тамырлық үлгімен неге салыстыру керек?"
  ],
  "mechanism": [
   "Пространственный и диффузионный паттерны помогают различать обычный инфаркт и инсультоподобное поражение.",
   "Spatial and diffusion patterns help distinguish infarction from stroke-like injury.",
   "Кеңістік пен диффузия үлгісі инфаркт пен инсульт тәрізді зақымды ажыратуға көмектеседі."
  ],
  "options": [
   [
    "1",
    [
     "Распределение не сводится автоматически к одному бассейну",
     "Distribution is not automatically one arterial territory",
     "Таралу автоматты түрде бір тамыр аймағына кірмейді"
    ],
    [
     "В карте отмечено: Затронуты раздельные зоны.",
     "Chart observation: Separate regions are affected.",
     "Картадағы бақылау: Бөлек аймақтар қатысқан."
    ],
    [
     "Затронуты раздельные зоны.",
     "Separate regions are affected.",
     "Бөлек аймақтар қатысқан."
    ]
   ],
   [
    "2",
    [
     "Снимок точно идентифицировал окклюзию",
     "The scan established an exact occlusion",
     "Кескін нақты бітелуді тапты"
    ],
    [
     "Проверьте вывод: Такая находка не сообщается.",
     "Check the inference: No such finding was reported.",
     "Қорытындыны тексеріңіз: Ондай табылым берілмеген."
    ],
    [
     "Такая находка не сообщается.",
     "No such finding was reported.",
     "Ондай табылым берілмеген."
    ]
   ],
   [
    "3",
    [
     "Все очаги ограничены правым зрительным нервом",
     "All lesions are confined to the right optic nerve",
     "Барлық ошақ оң көру жүйкесімен шектелген"
    ],
    [
     "Проверьте вывод: Изменения указаны в мозговой ткани.",
     "Check the inference: Changes are in brain tissue.",
     "Қорытындыны тексеріңіз: Өзгерістер ми тінінде."
    ],
    [
     "Изменения указаны в мозговой ткани.",
     "Changes are in brain tissue.",
     "Өзгерістер ми тінінде."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 2,
  "title": [
   "Два источника лактата",
   "Two lactate compartments",
   "Лактаттың екі ортасы"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Спектроскопия мозга показывает повышенный лактат, при этом лактат сыворотки нормален.",
   "Brain spectroscopy shows elevated lactate while serum lactate is normal.",
   "Ми спектроскопиясында лактат жоғары, сарысуда қалыпты."
  ],
  "task": [
   "Как трактовать расхождение?",
   "How should the discrepancy be read?",
   "Айырманы қалай бағалаймыз?"
  ],
  "mechanism": [
   "Локальное метаболическое состояние может отличаться от системного показателя.",
   "Local metabolism can differ from a systemic marker.",
   "Жергілікті алмасу жүйелік көрсеткіштен өзгеше болуы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Сыворотка опровергает спектроскопию всегда",
     "Serum always refutes spectroscopy",
     "Сарысу спектроскопияны үнемі жоққа шығарады"
    ],
    [
     "Проверьте вывод: Методы исследуют разные среды.",
     "Check the inference: The methods assess different compartments.",
     "Қорытындыны тексеріңіз: Әдістер бөлек ортаны зерттейді."
    ],
    [
     "Методы исследуют разные среды.",
     "The methods assess different compartments.",
     "Әдістер бөлек ортаны зерттейді."
    ]
   ],
   [
    "2",
    [
     "Пик лактата сам выбирает конкретный ген",
     "Lactate alone identifies the exact gene",
     "Лактат жеке нақты генді табады"
    ],
    [
     "Проверьте вывод: Для этого использовали секвенирование.",
     "Check the inference: Sequencing was used for that purpose.",
     "Қорытындыны тексеріңіз: Ол үшін секвенирлеу жүргізілген."
    ],
    [
     "Для этого использовали секвенирование.",
     "Sequencing was used for that purpose.",
     "Ол үшін секвенирлеу жүргізілген."
    ]
   ],
   [
    "3",
    [
     "Данные из разных компартментов",
     "Results from different compartments",
     "Бөлек орталардың нәтижесі"
    ],
    [
     "В карте отмечено: Нормальный анализ крови не отменяет сигнал мозга.",
     "Chart observation: Normal blood does not cancel the cerebral signal.",
     "Картадағы бақылау: Қалыпты қан ми сигналын жоққа шығармайды."
    ],
    [
     "Нормальный анализ крови не отменяет сигнал мозга.",
     "Normal blood does not cancel the cerebral signal.",
     "Қалыпты қан ми сигналын жоққа шығармайды."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 1,
  "title": [
   "Сторона меняется",
   "Side changes",
   "Жақтың ауысуы"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Между эпизодами поле улучшалось. После левого затылочного очага позже отмечен правосторонний дефект.",
   "The field improved between episodes. A right-sided deficit was later detected after a left occipital lesion.",
   "Эпизодтар арасында өріс жақсарған. Сол шүйде ошағынан кейін оң өріс ақауы анықталған."
  ],
  "task": [
   "Что объясняет смену стороны?",
   "What accounts for a shift in field laterality?",
   "Өріс жағының ауысуын не түсіндіреді?"
  ],
  "mechanism": [
   "Новое противоположное корковое поражение меняет сторону гомонимного дефекта.",
   "A new contralateral cortical lesion shifts the side of homonymous loss.",
   "Жаңа қарсы қыртыс ошағы гомонимді ақау жағын өзгертеді."
  ],
  "options": [
   [
    "1",
    [
     "Один постоянный дефект сетчатки",
     "One fixed retinal defect",
     "Бір тұрақты тор қабық ақауы"
    ],
    [
     "Проверьте вывод: Порог менялся в гомонимном формате.",
     "Check the inference: The defect changed in a homonymous pattern.",
     "Қорытындыны тексеріңіз: Ақау гомонимді түрде өзгерген."
    ],
    [
     "Порог менялся в гомонимном формате.",
     "The defect changed in a homonymous pattern.",
     "Ақау гомонимді түрде өзгерген."
    ]
   ],
   [
    "2",
    [
     "Разные корковые очаги в разные моменты",
     "Different cortical sites at different times",
     "Әртүрлі уақытта бөлек қыртыс ошақтары"
    ],
    [
     "В карте отмечено: МРТ и поля сравнивали продольно.",
     "Chart observation: Imaging and fields were followed over time.",
     "Картадағы бақылау: МРТ мен өріс уақыт бойынша салыстырылған."
    ],
    [
     "МРТ и поля сравнивали продольно.",
     "Imaging and fields were followed over time.",
     "МРТ мен өріс уақыт бойынша салыстырылған."
    ]
   ],
   [
    "3",
    [
     "Сторона поля никогда не зависит от стороны мозга",
     "Field side never depends on brain side",
     "Өріс жағы ми жағына ешқашан тәуелді емес"
    ],
    [
     "Проверьте вывод: Связь противоположных сторон согласуется со снимком.",
     "Check the inference: Contralateral mapping fits imaging.",
     "Қорытындыны тексеріңіз: Қарсы жақ сәйкестігі кескінге сай."
    ],
    [
     "Связь противоположных сторон согласуется со снимком.",
     "Contralateral mapping fits imaging.",
     "Қарсы жақ сәйкестігі кескінге сай."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 0,
  "title": [
   "Клеточная энергия",
   "Cellular energy",
   "Жасушалық энергия"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Полное секвенирование выявило T10191C в митохондриальном ND3; локальный лактат и динамика очагов согласованы.",
   "Full sequencing detected mitochondrial ND3 T10191C; localized lactate and lesion dynamics were concordant.",
   "Толық секвенирлеу митохондриялық ND3 T10191C анықтаған; жергілікті лактат пен ошақ динамикасы үйлескен."
  ],
  "task": [
   "Что можно заключить из совокупности?",
   "What do these combined findings support?",
   "Жиынтық дерек нені қолдайды?"
  ],
  "mechanism": [
   "Изменение митохондриальной цепи дыхания может нарушать энергетическое обеспечение нервной ткани.",
   "Altered mitochondrial respiration can impair cellular energy supply in neural tissue.",
   "Митохондриялық тыныс өзгерісі жүйке тінінің энергиямен қамтылуын бұзуы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Поддержан митохондриальный механизм у этой пациентки",
     "The mitochondrial mechanism is supported in this patient",
     "Осы пациентте митохондриялық механизм қолдау табады"
    ],
    [
     "В карте отмечено: Генетика дополняет метаболические и клинические данные.",
     "Chart observation: Genetics adds to metabolic and clinical evidence.",
     "Картадағы бақылау: Генетика алмасу мен клиникалық деректі толықтырады."
    ],
    [
     "Генетика дополняет метаболические и клинические данные.",
     "Genetics adds to metabolic and clinical evidence.",
     "Генетика алмасу мен клиникалық деректі толықтырады."
    ]
   ],
   [
    "2",
    [
     "Сыворотка измерила энергию нейронов напрямую",
     "Serum measured neuronal energy directly",
     "Сарысу нейрон энергиясын тікелей өлшеді"
    ],
    [
     "Проверьте вывод: Системный анализ этого не делает.",
     "Check the inference: Systemic testing does not measure it.",
     "Қорытындыны тексеріңіз: Жүйелік талдау мұны өлшемейді."
    ],
    [
     "Системный анализ этого не делает.",
     "Systemic testing does not measure it.",
     "Жүйелік талдау мұны өлшемейді."
    ]
   ],
   [
    "3",
    [
     "Все переменные дефекты поля имеют этот вариант",
     "All fluctuating field loss involves this variant",
     "Барлық ауыспалы өріс ақауында осы нұсқа бар"
    ],
    [
     "Проверьте вывод: Это один опубликованный случай.",
     "Check the inference: This is one published case.",
     "Қорытындыны тексеріңіз: Бұл бір жарияланған жағдай."
    ],
    [
     "Это один опубликованный случай.",
     "This is one published case.",
     "Бұл бір жарияланған жағдай."
    ]
   ]
  ]
 }
] as const;
export function m3R53(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m3R53Id,moduleId:3,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"published-case",documented:metadata.documented.map(copy),adaptationNote:copy(metadata.adapt),citations:[{title:"Krysko & Sundaram. Recurrent Alternate-Sided Homonymous Hemianopia Due to Mitochondrial Encephalomyopathy with Lactic Acidosis and Stroke-Like Episodes (MELAS): A Case Report.",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5278788/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R53Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
