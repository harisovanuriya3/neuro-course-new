import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m25R52Id = "vp42plus-m25-04";
const meta = {
 "title": [
  "Разговор на фоне шума",
  "Conversation against background noise",
  "Шу ішіндегі әңгіме"
 ],
 "opening": [
  "У 47-летнего мужчины выраженная односторонняя потеря слуха. После подключения импланта он лучше слышит голоса, но не всегда разбирает слова в шуме.",
  "A fictional 47-year-old man has severe unilateral hearing loss. After implant activation he hears voices more readily but still struggles with words in noise.",
  "Ойдан шығарылған 47 жастағы ер адамның бір жақ естуі қатты төмендеген. Имплант қосылғаннан кейін дауысты жақсырақ естиді, бірақ шу ішінде сөзді әрдайым ажыратпайды."
 ],
 "profile": [
  "Вымышленный пациент, 47 лет",
  "Fictional 47-year-old man",
  "Ойдан шығарылған 47 жастағы ер адам"
 ],
 "summary": [
  "Доступ к новому слуховому входу и его использование мозгом оценивают разными пробами; частичное улучшение не равно нормализации.",
  "A new auditory input and the brain's use of it require different measures; partial improvement is not normalization.",
  "Жаңа есту кірісі мен мидың оны қолдануы бөлек сынамамен өлшенеді; ішінара жақсару қалыпқа толық келу емес."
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
 "citation": "Legris et al. (2020), Development of cortical auditory responses to speech in noise in unilaterally deaf adults following cochlear implantation. DOI 10.1371/journal.pone.0239487",
 "href": "https://pubmed.ncbi.nlm.nih.gov/32976532/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Слышать или понимать",
   "Hearing versus understanding",
   "Есту және түсіну"
  ],
  "situation": [
   "Пациент описывает разговор одним голосом и в группе.",
   "He contrasts one-to-one conversation and a group setting.",
   "Пациент жеке әңгіме мен топ ішіндегі тыңдауды салыстырады."
  ],
  "newData": [
   "В тишине голос слышен хорошо; на фоне нескольких говорящих слова теряются.",
   "Speech is audible in quiet, but words are lost with competing talkers.",
   "Тынышта дауыс естіледі, бәсекелес дауыстарда сөздер жоғалады."
  ],
  "task": [
   "Какие показатели нельзя смешивать?",
   "Which outcomes must be distinguished?",
   "Қай көрсеткіштерді араластырмау керек?"
  ],
  "mechanism": [
   "Обнаружение звука не гарантирует распознавание речевого содержания в конкурирующем шуме.",
   "Sound detection does not guarantee speech recognition in background noise.",
   "Дыбысты анықтау фондық шу ішіндегі сөзді тануға кепіл емес."
  ],
  "options": [
   [
    "b",
    [
     "Одна громкость определяет разборчивость",
     "Loudness alone defines speech recognition",
     "Дауыс қаттылығының өзі тануды анықтайды"
    ],
    [
     "Громкость и разборчивость меняются по-разному.",
     "Loudness and intelligibility vary independently.",
     "Қаттылық пен түсініктілік бөлек өзгереді."
    ],
    [
     "Что отличает этот вариант: Громкость и разборчивость меняются по-разному.",
     "What distinguishes this choice: Loudness and intelligibility vary independently.",
     "Бұл нұсқаның айырмасы: Қаттылық пен түсініктілік бөлек өзгереді."
    ]
   ],
   [
    "c",
    [
     "Один балл шума для всех пространственных условий",
     "A single noise score across all spatial arrangements",
     "Барлық орналасуға шу бойынша бір ортақ балл"
    ],
    [
     "Положение источников может менять трудность.",
     "Source positions may change task difficulty.",
     "Дыбыс көзінің орны қиындықты өзгерте алады."
    ],
    [
     "Что отличает этот вариант: Положение источников может менять трудность.",
     "What distinguishes this choice: Source positions may change task difficulty.",
     "Бұл нұсқаның айырмасы: Дыбыс көзінің орны қиындықты өзгерте алады."
    ]
   ],
   [
    "a",
    [
     "Порог слышимости и распознавание фразы",
     "Audibility and phrase recognition",
     "Естілу табалдырығы және сөзді тану"
    ],
    [
     "В тишине голос слышен хорошо; на фоне нескольких говорящих слова теряются.",
     "Speech is audible in quiet, but words are lost with competing talkers.",
     "Тынышта дауыс естіледі, бәсекелес дауыстарда сөздер жоғалады."
    ],
    [
     "Обнаружение звука не гарантирует распознавание речевого содержания в конкурирующем шуме.",
     "Sound detection does not guarantee speech recognition in background noise.",
     "Дыбысты анықтау фондық шу ішіндегі сөзді тануға кепіл емес."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Речь и шум с разных сторон",
   "Speech and noise from different sides",
   "Сөйлеу мен шудың екі жағы"
  ],
  "situation": [
   "При осмотре отдельно задают положение речи и шума.",
   "Speech and noise locations are specified separately.",
   "Тексеруде сөз бен шу орны бөлек белгіленді."
  ],
  "newData": [
   "В одной пробе речь идёт со стороны импланта, а шум — со стороны лучше слышащего уха.",
   "One condition places speech on the implanted side and noise on the better-hearing side.",
   "Бір сынамада сөйлеу имплант жағынан, ал шу жақсы еститін құлақ жағынан келеді."
  ],
  "task": [
   "Почему пространственные условия фиксируют?",
   "Why are positions fixed across assessments?",
   "Неге кеңістіктік жағдайлар бірдей сақталады?"
  ],
  "mechanism": [
   "Голова и разное качество входа от обоих ушей меняют доступность речи при том же уровне шума.",
   "Head shadow and asymmetric ear input can alter speech access at the same noise level.",
   "Бастың көлегейлеуі мен екі құлақ сигналының айырмасы сол шу деңгейінде сөз естілуін өзгертеді."
  ],
  "options": [
   [
    "b",
    [
     "Положение нужно только для измерения зрения",
     "Position is needed only to assess sight",
     "Орналасу тек көруді бағалау үшін қажет"
    ],
    [
     "Звуковая геометрия влияет на вход каждого уха.",
     "Acoustic geometry also affects the input to each ear.",
     "Дыбыс бағыты әр құлақтың кірісіне әсер етеді."
    ],
    [
     "Что отличает этот вариант: Звуковая геометрия влияет на вход каждого уха.",
     "What distinguishes this choice: Acoustic geometry also affects the input to each ear.",
     "Бұл нұсқаның айырмасы: Дыбыс бағыты әр құлақтың кірісіне әсер етеді."
    ]
   ],
   [
    "a",
    [
     "Иначе может измениться слышимость речи, а не способность пациента",
     "Speech access rather than the patient's ability could change",
     "Әйтпесе пациент қабілеті емес, сөздің естілуі өзгеруі мүмкін"
    ],
    [
     "В одной пробе речь идёт со стороны импланта, а шум — со стороны лучше слышащего уха.",
     "One condition places speech on the implanted side and noise on the better-hearing side.",
     "Бір сынамада сөйлеу имплант жағынан, ал шу жақсы еститін құлақ жағынан келеді."
    ],
    [
     "Голова и разное качество входа от обоих ушей меняют доступность речи при том же уровне шума.",
     "Head shadow and asymmetric ear input can alter speech access at the same noise level.",
     "Бастың көлегейлеуі мен екі құлақ сигналының айырмасы сол шу деңгейінде сөз естілуін өзгертеді."
    ]
   ],
   [
    "c",
    [
     "Два источника всегда полностью эквивалентны",
     "Two sound placements are always equivalent",
     "Екі дыбыс көзі үнемі толық тең"
    ],
    [
     "Направления могут менять отношение сигнал/шум.",
     "Directions can change the signal-to-noise relation.",
     "Бағыт сигнал-шу қатынасын өзгерте алады."
    ],
    [
     "Что отличает этот вариант: Направления могут менять отношение сигнал/шум.",
     "What distinguishes this choice: Directions can change the signal-to-noise relation.",
     "Бұл нұсқаның айырмасы: Бағыт сигнал-шу қатынасын өзгерте алады."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "local",
  "title": [
   "Сравнение в динамике",
   "Changes over time",
   "Уақыт бойынша өзгеріс"
  ],
  "situation": [
   "Через год повторили ту же конфигурацию с новым набором фраз.",
   "After one year the same spatial arrangement is repeated with new phrases.",
   "Бір жылдан соң сол орналасуда жаңа сөздер тізімімен тексерілді."
  ],
  "newData": [
   "На стороне импланта разбирается больше фраз, но итог хуже ориентира нормально слышащих слушателей.",
   "More phrases are recognized from the implant side, but performance remains below the normal-hearing benchmark.",
   "Имплант жағынан көбірек сөз танылады, бірақ нәтиже қалыпты еститіндердің межесінен төмен."
  ],
  "task": [
   "Как сформулировать функциональный результат?",
   "How should the functional outcome be stated?",
   "Функционалдық нәтижені қалай жазу керек?"
  ],
  "mechanism": [
   "Частичное улучшение в контролируемой пробе не равнозначно восстановлению нормального бинаурального слуха.",
   "Partial improvement in a controlled test does not imply normal binaural hearing.",
   "Бақыланған сынамадағы ішінара жақсару қалыпты екі құлақтық естуге тең емес."
  ],
  "options": [
   [
    "c",
    [
     "Слух не изменился ни на одном уровне",
     "Hearing did not change at any level",
     "Есту еш деңгейде өзгермеді"
    ],
    [
     "Доля распознанных фраз возросла.",
     "Phrase recognition improved.",
     "Танылған сөз үлесі артқан."
    ],
    [
     "Что отличает этот вариант: Доля распознанных фраз возросла.",
     "What distinguishes this choice: Phrase recognition improved.",
     "Бұл нұсқаның айырмасы: Танылған сөз үлесі артқан."
    ]
   ],
   [
    "b",
    [
     "Все пространственные задачи теперь нормальны",
     "All spatial listening tasks are now normal",
     "Барлық кеңістіктік тыңдау қалыпты"
    ],
    [
     "Проверена конкретная конфигурация, и остаточная разница есть.",
     "One arrangement was tested, with a residual gap.",
     "Бір жағдай тексерілді және айырма сақталады."
    ],
    [
     "Что отличает этот вариант: Проверена конкретная конфигурация, и остаточная разница есть.",
     "What distinguishes this choice: One arrangement was tested, with a residual gap.",
     "Бұл нұсқаның айырмасы: Бір жағдай тексерілді және айырма сақталады."
    ]
   ],
   [
    "a",
    [
     "Улучшение в проверенной конфигурации без нормализации",
     "Improvement in the tested setting without normalization",
     "Тексерілген жағдайда жақсарған, толық қалыпқа келмеген"
    ],
    [
     "На стороне импланта разбирается больше фраз, но итог хуже ориентира нормально слышащих слушателей.",
     "More phrases are recognized from the implant side, but performance remains below the normal-hearing benchmark.",
     "Имплант жағынан көбірек сөз танылады, бірақ нәтиже қалыпты еститіндердің межесінен төмен."
    ],
    [
     "Частичное улучшение в контролируемой пробе не равнозначно восстановлению нормального бинаурального слуха.",
     "Partial improvement in a controlled test does not imply normal binaural hearing.",
     "Бақыланған сынамадағы ішінара жақсару қалыпты екі құлақтық естуге тең емес."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "compare",
  "title": [
   "Корковый ответ",
   "Cortical response",
   "Қыртыстық жауап"
  ],
  "situation": [
   "Отдельно регистрируют слуховой вызванный потенциал.",
   "Auditory evoked potentials are recorded separately.",
   "Есту шақырылған потенциалы бөлек жазылады."
  ],
  "newData": [
   "В шуме выраженность акустического N1 выше при повторной записи, но не достигает контрольного паттерна.",
   "The acoustic N1 response in noise is larger at retest but remains below the reference pattern.",
   "Шуда қайта жазылған акустикалық N1 үлкенірек, бірақ бақылау үлгісіне жетпейді."
  ],
  "task": [
   "Что именно даёт N1 в этом сравнении?",
   "What does N1 add here?",
   "Бұл жерде N1 қандай мәлімет қосады?"
  ],
  "mechanism": [
   "Вызванный потенциал даёт физиологический коррелят обработки стимула, не прямой отчёт о понимании смысла.",
   "The evoked potential provides a physiological correlate of stimulus processing, not a direct measure of meaning.",
   "Шақырылған потенциал дыбыс өңдеудің физиологиялық көрсеткіші, мағынаны түсінудің тікелей өлшемі емес."
  ],
  "options": [
   [
    "a",
    [
     "Изменение обработки конкретного слухового стимула",
     "Change in processing a specific acoustic stimulus",
     "Нақты есту әсерін өңдеудің өзгеруі"
    ],
    [
     "В шуме выраженность акустического N1 выше при повторной записи, но не достигает контрольного паттерна.",
     "The acoustic N1 response in noise is larger at retest but remains below the reference pattern.",
     "Шуда қайта жазылған акустикалық N1 үлкенірек, бірақ бақылау үлгісіне жетпейді."
    ],
    [
     "Вызванный потенциал даёт физиологический коррелят обработки стимула, не прямой отчёт о понимании смысла.",
     "The evoked potential provides a physiological correlate of stimulus processing, not a direct measure of meaning.",
     "Шақырылған потенциал дыбыс өңдеудің физиологиялық көрсеткіші, мағынаны түсінудің тікелей өлшемі емес."
    ]
   ],
   [
    "c",
    [
     "Полностью восстановленная локализация любого звука",
     "Full localization of all sounds",
     "Кез келген дыбыс орнын толық анықтау"
    ],
    [
     "Запись получена для конкретного сигнала и условия шума.",
     "The recording pertains to one stimulus and noise condition.",
     "Жазба бір сигнал мен шу жағдайына қатысты."
    ],
    [
     "Что отличает этот вариант: Запись получена для конкретного сигнала и условия шума.",
     "What distinguishes this choice: The recording pertains to one stimulus and noise condition.",
     "Бұл нұсқаның айырмасы: Жазба бір сигнал мен шу жағдайына қатысты."
    ]
   ],
   [
    "b",
    [
     "Точный словарный запас пациента",
     "The patient's precise vocabulary",
     "Пациенттің нақты сөз қоры"
    ],
    [
     "N1 не измеряет словарь.",
     "N1 does not measure vocabulary.",
     "N1 сөз қорын өлшемейді."
    ],
    [
     "Что отличает этот вариант: N1 не измеряет словарь.",
     "What distinguishes this choice: N1 does not measure vocabulary.",
     "Бұл нұсқаның айырмасы: N1 сөз қорын өлшемейді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Адаптация или устройство",
   "Adaptation versus device input",
   "Бейімделу не құрылғы әсері"
  ],
  "situation": [
   "Данные получены после изменения входа и времени использования.",
   "Both input and experience changed between tests.",
   "Сынамалар арасында кіріс те, қолдану тәжірибесі де өзгерген."
  ],
  "newData": [
   "Записи до и через год отличаются, но промежуточных контролей в учебной карте нет.",
   "Baseline and year-one recordings differ, but the teaching chart has no interim control.",
   "Бастапқы және бір жылдық жазба өзгеше, бірақ оқу картасында аралық бақылау жоқ."
  ],
  "task": [
   "Какой вклад остаётся неразделённым?",
   "Which effects remain inseparable?",
   "Қай ықпалдар ажыратылмай қалды?"
  ],
  "mechanism": [
   "Различие между визитами может включать доступ к сигналу, опыт, настройку и адаптацию; одна пара точек их не разделяет.",
   "The change can reflect signal access, experience, fitting and adaptation; two time points do not separate them.",
   "Өзгеріске сигналға қолжетімділік, тәжірибе, баптау және бейімделу әсер етуі мүмкін; екі нүкте оларды ажыратпайды."
  ],
  "options": [
   [
    "c",
    [
     "Положение речи и шума в контрольной пробе",
     "Speech and noise placement in test conditions",
     "Сынамада сөз бен шудың орны"
    ],
    [
     "Расположение в эксперименте задано явно.",
     "The geometry is explicitly specified.",
     "Орналасу нақты көрсетілген."
    ],
    [
     "Что отличает этот вариант: Расположение в эксперименте задано явно.",
     "What distinguishes this choice: The geometry is explicitly specified.",
     "Бұл нұсқаның айырмасы: Орналасу нақты көрсетілген."
    ]
   ],
   [
    "a",
    [
     "Точный вклад корковой пластичности и улучшенного входа",
     "Exact contributions of cortical plasticity and improved input",
     "Қыртыстық икемділік пен жақсарған кірістің нақты үлесі"
    ],
    [
     "Записи до и через год отличаются, но промежуточных контролей в учебной карте нет.",
     "Baseline and year-one recordings differ, but the teaching chart has no interim control.",
     "Бастапқы және бір жылдық жазба өзгеше, бірақ оқу картасында аралық бақылау жоқ."
    ],
    [
     "Различие между визитами может включать доступ к сигналу, опыт, настройку и адаптацию; одна пара точек их не разделяет.",
     "The change can reflect signal access, experience, fitting and adaptation; two time points do not separate them.",
     "Өзгеріске сигналға қолжетімділік, тәжірибе, баптау және бейімделу әсер етуі мүмкін; екі нүкте оларды ажыратпайды."
    ]
   ],
   [
    "b",
    [
     "Наличие хотя бы одного из двух клинических визитов",
     "Whether at least one visit occurred",
     "Екі қабылдаудың кемі бірі болғаны"
    ],
    [
     "Обе точки описаны.",
     "Both visits are documented.",
     "Екі қабылдау да жазылған."
    ],
    [
     "Что отличает этот вариант: Обе точки описаны.",
     "What distinguishes this choice: Both visits are documented.",
     "Бұл нұсқаның айырмасы: Екі қабылдау да жазылған."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "synthesis",
  "title": [
   "Результат для пациента",
   "Outcome relevant to the patient",
   "Пациент үшін қорытынды"
  ],
  "situation": [
   "Составляют раздельную сводку поведения и физиологии.",
   "Behavioral and physiological outcomes are summarized separately.",
   "Мінездік және физиологиялық нәтижелер бөлек қорытындыланды."
  ],
  "newData": [
   "В заданном шуме выросло распознавание, а корковая реакция изменилась; остаточные трудности сохранились.",
   "Speech recognition and cortical responses changed in the tested noise, with residual difficulty.",
   "Тексерілген шу ішінде сөз тану және қыртыстық жауап өзгерді, қиындық әлі бар."
  ],
  "task": [
   "Какой вывод пригоден для объяснения динамики?",
   "Which conclusion best captures the change?",
   "Өзгерісті қай қорытынды жақсы сипаттайды?"
  ],
  "mechanism": [
   "Поведение и корковый ответ могут улучшаться совместно после появления входа, не становясь нормальными по всем тестам.",
   "Behavior and cortical responses can both improve after restored input without normalizing across tests.",
   "Кіріс қалпына келген соң мінездік және қыртыстық жауап бірге жақсаруы мүмкін, бірақ барлық сынамада қалыпты болмайды."
  ],
  "options": [
   [
    "a",
    [
     "Частичная слуховая адаптация при остаточных ограничениях",
     "Partial auditory adaptation with persisting limitations",
     "Қалған шектеулермен ішінара есту бейімделуі"
    ],
    [
     "В заданном шуме выросло распознавание, а корковая реакция изменилась; остаточные трудности сохранились.",
     "Speech recognition and cortical responses changed in the tested noise, with residual difficulty.",
     "Тексерілген шу ішінде сөз тану және қыртыстық жауап өзгерді, қиындық әлі бар."
    ],
    [
     "Поведение и корковый ответ могут улучшаться совместно после появления входа, не становясь нормальными по всем тестам.",
     "Behavior and cortical responses can both improve after restored input without normalizing across tests.",
     "Кіріс қалпына келген соң мінездік және қыртыстық жауап бірге жақсаруы мүмкін, бірақ барлық сынамада қалыпты болмайды."
    ]
   ],
   [
    "b",
    [
     "Доказано излечение всех проявлений односторонней глухоты",
     "All consequences of unilateral deafness are proven resolved",
     "Біржақты саңыраулықтың барлық салдары жойылғаны дәлелденді"
    ],
    [
     "Остаточная разница прямо зарегистрирована.",
     "A residual gap is documented.",
     "Қалған айырмашылық тікелей тіркелген."
    ],
    [
     "Что отличает этот вариант: Остаточная разница прямо зарегистрирована.",
     "What distinguishes this choice: A residual gap is documented.",
     "Бұл нұсқаның айырмасы: Қалған айырмашылық тікелей тіркелген."
    ]
   ],
   [
    "c",
    [
     "Объективные показатели не нужны для оценки",
     "Objective indicators are unnecessary",
     "Объективті көрсеткіш қажет емес"
    ],
    [
     "Раздельные измерения раскрывают разные стороны адаптации.",
     "Separate measures reveal different aspects of adaptation.",
     "Бөлек өлшемдер бейімделудің әр қырын ашады."
    ],
    [
     "Что отличает этот вариант: Раздельные измерения раскрывают разные стороны адаптации.",
     "What distinguishes this choice: Separate measures reveal different aspects of adaptation.",
     "Бұл нұсқаның айырмасы: Бөлек өлшемдер бейімделудің әр қырын ашады."
    ]
   ]
  ],
  "correct": 0
 }
] as const;
export function m25R52(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m25R52Id,moduleId:25,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-25-"+m25R52Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
