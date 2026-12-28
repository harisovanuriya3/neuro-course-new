import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m13R33Id = "speech-timing-isolated-r33";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Две двигательные записи",
    "Two motor records",
    "Қимылдың екі жазбасы"
  ],
  "intro": [
    "Сопоставьте описания речи и других движений одного человека.",
    "Compare speech and other movement findings from one person.",
    "Бір адамның сөйлеуі мен басқа қимылдарының сипаттамасын салыстырыңыз."
  ],
  "summary": [
    "Координация речевых движений может нарушиться при сохранных пробах для конечностей. Один очаг не устанавливает исключительную локализацию речи.",
    "Speech coordination can be impaired despite preserved limb tests. One lesion does not establish an exclusive speech site.",
    "Сөйлеу қимылының үйлесімі аяқ-қол сынақтары сақталса да бұзылуы мүмкін. Бір ошақ сөйлеудің жалғыз орнын анықтамайды."
  ],
  "facts": [
    [
      "Темп речи умеренно замедлился, ритм был нарушен, отдельные начальные слова звучали резко.",
      "Speech was moderately slow, its rhythm was irregular, and some initial words were abruptly forceful.",
      "Сөйлеу қарқыны орташа баяулады, ырғағы бұзылды, кей алғашқы сөздер кенет қатты айтылды."
    ],
    [
      "На фоне нарушенного ритма речи пальце-носовые и пяточно-коленные пробы были нормальны с обеих сторон; атаксии походки не описано.",
      "Despite impaired speech rhythm, bilateral finger-to-nose and heel-to-shin performance was normal; no gait ataxia was reported.",
      "Сөйлеу ырғағы бұзылғанымен, саусақ-мұрын және өкше-тізе сынақтары екі жақта қалыпты болды; жүріс атаксиясы сипатталмады."
    ],
    [
      "При осмотре не нашли отклонений со стороны черепных нервов, мышечной силы или тонуса.",
      "Examination found no abnormalities of tested cranial nerves, muscle strength or tone.",
      "Тексерісте бассүйек жүйкелері, бұлшықет күші немесе тонусы жағынан ауытқу табылмады."
    ],
    [
      "МРТ выявила инфаркт в правой ростральной паравермальной области мозжечка, в простой и четырёхугольной дольках.",
      "MRI showed an infarct in the right rostral paravermal cerebellum involving the lobulus simplex and quadrangular lobule.",
      "МРТ мишықтың оң ростралды паравермал аймағында, қарапайым және төртбұрышты бөліктерде инфарктты көрсетті."
    ],
    [
      "По описанию МРТ не выявила очага в стволе или над намётом мозжечка.",
      "MRI showed no reported brainstem or supratentorial lesion.",
      "МРТ сипаттамасында ми бағанында не мишық шатырының үстінде ошақ анықталмаған."
    ],
    [
      "Дизартрия постепенно уменьшилась и исчезла через пять дней после госпитализации в этом наблюдении.",
      "Dysarthria improved gradually and was no longer observed five days after admission in this case.",
      "Осы бақылауда дизартрия біртіндеп азайып, ауруханаға түскеннен бес күннен кейін жоғалды."
    ]
  ],
  "steps": [
    [
      "rhythm",
      [
        "Описание речи",
        "Speech description",
        "Сөйлеу сипаттамасы"
      ],
      0,
      [
        "Что прямо оценивали?",
        "What was assessed directly?",
        "Не тікелей бағаланды?"
      ],
      [
        "Наблюдение относится к темпу и ритму речевого движения, а не к запасу слов.",
        "The observation concerns rate and rhythm of speech, not vocabulary.",
        "Бақылау сөздік қорға емес, сөйлеу қарқыны мен ырғағына қатысты."
      ],
      0,
      [
        [
          "timing",
          [
            "Временная организация произнесения",
            "Temporal organization of speech",
            "Айтудың уақыттық ұйымдасуы"
          ],
          0,
          [
            "Это свойства речевого моторного выхода.",
            "These are properties of speech motor output.",
            "Бұл сөйлеу қимылының қасиеттері."
          ]
        ],
        [
          "lex",
          [
            "Число известных слов",
            "Number of known words",
            "Белгілі сөздер саны"
          ],
          [
            "Количество известных слов не приводилось.",
            "Vocabulary size was not reported.",
            "Сөздік қор көлемі көрсетілмеген."
          ],
          [
            "Ритм произнесения не измеряет словарный запас.",
            "Speech rhythm does not measure vocabulary.",
            "Сөйлеу ырғағы сөздік қорды өлшемейді."
          ]
        ],
        [
          "hear",
          [
            "Точность слухового распознавания",
            "Accuracy of auditory recognition",
            "Естіп тану дәлдігі"
          ],
          [
            "Описано звучание произнесённых слов.",
            "The report describes produced words.",
            "Есеп айтылған сөздің дыбысталуын сипаттайды."
          ],
          [
            "Восприятие и произнесение различаются.",
            "Perception differs from production.",
            "Қабылдау мен айту бөлек."
          ]
        ]
      ]
    ],
    [
      "limbs",
      [
        "Речь и конечности",
        "Speech and limbs",
        "Сөйлеу мен аяқ-қол"
      ],
      1,
      [
        "Как соотносятся результаты?",
        "How do the findings relate?",
        "Нәтижелер қалай үйлеседі?"
      ],
      [
        "Нормальные пробы конечностей не исключают избирательного нарушения координации речи.",
        "Normal limb tests do not exclude a selective speech coordination deficit.",
        "Аяқ-қол сынағы қалыпты болса да, сөйлеу үйлесімі таңдамалы бұзылуы мүмкін."
      ],
      2,
      [
        [
          "all",
          [
            "Все движения одинаково нарушены",
            "All movement is equally impaired",
            "Барлық қимыл бірдей бұзылған"
          ],
          [
            "Обе пробы конечностей нормальны.",
            "Both limb tests were normal.",
            "Екі аяқ-қол сынағы қалыпты."
          ],
          [
            "Нет одинакового результата в разных задачах.",
            "Different tasks did not yield the same result.",
            "Әртүрлі тапсырмалар бірдей нәтиже берген жоқ."
          ]
        ],
        [
          "none",
          [
            "Нарушений координации нет",
            "No coordination problem is present",
            "Үйлесім бұзылысы жоқ"
          ],
          [
            "Ритм речи был нарушен.",
            "Speech rhythm was impaired.",
            "Сөйлеу ырғағы бұзылған."
          ],
          [
            "Сохранная походка не опровергает речевой признак.",
            "Intact gait does not negate the speech finding.",
            "Жүрістің сақталуы сөйлеу белгісін жоққа шығармайды."
          ]
        ],
        [
          "selective",
          [
            "Речевая координация и пробы конечностей расходятся",
            "Speech and limb coordination diverge",
            "Сөйлеу мен аяқ-қол үйлесімі сәйкес емес"
          ],
          1,
          [
            "Разные двигательные выходы можно оценивать по отдельности.",
            "Distinct motor outputs can be assessed separately.",
            "Бөлек қимыл нәтижелерін жеке бағалауға болады."
          ]
        ]
      ]
    ],
    [
      "strength",
      [
        "Сила и тонус",
        "Strength and tone",
        "Күш пен тонус"
      ],
      2,
      [
        "Какой механизм слабее поддержан осмотром?",
        "Which mechanism has less support from the examination?",
        "Тексеру қай механизмді азырақ қолдайды?"
      ],
      [
        "Нормальные пробы силы и нервов ослабляют объяснение через грубый парез.",
        "Normal strength and cranial nerve findings weaken a gross paresis account.",
        "Күш пен жүйке көрсеткіштерінің қалыптылығы айқын парез болжамын әлсіретеді."
      ],
      1,
      [
        [
          "timing",
          [
            "Неравномерная координация",
            "Irregular coordination",
            "Біркелкі емес үйлесім"
          ],
          [
            "Грубая слабость не нужна для нарушения ритма.",
            "Gross weakness is not required for irregular rhythm.",
            "Ырғақ бұзылысына айқын әлсіздік міндетті емес."
          ],
          [
            "Координация оценивается отдельно от силы.",
            "Coordination is distinct from strength.",
            "Үйлесім күштен бөлек бағаланады."
          ]
        ],
        [
          "paresis",
          [
            "Выраженный парез как причина всей картины",
            "Gross paresis explains the entire pattern",
            "Барлық белгінің себебі айқын парез"
          ],
          2,
          [
            "Осмотр не показал ожидаемых признаков грубого пареза.",
            "Expected signs of gross paresis were not reported.",
            "Айқын парезге тән күтілетін белгілер сипатталмады."
          ]
        ],
        [
          "skills",
          [
            "Отдельные тонкие нарушения всё ещё возможны",
            "Subtle unmeasured deficits may exist",
            "Өлшенбеген нәзік бұзылыстар болуы мүмкін"
          ],
          [
            "Обычный осмотр имеет ограниченную чувствительность.",
            "Routine examination has limited sensitivity.",
            "Әдеттегі тексерудің сезімталдығы шектеулі."
          ],
          [
            "Сохранные пробы не проверяют каждое микродвижение.",
            "Normal findings do not assess every fine movement.",
            "Қалыпты сынақтар әрбір ұсақ қимылды тексермейді."
          ]
        ]
      ]
    ],
    [
      "image",
      [
        "Зона на МРТ",
        "MRI location",
        "МРТ-дағы аймақ"
      ],
      3,
      [
        "Что этот снимок добавляет?",
        "What does the scan add?",
        "Сурет нені қосады?"
      ],
      [
        "Локализация совместима с участием рострального мозжечка в согласовании речевой артикуляции.",
        "The location is consistent with a rostral cerebellar contribution to articulatory coordination.",
        "Орын ростралды мишықтың сөйлеу артикуляциясын үйлестіруге қатысуымен сәйкес."
      ],
      2,
      [
        [
          "diffuse",
          [
            "Весь мозжечок поражён одинаково",
            "The cerebellum is uniformly affected",
            "Мишық біркелкі зақымданған"
          ],
          [
            "Указаны конкретные дольки.",
            "Specific lobules were named.",
            "Нақты бөліктер аталған."
          ],
          [
            "Региональная находка не описывает диффузное поражение.",
            "A regional finding does not show diffuse damage.",
            "Аймақтық өзгеріс жайылған зақымды көрсетпейді."
          ]
        ],
        [
          "dominance",
          [
            "Доказано строго правостороннее управление речью",
            "Speech control is proven strictly right-sided",
            "Сөйлеуді тек оң жақ басқаратыны дәлелденді"
          ],
          [
            "Снимок относится к одному наблюдению.",
            "The scan comes from one case.",
            "Сурет бір жағдайға қатысты."
          ],
          [
            "Из стороны одного очага не следует универсальная латерализация.",
            "One lesion side does not establish universal lateralization.",
            "Бір ошақтың жағы әмбебап латерализацияны анықтамайды."
          ]
        ],
        [
          "contribution",
          [
            "Поддерживает вклад указанной области",
            "Supports contribution of this region",
            "Осы аймақтың үлесін қолдайды"
          ],
          3,
          [
            "Это анатомическая связь, а не доказательство единственного центра.",
            "This is an anatomical association, not proof of a sole center.",
            "Бұл анатомиялық байланыс, жалғыз орталықтың дәлелі емес."
          ]
        ]
      ]
    ],
    [
      "negative",
      [
        "Другие области",
        "Other regions",
        "Басқа аймақтар"
      ],
      4,
      [
        "Как понимать отрицательную часть МРТ?",
        "How should the negative MRI finding be read?",
        "МРТ-ның теріс нәтижесін қалай түсіну керек?"
      ],
      [
        "Отсутствие второго видимого очага не исключает функционального участия других узлов.",
        "No second visible lesion does not exclude functional involvement of other network nodes.",
        "Екінші көрінетін ошақтың болмауы басқа түйіндердің қызметке қатысуын жоққа шығармайды."
      ],
      0,
      [
        [
          "visible",
          [
            "Дополнительный видимый очаг не найден",
            "No additional visible lesion was found",
            "Қосымша көрінетін ошақ табылмаған"
          ],
          4,
          [
            "МРТ ограничивает структурную гипотезу, а не исчерпывает функциональную сеть.",
            "MRI constrains structural hypotheses, not the entire functional network.",
            "МРТ құрылымдық болжамды шектейді, бірақ бүкіл қызметтік желіні қамтымайды."
          ]
        ],
        [
          "stem",
          [
            "Доказан инфаркт ствола",
            "A brainstem infarct is proven",
            "Ми бағанының инфаркты дәлелденді"
          ],
          [
            "Стволовой очаг не описан.",
            "No brainstem lesion was described.",
            "Ми бағанының ошағы сипатталмаған."
          ],
          [
            "Для этого утверждения нет прямого подтверждения.",
            "There is no direct evidence for that claim.",
            "Бұл тұжырымға тікелей дәлел жоқ."
          ]
        ],
        [
          "network",
          [
            "Мозговой ствол не участвует в речи вообще",
            "The brainstem never participates in speech",
            "Ми бағаны сөйлеуге мүлде қатыспайды"
          ],
          [
            "Оценивалось наличие видимого очага.",
            "The scan addressed whether a lesion was visible.",
            "Суретте көрінетін ошақтың бар-жоғы бағаланды."
          ],
          [
            "Отсутствие очага не равно отсутствию нормальной функции области.",
            "Absence of a lesion does not imply absence of a normal function.",
            "Ошақтың жоқтығы аймақтың қалыпты қызметі жоқ деген сөз емес."
          ]
        ]
      ]
    ],
    [
      "course",
      [
        "Изменение со временем",
        "Change over time",
        "Уақыт өте өзгеруі"
      ],
      5,
      [
        "Что известно о восстановлении из этого отчёта?",
        "What recovery claim follows from the report?",
        "Есептен қалпына келу туралы не белгілі?"
      ],
      [
        "Повторное наблюдение описывает исчезновение признака, но не выявляет точный механизм восстановления.",
        "Follow-up shows disappearance of the sign, not the precise recovery mechanism.",
        "Қайта бақылау белгінің жоғалғанын көрсетеді, бірақ қалпына келудің нақты механизмін анықтамайды."
      ],
      1,
      [
        [
          "fixed",
          [
            "Признак остался неизменным",
            "The sign was unchanged",
            "Белгі өзгермеген"
          ],
          [
            "Речь улучшалась постепенно.",
            "Speech improved gradually.",
            "Сөйлеу біртіндеп жақсарған."
          ],
          [
            "Запись описывает динамику, а не стабильный дефицит.",
            "The report describes change, not a stable deficit.",
            "Есеп тұрақты бұзылысты емес, өзгерісті сипаттайды."
          ]
        ],
        [
          "single",
          [
            "Признак исчез у этого человека",
            "The sign resolved in this person",
            "Бұл адамда белгі жоғалды"
          ],
          5,
          [
            "Точный ход восстановления ткани из речи не выводится.",
            "The tissue-level recovery cannot be inferred from speech alone.",
            "Тіндік қалпына келуді тек сөйлеуге қарап анықтау мүмкін емес."
          ]
        ],
        [
          "rule",
          [
            "У всех речь восстановится за пять дней",
            "Everyone recovers by five days",
            "Бәрінің сөйлеуі бес күнде қалпына келеді"
          ],
          [
            "Это срок одного наблюдения.",
            "That timing was observed in one person.",
            "Бұл уақыт бір адамда байқалған."
          ],
          [
            "Из единичного случая нельзя получить прогноз для всех.",
            "One case does not establish a universal prognosis.",
            "Бір жағдай барлығына ортақ болжамды бермейді."
          ]
        ]
      ]
    ]
  ]
};
export function m13R33(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m13R33Id,moduleId:13,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Ogawa et al. (2013). Cerebellar dysarthria, Patient 1.","href":"https://doi.org/10.2478/s11536-013-0213-2"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/13/cases?lang="+language,title:L(["Задачи модуля 13","Module 13 cases","13-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-13-"+m13R33Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
