import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m11R39Id = "gesture-command-copy-r39";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Один жест, разные задачи",
    "One gesture, different tasks",
    "Бір ым, бірнеше тапсырма"
  ],
  "intro": [
    "После острого эпизода спутанности пациента госпитализировали. В карте отмечены речевые и сенсорные нарушения; отдельно исследовали действия левой руки.",
    "A patient was admitted after acute confusion. The chart documents language and sensory difficulties, with a separate assessment of left-hand skilled actions.",
    "Жедел сана шатасуынан кейін пациент ауруханаға түсті. Картада тіл және сезім бұзылыстары көрсетіліп, сол қолдың әрекеттері бөлек бағаланған."
  ],
  "summary": [
    "Распознавание жеста, повтор движения и действие с реальным предметом предъявляют разные требования к системе праксиса.",
    "Recognizing a gesture, copying it, and using a real object place different demands on skilled action systems.",
    "Ымды тану, қайталау және нақты затпен әрекет ету дағды жүйесіне әртүрлі талап қояды."
  ],
  "facts": [
    [
      "При поступлении описаны правостороннее сенсорное снижение, дефект правого поля зрения и афазия. Исследование жестов проводили левой рукой.",
      "Admission findings included right-sided sensory loss, a right visual field deficit, and aphasia. The praxis tasks were performed with the left hand.",
      "Алғашқы тексерісте оң жақ сезімнің төмендеуі, оң көру өрісінің ақауы және афазия сипатталды. Ым тапсырмалары сол қолмен орындалған."
    ],
    [
      "Пациент узнал 14/14 жестов. По словесной команде правильно показал 1/14; на 8/14 заданий подражание было хуже, чем по команде.",
      "The patient identified 14/14 gestures. He pantomimed 1/14 correctly on verbal command, and imitation was worse than command on 8/14 items.",
      "Пациент 14/14 ымды таныды. Ауызша нұсқаумен 1/14-ін дұрыс көрсетті; 14 тапсырманың 8-інде қайталау нұсқаумен орындаудан нашар болды."
    ],
    [
      "При изображении действия с ключом по просьбе нарушилась последовательность; при копировании добавились ошибки начала/появления действия и движения.",
      "For the key pantomime, command produced a sequencing error; imitation added occurrence and movement errors.",
      "Кілтпен әрекетті сөзбен сұрағанда реттілік бұзылған; қайталағанда әрекеттің пайда болуы мен қимылға қатысты қосымша қателер болған."
    ],
    [
      "С реальными предметами правильное выполнение наблюдали в 10 из 14 заданий.",
      "With real objects, performance was correct on 10 of 14 items.",
      "Нақты затпен орындағанда 14 тапсырманың 10-ы дұрыс болды."
    ],
    [
      "КТ показала инфаркт слева, захватывающий нижнюю теменную и заднюю верхнюю височную области.",
      "CT showed a left-sided infarct involving inferior parietal and posterior superior temporal regions.",
      "КТ төменгі төбе және артқы жоғарғы самай аумақтарын қамтыған сол жақ инфарктті көрсетті."
    ],
    [
      "Порядок проб был задан заранее: сначала команда, затем подражание, затем действие с реальным предметом. Авторы предложили модель разделённых путей.",
      "The production order was fixed: command, then imitation, then real-object use. The authors proposed a model with separable routes.",
      "Орындау реті алдын ала бекітілген: алдымен нұсқау, одан кейін қайталау, соңында нақты затпен әрекет. Авторлар бөлек жолдар моделін ұсынды."
    ]
  ],
  "steps": [
    [
      "hand",
      [
        "Какая рука оценивалась?",
        "Which hand was assessed?",
        "Қай қол бағаланды?"
      ],
      0,
      [
        "Почему важно сохранить указание руки?",
        "Why state which hand was used?",
        "Неге қай қол қолданылғанын көрсету маңызды?"
      ],
      [
        "Результаты одной руки нельзя автоматически считать двусторонними.",
        "Results from one hand do not automatically apply to both.",
        "Бір қол нәтижесін екі қолға бірдей таратуға болмайды."
      ],
      2,
      [
        [
          "all",
          [
            "Две руки обследованы одинаково",
            "Both hands were assessed identically",
            "Екі қол бірдей тексерілді"
          ],
          [
            "В таблице записана левая рука.",
            "The table concerns the left hand.",
            "Кесте сол қолға қатысты."
          ],
          [
            "Нет эквивалентной записи двух рук.",
            "Equivalent data for both hands are not given.",
            "Екі қолдың тең дерегі берілмеген."
          ]
        ],
        [
          "vision",
          [
            "Поле зрения не имеет значения",
            "Visual field is irrelevant",
            "Көру өрісінің маңызы жоқ"
          ],
          [
            "Дефект поля зрения был описан.",
            "A visual field defect was reported.",
            "Көру өрісінде ақау сипатталған."
          ],
          [
            "Зрительный вход следует проверять по результатам распознавания.",
            "Recognition results help evaluate the available visual input.",
            "Тану нәтижесі қолжетімді көру кірісін бағалауға көмектеседі."
          ]
        ],
        [
          "side",
          [
            "Вывод относится к левой руке",
            "The conclusion concerns the left hand",
            "Қорытынды сол қолға қатысты"
          ],
          0,
          [
            "Контекст обследования определяет границы вывода.",
            "Test context defines the bound of the conclusion.",
            "Тексеру жағдайы қорытынды шегін анықтайды."
          ]
        ]
      ]
    ],
    [
      "copy",
      [
        "Узнавание и копирование",
        "Recognition and imitation",
        "Тану және қайталау"
      ],
      1,
      [
        "Какое объяснение хуже соответствует данным?",
        "Which account fits the data less well?",
        "Дерекке қай түсініктеме аз сәйкес?"
      ],
      [
        "Точное распознавание тех же жестов против объяснения ошибок одним лишь отсутствием узнавания.",
        "Accurate identification of the same gestures argues against simple recognition failure.",
        "Сол ымдарды дәл тану қателердің жалғыз себебі танымау болды дегенге қарсы."
      ],
      1,
      [
        [
          "routes",
          [
            "Разные требования к узнаванию и выводу",
            "Recognition and production differ in demand",
            "Тану мен орындаудың талаптары бөлек"
          ],
          [
            "Человек узнал жесты лучше, чем выполнил.",
            "Recognition exceeded production.",
            "Тану орындаудан жақсы болды."
          ],
          [
            "Такая диссоциация поддерживается.",
            "This dissociation is supported.",
            "Бұл айырмашылық қолдау тапты."
          ]
        ],
        [
          "blind",
          [
            "Пациент совсем не распознал ни одного жеста",
            "The patient recognized no gestures",
            "Пациент бірде-бір ымды танымаған"
          ],
          1,
          [
            "Утверждение о полном неузнавании прямо опровергает результат 14/14.",
            "A score of 14/14 directly contradicts total recognition failure.",
            "14/14 нәтижесі толық танымауды тікелей жоққа шығарады."
          ]
        ],
        [
          "cost",
          [
            "Модели для копирования не всегда помогают",
            "A demonstration does not always help",
            "Көрсету әрқашан көмектеспейді"
          ],
          [
            "В восьми заданиях копирование ухудшило результат.",
            "Copying worsened eight items.",
            "Қайталау сегіз тапсырманы нашарлатқан."
          ],
          [
            "Сам факт показа не обеспечивает правильную моторную схему.",
            "A demonstration does not ensure a correct motor plan.",
            "Көрсетудің өзі дұрыс қимыл жоспарына кепіл емес."
          ]
        ]
      ]
    ],
    [
      "errors",
      [
        "Ошибки на одном предмете",
        "Errors on one item",
        "Бір затқа қатысты қателер"
      ],
      2,
      [
        "Что прибавила демонстрация в этом примере?",
        "What did demonstration add in this item?",
        "Бұл мысалда көрсету нені қосты?"
      ],
      [
        "Вторая задача добавила типы ошибок, а не просто повторила прежний сбой.",
        "The second task added error types rather than merely reproducing the first error.",
        "Екінші тапсырма алғашқы қатені жай қайталамай, жаңа қате түрлерін қосты."
      ],
      0,
      [
        [
          "more",
          [
            "Появились дополнительные ошибки",
            "Additional errors appeared",
            "Қосымша қателер пайда болды"
          ],
          2,
          [
            "Граница между заданиями видна по качеству ошибок.",
            "The conditions differ in error quality.",
            "Тапсырмалар қате сапасы бойынша ажырайды."
          ]
        ],
        [
          "same",
          [
            "Только та же ошибка",
            "Only the same error",
            "Тек сол қате"
          ],
          [
            "При копировании классифицировали дополнительные типы.",
            "Additional error types were coded during imitation.",
            "Қайталау кезінде қосымша қате түрлері белгіленген."
          ],
          [
            "Совпадение одной ошибки не означает идентичный профиль.",
            "Sharing one error does not make the profiles identical.",
            "Бір қате ортақ болса да, нәтижелер бірдей емес."
          ]
        ],
        [
          "correct",
          [
            "Действие стало правильным",
            "The action became correct",
            "Әрекет дұрыс болды"
          ],
          [
            "Копия была ошибочной.",
            "The imitation was incorrect.",
            "Қайталау қате болды."
          ],
          [
            "Визуальный образец не устранил дефицит.",
            "The visual model did not remove the deficit.",
            "Көрнекі үлгі бұзылысты жоймады."
          ]
        ]
      ]
    ],
    [
      "real",
      [
        "Предмет в руке",
        "Object available",
        "Зат қолда болғанда"
      ],
      3,
      [
        "Какое звено поддерживает сравнение?",
        "What does this comparison suggest?",
        "Салыстыру нені қолдайды?"
      ],
      [
        "Реальный предмет даёт дополнительные зрительные и тактильные ориентиры, но вклад каждого не выделен.",
        "A real object adds visual and tactile cues, but their separate contributions were not isolated.",
        "Нақты зат көру және сипап сезу белгілерін қосады, бірақ жеке үлестері дараланбаған."
      ],
      2,
      [
        [
          "no",
          [
            "Предмет не давал преимущества",
            "The object offered no advantage",
            "Зат ешқандай артықшылық бермеген"
          ],
          [
            "С предметом правильны десять заданий.",
            "Ten items were correct with objects.",
            "Затпен он тапсырма дұрыс."
          ],
          [
            "Это больше, чем по словесной команде без предмета.",
            "This exceeds performance on command without objects.",
            "Бұл затсыз ауызша нұсқау нәтижесінен жақсы."
          ]
        ],
        [
          "perfect",
          [
            "С предметом все ответы правильны",
            "Use of real objects was error-free",
            "Нақты затпен барлық жауап дұрыс"
          ],
          [
            "Четыре задания остались ошибочными.",
            "Four items remained incorrect.",
            "Төрт тапсырма қате болып қалған."
          ],
          [
            "Улучшение не равно полной нормализации.",
            "Improvement is not normalization.",
            "Жақсару толық қалыпқа келумен тең емес."
          ]
        ],
        [
          "gain",
          [
            "Реальный предмет помог во многих заданиях",
            "The real object helped on many items",
            "Нақты зат көп тапсырмада көмектесті"
          ],
          3,
          [
            "Предмет меняет доступные сенсорные подсказки.",
            "An object changes the available sensory cues.",
            "Нақты зат қолжетімді сезім белгілерін өзгертеді."
          ]
        ]
      ]
    ],
    [
      "site",
      [
        "Структурный уровень",
        "Structural location",
        "Құрылымдық деңгей"
      ],
      4,
      [
        "Что позволяет утверждать КТ?",
        "What does CT establish here?",
        "КТ нені көрсетеді?"
      ],
      [
        "Видно повреждение сети областей, а не прямую запись каждого канала обработки.",
        "CT shows a lesion spanning regions, not activity in each processing route.",
        "КТ бірнеше аймақтағы зақымды көрсетеді, әр өңдеу жолының белсенділігін емес."
      ],
      1,
      [
        [
          "cell",
          [
            "Записаны отдельные нейроны жеста",
            "Individual gesture neurons were recorded",
            "Жеке ым нейрондары тіркелді"
          ],
          [
            "КТ не измеряет импульсы нейронов.",
            "CT does not record neuronal firing.",
            "КТ нейрон импульсін өлшемейді."
          ],
          [
            "Функциональная модель выходит за рамки структуры снимка.",
            "A functional model goes beyond structural imaging.",
            "Қызметтік модель құрылымдық суреттен кең."
          ]
        ],
        [
          "regions",
          [
            "Найден левый теменно-височный очаг",
            "A left parietotemporal lesion was found",
            "Сол төбе-самай ошағы табылған"
          ],
          4,
          [
            "Локализацию не следует сводить к одной точке.",
            "The location should not be reduced to one point.",
            "Орналасуды бір нүктеге шектеуге болмайды."
          ]
        ],
        [
          "nerves",
          [
            "Изолированный очаг нерва кисти",
            "An isolated hand-nerve lesion",
            "Қол жүйкесінің оқшау зақымы"
          ],
          [
            "Видны изменения в головном мозге.",
            "The finding is cerebral.",
            "Өзгеріс мида көрінеді."
          ],
          [
            "Такой снимок не подтверждает периферический диагноз.",
            "This scan does not establish a peripheral diagnosis.",
            "Бұл сурет шеткі диагнозды растамайды."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Устройство сравнения",
        "Comparison design",
        "Салыстыру құрылымы"
      ],
      5,
      [
        "Что остаётся гипотезой?",
        "What remains a hypothesis?",
        "Не болжам күйінде қалады?"
      ],
      [
        "Фиксированный порядок и единичное наблюдение не доказывают независимую анатомию каждого пути.",
        "Fixed task order and one case do not prove separate neuroanatomy for each route.",
        "Тапсырма ретінің бекітілуі мен бір бақылау әр жолдың бөлек анатомиясын дәлелдемейді."
      ],
      0,
      [
        [
          "hyp",
          [
            "Точная схема отдельных путей",
            "The exact map of separate routes",
            "Бөлек жолдардың нақты сызбасы"
          ],
          5,
          [
            "Разница задач поддерживает схему, но не измеряет все соединения.",
            "Task differences support a model without measuring every connection.",
            "Тапсырма айырмасы модельді қолдайды, бірақ барлық байланысты өлшемейді."
          ]
        ],
        [
          "count",
          [
            "Наблюдавшийся результат 14/14",
            "The observed 14/14 result",
            "Тіркелген 14/14 нәтиже"
          ],
          [
            "Число приведено в результатах.",
            "The score is documented in the results.",
            "Сан нәтижелерде көрсетілген."
          ],
          [
            "Наблюдаемый балл не равен гипотезе о пути.",
            "An observed score differs from a route hypothesis.",
            "Тіркелген балл жол туралы болжам емес."
          ]
        ],
        [
          "order",
          [
            "Сам порядок заданий",
            "The order of tasks itself",
            "Тапсырмалардың реті"
          ],
          [
            "Порядок описан авторами.",
            "Task order was reported.",
            "Тапсырма ретін авторлар көрсеткен."
          ],
          [
            "Его влияние важно учитывать, но сам порядок установлен.",
            "Its influence is a limitation; its sequence is known.",
            "Реттің әсері шектеу, бірақ ретінің өзі белгілі."
          ]
        ]
      ]
    ]
  ]
};
export function m11R39(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m11R39Id,moduleId:11,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Ochipa, Rothi & Heilman (1994). Conduction apraxia.","href":"https://doi.org/10.1136/jnnp.57.10.1241"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/11/cases?lang="+language,title:L(["Задачи модуля 11","Module 11 cases","11-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-11-"+m11R39Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
