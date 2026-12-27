import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m25R44Id = "vp42plus-m25-02";
const meta = {
 "title": [
  "Неустойчивость при плохом освещении",
  "Unsteady when the lights are low",
  "Жарық аз кезде тепе-теңдік бұзылады"
 ],
 "opening": [
  "Шестидесятидвухлетняя женщина с двусторонней вестибулярной гипофункцией теряет уверенность на неровных дорожках в сумерках. Лаборатория сравнивает условия опоры и обратной связи.",
  "A fictional 62-year-old woman with bilateral vestibular hypofunction becomes unsteady on uneven ground at dusk. The laboratory compares support and feedback conditions.",
  "Екі жақты вестибулярлық гипофункциясы бар ойдан шығарылған 62 жастағы әйел ымыртта тегіс емес жолда теңселеді. Зертхана тірек пен кері байланыс жағдайларын салыстырады."
 ],
 "profile": [
  "Вымышленная пациентка, 62 года",
  "Fictional 62-year-old woman",
  "Ойдан шығарылған 62 жастағы әйел"
 ],
 "summary": [
  "Дополнительная информация о наклоне тела может улучшить устойчивость при слабом вестибулярном входе, не восстанавливая сами лабиринты.",
  "Additional body-tilt information can improve stability despite poor vestibular input, without restoring the labyrinths.",
  "Дене еңкеюі туралы қосымша ақпарат вестибулярлық сигнал аз кезде тұрақтылықты жақсарта алады, бірақ лабиринтті қалпына келтірмейді."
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
 "citation": "Barros, Bittar and Danilov (2010), Effects of electrotactile vestibular substitution on rehabilitation of patients with bilateral vestibular loss. DOI 10.1016/j.neulet.2010.04.012",
 "href": "https://pubmed.ncbi.nlm.nih.gov/20398733/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Жалоба зависит от обстановки",
   "Symptoms depend on the setting",
   "Шағым жағдайға тәуелді"
  ],
  "situation": [
   "Пациентка сравнивает два привычных маршрута.",
   "She compares two familiar walking routes.",
   "Пациент екі таныс бағытты салыстырады."
  ],
  "newData": [
   "На ровном тротуаре днём она устойчивее, чем на рыхлой поверхности в сумерках.",
   "She is steadier on firm pavement in daylight than on uneven ground at dusk.",
   "Күндіз қатты тротуарда ымырттағы тегіс емес жерге қарағанда тұрақтырақ."
  ],
  "task": [
   "Какую гипотезу подсказывает различие?",
   "What working hypothesis follows?",
   "Айырмашылық қандай бастапқы болжам береді?"
  ],
  "mechanism": [
   "Ориентация тела использует несколько сенсорных источников; когда два ослаблены вместе, остаётся меньше надёжных подсказок.",
   "Postural orientation draws on multiple sensory cues; reducing two together can leave fewer reliable signals.",
   "Дене бағдарлануы бірнеше сезім көзіне сүйенеді; екеуі әлсіресе сенімді белгі азаяды."
  ],
  "options": [
   [
    "c",
    [
     "Доказана слабость одной мышцы",
     "Weakness of one muscle is proven",
     "Бір бұлшықеттің әлсіздігі дәлелденді"
    ],
    [
     "Жалоба описывает управление равновесием, а не силу одной мышцы.",
     "The complaint concerns balance, not measured strength of one muscle.",
     "Шағым бір бұлшықет күші емес, тепе-теңдік туралы."
    ],
    [
     "Что отличает этот вариант: Жалоба описывает управление равновесием, а не силу одной мышцы.",
     "What distinguishes this choice: The complaint concerns balance, not measured strength of one muscle.",
     "Бұл нұсқаның айырмасы: Шағым бір бұлшықет күші емес, тепе-теңдік туралы."
    ]
   ],
   [
    "a",
    [
     "Устойчивость зависит от качества нескольких сигналов",
     "Balance depends on the reliability of several cues",
     "Тұрақтылық бірнеше сигналдың сенімділігіне тәуелді"
    ],
    [
     "На ровном тротуаре днём она устойчивее, чем на рыхлой поверхности в сумерках.",
     "She is steadier on firm pavement in daylight than on uneven ground at dusk.",
     "Күндіз қатты тротуарда ымырттағы тегіс емес жерге қарағанда тұрақтырақ."
    ],
    [
     "Ориентация тела использует несколько сенсорных источников; когда два ослаблены вместе, остаётся меньше надёжных подсказок.",
     "Postural orientation draws on multiple sensory cues; reducing two together can leave fewer reliable signals.",
     "Дене бағдарлануы бірнеше сезім көзіне сүйенеді; екеуі әлсіресе сенімді белгі азаяды."
    ]
   ],
   [
    "b",
    [
     "Симптом не зависит от среды",
     "Symptoms are unrelated to the environment",
     "Белгінің ортаға қатысы жоқ"
    ],
    [
     "Пациентка заметила разницу условий.",
     "She reports a clear setting difference.",
     "Пациент жағдай айырмасын байқады."
    ],
    [
     "Что отличает этот вариант: Пациентка заметила разницу условий.",
     "What distinguishes this choice: She reports a clear setting difference.",
     "Бұл нұсқаның айырмасы: Пациент жағдай айырмасын байқады."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Проверка вестибулярного входа",
   "Vestibular input check",
   "Вестибулярлық кірісті тексеру"
  ],
  "situation": [
   "Смотрят согласованность движения глаз и головы.",
   "Eye motion is compared with head motion.",
   "Көз қозғалысы бас қозғалысымен салыстырылды."
  ],
  "newData": [
   "При быстрых поворотах головы компенсаторное движение глаз ослаблено в обе стороны.",
   "During rapid turns, compensatory eye movement is reduced in both directions.",
   "Бас тез екі бағытта бұрылғанда көздің өтемдік қозғалысы әлсіз."
  ],
  "task": [
   "Какое звено проверено этой пробой?",
   "Which system is tested here?",
   "Осы сынама қай буынды тексереді?"
  ],
  "mechanism": [
   "Вестибулоокулярный рефлекс стабилизирует взор при повороте головы; слабый ответ на обе стороны согласуется с двусторонним дефицитом.",
   "The vestibulo-ocular reflex stabilizes gaze during head turns; bilaterally weak responses fit a bilateral deficit.",
   "Вестибулоокулярлық рефлекс бас бұрылғанда көзқарасты тұрақтандырады; екі жақ әлсіздігі екіжақты тапшылыққа сай."
  ],
  "options": [
   [
    "a",
    [
     "Вестибулоокулярный рефлекс",
     "Vestibulo-ocular reflex",
     "Вестибулоокулярлық рефлекс"
    ],
    [
     "При быстрых поворотах головы компенсаторное движение глаз ослаблено в обе стороны.",
     "During rapid turns, compensatory eye movement is reduced in both directions.",
     "Бас тез екі бағытта бұрылғанда көздің өтемдік қозғалысы әлсіз."
    ],
    [
     "Вестибулоокулярный рефлекс стабилизирует взор при повороте головы; слабый ответ на обе стороны согласуется с двусторонним дефицитом.",
     "The vestibulo-ocular reflex stabilizes gaze during head turns; bilaterally weak responses fit a bilateral deficit.",
     "Вестибулоокулярлық рефлекс бас бұрылғанда көзқарасты тұрақтандырады; екі жақ әлсіздігі екіжақты тапшылыққа сай."
    ]
   ],
   [
    "b",
    [
     "Мышечное усилие в стопе",
     "Foot muscle force",
     "Табан бұлшықетінің күші"
    ],
    [
     "Проба измеряет голову и глаза, а не усилие ноги.",
     "The test records head and eye movement, not leg force.",
     "Сынама аяқ күшін емес, бас пен көзді өлшейді."
    ],
    [
     "Что отличает этот вариант: Проба измеряет голову и глаза, а не усилие ноги.",
     "What distinguishes this choice: The test records head and eye movement, not leg force.",
     "Бұл нұсқаның айырмасы: Сынама аяқ күшін емес, бас пен көзді өлшейді."
    ]
   ],
   [
    "c",
    [
     "Кожная болевая чувствительность",
     "Cutaneous pain detection",
     "Тері ауырсынуын сезу"
    ],
    [
     "Болевой стимул не используется.",
     "No pain stimulus is used.",
     "Ауырсыну әсері қолданылған жоқ."
    ],
    [
     "Что отличает этот вариант: Болевой стимул не используется.",
     "What distinguishes this choice: No pain stimulus is used.",
     "Бұл нұсқаның айырмасы: Ауырсыну әсері қолданылған жоқ."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "local",
  "title": [
   "Роль опоры",
   "Role of the support surface",
   "Тірек бетінің рөлі"
  ],
  "situation": [
   "Под страховкой сравнили устойчивость с прикрытым зрением на двух поверхностях.",
   "With guarding, eyes-closed stance is compared on two surfaces.",
   "Қауіпсіздік тірегімен көзді жұмып екі бетте тұру салыстырылды."
  ],
  "newData": [
   "На податливой опоре колебания заметно больше, чем на твёрдой.",
   "Sway is visibly greater on a compliant surface than on a firm one.",
   "Жұмсақ тіректе теңселу қатты тіректен үлкен."
  ],
  "task": [
   "Что меняется при смене опоры?",
   "What changes when the support surface changes?",
   "Тірек ауысқанда не өзгереді?"
  ],
  "mechanism": [
   "На податливой опоре афферентные подсказки стоп и голеностопа хуже определяют ориентацию относительно внешнего мира.",
   "Compliant support makes foot and ankle cues less reliable for orientation in external space.",
   "Жұмсақ тірек табан мен тобық белгілерінің сыртқы кеңістіктегі бағдарды анықтау сенімділігін азайтады."
  ],
  "options": [
   [
    "b",
    [
     "Мгновенно исчезает весь зрительный вход только на мягкой опоре",
     "Vision disappears only on the compliant surface",
     "Көру тек жұмсақ тіректе жоғалады"
    ],
    [
     "Зрение ограничено в обеих пробах.",
     "Vision is unavailable in both conditions.",
     "Екі жағдайда да көру шектелген."
    ],
    [
     "Что отличает этот вариант: Зрение ограничено в обеих пробах.",
     "What distinguishes this choice: Vision is unavailable in both conditions.",
     "Бұл нұсқаның айырмасы: Екі жағдайда да көру шектелген."
    ]
   ],
   [
    "c",
    [
     "Вестибулярный орган анатомически меняется за секунды",
     "The vestibular organ anatomically changes within seconds",
     "Вестибулярлық мүше секунд ішінде анатомиялық өзгереді"
    ],
    [
     "Условия опоры изменяют доступную информацию, не строение.",
     "The surface changes available information, not anatomy.",
     "Тірек құрылымды емес, қолжетімді ақпаратты өзгертеді."
    ],
    [
     "Что отличает этот вариант: Условия опоры изменяют доступную информацию, не строение.",
     "What distinguishes this choice: The surface changes available information, not anatomy.",
     "Бұл нұсқаның айырмасы: Тірек құрылымды емес, қолжетімді ақпаратты өзгертеді."
    ]
   ],
   [
    "a",
    [
     "Достоверность сигналов от опоры",
     "Reliability of support-related signals",
     "Тірекке қатысты сигналдардың сенімділігі"
    ],
    [
     "На податливой опоре колебания заметно больше, чем на твёрдой.",
     "Sway is visibly greater on a compliant surface than on a firm one.",
     "Жұмсақ тіректе теңселу қатты тіректен үлкен."
    ],
    [
     "На податливой опоре афферентные подсказки стоп и голеностопа хуже определяют ориентацию относительно внешнего мира.",
     "Compliant support makes foot and ankle cues less reliable for orientation in external space.",
     "Жұмсақ тірек табан мен тобық белгілерінің сыртқы кеңістіктегі бағдарды анықтау сенімділігін азайтады."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "compare",
  "title": [
   "Информативная и случайная подсказки",
   "Informative and uninformative cues",
   "Ақпаратты және кездейсоқ белгілер"
  ],
  "situation": [
   "Лаборатория сравнивает один тактильный канал в двух режимах.",
   "The laboratory compares one tactile channel in two modes.",
   "Зертхана бір тактильдік арнаны екі режимде салыстырады."
  ],
  "newData": [
   "Колебания меньше, если тактильная подсказка кодирует наклон; такой же несвязанный сигнал не помогает.",
   "Sway decreases when the tactile cue tracks tilt; a comparable unrelated cue does not help.",
   "Тактильдік белгі еңкеюді көрсетсе теңселу азаяды; сондай байланыссыз белгі көмектеспейді."
  ],
  "task": [
   "Какое свойство полезной подсказки проверено?",
   "Which property of the helpful cue was tested?",
   "Пайдалы белгінің қай қасиеті тексерілді?"
  ],
  "mechanism": [
   "Сопоставление с несвязанной стимуляцией показывает пользу информации о положении, а не просто наличия ощущения.",
   "An unrelated stimulation comparison isolates useful position information from the mere presence of sensation.",
   "Байланыссыз әсермен салыстыру жай сезімді емес, орналасу ақпаратының пайдасын көрсетеді."
  ],
  "options": [
   [
    "b",
    [
     "Любая стимуляция одинаково полезна",
     "Any stimulation helps equally",
     "Кез келген әсер бірдей пайдалы"
    ],
    [
     "Несвязанный сигнал не дал того же эффекта.",
     "The unrelated cue lacked that effect.",
     "Байланыссыз белгі ондай әсер бермеді."
    ],
    [
     "Что отличает этот вариант: Несвязанный сигнал не дал того же эффекта.",
     "What distinguishes this choice: The unrelated cue lacked that effect.",
     "Бұл нұсқаның айырмасы: Байланыссыз белгі ондай әсер бермеді."
    ]
   ],
   [
    "a",
    [
     "Подсказка сообщает направление ошибки",
     "The cue carries the direction of error",
     "Белгі қате бағытын хабарлайды"
    ],
    [
     "Колебания меньше, если тактильная подсказка кодирует наклон; такой же несвязанный сигнал не помогает.",
     "Sway decreases when the tactile cue tracks tilt; a comparable unrelated cue does not help.",
     "Тактильдік белгі еңкеюді көрсетсе теңселу азаяды; сондай байланыссыз белгі көмектеспейді."
    ],
    [
     "Сопоставление с несвязанной стимуляцией показывает пользу информации о положении, а не просто наличия ощущения.",
     "An unrelated stimulation comparison isolates useful position information from the mere presence of sensation.",
     "Байланыссыз әсермен салыстыру жай сезімді емес, орналасу ақпаратының пайдасын көрсетеді."
    ]
   ],
   [
    "c",
    [
     "Вестибулярный рефлекс доказанно восстановился",
     "The vestibular reflex is proven to have recovered",
     "Вестибулярлық рефлекс қалпына келгені дәлелденді"
    ],
    [
     "Измерена устойчивость при подсказке, а не восстановление рецепторов.",
     "The outcome is aided balance, not receptor recovery.",
     "Өлшенгені — белгімен тепе-теңдік, рецептордың қалпына келуі емес."
    ],
    [
     "Что отличает этот вариант: Измерена устойчивость при подсказке, а не восстановление рецепторов.",
     "What distinguishes this choice: The outcome is aided balance, not receptor recovery.",
     "Бұл нұсқаның айырмасы: Өлшенгені — белгімен тепе-теңдік, рецептордың қалпына келуі емес."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Проверка без подсказки",
   "Test without the cue",
   "Белгісіз сынама"
  ],
  "situation": [
   "На следующей пробе точность измеряют после отключения сигнала.",
   "The next run measures stability after cue removal.",
   "Келесі сынамада белгі өшірілгеннен кейін тұрақтылық өлшенеді."
  ],
  "newData": [
   "Преимущество существенно меньше без подсказки; проверка движений глаз не изменилась.",
   "The advantage is much smaller without the cue, and eye movement testing is unchanged.",
   "Белгісіз пайда әлдеқайда аз; көз қозғалысы сынамасы өзгермеген."
  ],
  "task": [
   "Как ограничить интерпретацию?",
   "How should the interpretation be limited?",
   "Түсіндіруді қалай шектеу керек?"
  ],
  "mechanism": [
   "Улучшение, зависящее от сигнала, поддерживает использование нового входа, но не доказывает устойчивого переноса.",
   "Cue-dependent gain supports use of the new input without proving durable transfer.",
   "Белгіге тәуелді жақсару жаңа кірісті қолдануды қолдайды, бірақ тұрақты берілуді дәлелдемейді."
  ],
  "options": [
   [
    "c",
    [
     "Гарантированная устойчивость во всех условиях",
     "Guaranteed stability in every condition",
     "Барлық жағдайда тұрақтылық кепілді"
    ],
    [
     "Вне лаборатории результат не оценивали.",
     "Stability outside the laboratory was not assessed.",
     "Зертханадан тыс нәтиже өлшенген жоқ."
    ],
    [
     "Что отличает этот вариант: Вне лаборатории результат не оценивали.",
     "What distinguishes this choice: Stability outside the laboratory was not assessed.",
     "Бұл нұсқаның айырмасы: Зертханадан тыс нәтиже өлшенген жоқ."
    ]
   ],
   [
    "b",
    [
     "Полное восстановление лабиринта",
     "Full labyrinth recovery",
     "Лабиринттің толық қалпына келуі"
    ],
    [
     "Двусторонний рефлекторный дефицит сохраняется.",
     "The bilateral reflex deficit persists.",
     "Екіжақты рефлекс тапшылығы сақталған."
    ],
    [
     "Что отличает этот вариант: Двусторонний рефлекторный дефицит сохраняется.",
     "What distinguishes this choice: The bilateral reflex deficit persists.",
     "Бұл нұсқаның айырмасы: Екіжақты рефлекс тапшылығы сақталған."
    ]
   ],
   [
    "a",
    [
     "Компенсация с опорой на текущую подсказку",
     "Compensation dependent on ongoing feedback",
     "Ағымдағы кері байланысқа тәуелді өтем"
    ],
    [
     "Преимущество существенно меньше без подсказки; проверка движений глаз не изменилась.",
     "The advantage is much smaller without the cue, and eye movement testing is unchanged.",
     "Белгісіз пайда әлдеқайда аз; көз қозғалысы сынамасы өзгермеген."
    ],
    [
     "Улучшение, зависящее от сигнала, поддерживает использование нового входа, но не доказывает устойчивого переноса.",
     "Cue-dependent gain supports use of the new input without proving durable transfer.",
     "Белгіге тәуелді жақсару жаңа кірісті қолдануды қолдайды, бірақ тұрақты берілуді дәлелдемейді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "synthesis",
  "title": [
   "Что показать в выводе",
   "What to state in the conclusion",
   "Қорытындыда не көрсету керек?"
  ],
  "situation": [
   "Постуральная функция и рецепторная функция в карте разделены.",
   "The chart separates postural and receptor function.",
   "Картада дене қалпы мен рецептор қызметі бөлек қаралды."
  ],
  "newData": [
   "Использование информативного касания улучшило только проверяемую задачу.",
   "Informative tactile feedback improved the tested task only.",
   "Ақпаратты тактильдік кері байланыс тек тексерілген тапсырманы жақсартты."
  ],
  "task": [
   "Какой принцип можно перенести на другие учебные задачи?",
   "What principle generalizes to other teaching examples?",
   "Басқа оқу мысалына қай қағиданы қолдануға болады?"
  ],
  "mechanism": [
   "Перераспределение веса сенсорных сигналов позволяет компенсировать дефицит без восстановления исходного органа.",
   "Reweighting sensory cues can compensate for a deficit without restoring the original organ.",
   "Сезім сигналдарының салмағын қайта бөлу бастапқы мүшені қалпына келтірмей тапшылықты өтей алады."
  ],
  "options": [
   [
    "a",
    [
     "Новый канал может поддержать компенсацию",
     "A new cue can support compensation",
     "Жаңа арна өтемге көмектесе алады"
    ],
    [
     "Использование информативного касания улучшило только проверяемую задачу.",
     "Informative tactile feedback improved the tested task only.",
     "Ақпаратты тактильдік кері байланыс тек тексерілген тапсырманы жақсартты."
    ],
    [
     "Перераспределение веса сенсорных сигналов позволяет компенсировать дефицит без восстановления исходного органа.",
     "Reweighting sensory cues can compensate for a deficit without restoring the original organ.",
     "Сезім сигналдарының салмағын қайта бөлу бастапқы мүшені қалпына келтірмей тапшылықты өтей алады."
    ]
   ],
   [
    "c",
    [
     "Компенсация исключает дальнейшую проверку",
     "Compensation makes further testing unnecessary",
     "Өтем кейінгі тексеруді қажетсіз етеді"
    ],
    [
     "Устойчивость и перенос проверяются независимо.",
     "Stability and transfer require separate assessment.",
     "Тұрақтылық пен берілу бөлек бағаланады."
    ],
    [
     "Что отличает этот вариант: Устойчивость и перенос проверяются независимо.",
     "What distinguishes this choice: Stability and transfer require separate assessment.",
     "Бұл нұсқаның айырмасы: Тұрақтылық пен берілу бөлек бағаланады."
    ]
   ],
   [
    "b",
    [
     "Любая передача информации доказывает регенерацию",
     "Any new information proves regeneration",
     "Кез келген жаңа ақпарат регенерацияны дәлелдейді"
    ],
    [
     "Выученное использование сигнала не равно восстановлению ткани.",
     "Learned cue use is not tissue regeneration.",
     "Белгіні үйреніп қолдану тіннің қалпына келуі емес."
    ],
    [
     "Что отличает этот вариант: Выученное использование сигнала не равно восстановлению ткани.",
     "What distinguishes this choice: Learned cue use is not tissue regeneration.",
     "Бұл нұсқаның айырмасы: Белгіні үйреніп қолдану тіннің қалпына келуі емес."
    ]
   ]
  ],
  "correct": 0
 }
] as const;
export function m25R44(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m25R44Id,moduleId:25,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-25-"+m25R44Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
