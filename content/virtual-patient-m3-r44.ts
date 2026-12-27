import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m3R44Id = "hiccups-with-a-medullary-lesion";
const metadata = {
 "patient": [
  "Виртуальный пациент, 31 лет",
  "Fictional patient, age 31",
  "Ойдан шығарылған пациент, 31 жаста"
 ],
 "title": [
  "Упорная икота и тошнота",
  "Persistent hiccups and nausea",
  "Тоқтамайтын ықылық пен жүрек айнуы"
 ],
 "opening": [
  "У 31-летней женщины несколько дней сохраняются икота и рвота. Первичное обследование живота не выявило объяснения.",
  "A 31-year-old has several days of hiccups and vomiting. The initial abdominal assessment has not explained them.",
  "31 жастағы әйел бірнеше күн ықылықтап, құсады. Іш қуысының алғашқы тексеруі себеп таппады."
 ],
 "summary": [
  "Клинико-МРТ совпадение и AQP4-IgG поддерживают поражение астроцитарной системы в области area postrema, не измеряя клеточную гибель напрямую.",
  "Converging clinical, imaging and AQP4-IgG findings support astrocytic involvement around the area postrema without directly measuring cell death.",
  "Клиника, МРТ және AQP4-IgG сәйкестігі area postrema маңындағы астроциттік зақымды қолдайды, бірақ жасуша өлімін тікелей өлшемейді."
 ],
 "note": [
  "Вымышленный клинический случай; данные условны, это не медицинский совет.",
  "Fictional clinical history; findings are illustrative, not medical advice.",
  "Ойдан шығарылған клиникалық жағдай; деректер шартты, медициналық кеңес емес."
 ],
 "adapt": [
  "Ссылка подтверждает физиологический принцип, а не описывает этого вымышленного пациента.",
  "The reference supports the physiological principle, not this fictional patient.",
  "Сілтеме осы ойдан шығарылған пациентті емес, физиологиялық қағиданы негіздейді."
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
 "documented": []
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 2,
  "title": [
   "Темп жалоб",
   "Symptom course",
   "Шағым ағымы"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Икота и рвота продолжаются несколько дней и не привязаны только к еде.",
   "Hiccups and vomiting persist for days without a consistent meal trigger.",
   "Ықылық пен құсу бірнеше күн, тек тамақпен байланысты емес."
  ],
  "task": [
   "Как лучше описать ведущий рисунок?",
   "What best describes the presenting pattern?",
   "Басты үлгіні қалай сипаттаймыз?"
  ],
  "mechanism": [
   "Упорная пара симптомов важнее отдельной краткой реакции на раздражитель.",
   "A persistent symptom pair differs from an isolated transient response.",
   "Тұрақты жұп қысқа жалғыз реакциядан бөлек."
  ],
  "options": [
   [
    "1",
    [
     "Один эпизод сразу после еды",
     "One episode immediately after eating",
     "Тамақтан соң бір эпизод"
    ],
    [
     "Проверьте вывод: Такая связь не описана.",
     "Check the inference: That timing was not reported.",
     "Қорытындыны тексеріңіз: Ондай уақыт байланысы берілмеген."
    ],
    [
     "Такая связь не описана.",
     "That timing was not reported.",
     "Ондай уақыт байланысы берілмеген."
    ]
   ],
   [
    "2",
    [
     "Только нарушение аппетита",
     "Loss of appetite alone",
     "Тек тәбет бұзылысы"
    ],
    [
     "Проверьте вывод: Икота и рвота наблюдались напрямую.",
     "Check the inference: Hiccups and vomiting are documented directly.",
     "Қорытындыны тексеріңіз: Ықылық пен құсу тікелей тіркелген."
    ],
    [
     "Икота и рвота наблюдались напрямую.",
     "Hiccups and vomiting are documented directly.",
     "Ықылық пен құсу тікелей тіркелген."
    ]
   ],
   [
    "3",
    [
     "Стойкая икота с тошнотой и рвотой",
     "Persistent hiccups with nausea and vomiting",
     "Тұрақты ықылық, жүрек айнуы және құсу"
    ],
    [
     "В карте отмечено: Жалобы многодневные и сочетанные.",
     "Chart observation: The symptoms recur together over days.",
     "Картадағы бақылау: Белгілер бірнеше күн қатар жүреді."
    ],
    [
     "Жалобы многодневные и сочетанные.",
     "The symptoms recur together over days.",
     "Белгілер бірнеше күн қатар жүреді."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 1,
  "title": [
   "Начальный поиск",
   "Initial evaluation",
   "Бастапқы тексеру"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "При первом обследовании живота причины не найдено; симптомы продолжаются.",
   "Initial abdominal evaluation does not explain the continuing symptoms.",
   "Іш қуысының алғашқы тексеруі жалғасып жатқан белгілерді түсіндірмеді."
  ],
  "task": [
   "Что даёт отрицательный результат?",
   "How should the negative evaluation be used?",
   "Теріс нәтиже не береді?"
  ],
  "mechanism": [
   "Необъяснённые симптомы требуют расширения локализации, а не автоматического исключения всех причин.",
   "Unexplained symptoms warrant wider localization, not automatic exclusion of every other cause.",
   "Түсініксіз белгілер орынды кеңейтуді қажет етеді, барлық өзге себепті бірден жоққа шығармайды."
  ],
  "options": [
   [
    "1",
    [
     "Окончательно исключить любое заболевание ЖКТ",
     "Exclude every gastrointestinal disorder",
     "Барлық асқазан-ішек ауруын түпкілікті жоққа шығару"
    ],
    [
     "Проверьте вывод: Одно обследование не всё исключает.",
     "Check the inference: One assessment cannot exclude everything.",
     "Қорытындыны тексеріңіз: Бір тексеру бәрін жоққа шығармайды."
    ],
    [
     "Одно обследование не всё исключает.",
     "One assessment cannot exclude everything.",
     "Бір тексеру бәрін жоққа шығармайды."
    ]
   ],
   [
    "2",
    [
     "Добавить центральный механизм к сравнению",
     "Consider a central mechanism in the differential",
     "Орталық механизмді салыстыруға қосу"
    ],
    [
     "В карте отмечено: Первая версия пока не объяснила симптомы.",
     "Chart observation: The first hypothesis has not explained the symptoms.",
     "Картадағы бақылау: Бірінші болжам белгіні әзір түсіндірмеді."
    ],
    [
     "Первая версия пока не объяснила симптомы.",
     "The first hypothesis has not explained the symptoms.",
     "Бірінші болжам белгіні әзір түсіндірмеді."
    ]
   ],
   [
    "3",
    [
     "Доказать центральную причину уже сейчас",
     "Declare a proven central cause now",
     "Орталық себепті қазір дәлелденді деу"
    ],
    [
     "Проверьте вывод: Подтверждающих данных пока нет.",
     "Check the inference: Confirming evidence is not yet available.",
     "Қорытындыны тексеріңіз: Растайтын дерек әзір жоқ."
    ],
    [
     "Подтверждающих данных пока нет.",
     "Confirming evidence is not yet available.",
     "Растайтын дерек әзір жоқ."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 0,
  "title": [
   "Карта связей",
   "Pathway map",
   "Байланыс картасы"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "В осмотре нет ведущего пареза; характер жалоб вегетативный и висцеральный.",
   "No dominant paresis is recorded; symptoms are visceral and autonomic.",
   "Басым парез жоқ, белгілер висцералдық және вегетативтік."
  ],
  "task": [
   "Какой нейронный контур стоит сопоставить с жалобой?",
   "Which circuit is relevant to the symptoms?",
   "Шағымды қай желімен салыстыру керек?"
  ],
  "mechanism": [
   "Дорсальный продолговатый мозг содержит узлы висцеральной регуляции и рвотного ответа.",
   "The dorsal medulla includes visceral and emetic control nodes.",
   "Сопақша мидың арқағында висцералдық және құсу жауабы түйіндері бар."
  ],
  "options": [
   [
    "1",
    [
     "Дорсальные висцеральные узлы ствола",
     "Dorsal brainstem visceral nodes",
     "Ми бағанының дорсалдық висцералдық түйіндері"
    ],
    [
     "В карте отмечено: Профиль лучше согласуется с этим контуром.",
     "Chart observation: The symptoms fit that circuit better.",
     "Картадағы бақылау: Белгілер осы желіге жақсырақ сай."
    ],
    [
     "Профиль лучше согласуется с этим контуром.",
     "The symptoms fit that circuit better.",
     "Белгілер осы желіге жақсырақ сай."
    ]
   ],
   [
    "2",
    [
     "Путь сгибания стопы",
     "Foot flexion pathway",
     "Табан бүгу жолы"
    ],
    [
     "Проверьте вывод: Характерной двигательной жалобы нет.",
     "Check the inference: A corresponding motor complaint is absent.",
     "Қорытындыны тексеріңіз: Сәйкес қимыл шағымы жоқ."
    ],
    [
     "Характерной двигательной жалобы нет.",
     "A corresponding motor complaint is absent.",
     "Сәйкес қимыл шағымы жоқ."
    ]
   ],
   [
    "3",
    [
     "Первичная зрительная сеть",
     "Primary visual network",
     "Бастапқы көру желісі"
    ],
    [
     "Проверьте вывод: Жалобы не зрительные.",
     "Check the inference: The symptoms are not visual.",
     "Қорытындыны тексеріңіз: Шағымдар көруге қатысты емес."
    ],
    [
     "Жалобы не зрительные.",
     "The symptoms are not visual.",
     "Шағымдар көруге қатысты емес."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 2,
  "title": [
   "Область на МРТ",
   "MRI region",
   "МРТ аймағы"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "МРТ показывает поражение у дна IV желудочка в дорсальном отделе продолговатого мозга.",
   "MRI shows a lesion near the fourth ventricular floor in the dorsal medulla.",
   "МРТ төртінші қарынша түбіне жақын дорсалдық сопақша мида ошақ көрсетті."
  ],
  "task": [
   "Что связывает карту и симптомы?",
   "What links the image to symptoms?",
   "Сурет пен белгіні не байланыстырады?"
  ],
  "mechanism": [
   "Area postrema соседствует с дном IV желудочка и чувствительна к гуморальным сигналам.",
   "Area postrema lies near the fourth ventricular floor and responds to humoral signals.",
   "Area postrema төртінші қарынша түбіне жақын және гуморальдық сигналға сезімтал."
  ],
  "options": [
   [
    "1",
    [
     "Очаг в поясничном сегменте",
     "Lumbar spinal lesion",
     "Бел сегментіндегі ошақ"
    ],
    [
     "Проверьте вывод: Снимок описывает продолговатый мозг.",
     "Check the inference: The image concerns the medulla.",
     "Қорытындыны тексеріңіз: Сурет сопақша миға қатысты."
    ],
    [
     "Снимок описывает продолговатый мозг.",
     "The image concerns the medulla.",
     "Сурет сопақша миға қатысты."
    ]
   ],
   [
    "2",
    [
     "Прямая классификация опухоли",
     "Direct tumor classification",
     "Ісікті тікелей жіктеу"
    ],
    [
     "Проверьте вывод: Такая классификация не следует из расположения.",
     "Check the inference: Location alone does not classify a tumor.",
     "Қорытындыны тексеріңіз: Орны ісік түрін анықтамайды."
    ],
    [
     "Такая классификация не следует из расположения.",
     "Location alone does not classify a tumor.",
     "Орны ісік түрін анықтамайды."
    ]
   ],
   [
    "3",
    [
     "Вовлечение зоны area postrema",
     "Area postrema region involvement",
     "Area postrema аймағының қатысуы"
    ],
    [
     "В карте отмечено: Локализация согласуется со стойкой икотой и рвотой.",
     "Chart observation: Location fits the persistent hiccups and vomiting.",
     "Картадағы бақылау: Орны тұрақты ықылық пен құсуға сай."
    ],
    [
     "Локализация согласуется со стойкой икотой и рвотой.",
     "Location fits the persistent hiccups and vomiting.",
     "Орны тұрақты ықылық пен құсуға сай."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 1,
  "title": [
   "Клеточная мишень",
   "Cellular target",
   "Жасушалық нысана"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "В сыворотке положителен AQP4-IgG, подтверждён клеточным методом.",
   "Serum AQP4-IgG is positive on a cell-based assay.",
   "Сарысуда AQP4-IgG жасушалық талдаумен оң."
  ],
  "task": [
   "С каким клеточным компонентом связан маркер?",
   "Which cellular component is associated with the marker?",
   "Маркер қай жасушалық бөлікпен байланысты?"
  ],
  "mechanism": [
   "Аквапорин-4 находится преимущественно в астроцитарных мембранах и связан с водным обменом.",
   "Aquaporin-4 is enriched in astrocytic membranes and participates in water homeostasis.",
   "Аквапорин-4 астроцит мембранасында мол және су гомеостазына қатысады."
  ],
  "options": [
   [
    "1",
    [
     "Рецептор нервно-мышечного синапса",
     "A neuromuscular receptor",
     "Жүйке-бұлшықет синапсының рецепторы"
    ],
    [
     "Проверьте вывод: Это не мишень данного анализа.",
     "Check the inference: That is not the assay target.",
     "Қорытындыны тексеріңіз: Бұл талдаудың нысанасы емес."
    ],
    [
     "Это не мишень данного анализа.",
     "That is not the assay target.",
     "Бұл талдаудың нысанасы емес."
    ]
   ],
   [
    "2",
    [
     "Астроцитарный водный канал",
     "An astrocytic water channel",
     "Астроциттің су арнасы"
    ],
    [
     "В карте отмечено: Иммунная мишень согласуется с астроцитарным компонентом.",
     "Chart observation: The immune target is consistent with astrocytic involvement.",
     "Картадағы бақылау: Иммундық нысана астроцит қатысуына сәйкес."
    ],
    [
     "Иммунная мишень согласуется с астроцитарным компонентом.",
     "The immune target is consistent with astrocytic involvement.",
     "Иммундық нысана астроцит қатысуына сәйкес."
    ]
   ],
   [
    "3",
    [
     "Митохондриальный фермент мышц",
     "A muscle mitochondrial enzyme",
     "Бұлшықет митохондриялық ферменті"
    ],
    [
     "Проверьте вывод: Маркер относится к мембранному каналу.",
     "Check the inference: The marker concerns a membrane channel.",
     "Қорытындыны тексеріңіз: Маркер мембраналық арнаға қатысты."
    ],
    [
     "Маркер относится к мембранному каналу.",
     "The marker concerns a membrane channel.",
     "Маркер мембраналық арнаға қатысты."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 0,
  "title": [
   "Интеграция",
   "Integration",
   "Біріктіру"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Есть стойкий синдром, соответствующая локализация и специфичный маркер; клеточной биопсии нет.",
   "A persistent syndrome, matching site and specific marker agree; no biopsy was taken.",
   "Тұрақты синдром, сәйкес орын және арнайы маркер бар; биопсия жасалмаған."
  ],
  "task": [
   "Что доказательства позволяют сказать?",
   "What does the evidence support?",
   "Дәлелдер не айтуға мүмкіндік береді?"
  ],
  "mechanism": [
   "Совпадение клиники, топографии и маркера поддерживает модель; оно не измеряет состояние каждой клетки.",
   "Clinical, topographic and serologic convergence supports a mechanism without measuring each cell.",
   "Клиника, орын және маркер үйлесімі механизмді қолдайды, бірақ әр жасушаны өлшемейді."
  ],
  "options": [
   [
    "1",
    [
     "Клинически вероятно AQP4-связанное вовлечение",
     "AQP4-associated involvement is clinically likely",
     "AQP4-ке байланысты қатысу клиникалық ықтимал"
    ],
    [
     "В карте отмечено: Независимые данные согласуются.",
     "Chart observation: Independent findings converge.",
     "Картадағы бақылау: Тәуелсіз дерек үйлеседі."
    ],
    [
     "Независимые данные согласуются.",
     "Independent findings converge.",
     "Тәуелсіз дерек үйлеседі."
    ]
   ],
   [
    "2",
    [
     "Погибло точное число астроцитов",
     "An exact count of astrocytes died",
     "Астроциттің нақты саны өлген"
    ],
    [
     "Проверьте вывод: Число не измерено.",
     "Check the inference: The count was not measured.",
     "Қорытындыны тексеріңіз: Саны өлшенбеген."
    ],
    [
     "Число не измерено.",
     "The count was not measured.",
     "Саны өлшенбеген."
    ]
   ],
   [
    "3",
    [
     "Икота сама устанавливает диагноз",
     "Hiccups alone establish the diagnosis",
     "Ықылық жеке диагноз қояды"
    ],
    [
     "Проверьте вывод: Икота неспецифична вне контекста.",
     "Check the inference: Hiccups are nonspecific outside context.",
     "Қорытындыны тексеріңіз: Ықылық мәнмәтінсіз бейспецификалық."
    ],
    [
     "Икота неспецифична вне контекста.",
     "Hiccups are nonspecific outside context.",
     "Ықылық мәнмәтінсіз бейспецификалық."
    ]
   ]
  ]
 }
] as const;
export function m3R44(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m3R44Id,moduleId:3,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Shosha et al. Area postrema syndrome: Frequency, criteria, and severity in AQP4-IgG-positive NMOSD.",href:"https://pubmed.ncbi.nlm.nih.gov/30258024/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R44Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
