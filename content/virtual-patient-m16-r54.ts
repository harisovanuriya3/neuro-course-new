import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m16R54Id = "enjoys-the-song-when-it-starts";
const metadata = {
 "patient": [
  "Виртуальный пациент, 36 лет",
  "Fictional patient, age 36",
  "Ойдан шығарылған пациент, 36 жаста"
 ],
 "title": [
  "Когда музыка уже звучит",
  "When the music begins",
  "Музыка басталған кезде"
 ],
 "opening": [
  "36-летняя пациентка перестала сама включать любимую музыку. Когда знакомая песня всё же звучит, она говорит, что по-прежнему радуется ей.",
  "A 36-year-old no longer turns on favorite music herself. Once a familiar song is playing, she says she still enjoys it.",
  "36 жастағы пациент сүйікті музыкасын өзі қоспайтын болды. Таныс ән ойнағанда оны әлі де ұнататынын айтады."
 ],
 "summary": [
  "Ожидаемое удовольствие, выбор усилия и удовольствие во время опыта можно различать; ни одна проба не определяет диагноз или концентрацию нейромедиатора.",
  "Expected pleasure, effort choice and in-the-moment enjoyment can dissociate; no one task diagnoses a condition or measures transmitter levels.",
  "Күтілетін ләззат, күш салу таңдауы және сол сәттегі қуаныш ажырауы мүмкін; бір сынама диагноз қоймайды не медиатор деңгейін өлшемейді."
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
  "correct": 1,
  "title": [
   "Два момента",
   "Two moments",
   "Екі сәт"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Редко начинает слушать, но говорит о радости после начала.",
   "She seldom starts listening, yet reports enjoyment once it begins.",
   "Тыңдауды сирек бастайды, бірақ басталғанда қуанатынын айтады."
  ],
  "task": [
   "Что требуется оценить отдельно?",
   "What should be rated separately?",
   "Нені бөлек бағалау керек?"
  ],
  "mechanism": [
   "Ценность ожидаемого результата и его переживание не обязательно меняются вместе.",
   "Expected value and experienced pleasure do not necessarily move together.",
   "Күтілетін құндылық пен бастан өткен ләззат міндетті қатар өзгермейді."
  ],
  "options": [
   [
    "1",
    [
     "Только остроту слуха",
     "Hearing acuity alone",
     "Тек есту жітілігі"
    ],
    [
     "Проверьте вывод: Она положительно переживает уже звучащую музыку.",
     "Check the inference: She enjoys music once it is playing.",
     "Қорытындыны тексеріңіз: Музыка ойнағанда оны ұнатады."
    ],
    [
     "Она положительно переживает уже звучащую музыку.",
     "She enjoys music once it is playing.",
     "Музыка ойнағанда оны ұнатады."
    ]
   ],
   [
    "2",
    [
     "Ожидание и удовольствие в моменте",
     "Anticipation and in-the-moment pleasure",
     "Күту және сол сәттегі ләззат"
    ],
    [
     "В карте отмечено: По рассказу эти компоненты различаются.",
     "Chart observation: The history distinguishes these components.",
     "Картадағы бақылау: Анамнез бұл бөліктерді ажыратады."
    ],
    [
     "По рассказу эти компоненты различаются.",
     "The history distinguishes these components.",
     "Анамнез бұл бөліктерді ажыратады."
    ]
   ],
   [
    "3",
    [
     "Только силу руки",
     "Hand strength alone",
     "Тек қол күші"
    ],
    [
     "Проверьте вывод: Жалоба направлена на инициативу.",
     "Check the inference: The complaint concerns initiative.",
     "Қорытындыны тексеріңіз: Шағым бастамаға қатысты."
    ],
    [
     "Жалоба направлена на инициативу.",
     "The complaint concerns initiative.",
     "Шағым бастамаға қатысты."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 0,
  "title": [
   "Контроль исполнения",
   "Performance control",
   "Орындауды бақылау"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "На прямую просьбу пациентка без труда выполняет нужное движение и запускает песню.",
   "On request she executes the required movement and starts the song easily.",
   "Сұрағанда қажет қимылды оңай жасап, әнді қосады."
  ],
  "task": [
   "Какую альтернативу это ослабляет?",
   "Which alternative does this weaken?",
   "Бұл қай баламаны әлсіретеді?"
  ],
  "mechanism": [
   "Сохранная способность выполнить действие отделяет возможность от выбора его начать.",
   "Ability to execute separates capability from willingness to initiate.",
   "Орындай алу қабілетті әрекетті бастау таңдауынан айырады."
  ],
  "options": [
   [
    "1",
    [
     "Невозможность технического движения",
     "Inability to execute the required movement",
     "Қажет қимылды орындай алмау"
    ],
    [
     "В карте отмечено: Движение выполняется по просьбе.",
     "Chart observation: Movement is executed on request.",
     "Картадағы бақылау: Сұрағанда қимыл орындалады."
    ],
    [
     "Движение выполняется по просьбе.",
     "Movement is executed on request.",
     "Сұрағанда қимыл орындалады."
    ]
   ],
   [
    "2",
    [
     "Низкая самостоятельная инициатива",
     "Low spontaneous initiation",
     "Өздігінен бастау төмен"
    ],
    [
     "Проверьте вывод: Она остаётся частью истории.",
     "Check the inference: It remains part of the history.",
     "Қорытындыны тексеріңіз: Ол анамнез бөлігі болып қалады."
    ],
    [
     "Она остаётся частью истории.",
     "It remains part of the history.",
     "Ол анамнез бөлігі болып қалады."
    ]
   ],
   [
    "3",
    [
     "Участие ожидаемой выгоды",
     "A role for expected reward",
     "Күтілетін сый үлесі"
    ],
    [
     "Проверьте вывод: Сохранная моторика не исключает этот механизм.",
     "Check the inference: Intact movement does not exclude this mechanism.",
     "Қорытындыны тексеріңіз: Сақталған қимыл бұл механизмді жоққа шығармайды."
    ],
    [
     "Сохранная моторика не исключает этот механизм.",
     "Intact movement does not exclude this mechanism.",
     "Сақталған қимыл бұл механизмді жоққа шығармайды."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 2,
  "title": [
   "Метод сравнения",
   "Comparison design",
   "Салыстыру әдісі"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Оценка до звучания и сразу после прослушивания собрана для одной и той же песни.",
   "Ratings before and after listening concern the same song.",
   "Тыңдауға дейінгі және кейінгі баға бір әнге қатысты."
  ],
  "task": [
   "Зачем не менять песню?",
   "Why hold the song constant?",
   "Әнді неге ауыстырмау керек?"
  ],
  "mechanism": [
   "Фиксированный стимул помогает сравнить стадии реакции, а не предпочтения между объектами.",
   "A fixed stimulus isolates reaction phase rather than preference between stimuli.",
   "Бір стимул әртүрлі затты ұнатуды емес, жауап сатысын бөледі."
  ],
  "options": [
   [
    "1",
    [
     "Получить сразу долгосрочный прогноз",
     "Obtain a long-term prediction immediately",
     "Ұзақ болжамды бірден алу"
    ],
    [
     "Проверьте вывод: Две оценки относятся к одному визиту.",
     "Check the inference: Both ratings are within one visit.",
     "Қорытындыны тексеріңіз: Екі баға бір қабылдауға қатысты."
    ],
    [
     "Две оценки относятся к одному визиту.",
     "Both ratings are within one visit.",
     "Екі баға бір қабылдауға қатысты."
    ]
   ],
   [
    "2",
    [
     "Доказать одинаковую реакцию всех пациентов",
     "Prove equivalent responses in all patients",
     "Барлық пациент жауабы бірдей екенін дәлелдеу"
    ],
    [
     "Проверьте вывод: Это индивидуальное сравнение.",
     "Check the inference: This is a within-patient comparison.",
     "Қорытындыны тексеріңіз: Бұл бір пациент ішіндегі салыстыру."
    ],
    [
     "Это индивидуальное сравнение.",
     "This is a within-patient comparison.",
     "Бұл бір пациент ішіндегі салыстыру."
    ]
   ],
   [
    "3",
    [
     "Уменьшить влияние различий стимулов",
     "Reduce stimulus differences as a confound",
     "Стимул айырмасының ықпалын азайту"
    ],
    [
     "В карте отмечено: Меняется стадия, не предмет оценки.",
     "Chart observation: Phase changes, not the item.",
     "Картадағы бақылау: Саты өзгереді, бағаланатын зат емес."
    ],
    [
     "Меняется стадия, не предмет оценки.",
     "Phase changes, not the item.",
     "Саты өзгереді, бағаланатын зат емес."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 1,
  "title": [
   "Усилие и награда",
   "Effort and reward",
   "Күш салу және сый"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Чтобы услышать ту же песню, выбирает вариант с меньшим усилием; оценка удовольствия после обычная.",
   "She chooses the less effortful route to the same song but rates enjoyment normally afterward.",
   "Сол ән үшін жеңіл жолды таңдайды; кейінгі ләззат бағасы әдеттегідей."
  ],
  "task": [
   "Что показывает различие?",
   "What does the discrepancy show?",
   "Айырма нені көрсетеді?"
  ],
  "mechanism": [
   "Выбор зависит от ценности за вычетом субъективной цены действия, не только от удовольствия после него.",
   "Choice reflects value in relation to subjective cost, not simply enjoyment afterward.",
   "Таңдау тек кейінгі ләззаттан емес, құндылық пен субъектив шығыннан тәуелді."
  ],
  "options": [
   [
    "1",
    [
     "Исчезновение удовольствия после песни",
     "Lost enjoyment after the song",
     "Әннен кейін ләззат жоғалған"
    ],
    [
     "Проверьте вывод: Оценка удовольствия не снизилась.",
     "Check the inference: Her enjoyment rating did not fall.",
     "Қорытындыны тексеріңіз: Ләззат бағасы төмендеген жоқ."
    ],
    [
     "Оценка удовольствия не снизилась.",
     "Her enjoyment rating did not fall.",
     "Ләззат бағасы төмендеген жоқ."
    ]
   ],
   [
    "2",
    [
     "Меньшая готовность вкладывать усилие при сохранном переживании",
     "Less willingness to invest effort despite retained liking",
     "Ләззат сақталса да күш салуға дайындық аз"
    ],
    [
     "В карте отмечено: Удовольствие и усилие дали разные результаты.",
     "Chart observation: Liking and effort differed.",
     "Картадағы бақылау: Ләззат пен күш нәтижесі бөлек."
    ],
    [
     "Удовольствие и усилие дали разные результаты.",
     "Liking and effort differed.",
     "Ләззат пен күш нәтижесі бөлек."
    ]
   ],
   [
    "3",
    [
     "Доказательство проигрывания только одной записи",
     "Proof that only one recording played",
     "Тек бір жазба ойнағанының дәлелі"
    ],
    [
     "Проверьте вывод: Число записей не объясняет выбор усилия.",
     "Check the inference: Recording count does not explain effort choice.",
     "Қорытындыны тексеріңіз: Жазба саны күш таңдауды түсіндірмейді."
    ],
    [
     "Число записей не объясняет выбор усилия.",
     "Recording count does not explain effort choice.",
     "Жазба саны күш таңдауды түсіндірмейді."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 0,
  "title": [
   "Цена усилия",
   "Effort cost",
   "Күш салу құны"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Пациентка отмечает утомляемость; тест показывает снижение выбора усилия, но не измеряет отдельно субъективную цену.",
   "She reports fatigue; the test shows lower willingness but does not separately quantify subjective effort cost.",
   "Пациент шаршағыштықты айтады; сынама күш салу таңдауын төмен көрсетеді, бірақ субъектив шығынды бөлек өлшемейді."
  ],
  "task": [
   "Какое объяснение остаётся возможным?",
   "Which explanation remains possible?",
   "Қай түсінік әлі мүмкін?"
  ],
  "mechanism": [
   "Слабое приближение может следовать и из малой ожидаемой выгоды, и из большой цены действия.",
   "Low approach can reflect lower expected benefit or greater action cost.",
   "Ұмтылыс азаюы пайда күтімінің аздығынан немесе әрекет құнының өсуінен болуы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Некоторый вклад усталости или цены действия",
     "Some contribution of fatigue or action cost",
     "Шаршау не әрекет құнының үлесі"
    ],
    [
     "В карте отмечено: Низкий выбор усилия сам этого не разделяет.",
     "Chart observation: Effort choice alone does not distinguish these causes.",
     "Картадағы бақылау: Күш таңдауы себептерді жеке ажыратпайды."
    ],
    [
     "Низкий выбор усилия сам этого не разделяет.",
     "Effort choice alone does not distinguish these causes.",
     "Күш таңдауы себептерді жеке ажыратпайды."
    ]
   ],
   [
    "2",
    [
     "Невозможность услышать песню",
     "Inability to hear the song",
     "Әнді ести алмау"
    ],
    [
     "Проверьте вывод: При звучании она узнаёт мелодию.",
     "Check the inference: She recognizes the song when it plays.",
     "Қорытындыны тексеріңіз: Ән ойнағанда әуенді таниды."
    ],
    [
     "При звучании она узнаёт мелодию.",
     "She recognizes the song when it plays.",
     "Ән ойнағанда әуенді таниды."
    ]
   ],
   [
    "3",
    [
     "Установленная полная утрата всех эмоций",
     "Established loss of all emotion",
     "Барлық эмоция жоғалғаны анықталған"
    ],
    [
     "Проверьте вывод: Положительная реакция зарегистрирована.",
     "Check the inference: A positive response is recorded.",
     "Қорытындыны тексеріңіз: Оң жауап тіркелген."
    ],
    [
     "Положительная реакция зарегистрирована.",
     "A positive response is recorded.",
     "Оң жауап тіркелген."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 2,
  "title": [
   "Итог с границами",
   "Conclusion with limits",
   "Шекті қорытынды"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Сохранное удовольствие в моменте сочетается с низкой инициативой в нескольких ситуациях.",
   "Retained immediate enjoyment coexists with low initiative in several situations.",
   "Сол сәттегі ләззат сақталып, бірнеше жағдайда бастама төмен."
  ],
  "task": [
   "Как описать результат без подмены диагноза?",
   "How should this be summarized without implying a diagnosis?",
   "Диагнозды алмастырмай, нәтижені қалай сипаттаймыз?"
  ],
  "mechanism": [
   "Функциональные компоненты описывают профиль, но клиническая классификация требует дополнительных данных.",
   "Functional components describe the profile; classification needs more evidence.",
   "Қызметтік бөліктер көріністі сипаттайды; жіктеу үшін қосымша дерек керек."
  ],
  "options": [
   [
    "1",
    [
     "Диагностировать по одному выбору низкой нагрузки",
     "Diagnose from one low-effort choice",
     "Бір жеңіл әрекет таңдауымен диагноз қою"
    ],
    [
     "Проверьте вывод: Один выбор неспецифичен.",
     "Check the inference: One choice is not specific.",
     "Қорытындыны тексеріңіз: Бір таңдау бейспецификалық."
    ],
    [
     "Один выбор неспецифичен.",
     "One choice is not specific.",
     "Бір таңдау бейспецификалық."
    ]
   ],
   [
    "2",
    [
     "Считать любую радость доказательством полного благополучия",
     "Treat any enjoyment as proof of full well-being",
     "Кез келген қуанышты толық саулық дәлелі санау"
    ],
    [
     "Проверьте вывод: Остальные функции могут оставаться уязвимыми.",
     "Check the inference: Other capacities may remain impaired.",
     "Қорытындыны тексеріңіз: Басқа қызметтер осал болуы мүмкін."
    ],
    [
     "Остальные функции могут оставаться уязвимыми.",
     "Other capacities may remain impaired.",
     "Басқа қызметтер осал болуы мүмкін."
    ]
   ],
   [
    "3",
    [
     "Различать инициативу, ожидание и удовольствие",
     "Distinguish initiation, expectation and enjoyment",
     "Бастама, күту және ләззатты ажырату"
    ],
    [
     "В карте отмечено: Эти измерения различаются у пациентки.",
     "Chart observation: These measures diverge in this patient.",
     "Картадағы бақылау: Бұл өлшемдер пациентте ажырайды."
    ],
    [
     "Эти измерения различаются у пациентки.",
     "These measures diverge in this patient.",
     "Бұл өлшемдер пациентте ажырайды."
    ]
   ]
  ]
 }
] as const;
export function m16R54(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m16R54Id,moduleId:16,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Sherdell, Waugh & Gotlib. Anticipatory pleasure predicts motivation for reward in major depression.",href:"https://pubmed.ncbi.nlm.nih.gov/21842963/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-16-"+m16R54Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
