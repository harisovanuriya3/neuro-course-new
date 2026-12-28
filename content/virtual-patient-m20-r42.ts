import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m20R42Id = "seeing-after-lights-dim";
const metadata = {
 "patient": [
  "Пациент, 17 лет",
  "Patient, age 17",
  "Пациент, 17 жаста"
 ],
 "title": [
  "После выключения света",
  "After the lights dim",
  "Жарық сөнгеннен кейін"
 ],
 "opening": [
  "В статье описан 17-летний юноша с врождённой трудностью зрения в темноте. Для него сравнили несколько записей сетчатки.",
  "The report describes a 17-year-old with congenital difficulty seeing in dim light. Several retinal recordings were compared.",
  "Мақалада қараңғыда көруі туа қиын 17 жастағы бозбала сипатталған. Тор қабықтың бірнеше жазбасы салыстырылды."
 ],
 "summary": [
  "Сочетание ослабленной b-волны и относительно сохранного OFF-ответа указывает на нарушение сети ON-биполяров, не на исчезновение всех фоторецепторов.",
  "A reduced b-wave with relatively preserved OFF response implicates ON bipolar signaling, not loss of all photoreceptors.",
  "Әлсіз b-толқын мен салыстырмалы сақталған OFF-жауап барлық фоторецептордың емес, ON-биполярлар берілісінің бұзылысын қолдайды."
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
   "Возраст 17 лет, вариант NYX.",
   "Age 17, with an NYX variant.",
   "Жасы 17, NYX нұсқасы бар."
  ],
  [
   "На яркую вспышку после темновой адаптации b-волна уменьшилась сильнее a-волны.",
   "On a bright dark-adapted flash, the b-wave was reduced more than the a-wave.",
   "Қараңғыға бейімделгендегі күшті жарқылда b-толқын a-дан артық әлсіреді."
  ],
  [
   "При быстром выключении света регистрировалась d-волна.",
   "A d-wave was recorded on rapid light offset.",
   "Жарық тез сөнгенде d-толқын тіркелді."
  ]
 ]
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 2,
  "title": [
   "Сумерки",
   "Dim light",
   "Ымырт"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Пациент с врождённой стационарной ночной слепотой обследован в 17 лет.",
   "The patient had congenital stationary night blindness and was studied at 17.",
   "Туа біткен стационарлық түнгі соқырлығы бар пациент 17 жаста зерттелді."
  ],
  "task": [
   "Какую функцию нужно оценить отдельно?",
   "Which function should be characterized separately?",
   "Қай функцияны бөлек бағалау керек?"
  ],
  "mechanism": [
   "Зрение при слабом свете использует другие условия адаптации, чем яркое освещение.",
   "Dim-light vision has different adaptation conditions from bright-light vision.",
   "Күңгірт пен жарықтағы көрудің бейімделу жағдайы бөлек."
  ],
  "options": [
   [
    "1",
    [
     "Различение букв только утром",
     "Letter recognition only in the morning",
     "Әріпті тек таңертең тану"
    ],
    [
     "Проверьте вывод: Время суток не заменяет контроль освещения.",
     "Check the inference: Time of day does not control illumination.",
     "Қорытындыны тексеріңіз: Тәулік мезгілі жарықты бақылауды алмастырмайды."
    ],
    [
     "Время суток не заменяет контроль освещения.",
     "Time of day does not control illumination.",
     "Тәулік мезгілі жарықты бақылауды алмастырмайды."
    ]
   ],
   [
    "2",
    [
     "Лишь опознание лиц",
     "Face recognition alone",
     "Тек беттерді тану"
    ],
    [
     "Проверьте вывод: Жалоба не ограничена лицами.",
     "Check the inference: The complaint is not specific to faces.",
     "Қорытындыны тексеріңіз: Шағым беттерге тән емес."
    ],
    [
     "Жалоба не ограничена лицами.",
     "The complaint is not specific to faces.",
     "Шағым беттерге тән емес."
    ]
   ],
   [
    "3",
    [
     "Работа сетчатки после темновой адаптации",
     "Retinal function after dark adaptation",
     "Қараңғыға бейімделгендегі тор қабық қызметі"
    ],
    [
     "В карте отмечено: Это условие связано с жалобой.",
     "Chart observation: That condition matches the complaint.",
     "Картадағы бақылау: Бұл жағдай шағымға сәйкес."
    ],
    [
     "Это условие связано с жалобой.",
     "That condition matches the complaint.",
     "Бұл жағдай шағымға сәйкес."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 1,
  "title": [
   "Амплитуды волн",
   "Wave amplitudes",
   "Толқын амплитудасы"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "На сильную вспышку в темноте b-волна ослабла сильнее a-волны.",
   "On a dark-adapted bright flash, the b-wave fell more than the a-wave.",
   "Күшті жарқылға қараңғыда b-толқын a-толқыннан артық әлсіреді."
  ],
  "task": [
   "Какой участок передачи стоит рассмотреть?",
   "Which transmission step merits attention?",
   "Берілістің қай кезеңін қараған жөн?"
  ],
  "mechanism": [
   "Диспропорция указывает на последующую обработку, даже если рецепторный компонент не полностью нормален.",
   "A disproportionate loss favors downstream dysfunction even if the receptor component is not wholly normal.",
   "Тең емес әлсіреу рецепторлық компонент толық қалыпты болмаса да кейінгі өңдеуге меңзейді."
  ],
  "options": [
   [
    "1",
    [
     "Нет активности всей сетчатки",
     "No activity across the retina",
     "Тор қабық түгел белсенді емес"
    ],
    [
     "Проверьте вывод: a-компонент наблюдался.",
     "Check the inference: An a-component was present.",
     "Қорытындыны тексеріңіз: a-компонент тіркелген."
    ],
    [
     "a-компонент наблюдался.",
     "An a-component was present.",
     "a-компонент тіркелген."
    ]
   ],
   [
    "2",
    [
     "От фоторецепторов к внутренним слоям",
     "From photoreceptors toward inner retinal layers",
     "Фоторецептордан ішкі қабаттарға"
    ],
    [
     "В карте отмечено: b-компонент страдает непропорционально.",
     "Chart observation: The b-component is disproportionately affected.",
     "Картадағы бақылау: b-компонент көбірек зақымданған."
    ],
    [
     "b-компонент страдает непропорционально.",
     "The b-component is disproportionately affected.",
     "b-компонент көбірек зақымданған."
    ]
   ],
   [
    "3",
    [
     "Только зрительная кора",
     "Visual cortex alone",
     "Тек көру қыртысы"
    ],
    [
     "Проверьте вывод: ЭРГ отражает сетчаточную функцию.",
     "Check the inference: ERG samples retinal function.",
     "Қорытындыны тексеріңіз: ЭРГ тор қабық қызметін көрсетеді."
    ],
    [
     "ЭРГ отражает сетчаточную функцию.",
     "ERG samples retinal function.",
     "ЭРГ тор қабық қызметін көрсетеді."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 0,
  "title": [
   "Светлая адаптация",
   "Light adaptation",
   "Жарыққа бейімделу"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "В ярком свете амплитуда a-волны в пределах нормы, форма позднего участка необычна.",
   "With light adaptation the a-wave amplitude was normal, but the late shape was atypical.",
   "Жарыққа бейімделгенде a амплитудасы қалыпты, бірақ кеш пішін әдеттен тыс болды."
  ],
  "task": [
   "Что нельзя считать нормальным по одному числу?",
   "What cannot be called normal from one value?",
   "Бір санға сүйеніп нені қалыпты деуге болмайды?"
  ],
  "mechanism": [
   "Форма и длительность отражают взаимодействие нескольких токов.",
   "Shape and duration reflect interacting currents.",
   "Пішін мен ұзақтық бірнеше токтың ықпалын көрсетеді."
  ],
  "options": [
   [
    "1",
    [
     "Весь поздний ответ",
     "The entire late response",
     "Бүкіл кеш жауап"
    ],
    [
     "В карте отмечено: Его форма отличалась несмотря на a-волну.",
     "Chart observation: Its shape differed despite the a-wave.",
     "Картадағы бақылау: a-толқынға қарамастан пішіні өзгеше."
    ],
    [
     "Его форма отличалась несмотря на a-волну.",
     "Its shape differed despite the a-wave.",
     "a-толқынға қарамастан пішіні өзгеше."
    ]
   ],
   [
    "2",
    [
     "Амплитуда a-волны как отдельное измерение",
     "The measured a-wave amplitude itself",
     "Жеке өлшенген a-толқын амплитудасы"
    ],
    [
     "Проверьте вывод: Именно она была в пределах нормы.",
     "Check the inference: That value was within range.",
     "Қорытындыны тексеріңіз: Дәл сол мән қалыпты ауқымда."
    ],
    [
     "Именно она была в пределах нормы.",
     "That value was within range.",
     "Дәл сол мән қалыпты ауқымда."
    ]
   ],
   [
    "3",
    [
     "Наличие раннего отрицательного компонента",
     "Presence of an early negative component",
     "Ерте теріс компоненттің болуы"
    ],
    [
     "Проверьте вывод: Компонент регистрировали.",
     "Check the inference: That component was recorded.",
     "Қорытындыны тексеріңіз: Бұл компонент тіркелген."
    ],
    [
     "Компонент регистрировали.",
     "That component was recorded.",
     "Бұл компонент тіркелген."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 2,
  "title": [
   "Два края света",
   "Two transitions",
   "Жарықтың екі ауысуы"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Для быстрого нарастания светового сигнала b-волна слабая, на быстрое выключение d-волна сохранена.",
   "Rapid onset produced a weak b-wave; a d-wave persisted with rapid offset.",
   "Жарық тез қосылғанда b әлсіз, тез сөнгенде d сақталған."
  ],
  "task": [
   "Какое сравнение решающее?",
   "Which comparison matters most?",
   "Қай салыстыру шешуші?"
  ],
  "mechanism": [
   "ON и OFF каналы кодируют разные изменения освещения.",
   "ON and OFF channels encode different changes in light.",
   "ON және OFF арналары жарықтың бөлек өзгерістерін кодтайды."
  ],
  "options": [
   [
    "1",
    [
     "Одинаковый провал двух каналов",
     "Equal failure in both channels",
     "Екі арнаның бірдей істен шығуы"
    ],
    [
     "Проверьте вывод: OFF-компонент наблюдался сохранным.",
     "Check the inference: The OFF component was retained.",
     "Қорытындыны тексеріңіз: OFF-компонент сақталған."
    ],
    [
     "OFF-компонент наблюдался сохранным.",
     "The OFF component was retained.",
     "OFF-компонент сақталған."
    ]
   ],
   [
    "2",
    [
     "Общая нечувствительность к любому сигналу",
     "General insensitivity to every retinal stimulus",
     "Кез келген сигналға жалпы сезімсіздік"
    ],
    [
     "Проверьте вывод: Отдельные ответы по-прежнему регистрировались.",
     "Check the inference: Individual responses remained recordable.",
     "Қорытындыны тексеріңіз: Кей жауаптар әлі жазылды."
    ],
    [
     "Отдельные ответы по-прежнему регистрировались.",
     "Individual responses remained recordable.",
     "Кей жауаптар әлі жазылды."
    ]
   ],
   [
    "3",
    [
     "Неравное вовлечение ON и OFF",
     "Unequal ON and OFF involvement",
     "ON және OFF қатысуының тең еместігі"
    ],
    [
     "В карте отмечено: Асимметрия связана с направлением изменения света.",
     "Chart observation: The asymmetry tracks the direction of luminance change.",
     "Картадағы бақылау: Айырма жарық өзгерісінің бағытына тәуелді."
    ],
    [
     "Асимметрия связана с направлением изменения света.",
     "The asymmetry tracks the direction of luminance change.",
     "Айырма жарық өзгерісінің бағытына тәуелді."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 1,
  "title": [
   "Ген и проводимость",
   "Gene and signaling",
   "Ген және беріліс"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Описан вариант NYX; при высокой частоте мерцания амплитуда существенно уменьшилась.",
   "An NYX variant was reported; flicker amplitudes were strongly reduced at high frequencies.",
   "NYX нұсқасы сипатталған; жоғары жыпылықтау жиілігінде амплитуда едәуір төмендеген."
  ],
  "task": [
   "Что даёт совместное чтение генетики и ЭРГ?",
   "What comes from reading ERG and genetics together?",
   "ЭРГ мен генетиканы бірге оқу не береді?"
  ],
  "mechanism": [
   "Никталопин участвует в правильной локализации сигнального комплекса ON-биполяров.",
   "Nyctalopin helps localize the ON bipolar signaling complex.",
   "Никталопин ON-биполярдың сигнал кешенін орналастыруға көмектеседі."
  ],
  "options": [
   [
    "1",
    [
     "Количество потерянных ганглиозных клеток",
     "Count of lost ganglion cells",
     "Жоғалған ганглий жасушалары саны"
    ],
    [
     "Проверьте вывод: Исследование их не подсчитывало.",
     "Check the inference: The study did not count them.",
     "Қорытындыны тексеріңіз: Зерттеу оларды санаған жоқ."
    ],
    [
     "Исследование их не подсчитывало.",
     "The study did not count them.",
     "Зерттеу оларды санаған жоқ."
    ]
   ],
   [
    "2",
    [
     "Согласованность локализации нарушения",
     "Converging evidence on dysfunction site",
     "Бұзылыс орнына сәйкес дәлел"
    ],
    [
     "В карте отмечено: Ген и тип ответа поддерживают один уровень.",
     "Chart observation: The gene and response pattern point to a shared level.",
     "Картадағы бақылау: Ген мен жауап түрі бір деңгейді қолдайды."
    ],
    [
     "Ген и тип ответа поддерживают один уровень.",
     "The gene and response pattern point to a shared level.",
     "Ген мен жауап түрі бір деңгейді қолдайды."
    ]
   ],
   [
    "3",
    [
     "Доказательство поражения зрительного нерва",
     "Proof of optic nerve injury",
     "Көру жүйкесі зақымының дәлелі"
    ],
    [
     "Проверьте вывод: Основные данные относятся к сетчаточным ответам.",
     "Check the inference: Key findings concern retinal signals.",
     "Қорытындыны тексеріңіз: Негізгі дерек тор қабық сигналдарына қатысты."
    ],
    [
     "Основные данные относятся к сетчаточным ответам.",
     "Key findings concern retinal signals.",
     "Негізгі дерек тор қабық сигналдарына қатысты."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 0,
  "title": [
   "Обобщение",
   "Generalization",
   "Жалпылау"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Исследован один носитель варианта; его ответы сравнивали с контрольными.",
   "One variant carrier was compared with controls.",
   "Нұсқасы бар бір пациент бақылаумен салыстырылды."
  ],
  "task": [
   "Где предел вывода?",
   "What is the limit of inference?",
   "Қорытындының шегі қайда?"
  ],
  "mechanism": [
   "Конкретный фенотип не представляет весь диапазон болезни.",
   "A single phenotype does not cover the full disease spectrum.",
   "Бір фенотип ауру ауқымын толық қамтымайды."
  ],
  "options": [
   [
    "1",
    [
     "Привязать вывод к этому пациенту и пробам",
     "Tie the conclusion to this patient and stimuli",
     "Қорытындыны осы пациент пен сынамаларға байлау"
    ],
    [
     "В карте отмечено: Межпациентную изменчивость не определили.",
     "Chart observation: Between-patient variation was not established.",
     "Картадағы бақылау: Пациентаралық өзгергіштік анықталған жоқ."
    ],
    [
     "Межпациентную изменчивость не определили.",
     "Between-patient variation was not established.",
     "Пациентаралық өзгергіштік анықталған жоқ."
    ]
   ],
   [
    "2",
    [
     "Все варианты NYX имеют эту же форму",
     "All NYX variants yield the same waveform",
     "Барлық NYX нұсқасында пішін бірдей"
    ],
    [
     "Проверьте вывод: Авторы обсуждают отличия от других случаев.",
     "Check the inference: The authors discuss differences from other cases.",
     "Қорытындыны тексеріңіз: Авторлар басқа жағдайлардан айырманы талқылайды."
    ],
    [
     "Авторы обсуждают отличия от других случаев.",
     "The authors discuss differences from other cases.",
     "Авторлар басқа жағдайлардан айырманы талқылайды."
    ]
   ],
   [
    "3",
    [
     "Любая ночная жалоба означает NYX",
     "Every dim-light complaint means NYX",
     "Түнгі кез келген шағым NYX деген сөз"
    ],
    [
     "Проверьте вывод: Жалоба не специфична для одного гена.",
     "Check the inference: The symptom is not specific to one gene.",
     "Қорытындыны тексеріңіз: Шағым бір генге тән емес."
    ],
    [
     "Жалоба не специфична для одного гена.",
     "The symptom is not specific to one gene.",
     "Шағым бір генге тән емес."
    ]
   ]
  ]
 }
] as const;
export function m20R42(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m20R42Id,moduleId:20,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"published-case",documented:metadata.documented.map(copy),adaptationNote:copy(metadata.adapt),citations:[{title:"McAnany et al. Electroretinographic findings in a patient with congenital stationary night blindness due to a novel NYX mutation.",href:"https://pubmed.ncbi.nlm.nih.gov/23289809/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-20-"+m20R42Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
