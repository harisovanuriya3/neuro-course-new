import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m25R53Id = "vp42plus-m25-05";
const meta = {
 "title": [
  "Слова на карточках",
  "Words on cards",
  "Карточкадағы сөздер"
 ],
 "opening": [
  "У участника исследования прогрессировала трудность называния предметов. Специалисты сравнили слова, которые человек повторял, и слова вне практики.",
  "A research participant had progressive difficulty naming objects. Clinicians compared practiced words with words that were not trained.",
  "Зерттеуге қатысушының зат атаудағы қиындығы біртіндеп күшейген. Мамандар жаттыққан және жаттықпаған сөздерді салыстырды."
 ],
 "profile": [
  "Опубликованная клиническая история: участник с прогрессирующей афазией",
  "Published patient: participant with progressive aphasia",
  "Жарияланған жағдай: үдемелі афазиясы бар қатысушы"
 ],
 "summary": [
  "Улучшение извлечения конкретных слов возможно при прогрессирующем нарушении; перенос и сохранность навыка измеряют отдельно.",
  "Retrieval of specific words can improve despite progressive impairment; transfer and retention require separate assessment.",
  "Үдемелі бұзылысқа қарамастан кей сөзді еске түсіру жақсаруы мүмкін; берілу мен сақталу бөлек тексеріледі."
 ],
 "documented": [
  [
   "Семантический вариант первичной прогрессирующей афазии и ЧМТ в анамнезе.",
   "Semantic variant primary progressive aphasia with prior traumatic brain injury.",
   "Семантикалық нұсқалы бастапқы үдемелі афазия және бұрынғы бас-ми жарақаты."
  ],
  [
   "Оценивали 60 тренированных и 10 нетренированных слов.",
   "Sixty trained words and ten untrained words were assessed.",
   "Үйретілген 60 және үйретілмеген 10 сөз бағаланған."
  ],
  [
   "Число усвоенных тренированных слов оценено примерно в 35; перенос не продемонстрирован, эффект позднее уменьшался.",
   "About 35 trained words were gained; transfer was not shown and trained gains declined over follow-up.",
   "Үйретілген шамамен 35 сөз жақсарған; берілу көрсетілмеді, кейін әсер азайған."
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
 "citation": "Robinaugh et al. (2024), Computer-Based Naming Treatment for Semantic Variant Primary Progressive Aphasia With History of Traumatic Brain Injury",
 "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11000793/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Начальная жалоба",
   "Initial problem",
   "Бастапқы шағым"
  ],
  "situation": [
   "Участник не всегда называет знакомые предметы.",
   "The participant cannot consistently name familiar objects.",
   "Қатысушы таныс заттардың атын әрдайым айта алмайды."
  ],
  "newData": [
   "В статье указаны семантическая прогрессирующая афазия и ЧМТ в анамнезе.",
   "The paper documents semantic variant progressive aphasia and a history of brain trauma.",
   "Мақалада семантикалық үдемелі афазия мен бұрынғы бас-ми жарақаты жазылған."
  ],
  "task": [
   "Какой показатель соответствует этой жалобе напрямую?",
   "Which outcome directly addresses the complaint?",
   "Шағымға қай көрсеткіш тікелей сәйкес?"
  ],
  "mechanism": [
   "Правильное называние конкретного предъявленного предмета отражает доступ к слову в этой задаче.",
   "Correctly naming a presented item measures word retrieval in the task.",
   "Көрсетілген затты дұрыс атау осы тапсырмадағы сөзді еске түсіруді өлшейді."
  ],
  "options": [
   [
    "b",
    [
     "Скорость чтения случайных чисел",
     "Reading speed for unrelated numbers",
     "Кездейсоқ сандарды оқу жылдамдығы"
    ],
    [
     "Это не проверяет называние предметов.",
     "It does not test object naming.",
     "Бұл зат атауын тексермейді."
    ],
    [
     "Что отличает этот вариант: Это не проверяет называние предметов.",
     "What distinguishes this choice: It does not test object naming.",
     "Бұл нұсқаның айырмасы: Бұл зат атауын тексермейді."
    ]
   ],
   [
    "a",
    [
     "Точность самостоятельного называния",
     "Accuracy of independent naming",
     "Өздігінен дұрыс атау дәлдігі"
    ],
    [
     "В статье указаны семантическая прогрессирующая афазия и ЧМТ в анамнезе.",
     "The paper documents semantic variant progressive aphasia and a history of brain trauma.",
     "Мақалада семантикалық үдемелі афазия мен бұрынғы бас-ми жарақаты жазылған."
    ],
    [
     "Правильное называние конкретного предъявленного предмета отражает доступ к слову в этой задаче.",
     "Correctly naming a presented item measures word retrieval in the task.",
     "Көрсетілген затты дұрыс атау осы тапсырмадағы сөзді еске түсіруді өлшейді."
    ]
   ],
   [
    "c",
    [
     "Только наличие травмы в анамнезе",
     "History of injury alone",
     "Тек анамнездегі жарақат"
    ],
    [
     "Прошлая травма не измеряет текущую функцию.",
     "Prior injury does not measure current performance.",
     "Бұрынғы жарақат ағымдағы қызметті өлшемейді."
    ],
    [
     "Что отличает этот вариант: Прошлая травма не измеряет текущую функцию.",
     "What distinguishes this choice: Prior injury does not measure current performance.",
     "Бұл нұсқаның айырмасы: Бұрынғы жарақат ағымдағы қызметті өлшемейді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "exam",
  "title": [
   "Группа слов для контроля",
   "An untrained comparison list",
   "Үйретілмеген бақылау сөздері"
  ],
  "situation": [
   "Пробу повторяли в разные периоды наблюдения.",
   "Naming probes were repeated across phases.",
   "Атау сынамасы бірнеше кезеңде қайталанды."
  ],
  "newData": [
   "В исследовании 60 слов тренировались, а 10 слов не включили в практику.",
   "Sixty words were trained and ten were left untrained.",
   "Алпыс сөз жаттықтырылды, он сөз жаттығуға қосылмады."
  ],
  "task": [
   "Зачем нужна вторая группа слов?",
   "Why keep a separate set of words?",
   "Екінші сөз тобы не үшін керек?"
  ],
  "mechanism": [
   "Нетренированные слова позволяют независимо проверить перенос навыка.",
   "Untrained words provide an independent test of transfer.",
   "Үйретілмеген сөздер дағдының берілуін бөлек тексереді."
  ],
  "options": [
   [
    "c",
    [
     "Для измерения слухового порога",
     "To measure hearing thresholds",
     "Есту табалдырығын өлшеу"
    ],
    [
     "Обе группы проверяют называние.",
     "Both sets assess naming.",
     "Екі топ та атауды тексереді."
    ],
    [
     "Что отличает этот вариант: Обе группы проверяют называние.",
     "What distinguishes this choice: Both sets assess naming.",
     "Бұл нұсқаның айырмасы: Екі топ та атауды тексереді."
    ]
   ],
   [
    "b",
    [
     "Чтобы считать все 70 слов тренированными",
     "To count all seventy words as trained",
     "Жетпіс сөздің бәрін үйретілген деп санау"
    ],
    [
     "Группы намеренно не объединены.",
     "The sets were kept intentionally distinct.",
     "Топтар әдейі біріктірілмеді."
    ],
    [
     "Что отличает этот вариант: Группы намеренно не объединены.",
     "What distinguishes this choice: The sets were kept intentionally distinct.",
     "Бұл нұсқаның айырмасы: Топтар әдейі біріктірілмеді."
    ]
   ],
   [
    "a",
    [
     "Для обнаружения переноса вне выученного списка",
     "To detect transfer beyond the trained list",
     "Үйретілген тізімнен тыс берілуді анықтау"
    ],
    [
     "В исследовании 60 слов тренировались, а 10 слов не включили в практику.",
     "Sixty words were trained and ten were left untrained.",
     "Алпыс сөз жаттықтырылды, он сөз жаттығуға қосылмады."
    ],
    [
     "Нетренированные слова позволяют независимо проверить перенос навыка.",
     "Untrained words provide an independent test of transfer.",
     "Үйретілмеген сөздер дағдының берілуін бөлек тексереді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "local",
  "title": [
   "Обучение конкретным словам",
   "Learning specific words",
   "Нақты сөздерді үйрену"
  ],
  "situation": [
   "До и после обращения к подсказкам сравнили точность.",
   "Accuracy was examined before and after cue-based training.",
   "Нұсқаумен жаттығуға дейін және кейін атау дәлдігі бағаланды."
  ],
  "newData": [
   "Авторы оценили результат примерно в 35 дополнительно названных тренированных слов из 60.",
   "The authors estimated a gain of about 35 out of 60 trained words.",
   "Авторлар үйретілген 60 сөздің шамамен 35-і қосымша дұрыс аталғанын бағалады."
  ],
  "task": [
   "Что поддерживает этот результат?",
   "What does this result support?",
   "Бұл нәтиже нені қолдайды?"
  ],
  "mechanism": [
   "Изменение относится к целевым, многократно отрабатывавшимся названиям.",
   "The gain relates to targeted names that were practiced repeatedly.",
   "Жақсару қайта-қайта жаттыққан нысаналы атауларға қатысты."
  ],
  "options": [
   [
    "a",
    [
     "Освоение заметной части тренированного набора",
     "Learning a substantial part of the trained list",
     "Үйретілген тізімнің елеулі бөлігін меңгеру"
    ],
    [
     "Авторы оценили результат примерно в 35 дополнительно названных тренированных слов из 60.",
     "The authors estimated a gain of about 35 out of 60 trained words.",
     "Авторлар үйретілген 60 сөздің шамамен 35-і қосымша дұрыс аталғанын бағалады."
    ],
    [
     "Изменение относится к целевым, многократно отрабатывавшимся названиям.",
     "The gain relates to targeted names that were practiced repeatedly.",
     "Жақсару қайта-қайта жаттыққан нысаналы атауларға қатысты."
    ]
   ],
   [
    "c",
    [
     "Отсутствие какой-либо прибавки",
     "Absence of any gain",
     "Еш жақсару болмаған"
    ],
    [
     "Авторы оценили положительный результат в конкретном наборе.",
     "The authors estimated a positive change in the trained set.",
     "Авторлар нақты тізімде оң өзгеріс бағалаған."
    ],
    [
     "Что отличает этот вариант: Авторы оценили положительный результат в конкретном наборе.",
     "What distinguishes this choice: The authors estimated a positive change in the trained set.",
     "Бұл нұсқаның айырмасы: Авторлар нақты тізімде оң өзгеріс бағалаған."
    ]
   ],
   [
    "b",
    [
     "Восстановление всех слов языка",
     "Recovery of the entire vocabulary",
     "Тіл қорының толық қалпына келуі"
    ],
    [
     "Измерение относится к 60 словам практики.",
     "This measure concerns the 60 practiced words.",
     "Өлшем жаттыққан 60 сөзге қатысты."
    ],
    [
     "Что отличает этот вариант: Измерение относится к 60 словам практики.",
     "What distinguishes this choice: This measure concerns the 60 practiced words.",
     "Бұл нұсқаның айырмасы: Өлшем жаттыққан 60 сөзге қатысты."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "compare",
  "title": [
   "Проверка новых слов",
   "Testing untrained words",
   "Жаңа сөздерді тексеру"
  ],
  "situation": [
   "Нетренированный список анализировали отдельно.",
   "The untrained set was analyzed separately.",
   "Үйретілмеген тізім бөлек талданды."
  ],
  "newData": [
   "После практики переноса на эти названия не продемонстрировано.",
   "No improvement attributable to transfer was demonstrated for untrained names.",
   "Жаттығудан кейін бұл атауларға берілу көрсетілмеді."
  ],
  "task": [
   "Что важно не подменять?",
   "What distinction should be maintained?",
   "Қай айырманы сақтаған дұрыс?"
  ],
  "mechanism": [
   "Приобретение целевых ответов возможно без изменения способности называть новые предметы.",
   "Learning target responses can occur without better naming of untrained items.",
   "Нысаналы жауаптарды үйрену жаңа затты жақсырақ атаусыз да мүмкін."
  ],
  "options": [
   [
    "c",
    [
     "Перенос не проверялся",
     "Transfer was not examined",
     "Берілу тексерілмеді"
    ],
    [
     "Для проверки использовалась группа из десяти слов.",
     "A set of ten untrained words was used.",
     "Оған үйретілмеген он сөз қолданылған."
    ],
    [
     "Что отличает этот вариант: Для проверки использовалась группа из десяти слов.",
     "What distinguishes this choice: A set of ten untrained words was used.",
     "Бұл нұсқаның айырмасы: Оған үйретілмеген он сөз қолданылған."
    ]
   ],
   [
    "a",
    [
     "Освоение списка не равно обобщению",
     "List learning is not generalization",
     "Тізімді үйрену жалпылауға тең емес"
    ],
    [
     "После практики переноса на эти названия не продемонстрировано.",
     "No improvement attributable to transfer was demonstrated for untrained names.",
     "Жаттығудан кейін бұл атауларға берілу көрсетілмеді."
    ],
    [
     "Приобретение целевых ответов возможно без изменения способности называть новые предметы.",
     "Learning target responses can occur without better naming of untrained items.",
     "Нысаналы жауаптарды үйрену жаңа затты жақсырақ атаусыз да мүмкін."
    ]
   ],
   [
    "b",
    [
     "Отсутствие общего переноса отменяет улучшение в тренировке",
     "Lack of transfer cancels trained improvement",
     "Берілудің болмауы үйренген жақсаруды жоққа шығарады"
    ],
    [
     "У двух результатов разные списки и критерии.",
     "The outcomes concern different item sets.",
     "Нәтижелер тізімдері әртүрлі."
    ],
    [
     "Что отличает этот вариант: У двух результатов разные списки и критерии.",
     "What distinguishes this choice: The outcomes concern different item sets.",
     "Бұл нұсқаның айырмасы: Нәтижелер тізімдері әртүрлі."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "mechanism",
  "title": [
   "Сохранность через время",
   "Retention over time",
   "Уақыт өте сақталу"
  ],
  "situation": [
   "После завершения тренировочного периода провели повторные пробы.",
   "Naming was tested again after the training period.",
   "Жаттығу біткеннен кейін атау сынамасы қайталанды."
  ],
  "newData": [
   "При последующем наблюдении точность названий тренированных предметов постепенно снижалась.",
   "During follow-up, accuracy for trained names declined gradually.",
   "Кейінгі бақылауда үйретілген заттарды атау дәлдігі біртіндеп төмендеген."
  ],
  "task": [
   "Чем сохранность отличается от переноса?",
   "How does retention differ from transfer?",
   "Сақталу мен берілу қалай ерекшеленеді?"
  ],
  "mechanism": [
   "Сохранность относится к тем же словам через время, перенос — к другим словам и условиям.",
   "Retention concerns the same items over time; transfer concerns different items or settings.",
   "Сақталу — сол сөздерді уақыт өте айту; берілу — басқа сөздер не жағдайлар."
  ],
  "options": [
   [
    "a",
    [
     "Удержание навыка и его обобщение — разные исходы",
     "Retention and generalization are distinct outcomes",
     "Дағдының сақталуы мен жалпылауы — бөлек нәтиже"
    ],
    [
     "При последующем наблюдении точность названий тренированных предметов постепенно снижалась.",
     "During follow-up, accuracy for trained names declined gradually.",
     "Кейінгі бақылауда үйретілген заттарды атау дәлдігі біртіндеп төмендеген."
    ],
    [
     "Сохранность относится к тем же словам через время, перенос — к другим словам и условиям.",
     "Retention concerns the same items over time; transfer concerns different items or settings.",
     "Сақталу — сол сөздерді уақыт өте айту; берілу — басқа сөздер не жағдайлар."
    ]
   ],
   [
    "b",
    [
     "Оба исхода измеряют только один день",
     "Both outcomes measure one day only",
     "Екі нәтиже тек бір күнді өлшейді"
    ],
    [
     "Наблюдение охватывало месяцы.",
     "Follow-up extended over months.",
     "Бақылау бірнеше айға созылған."
    ],
    [
     "Что отличает этот вариант: Наблюдение охватывало месяцы.",
     "What distinguishes this choice: Follow-up extended over months.",
     "Бұл нұсқаның айырмасы: Бақылау бірнеше айға созылған."
    ]
   ],
   [
    "c",
    [
     "Позднее снижение означает отсутствие ранней прибавки",
     "Later decline means there was no early gain",
     "Кейінгі төмендеу ерте жақсару болмағанын көрсетеді"
    ],
    [
     "Ранняя прибавка и поздняя устойчивость оцениваются раздельно.",
     "Early improvement and later durability are evaluated separately.",
     "Ерте жақсару мен кейінгі тұрақтылық бөлек бағаланады."
    ],
    [
     "Что отличает этот вариант: Ранняя прибавка и поздняя устойчивость оцениваются раздельно.",
     "What distinguishes this choice: Early improvement and later durability are evaluated separately.",
     "Бұл нұсқаның айырмасы: Ерте жақсару мен кейінгі тұрақтылық бөлек бағаланады."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "synthesis",
  "title": [
   "Три результата в заключении",
   "Three outcomes in the conclusion",
   "Қорытындыдағы үш нәтиже"
  ],
  "situation": [
   "В итоговой записи разделили обучение, перенос и сохранность.",
   "The final review separates acquisition, transfer and retention.",
   "Қорытынды үйрену, берілу мен сақталуды ажыратты."
  ],
  "newData": [
   "Целевые слова улучшились, перенос не показан, позднее часть эффекта утрачена.",
   "Targets improved, transfer was not shown, and some gains later faded.",
   "Нысаналы сөздер жақсарды, берілу көрсетілмеді, әсердің бөлігі кейін азайды."
  ],
  "task": [
   "Каков предел вывода из одного случая?",
   "What is the limit of the single-case inference?",
   "Бір жағдайдан қорытындының шегі қандай?"
  ],
  "mechanism": [
   "Индивидуальное выполнение может улучшиться при прогрессирующем заболевании, не доказывая остановку болезни или эффект для всех.",
   "Individual performance can improve despite progression without proving disease arrest or a universal effect.",
   "Үдемелі ауруда жеке нәтиже жақсаруы мүмкін, бірақ аурудың тоқтағанын не бәріне әсерін дәлелдемейді."
  ],
  "options": [
   [
    "b",
    [
     "Установлено излечение прогрессирующей афазии",
     "Progressive aphasia was cured",
     "Үдемелі афазия жазылды"
    ],
    [
     "Называние не измеряет остановку заболевания.",
     "Naming tests do not establish disease arrest.",
     "Атау сынамасы аурудың тоқтауын өлшемейді."
    ],
    [
     "Что отличает этот вариант: Называние не измеряет остановку заболевания.",
     "What distinguishes this choice: Naming tests do not establish disease arrest.",
     "Бұл нұсқаның айырмасы: Атау сынамасы аурудың тоқтауын өлшемейді."
    ]
   ],
   [
    "c",
    [
     "Подход обязан одинаково помочь всем",
     "The approach must help everyone equally",
     "Әдіс бәріне бірдей көмектесуге тиіс"
    ],
    [
     "Один клинический участник не даёт такой гарантии.",
     "One participant cannot justify that guarantee.",
     "Бір қатысушы мұндай кепіл бермейді."
    ],
    [
     "Что отличает этот вариант: Один клинический участник не даёт такой гарантии.",
     "What distinguishes this choice: One participant cannot justify that guarantee.",
     "Бұл нұсқаның айырмасы: Бір қатысушы мұндай кепіл бермейді."
    ]
   ],
   [
    "a",
    [
     "Продемонстрировано ограниченное обучение в одном случае",
     "A limited learning benefit was demonstrated in one case",
     "Бір жағдайда шектеулі үйрену пайдасы көрсетілді"
    ],
    [
     "Целевые слова улучшились, перенос не показан, позднее часть эффекта утрачена.",
     "Targets improved, transfer was not shown, and some gains later faded.",
     "Нысаналы сөздер жақсарды, берілу көрсетілмеді, әсердің бөлігі кейін азайды."
    ],
    [
     "Индивидуальное выполнение может улучшиться при прогрессирующем заболевании, не доказывая остановку болезни или эффект для всех.",
     "Individual performance can improve despite progression without proving disease arrest or a universal effect.",
     "Үдемелі ауруда жеке нәтиже жақсаруы мүмкін, бірақ аурудың тоқтағанын не бәріне әсерін дәлелдемейді."
    ]
   ]
  ],
  "correct": 2
 }
] as const;
export function m25R53(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m25R53Id,moduleId:25,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"published-case",documented:meta.documented.map(copy),adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-25-"+m25R53Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
