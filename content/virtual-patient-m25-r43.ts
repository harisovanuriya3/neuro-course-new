import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m25R43Id = "vp42plus-m25-01";
const meta = {
 "title": [
  "Клавиша и пуговица",
  "A key and a button",
  "Перне мен түйме"
 ],
 "opening": [
  "После инсульта 59-летней женщине трудно управлять пальцами правой руки. В центре реабилитации проверяют, что именно изменилось после тренировки.",
  "After a stroke, a fictional 59-year-old woman struggles to control her right fingers. The rehabilitation team checks what changed after practice.",
  "Инсульттен кейін ойдан шығарылған 59 жастағы әйелдің оң саусақтарын басқаруы қиындады. Оңалту тобы жаттығудан кейін не өзгергенін тексереді."
 ],
 "profile": [
  "Вымышленная пациентка, 59 лет",
  "Fictional 59-year-old woman",
  "Ойдан шығарылған 59 жастағы әйел"
 ],
 "summary": [
  "Улучшение тренированного движения, перенос на новую бытовую задачу и изменения мозговой активности не измеряют одно и то же.",
  "Improvement on a trained movement, transfer to daily tasks, and changes in brain signals measure different things.",
  "Үйретілген қимылдың жақсаруы, тұрмыстық тапсырмаға берілуі және ми белсенділігінің өзгерісі бір нәрсені өлшемейді."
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
 "citation": "Altenmüller et al. (2009), Neural reorganization underlies improvement in stroke-induced motor dysfunction by music-supported therapy. DOI 10.1111/j.1749-6632.2009.04580.x",
 "href": "https://pubmed.ncbi.nlm.nih.gov/19673814/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Цель пациентки",
   "The patient's goal",
   "Пациенттің мақсаты"
  ],
  "situation": [
   "На приёме пациентка называет конкретную бытовую трудность.",
   "At review she names a specific everyday difficulty.",
   "Қабылдауда пациент күнделікті нақты қиындықты атады."
  ],
  "newData": [
   "Одежду трудно застёгивать правой рукой, хотя крупный предмет ладонь удерживает.",
   "She struggles with buttons on the right, although she can hold a large object.",
   "Оң қолымен түйме салу қиын, бірақ алақанымен ірі зат ұстай алады."
  ],
  "task": [
   "Как сделать цель измеряемой?",
   "How can that goal be made measurable?",
   "Мақсатты қалай өлшенетін етуге болады?"
  ],
  "mechanism": [
   "Точный захват и удержание большой вещи требуют разных степеней раздельного управления пальцами.",
   "Pinch precision and large-object holding require different degrees of independent finger control.",
   "Дәл шымшу мен ірі затты ұстау саусақтардың бөлек басқарылуының әр деңгейін қажет етеді."
  ],
  "options": [
   [
    "a",
    [
     "Измерять точность, время и ошибки при застёгивании",
     "Measure speed, accuracy and errors in buttoning",
     "Түйме салудағы жылдамдықты, дәлдік пен қатені өлшеу"
    ],
    [
     "Одежду трудно застёгивать правой рукой, хотя крупный предмет ладонь удерживает.",
     "She struggles with buttons on the right, although she can hold a large object.",
     "Оң қолымен түйме салу қиын, бірақ алақанымен ірі зат ұстай алады."
    ],
    [
     "Точный захват и удержание большой вещи требуют разных степеней раздельного управления пальцами.",
     "Pinch precision and large-object holding require different degrees of independent finger control.",
     "Дәл шымшу мен ірі затты ұстау саусақтардың бөлек басқарылуының әр деңгейін қажет етеді."
    ]
   ],
   [
    "c",
    [
     "Заменить наблюдение снимком покоя",
     "Replace behavioral observation with resting imaging",
     "Қимылды бақылауды тыныштықтағы суретпен алмастыру"
    ],
    [
     "Снимок не показывает успешность застёгивания.",
     "The image does not show buttoning performance.",
     "Сурет түйменің салынғанын көрсетпейді."
    ],
    [
     "Что отличает этот вариант: Снимок не показывает успешность застёгивания.",
     "What distinguishes this choice: The image does not show buttoning performance.",
     "Бұл нұсқаның айырмасы: Сурет түйменің салынғанын көрсетпейді."
    ]
   ],
   [
    "b",
    [
     "Достаточно отметить удержание большого предмета",
     "Just record large-object holding",
     "Ірі затты ұстай алғанын ғана жазу"
    ],
    [
     "Оно не проверяет точный захват пальцами.",
     "It does not test fine finger pinch.",
     "Бұл саусақпен дәл қысып ұстауды тексермейді."
    ],
    [
     "Что отличает этот вариант: Оно не проверяет точный захват пальцами.",
     "What distinguishes this choice: It does not test fine finger pinch.",
     "Бұл нұсқаның айырмасы: Бұл саусақпен дәл қысып ұстауды тексермейді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Тренируемое действие",
   "The practiced action",
   "Үйретілген қимыл"
  ],
  "situation": [
   "При нажатии на клавишу появляется короткий нейтральный сигнал.",
   "Each press gives a brief neutral auditory cue.",
   "Пернені басқанда қысқа бейтарап дыбыс шығады."
  ],
  "newData": [
   "За занятиями доля верных нажатий пальцем выросла при неизменной скорости показа.",
   "Correct presses increased across sessions at the same presentation speed.",
   "Көрсету жылдамдығы өзгермей, сабақтарда дұрыс басулар көбейді."
  ],
  "task": [
   "Какой результат установлен первым?",
   "Which outcome has been demonstrated first?",
   "Алдымен қандай нәтиже анықталды?"
  ],
  "mechanism": [
   "Улучшение на том же наборе движений говорит о росте выполнения тренированного действия.",
   "Better performance on the same movements indicates improvement of the trained task.",
   "Сол қимылдардың жақсы орындалуы үйретілген тапсырманың жақсарғанын көрсетеді."
  ],
  "options": [
   [
    "c",
    [
     "Доказано анатомическое восстановление очага",
     "Anatomical repair of the lesion is proven",
     "Ошақ анатомиялық тұрғыда түзелгені дәлелденді"
    ],
    [
     "Точность работы пальца не измеряет ткань очага.",
     "Finger performance does not measure the damaged tissue.",
     "Саусақ жұмысы ошақ тінін өлшемейді."
    ],
    [
     "Что отличает этот вариант: Точность работы пальца не измеряет ткань очага.",
     "What distinguishes this choice: Finger performance does not measure the damaged tissue.",
     "Бұл нұсқаның айырмасы: Саусақ жұмысы ошақ тінін өлшемейді."
    ]
   ],
   [
    "a",
    [
     "Более точное выполнение знакомых нажатий",
     "More accurate performance of familiar presses",
     "Таныс басулар дәлірек орындалды"
    ],
    [
     "За занятиями доля верных нажатий пальцем выросла при неизменной скорости показа.",
     "Correct presses increased across sessions at the same presentation speed.",
     "Көрсету жылдамдығы өзгермей, сабақтарда дұрыс басулар көбейді."
    ],
    [
     "Улучшение на том же наборе движений говорит о росте выполнения тренированного действия.",
     "Better performance on the same movements indicates improvement of the trained task.",
     "Сол қимылдардың жақсы орындалуы үйретілген тапсырманың жақсарғанын көрсетеді."
    ]
   ],
   [
    "b",
    [
     "Восстановление всех навыков руки",
     "Restoration of all hand skills",
     "Қолдың барлық дағдысы қалпына келді"
    ],
    [
     "Таблица описывает только одну тренировочную задачу.",
     "The record covers a single practiced task.",
     "Карта бір жаттығу тапсырмасын ғана қамтиды."
    ],
    [
     "Что отличает этот вариант: Таблица описывает только одну тренировочную задачу.",
     "What distinguishes this choice: The record covers a single practiced task.",
     "Бұл нұсқаның айырмасы: Карта бір жаттығу тапсырмасын ғана қамтиды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "local",
  "title": [
   "Контроль одинакового темпа",
   "Keeping the comparison at the same pace",
   "Бірдей қарқындағы бақылау"
  ],
  "situation": [
   "Сотрудник повторил задачу в одинаковом темпе до и после.",
   "The team repeated the task at the same pace before and after.",
   "Топ тапсырманы дейін және кейін бірдей қарқынмен қайталады."
  ],
  "newData": [
   "После практики меньше ошибочных попаданий в соседнюю клавишу.",
   "After practice, fewer presses hit a neighboring key.",
   "Жаттығудан кейін көрші пернені қате басу азайды."
  ],
  "task": [
   "Как это ограничивает объяснение наблюдения?",
   "What explanation does this comparison make less plausible?",
   "Бұл салыстыру қай түсіндіруді әлсіретеді?"
  ],
  "mechanism": [
   "При постоянном темпе уменьшение ошибок не объясняется простым замедлением исполнения.",
   "At fixed pace, reduced errors cannot be explained simply by slowing down.",
   "Қарқын тұрақты болса, қатенің азаюын жай баяулаумен түсіндіру қиын."
  ],
  "options": [
   [
    "a",
    [
     "Замедление ради уменьшения ошибок недостаточно",
     "Simple slowing is insufficient as an explanation",
     "Қатені азайту үшін баяулау жалғыз түсіндіру емес"
    ],
    [
     "После практики меньше ошибочных попаданий в соседнюю клавишу.",
     "After practice, fewer presses hit a neighboring key.",
     "Жаттығудан кейін көрші пернені қате басу азайды."
    ],
    [
     "При постоянном темпе уменьшение ошибок не объясняется простым замедлением исполнения.",
     "At fixed pace, reduced errors cannot be explained simply by slowing down.",
     "Қарқын тұрақты болса, қатенің азаюын жай баяулаумен түсіндіру қиын."
    ]
   ],
   [
    "b",
    [
     "После задания движения обязательно стали медленнее",
     "Post-training movements necessarily became slower",
     "Жаттығудан кейін қимыл міндетті түрде баяулады"
    ],
    [
     "Заданный темп сохранялся.",
     "The imposed pace stayed the same.",
     "Белгіленген қарқын сақталды."
    ],
    [
     "Что отличает этот вариант: Заданный темп сохранялся.",
     "What distinguishes this choice: The imposed pace stayed the same.",
     "Бұл нұсқаның айырмасы: Белгіленген қарқын сақталды."
    ]
   ],
   [
    "c",
    [
     "Ошибки не учитывались",
     "Errors were not counted",
     "Қателер есептелмеді"
    ],
    [
     "Записаны ошибочные нажатия соседней клавиши.",
     "Strikes on the adjacent key were recorded.",
     "Көрші пернені қате басу тіркелді."
    ],
    [
     "Что отличает этот вариант: Записаны ошибочные нажатия соседней клавиши.",
     "What distinguishes this choice: Strikes on the adjacent key were recorded.",
     "Бұл нұсқаның айырмасы: Көрші пернені қате басу тіркелді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "compare",
  "title": [
   "Задача без клавиш",
   "A task without keys",
   "Пернесіз тапсырма"
  ],
  "situation": [
   "На осмотре взяли незнакомую рубашку с другим размером пуговиц.",
   "At review the team used an unfamiliar shirt with different buttons.",
   "Тексеруге түймесі басқа өлшемдегі бейтаныс көйлек алынды."
  ],
  "newData": [
   "Число застёгнутых пуговиц за одинаковое время не изменилось.",
   "The number of buttons fastened in a fixed time did not change.",
   "Бірдей уақытта салынған түйме саны өзгермеді."
  ],
  "task": [
   "Что можно сказать о переносе?",
   "What can be said about transfer?",
   "Дағдының берілуі туралы не айтуға болады?"
  ],
  "mechanism": [
   "Улучшение в тренировке не равнозначно улучшению в новой естественной задаче.",
   "Improvement during practice is not equivalent to improved performance on an untrained everyday task.",
   "Жаттығудағы жақсару үйретілмеген күнделікті тапсырманың жақсаруына тең емес."
  ],
  "options": [
   [
    "b",
    [
     "Улучшение было одинаковым в обеих задачах",
     "Both tasks improved equally",
     "Екі тапсырма бірдей жақсарды"
    ],
    [
     "Застёгивание не изменилось по выбранной мере.",
     "The measured buttoning outcome did not change.",
     "Өлшенген түйме салу нәтижесі өзгерген жоқ."
    ],
    [
     "Что отличает этот вариант: Застёгивание не изменилось по выбранной мере.",
     "What distinguishes this choice: The measured buttoning outcome did not change.",
     "Бұл нұсқаның айырмасы: Өлшенген түйме салу нәтижесі өзгерген жоқ."
    ]
   ],
   [
    "c",
    [
     "Перенос принципиально невозможен у всех пациентов",
     "Transfer never occurs in any patient",
     "Ешбір пациентте дағды берілмейді"
    ],
    [
     "Один результат не исключает другие задачи и сроки.",
     "One result cannot rule out transfer on other tasks or occasions.",
     "Бір нәтиже басқа тапсырма мен уақыттағы берілуді жоққа шығармайды."
    ],
    [
     "Что отличает этот вариант: Один результат не исключает другие задачи и сроки.",
     "What distinguishes this choice: One result cannot rule out transfer on other tasks or occasions.",
     "Бұл нұсқаның айырмасы: Бір нәтиже басқа тапсырма мен уақыттағы берілуді жоққа шығармайды."
    ]
   ],
   [
    "a",
    [
     "Перенос на застёгивание в этой пробе не показан",
     "Transfer to buttoning was not demonstrated here",
     "Бұл сынамада түйме салуға берілу көрсетілмеді"
    ],
    [
     "Число застёгнутых пуговиц за одинаковое время не изменилось.",
     "The number of buttons fastened in a fixed time did not change.",
     "Бірдей уақытта салынған түйме саны өзгермеді."
    ],
    [
     "Улучшение в тренировке не равнозначно улучшению в новой естественной задаче.",
     "Improvement during practice is not equivalent to improved performance on an untrained everyday task.",
     "Жаттығудағы жақсару үйретілмеген күнделікті тапсырманың жақсаруына тең емес."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Сигнал над моторной корой",
   "A motor cortical signal",
   "Қимыл қыртысы үстіндегі сигнал"
  ],
  "situation": [
   "ЭЭГ снята при движениях пальцем до и после обучения.",
   "EEG was collected during finger movements before and after training.",
   "ЭЭГ жаттығуға дейін және кейін саусақ қозғалысы кезінде жазылды."
  ],
  "newData": [
   "Бета-мощность перед нажатием после практики снизилась сильнее относительно покоя.",
   "After practice, pre-press beta power decreased more relative to rest.",
   "Жаттығудан кейін басар алдындағы бета қуаты тыныштыққа шаққанда көбірек төмендеді."
  ],
  "task": [
   "Как рассматривать изменение ЭЭГ?",
   "How should the EEG change be interpreted?",
   "ЭЭГ өзгерісін қалай түсіндіреміз?"
  ],
  "mechanism": [
   "Десинхронизация отражает изменение связанной с заданием активности; она не измеряет новые клетки или причинность.",
   "Desynchronization reflects altered task-related activity, not new cells or proof of causation.",
   "Десинхрондалу тапсырмамен байланысты белсенділіктің өзгеруін көрсетеді; жаңа жасушаны да, себепті де дәлелдемейді."
  ],
  "options": [
   [
    "b",
    [
     "Прямой подсчёт выросших нейронов",
     "A direct count of newly grown neurons",
     "Жаңадан өскен нейрондарды тікелей санау"
    ],
    [
     "Амплитуда ритма не даёт клеточного подсчёта.",
     "Rhythm amplitude is not a cell count.",
     "Ырғақ амплитудасы жасуша саны емес."
    ],
    [
     "Что отличает этот вариант: Амплитуда ритма не даёт клеточного подсчёта.",
     "What distinguishes this choice: Rhythm amplitude is not a cell count.",
     "Бұл нұсқаның айырмасы: Ырғақ амплитудасы жасуша саны емес."
    ]
   ],
   [
    "a",
    [
     "Физиологический коррелят выполнения задачи",
     "A physiological correlate of task performance",
     "Тапсырма орындаудың физиологиялық көрсеткіші"
    ],
    [
     "Бета-мощность перед нажатием после практики снизилась сильнее относительно покоя.",
     "After practice, pre-press beta power decreased more relative to rest.",
     "Жаттығудан кейін басар алдындағы бета қуаты тыныштыққа шаққанда көбірек төмендеді."
    ],
    [
     "Десинхронизация отражает изменение связанной с заданием активности; она не измеряет новые клетки или причинность.",
     "Desynchronization reflects altered task-related activity, not new cells or proof of causation.",
     "Десинхрондалу тапсырмамен байланысты белсенділіктің өзгеруін көрсетеді; жаңа жасушаны да, себепті де дәлелдемейді."
    ]
   ],
   [
    "c",
    [
     "Объективная запись застёгивания",
     "An objective recording of buttoning",
     "Түйме салудың объективті жазбасы"
    ],
    [
     "ЭЭГ записали при другом действии.",
     "EEG was recorded during a different action.",
     "ЭЭГ басқа әрекет кезінде тіркелді."
    ],
    [
     "Что отличает этот вариант: ЭЭГ записали при другом действии.",
     "What distinguishes this choice: EEG was recorded during a different action.",
     "Бұл нұсқаның айырмасы: ЭЭГ басқа әрекет кезінде тіркелді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "synthesis",
  "title": [
   "Сводка для пациентки",
   "The summary for the patient",
   "Пациентке арналған қорытынды"
  ],
  "situation": [
   "Три результата внесены в карту отдельно.",
   "Three outcomes are charted separately.",
   "Үш нәтиже картаға бөлек жазылды."
  ],
  "newData": [
   "Тренировка улучшилась, новая проба не изменилась, а связанный с нажатием ЭЭГ-сигнал изменился.",
   "Practice improved, the novel task did not, and the press-related EEG response changed.",
   "Үйретілген қимыл жақсарды, жаңа сынама өзгермеді, ал басумен байланысты ЭЭГ сигналы өзгерді."
  ],
  "task": [
   "Какое заключение выдерживает все три наблюдения?",
   "Which interpretation fits all three findings?",
   "Үш дерекке де қай қорытынды сай?"
  ],
  "mechanism": [
   "Клинически значимый перенос требует отдельной проверки, даже если поведение и мозговой сигнал в тренировке изменились.",
   "Clinically meaningful transfer needs independent measurement even when training behavior and brain signals change.",
   "Жаттығуда қимыл мен ми сигналы өзгерсе де, клиникалық маңызды берілуді бөлек тексеру қажет."
  ],
  "options": [
   [
    "c",
    [
     "Бытовое восстановление доказано только ЭЭГ",
     "Daily function improvement is proven by EEG alone",
     "Тұрмыстық жақсаруды тек ЭЭГ дәлелдеді"
    ],
    [
     "Бытовую функцию измеряет отдельная проба, не этот ЭЭГ-сигнал.",
     "The everyday task, not this EEG signal, measures buttoning ability.",
     "Түйме салуды ЭЭГ емес, бөлек тұрмыстық сынама өлшейді."
    ],
    [
     "Что отличает этот вариант: Бытовую функцию измеряет отдельная проба, не этот ЭЭГ-сигнал.",
     "What distinguishes this choice: The everyday task, not this EEG signal, measures buttoning ability.",
     "Бұл нұсқаның айырмасы: Түйме салуды ЭЭГ емес, бөлек тұрмыстық сынама өлшейді."
    ]
   ],
   [
    "b",
    [
     "Ни один показатель не изменился",
     "No outcome changed",
     "Ешбір көрсеткіш өзгерген жоқ"
    ],
    [
     "Изменились точность нажатия и ЭЭГ.",
     "Press accuracy and EEG both changed.",
     "Басу дәлдігі мен ЭЭГ өзгерді."
    ],
    [
     "Что отличает этот вариант: Изменились точность нажатия и ЭЭГ.",
     "What distinguishes this choice: Press accuracy and EEG both changed.",
     "Бұл нұсқаның айырмасы: Басу дәлдігі мен ЭЭГ өзгерді."
    ]
   ],
   [
    "a",
    [
     "Специфический эффект тренировки без показанного бытового переноса",
     "Task-specific gain without documented everyday transfer",
     "Тұрмысқа берілуі көрсетілмеген тапсырмалық жақсару"
    ],
    [
     "Тренировка улучшилась, новая проба не изменилась, а связанный с нажатием ЭЭГ-сигнал изменился.",
     "Practice improved, the novel task did not, and the press-related EEG response changed.",
     "Үйретілген қимыл жақсарды, жаңа сынама өзгермеді, ал басумен байланысты ЭЭГ сигналы өзгерді."
    ],
    [
     "Клинически значимый перенос требует отдельной проверки, даже если поведение и мозговой сигнал в тренировке изменились.",
     "Clinically meaningful transfer needs independent measurement even when training behavior and brain signals change.",
     "Жаттығуда қимыл мен ми сигналы өзгерсе де, клиникалық маңызды берілуді бөлек тексеру қажет."
    ]
   ]
  ],
  "correct": 2
 }
] as const;
export function m25R43(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m25R43Id,moduleId:25,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-25-"+m25R43Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
