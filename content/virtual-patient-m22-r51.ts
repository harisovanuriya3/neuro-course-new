import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m22R51Id = "several-autonomic-systems-at-once";
const metadata = {
 "patient": [
  "Виртуальный пациент, 55 лет",
  "Fictional patient, age 55",
  "Ойдан шығарылған пациент, 55 жаста"
 ],
 "title": [
  "Сухость и непереносимость стояния",
  "Dryness and difficulty standing",
  "Құрғақтық және тік тұру қиындығы"
 ],
 "opening": [
  "55-летний пациент за несколько недель стал плохо переносить стояние, заметил сухость во рту и раннее насыщение едой.",
  "Over several weeks, a 55-year-old developed difficulty standing, dry mouth and early satiety.",
  "55 жастағы пациент бірнеше апта бойы тік тұруды нашар көтеріп, аузы құрғап, тамаққа ерте тоя бастаған."
 ],
 "summary": [
  "Сочетание адренергических и холинергических нарушений согласуется с распространённой автономной дисфункцией; ганглионарный AChR-IgG интерпретируется вместе с фенотипом.",
  "Adrenergic and cholinergic findings support broad autonomic dysfunction; ganglionic AChR-IgG is interpreted alongside the phenotype.",
  "Адренергиялық пен холинергиялық белгілер кең автономдық бұзылысты қолдайды; ганглионарлық AChR-IgG фенотиппен бірге бағаланады."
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
  "correct": 1,
  "title": [
   "Ведущая жалоба",
   "Leading complaint",
   "Басты шағым"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Потемнение в глазах появляется в вертикали и проходит лёжа.",
   "Vision dims upright and clears when lying down.",
   "Тік тұрғанда көзі қарауытып, жатқанда басылады."
  ],
  "task": [
   "Что важно записать при сборе анамнеза?",
   "What matters in the history?",
   "Анамнезде не маңызды?"
  ],
  "mechanism": [
   "Зависимость от положения указывает на участие циркуляторной адаптации.",
   "Posture dependence points toward circulatory adaptation.",
   "Қалыпқа тәуелдік қанайналым бейімделуін көрсетеді."
  ],
  "options": [
   [
    "1",
    [
     "Только освещённость кабинета",
     "Examination-room lighting alone",
     "Тек кабинет жарығы"
    ],
    [
     "Проверьте вывод: Обстановка та же, меняется положение тела.",
     "Check the inference: The setting is unchanged; posture varies.",
     "Қорытындыны тексеріңіз: Орта бірдей, дене қалпы өзгереді."
    ],
    [
     "Обстановка та же, меняется положение тела.",
     "The setting is unchanged; posture varies.",
     "Орта бірдей, дене қалпы өзгереді."
    ]
   ],
   [
    "2",
    [
     "Связь с положением тела",
     "Relationship to posture",
     "Дене қалпымен байланыс"
    ],
    [
     "В карте отмечено: Симптом уменьшается лёжа.",
     "Chart observation: The symptom eases supine.",
     "Картадағы бақылау: Белгі жатқанда жеңілдейді."
    ],
    [
     "Симптом уменьшается лёжа.",
     "The symptom eases supine.",
     "Белгі жатқанда жеңілдейді."
    ]
   ],
   [
    "3",
    [
     "Стойкое выпадение участка зрения",
     "Persistent field loss",
     "Көру өрісінің тұрақты кемуі"
    ],
    [
     "Проверьте вывод: Симптом обратим в указанном положении.",
     "Check the inference: The symptom reverses with posture.",
     "Қорытындыны тексеріңіз: Белгі қалыппен қайтады."
    ],
    [
     "Симптом обратим в указанном положении.",
     "The symptom reverses with posture.",
     "Белгі қалыппен қайтады."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 0,
  "title": [
   "Реакция при вставании",
   "Standing response",
   "Тұру жауабы"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Давление падает, ожидаемое учащение пульса выражено слабо.",
   "Blood pressure falls with little compensatory rise in heart rate.",
   "Қан қысымы түседі, пульстің өтемдік жиілеуі әлсіз."
  ],
  "task": [
   "Какой ответ выглядит недостаточным?",
   "Which response appears inadequate?",
   "Қай жауап жеткіліксіз көрінеді?"
  ],
  "mechanism": [
   "Барорефлекторные механизмы обычно усиливают хронотропный и сосудистый ответы при вставании.",
   "Baroreflex mechanisms normally augment heart-rate and vascular responses to standing.",
   "Барорефлекс тұрғанда жүрек жиілігі мен тамыр жауабын әдетте күшейтеді."
  ],
  "options": [
   [
    "1",
    [
     "Компенсация снижения давления",
     "Compensation for falling pressure",
     "Қысым түсуін өтеу"
    ],
    [
     "В карте отмечено: Пульсовой ответ мал на фоне падения давления.",
     "Chart observation: Heart-rate change is small despite pressure loss.",
     "Картадағы бақылау: Қысым түскенде пульс аз өзгерген."
    ],
    [
     "Пульсовой ответ мал на фоне падения давления.",
     "Heart-rate change is small despite pressure loss.",
     "Қысым түскенде пульс аз өзгерген."
    ]
   ],
   [
    "2",
    [
     "Реакция зрачка на свет",
     "Pupillary light response",
     "Қарашықтың жарық жауабы"
    ],
    [
     "Проверьте вывод: Свет на этом этапе не меняли.",
     "Check the inference: Light was not varied in this test.",
     "Қорытындыны тексеріңіз: Бұл кезеңде жарық өзгертілмеді."
    ],
    [
     "Свет на этом этапе не меняли.",
     "Light was not varied in this test.",
     "Бұл кезеңде жарық өзгертілмеді."
    ]
   ],
   [
    "3",
    [
     "Питательная реакция желудка",
     "Gastric response to a meal",
     "Асқазанның тағам жауабы"
    ],
    [
     "Проверьте вывод: Проба не связана с едой.",
     "Check the inference: This was not a meal test.",
     "Қорытындыны тексеріңіз: Бұл тағам сынамасы емес."
    ],
    [
     "Проба не связана с едой.",
     "This was not a meal test.",
     "Бұл тағам сынамасы емес."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 2,
  "title": [
   "Разные органы",
   "Several organs",
   "Бірнеше мүше"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Вместе с непереносимостью вертикали появились сухость и раннее насыщение.",
   "Upright intolerance accompanies dry mouth and early satiety.",
   "Тік тұру қиындығымен бірге ауыз құрғап, ерте тою бар."
  ],
  "task": [
   "Что объединяет поля жалоб?",
   "What links these symptom domains?",
   "Шағым салаларын не біріктіреді?"
  ],
  "mechanism": [
   "Автономная сеть координирует кровообращение, секрецию и пищеварение.",
   "Autonomic circuits regulate circulation, secretion and digestion.",
   "Автономдық желі қанайналым, секреция мен асқорытуды реттейді."
  ],
  "options": [
   [
    "1",
    [
     "Изолированное поражение улитки",
     "An isolated cochlear lesion",
     "Ұлудың жеке зақымы"
    ],
    [
     "Проверьте вывод: Не объясняет ЖКТ и ортостаз.",
     "Check the inference: It cannot explain gastrointestinal and orthostatic findings.",
     "Қорытындыны тексеріңіз: Асқорыту мен ортостазды түсіндірмейді."
    ],
    [
     "Не объясняет ЖКТ и ортостаз.",
     "It cannot explain gastrointestinal and orthostatic findings.",
     "Асқорыту мен ортостазды түсіндірмейді."
    ]
   ],
   [
    "2",
    [
     "Локальная проблема одной мышцы",
     "A local single-muscle problem",
     "Бір бұлшықеттің жергілікті ақауы"
    ],
    [
     "Проверьте вывод: Секреция и сосуды не сведены к мышце.",
     "Check the inference: Secretion and circulation are not explained by one muscle.",
     "Қорытындыны тексеріңіз: Секреция мен қанайналым бір бұлшықетпен түсіндірілмейді."
    ],
    [
     "Секреция и сосуды не сведены к мышце.",
     "Secretion and circulation are not explained by one muscle.",
     "Секреция мен қанайналым бір бұлшықетпен түсіндірілмейді."
    ]
   ],
   [
    "3",
    [
     "Общий автономный компонент",
     "A shared autonomic component",
     "Ортақ автономдық құрам"
    ],
    [
     "В карте отмечено: Затронуты разные эффекторные органы.",
     "Chart observation: Several effector organs are involved.",
     "Картадағы бақылау: Бірнеше орындаушы мүше қатысқан."
    ],
    [
     "Затронуты разные эффекторные органы.",
     "Several effector organs are involved.",
     "Бірнеше орындаушы мүше қатысқан."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 1,
  "title": [
   "Холинергический вклад",
   "Cholinergic involvement",
   "Холинергиялық қатысу"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Замедлены зрачковая реакция и потоотделение; есть жалобы на сухость.",
   "Pupillary response and sweating are reduced, with dry mouth reported.",
   "Қарашық жауабы баяу, терлеу аз, ауыз құрғайды."
  ],
  "task": [
   "Что добавляют эти пробы?",
   "What do these tests add?",
   "Сынақтар не қосады?"
  ],
  "mechanism": [
   "Разные автономные ветви используют холинергическую передачу, включая потоотделение и сужение зрачка.",
   "Distinct autonomic pathways use cholinergic transmission, including sweating and pupillary constriction.",
   "Терлеу мен қарашық тарылуын қоса, бөлек автономдық жолдар холинергиялық берілісті қолданады."
  ],
  "options": [
   [
    "1",
    [
     "Снижение только сердечного выброса",
     "Only cardiac output is impaired",
     "Тек жүрек шығымы төмен"
    ],
    [
     "Проверьте вывод: Внесердечные пробы тоже изменились.",
     "Check the inference: Noncardiac tests were also abnormal.",
     "Қорытындыны тексеріңіз: Жүректен тыс сынақтар да өзгерген."
    ],
    [
     "Внесердечные пробы тоже изменились.",
     "Noncardiac tests were also abnormal.",
     "Жүректен тыс сынақтар да өзгерген."
    ]
   ],
   [
    "2",
    [
     "Нарушены и не только сосудистые реакции",
     "Nonvascular responses are impaired too",
     "Тамырлықтан бөлек жауаптар да бұзылған"
    ],
    [
     "В карте отмечено: Изменены зрачки и потовые железы.",
     "Chart observation: Pupil and sweat responses are altered.",
     "Картадағы бақылау: Қарашық пен тер жауабы өзгерген."
    ],
    [
     "Изменены зрачки и потовые железы.",
     "Pupil and sweat responses are altered.",
     "Қарашық пен тер жауабы өзгерген."
    ]
   ],
   [
    "3",
    [
     "Тест напрямую показывает все органы",
     "The test directly measures every organ",
     "Сынама әр мүшені тікелей өлшейді"
    ],
    [
     "Проверьте вывод: Наблюдения относятся к двум выходам.",
     "Check the inference: The observations concern selected outputs.",
     "Қорытындыны тексеріңіз: Бақылаулар жеке шығыстарға қатысты."
    ],
    [
     "Наблюдения относятся к двум выходам.",
     "The observations concern selected outputs.",
     "Бақылаулар жеке шығыстарға қатысты."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 0,
  "title": [
   "Ганглионарный маркер",
   "Ganglionic marker",
   "Ганглионарлық маркер"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "В сыворотке обнаружены антитела к ганглионарному никотиновому AChR.",
   "Serum contains antibodies to ganglionic nicotinic AChRs.",
   "Сарысуда ганглионарлық никотиндік AChR антиденелері бар."
  ],
  "task": [
   "Какой узел передачи правдоподобно вовлечён?",
   "Which synaptic site may be involved?",
   "Берілістің қай түйіні ықтимал қатысады?"
  ],
  "mechanism": [
   "Никотиновая передача в автономных ганглиях связывает преганглионарный вход с постганглионарными нейронами.",
   "Autonomic ganglion nicotinic transmission links preganglionic inputs to postganglionic neurons.",
   "Ганглийдің никотиндік берілісі преганглий кірісін постганглий нейрондарымен байланыстырады."
  ],
  "options": [
   [
    "1",
    [
     "Автономный ганглионарный синапс",
     "Autonomic ganglionic synapse",
     "Автономдық ганглий синапсы"
    ],
    [
     "В карте отмечено: Маркер относится к этой рецепторной системе.",
     "Chart observation: The marker concerns this receptor system.",
     "Картадағы бақылау: Маркер осы рецептор жүйесіне қатысты."
    ],
    [
     "Маркер относится к этой рецепторной системе.",
     "The marker concerns this receptor system.",
     "Маркер осы рецептор жүйесіне қатысты."
    ]
   ],
   [
    "2",
    [
     "Кортикальный синапс зрения",
     "Visual cortical synapse",
     "Көру қыртысының синапсы"
    ],
    [
     "Проверьте вывод: Такой рецепторный результат не локализует зрительную кору.",
     "Check the inference: It does not localize visual cortex.",
     "Қорытындыны тексеріңіз: Бұл көру қыртысын анықтамайды."
    ],
    [
     "Такой рецепторный результат не локализует зрительную кору.",
     "It does not localize visual cortex.",
     "Бұл көру қыртысын анықтамайды."
    ]
   ],
   [
    "3",
    [
     "Концевой синапс скелетной мышцы",
     "Skeletal muscle endplate",
     "Қаңқа бұлшықеті түйіні"
    ],
    [
     "Проверьте вывод: Здесь указан именно ганглионарный подтип.",
     "Check the inference: The test specifies a ganglionic subtype.",
     "Қорытындыны тексеріңіз: Ганглионарлық түр нақты көрсетілген."
    ],
    [
     "Здесь указан именно ганглионарный подтип.",
     "The test specifies a ganglionic subtype.",
     "Ганглионарлық түр нақты көрсетілген."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 2,
  "title": [
   "Диагностическая граница",
   "Diagnostic limit",
   "Диагноз шегі"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Совпадают особенности анамнеза, проб и маркера, но единичный тест не объясняет все сопутствующие жалобы.",
   "History, tests and marker agree, but one test does not explain every coexisting symptom.",
   "Анамнез, сынақ және маркер сәйкес, бірақ бір сынақ барлық қатар шағымды түсіндірмейді."
  ],
  "task": [
   "Как сформулировать итог?",
   "How should this be summarized?",
   "Қорытындыны қалай түйіндейміз?"
  ],
  "mechanism": [
   "Причинную гипотезу усиливает согласованность автономного фенотипа и подтверждающего маркера.",
   "An autonomic phenotype plus a concordant marker strengthens a causal hypothesis.",
   "Автономдық фенотип пен сәйкес маркер себептік болжамды күшейтеді."
  ],
  "options": [
   [
    "1",
    [
     "Маркер устанавливает причину любой сухости",
     "The marker explains every instance of dryness",
     "Маркер кез келген құрғақтықты түсіндіреді"
    ],
    [
     "Проверьте вывод: Сухость имеет другие причины.",
     "Check the inference: Dryness has other potential causes.",
     "Қорытындыны тексеріңіз: Құрғақтықтың өзге себептері бар."
    ],
    [
     "Сухость имеет другие причины.",
     "Dryness has other potential causes.",
     "Құрғақтықтың өзге себептері бар."
    ]
   ],
   [
    "2",
    [
     "Все автономные функции одинаково утрачены",
     "All autonomic functions are equally lost",
     "Барлық автономдық қызмет бірдей жоғалған"
    ],
    [
     "Проверьте вывод: Не все функции измерялись.",
     "Check the inference: Not every function was measured.",
     "Қорытындыны тексеріңіз: Барлық қызмет өлшенген жоқ."
    ],
    [
     "Не все функции измерялись.",
     "Not every function was measured.",
     "Барлық қызмет өлшенген жоқ."
    ]
   ],
   [
    "3",
    [
     "Фенотип поддерживает ганглионарное вовлечение",
     "The phenotype supports ganglionic involvement",
     "Фенотип ганглий қатысуын қолдайды"
    ],
    [
     "В карте отмечено: Это вывод по совокупности данных.",
     "Chart observation: It relies on the complete pattern.",
     "Картадағы бақылау: Бұл деректер жиынтығына сүйенеді."
    ],
    [
     "Это вывод по совокупности данных.",
     "It relies on the complete pattern.",
     "Бұл деректер жиынтығына сүйенеді."
    ]
   ]
  ]
 }
] as const;
export function m22R51(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m22R51Id,moduleId:22,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Vernino et al. Autoantibodies to ganglionic acetylcholine receptors in autoimmune autonomic neuropathies.",href:"https://pubmed.ncbi.nlm.nih.gov/10995864/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-22-"+m22R51Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
