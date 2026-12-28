import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m4R42Id = "vp42plus-m04-01";
const meta = {
 "title": [
  "Внезапно ослабли руки и ноги",
  "Sudden weakness in all four limbs",
  "Қол мен аяқ кенет әлсіреді"
 ],
 "opening": [
  "Пациент, 60 лет, поступил с выраженной слабостью рук и ног. В приёмном отделении взяли кровь и записали ЭКГ.",
  "A 60-year-old man presented with severe weakness in his arms and legs. Blood tests and an ECG were obtained in the emergency department.",
  "60 жастағы ер адам қол-аяғы айқын әлсіреп түсті. Қабылдау бөлімінде қан талдауы мен ЭКГ жасалды."
 ],
 "profile": [
  "Опубликованный случай: пациент 60 лет",
  "Published case: 60-year-old man",
  "Жарияланған жағдай: 60 жастағы ер адам"
 ],
 "summary": [
  "Избыток внеклеточного калия может устойчиво деполяризовать мембрану и снизить доступность натриевых каналов для проведения импульса.",
  "Excess extracellular potassium can sustain membrane depolarization and reduce sodium channel availability for firing.",
  "Жасушадан тыс калий артық болса, мембрана тұрақты деполяризацияланып, импульске қолжетімді натрий арналары азаюы мүмкін."
 ],
 "documented": [
  [
   "Тяжёлая слабость всех конечностей.",
   "Severe weakness in all extremities.",
   "Барлық аяқ-қол айқын әлсіреді."
  ],
  [
   "Калий сыворотки более 8 мЭкв/л, креатинин 7 мг/дл.",
   "Serum potassium greater than 8 mEq/L, creatinine 7 mg/dL.",
   "Сарысуда калий 8 мЭкв/л-ден жоғары, креатинин 7 мг/дл."
  ],
  [
   "ЭКГ изменена; после лечения гиперкалиемии слабость исчезла.",
   "The ECG was abnormal; weakness resolved after treatment of hyperkalemia.",
   "ЭКГ өзгерген; гиперкалиемияны емдегеннен кейін әлсіздік басылды."
  ]
 ],
 "adaptation": [
  "Адаптация описанного случая: стадии и вопросы добавлены для обучения.",
  "Adapted from the published case; stages and questions are teaching additions.",
  "Жарияланған жағдайға бейімделген; кезеңдер мен сұрақтар оқу үшін қосылған."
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
 "citation": "Wilson et al. (2009), Hyperkalemia-induced paralysis. DOI 10.1592/phco.29.10.1270",
 "href": "https://pubmed.ncbi.nlm.nih.gov/19792996/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Распределение слабости",
   "Distribution of weakness",
   "Әлсіздіктің таралуы"
  ],
  "situation": [
   "В карте нет подробных баллов силы по мышцам.",
   "The report does not give a muscle-by-muscle power score.",
   "Жарияланымда бұлшықеттер күші жеке баллмен берілмеген."
  ],
  "newData": [
   "Выраженная слабость охватывает и верхние, и нижние конечности.",
   "Severe weakness involves both the upper and lower limbs.",
   "Айқын әлсіздік қолдар мен аяқтарды қамтыды."
  ],
  "task": [
   "Какое рабочее направление поддерживает именно распределение?",
   "Which initial line of reasoning fits this distribution?",
   "Осы таралуға қандай бастапқы түсіндіру сәйкес келеді?"
  ],
  "mechanism": [
   "Одновременное поражение всех конечностей не объясняется повреждением одного периферического нерва; среди причин рассматривают системные нарушения.",
   "A single peripheral nerve lesion cannot account for weakness in all four limbs; systemic causes merit consideration.",
   "Бір шеткі жүйке зақымы төрт аяқ-қолдың әлсіздігін түсіндірмейді; жүйелік себептер қарастырылады."
  ],
  "options": [
   [
    "a",
    [
     "Проверить системную нервно-мышечную причину",
     "Check for a systemic neuromuscular cause",
     "Жүйелік жүйке-бұлшықет себебін қарастыру"
    ],
    [
     "Выраженная слабость охватывает и верхние, и нижние конечности.",
     "Severe weakness involves both the upper and lower limbs.",
     "Айқын әлсіздік қолдар мен аяқтарды қамтыды."
    ],
    [
     "Одновременное поражение всех конечностей не объясняется повреждением одного периферического нерва; среди причин рассматривают системные нарушения.",
     "A single peripheral nerve lesion cannot account for weakness in all four limbs; systemic causes merit consideration.",
     "Бір шеткі жүйке зақымы төрт аяқ-қолдың әлсіздігін түсіндірмейді; жүйелік себептер қарастырылады."
    ]
   ],
   [
    "b",
    [
     "Ограничить поиск срединным нервом",
     "Limit the explanation to the median nerve",
     "Себепті тек ортаңғы жүйкеден іздеу"
    ],
    [
     "Этот нерв не иннервирует мышцы ног.",
     "The median nerve does not innervate leg muscles.",
     "Ортаңғы жүйке аяқ бұлшықеттерін жүйкелендірмейді."
    ],
    [
     "Что отличает этот вариант: Этот нерв не иннервирует мышцы ног.",
     "What distinguishes this choice: The median nerve does not innervate leg muscles.",
     "Бұл нұсқаның айырмасы: Ортаңғы жүйке аяқ бұлшықеттерін жүйкелендірмейді."
    ]
   ],
   [
    "c",
    [
     "Считать доказанным очаг в моторной коре",
     "Regard a motor cortex lesion as proven",
     "Қимыл қыртысының ошағын дәлелденген деп санау"
    ],
    [
     "Описание слабости не локализует корковый очаг.",
     "The reported weakness does not localize a cortical lesion.",
     "Әлсіздіктің сипаттамасы қыртыс ошағын көрсетпейді."
    ],
    [
     "Что отличает этот вариант: Описание слабости не локализует корковый очаг.",
     "What distinguishes this choice: The reported weakness does not localize a cortical lesion.",
     "Бұл нұсқаның айырмасы: Әлсіздіктің сипаттамасы қыртыс ошағын көрсетпейді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Данные крови",
   "Blood test results",
   "Қан талдауы"
  ],
  "situation": [
   "Поступили два лабораторных показателя.",
   "Two laboratory measurements are added to the chart.",
   "Картаға екі зертханалық көрсеткіш қосылды."
  ],
  "newData": [
   "В сыворотке калий выше 8 мЭкв/л; креатинин 7 мг/дл.",
   "Serum potassium is above 8 mEq/L; creatinine is 7 mg/dL.",
   "Сарысуда калий 8 мЭкв/л-ден жоғары; креатинин 7 мг/дл."
  ],
  "task": [
   "Какой из двух результатов непосредственно меняет калиевый градиент?",
   "Which result directly changes the potassium gradient?",
   "Қай нәтиже калий градиентін тікелей өзгертеді?"
  ],
  "mechanism": [
   "Рост концентрации калия вне клетки уменьшает отношение внутриклеточной концентрации к внеклеточной; креатинин не задаёт калиевый градиент.",
   "Higher extracellular potassium reduces the ratio of intracellular to extracellular potassium; creatinine does not set that gradient.",
   "Жасушадан тыс калий артқанда ішкі және сыртқы концентрациялардың қатынасы азаяды; креатинин бұл градиентті анықтамайды."
  ],
  "options": [
   [
    "b",
    [
     "Повышение креатинина само по себе",
     "Elevated creatinine by itself",
     "Тек креатининнің жоғарылауы"
    ],
    [
     "Креатинин характеризует почечную функцию, но не заменяет калий в уравнении Нернста.",
     "Creatinine reflects renal function but does not replace potassium in its Nernst equation.",
     "Креатинин бүйрек қызметін сипаттайды, бірақ Нернст теңдеуінде калийдің орнын баспайды."
    ],
    [
     "Что отличает этот вариант: Креатинин характеризует почечную функцию, но не заменяет калий в уравнении Нернста.",
     "What distinguishes this choice: Creatinine reflects renal function but does not replace potassium in its Nernst equation.",
     "Бұл нұсқаның айырмасы: Креатинин бүйрек қызметін сипаттайды, бірақ Нернст теңдеуінде калийдің орнын баспайды."
    ]
   ],
   [
    "c",
    [
     "Только распределение слабости",
     "Only the distribution of weakness",
     "Тек әлсіздіктің таралуы"
    ],
    [
     "Распределение симптома не измеряет концентрации.",
     "Symptom distribution does not measure concentration.",
     "Симптомның таралуы концентрацияны өлшемейді."
    ],
    [
     "Что отличает этот вариант: Распределение симптома не измеряет концентрации.",
     "What distinguishes this choice: Symptom distribution does not measure concentration.",
     "Бұл нұсқаның айырмасы: Симптомның таралуы концентрацияны өлшемейді."
    ]
   ],
   [
    "a",
    [
     "Повышение калия сыворотки",
     "Increased serum potassium",
     "Сарысудағы калийдің артуы"
    ],
    [
     "В сыворотке калий выше 8 мЭкв/л; креатинин 7 мг/дл.",
     "Serum potassium is above 8 mEq/L; creatinine is 7 mg/dL.",
     "Сарысуда калий 8 мЭкв/л-ден жоғары; креатинин 7 мг/дл."
    ],
    [
     "Рост концентрации калия вне клетки уменьшает отношение внутриклеточной концентрации к внеклеточной; креатинин не задаёт калиевый градиент.",
     "Higher extracellular potassium reduces the ratio of intracellular to extracellular potassium; creatinine does not set that gradient.",
     "Жасушадан тыс калий артқанда ішкі және сыртқы концентрациялардың қатынасы азаяды; креатинин бұл градиентті анықтамайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "local",
  "title": [
   "Градиент и потенциал",
   "Gradient and voltage",
   "Градиент пен потенциал"
  ],
  "situation": [
   "Преподаватель предлагает разобрать направление сдвига без расчёта индивидуального потенциала.",
   "The tutor asks for the direction of change, not a calculation of the patient’s exact voltage.",
   "Оқытушы пациенттің нақты потенциалын есептеудің орнына өзгеріс бағытын сұрайды."
  ],
  "newData": [
   "В учебной модели меняется только внеклеточная концентрация калия.",
   "Only extracellular potassium changes in the teaching model.",
   "Оқу моделінде тек жасушадан тыс калий концентрациясы өзгереді."
  ],
  "task": [
   "Как сдвинется равновесный потенциал калия при росте наружной концентрации?",
   "Which way does the potassium equilibrium potential shift as its external concentration increases?",
   "Сыртқы концентрация артқанда калийдің тепе-теңдік потенциалы қай бағытта ығысады?"
  ],
  "mechanism": [
   "В уравнении Нернста увеличивается отношение наружной концентрации к внутренней; равновесный потенциал становится менее отрицательным.",
   "The extracellular-to-intracellular ratio increases, making the potassium equilibrium potential less negative.",
   "Сыртқы концентрацияның ішкі концентрацияға қатынасы өсіп, калийдің тепе-теңдік потенциалы азырақ теріс болады."
  ],
  "options": [
   [
    "b",
    [
     "В сторону более отрицательных значений",
     "Toward more negative values",
     "Көбірек теріс мәндерге қарай"
    ],
    [
     "Для такого направления наружная доля калия должна снижаться, а не расти.",
     "That direction would require a reduced extracellular share of potassium, not an increase.",
     "Бұл бағыт үшін сыртқы калий үлесі өспей, төмендеуі керек."
    ],
    [
     "Что отличает этот вариант: Для такого направления наружная доля калия должна снижаться, а не расти.",
     "What distinguishes this choice: That direction would require a reduced extracellular share of potassium, not an increase.",
     "Бұл нұсқаның айырмасы: Бұл бағыт үшін сыртқы калий үлесі өспей, төмендеуі керек."
    ]
   ],
   [
    "a",
    [
     "В сторону менее отрицательных значений",
     "Toward less negative values",
     "Азырақ теріс мәндерге қарай"
    ],
    [
     "В учебной модели меняется только внеклеточная концентрация калия.",
     "Only extracellular potassium changes in the teaching model.",
     "Оқу моделінде тек жасушадан тыс калий концентрациясы өзгереді."
    ],
    [
     "В уравнении Нернста увеличивается отношение наружной концентрации к внутренней; равновесный потенциал становится менее отрицательным.",
     "The extracellular-to-intracellular ratio increases, making the potassium equilibrium potential less negative.",
     "Сыртқы концентрацияның ішкі концентрацияға қатынасы өсіп, калийдің тепе-теңдік потенциалы азырақ теріс болады."
    ]
   ],
   [
    "c",
    [
     "Остаётся прежним независимо от калия",
     "It stays unchanged regardless of potassium",
     "Калийге қарамастан өзгеріссіз қалады"
    ],
    [
     "Для калия изменение его концентрации снаружи существенно.",
     "Changing its outer concentration matters for potassium's equilibrium potential.",
     "Калийдің сыртқы концентрациясы тепе-теңдік потенциалына әсер етеді."
    ],
    [
     "Что отличает этот вариант: Для калия изменение его концентрации снаружи существенно.",
     "What distinguishes this choice: Changing its outer concentration matters for potassium's equilibrium potential.",
     "Бұл нұсқаның айырмасы: Калийдің сыртқы концентрациясы тепе-теңдік потенциалына әсер етеді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Длительная деполяризация",
   "Sustained depolarization",
   "Ұзақ деполяризация"
  ],
  "situation": [
   "Фиксированного значения мембранного потенциала пациента в статье нет.",
   "The report does not give a measured membrane voltage for this patient.",
   "Мақалада пациент мембрана потенциалының өлшенген мәні жоқ."
  ],
  "newData": [
   "ЭКГ была изменена; одновременно отмечалась выраженная мышечная слабость.",
   "The ECG was abnormal while marked muscle weakness was present.",
   "Айқын бұлшықет әлсіздігімен қатар ЭКГ өзгерген."
  ],
  "task": [
   "Как потенциальная деполяризация может поддерживать слабость, а не улучшать возбуждение?",
   "How could depolarization sustain weakness rather than improve excitation?",
   "Деполяризация қозуды жақсартпай, әлсіздікті қалай ұстап тұруы мүмкін?"
  ],
  "mechanism": [
   "Стойкая деполяризация уменьшает долю натриевых каналов, успевших восстановиться из инактивации.",
   "Sustained depolarization reduces the fraction of sodium channels available after inactivation.",
   "Тұрақты деполяризация инактивациядан қалпына келген натрий арналарының үлесін азайтады."
  ],
  "options": [
   [
    "c",
    [
     "Повышенный калий напрямую устраняет мышечную мембрану",
     "Elevated potassium directly removes the muscle membrane",
     "Жоғары калий бұлшықет мембранасын тікелей жояды"
    ],
    [
     "В этом механизме меняется возбудимость мембраны, а не её наличие.",
     "The mechanism changes membrane excitability, not whether the membrane exists.",
     "Бұл механизм мембрананың бар-жоғын емес, қозғыштығын өзгертеді."
    ],
    [
     "Что отличает этот вариант: В этом механизме меняется возбудимость мембраны, а не её наличие.",
     "What distinguishes this choice: The mechanism changes membrane excitability, not whether the membrane exists.",
     "Бұл нұсқаның айырмасы: Бұл механизм мембрананың бар-жоғын емес, қозғыштығын өзгертеді."
    ]
   ],
   [
    "b",
    [
     "Все натриевые каналы остаются постоянно открытыми",
     "All sodium channels remain permanently open",
     "Барлық натрий арналары үнемі ашық қалады"
    ],
    [
     "Инактивация не эквивалентна постоянно открытому состоянию.",
     "Inactivation is not a permanently open state.",
     "Инактивация үнемі ашық күймен тең емес."
    ],
    [
     "Что отличает этот вариант: Инактивация не эквивалентна постоянно открытому состоянию.",
     "What distinguishes this choice: Inactivation is not a permanently open state.",
     "Бұл нұсқаның айырмасы: Инактивация үнемі ашық күймен тең емес."
    ]
   ],
   [
    "a",
    [
     "Доступность натриевых каналов снижается",
     "Sodium channel availability falls",
     "Натрий арналарының қолжетімділігі азаяды"
    ],
    [
     "ЭКГ была изменена; одновременно отмечалась выраженная мышечная слабость.",
     "The ECG was abnormal while marked muscle weakness was present.",
     "Айқын бұлшықет әлсіздігімен қатар ЭКГ өзгерген."
    ],
    [
     "Стойкая деполяризация уменьшает долю натриевых каналов, успевших восстановиться из инактивации.",
     "Sustained depolarization reduces the fraction of sodium channels available after inactivation.",
     "Тұрақты деполяризация инактивациядан қалпына келген натрий арналарының үлесін азайтады."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Наблюдение в динамике",
   "Observation over time",
   "Уақыт бойынша бақылау"
  ],
  "situation": [
   "В публикации сравнили поступление и состояние после коррекции нарушения.",
   "The report compares presentation with recovery after correction of the disturbance.",
   "Мақалаға түскен кездегі жағдай мен бұзылыс түзетілгеннен кейінгі көрініс енгізілген."
  ],
  "newData": [
   "После медицинской коррекции гиперкалиемии слабость разрешилась.",
   "The weakness resolved after hyperkalemia was medically corrected.",
   "Гиперкалиемия медициналық жолмен түзетілгеннен кейін әлсіздік басылды."
  ],
  "task": [
   "Как динамика влияет на объяснение слабости?",
   "What does this change over time add to the explanation?",
   "Уақыт өте болған өзгеріс әлсіздікті түсіндіруге не қосады?"
  ],
  "mechanism": [
   "Обратимость после коррекции поддерживает связь, но одно наблюдение не изолирует все возможные причины.",
   "Reversal after correction supports the link, but one observation does not isolate all possible causes.",
   "Түзетілгеннен кейін қалпына келу байланысты қолдайды, бірақ бір бақылау барлық ықтимал себепті ажыратпайды."
  ],
  "options": [
   [
    "a",
    [
     "Поддерживает обратимое нарушение возбудимости",
     "Supports reversible altered excitability",
     "Қозғыштықтың қайтымды бұзылуын қолдайды"
    ],
    [
     "После медицинской коррекции гиперкалиемии слабость разрешилась.",
     "The weakness resolved after hyperkalemia was medically corrected.",
     "Гиперкалиемия медициналық жолмен түзетілгеннен кейін әлсіздік басылды."
    ],
    [
     "Обратимость после коррекции поддерживает связь, но одно наблюдение не изолирует все возможные причины.",
     "Reversal after correction supports the link, but one observation does not isolate all possible causes.",
     "Түзетілгеннен кейін қалпына келу байланысты қолдайды, бірақ бір бақылау барлық ықтимал себепті ажыратпайды."
    ]
   ],
   [
    "c",
    [
     "Доказывает одну и ту же причину при всякой слабости",
     "Proves the same cause in every case of weakness",
     "Кез келген әлсіздіктің бір себебін дәлелдейді"
    ],
    [
     "Единичная история не распространяется на всех пациентов.",
     "A single case cannot be generalized to all patients.",
     "Бір жағдай барлық пациентке қолданылмайды."
    ],
    [
     "Что отличает этот вариант: Единичная история не распространяется на всех пациентов.",
     "What distinguishes this choice: A single case cannot be generalized to all patients.",
     "Бұл нұсқаның айырмасы: Бір жағдай барлық пациентке қолданылмайды."
    ]
   ],
   [
    "b",
    [
     "Доказывает необратимый разрыв мышцы",
     "Proves irreversible muscle rupture",
     "Бұлшықеттің қайтымсыз үзілуін дәлелдейді"
    ],
    [
     "Начавшая восстанавливаться функция не согласуется с таким выводом.",
     "Recovery does not fit that conclusion.",
     "Қызметтің қалпына келуі бұл қорытындыға сәйкес емес."
    ],
    [
     "Что отличает этот вариант: Начавшая восстанавливаться функция не согласуется с таким выводом.",
     "What distinguishes this choice: Recovery does not fit that conclusion.",
     "Бұл нұсқаның айырмасы: Қызметтің қалпына келуі бұл қорытындыға сәйкес емес."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "synthesis",
  "title": [
   "Границы вывода",
   "Limits of the conclusion",
   "Қорытынды шегі"
  ],
  "situation": [
   "Публикация называет связь вероятной, а не безусловной.",
   "The report describes the link as probable, not absolute.",
   "Жарияланым байланысты абсолютті емес, ықтимал деп сипаттайды."
  ],
  "newData": [
   "Молекулярную работу каналов у этого пациента напрямую не записывали.",
   "Molecular channel activity was not recorded directly in this patient.",
   "Осы пациенттің молекулалық арна қызметі тікелей жазылмаған."
  ],
  "task": [
   "Что следует сохранить в итоговой формулировке?",
   "What distinction should the final explanation retain?",
   "Қорытындыда қандай айырмашылықты сақтау қажет?"
  ],
  "mechanism": [
   "Наблюдение и физиологическая модель дают разные виды доказательств; наблюдение не заменяет записи активности каналов.",
   "Clinical observation and a physiological model are different evidence; the former does not replace direct channel recordings.",
   "Клиникалық бақылау мен физиологиялық модель — дәлелдің екі түрі; бақылау арналарды тікелей тіркеуді алмастырмайды."
  ],
  "options": [
   [
    "c",
    [
     "Наблюдение опровергает роль калия",
     "The observation refutes a role for potassium",
     "Бақылау калийдің рөлін жоққа шығарады"
    ],
    [
     "Такой вывод игнорирует содержание калия и обратимое течение.",
     "That ignores the potassium measurement and reversible course.",
     "Бұл калий өлшемін және қайтымды ағымды елемейді."
    ],
    [
     "Что отличает этот вариант: Такой вывод игнорирует содержание калия и обратимое течение.",
     "What distinguishes this choice: That ignores the potassium measurement and reversible course.",
     "Бұл нұсқаның айырмасы: Бұл калий өлшемін және қайтымды ағымды елемейді."
    ]
   ],
   [
    "a",
    [
     "Поддерживаемая связь, а механизм — объяснительная модель",
     "A supported association, with a mechanistic model",
     "Қолдау тапқан байланыс, механизм — түсіндірме модель"
    ],
    [
     "Молекулярную работу каналов у этого пациента напрямую не записывали.",
     "Molecular channel activity was not recorded directly in this patient.",
     "Осы пациенттің молекулалық арна қызметі тікелей жазылмаған."
    ],
    [
     "Наблюдение и физиологическая модель дают разные виды доказательств; наблюдение не заменяет записи активности каналов.",
     "Clinical observation and a physiological model are different evidence; the former does not replace direct channel recordings.",
     "Клиникалық бақылау мен физиологиялық модель — дәлелдің екі түрі; бақылау арналарды тікелей тіркеуді алмастырмайды."
    ]
   ],
   [
    "b",
    [
     "Точная доля инактивированных каналов измерена",
     "An exact fraction of inactivated channels was measured",
     "Инактивацияланған арналардың нақты үлесі өлшенді"
    ],
    [
     "В исследовании нет такого измерения.",
     "No such measurement is reported.",
     "Зерттеуде мұндай өлшем жоқ."
    ],
    [
     "Что отличает этот вариант: В исследовании нет такого измерения.",
     "What distinguishes this choice: No such measurement is reported.",
     "Бұл нұсқаның айырмасы: Зерттеуде мұндай өлшем жоқ."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m4R42(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m4R42Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"published-case",documented:meta.documented.map(copy),adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-4-"+m4R42Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
