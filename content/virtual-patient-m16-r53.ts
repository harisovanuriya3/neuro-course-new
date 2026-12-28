import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m16R53Id = "new-details-old-gaps";
const metadata = {
 "patient": [
  "Виртуальный пациент, 34 лет",
  "Fictional patient, age 34",
  "Ойдан шығарылған пациент, 34 жаста"
 ],
 "title": [
  "Новые сведения и старые пробелы",
  "New details and old gaps",
  "Жаңа мәлімет және бұрынғы бос аралық"
 ],
 "opening": [
  "34-летний пациент помнит, что произошло на вчерашнем приёме, но затрудняется вспоминать отдельные события собственной жизни. Нейропсихолог составляет карту сохранных и уязвимых функций.",
  "A 34-year-old can recall yesterday's appointment but struggles to retrieve particular events from their past. The clinician maps preserved and vulnerable functions.",
  "34 жастағы пациент кешегі қабылдауды есте сақтайды, бірақ өз өміріндегі кей оқиғаларды еске түсіру қиын. Нейропсихолог сақталған және осал қызметтерді бөледі."
 ],
 "summary": [
  "Автобиографическое воспоминание, личные факты и новое обучение можно разделить пробами; расхождение не доказывает утрату следа или единственный механизм.",
  "Autobiographical recollection, personal facts and new learning can be compared with separate tests; dissociation does not prove lost storage or a unique mechanism.",
  "Өмірбаяндық еске түсіру, жеке дерек және жаңа үйрену бөлек сыналады; айырма іздің жоғалуын не жалғыз механизмді дәлелдемейді."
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
  "correct": 0,
  "title": [
   "Время воспоминания",
   "Time of the memory",
   "Естеліктің уақыты"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Из прошлого трудно вызвать личные сцены; вчерашний визит узнаёт.",
   "Past personal scenes are hard to retrieve; yesterday's visit is recalled.",
   "Бұрынғы жеке көріністерді еске алу қиын; кешегі қабылдауды есіне алады."
  ],
  "task": [
   "Как разделить жалобу?",
   "How can the complaint be partitioned?",
   "Шағымды қалай бөлеміз?"
  ],
  "mechanism": [
   "Нарушение памяти о прошлом не тождественно невозможности кодировать новое.",
   "Difficulty with the past is distinct from failure to encode new material.",
   "Бұрынғыны еске алу қиындығы жаңаны кодтау сәтсіздігіне тең емес."
  ],
  "options": [
   [
    "1",
    [
     "Прошлое вспоминание и новое запоминание отдельно",
     "Past recollection and new encoding separately",
     "Бұрынғы еске түсіру мен жаңа есте сақтауды бөлек"
    ],
    [
     "В карте отмечено: Сохранность различается по времени.",
     "Chart observation: Retention differs by interval.",
     "Картадағы бақылау: Сақталу уақыт аралығына қарай өзгереді."
    ],
    [
     "Сохранность различается по времени.",
     "Retention differs by interval.",
     "Сақталу уақыт аралығына қарай өзгереді."
    ]
   ],
   [
    "2",
    [
     "Обе функции считать одинаково потерянными",
     "Assume both are equally lost",
     "Екі қызмет бірдей жоғалған деу"
    ],
    [
     "Проверьте вывод: Недавний эпизод пациент помнит.",
     "Check the inference: The recent episode is recalled.",
     "Қорытындыны тексеріңіз: Жуық оқиға есте."
    ],
    [
     "Недавний эпизод пациент помнит.",
     "The recent episode is recalled.",
     "Жуық оқиға есте."
    ]
   ],
   [
    "3",
    [
     "Только смена уровня бодрствования",
     "Only a change in alertness",
     "Тек сергектіктің өзгеруі"
    ],
    [
     "Проверьте вывод: Жалоба связана с конкретными периодами памяти.",
     "Check the inference: The complaint concerns specific periods of memory.",
     "Қорытындыны тексеріңіз: Шағым естің белгілі кезеңдеріне қатысты."
    ],
    [
     "Жалоба связана с конкретными периодами памяти.",
     "The complaint concerns specific periods of memory.",
     "Шағым естің белгілі кезеңдеріне қатысты."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 2,
  "title": [
   "Факт и сцена",
   "Fact and scene",
   "Дерек пен көрініс"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Называет старую работу, но не приводит деталей отдельного рабочего дня.",
   "The patient names a former workplace but cannot describe one particular workday.",
   "Бұрынғы жұмысын атайды, бірақ бір жұмыс күнінің бөлшегін айтпайды."
  ],
  "task": [
   "Какой вид воспоминания сильнее зависит от контекста?",
   "Which content depends more on contextual recollection?",
   "Қай мазмұн мәнмәтіндік еске көбірек тәуелді?"
  ],
  "mechanism": [
   "Знание названия работы не требует переживания конкретного места и времени.",
   "Knowing a workplace does not require re-experiencing a particular time or place.",
   "Жұмыс орнын білу нақты уақыт пен орынды қайта сезінуді талап етпейді."
  ],
  "options": [
   [
    "1",
    [
     "Название рабочего места",
     "The workplace name",
     "Жұмыс орнының атауы"
    ],
    [
     "Проверьте вывод: Название было известно.",
     "Check the inference: The name was available.",
     "Қорытындыны тексеріңіз: Атау белгілі болды."
    ],
    [
     "Название было известно.",
     "The name was available.",
     "Атау белгілі болды."
    ]
   ],
   [
    "2",
    [
     "Повтор слова за исследователем",
     "Repeating the examiner's word",
     "Тексеруші сөзін қайталау"
    ],
    [
     "Проверьте вывод: Такое повторение не проверяет давний эпизод.",
     "Check the inference: That is not a remote event test.",
     "Қорытындыны тексеріңіз: Бұл бұрынғы оқиғаны тексермейді."
    ],
    [
     "Такое повторение не проверяет давний эпизод.",
     "That is not a remote event test.",
     "Бұл бұрынғы оқиғаны тексермейді."
    ]
   ],
   [
    "3",
    [
     "Воспоминание отдельной сцены",
     "Recollection of one specific scene",
     "Нақты бір көріністі еске алу"
    ],
    [
     "В карте отмечено: Для сцены важны детали события.",
     "Chart observation: A scene requires event details.",
     "Картадағы бақылау: Көрініске оқиға бөлшектері қажет."
    ],
    [
     "Для сцены важны детали события.",
     "A scene requires event details.",
     "Көрініске оқиға бөлшектері қажет."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 1,
  "title": [
   "Подсказка без внушения",
   "Nonsuggestive cue",
   "Иландырмайтын ишара"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Нейтральное название улицы иногда вызывает деталь, которая затем независимо подтверждается.",
   "A neutral street name sometimes elicits a detail later independently confirmed.",
   "Бейтарап көше атауы кейде кейін тәуелсіз расталатын бөлшекті еске түсіреді."
  ],
  "task": [
   "Как интерпретировать появление детали?",
   "How should the returned detail be interpreted?",
   "Еске түскен бөлшекті қалай түсіндіреміз?"
  ],
  "mechanism": [
   "Эффект подсказки совместим с ограничением доступа, но не измеряет все следы памяти.",
   "Cue benefit fits limited access, but does not measure all memory traces.",
   "Ишара әсері қолжетімділік шектелуіне сай, бірақ барлық ес ізін өлшемейді."
  ],
  "options": [
   [
    "1",
    [
     "Вся память о прошлом была утрачена",
     "All prior memory was erased",
     "Бұрынғы ес түгел өшкен"
    ],
    [
     "Проверьте вывод: Некоторые детали удалось извлечь.",
     "Check the inference: Some details became accessible.",
     "Қорытындыны тексеріңіз: Кей бөлшек қолжетімді болды."
    ],
    [
     "Некоторые детали удалось извлечь.",
     "Some details became accessible.",
     "Кей бөлшек қолжетімді болды."
    ]
   ],
   [
    "2",
    [
     "Доступ к некоторым деталям меняется",
     "Access to some details is variable",
     "Кей бөлшекке қолжетімділік өзгермелі"
    ],
    [
     "В карте отмечено: В одном условии появились проверяемые сведения.",
     "Chart observation: Verifiable information emerged in one condition.",
     "Картадағы бақылау: Бір жағдайда тексерілетін мәлімет пайда болды."
    ],
    [
     "В одном условии появились проверяемые сведения.",
     "Verifiable information emerged in one condition.",
     "Бір жағдайда тексерілетін мәлімет пайда болды."
    ]
   ],
   [
    "3",
    [
     "Подсказка восстановила каждую сцену",
     "Cueing recovered every scene",
     "Ишара барлық көріністі қалпына келтірді"
    ],
    [
     "Проверьте вывод: Возникали лишь отдельные детали.",
     "Check the inference: Only selected details emerged.",
     "Қорытындыны тексеріңіз: Тек жеке бөлшектер пайда болды."
    ],
    [
     "Возникали лишь отдельные детали.",
     "Only selected details emerged.",
     "Тек жеке бөлшектер пайда болды."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 0,
  "title": [
   "Новая информация",
   "New information",
   "Жаңа ақпарат"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "После задержки правильно узнаёт несколько новых изображений.",
   "After a delay the patient recognizes several novel pictures accurately.",
   "Кідірістен кейін пациент бірнеше жаңа суретті дұрыс таниды."
  ],
  "task": [
   "Что этим проверено?",
   "What has been tested?",
   "Бұл нені тексерді?"
  ],
  "mechanism": [
   "Узнавание недавно предъявленного материала оценивает определённый компонент антероградной памяти.",
   "Recognition of recently presented material tests one anterograde memory component.",
   "Жуықта ұсынылған материалды тану антероградтық естің бір бөлігі."
  ],
  "options": [
   [
    "1",
    [
     "Сохранность нового узнавания в данной задаче",
     "Preserved new recognition in this task",
     "Осы тапсырмада жаңа тану сақталған"
    ],
    [
     "В карте отмечено: Материал был новым для теста.",
     "Chart observation: The material was newly presented.",
     "Картадағы бақылау: Материал тестке жаңадан көрсетілген."
    ],
    [
     "Материал был новым для теста.",
     "The material was newly presented.",
     "Материал тестке жаңадан көрсетілген."
    ]
   ],
   [
    "2",
    [
     "Полная сохранность всех видов нового обучения",
     "Completely intact learning in every domain",
     "Жаңа үйренудің барлық түрі сақталған"
    ],
    [
     "Проверьте вывод: Это одна проба узнавания.",
     "Check the inference: This is one recognition task.",
     "Қорытындыны тексеріңіз: Бұл бір тану сынамасы."
    ],
    [
     "Это одна проба узнавания.",
     "This is one recognition task.",
     "Бұл бір тану сынамасы."
    ]
   ],
   [
    "3",
    [
     "Отсутствие старых воспоминаний доказано",
     "Absence of old memories is proven",
     "Ескі естеліктер жоқ екені дәлелденді"
    ],
    [
     "Проверьте вывод: Проба относится к новым фотографиям.",
     "Check the inference: The test concerns new photographs.",
     "Қорытындыны тексеріңіз: Сынама жаңа суреттерге қатысты."
    ],
    [
     "Проба относится к новым фотографиям.",
     "The test concerns new photographs.",
     "Сынама жаңа суреттерге қатысты."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 2,
  "title": [
   "Альтернативы",
   "Alternatives",
   "Баламалар"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Рутинная МРТ без найденного объясняющего очага; симптомы и проверяемые ответы сохраняются.",
   "Routine MRI finds no explanatory lesion; symptoms and test findings remain.",
   "Кәдімгі МРТ түсіндіретін ошақ таппады; белгілер мен сынама деректері бар."
  ],
  "task": [
   "Что нельзя заключить из МРТ одной?",
   "What cannot be inferred from MRI alone?",
   "Тек МРТ-дан нені тұжырымдай алмаймыз?"
  ],
  "mechanism": [
   "Отсутствие видимого структурного очага не является положительным измерением определённой причины.",
   "No visible structural lesion is not a positive test for a specific cause.",
   "Көрінетін ошақтың жоқтығы нақты себептің оң дәлелі емес."
  ],
  "options": [
   [
    "1",
    [
     "На снимке не найден большой объясняющий очаг",
     "No large explanatory lesion was found on imaging",
     "Суретте үлкен түсіндіретін ошақ табылмаған"
    ],
    [
     "Проверьте вывод: Это прямо описанный результат.",
     "Check the inference: That is the reported observation.",
     "Қорытындыны тексеріңіз: Бұл тікелей сипатталған нәтиже."
    ],
    [
     "Это прямо описанный результат.",
     "That is the reported observation.",
     "Бұл тікелей сипатталған нәтиже."
    ]
   ],
   [
    "2",
    [
     "Поведенческие тесты остаются информативными",
     "Behavioral tests remain informative",
     "Мінез-құлық сынақтары ақпаратты болып қалады"
    ],
    [
     "Проверьте вывод: Они дополняют структурный осмотр.",
     "Check the inference: They complement structural evaluation.",
     "Қорытындыны тексеріңіз: Олар құрылымдық тексеруді толықтырады."
    ],
    [
     "Они дополняют структурный осмотр.",
     "They complement structural evaluation.",
     "Олар құрылымдық тексеруді толықтырады."
    ]
   ],
   [
    "3",
    [
     "Единственная причина нарушения уже установлена",
     "The sole cause is already established",
     "Жалғыз себеп анықталды"
    ],
    [
     "В карте отмечено: Снимок не определяет весь механизм.",
     "Chart observation: Imaging does not establish the full mechanism.",
     "Картадағы бақылау: Кескін бүкіл механизмді анықтамайды."
    ],
    [
     "Снимок не определяет весь механизм.",
     "Imaging does not establish the full mechanism.",
     "Кескін бүкіл механизмді анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 1,
  "title": [
   "Документированный профиль",
   "Documented profile",
   "Құжатталған профиль"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Старые сцены ограничены, личные факты частично доступны, новое узнавание сохранено в одной пробе.",
   "Remote scenes are limited, some personal facts accessible and new recognition intact in one task.",
   "Ескі көріністер шектеулі, жеке дерек ішінара қолжетімді және бір жаңа тану сынамасы сақталған."
  ],
  "task": [
   "Как записать итог без домыслов?",
   "How should the result be recorded without overreach?",
   "Қорытындыны жорамалдаусыз қалай жазамыз?"
  ],
  "mechanism": [
   "Раздельное описание компонентов сохраняет доказанную диссоциацию.",
   "Reporting components separately preserves the demonstrated dissociation.",
   "Бөліктерді жеке сипаттау дәлелденген айырманы сақтайды."
  ],
  "options": [
   [
    "1",
    [
     "Глобальная амнезия всех типов",
     "Global amnesia of every type",
     "Естің барлық түрінің жалпы жоғалуы"
    ],
    [
     "Проверьте вывод: Некоторые функции сохранены.",
     "Check the inference: Some functions remain intact.",
     "Қорытындыны тексеріңіз: Кей қызметтер сақталған."
    ],
    [
     "Некоторые функции сохранены.",
     "Some functions remain intact.",
     "Кей қызметтер сақталған."
    ]
   ],
   [
    "2",
    [
     "Избирательный профиль с открытым вопросом о причине",
     "Selective profile with cause unresolved",
     "Себебі ашық қалған таңдамалы профиль"
    ],
    [
     "В карте отмечено: Наблюдения не устанавливают единственную причину.",
     "Chart observation: The findings do not establish a unique cause.",
     "Картадағы бақылау: Табылымдар жалғыз себепті анықтамайды."
    ],
    [
     "Наблюдения не устанавливают единственную причину.",
     "The findings do not establish a unique cause.",
     "Табылымдар жалғыз себепті анықтамайды."
    ]
   ],
   [
    "3",
    [
     "Когнитивная жалоба полностью опровергнута",
     "The cognitive complaint is entirely refuted",
     "Танымдық шағым толық жоққа шығарылды"
    ],
    [
     "Проверьте вывод: Трудность личного воспоминания наблюдалась.",
     "Check the inference: Difficulty with personal recollection was observed.",
     "Қорытындыны тексеріңіз: Жеке естелікті еске түсіру қиындығы байқалған."
    ],
    [
     "Трудность личного воспоминания наблюдалась.",
     "Difficulty with personal recollection was observed.",
     "Жеке естелікті еске түсіру қиындығы байқалған."
    ]
   ]
  ]
 }
] as const;
export function m16R53(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m16R53Id,moduleId:16,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Kritchevsky, Chang & Squire. Functional amnesia: clinical description and neuropsychological profile of 10 cases.",href:"https://pubmed.ncbi.nlm.nih.gov/15054137/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-16-"+m16R53Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
