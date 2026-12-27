import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m1R28Id = "two-force-readouts";
const meta = {
  "title": [
    "Две записи силы",
    "Two force traces",
    "Күштің екі жазбасы"
  ],
  "opening": [
    "На экране две условные записи силы. Сопоставьте условия и результаты.",
    "The display shows two simulated force traces. Compare the conditions and outcomes.",
    "Экранда күштің екі шартты жазбасы бар. Жағдайлар мен нәтижелерді салыстырыңыз."
  ],
  "profile": [
    "Изометрическая модель утомления",
    "Isometric fatigue model",
    "Изометриялық қажудың моделі"
  ],
  "summary": [
    "Сохранный одиночный вызванный ответ и больший добавочный ответ при снижении произвольной силы поддерживают неполную активацию в этой модели. Это не исключает других механизмов утомления.",
    "A preserved evoked twitch and a larger superimposed response with lower voluntary force support incomplete activation in this model. Other fatigue mechanisms are not excluded.",
    "Ерікті күш азайғанда шақырылған жеке жауаптың сақталуы және қосымша жауаптың артуы модельде толық емес белсенуді қолдайды. Қажудың басқа механизмдері жоққа шығарылмайды."
  ],
  "adaptation": [
    "Merton использовал различие вызванного и произвольного ответа для анализа силы. Наследуется принцип, не данные и не процедура.",
    "Merton contrasted evoked and voluntary responses in studying strength. The principle, not data or procedure, is used here.",
    "Merton күшті талдауда шақырылған және ерікті жауапты салыстырған. Мұнда деректер мен әдіс емес, принцип қолданылады."
  ],
  "hint": [
    "Назовите, какой выход проверен и какие альтернативы остаются.",
    "State what was measured and what alternatives remain.",
    "Не өлшенгенін және қандай баламалар қалғанын атаңыз."
  ],
  "citation": "Merton (1954). Voluntary strength and fatigue",
  "href": "https://pubmed.ncbi.nlm.nih.gov/13152698/"
} as const;
const rows = [
  {
    "key": "baseline",
    "correct": 1,
    "title": [
      "Две роли силы",
      "Two roles for force",
      "Күштің екі көрсеткіші"
    ],
    "situation": [
      "Цифровой симулятор разделяет заданную команду и отклик исполнительной системы.",
      "The digital model separates voluntary command from the effector response.",
      "Цифрлық модель ерікті пәрменді атқарушы жүйе жауабынан ажыратады."
    ],
    "newData": [
      "В начале произвольная сила равна 100 условным единицам; отдельный вызванный ответ в покое — 20.",
      "At baseline voluntary force is 100 arbitrary units; a separate resting evoked twitch is 20.",
      "Бастапқы ерікті күш 100 шартты бірлік, тыныштықтағы бөлек шақырылған жауап 20."
    ],
    "task": [
      "Как различить возможное изменение команды и изменение исполнительной системы?",
      "How could a change in drive be distinguished from a change in the effector?",
      "Пәрмен өзгерісін атқарушы жүйе өзгерісінен қалай ажыратамыз?"
    ],
    "mechanism": [
      "Обе пробы измеряют силу, но запускаются по-разному. Вызванный выход обходит произвольную команду и служит сравнением, не заменяя измерения всей мышечной функции.",
      "Both trials measure force, but their inputs differ. Evoked output bypasses voluntary drive, providing a comparison rather than a complete measure of muscle function.",
      "Екі сынама да күшті өлшейді, бірақ кірістері бөлек. Шақырылған шығыс ерікті пәрменді айналып өтеді және бұлшықеттің бүкіл қызметін өлшемей, салыстыру береді."
    ],
    "options": [
      [
        "1",
        [
          "Записать только произвольную силу.",
          "Record voluntary force alone.",
          "Тек ерікті күшті өлшеу."
        ],
        [
          "Вызванного сравнения нет.",
          "No evoked comparison is available.",
          "Шақырылған жауаппен салыстыру жоқ."
        ],
        [
          "Источник изменения не разделён.",
          "The source of change remains unresolved.",
          "Өзгеріс көзі ажыратылмаған."
        ]
      ],
      [
        "2",
        [
          "Записать обе величины в сопоставимых условиях.",
          "Record both measures under matched conditions.",
          "Екі шаманы салыстырмалы жағдайда өлшеу."
        ],
        [
          "В журнале независимо записаны 100 и 20 единиц.",
          "The log keeps the two readings, 100 and 20, separate.",
          "Журналда 100 және 20 бірлік бөлек тіркелді."
        ],
        [
          "Это разные исходы на общей шкале силы.",
          "These are distinct outcomes on one force scale.",
          "Бұл бір күш шкаласындағы бөлек нәтижелер."
        ]
      ],
      [
        "3",
        [
          "Сложить 100 и 20 в исходные 120.",
          "Add 100 and 20 to get a baseline of 120.",
          "100 бен 20-ны қосып, бастапқы 120 алу."
        ],
        [
          "Пробы не происходят одновременно.",
          "The trials are not simultaneous.",
          "Сынамалар бір уақытта емес."
        ],
        [
          "Сложение разных испытаний не даёт измеренной силы.",
          "Adding separate trials is not a force measurement.",
          "Бөлек сынамаларды қосу күш өлшемін бермейді."
        ]
      ]
    ]
  },
  {
    "key": "contrast",
    "correct": 2,
    "title": [
      "Расхождение после серии",
      "Divergence after the series",
      "Сериядан кейінгі айырма"
    ],
    "situation": [
      "Модель выполняет одинаковую по длительности серию усилий в каждом сравнении.",
      "The model completes the same duration of repeated effort.",
      "Модельде қайталама күш салу ұзақтығы бірдей."
    ],
    "newData": [
      "После серии: произвольная сила 70, вызванный ответ в покое всё ещё 20 условных единиц.",
      "After the series voluntary force is 70, resting evoked twitch remains 20 arbitrary units.",
      "Сериядан кейін ерікті күш 70, тыныштықтағы шақырылған жауап әлі 20 шартты бірлік."
    ],
    "task": [
      "Что изменилось именно в этих данных?",
      "What changed in these data?",
      "Осы деректерде нақты не өзгерді?"
    ],
    "mechanism": [
      "Произвольная сила ниже на 30 условных единиц, при сохранной амплитуде проверенного одиночного ответа. Это различие не доказывает отсутствие любой периферической составляющей.",
      "Voluntary force falls by 30 units while the tested single twitch is preserved. This does not exclude every peripheral contributor.",
      "Ерікті күш 30 бірлікке азайды, ал тексерілген жеке жауап сақталды. Бұл барлық шеткі үлесті жоққа шығармайды."
    ],
    "options": [
      [
        "1",
        [
          "Обе пробы уменьшились на 30%.",
          "Both responses fell by 30%.",
          "Екі жауап та 30% азайды."
        ],
        [
          "Вызванный ответ остался 20.",
          "The evoked twitch still reads 20.",
          "Шақырылған жауап 20 күйінде."
        ],
        [
          "Нельзя переносить изменение первой пробы на вторую.",
          "A change in one trial does not transfer to the other.",
          "Бір сынаманың өзгерісін екіншісіне телуге болмайды."
        ]
      ],
      [
        "2",
        [
          "Сила снизилась на 70%.",
          "Force fell by 70%.",
          "Күш 70% төмендеді."
        ],
        [
          "70 единиц — оставшаяся сила от исходных 100.",
          "Seventy units remain out of the initial 100.",
          "70 бірлік — бастапқы 100-ден қалғаны."
        ],
        [
          "Остаток и снижение — разные величины.",
          "Remaining force and loss are distinct.",
          "Қалған күш пен төмендеу бөлек шамалар."
        ]
      ],
      [
        "3",
        [
          "Снизился произвольный ответ; проверенный вызванный остался прежним.",
          "Voluntary output fell; the tested evoked response stayed stable.",
          "Ерікті жауап азайды, тексерілген шақырылған жауап өзгермеді."
        ],
        [
          "Датчик подтверждает 70 и 20 на независимых пробах.",
          "The sensor confirms 70 and 20 in separate trials.",
          "Датчик бөлек сынамаларда 70 пен 20-ны растайды."
        ],
        [
          "Это наблюдение, ещё не молекулярная причина.",
          "That is an observation, not a molecular cause.",
          "Бұл бақылау, молекулалық себеп емес."
        ]
      ]
    ]
  },
  {
    "key": "match",
    "correct": 0,
    "title": [
      "Контроль сравнимости",
      "A fair comparison",
      "Әділ салыстыру"
    ],
    "situation": [
      "В цифровом журнале присутствует по одной пробе до и после серии.",
      "The digital log has one trial before and after the effort period.",
      "Цифрлық журналда серияға дейін және кейін бір-бір сынама бар."
    ],
    "newData": [
      "Положение и виртуальная калибровка совпадают; для сравнения вызванных ответов нужна одна и та же команда.",
      "Position and calibration match; evoked responses need the same command for comparison.",
      "Қалып пен калибрлеу бірдей; шақырылған жауаптарды салыстыруға бірдей пәрмен керек."
    ],
    "task": [
      "Как проверить, что сохранённые 20 не маскируют изменение выхода?",
      "How can you check that the repeated 20 does not hide an output change?",
      "Қайталанған 20 шығыс өзгерісін жасырмайтынын қалай тексеруге болады?"
    ],
    "mechanism": [
      "Сопоставимость входа, положения и усиления нужна для сравнения ответа. Если изменялся способ регистрации, одно совпадение амплитуд не устанавливает сохранность функции.",
      "Input, position and gain must match when response amplitudes are compared. Matching amplitudes alone cannot show preservation if recording changed.",
      "Амплитуданы салыстырғанда кіріс, қалып және күшейту бірдей болуы керек. Тіркеу өзгерсе, бірдей амплитуда қызметтің сақталғанын көрсетпейді."
    ],
    "options": [
      [
        "1",
        [
          "Проверить одинаковую команду и калибровку в обеих пробах.",
          "Verify matched command and calibration in both trials.",
          "Екі сынамада пәрмен мен калибрлеуді тексеру."
        ],
        [
          "Журнал подтверждает равные настройки.",
          "The log confirms matched settings.",
          "Журнал баптаулардың бірдей екенін растайды."
        ],
        [
          "Теперь сопоставимы именно эти ответы.",
          "These particular readings are now comparable.",
          "Дәл осы жауаптарды салыстыруға болады."
        ]
      ],
      [
        "2",
        [
          "Удвоить усиление только после серии.",
          "Double gain only after the series.",
          "Сериядан кейін ғана күшейтуді екі есе арттыру."
        ],
        [
          "Шкалы больше не совпадают.",
          "The scales no longer match.",
          "Шкалалар енді сәйкес емес."
        ],
        [
          "Изменение измерителя мешает сравнению.",
          "Changing the meter confounds comparison.",
          "Өлшеуішті өзгерту салыстыруға кедергі."
        ]
      ],
      [
        "3",
        [
          "Сравнить покой до серии с усилием после.",
          "Compare the resting trial before with an effort trial after.",
          "Серия алдындағы тыныштықты кейінгі күшпен салыстыру."
        ],
        [
          "Фон мышечной активации различается.",
          "Background activation differs.",
          "Фондық белсенділік әртүрлі."
        ],
        [
          "Условия испытаний не совпадают.",
          "The test conditions are mismatched.",
          "Сынама шарттары бірдей емес."
        ]
      ]
    ]
  },
  {
    "key": "extra",
    "correct": 2,
    "title": [
      "Дополнительная сила",
      "The extra force",
      "Қосымша күш"
    ],
    "situation": [
      "Тренажёр показывает отдельный цифровой вход на фоне произвольного усилия. Это не действие на человеке.",
      "The simulator adds a separate digital input during voluntary effort. No person is tested.",
      "Симулятор ерікті күш кезінде бөлек цифрлық кіріс қосады. Адамға сынама жасалмайды."
    ],
    "newData": [
      "Добавочный пик до серии +2, после +10 условных единиц. В покое вызванный отклик по-прежнему 20.",
      "The added peak is +2 before and +10 after, in arbitrary units. Resting evoked force remains 20.",
      "Қосымша шың серияға дейін +2, кейін +10 шартты бірлік. Тыныштықтағы шақырылған жауап әлі 20."
    ],
    "task": [
      "Какой результат поддерживает неполную произвольную активацию в модели?",
      "Which result supports incomplete voluntary activation in the model?",
      "Қай нәтиже модельдегі толық емес ерікті белсенуді қолдайды?"
    ],
    "mechanism": [
      "При сохранном одиночном вызванном ответе больший добавочный пик означает, что во время произвольного усилия дополнительный вход ещё способен поднять силу. Это поддерживает неполную активацию, но не измеряет конкретный мозговой центр.",
      "With a stable resting twitch, a larger superimposed rise shows extra force can still be elicited during voluntary effort. This supports incomplete activation without identifying a brain center.",
      "Тыныштықтағы жеке жауап сақталғанда үлкен қосымша шың ерікті күш кезінде қосымша кіріс әлі күшті арттыра алатынын көрсетеді. Бұл толық емес белсенуді қолдайды, бірақ нақты ми орталығын анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Исчезла вся способность мышцы развивать силу.",
          "The muscle lost all capacity to produce force.",
          "Бұлшықет күш шығару қабілетін толық жоғалтты."
        ],
        [
          "Датчик всё ещё фиксирует 20 в покое.",
          "The resting sensor still reads 20.",
          "Тыныштық датчигі әлі 20 көрсетеді."
        ],
        [
          "Полная потеря опровергается вызванным ответом.",
          "The evoked response contradicts a complete loss.",
          "Шақырылған жауап толық жоғалуға қайшы."
        ]
      ],
      [
        "2",
        [
          "Пик +10 означает снижение силы на 10.",
          "The +10 increment means a loss of 10.",
          "+10 өсімі күш 10-ға азайды деген сөз."
        ],
        [
          "После входа сила именно возрастает над текущей.",
          "Force rises above its current level after the input.",
          "Кірістен кейін күш ағымдағы деңгейден жоғарылайды."
        ],
        [
          "Знак добавочного ответа положительный.",
          "The increment is positive.",
          "Қосымша жауап оң."
        ]
      ],
      [
        "3",
        [
          "Более крупный добавочный ответ указывает на оставшийся резерв активации.",
          "The larger added response points to remaining activation reserve.",
          "Үлкен қосымша жауап белсену қоры қалғанын көрсетеді."
        ],
        [
          "При том же контроле +2 меняется на +10, а отдыховой отклик остаётся 20.",
          "With matched controls the increment goes from +2 to +10 and resting twitch stays 20.",
          "Бақылау бірдейде +2 мәні +10-ға ауысады, тыныштық жауабы 20 сақталады."
        ],
        [
          "Это согласуется с неполной произвольной активацией в тренажёре.",
          "This fits incomplete voluntary activation in the simulator.",
          "Бұл симулятордағы толық емес ерікті белсенуге сай."
        ]
      ]
    ]
  },
  {
    "key": "alternative",
    "correct": 1,
    "title": [
      "Отдельный контраст",
      "A separate contrast",
      "Бөлек салыстыру"
    ],
    "situation": [
      "Другая вымышленная запись C не является продолжением предыдущей.",
      "Fictional record C is not a continuation of the previous record.",
      "Ойдан шығарылған C жазбасы алдыңғының жалғасы емес."
    ],
    "newData": [
      "В C одновременно падают произвольная сила и вызванный ответ в покое, при тех же настройках.",
      "In C both voluntary force and the resting twitch decline under matched settings.",
      "C-де бірдей баптауларда ерікті күш пен тыныштықтағы шақырылған жауап қатар азаяды."
    ],
    "task": [
      "Почему вывод по C отличается?",
      "Why does C support a different conclusion?",
      "C қорытындысы неліктен өзгеше?"
    ],
    "mechanism": [
      "При снижении вызванного ответа в обход произвольной команды вероятнее вклад исполнительной цепи. Сочетание механизмов возможно; по двум амплитудам нельзя найти конкретное звено.",
      "A smaller evoked response bypassing voluntary drive supports an effector-chain contribution. Mixed mechanisms remain possible; two amplitudes cannot locate a specific link.",
      "Ерікті пәрменді айналып өтетін жауап төмендесе, атқарушы тізбек үлесі ықтимал. Аралас механизмдер мүмкін; екі амплитуда нақты буынды көрсетпейді."
    ],
    "options": [
      [
        "1",
        [
          "C доказывает только центральное замедление выбора.",
          "C proves only slower central selection.",
          "C тек орталық таңдаудың баяулағанын дәлелдейді."
        ],
        [
          "В покое изменён ответ без произвольной задачи выбора.",
          "The resting response changes without a voluntary choice task.",
          "Тыныштықтағы жауап ерікті таңдау тапсырмасынсыз өзгерді."
        ],
        [
          "Этот результат не является измерением выбора.",
          "That result does not measure response selection.",
          "Бұл нәтиже таңдауды өлшемейді."
        ]
      ],
      [
        "2",
        [
          "В C возможен вклад исполнительной цепи, а другие причины не исключены.",
          "C supports an effector-chain contribution without excluding other causes.",
          "C атқарушы тізбек үлесін қолдайды, басқа себептер жоққа шығарылмайды."
        ],
        [
          "В контрольной пробе при том же входе выход слабее.",
          "The output is smaller at the same input in the control trial.",
          "Бақылауда бірдей кірістегі шығыс әлсіздеу."
        ],
        [
          "Это меняет вес гипотез, но не устанавливает диагноз.",
          "This changes the relative support for hypotheses, not a diagnosis.",
          "Бұл болжамдардың салыстырмалы негізін өзгертеді, диагноз қоймайды."
        ]
      ],
      [
        "3",
        [
          "Причиной точно является один рецептор.",
          "One receptor is proven to be the cause.",
          "Бір рецептор нақты себеп екені дәлелденді."
        ],
        [
          "Рецепторы отдельно не измерены.",
          "Receptors were not measured independently.",
          "Рецепторлар бөлек өлшенбеді."
        ],
        [
          "Из силы нельзя однозначно восстановить молекулярную причину.",
          "Force does not uniquely identify the molecular cause.",
          "Күш молекулалық себепті бірмәнді анықтамайды."
        ]
      ]
    ]
  },
  {
    "key": "report",
    "correct": 0,
    "title": [
      "Граница вывода",
      "Scope of the conclusion",
      "Қорытындының шегі"
    ],
    "situation": [
      "Сравните исходную серию и отдельный контраст C.",
      "Compare the original series with the separate C contrast.",
      "Бастапқы серияны бөлек C салыстыруымен қатар қараңыз."
    ],
    "newData": [
      "Все значения силы вымышлены и нормированы только для этого задания.",
      "All force values are fictional and scaled for this exercise only.",
      "Барлық күш мәні ойдан шығарылған және тек осы тапсырмаға лайықталған."
    ],
    "task": [
      "Какой итог сохраняет различие между контрольными пробами?",
      "Which conclusion preserves the distinction between controls?",
      "Қай қорытынды бақылау сынамаларын ажыратады?"
    ],
    "mechanism": [
      "Утомление может сочетать ограничения команды и исполнительной системы. Цифровые сравнения разделяют их вклады, но не измеряют сроки восстановления или клинические нормы.",
      "Fatigue can reflect both drive and effector limitations. Digital comparisons separate their contributions without measuring recovery times or clinical norms.",
      "Қажу пәрмен мен атқарушы жүйе шектеулерін бірге қамтуы мүмкін. Цифрлық салыстыру олардың үлесін ажыратады, бірақ қалпына келу уақытын немесе клиникалық норманы өлшемейді."
    ],
    "options": [
      [
        "1",
        [
          "Разные контроли поддерживают разные вклады; границы вывода ограничены моделью.",
          "Different controls support different contributions; the conclusion is limited to the model.",
          "Бөлек бақылаулар әртүрлі үлестерді қолдайды; қорытынды модельмен шектеледі."
        ],
        [
          "Отчёт оставляет произвольный, вызванный и добавочный ответы раздельно.",
          "The report keeps voluntary, evoked and superimposed responses separate.",
          "Есеп ерікті, шақырылған және қосымша жауаптарды бөлек көрсетеді."
        ],
        [
          "Это сохраняет и данные, и ограничения.",
          "This preserves the findings and their limits.",
          "Бұл деректер мен шектеуді қатар сақтайды."
        ]
      ],
      [
        "2",
        [
          "70 единиц — диагностический порог.",
          "Seventy units is a diagnostic threshold.",
          "70 бірлік — диагностикалық шек."
        ],
        [
          "Здесь нет калибровки на популяцию.",
          "There is no population calibration.",
          "Популяциялық калибрлеу жоқ."
        ],
        [
          "Условная единица не порог для людей.",
          "The arbitrary unit is not a human threshold.",
          "Шартты бірлік адамдар үшін шек емес."
        ]
      ],
      [
        "3",
        [
          "В каждом случае существует только один механизм.",
          "Every case must have only one mechanism.",
          "Әр жағдайда бір ғана механизм бар."
        ],
        [
          "Смешанные причины не были исключены.",
          "Mixed causes were not ruled out.",
          "Аралас себептер жоққа шығарылмаған."
        ],
        [
          "Поддержка гипотезы не равна исключению всех альтернатив.",
          "Support for one hypothesis does not eliminate alternatives.",
          "Бір болжамның қолдау табуы барлық баламаны жоққа шығармайды."
        ]
      ]
    ]
  }
] as const;

export function m1R28(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m1R28Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-1-"+m1R28Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
