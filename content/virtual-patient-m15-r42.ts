import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m15R42Id = "weight-curve-after-operation";
const meta = {"patient":["Опубликованный клинический случай","Published clinical case","Жарияланған клиникалық жағдай"],"title":["Кривая веса изменилась","A changing weight curve","Дене салмағы өзгерді"],"opening":["На контрольном визите семьи беспокоит ускорившаяся прибавка веса у ребёнка после операции.","At follow-up, a family reports accelerated weight gain after a child’s surgery.","Бақылауда отбасы баланың операциядан кейін тез салмақ қосқанына алаңдайды."],"note":["Учебное изложение. Не клиническая рекомендация.","Educational reconstruction. Not clinical advice.","Оқу талдауы. Клиникалық кеңес емес."],"adapt":["Представлены только наблюдения из публикации; выводы и варианты ответа адаптированы для обучения.","Only observations in the publication are reported; interpretations and options are educational adaptations.","Тек жарияланымдағы бақылаулар берілді; түсіндірмелер мен жауап нұсқалары оқуға бейімделген."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["После гипоталамического поражения дисрегуляция расхода и потребления может поддерживать прибавку массы.","After hypothalamic injury, dysregulated expenditure and intake can sustain weight gain.","Гипоталамус зақымынан кейін шығын мен қабылдау реттелмей, салмақ өсуі мүмкін."],"doc":[["До операции были головные боли и сонливость; КТ выявила супраселлярное образование.","Before surgery there were headaches and somnolence; CT found a suprasellar mass.","Операцияға дейін басы ауырып, ұйқышыл болған; КТ супраселлярлық түзілісті тапқан."],["Через две недели после выписки масса поднялась с 37 до 40,1 кг.","At follow-up two weeks after discharge, weight rose from 37 to 40.1 kg.","Шығарылғаннан екі аптадан кейін салмақ 37-ден 40,1 кг-ға өскен."],["Семья не отмечала поиска еды, но сообщала о больших порциях и снижении активности.","No food-seeking behavior was reported, but portions increased and activity declined.","Тамақ іздеу болмаған, бірақ порция көбейіп, белсенділік азайған."]],"citation":"Shoemaker & Tamaroff. Approach to the Patient With Hypothalamic Obesity; case vignette.","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC10306088/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Первое обращение",
   "Initial presentation",
   "Алғашқы шағым"
  ],
  "newData": [
   "До операции были головные боли и сонливость; КТ выявила супраселлярное образование.",
   "Before surgery there were headaches and somnolence; CT found a suprasellar mass.",
   "Операцияға дейін басы ауырып, ұйқышыл болған; КТ супраселлярлық түзілісті тапқан."
  ],
  "mechanism": [
   "Анатомический контекст важен для понимания регуляции веса.",
   "Anatomical context matters when interpreting weight regulation.",
   "Салмақ реттелуін түсінуде анатомиялық мәнмәтін маңызды."
  ],
  "task": [
   "С чего начать описание жалобы?",
   "How should the presenting problem be described?",
   "Бастапқы шағымды қалай сипаттау керек?"
  ],
  "options": [
   [
    "evidence",
    [
     "Учесть супраселлярный процесс",
     "Consider the suprasellar disease",
     "Супраселлярлық ауруды ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Анатомический контекст важен для понимания регуляции веса.",
     "Anatomical context matters when interpreting weight regulation.",
     "Салмақ реттелуін түсінуде анатомиялық мәнмәтін маңызды."
    ]
   ],
   [
    "alternative",
    [
     "История началась с жалобы на аппетит",
     "The initial complaint was appetite",
     "Алғашқы шағым тәбет болды"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Анатомический контекст важен для понимания регуляции веса.",
     "Compare with the key observation: Anatomical context matters when interpreting weight regulation.",
     "Негізгі бақылаумен салыстырыңыз: Салмақ реттелуін түсінуде анатомиялық мәнмәтін маңызды."
    ]
   ],
   [
    "overreach",
    [
     "Причиной головной боли была послеоперационная прибавка",
     "Postoperative gain caused the headaches",
     "Бас ауыруына операциядан кейінгі салмақ себеп"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Анатомический контекст важен для понимания регуляции веса.",
     "That option does not follow from the record. Anatomical context matters when interpreting weight regulation.",
     "Бұл нұсқа жазбадан шықпайды. Салмақ реттелуін түсінуде анатомиялық мәнмәтін маңызды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "context",
  "title": [
   "Траектория",
   "Trajectory",
   "Динамика"
  ],
  "newData": [
   "Через две недели после выписки масса поднялась с 37 до 40,1 кг.",
   "At follow-up two weeks after discharge, weight rose from 37 to 40.1 kg.",
   "Шығарылғаннан екі аптадан кейін салмақ 37-ден 40,1 кг-ға өскен."
  ],
  "mechanism": [
   "Изменение скорости прибавки информативнее отдельной цифры массы.",
   "A change in weight velocity is more informative than a single number.",
   "Салмақтың өзгеру жылдамдығы жеке саннан ақпараттырақ."
  ],
  "task": [
   "Что важнее в анамнезе?",
   "What matters most in the history?",
   "Анамнезде қандай дерек маңызды?"
  ],
  "options": [
   [
    "alternative",
    [
     "Игнорировать прошлую кривую",
     "Ignore the historical curve",
     "Бұрынғы қисықты елемеу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Изменение скорости прибавки информативнее отдельной цифры массы.",
     "Compare with the key observation: A change in weight velocity is more informative than a single number.",
     "Негізгі бақылаумен салыстырыңыз: Салмақтың өзгеру жылдамдығы жеке саннан ақпараттырақ."
    ]
   ],
   [
    "overreach",
    [
     "Поставить диагноз по массе без возраста",
     "Diagnose with weight alone, ignoring age",
     "Жасты білмей салмақтан диагноз қою"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Изменение скорости прибавки информативнее отдельной цифры массы.",
     "That option does not follow from the record. A change in weight velocity is more informative than a single number.",
     "Бұл нұсқа жазбадан шықпайды. Салмақтың өзгеру жылдамдығы жеке саннан ақпараттырақ."
    ]
   ],
   [
    "evidence",
    [
     "Сопоставить с предыдущими измерениями",
     "Compare with previous measurements",
     "Алдыңғы өлшемдермен салыстыру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Изменение скорости прибавки информативнее отдельной цифры массы.",
     "A change in weight velocity is more informative than a single number.",
     "Салмақтың өзгеру жылдамдығы жеке саннан ақпараттырақ."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Семейное наблюдение",
   "Family observations",
   "Отбасы бақылауы"
  ],
  "newData": [
   "Семья не отмечала поиска еды, но сообщала о больших порциях и снижении активности.",
   "No food-seeking behavior was reported, but portions increased and activity declined.",
   "Тамақ іздеу болмаған, бірақ порция көбейіп, белсенділік азайған."
  ],
  "mechanism": [
   "Даже без явного поиска еды расход и потребление могут не соответствовать друг другу.",
   "Energy intake and expenditure may be mismatched without food-seeking behavior.",
   "Тамақ іздеу болмаса да, энергия қабылдауы мен шығыны сәйкес келмеуі мүмкін."
  ],
  "task": [
   "Какой вывод поддерживает осмотр?",
   "What interpretation is supported by the examination?",
   "Тексеру қандай түсіндірмені қолдайды?"
  ],
  "options": [
   [
    "alternative",
    [
     "Без пищевого поиска регуляция нормальна",
     "No food seeking proves normal regulation",
     "Тамақ іздемесе, реттелуі қалыпты"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Даже без явного поиска еды расход и потребление могут не соответствовать друг другу.",
     "Compare with the key observation: Energy intake and expenditure may be mismatched without food-seeking behavior.",
     "Негізгі бақылаумен салыстырыңыз: Тамақ іздеу болмаса да, энергия қабылдауы мен шығыны сәйкес келмеуі мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Слова семьи точно измеряют калории",
     "Family observations precisely measure calories",
     "Отбасы бақылауы калорияны дәл өлшейді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Даже без явного поиска еды расход и потребление могут не соответствовать друг другу.",
     "That option does not follow from the record. Energy intake and expenditure may be mismatched without food-seeking behavior.",
     "Бұл нұсқа жазбадан шықпайды. Тамақ іздеу болмаса да, энергия қабылдауы мен шығыны сәйкес келмеуі мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Учитывать и активность, и порции",
     "Consider both activity and portion size",
     "Белсенділік пен порцияны қатар қарау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Даже без явного поиска еды расход и потребление могут не соответствовать друг другу.",
     "Energy intake and expenditure may be mismatched without food-seeking behavior.",
     "Тамақ іздеу болмаса да, энергия қабылдауы мен шығыны сәйкес келмеуі мүмкін."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "comparison",
  "title": [
   "Послеоперационная запись",
   "Postoperative record",
   "Операциядан кейінгі жазба"
  ],
  "newData": [
   "Патология подтвердила краниофарингиому; при операции была пересечена ножка гипофиза.",
   "Pathology confirmed craniopharyngioma; the pituitary stalk was severed during surgery.",
   "Краниофарингиома расталды; операцияда гипофиз сабағы кесілген."
  ],
  "mechanism": [
   "Супраселлярное поражение может затронуть гормональные оси и гомеостатическую регуляцию.",
   "Suprasellar injury may affect endocrine axes and homeostatic regulation.",
   "Супраселлярлық зақым гормондық осьтер мен гомеостазға әсер етуі мүмкін."
  ],
  "task": [
   "Как сопоставить эти данные?",
   "How should these data be reconciled?",
   "Осы деректерді қалай салыстырамыз?"
  ],
  "options": [
   [
    "alternative",
    [
     "Признать исключительно почечную причину",
     "Assign an exclusively renal cause",
     "Себепті тек бүйректен көру"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Супраселлярное поражение может затронуть гормональные оси и гомеостатическую регуляцию.",
     "Compare with the key observation: Suprasellar injury may affect endocrine axes and homeostatic regulation.",
     "Негізгі бақылаумен салыстырыңыз: Супраселлярлық зақым гормондық осьтер мен гомеостазға әсер етуі мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Учесть соседство гипофиза и гипоталамуса",
     "Consider the adjacent pituitary and hypothalamus",
     "Гипофиз бен гипоталамустың көршілігін ескеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Супраселлярное поражение может затронуть гормональные оси и гомеостатическую регуляцию.",
     "Suprasellar injury may affect endocrine axes and homeostatic regulation.",
     "Супраселлярлық зақым гормондық осьтер мен гомеостазға әсер етуі мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Утверждать доказанный очаг конкретного ядра",
     "Claim proven injury of a particular nucleus",
     "Нақты ядро зақымы дәлелденген деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Супраселлярное поражение может затронуть гормональные оси и гомеостатическую регуляцию.",
     "That option does not follow from the record. Suprasellar injury may affect endocrine axes and homeostatic regulation.",
     "Бұл нұсқа жазбадан шықпайды. Супраселлярлық зақым гормондық осьтер мен гомеостазға әсер етуі мүмкін."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Энергетический баланс",
   "Energy balance",
   "Энергия теңгерімі"
  ],
  "newData": [
   "За следующие шесть месяцев масса достигла 52 кг, ИМТ превысил 99-й перцентиль.",
   "Weight reached 52 kg over six months and BMI exceeded the 99th percentile.",
   "Алты айда салмақ 52 кг-ға жетті, ДСИ 99-процентильден асты."
  ],
  "mechanism": [
   "После гипоталамического поражения дисрегуляция расхода и потребления может поддерживать прибавку массы.",
   "After hypothalamic injury, dysregulated expenditure and intake can sustain weight gain.",
   "Гипоталамус зақымынан кейін шығын мен қабылдау реттелмей, салмақ өсуі мүмкін."
  ],
  "task": [
   "Какой механизм лучше согласуется с данными?",
   "Which mechanism best fits the findings?",
   "Қай механизм деректерге көбірек сәйкес келеді?"
  ],
  "options": [
   [
    "alternative",
    [
     "Обычный рост полностью объясняет динамику",
     "Normal growth completely explains the curve",
     "Динамиканы қалыпты өсу толық түсіндіреді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: После гипоталамического поражения дисрегуляция расхода и потребления может поддерживать прибавку массы.",
     "Compare with the key observation: After hypothalamic injury, dysregulated expenditure and intake can sustain weight gain.",
     "Негізгі бақылаумен салыстырыңыз: Гипоталамус зақымынан кейін шығын мен қабылдау реттелмей, салмақ өсуі мүмкін."
    ]
   ],
   [
    "evidence",
    [
     "Возможна гипоталамическая дисрегуляция массы",
     "Hypothalamic weight dysregulation is plausible",
     "Салмақтың гипоталамустық реттелуі бұзылуы мүмкін"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "После гипоталамического поражения дисрегуляция расхода и потребления может поддерживать прибавку массы.",
     "After hypothalamic injury, dysregulated expenditure and intake can sustain weight gain.",
     "Гипоталамус зақымынан кейін шығын мен қабылдау реттелмей, салмақ өсуі мүмкін."
    ]
   ],
   [
    "overreach",
    [
     "Вес прямо измеряет расход энергии",
     "Weight directly measures energy expenditure",
     "Салмақ шығынды тікелей өлшейді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. После гипоталамического поражения дисрегуляция расхода и потребления может поддерживать прибавку массы.",
     "That option does not follow from the record. After hypothalamic injury, dysregulated expenditure and intake can sustain weight gain.",
     "Бұл нұсқа жазбадан шықпайды. Гипоталамус зақымынан кейін шығын мен қабылдау реттелмей, салмақ өсуі мүмкін."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "limits",
  "title": [
   "Что не измеряли",
   "Unmeasured contributors",
   "Өлшенбеген үлес"
  ],
  "newData": [
   "В описании есть масса, семейные оценки порций и уменьшение активности.",
   "The report includes weight, family estimates of portions and less activity.",
   "Мақалада салмақ, отбасы айтқан порциялар және белсенділік азаюы бар."
  ],
  "mechanism": [
   "Наблюдения не разделяют по отдельности вклад потребления и расхода.",
   "These observations do not partition intake and expenditure.",
   "Бұл бақылаулар қабылдау мен шығын үлесін жеке санмен көрсетпейді."
  ],
  "task": [
   "Какую границу вывода указать в разборе?",
   "What limit should the final review state?",
   "Соңғы талдауда қандай шектеуді көрсету керек?"
  ],
  "options": [
   [
    "evidence",
    [
     "Отдельные вклады не измерены",
     "Individual contributions were not measured",
     "Жеке үлестер өлшенбеген"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Наблюдения не разделяют по отдельности вклад потребления и расхода.",
     "These observations do not partition intake and expenditure.",
     "Бұл бақылаулар қабылдау мен шығын үлесін жеке санмен көрсетпейді."
    ]
   ],
   [
    "alternative",
    [
     "Точно установлена доля потребления",
     "The intake contribution was determined precisely",
     "Қабылдау үлесі дәл анықталды"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Наблюдения не разделяют по отдельности вклад потребления и расхода.",
     "Compare with the key observation: These observations do not partition intake and expenditure.",
     "Негізгі бақылаумен салыстырыңыз: Бұл бақылаулар қабылдау мен шығын үлесін жеке санмен көрсетпейді."
    ]
   ],
   [
    "overreach",
    [
     "Пример описывает всех пациентов",
     "The example covers all patients",
     "Мысал барлық пациентке жарайды"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Наблюдения не разделяют по отдельности вклад потребления и расхода.",
     "That option does not follow from the record. These observations do not partition intake and expenditure.",
     "Бұл нұсқа жазбадан шықпайды. Бұл бақылаулар қабылдау мен шығын үлесін жеке санмен көрсетпейді."
    ]
   ]
  ],
  "correct": 0
 }
] as const;

export function m15R42(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m15R42Id,moduleId:15,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'published-case',documented:meta.doc.map(copy),adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-15-"+m15R42Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
