import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m11R51Id = "the-other-thumb-follows";
const metadata = {
 "patient": [
  "Виртуальный пациент, 23 лет",
  "Fictional patient, age 23",
  "Ойдан шығарылған пациент, 23 жаста"
 ],
 "title": [
  "Второй большой палец повторяет",
  "The other thumb follows",
  "Екінші бас бармақ қайталайды"
 ],
 "opening": [
  "23-летняя девушка с детства замечает: когда правой рукой перебирает мелкие предметы, большой палец левой непроизвольно повторяет движение.",
  "Since childhood, a 23-year-old has noticed that her left thumb involuntarily follows movements made while sorting objects with the right hand.",
  "23 жастағы қыз бала кезінен оң қолымен ұсақ заттарды сұрыптағанда сол бас бармағы сол қимылды еріксіз қайталайтынын байқайды."
 ],
 "summary": [
  "Врожденные зеркальные движения согласуются с двусторонним моторным выходом; физиологические данные не определяют генотип сами по себе.",
  "Congenital mirror movements fit bilateral motor output; physiology alone does not determine genotype.",
  "Туа біткен айна қимылдары екіжақты қимыл шығысына сай; физиологиялық дерек генотипті өздігінен анықтамайды."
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
   "Начало",
   "Onset",
   "Басталуы"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Повторение замечено с детства, не после острого события.",
   "Mirroring dates to childhood, not an acute event.",
   "Қайталау бала кезінен бар, жедел оқиғадан кейін емес."
  ],
  "task": [
   "Как классифицировать ход?",
   "How should the course be characterized?",
   "Ағымды қалай жіктейміз?"
  ],
  "mechanism": [
   "Давнее начало отличает развивающийся фенотип от вновь приобретённого дефицита.",
   "Early onset distinguishes a developmental phenotype from new loss.",
   "Ерте басталу даму фенотипін жаңа тапшылықтан ажыратады."
  ],
  "options": [
   [
    "1",
    [
     "Внезапно возникший парез",
     "Abrupt paresis",
     "Кенет парез"
    ],
    [
     "Проверьте вывод: Течение не острое.",
     "Check the inference: The course is not acute.",
     "Қорытындыны тексеріңіз: Ағым жедел емес."
    ],
    [
     "Течение не острое.",
     "The course is not acute.",
     "Ағым жедел емес."
    ]
   ],
   [
    "2",
    [
     "Приобретённый тремор покоя",
     "Acquired resting tremor",
     "Жүре пайда болған тыныштық треморы"
    ],
    [
     "Проверьте вывод: Жалоба сопровождает действие.",
     "Check the inference: The symptom accompanies an action.",
     "Қорытындыны тексеріңіз: Белгі әрекетке ілеседі."
    ],
    [
     "Жалоба сопровождает действие.",
     "The symptom accompanies an action.",
     "Белгі әрекетке ілеседі."
    ]
   ],
   [
    "3",
    [
     "Длительный феномен с ранним началом",
     "Longstanding early-onset phenomenon",
     "Ерте басталған ұзақ құбылыс"
    ],
    [
     "В карте отмечено: Свежего начала не было.",
     "Chart observation: There was no abrupt onset.",
     "Картадағы бақылау: Кенет басталу болмаған."
    ],
    [
     "Свежего начала не было.",
     "There was no abrupt onset.",
     "Кенет басталу болмаған."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 1,
  "title": [
   "Выполнение команды",
   "Following a command",
   "Пәрменді орындау"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Команда только правому пальцу; левый палец повторяет её без намерения.",
   "Only the right thumb is cued; the left follows unintentionally.",
   "Пәрмен оң бас бармаққа ғана, солы еріксіз қайталайды."
  ],
  "task": [
   "Что отличает левое движение?",
   "What distinguishes the left movement?",
   "Сол қимыл немен ажырайды?"
  ],
  "mechanism": [
   "Зеркальный ответ совпадает с целевой формой в гомологичных мышцах.",
   "Mirroring follows the action in homologous muscles.",
   "Айна жауабы сәйкес бұлшықеттерде бастапқы қимылды қайталайды."
  ],
  "options": [
   [
    "1",
    [
     "Планируемое двуручное действие",
     "Planned bimanual action",
     "Жоспарлы екі қол әрекеті"
    ],
    [
     "Проверьте вывод: Левую сторону не просили двигать.",
     "Check the inference: No left movement was requested.",
     "Қорытындыны тексеріңіз: Сол қолды қозғалту сұралмады."
    ],
    [
     "Левую сторону не просили двигать.",
     "No left movement was requested.",
     "Сол қолды қозғалту сұралмады."
    ]
   ],
   [
    "2",
    [
     "Непроизвольное гомологичное повторение",
     "Involuntary homologous mirroring",
     "Еріксіз сәйкес қайталау"
    ],
    [
     "В карте отмечено: Есть совпадение формы по сторонам.",
     "Chart observation: Action shape matches across sides.",
     "Картадағы бақылау: Қимыл пішіні екі жақта ұқсас."
    ],
    [
     "Есть совпадение формы по сторонам.",
     "Action shape matches across sides.",
     "Қимыл пішіні екі жақта ұқсас."
    ]
   ],
   [
    "3",
    [
     "Случайный редкий тик",
     "An unrelated sporadic tic",
     "Байланыссыз сирек тик"
    ],
    [
     "Проверьте вывод: Ответ воспроизводит задачу с другой стороны.",
     "Check the inference: The response tracks the contralateral task.",
     "Қорытындыны тексеріңіз: Жауап қарсы жақ тапсырмасына сай."
    ],
    [
     "Ответ воспроизводит задачу с другой стороны.",
     "The response tracks the contralateral task.",
     "Жауап қарсы жақ тапсырмасына сай."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 0,
  "title": [
   "Покой",
   "Rest",
   "Тыныштық"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Во время ожидания обе руки спокойны, повтор появляется на усилии.",
   "Both hands are still at rest; mirroring emerges during effort.",
   "Тыныштықта екі қол қозғалмайды; қайталау күш салғанда пайда болады."
  ],
  "task": [
   "Какой контроль полезен?",
   "What is a useful control?",
   "Қай бақылау пайдалы?"
  ],
  "mechanism": [
   "Сравнение преходящей активации и покоя выявляет связь с намерением двигаться.",
   "Movement against rest clarifies linkage to voluntary drive.",
   "Қимыл мен тыныштықты салыстыру ерікті пәрменмен байланысты көрсетеді."
  ],
  "options": [
   [
    "1",
    [
     "Записать покой и одностороннюю попытку",
     "Record rest and unilateral effort",
     "Тыныштық пен бір жақ әрекетін жазу"
    ],
    [
     "В карте отмечено: Фон служит контрольным условием.",
     "Chart observation: Baseline is a control condition.",
     "Картадағы бақылау: Бастапқы фон бақылау болады."
    ],
    [
     "Фон служит контрольным условием.",
     "Baseline is a control condition.",
     "Бастапқы фон бақылау болады."
    ]
   ],
   [
    "2",
    [
     "Исключить покой из сравнения",
     "Exclude rest from comparison",
     "Тыныштықты салыстырудан алып тастау"
    ],
    [
     "Проверьте вывод: Исчезнет контроль спонтанной активности.",
     "Check the inference: Spontaneous activity would have no control.",
     "Қорытындыны тексеріңіз: Өздігінен белсенділік бақылаусыз қалады."
    ],
    [
     "Исчезнет контроль спонтанной активности.",
     "Spontaneous activity would have no control.",
     "Өздігінен белсенділік бақылаусыз қалады."
    ]
   ],
   [
    "3",
    [
     "Рассматривать только походку",
     "Examine gait alone",
     "Тек жүрісті бағалау"
    ],
    [
     "Проверьте вывод: Жалоба касается пальцев при задаче.",
     "Check the inference: The complaint concerns task-linked thumb movement.",
     "Қорытындыны тексеріңіз: Шағым тапсырма кезіндегі саусақ қимылы."
    ],
    [
     "Жалоба касается пальцев при задаче.",
     "The complaint concerns task-linked thumb movement.",
     "Шағым тапсырма кезіндегі саусақ қимылы."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 2,
  "title": [
   "Двусторонняя ЭМГ",
   "Bilateral EMG",
   "Екі жақты ЭМГ"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "При движении правого пальца регистрируются синхронные разряды одноимённых мышц справа и слева.",
   "Right thumb movement recruits synchronous bursts in homologous muscles on both sides.",
   "Оң бас бармақ қимылында сәйкес бұлшықеттер екі жақта қатар белсенді."
  ],
  "task": [
   "Как связать запись и движение?",
   "How does EMG fit the movement?",
   "ЭМГ қимылға қалай сай?"
  ],
  "mechanism": [
   "Одновременность показывает сопряжённый выход, не число активированных корковых областей.",
   "Synchrony shows linked output, not the number of active cortical sites.",
   "Синхрондылық байланысқан шығысты көрсетеді, белсенді қыртыс аймағы санын емес."
  ],
  "options": [
   [
    "1",
    [
     "На левой стороне сигнал отсутствует",
     "No signal is present on the left",
     "Сол жақта сигнал жоқ"
    ],
    [
     "Проверьте вывод: Контрольная ЭМГ зарегистрировала разряды.",
     "Check the inference: EMG recorded left-sided bursts.",
     "Қорытындыны тексеріңіз: ЭМГ сол жақ импульстарын тіркеді."
    ],
    [
     "Контрольная ЭМГ зарегистрировала разряды.",
     "EMG recorded left-sided bursts.",
     "ЭМГ сол жақ импульстарын тіркеді."
    ]
   ],
   [
    "2",
    [
     "Определено число корковых нейронов",
     "The number of cortical neurons is known",
     "Қыртыс нейрондарының саны белгілі"
    ],
    [
     "Проверьте вывод: Поверхностная ЭМГ не считает нейроны.",
     "Check the inference: Surface EMG does not count neurons.",
     "Қорытындыны тексеріңіз: Беттік ЭМГ нейрон санамайды."
    ],
    [
     "Поверхностная ЭМГ не считает нейроны.",
     "Surface EMG does not count neurons.",
     "Беттік ЭМГ нейрон санамайды."
    ]
   ],
   [
    "3",
    [
     "Обе мышцы получают усиливающийся привод",
     "Both muscles receive coupled drive",
     "Екі бұлшықетке байланысқан пәрмен түседі"
    ],
    [
     "В карте отмечено: Контралатеральная активность подтверждена.",
     "Chart observation: Contralateral activation is confirmed.",
     "Картадағы бақылау: Қарсы жақ белсенділігі расталды."
    ],
    [
     "Контралатеральная активность подтверждена.",
     "Contralateral activation is confirmed.",
     "Қарсы жақ белсенділігі расталды."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 1,
  "title": [
   "Анатомическая гипотеза",
   "Anatomic hypothesis",
   "Анатомиялық болжам"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Односторонняя стимуляция моторной зоны при покое в примере вызвала ответы с двух сторон.",
   "Unilateral motor stimulation at rest evoked bilateral responses in this teaching record.",
   "Оқу жазбасында тыныштықта қимыл аймағын біржақты қоздыру екі жақ жауап туғызды."
  ],
  "task": [
   "Какая гипотеза получает поддержку?",
   "Which hypothesis gains support?",
   "Қай болжам қолдау табады?"
  ],
  "mechanism": [
   "Двусторонний ответ от одного стимула согласуется с двусторонней организацией нисходящего выхода.",
   "Bilateral responses to one stimulus fit bilateral organization of descending output.",
   "Бір қоздыруға екіжақты жауап төмендейтін шығыстың екіжақ ұйымдасуына сай."
  ],
  "options": [
   [
    "1",
    [
     "Сигнал остаётся строго односторонним",
     "Output remains strictly unilateral",
     "Шығыс тек бір жақта қалады"
    ],
    [
     "Проверьте вывод: Ответ был по обе стороны.",
     "Check the inference: The response involved both sides.",
     "Қорытындыны тексеріңіз: Жауап екі жақта болды."
    ],
    [
     "Ответ был по обе стороны.",
     "The response involved both sides.",
     "Жауап екі жақта болды."
    ]
   ],
   [
    "2",
    [
     "Один стимул может влиять на обе руки",
     "One stimulus can influence both hands",
     "Бір қоздыру екі қолға ықпал ете алады"
    ],
    [
     "В карте отмечено: Выход регистрировали двусторонне.",
     "Chart observation: Output was recorded bilaterally.",
     "Картадағы бақылау: Шығыс екі жақта тіркелді."
    ],
    [
     "Выход регистрировали двусторонне.",
     "Output was recorded bilaterally.",
     "Шығыс екі жақта тіркелді."
    ]
   ],
   [
    "3",
    [
     "Доказан единственный анатомический путь",
     "One unique anatomical tract is proven",
     "Жалғыз анатомиялық жол дәлелденді"
    ],
    [
     "Проверьте вывод: Физиология не визуализирует отдельные волокна.",
     "Check the inference: Physiology does not image individual fibers.",
     "Қорытындыны тексеріңіз: Физиология жеке талшықты бейнелемейді."
    ],
    [
     "Физиология не визуализирует отдельные волокна.",
     "Physiology does not image individual fibers.",
     "Физиология жеке талшықты бейнелемейді."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 0,
  "title": [
   "Причина",
   "Cause",
   "Себеп"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Фенотип и физиологическая запись доступны; генетический тест не проводили.",
   "Phenotype and physiology are available; no genetic result is provided.",
   "Фенотип пен физиология бар; генетикалық нәтиже жоқ."
  ],
  "task": [
   "Где граница обобщения?",
   "What is the limit of generalization?",
   "Жалпылау шегі қандай?"
  ],
  "mechanism": [
   "DCC — один из возможных генетических контекстов, а не следствие одного клинического паттерна.",
   "DCC is one possible genetic context, not entailed by the movement pattern.",
   "DCC — бір ықтимал гендік мәнмәтін, қимыл үлгісінің міндетті қорытындысы емес."
  ],
  "options": [
   [
    "1",
    [
     "Врождённое зеркалирование вероятно, генотип не определён",
     "Congenital mirroring is likely; genotype is undetermined",
     "Туа айна қимылы ықтимал, генотип белгісіз"
    ],
    [
     "В карте отмечено: Нет генетического подтверждения.",
     "Chart observation: There is no genetic confirmation.",
     "Картадағы бақылау: Генетикалық растау жоқ."
    ],
    [
     "Нет генетического подтверждения.",
     "There is no genetic confirmation.",
     "Генетикалық растау жоқ."
    ]
   ],
   [
    "2",
    [
     "Наличие варианта DCC доказано",
     "A DCC variant is proven",
     "DCC нұсқасы дәлелденді"
    ],
    [
     "Проверьте вывод: Такое исследование не представлено.",
     "Check the inference: No such result is provided.",
     "Қорытындыны тексеріңіз: Ондай нәтиже берілмеген."
    ],
    [
     "Такое исследование не представлено.",
     "No such result is provided.",
     "Ондай нәтиже берілмеген."
    ]
   ],
   [
    "3",
    [
     "Все случаи имеют один механизм",
     "Every case has the same mechanism",
     "Әр жағдайдың механизмі бірдей"
    ],
    [
     "Проверьте вывод: Есть клиническая и физиологическая вариабельность.",
     "Check the inference: Clinical and physiologic findings vary.",
     "Қорытындыны тексеріңіз: Клиника мен физиология өзгермелі."
    ],
    [
     "Есть клиническая и физиологическая вариабельность.",
     "Clinical and physiologic findings vary.",
     "Клиника мен физиология өзгермелі."
    ]
   ]
  ]
 }
] as const;
export function m11R51(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m11R51Id,moduleId:11,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Srour et al. Mutations in DCC cause congenital mirror movements.",href:"https://pubmed.ncbi.nlm.nih.gov/20431009/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-11-"+m11R51Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
