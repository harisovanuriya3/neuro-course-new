import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m4R54Id = "vp42plus-m04-07";
const meta = {
 "title": [
  "Две минуты неустойчивой походки",
  "Two minutes of unsteady walking",
  "Екі минуттық теңселген жүріс"
 ],
 "opening": [
  "Десятилетний мальчик во время некоторых коротких эпизодов внезапно начинает шататься, оставаясь в сознании. Семья принесла видеозаписи.",
  "A 10-year-old boy has brief episodes of sudden unsteadiness while remaining responsive. His family brought home videos.",
  "10 жастағы бала қысқа эпизодтарда кенет теңселеді, бірақ есі сақталады. Отбасы бейнежазба әкелген."
 ],
 "profile": [
  "Опубликованный случай: ребёнок, 10 лет",
  "Published case: 10-year-old boy",
  "Жарияланған жағдай: 10 жастағы бала"
 ],
 "summary": [
  "Сниженный калиевый ток Kv1.1 согласуется с изменённой возбудимостью аксонов; выраженность кратких приступов и клеточный механизм оценивают независимо.",
  "Reduced Kv1.1 potassium current fits altered axonal excitability; attack severity and the cell mechanism are assessed separately.",
  "Kv1.1 калий тогының төмендеуі аксон қозғыштығының өзгеруіне сай; ұстама ауырлығы мен жасушалық механизм бөлек бағаланады."
 ],
 "documented": [
  [
   "Эпизоды 2–3 минуты, с сохранённым сознанием.",
   "Episodes last 2–3 minutes with preserved responsiveness.",
   "2–3 минуттық эпизодта сана сақталады."
  ],
  [
   "На видео миокимия вокруг глаз и в пальцах.",
   "Home video shows myokymia around the eyes and in the fingers.",
   "Бейнеде көз айналасы мен саусақта миокимия байқалады."
  ],
  [
   "Обнаружен вариант KCNA1 p.Gly311Asp; в клеточной модели токовый ответ уменьшен.",
   "The KCNA1 p.Gly311Asp variant was found, with reduced current in the cell model.",
   "KCNA1 p.Gly311Asp нұсқасы табылып, жасушалық модельде ток әлсіреген."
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
 "citation": "Karalok et al. (2018), Identification of a New de Novo Mutation Underlying Regressive Episodic Ataxia Type I. DOI 10.3389/fneur.2018.00587",
 "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6094999/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Время события",
   "Episode duration",
   "Оқиға ұзақтығы"
  ],
  "situation": [
   "На видео отмечены момент начала и момент восстановления.",
   "Video timestamps mark onset and recovery.",
   "Бейнеде бастау мен қалпына келу уақыты белгіленген."
  ],
  "newData": [
   "Эпизоды начинались внезапно, продолжались 2–3 минуты; ребёнок мог отвечать.",
   "Events began abruptly, lasted 2–3 minutes and allowed appropriate responses.",
   "Оқиға кенет басталып, 2–3 минутта аяқталған; бала жауап бере алған."
  ],
  "task": [
   "Какая характеристика точнее всего поддержана записью?",
   "Which description is best supported?",
   "Жазбаға қай сипаттама барынша сәйкес?"
  ],
  "mechanism": [
   "Длительность и сохранённая реакция характеризуют приступ, не устанавливая генетику сами по себе.",
   "Duration and preserved responsiveness characterize an episode without establishing its genetics.",
   "Ұзақтық пен жауаптың сақталуы эпизодты сипаттайды, бірақ генетиканы анықтамайды."
  ],
  "options": [
   [
    "a",
    [
     "Краткая приступообразная неустойчивость с сохранением ответа",
     "Brief episodic unsteadiness with preserved responsiveness",
     "Жауабы сақталған қысқа ұстамалы теңсіздік"
    ],
    [
     "Эпизоды начинались внезапно, продолжались 2–3 минуты; ребёнок мог отвечать.",
     "Events began abruptly, lasted 2–3 minutes and allowed appropriate responses.",
     "Оқиға кенет басталып, 2–3 минутта аяқталған; бала жауап бере алған."
    ],
    [
     "Длительность и сохранённая реакция характеризуют приступ, не устанавливая генетику сами по себе.",
     "Duration and preserved responsiveness characterize an episode without establishing its genetics.",
     "Ұзақтық пен жауаптың сақталуы эпизодты сипаттайды, бірақ генетиканы анықтамайды."
    ]
   ],
   [
    "b",
    [
     "Постоянная невозможность ходить",
     "Persistent inability to walk",
     "Тұрақты жүре алмау"
    ],
    [
     "Приступы краткие; между ними походку оценивают отдельно.",
     "Events are brief; gait is assessed separately between them.",
     "Ұстама қысқа; арасында жүріс бөлек бағаланады."
    ],
    [
     "Что отличает этот вариант: Приступы краткие; между ними походку оценивают отдельно.",
     "What distinguishes this choice: Events are brief; gait is assessed separately between them.",
     "Бұл нұсқаның айырмасы: Ұстама қысқа; арасында жүріс бөлек бағаланады."
    ]
   ],
   [
    "c",
    [
     "Доказанная потеря сознания",
     "Proven loss of consciousness",
     "Дәлелденген ес жоғалуы"
    ],
    [
     "Мальчик продолжал отвечать на вопросы.",
     "He remained able to answer questions.",
     "Бала сұраққа жауап берген."
    ],
    [
     "Что отличает этот вариант: Мальчик продолжал отвечать на вопросы.",
     "What distinguishes this choice: He remained able to answer questions.",
     "Бұл нұсқаның айырмасы: Бала сұраққа жауап берген."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Что дополнило видео",
   "What video adds",
   "Бейне нені қосты?"
  ],
  "situation": [
   "Родители сняли лицо и руки во время эпизода.",
   "Family video captures the face and hands during an event.",
   "Отбасы эпизодта бет пен қолды түсірген."
  ],
  "newData": [
   "Вокруг глаза и в пальцах отмечены волнообразные мелкие движения.",
   "Small rippling movements were noted around the eye and in the fingers.",
   "Көз айналасы мен саусақта ұсақ толқын тәрізді қимыл көрінген."
  ],
  "task": [
   "Какой феномен может подсказать эта деталь?",
   "Which sign does the detail suggest?",
   "Бұл дерек қай белгіні нұсқайды?"
  ],
  "mechanism": [
   "Миокимия — видимые мелкие волнообразные сокращения; её не нужно смешивать с неустойчивой походкой.",
   "Myokymia is fine rippling muscle activity, distinct from gait imbalance.",
   "Миокимия — ұсақ толқын тәрізді бұлшықет қимылы; ол теңселген жүрістен бөлек."
  ],
  "options": [
   [
    "b",
    [
     "Только нистагм глазного яблока",
     "Nystagmus of the eyeball alone",
     "Тек көз алмасының нистагмы"
    ],
    [
     "Сокращения видны в тканях вокруг глаза и в пальцах.",
     "The movements involve tissues around the eye and fingers.",
     "Көз маңындағы тін мен саусақ қимылы көрінеді."
    ],
    [
     "Что отличает этот вариант: Сокращения видны в тканях вокруг глаза и в пальцах.",
     "What distinguishes this choice: The movements involve tissues around the eye and fingers.",
     "Бұл нұсқаның айырмасы: Көз маңындағы тін мен саусақ қимылы көрінеді."
    ]
   ],
   [
    "c",
    [
     "Одиночное постоянное сокращение всей руки",
     "One sustained contraction of the whole arm",
     "Бүкіл қолдың бір ұзақ жиырылуы"
    ],
    [
     "Описаны мелкие локальные движения.",
     "Small focal ripples were described.",
     "Ұсақ жергілікті қимылдар сипатталған."
    ],
    [
     "Что отличает этот вариант: Описаны мелкие локальные движения.",
     "What distinguishes this choice: Small focal ripples were described.",
     "Бұл нұсқаның айырмасы: Ұсақ жергілікті қимылдар сипатталған."
    ]
   ],
   [
    "a",
    [
     "Миокимия как отдельный двигательный признак",
     "Myokymia as a distinct motor sign",
     "Бөлек қимыл белгісі ретінде миокимия"
    ],
    [
     "Вокруг глаза и в пальцах отмечены волнообразные мелкие движения.",
     "Small rippling movements were noted around the eye and in the fingers.",
     "Көз айналасы мен саусақта ұсақ толқын тәрізді қимыл көрінген."
    ],
    [
     "Миокимия — видимые мелкие волнообразные сокращения; её не нужно смешивать с неустойчивой походкой.",
     "Myokymia is fine rippling muscle activity, distinct from gait imbalance.",
     "Миокимия — ұсақ толқын тәрізді бұлшықет қимылы; ол теңселген жүрістен бөлек."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "local",
  "title": [
   "Осмотр вне приступов",
   "Between events",
   "Ұстама арасы"
  ],
  "situation": [
   "Клинические пробы проведены вне описанного события.",
   "Routine testing was performed outside the event.",
   "Клиникалық сынама ұстамадан тыс өткізілген."
  ],
  "newData": [
   "Вне приступов неврологический осмотр был нормальным; рутинные МРТ и ЭЭГ не показали отклонений.",
   "Interval examination was normal, and routine MRI and EEG were unremarkable.",
   "Ұстама арасы неврологиялық тексеру қалыпты; әдеттегі МРТ мен ЭЭГ ауытқу көрсетпеген."
  ],
  "task": [
   "Как это влияет на интерпретацию домашних эпизодов?",
   "How do these results affect interpretation of the observed spells?",
   "Бұл нәтижелер үйдегі оқиғаны түсіндіруге қалай әсер етеді?"
  ],
  "mechanism": [
   "Нормальный межприступный осмотр совместим с эпизодическим нарушением и не отменяет задокументированные признаки.",
   "A normal interval examination is compatible with an episodic disorder and does not negate recorded signs.",
   "Қалыпты аралық тексеру эпизодтық бұзылыспен үйлеседі және тіркелген белгіні жоққа шығармайды."
  ],
  "options": [
   [
    "b",
    [
     "Нормальная МРТ опровергает домашнее видео",
     "Normal MRI refutes the video",
     "Қалыпты МРТ бейнені жоққа шығарады"
    ],
    [
     "Снимок и видео относятся к разным видам наблюдения.",
     "Imaging and video assess different things.",
     "Сурет пен бейне әртүрлі нәрсені бағалайды."
    ],
    [
     "Что отличает этот вариант: Снимок и видео относятся к разным видам наблюдения.",
     "What distinguishes this choice: Imaging and video assess different things.",
     "Бұл нұсқаның айырмасы: Сурет пен бейне әртүрлі нәрсені бағалайды."
    ]
   ],
   [
    "a",
    [
     "Событие и межприступный статус нужно сравнивать",
     "Compare events and interval status separately",
     "Оқиға мен аралық күйді бөлек салыстыру қажет"
    ],
    [
     "Вне приступов неврологический осмотр был нормальным; рутинные МРТ и ЭЭГ не показали отклонений.",
     "Interval examination was normal, and routine MRI and EEG were unremarkable.",
     "Ұстама арасы неврологиялық тексеру қалыпты; әдеттегі МРТ мен ЭЭГ ауытқу көрсетпеген."
    ],
    [
     "Нормальный межприступный осмотр совместим с эпизодическим нарушением и не отменяет задокументированные признаки.",
     "A normal interval examination is compatible with an episodic disorder and does not negate recorded signs.",
     "Қалыпты аралық тексеру эпизодтық бұзылыспен үйлеседі және тіркелген белгіні жоққа шығармайды."
    ]
   ],
   [
    "c",
    [
     "ЭЭГ определяет точную функцию калиевого канала",
     "EEG defines exact potassium channel function",
     "ЭЭГ калий арнасының қызметін дәл анықтайды"
    ],
    [
     "Канальные измерения выполнены отдельно.",
     "Channel properties were investigated separately.",
     "Арна қасиеті бөлек зерттелді."
    ],
    [
     "Что отличает этот вариант: Канальные измерения выполнены отдельно.",
     "What distinguishes this choice: Channel properties were investigated separately.",
     "Бұл нұсқаның айырмасы: Арна қасиеті бөлек зерттелді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Сопоставление с клеточным экспериментом",
   "Correlating with the cell experiment",
   "Жасушалық тәжірибемен салыстыру"
  ],
  "situation": [
   "Генетическое наблюдение проверили на клеточной модели.",
   "The genetic finding was examined in a cell model.",
   "Генетикалық дерек жасушалық модельде тексерілді."
  ],
  "newData": [
   "Вариант KCNA1 p.Gly311Asp даёт значительно меньший калиевый ток, чем канал сравнения.",
   "KCNA1 p.Gly311Asp yields markedly smaller potassium current than the reference channel.",
   "KCNA1 p.Gly311Asp қалыпты арнадан әлдеқайда аз калий тогын өткізген."
  ],
  "task": [
   "Что подтверждает эксперимент отдельно от видео?",
   "What does the experiment establish independently of the video?",
   "Тәжірибе бейнеден бөлек нені қолдайды?"
  ],
  "mechanism": [
   "Эксперимент показывает изменённую функцию канала, которую нельзя напрямую измерить по выраженности походки.",
   "It demonstrates altered channel function, which cannot be read directly from gait severity.",
   "Тәжірибе жүріс ауырлығынан тікелей өлшенбейтін арна қызметінің өзгерісін көрсетеді."
  ],
  "options": [
   [
    "c",
    [
     "В клеточной модели патологических изменений не было",
     "No abnormalities were found in the cell model",
     "Жасушалық модельде ауытқу табылмады"
    ],
    [
     "Токи отличались от сравнения.",
     "Currents differed from the reference.",
     "Ток қалыпты нұсқадан өзгеше болған."
    ],
    [
     "Что отличает этот вариант: Токи отличались от сравнения.",
     "What distinguishes this choice: Currents differed from the reference.",
     "Бұл нұсқаның айырмасы: Ток қалыпты нұсқадан өзгеше болған."
    ]
   ],
   [
    "b",
    [
     "Из видео количественно получен тот же ток",
     "Video yielded the same current value",
     "Бейнеден сол токтың сандық мәні алынды"
    ],
    [
     "Ток регистрировали в отдельном лабораторном опыте.",
     "Current was recorded in a separate laboratory experiment.",
     "Ток бөлек зертхана тәжірибесінде тіркелген."
    ],
    [
     "Что отличает этот вариант: Ток регистрировали в отдельном лабораторном опыте.",
     "What distinguishes this choice: Current was recorded in a separate laboratory experiment.",
     "Бұл нұсқаның айырмасы: Ток бөлек зертхана тәжірибесінде тіркелген."
    ]
   ],
   [
    "a",
    [
     "Снижен функциональный вклад Kv1.1",
     "Kv1.1 functional contribution is reduced",
     "Kv1.1 қызметінің үлесі азайған"
    ],
    [
     "Вариант KCNA1 p.Gly311Asp даёт значительно меньший калиевый ток, чем канал сравнения.",
     "KCNA1 p.Gly311Asp yields markedly smaller potassium current than the reference channel.",
     "KCNA1 p.Gly311Asp қалыпты арнадан әлдеқайда аз калий тогын өткізген."
    ],
    [
     "Эксперимент показывает изменённую функцию канала, которую нельзя напрямую измерить по выраженности походки.",
     "It demonstrates altered channel function, which cannot be read directly from gait severity.",
     "Тәжірибе жүріс ауырлығынан тікелей өлшенбейтін арна қызметінің өзгерісін көрсетеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Возбудимость и реполяризация",
   "Excitability and repolarization",
   "Қозғыштық және реполяризация"
  ],
  "situation": [
   "Преподаватель просит связать выход калия и повторные разряды.",
   "The tutor asks how outward potassium current relates to repeated firing.",
   "Оқытушы калийдің сыртқа ағуын қайталама разрядпен байланыстыруды сұрайды."
  ],
  "newData": [
   "Kv1.1 участвует в ограничении возбудимости нейронов и аксонов.",
   "Kv1.1 helps limit neuronal and axonal excitability.",
   "Kv1.1 нейрон мен аксон қозғыштығын шектеуге көмектеседі."
  ],
  "task": [
   "Какой принцип связывает меньший ток с гипервозбудимостью?",
   "What principle links reduced current to hyperexcitability?",
   "Аз токты жоғары қозғыштықпен қандай қағида байланыстырады?"
  ],
  "mechanism": [
   "Слабее выходящий ток означает меньшую электрическую стабилизацию при возбуждении, но фенотип не читается из тока линейно.",
   "Less outward current means weaker electrical stabilization during excitation, but phenotype does not scale simply with current.",
   "Калийдің сыртқа тогы азайса, қозу кезіндегі электр тұрақтылығы төмендейді, бірақ фенотип токпен тура өзгермейді."
  ],
  "options": [
   [
    "a",
    [
     "Снижается резерв реполяризации",
     "Repolarizing reserve is reduced",
     "Реполяризация қоры азаяды"
    ],
    [
     "Kv1.1 участвует в ограничении возбудимости нейронов и аксонов.",
     "Kv1.1 helps limit neuronal and axonal excitability.",
     "Kv1.1 нейрон мен аксон қозғыштығын шектеуге көмектеседі."
    ],
    [
     "Слабее выходящий ток означает меньшую электрическую стабилизацию при возбуждении, но фенотип не читается из тока линейно.",
     "Less outward current means weaker electrical stabilization during excitation, but phenotype does not scale simply with current.",
     "Калийдің сыртқа тогы азайса, қозу кезіндегі электр тұрақтылығы төмендейді, бірақ фенотип токпен тура өзгермейді."
    ]
   ],
   [
    "c",
    [
     "Калиевые каналы определяют абсолютную силу каждой мышцы",
     "Potassium channels determine the exact force of every muscle",
     "Калий арналары әр бұлшықеттің нақты күшін анықтайды"
    ],
    [
     "Мышечная сила зависит и от других уровней регуляции.",
     "Muscle power also depends on other levels of control.",
     "Бұлшықет күші басқа реттеу деңгейлеріне де тәуелді."
    ],
    [
     "Что отличает этот вариант: Мышечная сила зависит и от других уровней регуляции.",
     "What distinguishes this choice: Muscle power also depends on other levels of control.",
     "Бұл нұсқаның айырмасы: Бұлшықет күші басқа реттеу деңгейлеріне де тәуелді."
    ]
   ],
   [
    "b",
    [
     "Реполяризация всегда быстрее при меньшем выходе калия",
     "Less outward potassium always speeds repolarization",
     "Калий азырақ шықса, реполяризация үнемі жылдамдайды"
    ],
    [
     "Такое направление не следует из уменьшенного выходящего тока.",
     "A smaller outward current does not imply faster repolarization.",
     "Сыртқы токтың азаюынан жылдамырақ реполяризация шықпайды."
    ],
    [
     "Что отличает этот вариант: Такое направление не следует из уменьшенного выходящего тока.",
     "What distinguishes this choice: A smaller outward current does not imply faster repolarization.",
     "Бұл нұсқаның айырмасы: Сыртқы токтың азаюынан жылдамырақ реполяризация шықпайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "synthesis",
  "title": [
   "Что не предсказать по варианту",
   "Limits of variant-based predictions",
   "Нұсқадан не болжанбайды?"
  ],
  "situation": [
   "В наблюдении частота эпизодов со временем уменьшалась.",
   "Attack frequency declined over time in this report.",
   "Осы жағдайда ұстама жиілігі уақыт өте азайған."
  ],
  "newData": [
   "Клеточное исследование и отдельное клиническое наблюдение поддерживают связь, но не являются прогнозом для всех носителей.",
   "Cell experiments and this individual case support association, not a prognosis for all carriers.",
   "Жасушалық тәжірибе мен жеке жағдай байланысты қолдайды, бірақ барлық тасымалдаушыға болжам емес."
  ],
  "task": [
   "Какой вывод корректно передать?",
   "Which conclusion is appropriate to communicate?",
   "Қай қорытындыны жеткізу дұрыс?"
  ],
  "mechanism": [
   "Совпадение клинической картины, варианта и функционального анализа усиливает вывод о каналопатии, но не устанавливает универсального течения.",
   "Clinical, genetic and functional alignment supports a channelopathy but does not establish a universal course.",
   "Клиникалық, генетикалық және функционалдық сәйкестік арна бұзылысын қолдайды, бірақ бәріне бірдей ағымды бекітпейді."
  ],
  "options": [
   [
    "c",
    [
     "Функциональное исследование не добавило доказательств",
     "Functional testing supplied no evidence",
     "Функционалдық тексеру дәлел қоспады"
    ],
    [
     "Прямое изменение тока даёт отдельную линию доказательств.",
     "Altered current is independent evidence.",
     "Токтың өзгеруі бөлек дәлел береді."
    ],
    [
     "Что отличает этот вариант: Прямое изменение тока даёт отдельную линию доказательств.",
     "What distinguishes this choice: Altered current is independent evidence.",
     "Бұл нұсқаның айырмасы: Токтың өзгеруі бөлек дәлел береді."
    ]
   ],
   [
    "a",
    [
     "Связь с каналом поддержана, индивидуальная динамика вариабельна",
     "Channel involvement is supported; individual course can vary",
     "Арнамен байланыс қолдау тапты, жеке ағым өзгермелі"
    ],
    [
     "Клеточное исследование и отдельное клиническое наблюдение поддерживают связь, но не являются прогнозом для всех носителей.",
     "Cell experiments and this individual case support association, not a prognosis for all carriers.",
     "Жасушалық тәжірибе мен жеке жағдай байланысты қолдайды, бірақ барлық тасымалдаушыға болжам емес."
    ],
    [
     "Совпадение клинической картины, варианта и функционального анализа усиливает вывод о каналопатии, но не устанавливает универсального течения.",
     "Clinical, genetic and functional alignment supports a channelopathy but does not establish a universal course.",
     "Клиникалық, генетикалық және функционалдық сәйкестік арна бұзылысын қолдайды, бірақ бәріне бірдей ағымды бекітпейді."
    ]
   ],
   [
    "b",
    [
     "У всех пациентов приступы исчезают в одинаковый срок",
     "All attacks resolve at the same age in every patient",
     "Барлық пациентте ұстама бір уақытта жоғалады"
    ],
    [
     "Одно наблюдение не устанавливает такое правило.",
     "A single case does not establish this rule.",
     "Бір жағдай мұндай ережені бекітпейді."
    ],
    [
     "Что отличает этот вариант: Одно наблюдение не устанавливает такое правило.",
     "What distinguishes this choice: A single case does not establish this rule.",
     "Бұл нұсқаның айырмасы: Бір жағдай мұндай ережені бекітпейді."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m4R54(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m4R54Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"published-case",documented:meta.documented.map(copy),adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-4-"+m4R54Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
