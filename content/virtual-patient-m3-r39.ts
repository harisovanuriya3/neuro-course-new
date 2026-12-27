import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m3R39Id = "both-boots";
const meta = {
  "title": [
    "Обе пары шнурков",
    "Both Sets of Laces",
    "Қос аяқтың бауы"
  ],
  "opening": [
    "Вымышленный пациент, 28 лет, со школы часто подворачивает обе стопы и постепенно стал с трудом подниматься по лестнице. У его отца похожая походка.",
    "A fictional 28-year-old patient has rolled both ankles since school and has gradually found stairs harder. His father walks similarly.",
    "Ойдан шығарылған 28 жастағы пациент мектептен бері екі тобығын да жиі қайырып алады, кейін баспалдақпен көтерілу қиындаған. Әкесінің жүрісі ұқсас."
  ],
  "summary": [
    "Медленное проведение по разным нервам без выраженного локального провала поддерживает распределённое нарушение миелиновой функции, но не доказывает ген.",
    "Uniform slowing across nerves without a pronounced focal drop supports distributed myelin dysfunction without proving a gene.",
    "Жеке ошақта жауап күрт түспей, әртүрлі жүйкеде өткізу баяуласа, миелин қызметінің таралған бұзылысына сай, бірақ генді дәлелдемейді."
  ],
  "profile": [
    "Карточка вымышленного пациента",
    "Fictional patient chart",
    "Ойдан шығарылған пациент картасы"
  ],
  "adaptation": [
    "Статья обосновывает принцип; её записи, числа и процедуры не воспроизведены.",
    "The study supports the principle; its recordings, numbers and procedures are not reproduced.",
    "Мақала принципті негіздейді; оның жазбалары, сандары және әдісі қайталанбайды."
  ],
  "hint": [
    "Сопоставьте численные результаты и контроль.",
    "Compare the numbers and their control.",
    "Сандар мен бақылауды салыстырыңыз."
  ],
  "citation": "Kaku et al. (1993), Uniform slowing of conduction velocities in Charcot-Marie-Tooth polyneuropathy type 1",
  "href": "https://pubmed.ncbi.nlm.nih.gov/8255473/"
} as const;
const rows = [
  {
    "key": "history",
    "correct": 2,
    "title": [
      "Когда началось",
      "Time of onset",
      "Басталу уақыты"
    ],
    "situation": [
      "Пациент вспоминает, что неловкость при беге появилась ещё в школе.",
      "He recalls clumsiness when running at school.",
      "Пациент мектепте жүгіргенде ебедейсіздік болғанын еске алады."
    ],
    "newData": [
      "Трудности нарастали годами, обе стопы затронуты.",
      "Difficulty grew over years and affects both feet.",
      "Қиындық жылдар бойы өсіп, екі аяққа әсер еткен."
    ],
    "task": [
      "Как описать течение?",
      "How should the course be described?",
      "Ағымын қалай сипаттаймыз?"
    ],
    "mechanism": [
      "Медленное двустороннее течение хуже соответствует одному острому местному событию.",
      "A gradual bilateral course fits one acute local event less well.",
      "Баяу екіжақты ағым бір жедел жергілікті оқиғаға нашар сәйкес."
    ],
    "options": [
      [
        "1",
        [
          "Внезапный эпизод",
          "Sudden episode",
          "Кенет эпизод"
        ],
        [
          "История длится годами.",
          "The history spans years.",
          "Тарих жылдарға созылған."
        ],
        [
          "Острого момента не названо.",
          "No acute onset is described.",
          "Жедел басталу айтылмаған."
        ]
      ],
      [
        "2",
        [
          "Только правая стопа",
          "Right foot only",
          "Тек оң аяқ"
        ],
        [
          "В карте обе стопы.",
          "Both feet are involved.",
          "Екі аяқ та қатысады."
        ],
        [
          "Односторонность противоречит анамнезу.",
          "Unilateral wording contradicts the history.",
          "Біржақты деу анамнезге қайшы."
        ]
      ],
      [
        "3",
        [
          "Медленное двустороннее нарушение",
          "Gradual bilateral problem",
          "Баяу екіжақты бұзылыс"
        ],
        [
          "Есть постепенное изменение на обеих сторонах.",
          "Change is gradual on both sides.",
          "Өзгеріс екі жақта біртіндеп болған."
        ],
        [
          "Такой рисунок направляет сравнение нескольких нервов.",
          "That pattern makes the comparison across nerves informative.",
          "Үлгі бірнеше жүйкені салыстыруды мағыналы етеді."
        ]
      ]
    ]
  },
  {
    "key": "pattern",
    "correct": 0,
    "title": [
      "Стопы и кисти",
      "Feet and hands",
      "Табан мен қол"
    ],
    "situation": [
      "Карта сопоставляет силу плеч, кистей и стоп.",
      "The chart compares power at shoulders, hands and feet.",
      "Карта иық, қол басы мен аяқ күшін салыстырады."
    ],
    "newData": [
      "Слабее пальцы стоп и некоторые мелкие движения кистей, плечи сохранны.",
      "Toes and some fine hand actions are weak; shoulders are spared.",
      "Аяқ саусақтары мен қолдың кей ұсақ қимылы әлсіз; иық сақталған."
    ],
    "task": [
      "Как распределён дефицит?",
      "How is the deficit distributed?",
      "Бұзылыс қалай таралған?"
    ],
    "mechanism": [
      "Дистальный рисунок сразу в нескольких конечностях отличается от одной компрессии у колена.",
      "Distal changes in multiple limbs differ from one compression at the knee.",
      "Бірнеше аяқ-қолдың ұштық өзгерісі тізедегі бір қысылудан бөлек."
    ],
    "options": [
      [
        "1",
        [
          "Преимущественно дистально и двусторонне",
          "Predominantly distal and bilateral",
          "Басым түрде ұштық әрі екіжақты"
        ],
        [
          "Больше страдают движения на концах конечностей.",
          "Actions at the ends of limbs are more affected.",
          "Аяқ-қол ұштарындағы қимыл көбірек бұзылған."
        ],
        [
          "Рисунок не ограничен одной ветвью.",
          "The pattern is not confined to one branch.",
          "Үлгі бір тармақпен шектелмейді."
        ]
      ],
      [
        "2",
        [
          "Только плечевой пояс",
          "Shoulder girdle only",
          "Тек иық белдеуі"
        ],
        [
          "Плечи в карте сохранны.",
          "Shoulder function is preserved.",
          "Иық қызметі сақталған."
        ],
        [
          "Основной дефицит расположен дальше.",
          "The main deficit is farther distally.",
          "Басты бұзылыс ұшқа жақын."
        ]
      ],
      [
        "3",
        [
          "Только один нерв стопы",
          "One foot nerve only",
          "Табандағы бір жүйке ғана"
        ],
        [
          "Кисти тоже вовлечены.",
          "The hands are also affected.",
          "Қол бастары да қатысады."
        ],
        [
          "Один нерв ноги не объясняет этот рисунок.",
          "One leg nerve cannot explain this distribution.",
          "Бір аяқ жүйкесі мұны түсіндірмейді."
        ]
      ]
    ]
  },
  {
    "key": "speed",
    "correct": 1,
    "title": [
      "Несколько дорожек",
      "Several recordings",
      "Бірнеше із"
    ],
    "situation": [
      "Архив содержит сопоставимые моторные сегменты рук и ног.",
      "The archive contains comparable motor segments from arms and legs.",
      "Архивте қол мен аяқтың салыстырмалы моторлық бөліктері бар."
    ],
    "newData": [
      "Лаборатория отметила замедление во всех выбранных нервах: 23–29 м/с, сходно на обеих сторонах.",
      "The lab flags slowing in all selected nerves: 23–29 m/s, similar on both sides.",
      "Зертхана таңдалған жүйкелердің бәрінде баяулауды көрсетті: 23–29 м/с, екі жақта ұқсас."
    ],
    "task": [
      "Какой рисунок более убедителен?",
      "Which pattern is better supported?",
      "Қай үлгі жақсырақ қолдау табады?"
    ],
    "mechanism": [
      "Однородное замедление между нервами совместимо с распространённым нарушением периферической проводимости.",
      "Similar slowing across nerves supports a distributed disturbance of peripheral conduction.",
      "Жүйкелердегі біркелкі баяулау шеткі өткізудің таралған бұзылысына сай."
    ],
    "options": [
      [
        "1",
        [
          "Изолированный участок одной ноги",
          "One isolated leg segment",
          "Бір аяқтың оқшау бөлігі"
        ],
        [
          "Замедление указано и в руке.",
          "Slowing is also marked in an arm.",
          "Қолда да баяулау белгіленген."
        ],
        [
          "Единичный очаг не объясняет набор.",
          "One focus cannot explain the set.",
          "Бір ошақ жиынтықты түсіндірмейді."
        ]
      ],
      [
        "2",
        [
          "Сходное замедление в нескольких нервах",
          "Similar slowing in several nerves",
          "Бірнеше жүйкедегі ұқсас баяулау"
        ],
        [
          "Скорости группируются в узком диапазоне.",
          "Speeds cluster in a narrow range.",
          "Жылдамдықтар тар аралықта топтасқан."
        ],
        [
          "Признак относится к распределению и скорости.",
          "The pattern concerns distribution and speed.",
          "Белгі таралу мен жылдамдыққа қатысты."
        ]
      ],
      [
        "3",
        [
          "Скорость выше нормы",
          "Above-reference speed",
          "Жылдамдық қалыптан жоғары"
        ],
        [
          "В этой лаборатории значения отмечены как низкие.",
          "The laboratory flags the speeds as low.",
          "Зертхана мәндерді төмен деп белгіледі."
        ],
        [
          "Условные числа не универсальный порог.",
          "The fictional numbers are not a universal cutoff.",
          "Шартты сандар әмбебап шек емес."
        ]
      ]
    ]
  },
  {
    "key": "amplitude",
    "correct": 2,
    "title": [
      "Скорость и размер ответа",
      "Speed and response size",
      "Жылдамдық пен жауап мөлшері"
    ],
    "situation": [
      "В отчёте скорость и амплитуды рассмотрены раздельно.",
      "The report reviews velocity and amplitudes separately.",
      "Есепте жылдамдық пен амплитуда бөлек қаралған."
    ],
    "newData": [
      "Резкого падения ответа на отдельном коротком участке нет; амплитуда в стопах умеренно снижена.",
      "No abrupt short-segment drop is seen; distal foot responses are moderately small.",
      "Қысқа бөлікте күрт түсу жоқ; аяқ ұшындағы жауап амплитудасы орташа төмен."
    ],
    "task": [
      "Зачем не смешивать эти показатели?",
      "Why keep the measures separate?",
      "Бұл көрсеткіштерді неге ажыратамыз?"
    ],
    "mechanism": [
      "Скорость и амплитуда описывают разные свойства; низкая амплитуда может указывать на дополнительную потерю функциональных волокон.",
      "Velocity and amplitude reflect different properties; low amplitude may indicate additional loss of functioning fibres.",
      "Жылдамдық пен амплитуда бөлек қасиеттерді көрсетеді; төмен амплитуда жұмыс істейтін талшықтың қосымша азаюына сай болуы мүмкін."
    ],
    "options": [
      [
        "1",
        [
          "Амплитуда измеряется в м/с",
          "Amplitude is a speed in m/s",
          "Амплитуда м/с-пен өлшенеді"
        ],
        [
          "Единицы отчёта различны.",
          "The report uses different units.",
          "Есеп бірліктері бөлек."
        ],
        [
          "Размер сигнала не равен скорости.",
          "Signal size is not velocity.",
          "Сигнал мөлшері жылдамдық емес."
        ]
      ],
      [
        "2",
        [
          "Без блока миелин обязательно здоров",
          "No block means healthy myelin",
          "Блок болмаса, миелин міндетті сау"
        ],
        [
          "Скорость всё же снижена распространённо.",
          "Widespread slowing is still recorded.",
          "Таралған баяулау әлі бар."
        ],
        [
          "Распределённый эффект не обязан давать отдельный блок.",
          "A diffuse process need not create a discrete block.",
          "Жайылған процесс жеке блок тудырмауы мүмкін."
        ]
      ],
      [
        "3",
        [
          "Замедление и малый ответ могут сосуществовать",
          "Slowing and a small response can coexist",
          "Баяулау мен кіші жауап қатар болуы мүмкін"
        ],
        [
          "В карте присутствуют оба признака.",
          "Both features are in the chart.",
          "Картада екі белгі де бар."
        ],
        [
          "Миелиновый и аксональный вклад не взаимоисключающие.",
          "Myelin and axonal contributions need not be exclusive.",
          "Миелиндік және аксондық үлестер бірін-бірі жоққа шығармайды."
        ]
      ]
    ]
  },
  {
    "key": "father",
    "correct": 1,
    "title": [
      "Семейное наблюдение",
      "Family history",
      "Отбасылық бақылау"
    ],
    "situation": [
      "Пациент замечал у отца высокий свод стоп и сходную походку.",
      "He recalls his father having high arches and a similar gait.",
      "Пациент әкесінің табан күмбезі биік, жүрісі ұқсас болғанын айтады."
    ],
    "newData": [
      "Молекулярного результата в досье нет ни у одного из них.",
      "The chart has no molecular result for either person.",
      "Екеуіне де молекулалық нәтиже жоқ."
    ],
    "task": [
      "Что меняет семейный анамнез?",
      "What does family history add?",
      "Отбасылық анамнез нені қосады?"
    ],
    "mechanism": [
      "Сходный фенотип у родственника поддерживает наследственную гипотезу, не определяя вариант и схему передачи.",
      "A similar family phenotype supports an inherited hypothesis without identifying a variant or inheritance pattern.",
      "Туыстағы ұқсас фенотип тұқымқуалау жорамалын қолдайды, бірақ нұсқа мен берілу түрін анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Доказывает одну конкретную дупликацию",
          "It proves a particular duplication",
          "Нақты дупликацияны дәлелдейді"
        ],
        [
          "Такой лабораторной строки нет.",
          "There is no such laboratory result.",
          "Ондай зертхана нәтижесі жоқ."
        ],
        [
          "Анамнез не является генетическим результатом.",
          "History is not a genetic result.",
          "Анамнез генетикалық нәтиже емес."
        ]
      ],
      [
        "2",
        [
          "Повышает правдоподобие наследственного вклада",
          "It makes inherited contribution more plausible",
          "Тұқымқуалау үлесін ықтималырақ етеді"
        ],
        [
          "Отмечен сходный фенотип у близкого родственника.",
          "A similar phenotype occurs in a close relative.",
          "Жақын туыста ұқсас фенотип бар."
        ],
        [
          "Это поддержка гипотезы, не подтверждение подтипа.",
          "It supports a hypothesis, not a subtype.",
          "Бұл жорамалды қолдайды, түрін растамайды."
        ]
      ],
      [
        "3",
        [
          "Отменяет собственные результаты пациента",
          "It overrides the patient's test results",
          "Пациенттің нәтижелерін жояды"
        ],
        [
          "Результаты его записи сохраняются.",
          "His own recording is unchanged.",
          "Өз жазбасының нәтижелері сақталады."
        ],
        [
          "Два источника данных можно сопоставить.",
          "The two sources can be compared.",
          "Екі дерек көзін салыстыруға болады."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Заключение",
      "Conclusion",
      "Қорытынды"
    ],
    "situation": [
      "Пациент хочет понять, какой вывод уже возможен.",
      "He asks what can already be concluded.",
      "Пациент қандай қорытынды жасауға болатынын сұрайды."
    ],
    "newData": [
      "Имеются симметричное замедление и семейная история, точная причина не измерена.",
      "There is symmetric slowing and family history, but no exact cause established.",
      "Симметриялы баяулау мен отбасылық тарих бар, нақты себеп анықталмаған."
    ],
    "task": [
      "Что корректно записать?",
      "What can be documented?",
      "Нені дұрыс жазуға болады?"
    ],
    "mechanism": [
      "Шванновские клетки обеспечивают периферический миелин; электрофизиологический фенотип лишь поддерживает его участие.",
      "Schwann cells produce peripheral myelin; electrophysiology supports, but does not prove, its involvement.",
      "Шванн жасушалары шеткі миелин түзеді; электрофизиология оның қатысын қолдайды, бірақ дәлелдемейді."
    ],
    "options": [
      [
        "1",
        [
          "Диффузный паттерн замедления; наследственный механизм вероятен, подтип не доказан",
          "Diffuse slowing; an inherited mechanism is plausible, subtype unproven",
          "Таралған баяулау; тұқымқуалайтын механизм ықтимал, түрі дәлелденбеген"
        ],
        [
          "Вывод объединяет рисунок и анамнез.",
          "The statement combines pattern and history.",
          "Тұжырым үлгі мен анамнезді біріктіреді."
        ],
        [
          "Функция не приравнивается к генотипу.",
          "Function is not equated with genotype.",
          "Қызмет генотиппен теңестірілмейді."
        ]
      ],
      [
        "2",
        [
          "Доказаны только проблемы сустава",
          "Only joint problems are proven",
          "Тек буын мәселесі дәлелденді"
        ],
        [
          "Измерено нервное проведение.",
          "Nerve conduction was measured.",
          "Жүйке өткізуі өлшенген."
        ],
        [
          "Сустав не объясняет все записи.",
          "A joint cannot explain all recordings.",
          "Буын барлық жазбаны түсіндірмейді."
        ]
      ],
      [
        "3",
        [
          "Установлена точная толщина миелина",
          "Exact myelin thickness is known",
          "Миелиннің дәл қалыңдығы белгілі"
        ],
        [
          "Прямого изображения оболочки нет.",
          "No direct sheath image exists.",
          "Қабықтың тікелей кескіні жоқ."
        ],
        [
          "Скорость не линейка для оболочки.",
          "Speed is not a ruler for myelin.",
          "Жылдамдық қабық өлшегіші емес."
        ]
      ]
    ]
  }
] as const;

export function m3R39(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m3R39Id,moduleId:3,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R39Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
