import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m16R43Id = "her-face-without-familiarity";
const metadata = {
 "patient": [
  "Виртуальный пациент, 56 лет",
  "Fictional patient, age 56",
  "Ойдан шығарылған пациент, 56 жаста"
 ],
 "title": [
  "Лицо знакомо, ощущение другое",
  "A familiar face, an unfamiliar feeling",
  "Таныс бет, өзгеше сезім"
 ],
 "opening": [
  "56-летний пациент называет имя человека на семейной фотографии, но при встрече говорит, что ощущение узнавания изменилось.",
  "A 56-year-old names the person in a family photograph but reports a changed feeling of recognition in person.",
  "56 жастағы пациент отбасылық суреттегі адамның атын атайды, бірақ жүзбе-жүз кездесуде таныстық сезімі өзгергенін айтады."
 ],
 "summary": [
  "Идентификация и эмоциональная знакомость могут расходиться. Кожная проводимость косвенно отражает ориентировочную реакцию и не доказывает причину убеждения.",
  "Identity and emotional familiarity can diverge. Skin conductance indirectly reflects orienting, not the cause of a belief.",
  "Тұлғаны тану мен эмоциялық таныстық ажырауы мүмкін. Тері өткізгіштігі бағдар жауабын жанама көрсетеді, сенімнің себебін дәлелдемейді."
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
   "Жалоба и слова",
   "Complaint and naming",
   "Шағым және атау"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "По фото имя названо правильно. При встрече пациент считает знакомого похожим, но незнакомым.",
   "He names the pictured person, yet regards them in person as a similar-looking stranger.",
   "Ол суреттегі адамды атайды, бірақ кездескенде ұқсас бейтаныс деп санайды."
  ],
  "task": [
   "Что следует различить?",
   "What should be distinguished?",
   "Нені ажырату керек?"
  ],
  "mechanism": [
   "Явная идентичность и аффективная знакомость представляют разные измерения узнавания.",
   "Explicit identity and affective familiarity are different dimensions of recognition.",
   "Айқын тұлға мен эмоциялық таныстық танудың бөлек өлшемдері."
  ],
  "options": [
   [
    "1",
    [
     "Зрение и слух как органы",
     "Sight and hearing as organs",
     "Көру мен есту мүшелері"
    ],
    [
     "Проверьте вывод: Обе части рассказа касаются лица.",
     "Check the inference: Both parts of the complaint concern a face.",
     "Қорытындыны тексеріңіз: Шағымның екі бөлігі де бетке қатысты."
    ],
    [
     "Обе части рассказа касаются лица.",
     "Both parts of the complaint concern a face.",
     "Шағымның екі бөлігі де бетке қатысты."
    ]
   ],
   [
    "2",
    [
     "Узнавание и сила хвата",
     "Recognition and grip strength",
     "Тану және қысу күші"
    ],
    [
     "Проверьте вывод: Сила не входит в наблюдение.",
     "Check the inference: Strength is not involved in the observation.",
     "Қорытындыны тексеріңіз: Күш бақылауға кірмейді."
    ],
    [
     "Сила не входит в наблюдение.",
     "Strength is not involved in the observation.",
     "Күш бақылауға кірмейді."
    ]
   ],
   [
    "3",
    [
     "Называние и субъективную знакомость",
     "Naming and felt familiarity",
     "Атау мен субъектив таныстық"
    ],
    [
     "В карте отмечено: Факты расходятся именно по этим осям.",
     "Chart observation: The observations differ on these two axes.",
     "Картадағы бақылау: Деректер осы екі өлшем бойынша ажырайды."
    ],
    [
     "Факты расходятся именно по этим осям.",
     "The observations differ on these two axes.",
     "Деректер осы екі өлшем бойынша ажырайды."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 1,
  "title": [
   "Сопоставление лиц",
   "Face matching",
   "Беттерді сәйкестендіру"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "В пробе пациент правильно совмещает разные фотографии одного незнакомого человека.",
   "He matches different photographs of the same unfamiliar face.",
   "Пациент бір бейтаныс адамның түрлі суреттерін дұрыс сәйкестендіреді."
  ],
  "task": [
   "Что ослабляет эта проба?",
   "What does the result argue against?",
   "Сынама қай нұсқаны әлсіретеді?"
  ],
  "mechanism": [
   "Сопоставление зрительной формы может работать при изменении эмоционального значения.",
   "Visual matching may remain intact when emotional salience changes.",
   "Эмоциялық мән өзгерсе де көру сәйкестігі сақталуы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Изменение чувства знакомости",
     "Altered sense of familiarity",
     "Таныстық сезімінің өзгеруі"
    ],
    [
     "Проверьте вывод: Зрительная проба не измеряет ощущение.",
     "Check the inference: Visual matching does not measure the feeling.",
     "Қорытындыны тексеріңіз: Көру сынамасы сезімді өлшемейді."
    ],
    [
     "Зрительная проба не измеряет ощущение.",
     "Visual matching does not measure the feeling.",
     "Көру сынамасы сезімді өлшемейді."
    ]
   ],
   [
    "2",
    [
     "Грубый дефект различения лиц",
     "A broad face-discrimination deficit",
     "Бетті ажыратудың ауыр ақауы"
    ],
    [
     "В карте отмечено: Зрительный контроль выполнен правильно.",
     "Chart observation: The visual control was correct.",
     "Картадағы бақылау: Көру бақылауы дұрыс орындалды."
    ],
    [
     "Зрительный контроль выполнен правильно.",
     "The visual control was correct.",
     "Көру бақылауы дұрыс орындалды."
    ]
   ],
   [
    "3",
    [
     "Возможное нарушение оценки убеждения",
     "Possible impaired belief evaluation",
     "Сенімді бағалаудың ықтимал бұзылысы"
    ],
    [
     "Проверьте вывод: Эта проба не оценивает убеждение.",
     "Check the inference: The test does not assess belief evaluation.",
     "Қорытындыны тексеріңіз: Сынама сенімді бағаламайды."
    ],
    [
     "Эта проба не оценивает убеждение.",
     "The test does not assess belief evaluation.",
     "Сынама сенімді бағаламайды."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 0,
  "title": [
   "Сравнение условий",
   "Comparison conditions",
   "Салыстыру жағдайлары"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Использованы фотографии знакомых и незнакомых без различия размера.",
   "Familiar and unfamiliar faces were shown at the same display size.",
   "Таныс пен бейтаныс беттер бір өлшеммен көрсетілген."
  ],
  "task": [
   "Зачем выровнять размер?",
   "Why match display size?",
   "Өлшемді неге теңестіреміз?"
  ],
  "mechanism": [
   "Физическая заметность может изменять ориентировку вне эффекта знакомости.",
   "Physical salience can change orienting independently of familiarity.",
   "Физикалық байқалғыштық таныстықтан бөлек бағдарды өзгерте алады."
  ],
  "options": [
   [
    "1",
    [
     "Снизить вклад физической заметности",
     "Reduce physical salience confounding",
     "Физикалық байқалғыштық ықпалын азайту"
    ],
    [
     "В карте отмечено: Иначе размер может объяснить разницу.",
     "Chart observation: Otherwise size may explain a group difference.",
     "Картадағы бақылау: Әйтпесе айырманы өлшем түсіндіруі мүмкін."
    ],
    [
     "Иначе размер может объяснить разницу.",
     "Otherwise size may explain a group difference.",
     "Әйтпесе айырманы өлшем түсіндіруі мүмкін."
    ]
   ],
   [
    "2",
    [
     "Сделать знакомые лица неузнаваемыми",
     "Make familiar faces unrecognizable",
     "Таныс беттерді танылмайтын ету"
    ],
    [
     "Проверьте вывод: Цель не в скрытии идентичности.",
     "Check the inference: The goal is not to mask identity.",
     "Қорытындыны тексеріңіз: Мақсат тұлғаны жасыру емес."
    ],
    [
     "Цель не в скрытии идентичности.",
     "The goal is not to mask identity.",
     "Мақсат тұлғаны жасыру емес."
    ]
   ],
   [
    "3",
    [
     "Измерить остроту зрения",
     "Measure acuity",
     "Көру жітілігін өлшеу"
    ],
    [
     "Проверьте вывод: Это не таблица остроты зрения.",
     "Check the inference: This is not an acuity chart.",
     "Қорытындыны тексеріңіз: Бұл көру жітілігі кестесі емес."
    ],
    [
     "Это не таблица остроты зрения.",
     "This is not an acuity chart.",
     "Бұл көру жітілігі кестесі емес."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 2,
  "title": [
   "Автономная запись",
   "Autonomic recording",
   "Автономдық жазба"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Кожная реакция на звук есть; знакомые и незнакомые лица не разделились по ответу.",
   "A tone produces a skin response; familiar and unfamiliar faces are not differentiated by that response.",
   "Дыбыс тері жауабын туғызады; таныс және бейтаныс беттердің жауабы бөлінбейді."
  ],
  "task": [
   "Как читать контроль звуком?",
   "How should the tone control be read?",
   "Дыбыс бақылауын қалай бағалаймыз?"
  ],
  "mechanism": [
   "Сохранная реакция в другом условии ослабляет версию общей неспособности ответить.",
   "Preserved response in another condition argues against universal nonresponsiveness.",
   "Өзге жағдайда сақталған жауап жалпы жауап бере алмау нұсқасын әлсіретеді."
  ],
  "options": [
   [
    "1",
    [
     "Кожный ответ полностью отсутствует",
     "Skin response is entirely absent",
     "Тері жауабы толық жоқ"
    ],
    [
     "Проверьте вывод: На звук зарегистрирована реакция.",
     "Check the inference: The tone evoked a response.",
     "Қорытындыны тексеріңіз: Дыбыс жауап туғызды."
    ],
    [
     "На звук зарегистрирована реакция.",
     "The tone evoked a response.",
     "Дыбыс жауап туғызды."
    ]
   ],
   [
    "2",
    [
     "Все эмоциональные реакции утрачены",
     "All emotional responses are lost",
     "Барлық эмоциялық жауап жоғалған"
    ],
    [
     "Проверьте вывод: Проверены лишь отдельные условия.",
     "Check the inference: Only selected conditions were tested.",
     "Қорытындыны тексеріңіз: Тек жеке жағдайлар тексерілген."
    ],
    [
     "Проверены лишь отдельные условия.",
     "Only selected conditions were tested.",
     "Тек жеке жағдайлар тексерілген."
    ]
   ],
   [
    "3",
    [
     "Уменьшение дифференциации зависит от стимула",
     "Reduced differentiation is stimulus-dependent",
     "Ажырату азаюы стимулға тәуелді"
    ],
    [
     "В карте отмечено: Реакция на звук остаётся.",
     "Chart observation: The tone response remains.",
     "Картадағы бақылау: Дыбыс жауабы сақталады."
    ],
    [
     "Реакция на звук остаётся.",
     "The tone response remains.",
     "Дыбыс жауабы сақталады."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 1,
  "title": [
   "Убеждение и ощущение",
   "Belief and feeling",
   "Сенім және сезім"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Отчёт описывает убеждение пациента; датчик измерял кожную проводимость.",
   "The interview records the belief; the sensor measured skin conductance.",
   "Сұхбат сенімді тіркеді; датчик тері өткізгіштігін өлшеді."
  ],
  "task": [
   "Почему этих данных недостаточно для причинного вывода?",
   "Why is this insufficient for a causal claim?",
   "Себептік тұжырымға неге жеткіліксіз?"
  ],
  "mechanism": [
   "Показатель ориентировки не измеряет процесс оценки и принятия убеждения.",
   "Orienting does not measure the process of belief appraisal.",
   "Бағдар жауабы сенімді бағалау үдерісін өлшемейді."
  ],
  "options": [
   [
    "1",
    [
     "Кожная проводимость прямо читает мысли",
     "Skin conductance reads thoughts directly",
     "Тері өткізгіштігі ойды тікелей оқиды"
    ],
    [
     "Проверьте вывод: Это периферический физиологический сигнал.",
     "Check the inference: It is a peripheral physiological signal.",
     "Қорытындыны тексеріңіз: Бұл шеткі физиологиялық сигнал."
    ],
    [
     "Это периферический физиологический сигнал.",
     "It is a peripheral physiological signal.",
     "Бұл шеткі физиологиялық сигнал."
    ]
   ],
   [
    "2",
    [
     "Совместное наблюдение не устанавливает причинность",
     "Co-occurrence is not causation",
     "Қатар байқалу себепті дәлелдемейді"
    ],
    [
     "В карте отмечено: Датчик не регистрировал принятие убеждения.",
     "Chart observation: The sensor did not measure belief formation.",
     "Картадағы бақылау: Датчик сенім қалыптасуын өлшеген жоқ."
    ],
    [
     "Датчик не регистрировал принятие убеждения.",
     "The sensor did not measure belief formation.",
     "Датчик сенім қалыптасуын өлшеген жоқ."
    ]
   ],
   [
    "3",
    [
     "Отсутствие различия доказывает обман",
     "No difference proves deception",
     "Айырма болмауы алдауды дәлелдейді"
    ],
    [
     "Проверьте вывод: Проба не проверяет намерение.",
     "Check the inference: The test does not assess intent.",
     "Қорытындыны тексеріңіз: Сынама ниетті бағаламайды."
    ],
    [
     "Проба не проверяет намерение.",
     "The test does not assess intent.",
     "Сынама ниетті бағаламайды."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 0,
  "title": [
   "Дифференциальный итог",
   "Differential summary",
   "Ажырату қорытындысы"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Идентичность на фото названа; специфический эффект знакомости в кожной пробе не обнаружен.",
   "Picture identity is named; there is no skin response contrast by familiarity.",
   "Суреттегі тұлға аталды; тері сынамасында таныстық айырмасы жоқ."
  ],
  "task": [
   "Какой вывод ограничен достаточными данными?",
   "Which conclusion is limited to the evidence?",
   "Қай қорытынды дерек шегінде қалады?"
  ],
  "mechanism": [
   "Выборочное расхождение поддерживает модель отдельных потоков, но не локализует уникальный очаг.",
   "A selective dissociation supports separate processes without locating a unique lesion.",
   "Таңдамалы ажырау бөлек үдерістерді қолдайды, жалғыз ошақты таппайды."
  ],
  "options": [
   [
    "1",
    [
     "Идентификация и автономная знакомость разошлись",
     "Identification and autonomic familiarity diverged",
     "Тұлғаны тану мен автономды таныстық ажырады"
    ],
    [
     "В карте отмечено: Два измерения дали разные результаты.",
     "Chart observation: The two measures diverged.",
     "Картадағы бақылау: Екі өлшем әртүрлі нәтиже берді."
    ],
    [
     "Два измерения дали разные результаты.",
     "The two measures diverged.",
     "Екі өлшем әртүрлі нәтиже берді."
    ]
   ],
   [
    "2",
    [
     "Анатомический очаг найден датчиком",
     "The sensor located an anatomical lesion",
     "Датчик анатомиялық ошақты тапты"
    ],
    [
     "Проверьте вывод: Записывали кожу, а не строение мозга.",
     "Check the inference: The recording concerns skin, not brain anatomy.",
     "Қорытындыны тексеріңіз: Тері жазылды, ми құрылысы емес."
    ],
    [
     "Записывали кожу, а не строение мозга.",
     "The recording concerns skin, not brain anatomy.",
     "Тері жазылды, ми құрылысы емес."
    ]
   ],
   [
    "3",
    [
     "Пациент не различал никакие лица",
     "The patient could distinguish no faces",
     "Пациент ешбір бетті ажыратпады"
    ],
    [
     "Проверьте вывод: Сопоставление фотографий сохранено.",
     "Check the inference: Photograph matching was intact.",
     "Қорытындыны тексеріңіз: Суреттерді сәйкестендіру сақталған."
    ],
    [
     "Сопоставление фотографий сохранено.",
     "Photograph matching was intact.",
     "Суреттерді сәйкестендіру сақталған."
    ]
   ]
  ]
 }
] as const;
export function m16R43(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m16R43Id,moduleId:16,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Ellis et al. Reduced autonomic responses to faces in Capgras delusion.",href:"https://pubmed.ncbi.nlm.nih.gov/9263474/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-16-"+m16R43Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
