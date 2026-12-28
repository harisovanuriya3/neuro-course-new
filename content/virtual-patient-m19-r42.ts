import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m19R42Id = "vp42plus-m19-01";
const meta = {
 "title": [
  "Когда больно от рубашки",
  "When a shirt hurts",
  "Көйлек жанасқанда ауырса"
 ],
 "opening": [
  "Через несколько месяцев после заживления сыпи 67-летняя пациентка говорит, что ткань рубашки причиняет боль на одном участке грудной клетки.",
  "Several months after a rash healed, a fictional 67-year-old woman says that her shirt hurts one area of her chest.",
  "Бөртпе жазылғаннан бірнеше ай өткенде ойдан шығарылған 67 жастағы әйел кеудесінің бір жеріне көйлек тисе ауыратынын айтады."
 ],
 "profile": [
  "Вымышленная пациентка, 67 лет",
  "Fictional 67-year-old woman",
  "Ойдан шығарылған 67 жастағы әйел"
 ],
 "summary": [
  "Слабое прикосновение может стать болезненным, даже если температурная чувствительность в той же области снижена.",
  "Light touch can become painful even when temperature detection is reduced in the same area.",
  "Сол аймақта температураны сезу төмендесе де, жеңіл жанасу ауырсыну туғызуы мүмкін."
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
 "citation": "Rowbotham and Fields (1996), The relationship of pain, allodynia and thermal sensation in post-herpetic neuralgia. DOI 10.1093/brain/119.2.347",
 "href": "https://pubmed.ncbi.nlm.nih.gov/8800931/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "История после сыпи",
   "History after the rash",
   "Бөртпеден кейінгі тарих"
  ],
  "situation": [
   "Сыпь исчезла, но жжение осталось.",
   "The rash cleared but the burning persisted.",
   "Бөртпе басылды, бірақ күйдіру сақталды."
  ],
  "newData": [
   "В выписке отмечен опоясывающий лишай на той же стороне грудной клетки.",
   "The discharge note records herpes zoster on the same side of the chest.",
   "Шығару құжатында кеуденің сол жағында белдемелі теміреткі болғаны жазылған."
  ],
  "task": [
   "Какая связь заслуживает первоочередной проверки?",
   "Which link merits attention first?",
   "Қай байланысты бірінші тексеру керек?"
  ],
  "mechanism": [
   "Хронология и совпадение области поддерживают связь боли с прежним поражением чувствительных нервов.",
   "Timing and location support a connection with the prior sensory nerve involvement.",
   "Уақыт пен аймақтың сәйкестігі ауырсынудың бұрынғы сезімтал жүйке зақымымен байланысын қолдайды."
  ],
  "options": [
   [
    "c",
    [
     "Новая кожная сыпь с обеих сторон",
     "New rash on both sides",
     "Екі жақтағы жаңа бөртпе"
    ],
    [
     "Новой сыпи не описано.",
     "No new rash is described.",
     "Жаңа бөртпе сипатталмаған."
    ],
    [
     "Что отличает этот вариант: Новой сыпи не описано.",
     "What distinguishes this choice: No new rash is described.",
     "Бұл нұсқаның айырмасы: Жаңа бөртпе сипатталмаған."
    ]
   ],
   [
    "b",
    [
     "Двустороннее поражение плечевых мышц",
     "Bilateral shoulder muscle dysfunction",
     "Иықтың екі жақ бұлшықетінің зақымы"
    ],
    [
     "Плечевой паттерн не совпадает с картой жалобы.",
     "Shoulder dysfunction does not match the symptom map.",
     "Иық зақымы шағым картасына сай емес."
    ],
    [
     "Что отличает этот вариант: Плечевой паттерн не совпадает с картой жалобы.",
     "What distinguishes this choice: Shoulder dysfunction does not match the symptom map.",
     "Бұл нұсқаның айырмасы: Иық зақымы шағым картасына сай емес."
    ]
   ],
   [
    "a",
    [
     "Боль в ранее поражённой зоне",
     "Pain in the previously affected territory",
     "Бұрын зақымданған аймақта ауырсыну"
    ],
    [
     "В выписке отмечен опоясывающий лишай на той же стороне грудной клетки.",
     "The discharge note records herpes zoster on the same side of the chest.",
     "Шығару құжатында кеуденің сол жағында белдемелі теміреткі болғаны жазылған."
    ],
    [
     "Хронология и совпадение области поддерживают связь боли с прежним поражением чувствительных нервов.",
     "Timing and location support a connection with the prior sensory nerve involvement.",
     "Уақыт пен аймақтың сәйкестігі ауырсынудың бұрынғы сезімтал жүйке зақымымен байланысын қолдайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "exam",
  "title": [
   "Боль от ткани",
   "Pain from fabric",
   "Матадан ауырсыну"
  ],
  "situation": [
   "Пациентка различает жжение в покое и реакцию на ткань.",
   "She distinguishes ongoing burning from the response to fabric.",
   "Пациент тыныштықтағы күйдіру мен матаға реакцияны ажыратады."
  ],
  "newData": [
   "Мягкая кисточка вызывает боль в этой зоне, но не на зеркальном участке.",
   "A soft brush hurts this area but not the mirrored control site.",
   "Жұмсақ қылқалам бұл аймақты ауыртады, ал қарсы жақтағы симметриялы жерді ауыртпайды."
  ],
  "task": [
   "Как назвать результат мягкого стимула?",
   "What is the response to a normally innocuous stimulus called?",
   "Әдетте ауыртпайтын тітіркендіргішке бұл жауап қалай аталады?"
  ],
  "mechanism": [
   "Боль при обычном неболевом механическом стимуле — аллодиния.",
   "Pain evoked by a normally innocuous mechanical stimulus is allodynia.",
   "Әдетте ауыртпайтын механикалық әсерден ауырсыну — аллодиния."
  ],
  "options": [
   [
    "a",
    [
     "Динамическая механическая аллодиния",
     "Dynamic mechanical allodynia",
     "Динамикалық механикалық аллодиния"
    ],
    [
     "Мягкая кисточка вызывает боль в этой зоне, но не на зеркальном участке.",
     "A soft brush hurts this area but not the mirrored control site.",
     "Жұмсақ қылқалам бұл аймақты ауыртады, ал қарсы жақтағы симметриялы жерді ауыртпайды."
    ],
    [
     "Боль при обычном неболевом механическом стимуле — аллодиния.",
     "Pain evoked by a normally innocuous mechanical stimulus is allodynia.",
     "Әдетте ауыртпайтын механикалық әсерден ауырсыну — аллодиния."
    ]
   ],
   [
    "c",
    [
     "Полная механическая анестезия",
     "Complete mechanical anesthesia",
     "Толық механикалық анестезия"
    ],
    [
     "Прикосновение ощущается и вызывает боль.",
     "Touch is felt and hurts.",
     "Жанасу сезіліп, ауыртады."
    ],
    [
     "Что отличает этот вариант: Прикосновение ощущается и вызывает боль.",
     "What distinguishes this choice: Touch is felt and hurts.",
     "Бұл нұсқаның айырмасы: Жанасу сезіліп, ауыртады."
    ]
   ],
   [
    "b",
    [
     "Гипералгезия на заведомо болезненный стимул",
     "Hyperalgesia to an already painful stimulus",
     "Ауыртатын әсерге гипералгезия"
    ],
    [
     "Кисточка обычно не причиняет боль.",
     "The brush is not normally painful.",
     "Қылқалам қалыпта ауыртпайды."
    ],
    [
     "Что отличает этот вариант: Кисточка обычно не причиняет боль.",
     "What distinguishes this choice: The brush is not normally painful.",
     "Бұл нұсқаның айырмасы: Қылқалам қалыпта ауыртпайды."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "local",
  "title": [
   "Температурная проба",
   "Temperature detection",
   "Температураны анықтау"
  ],
  "situation": [
   "Проверяется участок боли и контроль на другой стороне.",
   "The painful area is compared with the opposite side.",
   "Ауырсынған аймақ қарама-қарсы жақпен салыстырылады."
  ],
  "newData": [
   "Слабое охлаждение замечается позднее на болезненной стороне.",
   "Mild cooling is detected later on the painful side.",
   "Жеңіл салқындату ауырған жақта кешірек сезіледі."
  ],
  "task": [
   "Как описать кажущееся противоречие данных?",
   "How should these seemingly opposing findings be described?",
   "Қарама-қайшы көрінген нәтижелер қалай сипатталады?"
  ],
  "mechanism": [
   "В одной зоне сосуществуют усиленная боль от прикосновения и снижение другой сенсорной функции.",
   "Enhanced touch-evoked pain and loss of another sensory function can coexist.",
   "Жанасудан ауырсынудың күшеюі және басқа сезім қызметінің төмендеуі қатар кездесуі мүмкін."
  ],
  "options": [
   [
    "c",
    [
     "Холод ощущается раньше на поражённой стороне",
     "Cold is detected earlier on the affected side",
     "Салқын зақымданған жақта ертерек сезіледі"
    ],
    [
     "У пациента охлаждение замечается позднее.",
     "Cooling was detected later in this case.",
     "Бұл жағдайда салқындау кештеу сезілді."
    ],
    [
     "Что отличает этот вариант: У пациента охлаждение замечается позднее.",
     "What distinguishes this choice: Cooling was detected later in this case.",
     "Бұл нұсқаның айырмасы: Бұл жағдайда салқындау кештеу сезілді."
    ]
   ],
   [
    "a",
    [
     "Сочетание положительного и отрицательного симптомов",
     "A positive and a negative sensory sign coexist",
     "Оң және теріс сезім белгілері қатар"
    ],
    [
     "Слабое охлаждение замечается позднее на болезненной стороне.",
     "Mild cooling is detected later on the painful side.",
     "Жеңіл салқындату ауырған жақта кешірек сезіледі."
    ],
    [
     "В одной зоне сосуществуют усиленная боль от прикосновения и снижение другой сенсорной функции.",
     "Enhanced touch-evoked pain and loss of another sensory function can coexist.",
     "Жанасудан ауырсынудың күшеюі және басқа сезім қызметінің төмендеуі қатар кездесуі мүмкін."
    ]
   ],
   [
    "b",
    [
     "Потеря всех видов чувствительности",
     "Loss of every sensory modality",
     "Сезімнің барлық түрінің жоғалуы"
    ],
    [
     "Кисточка воспринимается болезненно, а не исчезает из восприятия.",
     "Brushing is perceived as painful rather than undetected.",
     "Қылқалам сезіледі, әрі ауыртады."
    ],
    [
     "Что отличает этот вариант: Кисточка воспринимается болезненно, а не исчезает из восприятия.",
     "What distinguishes this choice: Brushing is perceived as painful rather than undetected.",
     "Бұл нұсқаның айырмасы: Қылқалам сезіледі, әрі ауыртады."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "compare",
  "title": [
   "Отдельные контрольные точки",
   "Separate control sites",
   "Бөлек бақылау нүктелері"
  ],
  "situation": [
   "На каждой стороне осмотр сохранён отдельно.",
   "Testing on each side is recorded separately.",
   "Екі жақтағы тексеру бөлек жазылды."
  ],
  "newData": [
   "Вне прежней полосы сыпи кисточка не вызывает боль, а различение холода близко к контрольному.",
   "Outside the old rash band, brushing does not hurt and cooling detection resembles the control side.",
   "Бұрынғы бөртпе жолағынан тыс қылқалам ауыртпайды, салқынды сезу бақылау жағына ұқсас."
  ],
  "task": [
   "Что добавляет проверка вне болезненного участка?",
   "What does testing outside the painful patch contribute?",
   "Ауырған аймақтан тыс тексеру не қосады?"
  ],
  "mechanism": [
   "Проверка границы позволяет отличить локальную карту от одинаковой реакции всего тела.",
   "Boundary testing distinguishes a regional pattern from a whole-body response.",
   "Шекараны тексеру аймақтық үлгіні бүкіл денедегі бірдей реакциядан ажыратады."
  ],
  "options": [
   [
    "a",
    [
     "Поддерживает локальность находки",
     "Supports a regional finding",
     "Белгінің аймақтық екенін қолдайды"
    ],
    [
     "Вне прежней полосы сыпи кисточка не вызывает боль, а различение холода близко к контрольному.",
     "Outside the old rash band, brushing does not hurt and cooling detection resembles the control side.",
     "Бұрынғы бөртпе жолағынан тыс қылқалам ауыртпайды, салқынды сезу бақылау жағына ұқсас."
    ],
    [
     "Проверка границы позволяет отличить локальную карту от одинаковой реакции всего тела.",
     "Boundary testing distinguishes a regional pattern from a whole-body response.",
     "Шекараны тексеру аймақтық үлгіні бүкіл денедегі бірдей реакциядан ажыратады."
    ]
   ],
   [
    "b",
    [
     "Доказывает такую же реакцию на всей коже",
     "Proves the same response over all skin",
     "Барлық тері дәл солай жауап беретінін дәлелдейді"
    ],
    [
     "Вне зоны реакция отличается.",
     "The response differs outside the area.",
     "Аймақтан тыс реакция басқа."
    ],
    [
     "Что отличает этот вариант: Вне зоны реакция отличается.",
     "What distinguishes this choice: The response differs outside the area.",
     "Бұл нұсқаның айырмасы: Аймақтан тыс реакция басқа."
    ]
   ],
   [
    "c",
    [
     "Показывает, что контрольная зона не проверена",
     "Shows there was no control site",
     "Бақылау аймағы болмағанын көрсетеді"
    ],
    [
     "Зеркальный участок включён в сравнение.",
     "The comparison includes a mirrored site.",
     "Салыстыруға қарама-қарсы симметриялы аймақ кірді."
    ],
    [
     "Что отличает этот вариант: Зеркальный участок включён в сравнение.",
     "What distinguishes this choice: The comparison includes a mirrored site.",
     "Бұл нұсқаның айырмасы: Салыстыруға қарама-қарсы симметриялы аймақ кірді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "mechanism",
  "title": [
   "Пути боли",
   "Pain pathways",
   "Ауырсыну жолдары"
  ],
  "situation": [
   "Нервные окончания и спинальные цепи непосредственно не измеряли.",
   "Nerve endings and spinal circuits were not measured directly.",
   "Жүйке ұштары мен жұлын тізбектері тікелей өлшенген жоқ."
  ],
  "newData": [
   "Несколько видов стимула дали неодинаковые результаты.",
   "Different stimuli yielded different results.",
   "Әртүрлі әсер әртүрлі нәтиже берді."
  ],
  "task": [
   "Какое объяснение согласуется с данными без лишней уверенности?",
   "Which explanation fits without overclaiming?",
   "Қай түсіндіру дерекке артық сенімсіз сәйкес?"
  ],
  "mechanism": [
   "После поражения возможны и утрата части входа, и усиление передачи сохранённых сигналов; один тест не разделяет вклады.",
   "Partial input loss and amplification of preserved signals can coexist; one test does not separate their contributions.",
   "Енгізудің ішінара жоғалуы мен сақталған сигналдың күшеюі қатар болуы мүмкін; бір сынама үлестерін ажыратпайды."
  ],
  "options": [
   [
    "b",
    [
     "Вся периферическая передача отсутствует",
     "All peripheral transmission is absent",
     "Бүкіл шеткі берілу жоқ"
    ],
    [
     "Стимулы по-прежнему воспринимаются.",
     "Stimuli are still perceived.",
     "Тітіркендіргіштер әлі сезіледі."
    ],
    [
     "Что отличает этот вариант: Стимулы по-прежнему воспринимаются.",
     "What distinguishes this choice: Stimuli are still perceived.",
     "Бұл нұсқаның айырмасы: Тітіркендіргіштер әлі сезіледі."
    ]
   ],
   [
    "c",
    [
     "Измерен точный вклад отдельных рецепторов",
     "The exact contribution of each receptor was measured",
     "Әр рецептордың нақты үлесі өлшенді"
    ],
    [
     "Осмотр не даёт таких данных.",
     "The examination cannot establish that.",
     "Тексеру ондай мәлімет бермейді."
    ],
    [
     "Что отличает этот вариант: Осмотр не даёт таких данных.",
     "What distinguishes this choice: The examination cannot establish that.",
     "Бұл нұсқаның айырмасы: Тексеру ондай мәлімет бермейді."
    ]
   ],
   [
    "a",
    [
     "Частичная потеря входа и изменённая обработка",
     "Partial input loss and altered processing",
     "Сигналдың ішінара жоғалуы және өзгерген өңдеу"
    ],
    [
     "Несколько видов стимула дали неодинаковые результаты.",
     "Different stimuli yielded different results.",
     "Әртүрлі әсер әртүрлі нәтиже берді."
    ],
    [
     "После поражения возможны и утрата части входа, и усиление передачи сохранённых сигналов; один тест не разделяет вклады.",
     "Partial input loss and amplification of preserved signals can coexist; one test does not separate their contributions.",
     "Енгізудің ішінара жоғалуы мен сақталған сигналдың күшеюі қатар болуы мүмкін; бір сынама үлестерін ажыратпайды."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "synthesis",
  "title": [
   "Итог для карты пациента",
   "What the chart should conclude",
   "Пациент картасына қорытынды"
  ],
  "situation": [
   "В карточке надо отделить клиническую находку от гипотезы о путях.",
   "The chart should separate observed findings from the pathway hypothesis.",
   "Картада клиникалық белгі мен жол туралы болжам бөлек берілуі керек."
  ],
  "newData": [
   "Границы локальны, прикосновение болезненно, охлаждение распознаётся хуже.",
   "The findings are regional: brush pain with reduced cooling detection.",
   "Белгілер аймақтық: қылқалам ауыртады, ал салқындау нашар сезіледі."
  ],
  "task": [
   "Как передать общий смысл без подмены данных?",
   "Which summary preserves the observed pattern?",
   "Жалпы мәнді деректі алмастырмай қалай жеткізуге болады?"
  ],
  "mechanism": [
   "Постгерпетическая боль имеет неоднородный сенсорный профиль; описанная комбинация возможна, но не обязательна для всех.",
   "Postherpetic pain has variable sensory profiles; this pattern is possible but not universal.",
   "Постгерпестік ауырсынудың сезімталдық көрінісі әртүрлі; бұл үлгі болуы мүмкін, бірақ барлығына тән емес."
  ],
  "options": [
   [
    "b",
    [
     "Все случаи имеют такую же карту",
     "All cases have the same map",
     "Барлық жағдайдың картасы бірдей"
    ],
    [
     "У других пациентов профиль может отличаться.",
     "Other patients may have different profiles.",
     "Басқа пациенттердің көрінісі өзгеше болуы мүмкін."
    ],
    [
     "Что отличает этот вариант: У других пациентов профиль может отличаться.",
     "What distinguishes this choice: Other patients may have different profiles.",
     "Бұл нұсқаның айырмасы: Басқа пациенттердің көрінісі өзгеше болуы мүмкін."
    ]
   ],
   [
    "a",
    [
     "Локальная аллодиния с сопутствующим снижением ощущения холода",
     "Regional allodynia alongside reduced cold detection",
     "Салқын сезімінің төмендеуімен қатар аймақтық аллодиния"
    ],
    [
     "Границы локальны, прикосновение болезненно, охлаждение распознаётся хуже.",
     "The findings are regional: brush pain with reduced cooling detection.",
     "Белгілер аймақтық: қылқалам ауыртады, ал салқындау нашар сезіледі."
    ],
    [
     "Постгерпетическая боль имеет неоднородный сенсорный профиль; описанная комбинация возможна, но не обязательна для всех.",
     "Postherpetic pain has variable sensory profiles; this pattern is possible but not universal.",
     "Постгерпестік ауырсынудың сезімталдық көрінісі әртүрлі; бұл үлгі болуы мүмкін, бірақ барлығына тән емес."
    ]
   ],
   [
    "c",
    [
     "Болевое поведение заменяет сравнение стимулов",
     "Pain behavior replaces stimulus comparison",
     "Ауырсыну әрекеті әсерлерді салыстыруды алмастырады"
    ],
    [
     "Сравнение выявило разные изменения, которые жалоба одна не разделяет.",
     "Testing distinguished changes that the complaint alone cannot separate.",
     "Салыстыру шағымның өзі ажыратпайтын өзгерістерді анықтады."
    ],
    [
     "Что отличает этот вариант: Сравнение выявило разные изменения, которые жалоба одна не разделяет.",
     "What distinguishes this choice: Testing distinguished changes that the complaint alone cannot separate.",
     "Бұл нұсқаның айырмасы: Салыстыру шағымның өзі ажыратпайтын өзгерістерді анықтады."
    ]
   ]
  ],
  "correct": 1
 }
] as const;
export function m19R42(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m19R42Id,moduleId:19,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-19-"+m19R42Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
