import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m16R52Id = "many-projects-after-one-invitation";
const metadata = {
 "patient": [
  "Виртуальный пациент, 27 лет",
  "Fictional patient, age 27",
  "Ойдан шығарылған пациент, 27 жаста"
 ],
 "title": [
  "Много проектов после одного приглашения",
  "Many projects after one invitation",
  "Бір шақырудан кейінгі бірнеше жоба"
 ],
 "opening": [
  "27-летнего пациента привели на консультацию после недели необычной активности: он записался в несколько проектов и почти не спал, но говорил, что усталости нет.",
  "A 27-year-old is brought for assessment after a week of unusual activity: he joined several projects and slept little without feeling tired.",
  "27 жастағы пациент бір апта әдеттен тыс белсенді болған соң қаралды: бірнеше жобаға қосылып, аз ұйықтағанымен, шаршамағанын айтады."
 ],
 "summary": [
  "Усиленная реакция на возможность награды может быть частью эпизода подъёма настроения; клиническое заключение требует длительности, контекста и влияния на жизнь.",
  "Stronger reward approach can be part of an elevated mood episode; clinical inference requires course, context and functional impact.",
  "Сыйға ұмтылыстың күшеюі көңіл күй көтерілу эпизодының бөлігі болуы мүмкін; қорытындыға ағым, жағдай және тұрмысқа әсер керек."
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
  "key": "s1",
  "correct": 2,
  "title": [
   "Эпизод или привычка",
   "Episode or trait",
   "Эпизод не қасиет"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Семья описывает резкое отличие активности от обычной.",
   "Family reports a marked departure from usual activity.",
   "Отбасы белсенділіктің әдеттегіден қатты өзгергенін айтады."
  ],
  "task": [
   "С чем сравнить симптом?",
   "What should the symptom be compared with?",
   "Белгіні немен салыстыру керек?"
  ],
  "mechanism": [
   "Внутриперсональные изменения помогают отделить состояние от устойчивой черты.",
   "Within-person change helps separate state from trait.",
   "Адам ішіндегі өзгеріс уақытша күйді тұрақты қасиеттен бөледі."
  ],
  "options": [
   [
    "1",
    [
     "Только с характером родственников",
     "Only with relatives' temperaments",
     "Тек туыстар мінезімен"
    ],
    [
     "Проверьте вывод: Они не задают его личный фон.",
     "Check the inference: They are not his personal baseline.",
     "Қорытындыны тексеріңіз: Олар оның жеке бастапқы деңгейі емес."
    ],
    [
     "Они не задают его личный фон.",
     "They are not his personal baseline.",
     "Олар оның жеке бастапқы деңгейі емес."
    ]
   ],
   [
    "2",
    [
     "Только с количеством проектов сегодня",
     "Only with today's project count",
     "Тек бүгінгі жоба санымен"
    ],
    [
     "Проверьте вывод: Разовое число не описывает смену состояния.",
     "Check the inference: A spot count does not show change of state.",
     "Қорытындыны тексеріңіз: Бір сан күй ауысуын көрсетпейді."
    ],
    [
     "Разовое число не описывает смену состояния.",
     "A spot count does not show change of state.",
     "Бір сан күй ауысуын көрсетпейді."
    ]
   ],
   [
    "3",
    [
     "С обычным уровнем активности этого пациента",
     "With this patient's usual activity",
     "Осы пациенттің әдеттегі белсенділігімен"
    ],
    [
     "В карте отмечено: Изменение заметно прежде всего относительно его фона.",
     "Chart observation: The shift stands out from his own baseline.",
     "Картадағы бақылау: Өзгеріс өз бастапқы деңгейіне қарағанда айқын."
    ],
    [
     "Изменение заметно прежде всего относительно его фона.",
     "The shift stands out from his own baseline.",
     "Өзгеріс өз бастапқы деңгейіне қарағанда айқын."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 1,
  "title": [
   "Сон и усталость",
   "Sleep and fatigue",
   "Ұйқы және шаршау"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Сон существенно короче, пациент не ощущает потребности отсыпаться.",
   "Sleep is much shorter without a felt need to catch up.",
   "Ұйқы айтарлықтай қысқа, орнын толтыру қажеттілігі сезілмейді."
  ],
  "task": [
   "Что отличает это от жалобы на бессонницу?",
   "What distinguishes this from an insomnia complaint?",
   "Мұның ұйқысыздық шағымынан айырмасы қандай?"
  ],
  "mechanism": [
   "Малая длительность сна и сниженное ощущение потребности не одно и то же.",
   "Reduced time sleeping and reduced felt sleep need are distinct.",
   "Ұйқының қысқаруы мен қажеттілік сезімінің төмендеуі бөлек."
  ],
  "options": [
   [
    "1",
    [
     "Нормальный привычный сон",
     "Usual normal sleep",
     "Әдеттегі қалыпты ұйқы"
    ],
    [
     "Проверьте вывод: Длительность изменилась относительно фона.",
     "Check the inference: Duration changed from baseline.",
     "Қорытындыны тексеріңіз: Ұзақтық бастапқы деңгейден өзгерген."
    ],
    [
     "Длительность изменилась относительно фона.",
     "Duration changed from baseline.",
     "Ұзақтық бастапқы деңгейден өзгерген."
    ]
   ],
   [
    "2",
    [
     "Субъективное снижение потребности во сне",
     "Reduced subjective need for sleep",
     "Ұйқы қажеттілігінің субъектив төмендеуі"
    ],
    [
     "В карте отмечено: Мало спит и не жалуется на усталость.",
     "Chart observation: He sleeps less without reporting fatigue.",
     "Картадағы бақылау: Аз ұйықтайды, шаршауға шағымданбайды."
    ],
    [
     "Мало спит и не жалуется на усталость.",
     "He sleeps less without reporting fatigue.",
     "Аз ұйықтайды, шаршауға шағымданбайды."
    ]
   ],
   [
    "3",
    [
     "Изолированная физическая усталость",
     "Isolated physical fatigue",
     "Тек дене шаршауы"
    ],
    [
     "Проверьте вывод: Пациент её не отмечает.",
     "Check the inference: He does not report it.",
     "Қорытындыны тексеріңіз: Пациент оны айтпайды."
    ],
    [
     "Пациент её не отмечает.",
     "He does not report it.",
     "Пациент оны айтпайды."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 0,
  "title": [
   "Награда и усилие",
   "Reward and effort",
   "Сый және күш салу"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Любое обещание нового проекта вызывает немедленное решение взяться за него.",
   "Any promising new project prompts immediate commitment.",
   "Кез келген үмітті жаңа жоба дереу қосылуға итермелейді."
  ],
  "task": [
   "Какой компонент мотивации виден?",
   "Which component of motivation is expressed?",
   "Мотивацияның қай бөлігі байқалады?"
  ],
  "mechanism": [
   "Ожидаемая награда может запускать приближение до реального результата.",
   "Expected reward can spur approach before reward is received.",
   "Күтілетін сый нәтижеге дейін ұмтылысты тудыра алады."
  ],
  "options": [
   [
    "1",
    [
     "Быстрая мобилизация на ожидаемую награду",
     "Rapid approach to expected reward",
     "Күтілетін сыйға жылдам ұмтылу"
    ],
    [
     "В карте отмечено: Цель появляется раньше фактической награды.",
     "Chart observation: The approach precedes reward delivery.",
     "Картадағы бақылау: Ұмтылыс сыйдан бұрын басталады."
    ],
    [
     "Цель появляется раньше фактической награды.",
     "The approach precedes reward delivery.",
     "Ұмтылыс сыйдан бұрын басталады."
    ]
   ],
   [
    "2",
    [
     "Измеренное удовольствие после итога",
     "Measured enjoyment after completion",
     "Нәтижеден кейін өлшенген ләззат"
    ],
    [
     "Проверьте вывод: До итога ещё не дошли.",
     "Check the inference: The projects have not finished.",
     "Қорытындыны тексеріңіз: Жобалар әлі аяқталмаған."
    ],
    [
     "До итога ещё не дошли.",
     "The projects have not finished.",
     "Жобалар әлі аяқталмаған."
    ]
   ],
   [
    "3",
    [
     "Пассивная реакция на наказание",
     "Passive response to punishment",
     "Жазаға пассив жауап"
    ],
    [
     "Проверьте вывод: Ситуация описывает привлекательную цель.",
     "Check the inference: The cue promises a goal.",
     "Қорытындыны тексеріңіз: Белгі тартымды мақсатты көрсетеді."
    ],
    [
     "Ситуация описывает привлекательную цель.",
     "The cue promises a goal.",
     "Белгі тартымды мақсатты көрсетеді."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 2,
  "title": [
   "Две версии дневника",
   "Two diary periods",
   "Күнделіктің екі кезеңі"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Раньше пациент взвешивал время; в эту неделю добавлял дела несмотря на срыв обязательств.",
   "He usually considered his time, but this week added tasks despite missed commitments.",
   "Бұрын уақытын ескерген, бұл аптада міндетін өткізіп алса да іс қоса берген."
  ],
  "task": [
   "Какая переменная включает последствия?",
   "What variable captures consequences?",
   "Қай айнымалы салдарды қамтиды?"
  ],
  "mechanism": [
   "Клинически важна соразмерность приближения возможностям, а не число идей само по себе.",
   "Approach proportionality to practical capacity matters more than idea count alone.",
   "Идея саны ғана емес, ұмтылыстың мүмкіндікке сай болуы маңызды."
  ],
  "options": [
   [
    "1",
    [
     "Только привлекательность приглашения",
     "Appeal of the invitation alone",
     "Шақыру тартымдылығы ғана"
    ],
    [
     "Проверьте вывод: Не показывает результат для жизни.",
     "Check the inference: It does not capture functional outcome.",
     "Қорытындыны тексеріңіз: Тұрмыстық нәтижені көрсетпейді."
    ],
    [
     "Не показывает результат для жизни.",
     "It does not capture functional outcome.",
     "Тұрмыстық нәтижені көрсетпейді."
    ]
   ],
   [
    "2",
    [
     "Только число часов сна",
     "Hours of sleep alone",
     "Тек ұйқы сағаты"
    ],
    [
     "Проверьте вывод: Сон не описывает все последствия.",
     "Check the inference: Sleep does not cover all consequences.",
     "Қорытындыны тексеріңіз: Ұйқы барлық салдарды қамтымайды."
    ],
    [
     "Сон не описывает все последствия.",
     "Sleep does not cover all consequences.",
     "Ұйқы барлық салдарды қамтымайды."
    ]
   ],
   [
    "3",
    [
     "Нарушение повседневного выполнения обязательств",
     "Disruption to everyday obligations",
     "Күнделікті міндет орындаудың бұзылысы"
    ],
    [
     "В карте отмечено: Дневник показывает срывы дел.",
     "Chart observation: The diary documents missed commitments.",
     "Картадағы бақылау: Күнделік орындалмаған міндеттерді көрсетеді."
    ],
    [
     "Дневник показывает срывы дел.",
     "The diary documents missed commitments.",
     "Күнделік орындалмаған міндеттерді көрсетеді."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 1,
  "title": [
   "Другие причины",
   "Other causes",
   "Өзге себептер"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Доступны сообщения семьи и дневник, но неполны данные о лекарствах и внешних стимуляторах.",
   "Family report and diary are available; medication and stimulant history is incomplete.",
   "Отбасы мен күнделік дерегі бар, дәрі және стимулятор анамнезі толық емес."
  ],
  "task": [
   "Какой риск у быстрого ярлыка?",
   "What is the risk of premature labeling?",
   "Асығыс таңбалаудың қаупі қандай?"
  ],
  "mechanism": [
   "Сходные проявления могут иметь контекстное, лекарственное или иное происхождение.",
   "Similar features can have contextual, medication-related or other origins.",
   "Ұқсас белгілер жағдайдан, дәріден не өзге себептен болуы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Лишиться уже собранного анамнеза",
     "Erase the history already collected",
     "Жиналған анамнезді жоғалту"
    ],
    [
     "Проверьте вывод: Анамнез остаётся информативным.",
     "Check the inference: History remains informative.",
     "Қорытындыны тексеріңіз: Анамнез ақпаратты болып қалады."
    ],
    [
     "Анамнез остаётся информативным.",
     "History remains informative.",
     "Анамнез ақпаратты болып қалады."
    ]
   ],
   [
    "2",
    [
     "Пропустить альтернативное объяснение",
     "Miss an alternative explanation",
     "Баламалы себепті өткізіп алу"
    ],
    [
     "В карте отмечено: Конкурирующие обстоятельства не выяснены.",
     "Chart observation: Competing influences remain unassessed.",
     "Картадағы бақылау: Бәсекелес ықпалдар толық қаралмаған."
    ],
    [
     "Конкурирующие обстоятельства не выяснены.",
     "Competing influences remain unassessed.",
     "Бәсекелес ықпалдар толық қаралмаған."
    ]
   ],
   [
    "3",
    [
     "Узнать генотип пациента по дневнику",
     "Determine genotype from the diary",
     "Күнделікпен генотипті анықтау"
    ],
    [
     "Проверьте вывод: Дневник не является генетическим тестом.",
     "Check the inference: A diary is not a genetic assay.",
     "Қорытындыны тексеріңіз: Күнделік генетикалық талдау емес."
    ],
    [
     "Дневник не является генетическим тестом.",
     "A diary is not a genetic assay.",
     "Күнделік генетикалық талдау емес."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 0,
  "title": [
   "Итог о мотивации",
   "Motivational conclusion",
   "Мотивация қорытындысы"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Смена сна, активности и последствий задокументирована в одном эпизоде.",
   "Sleep, activity and consequences changed during one documented episode.",
   "Ұйқы, белсенділік және салдар бір эпизодта өзгерген."
  ],
  "task": [
   "Какой вывод выдерживает проверку?",
   "Which inference is supported?",
   "Қай қорытынды негізделген?"
  ],
  "mechanism": [
   "Модель приближения описывает механизм поведения, но не измеряет индивидуальный прогноз или медиатор.",
   "The approach model explains behavior without measuring individual prognosis or transmitter levels.",
   "Ұмтылыс үлгісі әрекетті түсіндіреді, бірақ жеке болжам не медиатор деңгейін өлшемейді."
  ],
  "options": [
   [
    "1",
    [
     "Мотивационный разгон совместим с эпизодом подъёма",
     "Escalated approach is compatible with an elevated episode",
     "Күшейген ұмтылыс көтерілу эпизодына сай"
    ],
    [
     "В карте отмечено: Это объяснение наблюдаемого изменения.",
     "Chart observation: It accounts for the observed change.",
     "Картадағы бақылау: Бұл байқалған өзгерісті түсіндіреді."
    ],
    [
     "Это объяснение наблюдаемого изменения.",
     "It accounts for the observed change.",
     "Бұл байқалған өзгерісті түсіндіреді."
    ]
   ],
   [
    "2",
    [
     "Установлена индивидуальная концентрация дофамина",
     "Individual dopamine concentration is established",
     "Жеке дофамин мөлшері анықталды"
    ],
    [
     "Проверьте вывод: Химического измерения нет.",
     "Check the inference: No biochemical measurement exists.",
     "Қорытындыны тексеріңіз: Биохимиялық өлшем жоқ."
    ],
    [
     "Химического измерения нет.",
     "No biochemical measurement exists.",
     "Биохимиялық өлшем жоқ."
    ]
   ],
   [
    "3",
    [
     "Реакция на награду предсказывает точную дату повтора",
     "Reward response predicts exact recurrence date",
     "Сыйға жауап қайталау күнін дәл болжайды"
    ],
    [
     "Проверьте вывод: У этого пациента прогноз не измерен.",
     "Check the inference: Individual recurrence was not measured.",
     "Қорытындыны тексеріңіз: Осы пациенттің қайталануы өлшенбеген."
    ],
    [
     "У этого пациента прогноз не измерен.",
     "Individual recurrence was not measured.",
     "Осы пациенттің қайталануы өлшенбеген."
    ]
   ]
  ]
 }
] as const;
export function m16R52(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m16R52Id,moduleId:16,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Alloy et al. Behavioral Approach System and Behavioral Inhibition System sensitivities and bipolar spectrum disorders: prospective prediction of bipolar mood episodes.",href:"https://pubmed.ncbi.nlm.nih.gov/18271911/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-16-"+m16R52Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
