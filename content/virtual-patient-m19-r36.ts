import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m19R36Id = "shape-and-object-r36";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Ощущения одной руки",
    "Sensation in one hand",
    "Бір қолдағы сезім"
  ],
  "intro": [
    "После эпизодов преходящих симптомов слева пациентка пришла на восстановительное обследование. В карте есть результаты разных сенсорных задач.",
    "Following episodes of transient left-sided symptoms, a patient attended rehabilitation assessment. Her chart contains results of several sensory tasks.",
    "Сол жақтағы өткінші белгілерден кейін пациент оңалту тексеруіне келді. Картасында бірнеше сезім сынағының нәтижесі бар."
  ],
  "summary": [
    "Распознавание формы и предмета по осязанию может различаться: знакомые предметы дают дополнительные признаки.",
    "Tactile shape and object recognition can dissociate because familiar objects provide multiple cues.",
    "Таныс заттар қосымша белгі береді, сондықтан пішінді және затты сипап тану ажырауы мүмкін."
  ],
  "facts": [
    [
      "На восстановительном обследовании лёгкое касание, вибрация и чувство положения сохранялись; локализация касания слева была менее точной.",
      "At rehabilitation assessment, light touch, vibration and position sense were preserved; locating touch was less accurate on the left.",
      "Оңалту тексеруінде жеңіл жанасу, діріл мен қалып сезімі сақталған; сол жақтағы жанасу орнын табу дәлдігі төмен болған."
    ],
    [
      "Плоские формы: 3/10 левой рукой, 10/10 правой. Бытовые предметы: 15/15 каждой рукой, но левой рукой распознавание было медленнее.",
      "Flat shapes: 3/10 left, 10/10 right. Everyday objects: 15/15 with either hand, but slower with the left hand.",
      "Жазық пішіндер: сол қол 3/10, оң қол 10/10. Тұрмыстық заттар: екі қолмен де 15/15, бірақ сол қолмен баяуырақ."
    ],
    [
      "Объёмные геометрические формы: 2/10 левой рукой и 10/10 правой.",
      "Three-dimensional shapes: 2/10 with the left hand and 10/10 with the right.",
      "Көлемді геометриялық пішіндер: сол қол 2/10, оң қол 10/10."
    ],
    [
      "Обе руки правильно различали вес, фактуру, материал и размер исследованных стимулов.",
      "Both hands accurately distinguished tested weight, texture, material and size.",
      "Екі қол да тексерілген салмақты, беткі қасиетті, материалды және өлшемді дұрыс ажыратты."
    ],
    [
      "Распознавая некоторые вещи левой рукой, пациентка упомянула отдельные свойства, например холодную поверхность ножниц.",
      "While identifying some objects with the left hand, the patient mentioned individual cues, such as the cool surface of scissors.",
      "Кей заттарды сол қолмен танығанда пациент жеке белгілерді, мысалы қайшының салқын бетін атады."
    ],
    [
      "МРТ выявила несколько правополушарных очагов, в том числе в пре- и постцентральной и медиальной лобной областях. Перфузионные изменения были шире.",
      "MRI showed multiple right-hemisphere lesions, including precentral, postcentral, and medial frontal involvement. Perfusion changes were broader.",
      "МРТ оң жартышардың бірнеше ошағын, соның ішінде алдыңғы және артқы орталық, медиалды маңдай аймақтарын көрсетті. Перфузиялық өзгерістер ауқымдырақ болған."
    ]
  ],
  "steps": [
    [
      "touch",
      [
        "Первые данные",
        "First findings",
        "Алғашқы деректер"
      ],
      0,
      [
        "Как согласовать обнаружение и локализацию?",
        "How can detection and localization differ?",
        "Сезу мен орнын анықтау қалай ажырайды?"
      ],
      [
        "Наличие ощущения и его место оцениваются отдельно.",
        "Detection and localization are distinct.",
        "Сезу мен орнын анықтау бөлек бағаланады."
      ],
      0,
      [
        [
          "distinct",
          [
            "Касание ощущается, но место определяется хуже",
            "Touch is felt but located less precisely",
            "Жанасу сезіледі, бірақ орны дәл анықталмайды"
          ],
          0,
          [
            "Сохранность входа не гарантирует точной пространственной оценки.",
            "Preserved input does not guarantee accurate localization.",
            "Сигналдың сақталуы орынды дәл анықтауға кепіл емес."
          ]
        ],
        [
          "none",
          [
            "Нет чувствительности слева",
            "Left-sided sensation is entirely absent",
            "Сол жақтағы сезім түгел жоғалған"
          ],
          [
            "Несколько первичных ощущений сохранены.",
            "Several elementary sensations were preserved.",
            "Бірнеше бастапқы сезім сақталған."
          ],
          [
            "Ошибка места не равна отсутствию ощущений.",
            "Location error is not loss of sensation.",
            "Орнын табу қатесі сезімнің жоғалуымен тең емес."
          ]
        ],
        [
          "all",
          [
            "Все тактильные пробы нормальны",
            "All tactile results are normal",
            "Барлық сипап сезу сынағы қалыпты"
          ],
          [
            "Слева хуже определялось место касания.",
            "Touch localization was poorer on the left.",
            "Сол жақта жанасу орны нашар анықталған."
          ],
          [
            "Норму одной пробы нельзя переносить на соседнюю.",
            "One normal result cannot stand in for another.",
            "Бір қалыпты нәтиже басқа сынақты алмастырмайды."
          ]
        ]
      ]
    ],
    [
      "objects",
      [
        "Формы и предметы",
        "Shapes and objects",
        "Пішіндер мен заттар"
      ],
      1,
      [
        "Какая диссоциация видна?",
        "What dissociation is visible?",
        "Қандай айырмашылық байқалады?"
      ],
      [
        "Слабое распознавание формы не исключало узнавания знакомых вещей.",
        "Poor shape recognition did not preclude recognition of familiar objects.",
        "Пішінді нашар тану таныс заттарды тануды жоққа шығармады."
      ],
      2,
      [
        [
          "all",
          [
            "Предметы не узнаны",
            "The objects were not recognized",
            "Заттар танылмаған"
          ],
          [
            "Результат предметов 15/15 с обеих сторон.",
            "Object scores were 15/15 on both sides.",
            "Заттар бойынша екі жақта да 15/15 болды."
          ],
          [
            "Ошибки касались геометрических форм.",
            "Errors concerned geometric shapes.",
            "Қателер геометриялық пішіндерде болған."
          ]
        ],
        [
          "none",
          [
            "Результаты обеих рук одинаковы во всём",
            "The hands performed identically throughout",
            "Екі қолдың барлық нәтижесі бірдей"
          ],
          [
            "Слева хуже распознавались формы и медленнее узнавались вещи.",
            "The left hand recognized fewer shapes and identified objects more slowly.",
            "Сол қол пішінді азырақ, затты баяуырақ таныған."
          ],
          [
            "Точность и время — разные показатели.",
            "Accuracy and time are different measures.",
            "Дәлдік пен уақыт — бөлек көрсеткіштер."
          ]
        ],
        [
          "shape",
          [
            "Плоская форма нарушена при сохранной точности узнавания вещей",
            "Flat shape processing was impaired despite accurate object recognition",
            "Затты дұрыс таныса да жазық пішінді тану бұзылған"
          ],
          1,
          [
            "Точность узнавания предметов сохранена, но ответ замедлен.",
            "Object accuracy was intact, but responses were slower.",
            "Затты тану дәлдігі сақталған, бірақ жауап баяулаған."
          ]
        ]
      ]
    ],
    [
      "volume",
      [
        "Объёмная геометрия",
        "Three-dimensional geometry",
        "Көлемді геометрия"
      ],
      2,
      [
        "Что уточняет эта проба?",
        "What does this test clarify?",
        "Бұл сынақ нені нақтылайды?"
      ],
      [
        "Трудность слева не ограничена плоскими фигурами.",
        "The left-hand difficulty is not limited to flat shapes.",
        "Сол қол қиындығы жазық пішінмен шектелмейді."
      ],
      1,
      [
        [
          "flat",
          [
            "Нарушены только плоские формы",
            "Only flat shapes are affected",
            "Тек жазық пішіндер бұзылған"
          ],
          [
            "Слева узнаны две объёмные фигуры из десяти.",
            "Two 3D items out of ten were identified on the left.",
            "Сол қолмен он көлемді пішіннің екеуі танылған."
          ],
          [
            "Это расширяет находку на объёмную геометрию.",
            "This extends the finding to solid shapes.",
            "Бұл табылған бұзылыстың көлемді пішінге де қатысты екенін көрсетеді."
          ]
        ],
        [
          "both",
          [
            "Нарушена и объёмная форма",
            "Three-dimensional shape was also affected",
            "Көлемді пішінді тану да бұзылған"
          ],
          2,
          [
            "Интеграция формы уязвима в обоих геометрических форматах.",
            "Shape integration was vulnerable in both geometric formats.",
            "Пішінді өңдеу екі геометриялық форматта да қиындаған."
          ]
        ],
        [
          "same",
          [
            "Обе руки ошибались одинаково",
            "Both hands made equal errors",
            "Екі қол бірдей қателескен"
          ],
          [
            "Правая рука набрала 10/10.",
            "The right hand scored 10/10.",
            "Оң қол нәтижесі 10/10."
          ],
          [
            "Различие между руками сохранялось.",
            "The hands still differed.",
            "Екі қолдың айырмасы сақталған."
          ]
        ]
      ]
    ],
    [
      "material",
      [
        "Дополнительные признаки",
        "Additional cues",
        "Қосымша белгілер"
      ],
      3,
      [
        "Какие данные могут объяснить успешное узнавание вещей?",
        "What may explain accurate object recognition?",
        "Затты дұрыс тануды қандай дерек түсіндіруі мүмкін?"
      ],
      [
        "Сохранившиеся свойства материала и размеры дают дополнительные входы.",
        "Preserved material and size information provide other inputs.",
        "Сақталған материал мен өлшем белгілері қосымша ақпарат береді."
      ],
      2,
      [
        [
          "loss",
          [
            "Свойства материалов тоже утрачены",
            "Material information is also lost",
            "Материал белгілері де жоғалған"
          ],
          [
            "Материалы различались без ошибок.",
            "Materials were distinguished correctly.",
            "Материалдар дұрыс ажыратылған."
          ],
          [
            "Сохранные параметры могут быть полезны для узнавания.",
            "Preserved properties can help recognition.",
            "Сақталған белгілер тануға көмектесе алады."
          ]
        ],
        [
          "eyes",
          [
            "Обязательное использование зрения",
            "Vision was essential",
            "Көру міндетті түрде қолданылған"
          ],
          [
            "В карте оценка дана для осязания.",
            "The chart describes tactile recognition.",
            "Картада сипап тану сипатталған."
          ],
          [
            "Успех не требует предполагать видимый образ предмета.",
            "The result does not require visual inspection.",
            "Нәтиже затты көруді міндетті етпейді."
          ]
        ],
        [
          "cues",
          [
            "Доступные материал, фактура и размер",
            "Available material, texture and size information",
            "Материал, беткі қасиет және өлшем қолжетімді"
          ],
          3,
          [
            "Несколько признаков могут сузить выбор независимо от формы.",
            "Several cues can narrow the options even with poor shape processing.",
            "Пішінді нашар ажыратса да, бірнеше белгі таңдау аясын тарылтады."
          ]
        ]
      ]
    ],
    [
      "strategy",
      [
        "Подсказка из описания",
        "A cue in the report",
        "Сипаттамадағы ишара"
      ],
      4,
      [
        "Что поддерживает такой ответ пациентки?",
        "What does the patient’s report support?",
        "Пациент жауабы нені қолдайды?"
      ],
      [
        "Упоминание отдельного свойства поддерживает, но не доказывает стратегию его использования.",
        "A reported quality supports but does not prove the strategy of using it.",
        "Жеке қасиеттің аталуы оны пайдалану стратегиясын қолдайды, бірақ дәлелдемейді."
      ],
      0,
      [
        [
          "likely",
          [
            "Вероятно, использовались отдельные признаки",
            "She likely used individual cues",
            "Жеке белгілер қолданылған болуы ықтимал"
          ],
          4,
          [
            "Это косвенное подтверждение, не экспериментальное выделение признака.",
            "This is indirect support, not experimental isolation of the cue.",
            "Бұл жанама қолдау, белгіні тәжірибеде даралау емес."
          ]
        ],
        [
          "only",
          [
            "Холод оказался необходим для всех предметов",
            "Coolness was necessary for all objects",
            "Салқындық барлық затқа міндетті болған"
          ],
          [
            "Холод упомянут при описании одного предмета.",
            "Coolness came up for one object.",
            "Салқындық бір затты сипаттағанда аталған."
          ],
          [
            "Один пример не определяет общее правило.",
            "One example does not establish a general rule.",
            "Бір мысал жалпы ережені анықтамайды."
          ]
        ],
        [
          "none",
          [
            "Свойства вообще не были доступны",
            "No property could be perceived",
            "Ешбір қасиет сезілмеген"
          ],
          [
            "Она сообщила о конкретном свойстве.",
            "She reported a specific quality.",
            "Ол нақты қасиетті атаған."
          ],
          [
            "Сообщение о признаке говорит против его полной недоступности.",
            "Reporting the cue argues against total loss of access.",
            "Белгіні атау оның толық қолжетімсіздігіне қарсы."
          ]
        ]
      ]
    ],
    [
      "network",
      [
        "Где ограничение локализации?",
        "What limits localization?",
        "Орналасуды анықтау шегі қандай?"
      ],
      5,
      [
        "Можно ли изолировать единственную зону формы?",
        "Does this isolate a single shape-processing area?",
        "Бұл жалғыз пішін өңдеу аймағын даралай ма?"
      ],
      [
        "Избирательность результата не требует анатомически изолированного очага.",
        "Selective performance does not imply a selective lesion.",
        "Таңдамалы нәтиже анатомиялық оқшау ошақты білдірмейді."
      ],
      1,
      [
        [
          "one",
          [
            "Да, поражена ровно одна область",
            "Yes, exactly one area is affected",
            "Иә, дәл бір аймақ зақымданған"
          ],
          [
            "Структурные изменения были в нескольких местах.",
            "Structural abnormalities were seen in several sites.",
            "Құрылымдық өзгерістер бірнеше жерде болған."
          ],
          [
            "Единственную зону эти данные не выделяют.",
            "These data do not isolate one area.",
            "Бұл деректер бір ғана аймақты дараламайды."
          ]
        ],
        [
          "wide",
          [
            "Нет, данные совместимы с вкладом сети",
            "No, the findings fit network involvement",
            "Жоқ, деректер желінің қатысуына сәйкес"
          ],
          5,
          [
            "Различие структурной и перфузионной карт дополнительно ограничивает вывод.",
            "Different structural and perfusion maps further limit inference.",
            "Құрылымдық және перфузиялық карталардың айырмасы қорытындыны қосымша шектейді."
          ]
        ],
        [
          "peripheral",
          [
            "Доказана периферическая причина в кисти",
            "A peripheral hand cause was proved",
            "Қолдағы шеткі себеп дәлелденген"
          ],
          [
            "Данные снимков описывают головной мозг.",
            "The imaging findings concern the brain.",
            "Сурет деректері миға қатысты."
          ],
          [
            "Эти снимки не устанавливают поражение нерва кисти.",
            "These images do not establish hand-nerve injury.",
            "Бұл суреттер қол жүйкесінің зақымын анықтамайды."
          ]
        ]
      ]
    ]
  ]
};
export function m19R36(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m19R36Id,moduleId:19,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Kubota et al. (2017). Pure Amorphagnosia without Tactile Object Agnosia.","href":"https://doi.org/10.1159/000466684"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/19/cases?lang="+language,title:L(["Задачи модуля 19","Module 19 cases","19-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-19-"+m19R36Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
