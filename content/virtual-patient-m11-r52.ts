import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m11R52Id = "starts-well-cannot-hold";
const metadata = {
 "patient": [
  "Пациент, 65 лет",
  "Patient, age 65",
  "Пациент, 65 жаста"
 ],
 "title": [
  "Начинает, но не удерживает положение",
  "Starts but cannot hold the position",
  "Бастайды, бірақ қалыпты ұстай алмайды"
 ],
 "opening": [
  "У 65-летнего правши после внезапного нарушения движения ноги появились трудности с заданиями для обеих рук. Осмотр отдельно проверил начало и удержание позы.",
  "After a sudden movement problem in one leg, a right-handed 65-year-old struggled with tasks involving both hands. The examination separated starting a posture from sustaining it.",
  "65 жастағы оңқай адамның аяғы кенет нашар қозғалғаннан кейін екі қолға қатысты тапсырмалар қиындады. Тексеру қалыпты бастауды және ұстап тұруды бөлек бағалады."
 ],
 "summary": [
  "Моторная неперсистентность при сохранной силе может отражать нарушение межполушарной связи, а не слабость мышц.",
  "Motor impersistence with preserved power may reflect disrupted interhemispheric communication rather than weakness.",
  "Күш сақталғандағы қимыл тұрақсыздығы бұлшықет әлсіздігінен емес, сыңараралық байланыс бұзылысынан болуы мүмкін."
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
   "65 лет, правша, временная утрата произвольного движения левой ноги.",
   "A right-handed 65-year-old with transient loss of voluntary left leg movement.",
   "65 жастағы оңқай, сол аяқтың ерікті қимылы уақытша жоғалған."
  ],
  [
   "Зарегистрированы леворучная аграфия, апраксия и тактильная аномия.",
   "Left-hand agraphia, apraxia and tactile anomia were documented.",
   "Сол қолдың аграфиясы, апраксиясы және тактильдік аномиясы тіркелген."
  ],
  [
   "При сохранной силе не удерживал вытянутые правые руку и ногу.",
   "Despite normal power, he could not sustain the right arm and leg extended.",
   "Күш сақталса да оң қол-аяқты созып ұстай алмады."
  ],
  [
   "Через три месяца моторная неперсистентность разрешилась.",
   "Motor impersistence was absent at three months.",
   "Үш айда қимыл тұрақсыздығы анықталмады."
  ]
 ]
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 0,
  "title": [
   "Разные моменты",
   "Two time points",
   "Екі уақыт"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Дебют — краткая потеря произвольного движения левой ноги; позднее осмотр обнаружил другие признаки.",
   "Onset brought transient loss of voluntary left-leg movement; examination later documented additional signs.",
   "Алдымен сол аяқтың ерікті қимылы уақытша жоғалып, кейін тексеруде өзге белгілер тіркелді."
  ],
  "task": [
   "Как вести запись сторон?",
   "How should laterality be recorded?",
   "Жақты қалай тіркейміз?"
  ],
  "mechanism": [
   "Дебют и осмотр не являются взаимозаменяемыми снимками одной функции.",
   "Onset and examination are distinct snapshots of function.",
   "Дебют пен тексеру қызметтің екі бөлек сәті."
  ],
  "options": [
   [
    "1",
    [
     "Стороны и задачи описать раздельно по времени",
     "Record side and task separately at each time",
     "Жақты және тапсырманы уақыт бойынша бөлек тіркеу"
    ],
    [
     "В карте отмечено: Исходный и поздний наборы не одинаковы.",
     "Chart observation: The early and later patterns differ.",
     "Картадағы бақылау: Ерте және кейінгі көріністер бөлек."
    ],
    [
     "Исходный и поздний наборы не одинаковы.",
     "The early and later patterns differ.",
     "Ерте және кейінгі көріністер бөлек."
    ]
   ],
   [
    "2",
    [
     "Всегда считать сторону одинаковой",
     "Always assume the same side",
     "Жақ әрқашан бірдей деу"
    ],
    [
     "Проверьте вывод: Позднее выявлены правосторонние особенности.",
     "Check the inference: Later findings involved the right side.",
     "Қорытындыны тексеріңіз: Кейін оң жақ ерекшелік табылған."
    ],
    [
     "Позднее выявлены правосторонние особенности.",
     "Later findings involved the right side.",
     "Кейін оң жақ ерекшелік табылған."
    ]
   ],
   [
    "3",
    [
     "Игнорировать первый симптом",
     "Ignore the first symptom",
     "Алғашқы белгіні елемеу"
    ],
    [
     "Проверьте вывод: Он уточняет ход приступа.",
     "Check the inference: It clarifies the course.",
     "Қорытындыны тексеріңіз: Ол ағымды нақтылайды."
    ],
    [
     "Он уточняет ход приступа.",
     "It clarifies the course.",
     "Ол ағымды нақтылайды."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 2,
  "title": [
   "Сила и удержание",
   "Power and holding",
   "Күш пен ұстау"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Пареза и атаксии при осмотре нет. Правые руку и ногу пациент не удерживает вытянутыми.",
   "No weakness or ataxia at examination; he cannot sustain right arm or leg extension.",
   "Тексеруде әлсіздік пен атаксия жоқ; оң қол-аяғын созылған қалыпта ұстамайды."
  ],
  "task": [
   "Что прежде всего нарушено?",
   "What is impaired first?",
   "Негізінен не бұзылған?"
  ],
  "mechanism": [
   "Выдача силы и поддержание произвольной позы опираются на частично разные процессы.",
   "Generating force and sustaining a voluntary posture depend on partly different processes.",
   "Күш шығару мен ерікті қалыпты ұстау ішінара бөлек үдерістерге сүйенеді."
  ],
  "options": [
   [
    "1",
    [
     "Общая потеря силы",
     "Global loss of power",
     "Күштің жалпы жоғалуы"
    ],
    [
     "Проверьте вывод: Сила проверена и сохранена.",
     "Check the inference: Power was examined and preserved.",
     "Қорытындыны тексеріңіз: Күш тексеріліп, сақталған."
    ],
    [
     "Сила проверена и сохранена.",
     "Power was examined and preserved.",
     "Күш тексеріліп, сақталған."
    ]
   ],
   [
    "2",
    [
     "Диффузная атаксия",
     "Diffuse ataxia",
     "Жалпы атаксия"
    ],
    [
     "Проверьте вывод: Атаксия при осмотре не описана.",
     "Check the inference: Ataxia was not found on exam.",
     "Қорытындыны тексеріңіз: Тексеруде атаксия табылмаған."
    ],
    [
     "Атаксия при осмотре не описана.",
     "Ataxia was not found on exam.",
     "Тексеруде атаксия табылмаған."
    ]
   ],
   [
    "3",
    [
     "Персистентность моторной программы",
     "Persistence of a motor program",
     "Қимыл бағдарламасының сақталуы"
    ],
    [
     "В карте отмечено: Удержание нарушено при сохранной силе.",
     "Chart observation: Holding fails despite preserved power.",
     "Картадағы бақылау: Күш сақталып, ұстап тұру бұзылған."
    ],
    [
     "Удержание нарушено при сохранной силе.",
     "Holding fails despite preserved power.",
     "Күш сақталып, ұстап тұру бұзылған."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 1,
  "title": [
   "Письмо и осязание",
   "Writing and touch",
   "Жазу және сипап тану"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Отмечены аграфия слева, апраксия и называние предмета на ощупь левой рукой затруднено.",
   "Left-hand agraphia, apraxia and impaired left-hand tactile naming were documented.",
   "Сол қол аграфиясы, апраксиясы және сипап атау қиындығы тіркелді."
  ],
  "task": [
   "Что объединяет эти наблюдения?",
   "What brings these findings together?",
   "Табылымдарды не біріктіреді?"
  ],
  "mechanism": [
   "Сложные задания требуют передачи полученного сигнала к сетям речи и действия.",
   "Complex tasks require transfer to language and praxis networks.",
   "Күрделі тапсырмалар сигналды тіл мен әрекет желісіне өткізуді қажет етеді."
  ],
  "options": [
   [
    "1",
    [
     "Один периферический нерв пальца",
     "One peripheral digital nerve",
     "Бір саусақтың шеткі жүйкесі"
    ],
    [
     "Проверьте вывод: Не объясняет весь спектр связи.",
     "Check the inference: It cannot account for the full pattern.",
     "Қорытындыны тексеріңіз: Бүкіл көріністі түсіндірмейді."
    ],
    [
     "Не объясняет весь спектр связи.",
     "It cannot account for the full pattern.",
     "Бүкіл көріністі түсіндірмейді."
    ]
   ],
   [
    "2",
    [
     "Разобщение между полушариями",
     "Interhemispheric disconnection",
     "Ми сыңарларының байланыс үзілуі"
    ],
    [
     "В карте отмечено: Задания различны, но уязвима передача информации.",
     "Chart observation: Different tasks share a transfer requirement.",
     "Картадағы бақылау: Бөлек тапсырмаларға ортақ ақпарат өткізу керек."
    ],
    [
     "Задания различны, но уязвима передача информации.",
     "Different tasks share a transfer requirement.",
     "Бөлек тапсырмаларға ортақ ақпарат өткізу керек."
    ]
   ],
   [
    "3",
    [
     "Глобальная утрата речи",
     "Global loss of language",
     "Тілдің жалпы жоғалуы"
    ],
    [
     "Проверьте вывод: Дефициты описаны для условий отдельных действий.",
     "Check the inference: Deficits were tied to particular tasks.",
     "Қорытындыны тексеріңіз: Тапшылық жеке тапсырмаға тәуелді."
    ],
    [
     "Дефициты описаны для условий отдельных действий.",
     "Deficits were tied to particular tasks.",
     "Тапшылық жеке тапсырмаға тәуелді."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 0,
  "title": [
   "Путь между полушариями",
   "Interhemispheric pathway",
   "Сыңараралық жол"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Описан левый инфаркт мозолистого тела и конфликт действий рук.",
   "The report provides a left callosal infarction and intermanual conflict.",
   "Сол жақ сүйелді дене инфаркті және қолдар әрекетінің қайшылығы сипатталған."
  ],
  "task": [
   "Что связывает локализацию и поведение?",
   "What links lesion location and behavior?",
   "Орналасу мен мінезді не байланыстырады?"
  ],
  "mechanism": [
   "Мозолистое тело передаёт информацию между полушариями для согласования действия.",
   "The corpus callosum carries information between hemispheres for coordinated action.",
   "Сүйелді дене қимылды үйлестіру үшін сыңарлар арасында ақпарат өткізеді."
  ],
  "options": [
   [
    "1",
    [
     "Нарушенная координация через комиссуру",
     "Impaired commissural coordination",
     "Комиссура арқылы үйлесім бұзылған"
    ],
    [
     "В карте отмечено: Очаг затрагивает соединительную дорогу.",
     "Chart observation: The lesion affects a connecting route.",
     "Картадағы бақылау: Ошақ жалғаушы жолды зақымдайды."
    ],
    [
     "Очаг затрагивает соединительную дорогу.",
     "The lesion affects a connecting route.",
     "Ошақ жалғаушы жолды зақымдайды."
    ]
   ],
   [
    "2",
    [
     "Поражение двух отдельных суставов",
     "Two independent joint disorders",
     "Екі буынның бөлек ауруы"
    ],
    [
     "Проверьте вывод: Это не объясняет конфликт и аграфию.",
     "Check the inference: That does not explain conflict and agraphia.",
     "Қорытындыны тексеріңіз: Бұл қайшылық пен аграфияны түсіндірмейді."
    ],
    [
     "Это не объясняет конфликт и аграфию.",
     "That does not explain conflict and agraphia.",
     "Бұл қайшылық пен аграфияны түсіндірмейді."
    ]
   ],
   [
    "3",
    [
     "Сбой сетчатки",
     "Retinal dysfunction",
     "Тор қабық бұзылысы"
    ],
    [
     "Проверьте вывод: Жалобы и локализация не зрительные.",
     "Check the inference: Findings do not point to the retina.",
     "Қорытындыны тексеріңіз: Табылым тор қабыққа меңземейді."
    ],
    [
     "Жалобы и локализация не зрительные.",
     "Findings do not point to the retina.",
     "Табылым тор қабыққа меңземейді."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 2,
  "title": [
   "Доминантная сторона",
   "Dominant side",
   "Басым жақ"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Не удерживаются правые конечности, хотя большинство тестов разобщения описали слева.",
   "Right limbs fail to hold posture despite many left-hand disconnection signs.",
   "Байланыс үзілуінің көп белгісі сол қолда болғанымен, оң аяқ-қол қалыпты сақтамайды."
  ],
  "task": [
   "Как согласовать стороны?",
   "How can the laterality be reconciled?",
   "Жақтарды қалай үйлестіреміз?"
  ],
  "mechanism": [
   "Для разных функций могут расходиться сторона действия и полушарие, поддерживающее функцию.",
   "Action side and supporting hemisphere can diverge across functions.",
   "Әртүрлі қызметте әрекет жағы мен қолдаушы сыңар ажырауы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Все признаки обязательно должны быть слева",
     "Every sign must occur on the left",
     "Барлық белгі міндетті түрде сол жақта"
    ],
    [
     "Проверьте вывод: Удержание справа нарушено фактически.",
     "Check the inference: Right-sided holding was impaired in fact.",
     "Қорытындыны тексеріңіз: Оң жақ ұстаудың бұзылысы нақты."
    ],
    [
     "Удержание справа нарушено фактически.",
     "Right-sided holding was impaired in fact.",
     "Оң жақ ұстаудың бұзылысы нақты."
    ]
   ],
   [
    "2",
    [
     "Любой правый симптом означает поражение правой мышцы",
     "Right-sided symptom proves right muscle injury",
     "Оң белгі оң бұлшықет зақымын дәлелдейді"
    ],
    [
     "Проверьте вывод: Сила справа была сохранна.",
     "Check the inference: Right-sided strength was intact.",
     "Қорытындыны тексеріңіз: Оң жақ күші сақталған."
    ],
    [
     "Сила справа была сохранна.",
     "Right-sided strength was intact.",
     "Оң жақ күші сақталған."
    ]
   ],
   [
    "3",
    [
     "Разные задачи выявляют разные эффекты одной связи",
     "Different tasks reveal different effects of one connection",
     "Бөлек тапсырма бір байланыстың түрлі әсерін көрсетеді"
    ],
    [
     "В карте отмечено: Удержание и письмо не одна и та же проба.",
     "Chart observation: Holding and writing are different tests.",
     "Картадағы бақылау: Ұстау мен жазу бір сынақ емес."
    ],
    [
     "Удержание и письмо не одна и та же проба.",
     "Holding and writing are different tests.",
     "Ұстау мен жазу бір сынақ емес."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 1,
  "title": [
   "Контроль через три месяца",
   "Three-month comparison",
   "Үш айдан кейінгі бақылау"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Через три месяца нарушение удержания не выявляли.",
   "At three months, the holding deficit was no longer detected.",
   "Үш айдан соң қалып ұстау тапшылығы анықталмады."
  ],
  "task": [
   "Что обосновано динамикой?",
   "What does follow-up support?",
   "Динамика нені негіздейді?"
  ],
  "mechanism": [
   "Обратимость функциональной находки не доказывает полного исчезновения структурного очага.",
   "Recovery of the functional sign does not prove disappearance of the structural lesion.",
   "Қызметтік белгінің қайтуы құрылымдық ошақ түгел кетті деген дәлел емес."
  ],
  "options": [
   [
    "1",
    [
     "Инфаркт полностью исчез",
     "The infarct disappeared completely",
     "Инфаркт толық жоғалды"
    ],
    [
     "Проверьте вывод: Такой структурный результат не представлен.",
     "Check the inference: That structural outcome was not supplied.",
     "Қорытындыны тексеріңіз: Ондай құрылымдық нәтиже жоқ."
    ],
    [
     "Такой структурный результат не представлен.",
     "That structural outcome was not supplied.",
     "Ондай құрылымдық нәтиже жоқ."
    ]
   ],
   [
    "2",
    [
     "У этого пациента симптом перестал выявляться",
     "The sign was no longer found in this patient",
     "Осы пациентте белгі енді анықталмады"
    ],
    [
     "В карте отмечено: Это отражает зарегистрированный контроль.",
     "Chart observation: That reflects the documented follow-up.",
     "Картадағы бақылау: Бұл тіркелген бақылауға сай."
    ],
    [
     "Это отражает зарегистрированный контроль.",
     "That reflects the documented follow-up.",
     "Бұл тіркелген бақылауға сай."
    ]
   ],
   [
    "3",
    [
     "Любой такой дефицит разрешается за три месяца",
     "All such deficits resolve in three months",
     "Мұндай тапшылықтың бәрі үш айда кетеді"
    ],
    [
     "Проверьте вывод: Описан один пациент.",
     "Check the inference: Only one patient was described.",
     "Қорытындыны тексеріңіз: Бір пациент сипатталған."
    ],
    [
     "Описан один пациент.",
     "Only one patient was described.",
     "Бір пациент сипатталған."
    ]
   ]
  ]
 }
] as const;
export function m11R52(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m11R52Id,moduleId:11,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"published-case",documented:metadata.documented.map(copy),adaptationNote:copy(metadata.adapt),citations:[{title:"Callosal Motor Impersistence: A Novel Disconnection Syndrome.",href:"https://pubmed.ncbi.nlm.nih.gov/28632524/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-11-"+m11R52Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
