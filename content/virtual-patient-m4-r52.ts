import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m4R52Id = "vp42plus-m04-05";
const meta = {
 "title": [
  "Эпизоды скованности у новорождённого",
  "Stiffening episodes in a newborn",
  "Жаңа туған сәбидің сіресу эпизодтары"
 ],
 "opening": [
  "Новорождённый несколько раз напрягает руку и туловище без видимой внешней причины. Врач сопоставляет наблюдения с видео-ЭЭГ.",
  "A fictional newborn has recurrent stiffening of an arm and the trunk without an obvious stimulus. The team reviews the events alongside video-EEG.",
  "Ойдан шығарылған жаңа туған сәби сыртқы себепсіз бірнеше рет қолы мен тұлғасын сірестірді. Дәрігер оқиғаларды бейне-ЭЭГ-мен салыстырады."
 ],
 "profile": [
  "Вымышленный новорождённый",
  "Fictional newborn",
  "Ойдан шығарылған жаңа туған сәби"
 ],
 "summary": [
  "Снижение тормозящего вклада KCNQ2-зависимого калиевого тока может повысить возбудимость; эпилептический паттерн требует отдельного подтверждения.",
  "Reduced outward KCNQ2-related potassium current can increase excitability; seizure identity requires independent evidence.",
  "KCNQ2-ге байланысты сыртқа бағытталған калий тогы азайса, қозғыштық артуы мүмкін; ұстама сипатына бөлек дәлел керек."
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
 "citation": "Weckhuysen et al. (2012), KCNQ2 encephalopathy: emerging phenotype of a neonatal epileptic encephalopathy. DOI 10.1002/ana.22644",
 "href": "https://pubmed.ncbi.nlm.nih.gov/22275249/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Наблюдение у кровати",
   "Bedside observation",
   "Төсек жанындағы бақылау"
  ],
  "situation": [
   "Сотрудник записал последовательность событий.",
   "Staff document the order of the events.",
   "Қызметкер оқиға ретін жазды."
  ],
  "newData": [
   "Скованность повторяется и не всегда следует за прикосновением или шумом.",
   "Stiffening recurs and does not consistently follow touch or noise.",
   "Сіресу қайталанады және үнемі жанасу не шудан кейін емес."
  ],
  "task": [
   "Какое объяснение пока требует проверки, а не утверждения?",
   "Which explanation should be tested rather than assumed?",
   "Қай түсіндірмені бекітпей, тексеру керек?"
  ],
  "mechanism": [
   "Внешний вид у новорождённого позволяет описать тонический феномен, но сам не доказывает или исключает приступ.",
   "Appearance describes a tonic event but neither proves nor excludes a seizure.",
   "Сыртқы көрініс тонустық оқиғаны сипаттайды, бірақ ұстаманы дәлелдемейді де, жоққа шығармайды."
  ],
  "options": [
   [
    "a",
    [
     "Связь эпизода с иктальной активностью",
     "An association with ictal activity",
     "Оқиғаның икталдық белсенділікпен байланысы"
    ],
    [
     "Скованность повторяется и не всегда следует за прикосновением или шумом.",
     "Stiffening recurs and does not consistently follow touch or noise.",
     "Сіресу қайталанады және үнемі жанасу не шудан кейін емес."
    ],
    [
     "Внешний вид у новорождённого позволяет описать тонический феномен, но сам не доказывает или исключает приступ.",
     "Appearance describes a tonic event but neither proves nor excludes a seizure.",
     "Сыртқы көрініс тонустық оқиғаны сипаттайды, бірақ ұстаманы дәлелдемейді де, жоққа шығармайды."
    ]
   ],
   [
    "c",
    [
     "Мышечная болезнь установлена по одной позе",
     "One posture proves muscle disease",
     "Бір дене қалпы бұлшықет ауруын дәлелдейді"
    ],
    [
     "Позу могут формировать разные механизмы.",
     "Several mechanisms can produce stiffening.",
     "Сіресу бірнеше механизмнен туындауы мүмкін."
    ],
    [
     "Что отличает этот вариант: Позу могут формировать разные механизмы.",
     "What distinguishes this choice: Several mechanisms can produce stiffening.",
     "Бұл нұсқаның айырмасы: Сіресу бірнеше механизмнен туындауы мүмкін."
    ]
   ],
   [
    "b",
    [
     "Нормальная реакция на звук уже доказана",
     "A normal startle to sound is already proven",
     "Дыбысқа қалыпты селк ету дәлелденген"
    ],
    [
     "Эпизоды не привязаны стабильно к звуку.",
     "Events are not consistently sound-triggered.",
     "Оқиғалар дыбысқа әрдайым байланысты емес."
    ],
    [
     "Что отличает этот вариант: Эпизоды не привязаны стабильно к звуку.",
     "What distinguishes this choice: Events are not consistently sound-triggered.",
     "Бұл нұсқаның айырмасы: Оқиғалар дыбысқа әрдайым байланысты емес."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Клиника и электрическая запись",
   "Video and electrical activity",
   "Бейне мен электр жазбасы"
  ],
  "situation": [
   "Проверили момент начала движения в синхронной записи.",
   "The onset of movement was checked against the synchronized recording.",
   "Қимылдың басы синхронды жазбамен салыстырылды."
  ],
  "newData": [
   "Рядом с тоническим эпизодом виден эволюционирующий фокальный ЭЭГ-паттерн.",
   "The tonic event coincides with an evolving focal EEG pattern.",
   "Тонустық оқиғамен бірге өзгеріп дамитын ошақты ЭЭГ үлгісі бар."
  ],
  "task": [
   "Что сильнее всего добавляет эта находка?",
   "What is the most important contribution of this finding?",
   "Бұл деректің ең маңызды үлесі қандай?"
  ],
  "mechanism": [
   "Временная связь с эволюционирующим ритмом поддерживает эпилептическую природу именно записанного события.",
   "An evolving EEG rhythm supports seizure classification of that captured event.",
   "Өзгеретін ЭЭГ ырғағы дәл тіркелген оқиғаның эпилепсиялық сипатын қолдайды."
  ],
  "options": [
   [
    "c",
    [
     "Вывод сделан только по мышечному напряжению",
     "The conclusion rests on stiffness alone",
     "Қорытынды тек бұлшықет сіресуіне сүйенеді"
    ],
    [
     "Новый источник доказательств — синхронная ЭЭГ.",
     "The synchronized EEG gives independent evidence.",
     "Синхронды ЭЭГ бөлек дәлел береді."
    ],
    [
     "Что отличает этот вариант: Новый источник доказательств — синхронная ЭЭГ.",
     "What distinguishes this choice: The synchronized EEG gives independent evidence.",
     "Бұл нұсқаның айырмасы: Синхронды ЭЭГ бөлек дәлел береді."
    ]
   ],
   [
    "a",
    [
     "Поддержка электро-клинического приступа",
     "Support for an electroclinical seizure",
     "Электрлік-клиникалық ұстаманы қолдау"
    ],
    [
     "Рядом с тоническим эпизодом виден эволюционирующий фокальный ЭЭГ-паттерн.",
     "The tonic event coincides with an evolving focal EEG pattern.",
     "Тонустық оқиғамен бірге өзгеріп дамитын ошақты ЭЭГ үлгісі бар."
    ],
    [
     "Временная связь с эволюционирующим ритмом поддерживает эпилептическую природу именно записанного события.",
     "An evolving EEG rhythm supports seizure classification of that captured event.",
     "Өзгеретін ЭЭГ ырғағы дәл тіркелген оқиғаның эпилепсиялық сипатын қолдайды."
    ]
   ],
   [
    "b",
    [
     "Подтверждение молекулярного подтипа по форме ЭЭГ",
     "EEG waveform establishes molecular subtype",
     "ЭЭГ пішіні молекулалық түрді анықтайды"
    ],
    [
     "Из ЭЭГ нельзя напрямую прочесть ген.",
     "EEG does not directly identify a gene.",
     "ЭЭГ генді тікелей анықтамайды."
    ],
    [
     "Что отличает этот вариант: Из ЭЭГ нельзя напрямую прочесть ген.",
     "What distinguishes this choice: EEG does not directly identify a gene.",
     "Бұл нұсқаның айырмасы: ЭЭГ генді тікелей анықтамайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "local",
  "title": [
   "Проверка обратимого фона",
   "Reversible contributors",
   "Қайтымды ықпалдарды тексеру"
  ],
  "situation": [
   "С картой сопоставлены базовые лабораторные результаты.",
   "Basic laboratory results are reviewed with the chart.",
   "Картамен негізгі зертханалық нәтижелер салыстырылды."
  ],
  "newData": [
   "Глюкоза и измеренные электролиты не объясняют события в этой записи.",
   "Recorded glucose and electrolytes do not explain the events.",
   "Тіркелген глюкоза мен электролиттер осы оқиғаларды түсіндірмейді."
  ],
  "task": [
   "Как интерпретировать нормальные показатели?",
   "How should those reassuring laboratory values be interpreted?",
   "Қалыпты көрсеткіштерді қалай түсінеміз?"
  ],
  "mechanism": [
   "Нормальные результаты ослабляют конкретные метаболические версии, но не устанавливают генетическую причину.",
   "Normal findings weaken specific metabolic explanations without proving a genetic cause.",
   "Қалыпты мәндер нақты метаболизмдік болжамды әлсіретеді, бірақ генетикалық себепті дәлелдемейді."
  ],
  "options": [
   [
    "a",
    [
     "Причина всё ещё требует отдельного подтверждения",
     "The cause still needs independent evidence",
     "Себепке әлі бөлек дәлел қажет"
    ],
    [
     "Глюкоза и измеренные электролиты не объясняют события в этой записи.",
     "Recorded glucose and electrolytes do not explain the events.",
     "Тіркелген глюкоза мен электролиттер осы оқиғаларды түсіндірмейді."
    ],
    [
     "Нормальные результаты ослабляют конкретные метаболические версии, но не устанавливают генетическую причину.",
     "Normal findings weaken specific metabolic explanations without proving a genetic cause.",
     "Қалыпты мәндер нақты метаболизмдік болжамды әлсіретеді, бірақ генетикалық себепті дәлелдемейді."
    ]
   ],
   [
    "b",
    [
     "Исключены все генетические болезни",
     "All genetic diseases are excluded",
     "Барлық генетикалық ауру жоққа шығарылды"
    ],
    [
     "Эти анализы проверяли метаболический фон.",
     "These measurements check metabolic contributors.",
     "Бұл өлшемдер метаболизм жағдайын бағалайды."
    ],
    [
     "Что отличает этот вариант: Эти анализы проверяли метаболический фон.",
     "What distinguishes this choice: These measurements check metabolic contributors.",
     "Бұл нұсқаның айырмасы: Бұл өлшемдер метаболизм жағдайын бағалайды."
    ]
   ],
   [
    "c",
    [
     "Нормальные анализы отменяют запись приступа",
     "Normal labs erase the seizure recording",
     "Қалыпты талдаулар ұстама жазбасын жоққа шығарады"
    ],
    [
     "ЭЭГ и анализы отвечают на разные вопросы.",
     "EEG and labs answer different questions.",
     "ЭЭГ мен талдау бөлек сұраққа жауап береді."
    ],
    [
     "Что отличает этот вариант: ЭЭГ и анализы отвечают на разные вопросы.",
     "What distinguishes this choice: EEG and labs answer different questions.",
     "Бұл нұсқаның айырмасы: ЭЭГ мен талдау бөлек сұраққа жауап береді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "compare",
  "title": [
   "Мембранный канал",
   "Membrane channel",
   "Мембраналық арна"
  ],
  "situation": [
   "В учебной истории найден патогенный вариант KCNQ2 с известной потерей функции.",
   "The teaching chart documents a pathogenic KCNQ2 loss-of-function variant.",
   "Оқу картасында қызметін жоғалтқан патогенді KCNQ2 нұсқасы көрсетілген."
  ],
  "newData": [
   "Канал Kv7.2 участвует в медленном калиевом токе, который противодействует возбуждению.",
   "Kv7.2 contributes to a slow potassium current that limits excitability.",
   "Kv7.2 қозғыштықты шектейтін баяу калий тогына қатысады."
  ],
  "task": [
   "Как меняется склонность нейрона к повторному ответу?",
   "How can repetitive firing change?",
   "Нейронның қайталап жауап беруі қалай өзгереді?"
  ],
  "mechanism": [
   "Ослабление выходящего калиевого тока уменьшает стабилизацию при деполяризации, облегчая повторное возбуждение.",
   "Reduced outward potassium current weakens stabilization during depolarization, facilitating repeat firing.",
   "Калийдің сыртқа шығатын тогы азайса, деполяризациядағы тұрақтылық төмендеп, қайта қозу жеңілдейді."
  ],
  "options": [
   [
    "b",
    [
     "Калиевый ток обязан стать больше",
     "Potassium current must increase",
     "Калий тогы міндетті түрде артады"
    ],
    [
     "Выбранный вариант снижает функцию.",
     "The variant described reduces function.",
     "Сипатталған нұсқа қызметті төмендетеді."
    ],
    [
     "Что отличает этот вариант: Выбранный вариант снижает функцию.",
     "What distinguishes this choice: The variant described reduces function.",
     "Бұл нұсқаның айырмасы: Сипатталған нұсқа қызметті төмендетеді."
    ]
   ],
   [
    "c",
    [
     "Любая клеточная активность прекращается",
     "All cellular activity ceases",
     "Барлық жасушалық белсенділік тоқтайды"
    ],
    [
     "Стабилизация уменьшилась, а не исчезли все проводимости.",
     "Stabilizing current fell; not all conductances disappeared.",
     "Тұрақтандырушы ток азайды, барлық өткізгіштік жоғалған жоқ."
    ],
    [
     "Что отличает этот вариант: Стабилизация уменьшилась, а не исчезли все проводимости.",
     "What distinguishes this choice: Stabilizing current fell; not all conductances disappeared.",
     "Бұл нұсқаның айырмасы: Тұрақтандырушы ток азайды, барлық өткізгіштік жоғалған жоқ."
    ]
   ],
   [
    "a",
    [
     "Повторное возбуждение может стать легче",
     "Repetitive firing can become easier",
     "Қайта қозу жеңілдеуі мүмкін"
    ],
    [
     "Канал Kv7.2 участвует в медленном калиевом токе, который противодействует возбуждению.",
     "Kv7.2 contributes to a slow potassium current that limits excitability.",
     "Kv7.2 қозғыштықты шектейтін баяу калий тогына қатысады."
    ],
    [
     "Ослабление выходящего калиевого тока уменьшает стабилизацию при деполяризации, облегчая повторное возбуждение.",
     "Reduced outward potassium current weakens stabilization during depolarization, facilitating repeat firing.",
     "Калийдің сыртқа шығатын тогы азайса, деполяризациядағы тұрақтылық төмендеп, қайта қозу жеңілдейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Клетка и сеть",
   "Cell and network",
   "Жасуша және желі"
  ],
  "situation": [
   "Преподаватель отделяет модель мембраны от сигнала поверхностной ЭЭГ.",
   "The tutor separates the membrane model from the scalp EEG signal.",
   "Оқытушы мембрана моделін бас терісіндегі ЭЭГ сигналынан ажыратады."
  ],
  "newData": [
   "ЭЭГ показывает суммарную активность популяций клеток, а не ток Kv7.2 в одном нейроне.",
   "EEG reflects population activity, not single-neuron Kv7.2 current.",
   "ЭЭГ бір нейрондағы Kv7.2 тогын емес, жасушалар тобының белсенділігін көрсетеді."
  ],
  "task": [
   "Чем объяснение отличается от измерения?",
   "How does the explanation differ from the measurement?",
   "Түсіндіру мен өлшемнің айырмасы қандай?"
  ],
  "mechanism": [
   "Канал даёт правдоподобный клеточный механизм, а ЭЭГ подтверждает организованную активность сети.",
   "The channel gives a plausible cellular mechanism; EEG supports organized network activity.",
   "Арна ықтимал жасушалық механизмді береді; ЭЭГ желідегі ұйымдасқан белсенділікті көрсетеді."
  ],
  "options": [
   [
    "b",
    [
     "Амплитуда ЭЭГ точно равна силе одного ионного тока",
     "EEG amplitude equals one ionic current",
     "ЭЭГ амплитудасы бір ион тогына дәл тең"
    ],
    [
     "Токи отдельных каналов поверхностной ЭЭГ не измерены.",
     "Scalp EEG does not measure individual channels.",
     "Тері үстіндегі ЭЭГ жеке арнаны өлшемейді."
    ],
    [
     "Что отличает этот вариант: Токи отдельных каналов поверхностной ЭЭГ не измерены.",
     "What distinguishes this choice: Scalp EEG does not measure individual channels.",
     "Бұл нұсқаның айырмасы: Тері үстіндегі ЭЭГ жеке арнаны өлшемейді."
    ]
   ],
   [
    "a",
    [
     "Клеточный механизм и сетевой признак дополняют друг друга",
     "Cell mechanism and network sign are complementary",
     "Жасушалық механизм мен желілік белгі бірін-бірі толықтырады"
    ],
    [
     "ЭЭГ показывает суммарную активность популяций клеток, а не ток Kv7.2 в одном нейроне.",
     "EEG reflects population activity, not single-neuron Kv7.2 current.",
     "ЭЭГ бір нейрондағы Kv7.2 тогын емес, жасушалар тобының белсенділігін көрсетеді."
    ],
    [
     "Канал даёт правдоподобный клеточный механизм, а ЭЭГ подтверждает организованную активность сети.",
     "The channel gives a plausible cellular mechanism; EEG supports organized network activity.",
     "Арна ықтимал жасушалық механизмді береді; ЭЭГ желідегі ұйымдасқан белсенділікті көрсетеді."
    ]
   ],
   [
    "c",
    [
     "Вариант в канале делает наблюдение симптомов лишним",
     "The channel result makes the clinical history unnecessary",
     "Арна дерегі симптом бақылауын қажетсіз етеді"
    ],
    [
     "Жалоба и запись определяют, что реально происходило.",
     "History and recording show what actually happened.",
     "Анамнез бен жазба нақты оқиғаны көрсетеді."
    ],
    [
     "Что отличает этот вариант: Жалоба и запись определяют, что реально происходило.",
     "What distinguishes this choice: History and recording show what actually happened.",
     "Бұл нұсқаның айырмасы: Анамнез бен жазба нақты оқиғаны көрсетеді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "synthesis",
  "title": [
   "Итог и неопределённость",
   "Conclusion and uncertainty",
   "Қорытынды және белгісіздік"
  ],
  "situation": [
   "Результат относится к одному учебному ребёнку.",
   "The result concerns this individual teaching case.",
   "Нәтиже осы оқу жағдайындағы сәбиге қатысты."
  ],
  "newData": [
   "Неонатальные приступы подтверждены и сочетаются с релевантным вариантом канала.",
   "Neonatal seizures are confirmed together with a relevant channel variant.",
   "Неонаталдық ұстама расталды және тиісті арна нұсқасымен қатар."
  ],
  "task": [
   "Какой результат не следует предсказывать по одной метке?",
   "What should not be predicted from one molecular label?",
   "Бір молекулалық атаудан нені болжамау керек?"
  ],
  "mechanism": [
   "Варианты KCNQ2 дают спектр проявлений; индивидуальный исход не выводится из одного теста.",
   "KCNQ2-related phenotypes span a range; one test does not establish individual outcome.",
   "KCNQ2 көрінісі әртүрлі; жеке нәтижені бір сынамадан анықтай алмаймыз."
  ],
  "options": [
   [
    "c",
    [
     "Принадлежность Kv7.2 к калиевым каналам",
     "Kv7.2 is a potassium channel",
     "Kv7.2 калий арналарына жатады"
    ],
    [
     "Класс канала известен независимо от прогноза.",
     "Channel class is known independently of prognosis.",
     "Арна тобы болжамнан тәуелсіз белгілі."
    ],
    [
     "Что отличает этот вариант: Класс канала известен независимо от прогноза.",
     "What distinguishes this choice: Channel class is known independently of prognosis.",
     "Бұл нұсқаның айырмасы: Арна тобы болжамнан тәуелсіз белгілі."
    ]
   ],
   [
    "b",
    [
     "Наличие зарегистрированного электро-клинического события",
     "Presence of a captured electroclinical event",
     "Тіркелген электрлік-клиникалық оқиғаның болуы"
    ],
    [
     "Этот факт уже показан записью.",
     "The recording already documents that fact.",
     "Бұл дерек жазбада көрсетілген."
    ],
    [
     "Что отличает этот вариант: Этот факт уже показан записью.",
     "What distinguishes this choice: The recording already documents that fact.",
     "Бұл нұсқаның айырмасы: Бұл дерек жазбада көрсетілген."
    ]
   ],
   [
    "a",
    [
     "Индивидуальный долгосрочный исход",
     "The individual's long-term outcome",
     "Жеке ұзақ мерзімдік нәтиже"
    ],
    [
     "Неонатальные приступы подтверждены и сочетаются с релевантным вариантом канала.",
     "Neonatal seizures are confirmed together with a relevant channel variant.",
     "Неонаталдық ұстама расталды және тиісті арна нұсқасымен қатар."
    ],
    [
     "Варианты KCNQ2 дают спектр проявлений; индивидуальный исход не выводится из одного теста.",
     "KCNQ2-related phenotypes span a range; one test does not establish individual outcome.",
     "KCNQ2 көрінісі әртүрлі; жеке нәтижені бір сынамадан анықтай алмаймыз."
    ]
   ]
  ],
  "correct": 2
 }
] as const;
export function m4R52(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m4R52Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-4-"+m4R52Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
