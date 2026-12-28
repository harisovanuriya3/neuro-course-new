import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m3R51Id = "mood-and-white-matter-course";
const metadata = {
 "patient": [
  "Пациент, 53 лет",
  "Patient, age 53",
  "Пациент, 53 жаста"
 ],
 "title": [
  "Изменения настроения и поведения",
  "Changes in mood and behavior",
  "Көңіл күй мен мінез өзгерістері"
 ],
 "opening": [
  "Женщину 53 лет госпитализировали с депрессивными жалобами. Беседа с близким человеком прояснила, как её поведение и повседневные навыки менялись со временем.",
  "A 53-year-old was admitted with depressive symptoms. Collateral history clarified how her behavior and everyday abilities had changed over time.",
  "53 жастағы әйел депрессиялық шағыммен түсті. Жақынымен әңгіме мінезі мен күнделікті дағдылары уақыт өте қалай өзгергенін нақтылады."
 ],
 "summary": [
  "Прогрессирование, пирамидные признаки, белое вещество и сочетание ARSA, сульфатидов и генотипа обосновывают лейкодистрофию во взрослом возрасте.",
  "Progression, pyramidal signs, white matter changes and concordant ARSA, sulfatide and genetic results support adult metachromatic leukodystrophy.",
  "Үдеу, пирамидалық белгілер, ақ зат өзгерісі және үйлескен ARSA, сульфатид пен генетикалық дерек ересек кездегі метахроматтық лейкодистрофияны негіздейді."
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
   "При поступлении пациентке 53 года; первоначальные жалобы депрессивные.",
   "Age 53 at admission with depressive symptoms.",
   "Қабылдауда 53 жаста, бастапқы шағымы депрессиялық."
  ],
  [
   "Билатеральные пирамидные признаки и лёгкая полинейропатия.",
   "Bilateral pyramidal involvement and mild polyneuropathy.",
   "Екіжақты пирамидалық қатысу мен жеңіл полинейропатия."
  ],
  [
   "Аномальный сигнал белого вещества на МРТ.",
   "Abnormal white matter signal on MRI.",
   "МРТ-де ақ зат сигналы өзгерген."
  ],
  [
   "Низкая активность ARSA, высокие сульфатиды мочи и патогенный вариант ARSA в гомозиготе.",
   "Low ARSA activity, elevated urinary sulfatides and a homozygous pathogenic ARSA variant.",
   "ARSA белсенділігі төмен, зәр сульфатидтері жоғары, гомозиготалы патогендік ARSA нұсқасы бар."
  ]
 ]
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 0,
  "title": [
   "Ход болезни",
   "Course",
   "Ағымы"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "При поступлении депрессивные жалобы; по рассказу матери поведение и мышление ухудшались прогрессивно.",
   "Depressive symptoms at admission; her mother's account described progressive behavioral and cognitive decline.",
   "Қабылдауда депрессиялық шағым; анасы мінез бен танымның біртіндеп нашарлағанын айтты."
  ],
  "task": [
   "Какое дополнение меняет рамку?",
   "Which addition changes the framing?",
   "Қай қосымша мәнмәтінді өзгертеді?"
  ],
  "mechanism": [
   "Динамика нескольких функций расширяет гипотезы за пределы текущего настроения.",
   "Progressive dysfunction in several domains broadens the differential beyond immediate mood.",
   "Бірнеше қызметтің үдемелі бұзылысы болжамды қазіргі көңіл күйден кеңейтеді."
  ],
  "options": [
   [
    "1",
    [
     "Продольное ухудшение бытовых функций",
     "Longitudinal decline in daily functioning",
     "Тұрмыстық қызметтің үдемелі төмендеуі"
    ],
    [
     "В карте отмечено: Близкий наблюдал длительное изменение.",
     "Chart observation: A relative witnessed a prolonged change.",
     "Картадағы бақылау: Жақыны ұзақ өзгерісті бақылаған."
    ],
    [
     "Близкий наблюдал длительное изменение.",
     "A relative witnessed a prolonged change.",
     "Жақыны ұзақ өзгерісті бақылаған."
    ]
   ],
   [
    "2",
    [
     "Одно настроение в день осмотра",
     "Mood on examination day alone",
     "Тексеру күніндегі көңіл күй ғана"
    ],
    [
     "Проверьте вывод: Оно не описывает годы динамики.",
     "Check the inference: It does not account for the prior course.",
     "Қорытындыны тексеріңіз: Ол алдыңғы ағымды сипаттамайды."
    ],
    [
     "Оно не описывает годы динамики.",
     "It does not account for the prior course.",
     "Ол алдыңғы ағымды сипаттамайды."
    ]
   ],
   [
    "3",
    [
     "Оценка одного школьного навыка",
     "One isolated school skill",
     "Бір оқу дағдысының бағасы"
    ],
    [
     "Проверьте вывод: У взрослой изменились несколько функций.",
     "Check the inference: Several adult abilities changed.",
     "Қорытындыны тексеріңіз: Ересектің бірнеше қызметі өзгерген."
    ],
    [
     "У взрослой изменились несколько функций.",
     "Several adult abilities changed.",
     "Ересектің бірнеше қызметі өзгерген."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 2,
  "title": [
   "Моторные находки",
   "Motor signs",
   "Қимыл табылымдары"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Обнаружены двусторонние пирамидные признаки и лёгкая полинейропатия.",
   "There were bilateral pyramidal signs and mild polyneuropathy.",
   "Екіжақты пирамидалық белгілер және жеңіл полинейропатия бар."
  ],
  "task": [
   "Почему это важно?",
   "Why does this matter?",
   "Бұл неге маңызды?"
  ],
  "mechanism": [
   "Центральные и периферические объективные признаки указывают на тканевый процесс, не сводимый к жалобам на настроение.",
   "Objective central and peripheral signs extend beyond the mood complaint.",
   "Орталық және шеткі объектив белгілер көңіл күй шағымынан кең үдерісті көрсетеді."
  ],
  "options": [
   [
    "1",
    [
     "Все находки относятся только к мотивации",
     "All findings reflect motivation alone",
     "Барлығы тек мотивациядан"
    ],
    [
     "Проверьте вывод: Пирамидные знаки объективно отмечены.",
     "Check the inference: Pyramidal signs were documented objectively.",
     "Қорытындыны тексеріңіз: Пирамидалық белгілер объектив тіркелген."
    ],
    [
     "Пирамидные знаки объективно отмечены.",
     "Pyramidal signs were documented objectively.",
     "Пирамидалық белгілер объектив тіркелген."
    ]
   ],
   [
    "2",
    [
     "Изолированная проблема одной мышцы",
     "An isolated single-muscle disorder",
     "Бір бұлшықеттің жеке ауруы"
    ],
    [
     "Проверьте вывод: Поражение распределено шире.",
     "Check the inference: Involvement is more distributed.",
     "Қорытындыны тексеріңіз: Қатысу кеңірек таралған."
    ],
    [
     "Поражение распределено шире.",
     "Involvement is more distributed.",
     "Қатысу кеңірек таралған."
    ]
   ],
   [
    "3",
    [
     "Есть неврологическое вовлечение разных уровней",
     "Neurologic involvement spans more than one level",
     "Бірнеше неврологиялық деңгей қатысады"
    ],
    [
     "В карте отмечено: Признаки зарегистрированы при осмотре.",
     "Chart observation: Examination documented the signs.",
     "Картадағы бақылау: Тексеру белгілерді тіркеді."
    ],
    [
     "Признаки зарегистрированы при осмотре.",
     "Examination documented the signs.",
     "Тексеру белгілерді тіркеді."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 1,
  "title": [
   "Неврологический фон",
   "Neurologic pattern",
   "Неврологиялық үлгі"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Отмечены лобный синдром и нарушения контроля мочевого пузыря и кишечника.",
   "Frontal signs and loss of bladder and bowel control were reported.",
   "Маңдайлық белгілер, қуық пен ішек бақылауының бұзылысы байқалды."
  ],
  "task": [
   "Что должно учитываться вместе с настроением?",
   "What should be considered with mood?",
   "Көңіл күймен бірге нені ескеру керек?"
  ],
  "mechanism": [
   "Изменения самоконтроля и исполнительных функций могут сопутствовать болезни белого вещества.",
   "Executive and control problems may accompany white matter disease.",
   "Басқару және атқару қиындығы ақ зат ауруымен қатар жүруі мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Только реакция на осмотр",
     "Only an interview reaction",
     "Тек тексеруге реакция"
    ],
    [
     "Проверьте вывод: Симптомы не ограничивались визитом.",
     "Check the inference: The features were not confined to the visit.",
     "Қорытындыны тексеріңіз: Белгілер қабылдаумен шектелмеген."
    ],
    [
     "Симптомы не ограничивались визитом.",
     "The features were not confined to the visit.",
     "Белгілер қабылдаумен шектелмеген."
    ]
   ],
   [
    "2",
    [
     "Многодоменный неврологический профиль",
     "A multidomain neurologic profile",
     "Көпсалалы неврологиялық көрініс"
    ],
    [
     "В карте отмечено: Изменены когнитивные и соматические функции.",
     "Chart observation: Cognitive and somatic functions changed.",
     "Картадағы бақылау: Танымдық және соматикалық қызмет өзгерген."
    ],
    [
     "Изменены когнитивные и соматические функции.",
     "Cognitive and somatic functions changed.",
     "Танымдық және соматикалық қызмет өзгерген."
    ]
   ],
   [
    "3",
    [
     "Очаг только периферического нерва",
     "Lesion of a single peripheral nerve",
     "Бір шеткі жүйкенің ошағы"
    ],
    [
     "Проверьте вывод: Он не объясняет лобные признаки.",
     "Check the inference: That cannot explain frontal signs.",
     "Қорытындыны тексеріңіз: Ол маңдайлық белгілерді түсіндірмейді."
    ],
    [
     "Он не объясняет лобные признаки.",
     "That cannot explain frontal signs.",
     "Ол маңдайлық белгілерді түсіндірмейді."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 0,
  "title": [
   "Белое вещество",
   "White matter",
   "Ақ зат"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "На МРТ обнаружены участки изменённого сигнала в белом веществе.",
   "MRI showed abnormal white matter signal.",
   "МРТ ақ зат сигналының өзгерісін көрсетті."
  ],
  "task": [
   "Что добавляет МРТ?",
   "What does MRI add?",
   "МРТ не қосады?"
  ],
  "mechanism": [
   "Снимок поддерживает структурное вовлечение белого вещества, но не идентифицирует фермент.",
   "Imaging supports white matter involvement without identifying an enzyme.",
   "Кескін ақ зат қатысуын қолдайды, бірақ ферментті анықтамайды."
  ],
  "options": [
   [
    "1",
    [
     "Объективную структурную подсказку",
     "An objective structural clue",
     "Объектив құрылымдық белгі"
    ],
    [
     "В карте отмечено: Сигнал согласуется с неврологическим профилем.",
     "Chart observation: The signal fits the neurologic profile.",
     "Картадағы бақылау: Сигнал неврологиялық көрініске сай."
    ],
    [
     "Сигнал согласуется с неврологическим профилем.",
     "The signal fits the neurologic profile.",
     "Сигнал неврологиялық көрініске сай."
    ]
   ],
   [
    "2",
    [
     "Доказанное отсутствие демиелинизации",
     "Proven absence of demyelination",
     "Демиелинизацияның жоқтығы дәлелденген"
    ],
    [
     "Проверьте вывод: Белое вещество было изменено.",
     "Check the inference: White matter was abnormal.",
     "Қорытындыны тексеріңіз: Ақ зат өзгерген."
    ],
    [
     "Белое вещество было изменено.",
     "White matter was abnormal.",
     "Ақ зат өзгерген."
    ]
   ],
   [
    "3",
    [
     "Прямой результат генетического анализа",
     "A direct genetic result",
     "Тікелей генетикалық нәтиже"
    ],
    [
     "Проверьте вывод: МРТ не определяет генотип.",
     "Check the inference: MRI does not determine genotype.",
     "Қорытындыны тексеріңіз: МРТ генотипті анықтамайды."
    ],
    [
     "МРТ не определяет генотип.",
     "MRI does not determine genotype.",
     "МРТ генотипті анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 2,
  "title": [
   "Три проверки",
   "Three confirmations",
   "Үш растау"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Активность ARSA снижена, сульфатиды мочи повышены, найден гомозиготный патогенный вариант ARSA.",
   "Low ARSA activity, elevated urinary sulfatides and a homozygous pathogenic ARSA variant were reported.",
   "ARSA белсенділігі төмен, зәр сульфатидтері жоғары, гомозиготалы патогендік ARSA нұсқасы табылған."
  ],
  "task": [
   "Какой механизм согласуется с тремя результатами?",
   "Which mechanism fits the three findings?",
   "Үш нәтижеге қай механизм сай?"
  ],
  "mechanism": [
   "Дефицит арилсульфатазы A нарушает распад сульфатидов, в том числе важных для миелина.",
   "Arylsulfatase A deficiency impairs sulfatide breakdown, including lipids important to myelin.",
   "Арилсульфатаза A тапшылығы миелинге маңызды сульфатидтердің ыдырауын бұзады."
  ],
  "options": [
   [
    "1",
    [
     "Только обратимое подавление настроения",
     "Only reversible low mood",
     "Тек қайтымды төмен көңіл күй"
    ],
    [
     "Проверьте вывод: Эта версия не объясняет биохимию.",
     "Check the inference: That cannot explain the biochemistry.",
     "Қорытындыны тексеріңіз: Бұл биохимияны түсіндірмейді."
    ],
    [
     "Эта версия не объясняет биохимию.",
     "That cannot explain the biochemistry.",
     "Бұл биохимияны түсіндірмейді."
    ]
   ],
   [
    "2",
    [
     "Дефицит нейромедиатора, измеренный МРТ",
     "Transmitter deficiency measured by MRI",
     "МРТ өлшеген медиатор тапшылығы"
    ],
    [
     "Проверьте вывод: Измерены фермент и сульфатиды, не медиатор.",
     "Check the inference: The measured variables were enzyme and sulfatides.",
     "Қорытындыны тексеріңіз: Фермент пен сульфатид өлшенді, медиатор емес."
    ],
    [
     "Измерены фермент и сульфатиды, не медиатор.",
     "The measured variables were enzyme and sulfatides.",
     "Фермент пен сульфатид өлшенді, медиатор емес."
    ]
   ],
   [
    "3",
    [
     "Нарушение лизосомного обмена сульфатидов",
     "Disrupted lysosomal sulfatide metabolism",
     "Сульфатидтердің лизосомалық алмасу бұзылысы"
    ],
    [
     "В карте отмечено: Фермент, субстрат и генетика сходятся.",
     "Chart observation: Enzyme, substrate and genotype converge.",
     "Картадағы бақылау: Фермент, субстрат және генотип сәйкес."
    ],
    [
     "Фермент, субстрат и генетика сходятся.",
     "Enzyme, substrate and genotype converge.",
     "Фермент, субстрат және генотип сәйкес."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 1,
  "title": [
   "Без стигмы",
   "Avoiding stigma",
   "Стигмасыз түсіндіру"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Один случай связал позднее выявление с неполным ранним анамнезом и сходством с психическими симптомами.",
   "This case links late recognition with incomplete early history and overlap with psychiatric features.",
   "Бұл жағдай кеш танылуды бастапқы анамнез толық еместігі және психикалық белгілермен ұқсастығымен байланыстырды."
  ],
  "task": [
   "Какой вывод не выходит за пределы случая?",
   "Which inference stays within this case?",
   "Қай қорытынды жағдай шегінен шықпайды?"
  ],
  "mechanism": [
   "Дифференциация требует нескольких независимых данных, не обесценивая психологические жалобы.",
   "Differential reasoning requires convergent evidence without dismissing psychological symptoms.",
   "Ажырату психологиялық шағымды жоққа шығармай, бірнеше тәуелсіз деректі қажет етеді."
  ],
  "options": [
   [
    "1",
    [
     "Любая депрессия указывает на эту болезнь",
     "Any depression indicates this disease",
     "Кез келген депрессия осы ауруды көрсетеді"
    ],
    [
     "Проверьте вывод: Нет такой специфичности.",
     "Check the inference: There is no such specificity.",
     "Қорытындыны тексеріңіз: Мұндай ерекшелік жоқ."
    ],
    [
     "Нет такой специфичности.",
     "There is no such specificity.",
     "Мұндай ерекшелік жоқ."
    ]
   ],
   [
    "2",
    [
     "У этой пациентки уточнение изменило диагностическую картину",
     "In this patient the workup changed the diagnostic picture",
     "Осы пациентте толық тексеру диагностиканы өзгертті"
    ],
    [
     "В карте отмечено: Это вывод об одной документированной истории.",
     "Chart observation: This conclusion concerns one documented case.",
     "Картадағы бақылау: Бұл бір құжатталған оқиғаға қатысты."
    ],
    [
     "Это вывод об одной документированной истории.",
     "This conclusion concerns one documented case.",
     "Бұл бір құжатталған оқиғаға қатысты."
    ]
   ],
   [
    "3",
    [
     "Психологические симптомы не заслуживают внимания",
     "Psychological symptoms are irrelevant",
     "Психологиялық белгіге көңіл бөлу қажет емес"
    ],
    [
     "Проверьте вывод: Это важная часть исходной картины.",
     "Check the inference: They were part of the original presentation.",
     "Қорытындыны тексеріңіз: Олар бастапқы көріністің бөлігі."
    ],
    [
     "Это важная часть исходной картины.",
     "They were part of the original presentation.",
     "Олар бастапқы көріністің бөлігі."
    ]
   ]
  ]
 }
] as const;
export function m3R51(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m3R51Id,moduleId:3,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"published-case",documented:metadata.documented.map(copy),adaptationNote:copy(metadata.adapt),citations:[{title:"Metelmann et al. Psychological Framing of Illness: Early Family Trauma and Diagnostic Delay in Adult-Onset Metachromatic Leukodystrophy.",href:"https://pubmed.ncbi.nlm.nih.gov/41293478/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R51Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
