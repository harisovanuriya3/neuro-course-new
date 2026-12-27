import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m22R44Id = "dry-feet-in-a-warm-room";
const metadata = {
 "patient": [
  "Виртуальный пациент, 48 лет",
  "Fictional patient, age 48",
  "Ойдан шығарылған пациент, 48 жаста"
 ],
 "title": [
  "В жару стопы сухие",
  "Dry feet during heat",
  "Ыстықта табан құрғақ"
 ],
 "opening": [
  "У 48-летней пациентки с давно известным диабетом в жарком помещении потеет лицо, но носки остаются сухими. К ней пришли две разные записи потоотделения.",
  "A 48-year-old with long-standing diabetes sweats at the face in heat but her socks stay dry. Two types of sweat recording are available.",
  "Көптен диабеті бар 48 жастағы пациент ыстықта беті терлеп, шұлығы құрғақ қалатынын байқайды. Терлеудің екі түрлі жазбасы бар."
 ],
 "summary": [
  "Если снижены и дистальное терморегуляторное потоотделение, и местный аксон-рефлекс, вероятно участие постганглионарных волокон; причина не определена одним тестом.",
  "Reduced distal thermal sweating and local axon reflex suggest postganglionic participation, but one test cannot establish the cause.",
  "Дисталдық жылу терлеуі де, жергілікті аксон рефлексі де төмен болса, постганглий талшықтары ықтимал қатысады; себепті бір сынама анықтамайды."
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
   "Распределение жалобы",
   "Distribution of symptoms",
   "Шағым таралуы"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Жарко, лицо потеет, носки сухие.",
   "The face sweats in heat; the socks stay dry.",
   "Ыстықта беті терлейді, шұлығы құрғақ."
  ],
  "task": [
   "Что уточнить в описании?",
   "What should the description capture?",
   "Сипаттамада нені нақтылау керек?"
  ],
  "mechanism": [
   "Неравномерное потоотделение может отражать региональную дисфункцию.",
   "Uneven sweating may reflect regional dysfunction.",
   "Біркелкі емес терлеу аймақтық бұзылысты білдіруі мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Дистальный дефицит на фоне сохранной реакции выше",
     "Distal loss with preserved upper-body response",
     "Жоғары жауап сақталып, дисталдық жауап азайған"
    ],
    [
     "В карте отмечено: Жалоба распределена неравномерно.",
     "Chart observation: The complaint is regional.",
     "Картадағы бақылау: Шағым аймаққа тәуелді."
    ],
    [
     "Жалоба распределена неравномерно.",
     "The complaint is regional.",
     "Шағым аймаққа тәуелді."
    ]
   ],
   [
    "2",
    [
     "Полная генерализованная ангидрозия",
     "Complete generalized anhidrosis",
     "Жалпы толық ангидроз"
    ],
    [
     "Проверьте вывод: Лицо всё же потеет.",
     "Check the inference: The face still sweats.",
     "Қорытындыны тексеріңіз: Беті әлі терлейді."
    ],
    [
     "Лицо всё же потеет.",
     "The face still sweats.",
     "Беті әлі терлейді."
    ]
   ],
   [
    "3",
    [
     "Только изменение цвета кожи",
     "Skin color change only",
     "Тек тері түсі өзгерген"
    ],
    [
     "Проверьте вывод: Пациентка говорит о влаге.",
     "Check the inference: The observation concerns moisture.",
     "Қорытындыны тексеріңіз: Бақылау ылғалға қатысты."
    ],
    [
     "Пациентка говорит о влаге.",
     "The observation concerns moisture.",
     "Бақылау ылғалға қатысты."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 2,
  "title": [
   "Два участка",
   "Two sites",
   "Екі аймақ"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Кожа стоп цела; на предплечье влажность меняется при согревании.",
   "The feet have intact skin; forearm moisture changes with warming.",
   "Табан терісі бүтін, жылынғанда білек ылғалы өзгереді."
  ],
  "task": [
   "Какое сравнение уменьшит системную погрешность?",
   "Which comparison reduces systemic confounding?",
   "Қай салыстыру жүйелік қателікті азайтады?"
  ],
  "mechanism": [
   "В той же сессии проксимальный участок даёт внутренний контроль.",
   "A proximal site in the same session gives an internal control.",
   "Сол сессияда проксималдық аймақ ішкі бақылау болады."
  ],
  "options": [
   [
    "1",
    [
     "Стопа и фотография другого человека",
     "Foot versus another person's picture",
     "Табан мен бөтен адамның суреті"
    ],
    [
     "Проверьте вывод: Фото не показывает секрецию в этих условиях.",
     "Check the inference: A picture does not measure this session's sweating.",
     "Қорытындыны тексеріңіз: Сурет осы жағдайдағы терлеуді өлшемейді."
    ],
    [
     "Фото не показывает секрецию в этих условиях.",
     "A picture does not measure this session's sweating.",
     "Сурет осы жағдайдағы терлеуді өлшемейді."
    ]
   ],
   [
    "2",
    [
     "Только утренняя температура",
     "Morning temperature alone",
     "Тек таңғы температура"
    ],
    [
     "Проверьте вывод: Одно число не картирует региональный ответ.",
     "Check the inference: One value does not map a regional response.",
     "Қорытындыны тексеріңіз: Бір мән аймақтық жауапты көрсетпейді."
    ],
    [
     "Одно число не картирует региональный ответ.",
     "One value does not map a regional response.",
     "Бір мән аймақтық жауапты көрсетпейді."
    ]
   ],
   [
    "3",
    [
     "Дистальный и проксимальный участки одновременно",
     "Distal and proximal sites in the same session",
     "Бір сессияда дисталдық пен проксималдық аймақ"
    ],
    [
     "В карте отмечено: Общее тепловое состояние совпадает.",
     "Chart observation: The overall thermal condition is shared.",
     "Картадағы бақылау: Жалпы жылулық жағдай ортақ."
    ],
    [
     "Общее тепловое состояние совпадает.",
     "The overall thermal condition is shared.",
     "Жалпы жылулық жағдай ортақ."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 1,
  "title": [
   "Общий нагрев",
   "Whole-body warming",
   "Жалпы жылыту"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "На тепловой карте потоотделение сохранено выше колена и уменьшено в стопах.",
   "Thermal mapping shows preserved sweating above the knees and reduced sweating at the feet.",
   "Жылу картасында тізеден жоғары терлеу сақталып, табанда азайған."
  ],
  "task": [
   "Какой механизм не разделяет эта карта?",
   "What does this map not distinguish?",
   "Карта нені ажыратпайды?"
  ],
  "mechanism": [
   "Общий нагрев задействует центральные, преганглионарные и постганглионарные звенья.",
   "Thermal drive uses central, preganglionic and postganglionic components.",
   "Жалпы жылыту орталық, преганглий және постганглий буындарын іске қосады."
  ],
  "options": [
   [
    "1",
    [
     "Различие между стопой и верхним участком",
     "A difference between distal and upper sites",
     "Табан мен жоғарғы аймақ айырмасы"
    ],
    [
     "Проверьте вывод: Оно как раз показано.",
     "Check the inference: That difference is directly visible.",
     "Қорытындыны тексеріңіз: Бұл айырма тікелей көрсетілген."
    ],
    [
     "Оно как раз показано.",
     "That difference is directly visible.",
     "Бұл айырма тікелей көрсетілген."
    ]
   ],
   [
    "2",
    [
     "Точное повреждённое звено цепи",
     "The precise impaired link in the pathway",
     "Тізбектің нақты зақымданған буыны"
    ],
    [
     "В карте отмечено: Карта показывает интегральный ответ.",
     "Chart observation: The map represents the integrated response.",
     "Картадағы бақылау: Карта біріктірілген жауапты көрсетеді."
    ],
    [
     "Карта показывает интегральный ответ.",
     "The map represents the integrated response.",
     "Карта біріктірілген жауапты көрсетеді."
    ]
   ],
   [
    "3",
    [
     "Уменьшение ответа при согревании на стопах",
     "Reduced foot output on warming",
     "Жылынғанда табан жауабы азайғаны"
    ],
    [
     "Проверьте вывод: Это измерение карты.",
     "Check the inference: That is what the map measures.",
     "Қорытындыны тексеріңіз: Мұны карта өлшейді."
    ],
    [
     "Это измерение карты.",
     "That is what the map measures.",
     "Мұны карта өлшейді."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 0,
  "title": [
   "Местная проба",
   "Local test",
   "Жергілікті сынама"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Судомоторный аксон-рефлекс слаб в стопе при сохранённом ответе на предплечье.",
   "The sudomotor axon reflex is low at the foot but preserved in the forearm.",
   "Судомоторлық аксон рефлексі табанда төмен, білекте сақталған."
  ],
  "task": [
   "Что дополнительно локализует вторая проба?",
   "What does this second test help localize?",
   "Екінші сынама орынды қалай нақтылайды?"
  ],
  "mechanism": [
   "Аксон-рефлекс исследует местный постганглионарный путь к потовой железе.",
   "The axon reflex probes the local postganglionic pathway to the sweat gland.",
   "Аксон рефлексі безге баратын жергілікті постганглий жолын тексереді."
  ],
  "options": [
   [
    "1",
    [
     "Есть дистальный постганглионарный вклад",
     "A distal postganglionic contribution is present",
     "Дисталдық постганглий үлесі бар"
    ],
    [
     "В карте отмечено: Местная проба тоже ослаблена.",
     "Chart observation: The local response is also reduced.",
     "Картадағы бақылау: Жергілікті жауап та азайған."
    ],
    [
     "Местная проба тоже ослаблена.",
     "The local response is also reduced.",
     "Жергілікті жауап та азайған."
    ]
   ],
   [
    "2",
    [
     "Ответ доказывает исключительно центральный дефект",
     "The response proves an exclusively central deficit",
     "Жауап тек орталық ақауды дәлелдейді"
    ],
    [
     "Проверьте вывод: Местный рефлекс не требует центральной команды.",
     "Check the inference: The local reflex needs no central command.",
     "Қорытындыны тексеріңіз: Жергілікті рефлекске орталық пәрмен керек емес."
    ],
    [
     "Местный рефлекс не требует центральной команды.",
     "The local reflex needs no central command.",
     "Жергілікті рефлекске орталық пәрмен керек емес."
    ]
   ],
   [
    "3",
    [
     "Измерена скорость в двигательном аксоне",
     "Motor axon velocity was measured",
     "Қимыл аксонының жылдамдығы өлшенді"
    ],
    [
     "Проверьте вывод: Исход теста — пот.",
     "Check the inference: The outcome is sweating.",
     "Қорытындыны тексеріңіз: Сынама нәтижесі — тер."
    ],
    [
     "Исход теста — пот.",
     "The outcome is sweating.",
     "Сынама нәтижесі — тер."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 2,
  "title": [
   "Длинные волокна",
   "Long fibers",
   "Ұзын талшықтар"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Паттерн симметричный, дистальный; дистальный местный ответ снижен сильнее.",
   "The pattern is symmetric and distal with greater local reduction at the feet.",
   "Үлгі симметриялы және дисталдық, жергілікті жауап табанда көбірек төмен."
  ],
  "task": [
   "Какой паттерн правдоподобен?",
   "Which distribution is plausible?",
   "Қай таралу қисынды?"
  ],
  "mechanism": [
   "Болезни тонких волокон могут сильнее затрагивать самые длинные аксоны.",
   "Small fiber disorders can disproportionately affect the longest axons.",
   "Жіңішке талшық бұзылысы ең ұзын аксонға көбірек әсер етуі мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Только локальный сбой одной половины лица",
     "Only a focal facial deficit",
     "Беттің бір жартысындағы ғана ақау"
    ],
    [
     "Проверьте вывод: Основное различие в обеих стопах.",
     "Check the inference: The main change is in both feet.",
     "Қорытындыны тексеріңіз: Негізгі өзгеріс екі табанда."
    ],
    [
     "Основное различие в обеих стопах.",
     "The main change is in both feet.",
     "Негізгі өзгеріс екі табанда."
    ]
   ],
   [
    "2",
    [
     "Общая гиперсекреция во всех участках",
     "General hypersecretion at every site",
     "Барлық жерде артық бөліну"
    ],
    [
     "Проверьте вывод: Дистальная секреция снизилась.",
     "Check the inference: Distal secretion decreased.",
     "Қорытындыны тексеріңіз: Дисталдық бөліну азайған."
    ],
    [
     "Дистальная секреция снизилась.",
     "Distal secretion decreased.",
     "Дисталдық бөліну азайған."
    ]
   ],
   [
    "3",
    [
     "Длина-зависимый судомоторный дефицит",
     "Length-dependent sudomotor deficit",
     "Ұзындыққа тәуелді судомоторлық тапшылық"
    ],
    [
     "В карте отмечено: Стопы затронуты сильнее проксимального участка.",
     "Chart observation: The distal site is more affected.",
     "Картадағы бақылау: Дисталдық аймақ көбірек зақымданған."
    ],
    [
     "Стопы затронуты сильнее проксимального участка.",
     "The distal site is more affected.",
     "Дисталдық аймақ көбірек зақымданған."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 1,
  "title": [
   "Предел этиологии",
   "Etiologic limits",
   "Себепті анықтау шегі"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Диабет задокументирован, но двух тестов недостаточно для единственной причины всех симптомов.",
   "Diabetes is documented, but the two tests cannot assign a unique cause to all symptoms.",
   "Диабет тіркелген, бірақ екі сынама барлық белгіге жалғыз себепті анықтамайды."
  ],
  "task": [
   "Какой вывод корректен?",
   "What conclusion is justified?",
   "Қай қорытынды негізді?"
  ],
  "mechanism": [
   "Функциональная локализация и причинная диагностика решают разные задачи.",
   "Functional localization and cause attribution answer different questions.",
   "Қызметтік орналасу мен себепті анықтау бөлек сұрақтарға жауап береді."
  ],
  "options": [
   [
    "1",
    [
     "Карта доказывает диабетическую этиологию",
     "The map proves a diabetic cause",
     "Карта диабеттік себепті дәлелдейді"
    ],
    [
     "Проверьте вывод: Другие причины могут давать такой рисунок.",
     "Check the inference: Other causes can produce this pattern.",
     "Қорытындыны тексеріңіз: Басқа себептер де осы үлгіні бере алады."
    ],
    [
     "Другие причины могут давать такой рисунок.",
     "Other causes can produce this pattern.",
     "Басқа себептер де осы үлгіні бере алады."
    ]
   ],
   [
    "2",
    [
     "Описан дистальный дефицит, этиология остаётся отдельным вопросом",
     "A distal deficit is documented; cause remains separate",
     "Дисталдық тапшылық тіркелді; себеп бөлек сұрақ"
    ],
    [
     "В карте отмечено: Сопутствующий диабет делает гипотезу правдоподобной, не единственной.",
     "Chart observation: Diabetes raises plausibility but is not the only possible cause.",
     "Картадағы бақылау: Диабет болжамды күшейтеді, бірақ жалғыз себеп емес."
    ],
    [
     "Сопутствующий диабет делает гипотезу правдоподобной, не единственной.",
     "Diabetes raises plausibility but is not the only possible cause.",
     "Диабет болжамды күшейтеді, бірақ жалғыз себеп емес."
    ]
   ],
   [
    "3",
    [
     "Никаких признаков поражения нет",
     "There is no evidence of dysfunction",
     "Бұзылыс белгісі жоқ"
    ],
    [
     "Проверьте вывод: Две объективные записи согласуются.",
     "Check the inference: Two objective records agree.",
     "Қорытындыны тексеріңіз: Екі объектив жазба үйлеседі."
    ],
    [
     "Две объективные записи согласуются.",
     "Two objective records agree.",
     "Екі объектив жазба үйлеседі."
    ]
   ]
  ]
 }
] as const;
export function m22R44(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m22R44Id,moduleId:22,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Quantitative sudomotor axon reflex test (QSART): a new approach for testing distal sites.",href:"https://pubmed.ncbi.nlm.nih.gov/10454723/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-22-"+m22R44Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
