import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m25R51Id = "vp42plus-m25-03";
const meta = {
 "title": [
  "Различить положение линии",
  "Judging the position of a line",
  "Сызық орнын ажырату"
 ],
 "opening": [
  "У 31-летней женщины с детства левый глаз передаёт менее чёткое изображение. Даже с коррекцией она неточно совмещает мелкие отметки.",
  "A fictional 31-year-old woman with longstanding left amblyopia still misaligns small marks even with optical correction.",
  "Ойдан шығарылған 31 жастағы әйелдің сол көзі бала кезінен көмескі көреді. Оптикалық түзетумен де ұсақ белгілерді дәл келтіре алмайды."
 ],
 "profile": [
  "Вымышленная пациентка, 31 год",
  "Fictional 31-year-old woman",
  "Ойдан шығарылған 31 жастағы әйел"
 ],
 "summary": [
  "У взрослого зрительная практика может изменить порог конкретной перцептивной задачи; перенос на другую ориентацию или глаз требует отдельной оценки.",
  "Visual practice in adults can change a specific perceptual threshold; transfer across orientation or eye should be tested separately.",
  "Ересекте көру жаттығуы нақты қабылдау табалдырығын өзгерте алады; басқа бағытқа не көзге берілу бөлек тексеріледі."
 ],
 "documented": [],
 "adaptation": [
  "Вымышленная история. Данные обследования созданы только для обучения.",
  "Fictional patient history. The examination findings are illustrative.",
  "Ойдан шығарылған пациент оқиғасы. Тексеру нәтижелері тек оқу үшін құрастырылған."
 ],
 "note": [
  "Клинический разбор, не рекомендация для лечения.",
  "Educational clinical reasoning, not treatment advice.",
  "Оқу мақсатындағы клиникалық талдау; емдеу жөніндегі кеңес емес."
 ],
 "hint": [
  "Сопоставьте жалобу с результатом этого обследования.",
  "Compare the complaint with this examination result.",
  "Шағымды осы тексеру нәтижесімен салыстырыңыз."
 ],
 "citation": "Li and Levi (2004), Characterizing the mechanisms of improvement for position discrimination in adult amblyopia. DOI 10.1167/4.6.7",
 "href": "https://pubmed.ncbi.nlm.nih.gov/15330715/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Функциональная трудность",
   "Functional difficulty",
   "Күнделікті қиындық"
  ],
  "situation": [
   "Пациентка описывает ошибки при совмещении близких меток.",
   "She describes errors aligning nearby marks.",
   "Пациент жақын таңбаларды түзу келтірудегі қатені сипаттайды."
  ],
  "newData": [
   "Очки обновлены; сравнение двух глаз всё ещё даёт различие.",
   "Optical correction is up to date, but performance still differs between eyes.",
   "Көзілдірік түзетілген, бірақ екі көздің нәтижесі әлі әртүрлі."
  ],
  "task": [
   "Какое разделение необходимо перед тренировкой?",
   "What distinction matters before practice?",
   "Жаттығуға дейін нені ажырату маңызды?"
  ],
  "mechanism": [
   "Ясность оптического изображения и точность позиционного решения нельзя считать одной величиной.",
   "Optical clarity and precision of spatial judgment are not the same measure.",
   "Оптикалық айқындық пен кеңістіктік шешімнің дәлдігі бір өлшем емес."
  ],
  "options": [
   [
    "a",
    [
     "Оптическая коррекция и позиционный порог",
     "Optical correction and positional threshold",
     "Оптикалық түзету және орын табалдырығы"
    ],
    [
     "Очки обновлены; сравнение двух глаз всё ещё даёт различие.",
     "Optical correction is up to date, but performance still differs between eyes.",
     "Көзілдірік түзетілген, бірақ екі көздің нәтижесі әлі әртүрлі."
    ],
    [
     "Ясность оптического изображения и точность позиционного решения нельзя считать одной величиной.",
     "Optical clarity and precision of spatial judgment are not the same measure.",
     "Оптикалық айқындық пен кеңістіктік шешімнің дәлдігі бір өлшем емес."
    ]
   ],
   [
    "b",
    [
     "Только цвет оправы и положение отметок",
     "Frame color and mark location only",
     "Тек жақтау түсі мен белгі орны"
    ],
    [
     "Цвет оправы не оценивает точность зрения.",
     "Frame color does not measure visual precision.",
     "Жақтау түсі көру дәлдігін өлшемейді."
    ],
    [
     "Что отличает этот вариант: Цвет оправы не оценивает точность зрения.",
     "What distinguishes this choice: Frame color does not measure visual precision.",
     "Бұл нұсқаның айырмасы: Жақтау түсі көру дәлдігін өлшемейді."
    ]
   ],
   [
    "c",
    [
     "Один общий балл без указания глаза",
     "A single pooled score without eye identity",
     "Көзді көрсетпейтін бір ортақ балл"
    ],
    [
     "Так будет потерян межглазный контраст.",
     "That loses the difference between eyes.",
     "Бұлай көздер айырмасы жоғалады."
    ],
    [
     "Что отличает этот вариант: Так будет потерян межглазный контраст.",
     "What distinguishes this choice: That loses the difference between eyes.",
     "Бұл нұсқаның айырмасы: Бұлай көздер айырмасы жоғалады."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Начальные пороги",
   "Initial thresholds",
   "Бастапқы табалдырықтар"
  ],
  "situation": [
   "На малых экранах предъявили вертикальные метки одним глазом.",
   "Vertical marks were shown to one eye at a time.",
   "Тік таңбалар бір көзден кезекпен көрсетілді."
  ],
  "newData": [
   "Левому глазу требуется большее смещение, чтобы заметить несовпадение.",
   "The left eye needs a larger offset to detect misalignment.",
   "Сол көз сәйкессіздікті сезу үшін үлкен ығысуды қажет етеді."
  ],
  "task": [
   "Как читать более высокий порог?",
   "How should the larger threshold be interpreted?",
   "Жоғары табалдырық нені білдіреді?"
  ],
  "mechanism": [
   "Если необходим больший сдвиг, точность различения меньших смещений хуже.",
   "Needing a larger offset indicates lower precision for small displacements.",
   "Үлкен ығысу керек болса, шағын ығысулар нашар ажыратылады."
  ],
  "options": [
   [
    "b",
    [
     "Левый глаз лучше различает малые смещения",
     "The left eye detects smaller offsets better",
     "Сол көз кіші ығысуды жақсырақ көреді"
    ],
    [
     "Малый сдвиг как раз чаще не замечен.",
     "Small offsets were more often missed.",
     "Кіші ығысулар жиі байқалмай қалды."
    ],
    [
     "Что отличает этот вариант: Малый сдвиг как раз чаще не замечен.",
     "What distinguishes this choice: Small offsets were more often missed.",
     "Бұл нұсқаның айырмасы: Кіші ығысулар жиі байқалмай қалды."
    ]
   ],
   [
    "c",
    [
     "Порог измеряет цветоощущение",
     "The threshold measures color vision",
     "Табалдырық түс сезуді өлшейді"
    ],
    [
     "Цвет в этой задаче не сравнивали.",
     "The task does not compare colors.",
     "Сынама түстерді салыстырмайды."
    ],
    [
     "Что отличает этот вариант: Цвет в этой задаче не сравнивали.",
     "What distinguishes this choice: The task does not compare colors.",
     "Бұл нұсқаның айырмасы: Сынама түстерді салыстырмайды."
    ]
   ],
   [
    "a",
    [
     "Левый глаз хуже различает малые смещения",
     "The left eye resolves small offsets less accurately",
     "Сол көз шағын ығысуды нашар ажыратады"
    ],
    [
     "Левому глазу требуется большее смещение, чтобы заметить несовпадение.",
     "The left eye needs a larger offset to detect misalignment.",
     "Сол көз сәйкессіздікті сезу үшін үлкен ығысуды қажет етеді."
    ],
    [
     "Если необходим больший сдвиг, точность различения меньших смещений хуже.",
     "Needing a larger offset indicates lower precision for small displacements.",
     "Үлкен ығысу керек болса, шағын ығысулар нашар ажыратылады."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "local",
  "title": [
   "Повторная проба",
   "Repeated assessment",
   "Қайталама сынама"
  ],
  "situation": [
   "На серии занятий использовали вертикальные метки для левого глаза.",
   "Practice employed vertical marks viewed with the left eye.",
   "Жаттығуда сол көзге тік таңбалар қолданылды."
  ],
  "newData": [
   "В той же конфигурации после практики порог смещения уменьшился.",
   "After practice, the offset threshold fell in the same configuration.",
   "Жаттығудан кейін сол конфигурацияда ығысу табалдырығы төмендеді."
  ],
  "task": [
   "На что указывает такой сдвиг порога?",
   "What does this threshold change indicate?",
   "Табалдырықтың бұл өзгерісі нені көрсетеді?"
  ],
  "mechanism": [
   "Для распознавания теперь достаточно меньшего смещения, что совместимо с перцептивным научением.",
   "A smaller shift now suffices, consistent with perceptual learning.",
   "Енді кішірек ығысу жеткілікті, бұл перцептивтік үйренуге сай."
  ],
  "options": [
   [
    "b",
    [
     "Эффект обязательно распространился на любой рисунок",
     "The gain necessarily extends to every pattern",
     "Өзгеріс кез келген бейнеге міндетті түрде таралды"
    ],
    [
     "Пока проверена только одна конфигурация.",
     "Only one configuration has been tested.",
     "Әзірше бір конфигурация ғана тексерілді."
    ],
    [
     "Что отличает этот вариант: Пока проверена только одна конфигурация.",
     "What distinguishes this choice: Only one configuration has been tested.",
     "Бұл нұсқаның айырмасы: Әзірше бір конфигурация ғана тексерілді."
    ]
   ],
   [
    "a",
    [
     "Повысилась точность натренированного различения",
     "Trained discrimination became more precise",
     "Үйретілген ажыратудың дәлдігі артты"
    ],
    [
     "В той же конфигурации после практики порог смещения уменьшился.",
     "After practice, the offset threshold fell in the same configuration.",
     "Жаттығудан кейін сол конфигурацияда ығысу табалдырығы төмендеді."
    ],
    [
     "Для распознавания теперь достаточно меньшего смещения, что совместимо с перцептивным научением.",
     "A smaller shift now suffices, consistent with perceptual learning.",
     "Енді кішірек ығысу жеткілікті, бұл перцептивтік үйренуге сай."
    ]
   ],
   [
    "c",
    [
     "Полностью восстановилась бинокулярная ориентация",
     "Binocular orientation fully recovered",
     "Екі көзбен бағдарлану толық қалпына келді"
    ],
    [
     "Проба была монокулярной.",
     "The test was monocular.",
     "Сынама бір көзбен жасалған."
    ],
    [
     "Что отличает этот вариант: Проба была монокулярной.",
     "What distinguishes this choice: The test was monocular.",
     "Бұл нұсқаның айырмасы: Сынама бір көзбен жасалған."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Проверка ориентации",
   "Testing another orientation",
   "Басқа бағытты тексеру"
  ],
  "situation": [
   "Тот же глаз проверили на горизонтально повёрнутом стимуле.",
   "The same eye is tested with rotated, horizontal marks.",
   "Сол көз көлденең бұрылған таңбамен тексерілді."
  ],
  "newData": [
   "Точность вертикального шаблона выросла сильнее, чем горизонтального.",
   "The vertical pattern improved more than the horizontal one.",
   "Тік үлгідегі дәлдік көлденең үлгіден көбірек жақсарды."
  ],
  "task": [
   "Что показывает проверка переноса?",
   "What does this transfer test show?",
   "Берілуді тексеру нені көрсетті?"
  ],
  "mechanism": [
   "Неодинаковый выигрыш показывает зависимость от признака, присутствовавшего в тренировке.",
   "Unequal gains indicate dependence on a practiced stimulus feature.",
   "Әртүрлі пайда үйретілген белгіге тәуелділікті көрсетеді."
  ],
  "options": [
   [
    "c",
    [
     "Горизонтальная проба была сложнее из-за нового глаза",
     "A different eye made the horizontal test harder",
     "Көлденең сынама басқа көзге байланысты қиын"
    ],
    [
     "Использовали тот же глаз.",
     "The same eye was used.",
     "Сол көз қолданылды."
    ],
    [
     "Что отличает этот вариант: Использовали тот же глаз.",
     "What distinguishes this choice: The same eye was used.",
     "Бұл нұсқаның айырмасы: Сол көз қолданылды."
    ]
   ],
   [
    "b",
    [
     "Ориентация совершенно не влияет на эффект",
     "Orientation has no effect on the gain",
     "Бағыт әсерді мүлде өзгертпейді"
    ],
    [
     "Выигрыш различался между двумя положениями.",
     "Gains differed between orientations.",
     "Екі бағыттағы пайда әртүрлі."
    ],
    [
     "Что отличает этот вариант: Выигрыш различался между двумя положениями.",
     "What distinguishes this choice: Gains differed between orientations.",
     "Бұл нұсқаның айырмасы: Екі бағыттағы пайда әртүрлі."
    ]
   ],
   [
    "a",
    [
     "Улучшение частично специфично для ориентации",
     "The gain is partly orientation specific",
     "Жақсару ішінара бағытқа тән"
    ],
    [
     "Точность вертикального шаблона выросла сильнее, чем горизонтального.",
     "The vertical pattern improved more than the horizontal one.",
     "Тік үлгідегі дәлдік көлденең үлгіден көбірек жақсарды."
    ],
    [
     "Неодинаковый выигрыш показывает зависимость от признака, присутствовавшего в тренировке.",
     "Unequal gains indicate dependence on a practiced stimulus feature.",
     "Әртүрлі пайда үйретілген белгіге тәуелділікті көрсетеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Межглазный перенос",
   "Transfer between eyes",
   "Көздер арасындағы берілу"
  ],
  "situation": [
   "В контрольной пробе правый глаз видит тот же вертикальный шаблон.",
   "The right eye sees the same vertical pattern in a control run.",
   "Бақылауда оң көз сол тік үлгіні көреді."
  ],
  "newData": [
   "Порог правого глаза почти не меняется.",
   "Right-eye threshold changes little.",
   "Оң көз табалдырығы аз өзгереді."
  ],
  "task": [
   "Какой предел показывает эта находка?",
   "What limit does this finding show?",
   "Бұл дерек қандай шектеу көрсетеді?"
  ],
  "mechanism": [
   "Если нет сопоставимого изменения в другом глазу, перенос не следует предполагать без измерений.",
   "Without comparable change in the other eye, interocular transfer cannot be assumed.",
   "Басқа көзде сондай өзгеріс болмаса, көздер арасындағы берілуді өлшемсіз болжауға болмайды."
  ],
  "options": [
   [
    "a",
    [
     "Межглазный перенос здесь ограничен",
     "Interocular transfer is limited here",
     "Бұл жағдайда көздер арасындағы берілу шектеулі"
    ],
    [
     "Порог правого глаза почти не меняется.",
     "Right-eye threshold changes little.",
     "Оң көз табалдырығы аз өзгереді."
    ],
    [
     "Если нет сопоставимого изменения в другом глазу, перенос не следует предполагать без измерений.",
     "Without comparable change in the other eye, interocular transfer cannot be assumed.",
     "Басқа көзде сондай өзгеріс болмаса, көздер арасындағы берілуді өлшемсіз болжауға болмайды."
    ]
   ],
   [
    "c",
    [
     "Из этого известна точная перестройка зрительной коры",
     "This reveals the exact cortical reorganization",
     "Бұл көру қыртысының нақты қайта құрылуын көрсетеді"
    ],
    [
     "Поведенческий порог не изображает схему нейронов напрямую.",
     "A behavioral threshold does not map neurons directly.",
     "Мінездік табалдырық нейрон картасын тікелей көрсетпейді."
    ],
    [
     "Что отличает этот вариант: Поведенческий порог не изображает схему нейронов напрямую.",
     "What distinguishes this choice: A behavioral threshold does not map neurons directly.",
     "Бұл нұсқаның айырмасы: Мінездік табалдырық нейрон картасын тікелей көрсетпейді."
    ]
   ],
   [
    "b",
    [
     "Улучшение одинаково для обоих глаз",
     "Both eyes benefit equally",
     "Екі көз де бірдей жақсарды"
    ],
    [
     "Результат правого глаза почти стабильный.",
     "The right-eye result is nearly unchanged.",
     "Оң көз нәтижесі шамамен тұрақты."
    ],
    [
     "Что отличает этот вариант: Результат правого глаза почти стабильный.",
     "What distinguishes this choice: The right-eye result is nearly unchanged.",
     "Бұл нұсқаның айырмасы: Оң көз нәтижесі шамамен тұрақты."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "synthesis",
  "title": [
   "Что переносить в практику",
   "What can be generalized",
   "Нені жалпылауға болады?"
  ],
  "situation": [
   "Другие показатели зрения не пересчитывают по одной кривой.",
   "Other visual outcomes are not inferred from one curve.",
   "Басқа көру нәтижелері бір қисықпен есептелмейді."
  ],
  "newData": [
   "Снижение порога получено при контроле глаза и ориентации.",
   "The lower threshold was measured with eye and orientation controlled.",
   "Төмен табалдырық көз бен бағыт бақыланғанда өлшенді."
  ],
  "task": [
   "Какую пользу и границу можно согласовать?",
   "Which benefit and limitation both fit?",
   "Қандай пайда мен шектеу бірге сәйкес келеді?"
  ],
  "mechanism": [
   "Перцептивная пластичность взрослых возможна, но бытовой эффект и общая острота зрения нуждаются в отдельных пробах.",
   "Adult perceptual plasticity is possible, but daily performance and general acuity require separate tests.",
   "Ересектерде перцептивтік икемділік мүмкін, бірақ тұрмыс нәтижесі мен жалпы көру өткірлігі бөлек тексеріледі."
  ],
  "options": [
   [
    "c",
    [
     "У взрослых позиционное научение невозможно",
     "Adults cannot learn position discrimination",
     "Ересекте орынды ажыратуды үйрену мүмкін емес"
    ],
    [
     "Натренированный порог снизился.",
     "The trained threshold improved.",
     "Үйретілген табалдырық жақсарды."
    ],
    [
     "Что отличает этот вариант: Натренированный порог снизился.",
     "What distinguishes this choice: The trained threshold improved.",
     "Бұл нұсқаның айырмасы: Үйретілген табалдырық жақсарды."
    ]
   ],
   [
    "a",
    [
     "Обнаружено специфическое обучение; общий эффект не доказан",
     "Specific learning was seen; general gains were not established",
     "Арнайы үйрену байқалды; жалпы әсер дәлелденбеді"
    ],
    [
     "Снижение порога получено при контроле глаза и ориентации.",
     "The lower threshold was measured with eye and orientation controlled.",
     "Төмен табалдырық көз бен бағыт бақыланғанда өлшенді."
    ],
    [
     "Перцептивная пластичность взрослых возможна, но бытовой эффект и общая острота зрения нуждаются в отдельных пробах.",
     "Adult perceptual plasticity is possible, but daily performance and general acuity require separate tests.",
     "Ересектерде перцептивтік икемділік мүмкін, бірақ тұрмыс нәтижесі мен жалпы көру өткірлігі бөлек тексеріледі."
    ]
   ],
   [
    "b",
    [
     "Тренировка восстановила всю зрительную систему",
     "Practice restored the entire visual system",
     "Жаттығу бүкіл көру жүйесін қалпына келтірді"
    ],
    [
     "Вывод шире, чем набор измерений.",
     "That claim exceeds the tests performed.",
     "Бұл тұжырым өлшемдерден кең."
    ],
    [
     "Что отличает этот вариант: Вывод шире, чем набор измерений.",
     "What distinguishes this choice: That claim exceeds the tests performed.",
     "Бұл нұсқаның айырмасы: Бұл тұжырым өлшемдерден кең."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m25R51(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m25R51Id,moduleId:25,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-25-"+m25R51Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
