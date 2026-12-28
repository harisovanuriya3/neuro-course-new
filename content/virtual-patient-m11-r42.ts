import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m11R42Id = "first-step-floor-mark";
const metadata = {
 "patient": [
  "Виртуальный пациент, 68 лет",
  "Fictional patient, age 68",
  "Ойдан шығарылған пациент, 68 жаста"
 ],
 "title": [
  "Остановка у двери",
  "A pause at the door",
  "Есік алдындағы кідіріс"
 ],
 "opening": [
  "У двери мужчина 68 лет иногда задерживается, но затем может пройти по коридору.",
  "A man aged 68 sometimes stops at doorways but can continue along the corridor.",
  "68 жастағы ер адам кейде есік алдында бөгеледі, бірақ кейін дәлізбен жүре алады."
 ],
 "summary": [
  "Зрительный ориентир может улучшить запуск шага без увеличения силы; эффект не устанавливает диагноз.",
  "A visual cue may improve initiation without increasing power; it does not establish a diagnosis.",
  "Көру бағдары күшті арттырмай қадам бастауын жақсарта алады; ол диагноз қоймайды."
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
   "Фаза ходьбы",
   "Gait phase",
   "Жүріс кезеңі"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Стопы кратко не продвигаются у двери; затем мужчина идёт.",
   "His feet stop at the door briefly; then he walks on.",
   "Есік алдында табандары қысқа бөгеліп, кейін жүреді."
  ],
  "task": [
   "Что записать первым?",
   "What should you record first?",
   "Алдымен нені тіркеу керек?"
  ],
  "mechanism": [
   "Временный блок и постоянная невозможность опоры различаются.",
   "A transient block differs from continuous loss of support.",
   "Уақытша бөгеліс пен тұрақты тірек жоғалуы бөлек."
  ],
  "options": [
   [
    "1",
    [
     "Равномерное нарушение всего пути",
     "Uniform impairment throughout",
     "Бүкіл жолда бірдей бұзылыс"
    ],
    [
     "Проверьте вывод: По прямой он продолжает идти.",
     "Check the inference: He continues on level ground.",
     "Қорытындыны тексеріңіз: Түзу жерде жүре береді."
    ],
    [
     "По прямой он продолжает идти.",
     "He continues on level ground.",
     "Түзу жерде жүре береді."
    ]
   ],
   [
    "2",
    [
     "Постоянная невозможность стоять",
     "Continuous inability to stand",
     "Үнемі тұра алмау"
    ],
    [
     "Проверьте вывод: Перед переходом опора сохранена.",
     "Check the inference: He supports weight before the transition.",
     "Қорытындыны тексеріңіз: Өтер алдында тірегі бар."
    ],
    [
     "Перед переходом опора сохранена.",
     "He supports weight before the transition.",
     "Өтер алдында тірегі бар."
    ]
   ],
   [
    "3",
    [
     "Блок начала или перехода",
     "Initiation or transition block",
     "Бастау не өту бөгелісі"
    ],
    [
     "В карте отмечено: Симптом привязан к переходу.",
     "Chart observation: The symptom is transition-linked.",
     "Картадағы бақылау: Белгі өтуге байланысты."
    ],
    [
     "Симптом привязан к переходу.",
     "The symptom is transition-linked.",
     "Белгі өтуге байланысты."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 1,
  "title": [
   "Сила стоп",
   "Foot power",
   "Табан күші"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Сила при осмотре сохранена с двух сторон.",
   "Manual power is preserved on both sides.",
   "Қолмен тексергенде екі жақтың күші сақталған."
  ],
  "task": [
   "Что значит это расхождение?",
   "What does the discrepancy suggest?",
   "Бұл айырмашылық нені көрсетеді?"
  ],
  "mechanism": [
   "Изолированная сила и начало сложной последовательности различны.",
   "Isolated power and sequence initiation are distinct.",
   "Жеке күш пен ретті бастау бөлек."
  ],
  "options": [
   [
    "1",
    [
     "Тяжёлый парез обеих стоп",
     "Severe weakness of both feet",
     "Екі табанның ауыр парезі"
    ],
    [
     "Проверьте вывод: Сопротивление при осмотре сохранено.",
     "Check the inference: Resistance is maintained on exam.",
     "Қорытындыны тексеріңіз: Тексергенде қарсылық сақталған."
    ],
    [
     "Сопротивление при осмотре сохранено.",
     "Resistance is maintained on exam.",
     "Тексергенде қарсылық сақталған."
    ]
   ],
   [
    "2",
    [
     "Расстройство запуска движения",
     "Impaired movement initiation",
     "Қимыл бастау бұзылысы"
    ],
    [
     "В карте отмечено: Сила не снижена при простой пробе.",
     "Chart observation: Power is preserved in a simple test.",
     "Картадағы бақылау: Жай сынамада күш сақталған."
    ],
    [
     "Сила не снижена при простой пробе.",
     "Power is preserved in a simple test.",
     "Жай сынамада күш сақталған."
    ]
   ],
   [
    "3",
    [
     "Нормальная ходьба по осмотру силы",
     "Normal gait based on power alone",
     "Күшке қарап жүрісті қалыпты санау"
    ],
    [
     "Проверьте вывод: Проблема сохраняется при переходе.",
     "Check the inference: The transition problem remains.",
     "Қорытындыны тексеріңіз: Өту қиындығы сақталады."
    ],
    [
     "Проблема сохраняется при переходе.",
     "The transition problem remains.",
     "Өту қиындығы сақталады."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 0,
  "title": [
   "Обстоятельства",
   "Circumstances",
   "Жағдайлар"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Блок отмечен у двери и на повороте, не на прямой.",
   "Blocks appear at doors and turns, not straight stretches.",
   "Бөгеліс есікте және бұрылыста, түзу жолда емес."
  ],
  "task": [
   "Какая запись сохранит различие?",
   "Which record preserves the difference?",
   "Айырманы қандай жазба сақтайды?"
  ],
  "mechanism": [
   "Контекст меняет требования к моторной программе без изменения мышц.",
   "Context changes motor program demands without changing the muscles.",
   "Жағдай бұлшықетті өзгертпей қимыл бағдарлама талабын өзгертеді."
  ],
  "options": [
   [
    "1",
    [
     "Разбивка по переходам и поворотам",
     "Separate entries for transitions and turns",
     "Өту мен бұрылысты бөлек тіркеу"
    ],
    [
     "В карте отмечено: Для них выраженность неодинакова.",
     "Chart observation: Severity changes by situation.",
     "Картадағы бақылау: Ауырлық жағдайға қарай өзгереді."
    ],
    [
     "Для них выраженность неодинакова.",
     "Severity changes by situation.",
     "Ауырлық жағдайға қарай өзгереді."
    ]
   ],
   [
    "2",
    [
     "Только средняя скорость",
     "Mean speed alone",
     "Тек орташа жылдамдық"
    ],
    [
     "Проверьте вывод: Среднее скрывает краткий блок.",
     "Check the inference: An average obscures a brief block.",
     "Қорытындыны тексеріңіз: Орташа мән қысқа бөгелісті жасырады."
    ],
    [
     "Среднее скрывает краткий блок.",
     "An average obscures a brief block.",
     "Орташа мән қысқа бөгелісті жасырады."
    ]
   ],
   [
    "3",
    [
     "Только сила разгибателей",
     "Extensor power alone",
     "Тек жазғыш бұлшықет күші"
    ],
    [
     "Проверьте вывод: Она не описывает смену задачи.",
     "Check the inference: It does not describe task switching.",
     "Қорытындыны тексеріңіз: Ол тапсырма ауысуын сипаттамайды."
    ],
    [
     "Она не описывает смену задачи.",
     "It does not describe task switching.",
     "Ол тапсырма ауысуын сипаттамайды."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 2,
  "title": [
   "Поперечная отметка",
   "Floor stripe",
   "Көлденең белгі"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "В пробе с видимой меткой первый шаг длиннее.",
   "The first step is longer with a visible stripe.",
   "Көрінетін жолақ барда алғашқы қадам ұзағырақ."
  ],
  "task": [
   "Как объяснить изменение?",
   "What explains this change?",
   "Өзгерісті қалай түсіндіреміз?"
  ],
  "mechanism": [
   "Внешняя цель позволяет перестроить пространственный масштаб первого шага.",
   "An external target can help rescale the initial step.",
   "Сыртқы нысан алғашқы қадамның кеңістік өлшемін реттеуге көмектеседі."
  ],
  "options": [
   [
    "1",
    [
     "Быстрое восстановление ткани ноги",
     "Rapid recovery of leg tissue",
     "Аяқ тінінің тез қалпына келуі"
    ],
    [
     "Проверьте вывод: Состав ткани не измеряли.",
     "Check the inference: Tissue composition was not measured.",
     "Қорытындыны тексеріңіз: Тін құрамы өлшенбеген."
    ],
    [
     "Состав ткани не измеряли.",
     "Tissue composition was not measured.",
     "Тін құрамы өлшенбеген."
    ]
   ],
   [
    "2",
    [
     "Доказанное улучшение всего маршрута",
     "Proven improvement along the full route",
     "Бүкіл жолдың дәлелді жақсаруы"
    ],
    [
     "Проверьте вывод: Сравнили конкретно первый шаг.",
     "Check the inference: The observation concerns one first step.",
     "Қорытындыны тексеріңіз: Бақылау алғашқы қадамға қатысты."
    ],
    [
     "Сравнили конкретно первый шаг.",
     "The observation concerns one first step.",
     "Бақылау алғашқы қадамға қатысты."
    ]
   ],
   [
    "3",
    [
     "Внешний ориентир для движения",
     "An external reference for movement",
     "Қимылға сыртқы бағдар"
    ],
    [
     "В карте отмечено: Меняется шаг при видимой цели.",
     "Chart observation: The step changes with a visible target.",
     "Картадағы бақылау: Көрінетін нысанмен қадам өзгереді."
    ],
    [
     "Меняется шаг при видимой цели.",
     "The step changes with a visible target.",
     "Көрінетін нысанмен қадам өзгереді."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 1,
  "title": [
   "Боль как причина",
   "Pain as explanation",
   "Себеп ретінде ауырсыну"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Боли при нагрузке нет, влияние метки повторилось.",
   "There is no weight-bearing pain; the cue effect recurs.",
   "Жүктемеде ауырсыну жоқ; белгі әсері қайталанды."
  ],
  "task": [
   "Какое объяснение слабее?",
   "Which explanation is weaker?",
   "Қай түсінік әлсіз?"
  ],
  "mechanism": [
   "Щажение ноги должно согласоваться с болью, тогда как эффект здесь привязан к ориентиру.",
   "Pain guarding should track pain, but the effect here tracks the cue.",
   "Аяқты аяу ауырсынуға сай болуы тиіс, мұнда әсер бағдарға тәуелді."
  ],
  "options": [
   [
    "1",
    [
     "Проблема переключения программы",
     "A program switching problem",
     "Бағдарлама ауысу мәселесі"
    ],
    [
     "Проверьте вывод: На переходах трудности заметнее.",
     "Check the inference: The problem is greater on transitions.",
     "Қорытындыны тексеріңіз: Өтуде қиындық айқынырақ."
    ],
    [
     "На переходах трудности заметнее.",
     "The problem is greater on transitions.",
     "Өтуде қиындық айқынырақ."
    ]
   ],
   [
    "2",
    [
     "Постоянное избегание болезненной нагрузки",
     "Continuous avoidance of painful loading",
     "Ауыратын жүктемеден тұрақты қашу"
    ],
    [
     "В карте отмечено: Боль при опоре не зарегистрирована.",
     "Chart observation: No pain on loading was recorded.",
     "Картадағы бақылау: Тіректе ауырсыну тіркелмеген."
    ],
    [
     "Боль при опоре не зарегистрирована.",
     "No pain on loading was recorded.",
     "Тіректе ауырсыну тіркелмеген."
    ]
   ],
   [
    "3",
    [
     "Чувствительность к внешней цели",
     "Sensitivity to an external target",
     "Сыртқы нысанға сезімталдық"
    ],
    [
     "Проверьте вывод: При метке шаг изменился.",
     "Check the inference: The step changed with the cue.",
     "Қорытындыны тексеріңіз: Белгімен қадам өзгерді."
    ],
    [
     "При метке шаг изменился.",
     "The step changed with the cue.",
     "Белгімен қадам өзгерді."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 0,
  "title": [
   "Один визит",
   "One visit",
   "Бір қабылдау"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Записали условия одной сессии без дальнейших наблюдений.",
   "One session's conditions were recorded without follow-up.",
   "Бір сессия жағдайлары тіркелген, кейінгі бақылау жоқ."
  ],
  "task": [
   "Как ограничить итог?",
   "How should you limit the conclusion?",
   "Қорытындыны қалай шектейміз?"
  ],
  "mechanism": [
   "Смена условия показывает гибкость выполнения; разные болезни могут реагировать сходно.",
   "A condition effect shows modifiability, not a disease-specific signature.",
   "Жағдай әсері икемділікті көрсетеді, ауруға тән жалғыз белгі емес."
  ],
  "options": [
   [
    "1",
    [
     "Результат относится к зарегистрированным пробам",
     "The result applies to recorded trials",
     "Нәтиже тіркелген сынамаларға қатысты"
    ],
    [
     "В карте отмечено: Долговременный эффект не измерен.",
     "Chart observation: Long-term effect was not measured.",
     "Картадағы бақылау: Ұзақ әсер өлшенбеген."
    ],
    [
     "Долговременный эффект не измерен.",
     "Long-term effect was not measured.",
     "Ұзақ әсер өлшенбеген."
    ]
   ],
   [
    "2",
    [
     "Причина заболевания установлена",
     "The underlying disease is established",
     "Ауру себебі анықталды"
    ],
    [
     "Проверьте вывод: Один тип реакции недостаточен.",
     "Check the inference: A single response type is insufficient.",
     "Қорытындыны тексеріңіз: Бір жауап түрі жеткіліксіз."
    ],
    [
     "Один тип реакции недостаточен.",
     "A single response type is insufficient.",
     "Бір жауап түрі жеткіліксіз."
    ]
   ],
   [
    "3",
    [
     "Эффект гарантирован в быту",
     "Effect is guaranteed in daily life",
     "Әсер тұрмыста кепілді"
    ],
    [
     "Проверьте вывод: Домашняя обстановка не проверялась.",
     "Check the inference: Daily environments were not tested.",
     "Қорытындыны тексеріңіз: Үй жағдайы тексерілмеген."
    ],
    [
     "Домашняя обстановка не проверялась.",
     "Daily environments were not tested.",
     "Үй жағдайы тексерілмеген."
    ]
   ]
  ]
 }
] as const;
export function m11R42(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m11R42Id,moduleId:11,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Jiang and Norman. Effects of visual and auditory cues on gait initiation in people with Parkinson's disease.",href:"https://pubmed.ncbi.nlm.nih.gov/16502748/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-11-"+m11R42Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
