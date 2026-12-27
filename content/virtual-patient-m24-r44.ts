import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m24R44Id = "vp42plus-m24-02";
const meta = {
 "title": [
  "Трудно сидеть вечером",
  "Hard to sit still in the evening",
  "Кешке тыныш отыру қиын"
 ],
 "opening": [
  "Пятидесятидвухлетняя женщина вечером не может досмотреть фильм: неприятное ощущение в ногах заставляет её встать. У неё есть дневник нескольких дней.",
  "A fictional 52-year-old woman cannot sit through an evening film because uncomfortable leg sensations make her get up. She brings a diary from several days.",
  "Ойдан шығарылған 52 жастағы әйел кешкі фильмді аяқтай алмайды: аяғындағы жайсыздық орнынан тұруға мәжбүр етеді. Ол бірнеше күннің күнделігін алып келді."
 ],
 "profile": [
  "Вымышленная пациентка, 52 года",
  "Fictional 52-year-old woman",
  "Ойдан шығарылған 52 жастағы әйел"
 ],
 "summary": [
  "Покой, облегчение при движении и вечерний максимум вместе характеризуют сенсомоторный паттерн; одни подёргивания сна не равны этому синдрому.",
  "Rest, relief with movement and evening worsening define a sensorimotor pattern; sleep jerks alone are not the syndrome.",
  "Тыныштық, қозғалғанда жеңілдеу және кешкі күшею сенсомоторлық үлгіні сипаттайды; ұйқыдағы селк етудің өзі синдром емес."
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
 "citation": "Hening et al. (1999), Circadian rhythm of motor restlessness and sensory symptoms in the idiopathic restless legs syndrome. DOI 10.1093/sleep/22.7.901",
 "href": "https://pubmed.ncbi.nlm.nih.gov/10566908/"
} as const;
const stages = [
 {
  "key": "history",
  "title": [
   "Что заставляет встать",
   "Why she gets up",
   "Неге орнынан тұрады?"
  ],
  "situation": [
   "Пациентка описывает ноги при длительном сидении.",
   "She describes her legs after prolonged sitting.",
   "Пациент ұзақ отырғанда аяғында не болатынын айтады."
  ],
  "newData": [
   "Неприятное тянущее ощущение сопровождается сильным желанием двигать обеими ногами.",
   "An unpleasant pulling sensation is accompanied by a strong urge to move both legs.",
   "Жағымсыз тартылу сезімі екі аяғын қимылдатуға күшті құштарлықпен бірге жүреді."
  ],
  "task": [
   "Как сохранить ключевую часть жалобы?",
   "Which part of the complaint is essential to preserve?",
   "Шағымның қай бөлігін сақтау маңызды?"
  ],
  "mechanism": [
   "Синдром характеризуется сочетанием сенсорного дискомфорта и позыва к движению.",
   "The pattern combines sensory discomfort with a motor urge.",
   "Үлгі сезімдік жайсыздық пен қозғалуға құштарлықты біріктіреді."
  ],
  "options": [
   [
    "a",
    [
     "Желание двигать ногами из-за дискомфорта",
     "Urge to move the legs with discomfort",
     "Жайсыздықтан аяқты қозғалтуға ұмтылу"
    ],
    [
     "Неприятное тянущее ощущение сопровождается сильным желанием двигать обеими ногами.",
     "An unpleasant pulling sensation is accompanied by a strong urge to move both legs.",
     "Жағымсыз тартылу сезімі екі аяғын қимылдатуға күшті құштарлықпен бірге жүреді."
    ],
    [
     "Синдром характеризуется сочетанием сенсорного дискомфорта и позыва к движению.",
     "The pattern combines sensory discomfort with a motor urge.",
     "Үлгі сезімдік жайсыздық пен қозғалуға құштарлықты біріктіреді."
    ]
   ],
   [
    "c",
    [
     "Бессознательный эпизод во сне",
     "An unconscious event during sleep",
     "Ұйқыдағы ессіз эпизод"
    ],
    [
     "Событие происходит при бодрствовании.",
     "The event occurs while she is awake.",
     "Оқиға ояу кезде болады."
    ],
    [
     "Что отличает этот вариант: Событие происходит при бодрствовании.",
     "What distinguishes this choice: The event occurs while she is awake.",
     "Бұл нұсқаның айырмасы: Оқиға ояу кезде болады."
    ]
   ],
   [
    "b",
    [
     "Только внезапная утрата мышечной силы",
     "Only sudden muscle weakness",
     "Тек бұлшықет күшінің кенет жоғалуы"
    ],
    [
     "Силу пациентка не описывает как утраченную.",
     "She does not describe losing motor power.",
     "Пациент бұлшықет күші жоғалды деп айтпады."
    ],
    [
     "Что отличает этот вариант: Силу пациентка не описывает как утраченную.",
     "What distinguishes this choice: She does not describe losing motor power.",
     "Бұл нұсқаның айырмасы: Пациент бұлшықет күші жоғалды деп айтпады."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Покой и ходьба",
   "Rest and walking",
   "Тыныштық пен жүру"
  ],
  "situation": [
   "В дневнике записано состояние до и после вставания.",
   "The diary records symptoms before and after getting up.",
   "Күнделікте тұрғанға дейінгі және кейінгі күйі жазылған."
  ],
  "newData": [
   "Во время ходьбы легче; после возвращения в кресло дискомфорт возвращается.",
   "Walking gives relief, but symptoms return after she sits again.",
   "Жүргенде жеңілдейді, қайта отырса жайсыздық оралады."
  ],
  "task": [
   "Что показывает последовательность?",
   "What does the sequence show?",
   "Оқиғалар реті нені көрсетеді?"
  ],
  "mechanism": [
   "Облегчение при движении на фоне ухудшения в покое отличает этот паттерн от боли, вызванной нагрузкой.",
   "Movement relief with rest-related worsening differs from exertional pain.",
   "Тыныштықта күшейіп, қимылмен жеңілдеу күш түскенде пайда болатын ауырсынудан өзгеше."
  ],
  "options": [
   [
    "c",
    [
     "Симптом исчезает навсегда после ходьбы",
     "Walking removes symptoms permanently",
     "Жүруден кейін белгі мәңгі жоғалады"
    ],
    [
     "Он возвращается при повторном сидении.",
     "It recurs with sitting.",
     "Қайта отырғанда оралады."
    ],
    [
     "Что отличает этот вариант: Он возвращается при повторном сидении.",
     "What distinguishes this choice: It recurs with sitting.",
     "Бұл нұсқаның айырмасы: Қайта отырғанда оралады."
    ]
   ],
   [
    "a",
    [
     "Связь симптомов с неподвижностью",
     "Symptoms depend on immobility",
     "Белгі қимылсыздыққа байланысты"
    ],
    [
     "Во время ходьбы легче; после возвращения в кресло дискомфорт возвращается.",
     "Walking gives relief, but symptoms return after she sits again.",
     "Жүргенде жеңілдейді, қайта отырса жайсыздық оралады."
    ],
    [
     "Облегчение при движении на фоне ухудшения в покое отличает этот паттерн от боли, вызванной нагрузкой.",
     "Movement relief with rest-related worsening differs from exertional pain.",
     "Тыныштықта күшейіп, қимылмен жеңілдеу күш түскенде пайда болатын ауырсынудан өзгеше."
    ]
   ],
   [
    "b",
    [
     "Движение постоянно ухудшает симптомы",
     "Movement consistently worsens symptoms",
     "Қозғалыс үнемі белгіні күшейтеді"
    ],
    [
     "При ходьбе зарегистрировано облегчение.",
     "Walking temporarily relieves symptoms.",
     "Жүру кезінде жеңілдеу тіркелді."
    ],
    [
     "Что отличает этот вариант: При ходьбе зарегистрировано облегчение.",
     "What distinguishes this choice: Walking temporarily relieves symptoms.",
     "Бұл нұсқаның айырмасы: Жүру кезінде жеңілдеу тіркелді."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "local",
  "title": [
   "Утро и вечер",
   "Morning versus evening",
   "Таң мен кеш"
  ],
  "situation": [
   "Условие сидения сопоставлено по длительности.",
   "Sitting periods are matched for length.",
   "Отыру уақыттары ұзақтығы бойынша салыстырылды."
  ],
  "newData": [
   "После одинаковых 20 минут сидения в 09:00 симптомы слабы, в 21:00 выражены.",
   "After matched 20-minute sitting periods, symptoms are milder at 09:00 than at 21:00.",
   "Бірдей 20 минут отырған соң белгі 09:00-де әлсіз, 21:00-де айқын."
  ],
  "task": [
   "Почему одинаковая длительность важна?",
   "Why does matching the duration matter?",
   "Неліктен ұзақтықтың бірдей болуы маңызды?"
  ],
  "mechanism": [
   "Контроль времени в покое не устраняет все факторы, но поддерживает вклад времени суток.",
   "Matching rest duration does not remove every confound but supports a time-of-day contribution.",
   "Тыныштық ұзақтығын теңестіру барлық ықпалды жоймайды, бірақ тәулік уақытының үлесін қолдайды."
  ],
  "options": [
   [
    "a",
    [
     "Время суток влияет не только через длительность сидения",
     "Time of day may matter apart from rest duration",
     "Тәулік уақыты отыру ұзақтығынан бөлек әсер етуі мүмкін"
    ],
    [
     "После одинаковых 20 минут сидения в 09:00 симптомы слабы, в 21:00 выражены.",
     "After matched 20-minute sitting periods, symptoms are milder at 09:00 than at 21:00.",
     "Бірдей 20 минут отырған соң белгі 09:00-де әлсіз, 21:00-де айқын."
    ],
    [
     "Контроль времени в покое не устраняет все факторы, но поддерживает вклад времени суток.",
     "Matching rest duration does not remove every confound but supports a time-of-day contribution.",
     "Тыныштық ұзақтығын теңестіру барлық ықпалды жоймайды, бірақ тәулік уақытының үлесін қолдайды."
    ]
   ],
   [
    "b",
    [
     "Вечернее сидение было намного дольше",
     "Evening sitting was much longer",
     "Кешкі отыру әлдеқайда ұзақ болды"
    ],
    [
     "Продолжительность специально уравняли.",
     "The durations were deliberately matched.",
     "Ұзақтықты әдейі теңестірді."
    ],
    [
     "Что отличает этот вариант: Продолжительность специально уравняли.",
     "What distinguishes this choice: The durations were deliberately matched.",
     "Бұл нұсқаның айырмасы: Ұзақтықты әдейі теңестірді."
    ]
   ],
   [
    "c",
    [
     "Ритм конкретного гормона уже измерен",
     "A specific hormone rhythm has already been measured",
     "Белгілі гормон ырғағы өлшеніп қойды"
    ],
    [
     "Дневник не содержит измерений гормонов.",
     "The diary contains no hormone measures.",
     "Күнделікте гормон өлшемі жоқ."
    ],
    [
     "Что отличает этот вариант: Дневник не содержит измерений гормонов.",
     "What distinguishes this choice: The diary contains no hormone measures.",
     "Бұл нұсқаның айырмасы: Күнделікте гормон өлшемі жоқ."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "compare",
  "title": [
   "Проверка другой причины",
   "Checking an alternative explanation",
   "Басқа себепті тексеру"
  ],
  "situation": [
   "Врач спрашивает о судорожной боли и исследует силу.",
   "The examiner asks about cramp-like pain and checks strength.",
   "Дәрігер құрысуға ұқсас ауырсынуды сұрап, күшті тексереді."
  ],
  "newData": [
   "Пальпируемого сокращения икры во время дискомфорта нет; сила сохранена.",
   "There is no palpable calf contraction during discomfort; strength is intact.",
   "Жайсыздық кезінде балтырдың анық жиырылуы жоқ; күш сақталған."
  ],
  "task": [
   "С какой альтернативой эта деталь менее согласуется?",
   "Which alternative fits less well with this detail?",
   "Бұл дерек қай баламаға азырақ сай?"
  ],
  "mechanism": [
   "Изолированная судорога предполагает болезненное сокращение мышц, а не один позыв к движению.",
   "An isolated cramp involves painful muscle contraction, not a motor urge alone.",
   "Жеке құрысу тек қозғалу тілегін емес, ауырсынатын жиырылуды білдіреді."
  ],
  "options": [
   [
    "b",
    [
     "Дискомфорт с позывом к движению",
     "Discomfort with an urge to move",
     "Қозғалуға ұмтылыспен жайсыздық"
    ],
    [
     "Это как раз подтверждается рассказом пациентки.",
     "The patient directly describes this pattern.",
     "Пациент осыны тікелей сипаттады."
    ],
    [
     "Что отличает этот вариант: Это как раз подтверждается рассказом пациентки.",
     "What distinguishes this choice: The patient directly describes this pattern.",
     "Бұл нұсқаның айырмасы: Пациент осыны тікелей сипаттады."
    ]
   ],
   [
    "c",
    [
     "Сохранённая сила при осмотре",
     "Intact strength on examination",
     "Тексеруде күштің сақталуы"
    ],
    [
     "Сохранность силы прямо записана.",
     "Intact strength is a reported finding.",
     "Күштің сақталуы тікелей жазылған."
    ],
    [
     "Что отличает этот вариант: Сохранность силы прямо записана.",
     "What distinguishes this choice: Intact strength is a reported finding.",
     "Бұл нұсқаның айырмасы: Күштің сақталуы тікелей жазылған."
    ]
   ],
   [
    "a",
    [
     "Локальная мышечная судорога",
     "A local muscle cramp",
     "Жергілікті бұлшықет құрысуы"
    ],
    [
     "Пальпируемого сокращения икры во время дискомфорта нет; сила сохранена.",
     "There is no palpable calf contraction during discomfort; strength is intact.",
     "Жайсыздық кезінде балтырдың анық жиырылуы жоқ; күш сақталған."
    ],
    [
     "Изолированная судорога предполагает болезненное сокращение мышц, а не один позыв к движению.",
     "An isolated cramp involves painful muscle contraction, not a motor urge alone.",
     "Жеке құрысу тек қозғалу тілегін емес, ауырсынатын жиырылуды білдіреді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Ночные движения",
   "Movements during sleep",
   "Ұйқыдағы қимылдар"
  ],
  "situation": [
   "Партнёр сообщает ещё о движениях в постели.",
   "Her partner also reports movements during sleep.",
   "Серігі ұйқыда да қимыл байқағанын айтады."
  ],
  "newData": [
   "Есть отдельные подёргивания ног во сне; позыв к движению пациентка описывает в бодрствовании.",
   "There are leg twitches during sleep; the urge is described while awake.",
   "Ұйқыда аяқ селк етеді; қозғалу тілегі ояу кезде сипатталады."
  ],
  "task": [
   "Как соотносятся эти два наблюдения?",
   "How do these two observations relate?",
   "Екі бақылауды қалай ажыратамыз?"
  ],
  "mechanism": [
   "Ночные движения могут сопутствовать синдрому, но диагноз нельзя поставить только по ним.",
   "Sleep movements may accompany the syndrome but are insufficient on their own.",
   "Ұйқы қимылы синдроммен қатар болуы мүмкін, бірақ өзі ғана жеткіліксіз."
  ],
  "options": [
   [
    "b",
    [
     "Позыв во сне прямо доказан",
     "The urge during sleep is directly proven",
     "Ұйқыдағы қозғалу тілегі дәлелденді"
    ],
    [
     "Субъективный позыв заявлен в бодрствовании.",
     "The urge is reported while awake.",
     "Қозғалу тілегі ояу кезде айтылған."
    ],
    [
     "Что отличает этот вариант: Субъективный позыв заявлен в бодрствовании.",
     "What distinguishes this choice: The urge is reported while awake.",
     "Бұл нұсқаның айырмасы: Қозғалу тілегі ояу кезде айтылған."
    ]
   ],
   [
    "a",
    [
     "Сопутствующий, но не равнозначный признак",
     "Associated but not equivalent sign",
     "Қатар жүретін, бірақ тең емес белгі"
    ],
    [
     "Есть отдельные подёргивания ног во сне; позыв к движению пациентка описывает в бодрствовании.",
     "There are leg twitches during sleep; the urge is described while awake.",
     "Ұйқыда аяқ селк етеді; қозғалу тілегі ояу кезде сипатталады."
    ],
    [
     "Ночные движения могут сопутствовать синдрому, но диагноз нельзя поставить только по ним.",
     "Sleep movements may accompany the syndrome but are insufficient on their own.",
     "Ұйқы қимылы синдроммен қатар болуы мүмкін, бірақ өзі ғана жеткіліксіз."
    ]
   ],
   [
    "c",
    [
     "Оба наблюдения исключают друг друга",
     "The observations rule each other out",
     "Екі бақылау бірін-бірі жоққа шығарады"
    ],
    [
     "События относятся к разным состояниям и могут сосуществовать.",
     "They involve different states and can coexist.",
     "Олар әртүрлі күйге жатады және қатар кездеседі."
    ],
    [
     "Что отличает этот вариант: События относятся к разным состояниям и могут сосуществовать.",
     "What distinguishes this choice: They involve different states and can coexist.",
     "Бұл нұсқаның айырмасы: Олар әртүрлі күйге жатады және қатар кездеседі."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "synthesis",
  "title": [
   "Итог паттерна",
   "Integrated pattern",
   "Үлгі қорытындысы"
  ],
  "situation": [
   "Дневник не измеряет железо или медиаторные процессы напрямую.",
   "The diary does not directly measure iron or neurotransmitter processes.",
   "Күнделік темір не медиаторлық үдерістерді тікелей өлшемейді."
  ],
  "newData": [
   "Позыв усиливается в покое вечером и уменьшается при движении.",
   "The urge worsens at rest in the evening and eases with movement.",
   "Қозғалу тілегі кешке тыныштықта күшейіп, қимылда бәсеңдейді."
  ],
  "task": [
   "Как подвести итог без лишней причинной уверенности?",
   "What conclusion avoids an unwarranted mechanism claim?",
   "Қай қорытынды себепті артық дәлелденген деп айтпайды?"
  ],
  "mechanism": [
   "Временной и двигательный паттерн поддерживает синдром беспокойных ног; индивидуальная причина остаётся отдельным вопросом.",
   "Timing and movement effects support restless legs syndrome; the individual cause remains separate.",
   "Уақыт пен қимыл әсері мазасыз аяқ синдромын қолдайды; жеке себеп бөлек зерттеледі."
  ],
  "options": [
   [
    "c",
    [
     "Установлена судорога как причина всех эпизодов",
     "Cramping explains all episodes",
     "Барлық эпизодты құрысу түсіндіреді"
    ],
    [
     "Нет характерного болезненного сокращения.",
     "A characteristic painful contraction is absent.",
     "Тән ауырсынатын жиырылу жоқ."
    ],
    [
     "Что отличает этот вариант: Нет характерного болезненного сокращения.",
     "What distinguishes this choice: A characteristic painful contraction is absent.",
     "Бұл нұсқаның айырмасы: Тән ауырсынатын жиырылу жоқ."
    ]
   ],
   [
    "b",
    [
     "Из дневника измерен точный уровень дофамина",
     "The diary establishes exact dopamine levels",
     "Күнделік дофаминнің нақты деңгейін анықтады"
    ],
    [
     "Таких измерений нет.",
     "No such measurements were taken.",
     "Ондай өлшемдер алынған жоқ."
    ],
    [
     "Что отличает этот вариант: Таких измерений нет.",
     "What distinguishes this choice: No such measurements were taken.",
     "Бұл нұсқаның айырмасы: Ондай өлшемдер алынған жоқ."
    ]
   ],
   [
    "a",
    [
     "Паттерн синдрома, но не доказанный молекулярный механизм",
     "Syndrome pattern, not a proven molecular mechanism",
     "Синдром үлгісі, бірақ дәлелденген молекулалық механизм емес"
    ],
    [
     "Позыв усиливается в покое вечером и уменьшается при движении.",
     "The urge worsens at rest in the evening and eases with movement.",
     "Қозғалу тілегі кешке тыныштықта күшейіп, қимылда бәсеңдейді."
    ],
    [
     "Временной и двигательный паттерн поддерживает синдром беспокойных ног; индивидуальная причина остаётся отдельным вопросом.",
     "Timing and movement effects support restless legs syndrome; the individual cause remains separate.",
     "Уақыт пен қимыл әсері мазасыз аяқ синдромын қолдайды; жеке себеп бөлек зерттеледі."
    ]
   ]
  ],
  "correct": 2
 }
] as const;
export function m24R44(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 return {id:m24R44Id,moduleId:24,visualProfile:null,title:copy(meta.title),patient:copy(meta.profile),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
 stages:stages.map((s):VirtualPatientStage=>{
  const id="vp-24-"+m24R44Id+"-"+s.key;
  return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
  options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 }),
 };
}
