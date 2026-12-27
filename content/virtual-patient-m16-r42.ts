import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m16R42Id = "sudden-silence-with-paraparesis";
const metadata = {
 "patient": [
  "Пациент, 77 лет",
  "Patient, age 77",
  "Пациент, 77 жаста"
 ],
 "title": [
  "Внезапная слабость и молчание",
  "Sudden weakness and silence",
  "Кенет әлсіздік пен үнсіздік"
 ],
 "opening": [
  "У мужчины 77 лет внезапно ослабли обе ноги. В записи при поступлении отдельно отмечено изменение речи и поведения.",
  "A 77-year-old man abruptly lost strength in both legs. The admission report also notes changes in speech and behavior.",
  "77 жастағы ер адамның екі аяғы кенет әлсіреді. Қабылдау жазбасында сөйлеу мен мінез-құлқының өзгерісі де бар."
 ],
 "summary": [
  "При внезапном парапарезе с малоречием и апатией данные обследования могут указать на двустороннее поражение фронтостриарной сети.",
  "In acute paraparesis with sparse speech and apathy, the workup can reveal bilateral frontostriatal involvement.",
  "Кенет парапарез, аз сөйлеу мен апатия кезінде тексеру екі жақты фронтостриаталдық зақымды көрсетуі мүмкін."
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
   "Острый двусторонний парез ног и признаки Бабинского.",
   "Acute bilateral leg weakness and Babinski signs.",
   "Аяқтың жедел екіжақты парезі және Бабинский белгілері."
  ],
  [
   "Отмечены малоречие, апатия и дезориентация.",
   "Sparse speech, apathy and disorientation were noted.",
   "Аз сөйлеу, апатия және бағдарсыздық байқалды."
  ],
  [
   "Правый A1 отсутствовал, левый A1 окклюзирован.",
   "Right A1 was absent; left A1 was occluded.",
   "Оң A1 жоқ, сол A1 бітелген."
  ],
  [
   "На третьи сутки ходил самостоятельно, сохранялись экстрапирамидные признаки.",
   "On day three he walked independently with extrapyramidal signs.",
   "Үшінші тәулікте өздігінен жүрді, экстрапирамидалық белгілер сақталды."
  ]
 ]
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 1,
  "title": [
   "Дебют",
   "Onset",
   "Басталуы"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Слабость обеих ног возникла резко, на осмотре двусторонний Бабинский.",
   "Both legs weakened abruptly and both Babinski signs were present.",
   "Екі аяқ кенет әлсіреп, Бабинский белгісі екі жақта болды."
  ],
  "task": [
   "Что поддерживает осмотр?",
   "What does the examination support?",
   "Тексеру нені қолдайды?"
  ],
  "mechanism": [
   "Разгибательный подошвенный ответ поддерживает вовлечение центральных моторных путей.",
   "An extensor plantar response supports central motor pathway involvement.",
   "Жазғыш табан жауабы орталық қозғалыс жолдарының қатысын қолдайды."
  ],
  "options": [
   [
    "1",
    [
     "Изолированная миопатия",
     "Isolated myopathy",
     "Жеке миопатия"
    ],
    [
     "Проверьте вывод: Это плохо объясняет подошвенный знак.",
     "Check the inference: This poorly explains the plantar sign.",
     "Қорытындыны тексеріңіз: Бұл табан белгісін нашар түсіндіреді."
    ],
    [
     "Это плохо объясняет подошвенный знак.",
     "This poorly explains the plantar sign.",
     "Бұл табан белгісін нашар түсіндіреді."
    ]
   ],
   [
    "2",
    [
     "Центральный моторный синдром",
     "A central motor syndrome",
     "Орталық қозғалыс синдромы"
    ],
    [
     "В карте отмечено: Пирамидный признак зафиксирован с двух сторон.",
     "Chart observation: A pyramidal sign was recorded bilaterally.",
     "Картадағы бақылау: Пирамидалық белгі екі жақта тіркелген."
    ],
    [
     "Пирамидный признак зафиксирован с двух сторон.",
     "A pyramidal sign was recorded bilaterally.",
     "Пирамидалық белгі екі жақта тіркелген."
    ]
   ],
   [
    "3",
    [
     "Ограничение из-за боли",
     "Pain-limited movement",
     "Ауырсынудан шектелген қимыл"
    ],
    [
     "Проверьте вывод: Описание не сводится к болевой реакции.",
     "Check the inference: The description is not limited to pain.",
     "Қорытындыны тексеріңіз: Сипаттама ауырсынумен шектелмейді."
    ],
    [
     "Описание не сводится к болевой реакции.",
     "The description is not limited to pain.",
     "Сипаттама ауырсынумен шектелмейді."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 0,
  "title": [
   "Речь и инициатива",
   "Speech and initiative",
   "Сөйлеу мен бастама"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "В начале пациент сонлив и дезориентирован, речь скудна, отмечена апатия.",
   "Initially he was drowsy, disoriented and spoke little, with apathy documented.",
   "Алғашында ол ұйқышыл, бағдарсыз, аз сөйлеген және апатия байқалған."
  ],
  "task": [
   "Что расширяет локализацию?",
   "What broadens the localization?",
   "Орналасу болжамын не кеңейтеді?"
  ],
  "mechanism": [
   "Высшие изменения выходят за рамки изолированного поражения спинного мозга.",
   "Higher dysfunction exceeds the explanatory scope of an isolated spinal lesion.",
   "Жоғары қызмет бұзылысы жұлынның жеке зақымымен шектелмейді."
  ],
  "options": [
   [
    "1",
    [
     "Изменение поведения и речи",
     "Behavioral and speech changes",
     "Мінез бен сөйлеу өзгерісі"
    ],
    [
     "В карте отмечено: Это дополнительные признаки надспинального вовлечения.",
     "Chart observation: These are additional signs of supraspinal involvement.",
     "Картадағы бақылау: Бұлар жұлыннан жоғары қатысудың қосымша белгілері."
    ],
    [
     "Это дополнительные признаки надспинального вовлечения.",
     "These are additional signs of supraspinal involvement.",
     "Бұлар жұлыннан жоғары қатысудың қосымша белгілері."
    ]
   ],
   [
    "2",
    [
     "Возраст без других данных",
     "Age in isolation",
     "Басқа дерексіз жас"
    ],
    [
     "Проверьте вывод: Возраст не локализует поражение.",
     "Check the inference: Age does not localize a lesion.",
     "Қорытындыны тексеріңіз: Жас зақым орнын анықтамайды."
    ],
    [
     "Возраст не локализует поражение.",
     "Age does not localize a lesion.",
     "Жас зақым орнын анықтамайды."
    ]
   ],
   [
    "3",
    [
     "Только разница силы ног",
     "Only the between-leg power difference",
     "Тек аяқтар күші айырмасы"
    ],
    [
     "Проверьте вывод: Это не объясняет малоречие.",
     "Check the inference: This does not explain sparse speech.",
     "Қорытындыны тексеріңіз: Бұл аз сөйлеуді түсіндірмейді."
    ],
    [
     "Это не объясняет малоречие.",
     "This does not explain sparse speech.",
     "Бұл аз сөйлеуді түсіндірмейді."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 2,
  "title": [
   "Перфузионная карта",
   "Perfusion map",
   "Перфузия картасы"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Перфузия снижена в территориях обеих передних мозговых артерий.",
   "Perfusion was reduced in both anterior cerebral artery territories.",
   "Екі алдыңғы ми артериясы аймағында перфузия төмендеген."
  ],
  "task": [
   "Какое распределение поддержано?",
   "Which distribution is supported?",
   "Қай таралу қолдау табады?"
  ],
  "mechanism": [
   "Переднемедиальные области обоих полушарий участвуют в контроле ног и поведения.",
   "Anterior medial regions of both hemispheres contribute to leg control and behavior.",
   "Екі сыңардың алдыңғы медиал аймақтары аяқ қимылы мен мінезді басқаруға қатысады."
  ],
  "options": [
   [
    "1",
    [
     "Только один поясничный сегмент",
     "One lumbar segment alone",
     "Тек бір бел сегменті"
    ],
    [
     "Проверьте вывод: Мозговая перфузия не описывает поясничный сегмент.",
     "Check the inference: Cerebral perfusion is not a lumbar finding.",
     "Қорытындыны тексеріңіз: Ми перфузиясы бел сегментінің дерегі емес."
    ],
    [
     "Мозговая перфузия не описывает поясничный сегмент.",
     "Cerebral perfusion is not a lumbar finding.",
     "Ми перфузиясы бел сегментінің дерегі емес."
    ]
   ],
   [
    "2",
    [
     "Только периферические нервы ног",
     "Leg peripheral nerves only",
     "Тек аяқтың шеткі жүйкелері"
    ],
    [
     "Проверьте вывод: На карте изменение внутричерепное.",
     "Check the inference: The map shows an intracranial change.",
     "Қорытындыны тексеріңіз: Картада басішілік өзгеріс бар."
    ],
    [
     "На карте изменение внутричерепное.",
     "The map shows an intracranial change.",
     "Картада басішілік өзгеріс бар."
    ]
   ],
   [
    "3",
    [
     "Двустороннее переднее церебральное вовлечение",
     "Bilateral anterior cerebral involvement",
     "Екі жақты алдыңғы церебралдық қатысу"
    ],
    [
     "В карте отмечено: Два бассейна были гипоперфузированы.",
     "Chart observation: The two territories were hypoperfused.",
     "Картадағы бақылау: Екі бассейнде гипоперфузия болған."
    ],
    [
     "Два бассейна были гипоперфузированы.",
     "The two territories were hypoperfused.",
     "Екі бассейнде гипоперфузия болған."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 1,
  "title": [
   "Одна точка, две стороны",
   "One site, both sides",
   "Бір жер, екі жақ"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "На ангиограмме правый сегмент A1 отсутствовал, единственный левый A1 был окклюзирован.",
   "The right A1 segment was absent; the single left A1 was occluded.",
   "Оң A1 сегменті болмаған, жалғыз сол A1 бітелген."
  ],
  "task": [
   "Как один очаг дал двусторонний эффект?",
   "How could one blockage have bilateral effects?",
   "Бір бітелу екі жаққа қалай әсер етті?"
  ],
  "mechanism": [
   "Вариант строения делает левый приток общим для двух территорий.",
   "Anatomical variation made the left inflow shared by both territories.",
   "Құрылым нұсқасы сол кірісті екі аймаққа ортақ еткен."
  ],
  "options": [
   [
    "1",
    [
     "Обязательны две отдельные закупорки",
     "Two independent occlusions are necessary",
     "Екі бөлек бітелу міндетті"
    ],
    [
     "Проверьте вывод: Правая ветвь отсутствовала, а не была окклюзирована.",
     "Check the inference: The right branch was absent, not occluded.",
     "Қорытындыны тексеріңіз: Оң тармақ бітелмей, болмаған."
    ],
    [
     "Правая ветвь отсутствовала, а не была окклюзирована.",
     "The right branch was absent, not occluded.",
     "Оң тармақ бітелмей, болмаған."
    ]
   ],
   [
    "2",
    [
     "Общий источник кровотока",
     "Shared arterial inflow",
     "Қан ағысының ортақ көзі"
    ],
    [
     "В карте отмечено: Обе стороны зависели от одного A1.",
     "Chart observation: Both sides depended on one A1.",
     "Картадағы бақылау: Екі жақ бір A1-ге тәуелді болды."
    ],
    [
     "Обе стороны зависели от одного A1.",
     "Both sides depended on one A1.",
     "Екі жақ бір A1-ге тәуелді болды."
    ]
   ],
   [
    "3",
    [
     "Периферический путь между ногами",
     "A peripheral pathway between the legs",
     "Екі аяқ арасындағы шеткі жол"
    ],
    [
     "Проверьте вывод: Это не объясняет сосудистый вариант.",
     "Check the inference: This does not explain the vascular anatomy.",
     "Қорытындыны тексеріңіз: Бұл тамырлық нұсқаны түсіндірмейді."
    ],
    [
     "Это не объясняет сосудистый вариант.",
     "This does not explain the vascular anatomy.",
     "Бұл тамырлық нұсқаны түсіндірмейді."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 0,
  "title": [
   "Третьи сутки",
   "Day three",
   "Үшінші тәулік"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Сила ног улучшилась и пациент ходил сам, но стали яснее ригидность и замедленность.",
   "Leg power recovered enough for independent walking, but rigidity and slowness became clearer.",
   "Аяқ күші жақсарып, өздігінен жүрді, бірақ ригидтік пен баяулық айқынырақ болды."
  ],
  "task": [
   "Что показывает разная динамика?",
   "What does the differing course show?",
   "Әртүрлі динамика нені көрсетеді?"
  ],
  "mechanism": [
   "Сила, запуск и стиль ходьбы зависят от пересекающихся, но не тождественных сетей.",
   "Strength, initiation and gait style depend on overlapping but nonidentical networks.",
   "Күш, бастау және жүріс үлгісі қиылысатын, бірақ бірдей емес желілерге тәуелді."
  ],
  "options": [
   [
    "1",
    [
     "Моторные компоненты менялись неодинаково",
     "Motor components evolved differently",
     "Қимыл құрамдары әртүрлі өзгерді"
    ],
    [
     "В карте отмечено: Восстановление силы не устранило ригидность.",
     "Chart observation: Strength recovery did not eliminate rigidity.",
     "Картадағы бақылау: Күштің қалпына келуі ригидтікті жоймады."
    ],
    [
     "Восстановление силы не устранило ригидность.",
     "Strength recovery did not eliminate rigidity.",
     "Күштің қалпына келуі ригидтікті жоймады."
    ]
   ],
   [
    "2",
    [
     "Все функции полностью нормализовались",
     "All functions normalized",
     "Барлық қызмет қалыпқа келді"
    ],
    [
     "Проверьте вывод: Сохранилась замедленность.",
     "Check the inference: Slowness remained.",
     "Қорытындыны тексеріңіз: Баяулық сақталды."
    ],
    [
     "Сохранилась замедленность.",
     "Slowness remained.",
     "Баяулық сақталды."
    ]
   ],
   [
    "3",
    [
     "Парез ног стал тяжелее",
     "Leg weakness worsened",
     "Аяқ әлсіздігі күшейді"
    ],
    [
     "Проверьте вывод: Появилась возможность ходить без помощи.",
     "Check the inference: He could walk unaided.",
     "Қорытындыны тексеріңіз: Көмексіз жүре алды."
    ],
    [
     "Появилась возможность ходить без помощи.",
     "He could walk unaided.",
     "Көмексіз жүре алды."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 2,
  "title": [
   "Сеть и предел",
   "Network and limits",
   "Желі және шек"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "На МРТ поражены базолобные области и глубокие структуры с обеих сторон.",
   "MRI showed bilateral basal frontal and deep structural involvement.",
   "МРТ екі жақта базалдық маңдай мен терең құрылымдардың зақымын көрсетті."
  ],
  "task": [
   "Какой итог лучше подтверждён?",
   "Which conclusion is best supported?",
   "Қай қорытынды жақсырақ негізделген?"
  ],
  "mechanism": [
   "Сопутствующая сонливость и многозонное поражение не позволяют приписать апатию единственной области.",
   "Drowsiness and multiregional injury prevent attribution of apathy to one single area.",
   "Ұйқышылдық пен көпаймақты зақым апатияны жалғыз аймаққа телуге жол бермейді."
  ],
  "options": [
   [
    "1",
    [
     "Доказана роль только одной извилины",
     "Only one gyrus is proven causal",
     "Тек бір иірім себеп екені дәлелденді"
    ],
    [
     "Проверьте вывод: Очаги обнаружены в нескольких областях.",
     "Check the inference: Lesions spanned several regions.",
     "Қорытындыны тексеріңіз: Ошақтар бірнеше аймақта болған."
    ],
    [
     "Очаги обнаружены в нескольких областях.",
     "Lesions spanned several regions.",
     "Ошақтар бірнеше аймақта болған."
    ]
   ],
   [
    "2",
    [
     "Установлен первичный психический диагноз",
     "A primary psychiatric diagnosis is established",
     "Бастапқы психикалық диагноз анықталды"
    ],
    [
     "Проверьте вывод: Острый сосудистый контекст остаётся решающим.",
     "Check the inference: The acute vascular context remains central.",
     "Қорытындыны тексеріңіз: Жедел тамырлық мәнмәтін негізгі болып қалады."
    ],
    [
     "Острый сосудистый контекст остаётся решающим.",
     "The acute vascular context remains central.",
     "Жедел тамырлық мәнмәтін негізгі болып қалады."
    ]
   ],
   [
    "3",
    [
     "Вовлечены лобно-подкорковые сети",
     "Frontosubcortical networks are implicated",
     "Маңдай-қыртысасты желілер қатысқан"
    ],
    [
     "В карте отмечено: Моторный и поведенческий профиль согласуется с распределением.",
     "Chart observation: Motor and behavioral profiles fit the distribution.",
     "Картадағы бақылау: Қимыл және мінез үлгісі таралуға сәйкес."
    ],
    [
     "Моторный и поведенческий профиль согласуется с распределением.",
     "Motor and behavioral profiles fit the distribution.",
     "Қимыл және мінез үлгісі таралуға сәйкес."
    ]
   ]
  ]
 }
] as const;
export function m16R42(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m16R42Id,moduleId:16,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"published-case",documented:metadata.documented.map(copy),adaptationNote:copy(metadata.adapt),citations:[{title:"Forsberg et al. Bilateral anterior cerebral artery infarction presenting with acute paraparesis and parkinsonism.",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6927436/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-16-"+m16R42Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
