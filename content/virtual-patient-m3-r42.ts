import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m3R42Id = "better-then-worse-ods";
const metadata = {
 "patient": [
  "Виртуальная пациентка, 54 года",
  "Virtual patient, age 54",
  "Виртуалды пациент, 54 жаста"
 ],
 "title": [
  "Сначала лучше, затем хуже",
  "Better, then worse",
  "Алдымен жақсарды, кейін нашарлады"
 ],
 "opening": [
  "На третий день после улучшения в стационаре 54-летней пациентке стало трудно говорить и глотать. В карте есть записи по дням.",
  "On the third day after improving in hospital, a 54-year-old woman developed difficulty speaking and swallowing. Her chart contains daily records.",
  "Ауруханада жағдайы жақсарғаннан кейін үшінші күні 54 жастағы пациентке сөйлеу мен жұтыну қиындады. Картада күнделікті жазбалар бар."
 ],
 "summary": [
  "Хронология и симметричный очаг в мосту после осмотического сдвига поддерживают осмотическую демиелинизацию, но не заменяют сопоставления всей карты.",
  "The timing and symmetric pontine lesion after an osmotic shift support osmotic demyelination, but the entire chart still matters.",
  "Осмостық өзгерістен кейінгі уақыт және көпірдегі симметриялы ошақ осмостық демиелинизацияны қолдайды, бірақ картаны толық салыстыру керек."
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
  "key": "course",
  "correct": 1,
  "title": [
   "Последовательность",
   "Time course",
   "Уақыт реті"
  ],
  "situation": [
   "Сравните запись при поступлении и посещение через несколько дней.",
   "Compare admission with a visit several days later.",
   "Қабылдау мен бірнеше күннен кейінгі қарауды салыстырыңыз."
  ],
  "newData": [
   "Сначала спутанность уменьшилась. Затем на фоне ясного сознания возникли новые нарушения речи и глотания.",
   "Confusion improved first. New speech and swallowing difficulty then developed while she was alert.",
   "Алдымен сананың шатасуы басылды. Содан соң есі анық кезде сөйлеу мен жұтыну жаңадан қиындады."
  ],
  "task": [
   "Как лучше записать динамику?",
   "How should you summarize the trajectory?",
   "Динамиканы қалай сипаттаған дұрыс?"
  ],
  "mechanism": [
   "Новая очаговая симптоматика после промежуточного улучшения не равна исходной энцефалопатии без улучшения.",
   "New focal signs after interval improvement are not simply uninterrupted encephalopathy.",
   "Аралық жақсарудан кейінгі ошақтық белгілер үздіксіз энцефалопатияға тең емес."
  ],
  "options": [
   [
    "1",
    [
     "Постепенное ухудшение без перерыва",
     "Uninterrupted deterioration",
     "Үзіліссіз нашарлау"
    ],
    [
     "Проверьте вывод: Между жалобами отмечено улучшение ориентации.",
     "Check the inference: Orientation improved between the two sets of complaints.",
     "Қорытындыны тексеріңіз: Жалобалар арасында бағдары жақсарған."
    ],
    [
     "Между жалобами отмечено улучшение ориентации.",
     "Orientation improved between the two sets of complaints.",
     "Жалобалар арасында бағдары жақсарған."
    ]
   ],
   [
    "2",
    [
     "Два этапа с промежуточным улучшением",
     "Two phases with interval improvement",
     "Аралық жақсаруы бар екі кезең"
    ],
    [
     "В карте отмечено: Новые бульбарные жалобы возникли после восстановления ориентации.",
     "Chart observation: New bulbar complaints followed recovery of orientation.",
     "Картадағы бақылау: Жаңа бульбарлық шағымдар бағдар қалпына келгеннен кейін басталған."
    ],
    [
     "Новые бульбарные жалобы возникли после восстановления ориентации.",
     "New bulbar complaints followed recovery of orientation.",
     "Жаңа бульбарлық шағымдар бағдар қалпына келгеннен кейін басталған."
    ]
   ],
   [
    "3",
    [
     "Повтор исходного состояния",
     "Recurrence of the original state",
     "Бастапқы жағдайдың қайталануы"
    ],
    [
     "Проверьте вывод: Повторной спутанности не описано; появились другие симптомы.",
     "Check the inference: Recurrent confusion was not reported; the new symptoms were different.",
     "Қорытындыны тексеріңіз: Қайта шатасу жазылмаған; жаңа белгілер өзге."
    ],
    [
     "Повторной спутанности не описано; появились другие симптомы.",
     "Recurrent confusion was not reported; the new symptoms were different.",
     "Қайта шатасу жазылмаған; жаңа белгілер өзге."
    ]
   ]
  ]
 },
 {
  "key": "exam",
  "correct": 2,
  "title": [
   "Осмотр и локализация",
   "Examination and localization",
   "Тексеру және орналасуы"
  ],
  "situation": [
   "Дежурная команда документировала речь, силу и рефлексы.",
   "The ward team documented speech, power and reflexes.",
   "Кезекші топ сөйлеуді, күшті және рефлекстерді тіркеді."
  ],
  "newData": [
   "Речь смазана, движения всех четырёх конечностей ослаблены, сухожильные рефлексы оживлены с обеих сторон.",
   "Speech is slurred, all four limbs are weak and tendon reflexes are brisk bilaterally.",
   "Сөйлеуі бұлыңғыр, төрт аяқ-қолы әлсіз, сіңір рефлекстері екі жақта жоғары."
  ],
  "task": [
   "Какой уровень объясняет весь набор находок?",
   "Which level accounts for the whole pattern?",
   "Барлық табылымды қай деңгей түсіндіреді?"
  ],
  "mechanism": [
   "Сочетание дизартрии и двусторонних пирамидных признаков делает центральное поражение вероятнее изолированной мышечной проблемы.",
   "Dysarthria with bilateral pyramidal signs favors central involvement over isolated muscle disease.",
   "Дизартрия мен екі жақты пирамидалық белгілер бұлшықеттің жеке ауруынан гөрі орталық зақымды қолдайды."
  ],
  "options": [
   [
    "1",
    [
     "Одна нижнечелюстная ветвь",
     "One mandibular nerve branch",
     "Төменгі жақ жүйкесінің бір тармағы"
    ],
    [
     "Проверьте вывод: Локальная ветвь не затрагивает ноги и руки одновременно.",
     "Check the inference: A local branch does not account for both arms and both legs.",
     "Қорытындыны тексеріңіз: Жеке тармақ екі қол мен екі аяқ белгілерін түсіндірмейді."
    ],
    [
     "Локальная ветвь не затрагивает ноги и руки одновременно.",
     "A local branch does not account for both arms and both legs.",
     "Жеке тармақ екі қол мен екі аяқ белгілерін түсіндірмейді."
    ]
   ],
   [
    "2",
    [
     "Только нарушение нервно-мышечной передачи",
     "Neuromuscular transmission alone",
     "Тек жүйке-бұлшықет берілісі"
    ],
    [
     "Проверьте вывод: Усиленные рефлексы поддерживают центральный компонент.",
     "Check the inference: Brisk reflexes favor a central component.",
     "Қорытындыны тексеріңіз: Жоғары рефлекстер орталық құрауышты қолдайды."
    ],
    [
     "Усиленные рефлексы поддерживают центральный компонент.",
     "Brisk reflexes favor a central component.",
     "Жоғары рефлекстер орталық құрауышты қолдайды."
    ]
   ],
   [
    "3",
    [
     "Двусторонние нисходящие пути",
     "Bilateral descending pathways",
     "Екіжақты төмендеуші жолдар"
    ],
    [
     "В карте отмечено: Центральная локализация согласуется с речью и признаками во всех конечностях.",
     "Chart observation: A central site fits speech and findings in all limbs.",
     "Картадағы бақылау: Орталық орналасу сөйлеу мен барлық аяқ-қол белгілеріне сай."
    ],
    [
     "Центральная локализация согласуется с речью и признаками во всех конечностях.",
     "A central site fits speech and findings in all limbs.",
     "Орталық орналасу сөйлеу мен барлық аяқ-қол белгілеріне сай."
    ]
   ]
  ]
 },
 {
  "key": "ions",
  "correct": 0,
  "title": [
   "Биохимическая лента",
   "Biochemistry timeline",
   "Биохимия уақыт жолағы"
  ],
  "situation": [
   "В карте сохранились результаты до изменения осмолярности и после него.",
   "Charts contain results before and after the change in osmolality.",
   "Картада осмолярлық өзгергенге дейінгі және кейінгі нәтижелер бар."
  ],
  "newData": [
   "Была длительная выраженная гипонатриемия; натрий значительно повысился задолго до новых жалоб.",
   "Marked, prolonged hyponatremia preceded a large rise in sodium before the new complaints.",
   "Ұзақ ауыр гипонатриемия болған; жаңа шағымдарға дейін натрий едәуір жоғарылаған."
  ],
  "task": [
   "Что важно связать для гипотезы?",
   "What relationship should the hypothesis explain?",
   "Болжам қай байланысты түсіндіруі керек?"
  ],
  "mechanism": [
   "При длительной гипонатриемии клетки теряют осмолиты; быстрый внешний сдвиг может опережать их восстановление и вести к осмотическому стрессу.",
   "Cells lose osmolytes during sustained hyponatremia; a rapid external shift may outpace replenishment and cause osmotic stress.",
   "Ұзақ гипонатриемияда жасушалар осмолит жоғалтады; сыртқы жылдам өзгеріс олардың қалпына келуінен озып, осмостық күйзеліс туғызуы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Предшествующий сдвиг натрия с последующим ухудшением",
     "An earlier sodium shift followed by decline",
     "Кейінгі нашарлаудан бұрын болған натрий өзгерісі"
    ],
    [
     "В карте отмечено: У пациента симптомы отложены относительно биохимической динамики.",
     "Chart observation: The new signs follow the biochemical change after a delay.",
     "Картадағы бақылау: Жаңа белгілер биохимиялық өзгерістен кейін кідіріп пайда болды."
    ],
    [
     "У пациента симптомы отложены относительно биохимической динамики.",
     "The new signs follow the biochemical change after a delay.",
     "Жаңа белгілер биохимиялық өзгерістен кейін кідіріп пайда болды."
    ]
   ],
   [
    "2",
    [
     "Одно последнее значение натрия",
     "The last sodium value alone",
     "Натрийдің тек соңғы мәні"
    ],
    [
     "Проверьте вывод: Последнее измерение не передаёт скорость и длительность изменения.",
     "Check the inference: One last value does not capture rate or duration.",
     "Қорытындыны тексеріңіз: Соңғы бір өлшем жылдамдық пен ұзақтықты көрсетпейді."
    ],
    [
     "Последнее измерение не передаёт скорость и длительность изменения.",
     "One last value does not capture rate or duration.",
     "Соңғы бір өлшем жылдамдық пен ұзақтықты көрсетпейді."
    ]
   ],
   [
    "3",
    [
     "Только натрий в момент симптома, без прошлого",
     "Sodium at symptom onset, ignoring the past",
     "Өткенді ескермей, белгі басталғандағы натрий"
    ],
    [
     "Проверьте вывод: Предшествующая адаптация нервной ткани влияет на риск.",
     "Check the inference: Prior neural adaptation affects vulnerability.",
     "Қорытындыны тексеріңіз: Жүйке тінінің алдыңғы бейімделуі осалдыққа әсер етеді."
    ],
    [
     "Предшествующая адаптация нервной ткани влияет на риск.",
     "Prior neural adaptation affects vulnerability.",
     "Жүйке тінінің алдыңғы бейімделуі осалдыққа әсер етеді."
    ]
   ]
  ]
 },
 {
  "key": "scan",
  "correct": 1,
  "title": [
   "Сопоставление МРТ",
   "Comparing MRI scans",
   "МРТ салыстыру"
  ],
  "situation": [
   "Первая запись сделана до новых жалоб, повторная после их появления.",
   "The first scan preceded the new symptoms; the second followed them.",
   "Алғашқы МРТ жаңа шағымдардан бұрын, қайталама кейін жасалған."
  ],
  "newData": [
   "На повторной T2/FLAIR виден симметричный очаг в центральных отделах моста; ранний снимок был без этого изменения.",
   "Follow-up T2/FLAIR shows a symmetric central pontine lesion not apparent on the earlier scan.",
   "Қайталама T2/FLAIR-де көпір ортасында симметриялы ошақ бар; ерте суретте ол көрінбеген."
  ],
  "task": [
   "Как использовать пару снимков?",
   "How should you use the two scans?",
   "Екі суретті қалай пайдалану керек?"
  ],
  "mechanism": [
   "Изменения при осмотической демиелинизации могут проявиться позже ранней МРТ; распределение оценивают совместно с анамнезом.",
   "Osmotic demyelination may become visible after an early MRI; distribution must be read alongside the history.",
   "Осмостық демиелинизация ерте МРТ-ден кейін көрінуі мүмкін; таралуын анамнезбен бірге бағалайды."
  ],
  "options": [
   [
    "1",
    [
     "Ранний снимок окончательно исключил поражение",
     "Early imaging definitively excluded a lesion",
     "Ерте МРТ зақымды түпкілікті жоққа шығарды"
    ],
    [
     "Проверьте вывод: Более поздний снимок показал новый структурный признак.",
     "Check the inference: The later scan provides a new structural finding.",
     "Қорытындыны тексеріңіз: Кейінгі сурет жаңа құрылымдық белгі көрсетті."
    ],
    [
     "Более поздний снимок показал новый структурный признак.",
     "The later scan provides a new structural finding.",
     "Кейінгі сурет жаңа құрылымдық белгі көрсетті."
    ]
   ],
   [
    "2",
    [
     "Поздний рисунок поддерживает гипотезу только в контексте",
     "The late pattern supports the hypothesis in context",
     "Кейінгі үлгі болжамды мәнмәтінмен бірге қолдайды"
    ],
    [
     "В карте отмечено: Симметрия и временной профиль согласуются, но не устанавливают причину сами.",
     "Chart observation: Symmetry and timing fit, but do not independently establish the cause.",
     "Картадағы бақылау: Симметрия мен уақыт реті сай, бірақ жеке себепті анықтамайды."
    ],
    [
     "Симметрия и временной профиль согласуются, но не устанавливают причину сами.",
     "Symmetry and timing fit, but do not independently establish the cause.",
     "Симметрия мен уақыт реті сай, бірақ жеке себепті анықтамайды."
    ]
   ],
   [
    "3",
    [
     "Симметрия однозначно доказывает инфаркт одной ветви",
     "Symmetry uniquely proves a single-perforator infarct",
     "Симметрия бір тармақ инфарктін анық дәлелдейді"
    ],
    [
     "Проверьте вывод: Один рисунок не определяет сосудистую этиологию.",
     "Check the inference: One pattern cannot establish a vascular cause.",
     "Қорытындыны тексеріңіз: Бір үлгі тамырлық себепті дәлелдемейді."
    ],
    [
     "Один рисунок не определяет сосудистую этиологию.",
     "One pattern cannot establish a vascular cause.",
     "Бір үлгі тамырлық себепті дәлелдемейді."
    ]
   ]
  ]
 },
 {
  "key": "different",
  "correct": 2,
  "title": [
   "Альтернативная версия",
   "An alternative explanation",
   "Баламалы түсініктеме"
  ],
  "situation": [
   "В выписке обсуждают сосудистую версию, потому что речь изменилась заметно.",
   "The discharge record considers a vascular cause because speech changed markedly.",
   "Сөйлеу айқын өзгергендіктен, үзіндіде тамырлық себеп қаралады."
  ],
  "newData": [
   "Вся серия наблюдений показывает промежуточное улучшение, отсроченное ухудшение и центральную симметрию очага.",
   "The full series shows interim improvement, delayed decline and a symmetric central lesion.",
   "Толық қатарда аралық жақсару, кеш нашарлау және симметриялы орталық ошақ бар."
  ],
  "task": [
   "Как сравнить две версии без ложной уверенности?",
   "How can you compare the two without false certainty?",
   "Екі нұсқаны жалған сенімсіз қалай салыстырамыз?"
  ],
  "mechanism": [
   "Сила объяснения зависит от совпадения независимых данных; нейровизуализация не измеряет адаптацию осмолитов непосредственно.",
   "An explanation gains strength from converging evidence; imaging does not measure osmolyte adaptation directly.",
   "Түсініктеме тәуелсіз деректер сәйкессе күшейеді; бейнелеу осмолит бейімделісін тікелей өлшемейді."
  ],
  "options": [
   [
    "1",
    [
     "Сравнивать только тяжесть дизартрии",
     "Compare dysarthria severity only",
     "Тек дизартрия ауырлығын салыстыру"
    ],
    [
     "Проверьте вывод: Сила речевой жалобы неспецифична для причины.",
     "Check the inference: The intensity of speech impairment is not etiologically specific.",
     "Қорытындыны тексеріңіз: Сөйлеу бұзылысының ауырлығы себепке тән емес."
    ],
    [
     "Сила речевой жалобы неспецифична для причины.",
     "The intensity of speech impairment is not etiologically specific.",
     "Сөйлеу бұзылысының ауырлығы себепке тән емес."
    ]
   ],
   [
    "2",
    [
     "Отказаться от сравнения после МРТ",
     "Stop comparing after MRI",
     "МРТ-ден соң салыстыруды тоқтату"
    ],
    [
     "Проверьте вывод: Изображение не отменяет временную и лабораторную часть карты.",
     "Check the inference: Imaging does not supersede timing and biochemistry.",
     "Қорытындыны тексеріңіз: Сурет уақыт пен зертхана дерегін алмастырмайды."
    ],
    [
     "Изображение не отменяет временную и лабораторную часть карты.",
     "Imaging does not supersede timing and biochemistry.",
     "Сурет уақыт пен зертхана дерегін алмастырмайды."
    ]
   ],
   [
    "3",
    [
     "Сопоставить время, биохимию и топографию",
     "Integrate timing, biochemistry and topography",
     "Уақытты, биохимияны және орнын біріктіру"
    ],
    [
     "В карте отмечено: Совпадение независимых признаков повышает обоснованность гипотезы.",
     "Chart observation: Agreement across independent findings strengthens the hypothesis.",
     "Картадағы бақылау: Тәуелсіз табылымдар үйлессе, болжам нығаяды."
    ],
    [
     "Совпадение независимых признаков повышает обоснованность гипотезы.",
     "Agreement across independent findings strengthens the hypothesis.",
     "Тәуелсіз табылымдар үйлессе, болжам нығаяды."
    ]
   ]
  ]
 },
 {
  "key": "limits",
  "correct": 0,
  "title": [
   "Граница вывода",
   "Limit of inference",
   "Қорытынды шегі"
  ],
  "situation": [
   "Обсуждение заканчивается формулировкой учебного вывода.",
   "The team now formulates a teaching conclusion.",
   "Топ оқу қорытындысын құрастырады."
  ],
  "newData": [
   "Есть клиническая хронология и МРТ, но прямой оценки клеточного состава очага нет.",
   "Clinical timing and MRI are available, but there is no direct cellular measurement of the lesion.",
   "Клиникалық уақыт пен МРТ бар, бірақ ошақ жасушалары тікелей зерттелмеген."
  ],
  "task": [
   "Что можно утверждать по этой карте?",
   "What can the chart support?",
   "Осы карта нені қолдайды?"
  ],
  "mechanism": [
   "Ткань после осмотического стресса может демиелинизироваться, но карта не устанавливает иммунный, молекулярный или клеточный ход по отдельности.",
   "Tissue may demyelinate after osmotic stress, but this chart cannot determine each immune, molecular or cellular step.",
   "Осмостық күйзелістен соң тін демиелинизациялануы мүмкін, бірақ карта иммундық, молекулалық және жасушалық кезеңді жеке анықтамайды."
  ],
  "options": [
   [
    "1",
    [
     "Обоснованная клинико-радиологическая гипотеза",
     "A supported clinicoradiologic hypothesis",
     "Негізделген клиника-бейнелеу болжамы"
    ],
    [
     "В карте отмечено: Данные согласованы без прямого измерения клеточного процесса.",
     "Chart observation: The findings converge without measuring the cellular process directly.",
     "Картадағы бақылау: Деректер үйлеседі, бірақ жасушалық үдеріс тікелей өлшенбеген."
    ],
    [
     "Данные согласованы без прямого измерения клеточного процесса.",
     "The findings converge without measuring the cellular process directly.",
     "Деректер үйлеседі, бірақ жасушалық үдеріс тікелей өлшенбеген."
    ]
   ],
   [
    "2",
    [
     "Точное число повреждённых олигодендроцитов",
     "An exact count of injured oligodendrocytes",
     "Зақымданған олигодендроциттердің нақты саны"
    ],
    [
     "Проверьте вывод: МРТ здесь не подсчитывает отдельные клетки.",
     "Check the inference: MRI does not count individual cells here.",
     "Қорытындыны тексеріңіз: МРТ бұл жерде жеке жасушаларды санамайды."
    ],
    [
     "МРТ здесь не подсчитывает отдельные клетки.",
     "MRI does not count individual cells here.",
     "МРТ бұл жерде жеке жасушаларды санамайды."
    ]
   ],
   [
    "3",
    [
     "Установленная наследственная причина",
     "A proven inherited cause",
     "Дәлелденген тұқымқуалайтын себеп"
    ],
    [
     "Проверьте вывод: Нет семейного или генетического подтверждения.",
     "Check the inference: There is no familial or genetic evidence.",
     "Қорытындыны тексеріңіз: Отбасылық не генетикалық растау жоқ."
    ],
    [
     "Нет семейного или генетического подтверждения.",
     "There is no familial or genetic evidence.",
     "Отбасылық не генетикалық растау жоқ."
    ]
   ]
  ]
 }
] as const;
export function m3R42(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m3R42Id,moduleId:3,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Fitts, Vogel & Mateen. The Changing Face of Osmotic Demyelination Syndrome: A Retrospective, Observational Cohort Study",href:"https://pubmed.ncbi.nlm.nih.gov/34484930/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R42Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
