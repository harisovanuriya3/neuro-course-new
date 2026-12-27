import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m22R43Id = "bladder-pressure-and-sacral-roots";
const metadata = {
 "patient": [
  "Виртуальный пациент, 47 лет",
  "Fictional patient, age 47",
  "Ойдан шығарылған пациент, 47 жаста"
 ],
 "title": [
  "Трудное опорожнение мочевого пузыря",
  "Difficulty emptying the bladder",
  "Қуықты босатудың қиындауы"
 ],
 "opening": [
  "У 47-летнего пациента после поясничного эпизода изменились позывы, струя мочи и ощущение кожи при сидении.",
  "After a lumbar episode, a 47-year-old noticed changes in bladder urge, urine stream and skin sensation while seated.",
  "Бел аймағындағы оқиғадан кейін 47 жастағы пациенттің зәрге шақыруы, зәр ағысы және отырғанда тері сезімі өзгерді."
 ],
 "summary": [
  "Детрузорная арефлексия после поражения крестцовых корешков может сочетать чувствительный и парасимпатический дефицит; один остаточный объём неспецифичен.",
  "Detrusor areflexia after sacral root injury may combine sensory and parasympathetic dysfunction; residual volume alone is nonspecific.",
  "Сегізкөз түбірлері зақымданғанда детрузор арефлексиясы сезім мен парасимпатикалық бұзылысты біріктіруі мүмкін; қалдық көлем жеке бейспецификалық."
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
   "Изменение позыва",
   "Change in urge",
   "Шақырудың өзгеруі"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Привычный позыв ослаб, одновременно труднее полностью опорожнить пузырь.",
   "Usual urge weakened and bladder emptying became difficult.",
   "Әдеттегі шақыру әлсіреп, қуықты толық босату қиындады."
  ],
  "task": [
   "Какие две функции изменились?",
   "Which two functions changed?",
   "Қай екі қызмет өзгерді?"
  ],
  "mechanism": [
   "Ощущение наполнения и вывод мочи различны, хоть и связаны одной дугой.",
   "Filling sensation and voiding are distinct but linked by a reflex arc.",
   "Толуды сезу мен босау бөлек, бірақ бір рефлекс доғасымен байланысты."
  ],
  "options": [
   [
    "1",
    [
     "Только ночная регуляция",
     "Nocturnal regulation alone",
     "Тек түнгі реттелу"
    ],
    [
     "Проверьте вывод: Связь со временем суток не описана.",
     "Check the inference: No time-of-day relationship was reported.",
     "Қорытындыны тексеріңіз: Тәулік мезгілімен байланыс берілмеген."
    ],
    [
     "Связь со временем суток не описана.",
     "No time-of-day relationship was reported.",
     "Тәулік мезгілімен байланыс берілмеген."
    ]
   ],
   [
    "2",
    [
     "Только работа почек",
     "Kidney function alone",
     "Тек бүйрек қызметі"
    ],
    [
     "Проверьте вывод: Жалоба связана с функцией нижних мочевых путей.",
     "Check the inference: The symptoms concern lower urinary tract function.",
     "Қорытындыны тексеріңіз: Шағым төменгі зәр жолының қызметіне қатысты."
    ],
    [
     "Жалоба связана с функцией нижних мочевых путей.",
     "The symptoms concern lower urinary tract function.",
     "Шағым төменгі зәр жолының қызметіне қатысты."
    ]
   ],
   [
    "3",
    [
     "Восприятие наполнения и опорожнение",
     "Filling perception and emptying",
     "Толуды сезу және босау"
    ],
    [
     "В карте отмечено: Затронуты позыв и поток.",
     "Chart observation: Both urge and flow are affected.",
     "Картадағы бақылау: Шақыру мен ағыс өзгерген."
    ],
    [
     "Затронуты позыв и поток.",
     "Both urge and flow are affected.",
     "Шақыру мен ағыс өзгерген."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 1,
  "title": [
   "Зона чувствительности",
   "Sensory distribution",
   "Сезім аумағы"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "В седловидной зоне снижена чувствительность; сила стоп сохранена.",
   "Saddle sensation is reduced; foot power is preserved.",
   "Ершік аймағында сезім төмен, табан күші сақталған."
  ],
  "task": [
   "Как совместить осмотр и жалобу?",
   "How do the findings fit the complaint?",
   "Тексеру мен шағым қалай үйлеседі?"
  ],
  "mechanism": [
   "Сакральные чувствительные и автономные волокна могут поражаться при сохранной дистальной силе.",
   "Sacral sensory and autonomic fibers may be impaired despite preserved distal power.",
   "Дисталдық күш сақталса да сегізкөз сезімдік және автономды талшықтары зақымдануы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Плечевое сплетение",
     "Brachial plexus",
     "Иық өрімі"
    ],
    [
     "Проверьте вывод: Оно не обслуживает эту зону.",
     "Check the inference: It does not serve this region.",
     "Қорытындыны тексеріңіз: Бұл аумақты ол қамтамасыз етпейді."
    ],
    [
     "Оно не обслуживает эту зону.",
     "It does not serve this region.",
     "Бұл аумақты ол қамтамасыз етпейді."
    ]
   ],
   [
    "2",
    [
     "Сакральный компонент",
     "A sacral component",
     "Сегізкөздік құрам"
    ],
    [
     "В карте отмечено: Зона чувствительности поддерживает его.",
     "Chart observation: The distribution supports it.",
     "Картадағы бақылау: Сезім аумағы оны қолдайды."
    ],
    [
     "Зона чувствительности поддерживает его.",
     "The distribution supports it.",
     "Сезім аумағы оны қолдайды."
    ]
   ],
   [
    "3",
    [
     "Исключение поражения по силе стоп",
     "Rule out injury from foot power",
     "Табан күшімен зақымды жоққа шығару"
    ],
    [
     "Проверьте вывод: Сила не заменяет сакральный осмотр.",
     "Check the inference: Power does not replace sacral assessment.",
     "Қорытындыны тексеріңіз: Күш сегізкөз тексеруін алмастырмайды."
    ],
    [
     "Сила не заменяет сакральный осмотр.",
     "Power does not replace sacral assessment.",
     "Күш сегізкөз тексеруін алмастырмайды."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 0,
  "title": [
   "Остаток",
   "Residual urine",
   "Қалдық зәр"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "После попытки мочеиспускания на УЗИ остаётся значительный объём мочи.",
   "Ultrasound shows substantial residual urine after a voiding attempt.",
   "Зәр шығаруға әрекеттен кейін УДЗ едәуір қалдық зәрді көрсетті."
  ],
  "task": [
   "Что именно измерено?",
   "What was directly measured?",
   "Тікелей не өлшенді?"
  ],
  "mechanism": [
   "Остаточный объём описывает результат опорожнения, а не место препятствия.",
   "Residual volume describes emptying outcome, not the source of difficulty.",
   "Қалдық көлем босау нәтижесін сипаттайды, бөгет орнын емес."
  ],
  "options": [
   [
    "1",
    [
     "Неполное опорожнение",
     "Incomplete emptying",
     "Толық босамау"
    ],
    [
     "В карте отмечено: Прямо отмечен остаток.",
     "Chart observation: Residual urine was observed directly.",
     "Картадағы бақылау: Қалдық тікелей тіркелген."
    ],
    [
     "Прямо отмечен остаток.",
     "Residual urine was observed directly.",
     "Қалдық тікелей тіркелген."
    ]
   ],
   [
    "2",
    [
     "Доказанная обструкция выхода",
     "Proven outlet obstruction",
     "Шығу жолының дәлелді бітелуі"
    ],
    [
     "Проверьте вывод: По одному УЗИ механизм не отличить.",
     "Check the inference: Ultrasound alone cannot distinguish mechanisms.",
     "Қорытындыны тексеріңіз: Бір УДЗ механизмді ажыратпайды."
    ],
    [
     "По одному УЗИ механизм не отличить.",
     "Ultrasound alone cannot distinguish mechanisms.",
     "Бір УДЗ механизмді ажыратпайды."
    ]
   ],
   [
    "3",
    [
     "Утрата почечной фильтрации",
     "Loss of renal filtration",
     "Бүйрек сүзілуінің жоғалуы"
    ],
    [
     "Проверьте вывод: СКФ этим исследованием не измерена.",
     "Check the inference: The examination did not measure GFR.",
     "Қорытындыны тексеріңіз: Бұл тексеру сүзілу жылдамдығын өлшемеген."
    ],
    [
     "СКФ этим исследованием не измерена.",
     "The examination did not measure GFR.",
     "Бұл тексеру сүзілу жылдамдығын өлшемеген."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 2,
  "title": [
   "Давление и поток",
   "Pressure and flow",
   "Қысым мен ағыс"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Поток слабый, сопровождающего повышения давления детрузора не зарегистрировано.",
   "Flow is low without a corresponding rise in detrusor pressure.",
   "Ағыс әлсіз, детрузор қысымының сәйкес көтерілуі жоқ."
  ],
  "task": [
   "Какой механизм поддержан сильнее?",
   "Which mechanism is better supported?",
   "Қай механизм көбірек қолдау табады?"
  ],
  "mechanism": [
   "Слабо сокращающийся детрузор не создаёт сохранного давления против сопротивления.",
   "An underactive detrusor fails to generate normal pressure against resistance.",
   "Белсенділігі төмен детрузор қарсылыққа қарсы қалыпты қысым жасамайды."
  ],
  "options": [
   [
    "1",
    [
     "Сильное сокращение при закрытом выходе",
     "Strong contraction against a closed outlet",
     "Жабық шығудағы күшті жиырылу"
    ],
    [
     "Проверьте вывод: Здесь не было зарегистрировано высокого давления.",
     "Check the inference: High pressure was not recorded here.",
     "Қорытындыны тексеріңіз: Бұл жерде жоғары қысым тіркелмеген."
    ],
    [
     "Здесь не было зарегистрировано высокого давления.",
     "High pressure was not recorded here.",
     "Бұл жерде жоғары қысым тіркелмеген."
    ]
   ],
   [
    "2",
    [
     "Избыточное образование мочи",
     "Excess urine production",
     "Зәрдің артық түзілуі"
    ],
    [
     "Проверьте вывод: Проба оценивает опорожнение.",
     "Check the inference: The test evaluates voiding.",
     "Қорытындыны тексеріңіз: Сынама босатуды бағалайды."
    ],
    [
     "Проба оценивает опорожнение.",
     "The test evaluates voiding.",
     "Сынама босатуды бағалайды."
    ]
   ],
   [
    "3",
    [
     "Недостаточная активность детрузора",
     "Detrusor underactivity",
     "Детрузор белсенділігінің жеткіліксіздігі"
    ],
    [
     "В карте отмечено: Подъём давления отсутствует.",
     "Chart observation: A pressure rise is absent.",
     "Картадағы бақылау: Қысымның көтерілуі жоқ."
    ],
    [
     "Подъём давления отсутствует.",
     "A pressure rise is absent.",
     "Қысымның көтерілуі жоқ."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 1,
  "title": [
   "Соответствие дуге",
   "Mapping the reflex arc",
   "Рефлекс доғасына сай келуі"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Позыв снижен и сокращение слабое; при осмотре также есть чувствительный дефицит.",
   "Urge and contraction are reduced, with sensory loss on examination.",
   "Шақыру мен жиырылу әлсіз, тексеруде сезім кеміген."
  ],
  "task": [
   "Какой вывод объясняет все находки?",
   "What fits all findings?",
   "Барлық табылымды не түсіндіреді?"
  ],
  "mechanism": [
   "Крестцовая петля включает вход наполнения и парасимпатический выход к детрузору.",
   "The sacral loop includes filling afference and parasympathetic outflow to detrusor.",
   "Сегізкөз ілмегі толу афферентін және детрузорға парасимпатикалық шығысты қамтиды."
  ],
  "options": [
   [
    "1",
    [
     "Изменилось только произвольное решение",
     "Only voluntary choice changed",
     "Тек ерікті шешім өзгерген"
    ],
    [
     "Проверьте вывод: Сокращение объективно оценено.",
     "Check the inference: Contraction was objectively assessed.",
     "Қорытындыны тексеріңіз: Жиырылу объективті бағаланған."
    ],
    [
     "Сокращение объективно оценено.",
     "Contraction was objectively assessed.",
     "Жиырылу объективті бағаланған."
    ]
   ],
   [
    "2",
    [
     "Возможно сочетанное нарушение входа и выхода",
     "Combined input and output dysfunction is possible",
     "Кіріс пен шығыс қатар бұзылуы мүмкін"
    ],
    [
     "В карте отмечено: Ослаблены ощущение и ответ.",
     "Chart observation: Both perception and response are impaired.",
     "Картадағы бақылау: Сезім мен жауап әлсіреген."
    ],
    [
     "Ослаблены ощущение и ответ.",
     "Both perception and response are impaired.",
     "Сезім мен жауап әлсіреген."
    ]
   ],
   [
    "3",
    [
     "Утрачен только симпатический контроль сердца",
     "Only cardiac sympathetic control is lost",
     "Тек жүректің симпатикалық бақылауы жоғалған"
    ],
    [
     "Проверьте вывод: Сердечный маркер не участвовал в пробах.",
     "Check the inference: No cardiac variable was involved.",
     "Қорытындыны тексеріңіз: Сынамада жүрек көрсеткіші болмаған."
    ],
    [
     "Сердечный маркер не участвовал в пробах.",
     "No cardiac variable was involved.",
     "Сынамада жүрек көрсеткіші болмаған."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 0,
  "title": [
   "Предел локализации",
   "Localization limit",
   "Орналасу шегі"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Записи совместимы с нарушением сакральной дуги, но не содержат прямой записи отдельного нерва.",
   "The findings fit sacral reflex dysfunction but do not directly record an individual nerve.",
   "Деректер сегізкөз доғасының бұзылысына сәйкес, бірақ жеке жүйке жазбасы жоқ."
  ],
  "task": [
   "Как закончить описание?",
   "How should the interpretation end?",
   "Сипаттаманы қалай аяқтау керек?"
  ],
  "mechanism": [
   "Комбинация результатов сужает уровень, не определяя точное число повреждённых волокон.",
   "The combination narrows localization without counting damaged fibers.",
   "Нәтижелер орынды тарылтады, зақымдалған талшық санын анықтамайды."
  ],
  "options": [
   [
    "1",
    [
     "Сакральная дисфункция вероятна, точная доля волокон неизвестна",
     "Sacral dysfunction is likely; fiber involvement is not quantified",
     "Сегізкөз дисфункциясы ықтимал, талшық мөлшері белгісіз"
    ],
    [
     "В карте отмечено: Нет прямой оценки каждого волокна.",
     "Chart observation: No individual fiber was measured.",
     "Картадағы бақылау: Жеке талшық бағаланбаған."
    ],
    [
     "Нет прямой оценки каждого волокна.",
     "No individual fiber was measured.",
     "Жеке талшық бағаланбаған."
    ]
   ],
   [
    "2",
    [
     "Подтверждён единичный повреждённый аксон",
     "A single injured axon is confirmed",
     "Бір зақымданған аксон расталды"
    ],
    [
     "Проверьте вывод: Разрешение проб недостаточно для такого вывода.",
     "Check the inference: The tests lack that resolution.",
     "Қорытындыны тексеріңіз: Сынама ажыратымдылығы жеткіліксіз."
    ],
    [
     "Разрешение проб недостаточно для такого вывода.",
     "The tests lack that resolution.",
     "Сынама ажыратымдылығы жеткіліксіз."
    ]
   ],
   [
    "3",
    [
     "Любая задержка мочи доказывает сакральный очаг",
     "All urinary retention proves sacral injury",
     "Зәрдің кез келген кідіруі сегізкөз ошағын дәлелдейді"
    ],
    [
     "Проверьте вывод: Другие причины задержки существуют.",
     "Check the inference: Other causes of retention exist.",
     "Қорытындыны тексеріңіз: Кідірудің басқа себептері бар."
    ],
    [
     "Другие причины задержки существуют.",
     "Other causes of retention exist.",
     "Кідірудің басқа себептері бар."
    ]
   ]
  ]
 }
] as const;
export function m22R43(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m22R43Id,moduleId:22,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Light, Beric & Petronic. Detrusor function with lesions of the cauda equina, with special emphasis on the bladder neck.",href:"https://pubmed.ncbi.nlm.nih.gov/8437259/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-22-"+m22R43Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
