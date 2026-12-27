import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m12R35Id = "handwriting-scale-speed-r35";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Как менялась строка?",
    "How did the line change?",
    "Жазу жолы қалай өзгерді?"
  ],
  "intro": [
    "Сравните признаки письма с результатами других двигательных проб.",
    "Compare handwriting findings with other movement observations.",
    "Жазу белгілерін басқа қимыл сынақтарының нәтижелерімен салыстырыңыз."
  ],
  "summary": [
    "Малый исходный масштаб, скорость и постепенное уменьшение при повторении — отдельные параметры движения.",
    "Small initial size, movement speed, and progressive reduction with repetition are distinct parameters.",
    "Бастапқы кіші өлшем, қимыл жылдамдығы және қайталау кезінде біртіндеп кішірею — бөлек көрсеткіштер."
  ],
  "facts": [
    [
      "Ручку человек удерживал обычным способом. Для сравнения в статье имелся более ранний образец его почерка.",
      "The person held the pen normally. The report included an earlier handwriting sample for comparison.",
      "Адам қаламды әдеттегідей ұстады. Есепте салыстыруға арналған бұрынғы жазу үлгісі болған."
    ],
    [
      "Письмо было быстрым. Буквы были мелкими с начала и дальше не уменьшались.",
      "Writing was fast. Letters were small from the start and did not get progressively smaller.",
      "Адам тез жазды. Әріптер басынан ұсақ болды және әрі қарай біртіндеп кішіреймеген."
    ],
    [
      "Быстрые чередующиеся движения пальцев на осмотре были нормальными.",
      "Rapid alternating finger movements were normal on examination.",
      "Саусақтардың жылдам кезектесетін қимылдары тексеруде қалыпты болды."
    ],
    [
      "В других проявлениях отмечались брадикинезия и ригидность; тремора не было.",
      "Bradykinesia and rigidity were observed in the wider examination; there was no tremor.",
      "Жалпы тексеруде брадикинезия және ригидтілік байқалды; тремор болған жоқ."
    ],
    [
      "После перенесённого кардиореспираторного события на МРТ описаны двусторонние изменения в бледном шаре, скорлупе и других областях, включая кору.",
      "After a cardiorespiratory event, MRI showed bilateral abnormalities involving the globus pallidus, putamen and other regions, including cortex.",
      "Кардиореспираторлық оқиғадан кейін МРТ бозғылт шарда, қабықшада және басқа аймақтарда, соның ішінде ми қыртысында, екі жақты өзгерістерді көрсетті."
    ],
    [
      "Авторы сопоставили признак с поражением паллидарной сети; это единичное наблюдение с многоочаговыми изменениями.",
      "The authors linked the sign to pallidal circuitry; this was one case with abnormalities in multiple regions.",
      "Авторлар белгіні паллидарлық желімен байланыстырды; бұл бірнеше аймақта өзгеріс болған бір бақылау."
    ]
  ],
  "steps": [
    [
      "compare",
      [
        "С чем сравнивать?",
        "What is the comparator?",
        "Немен салыстыру керек?"
      ],
      0,
      [
        "Для чего полезен ранний образец?",
        "Why is the earlier sample useful?",
        "Бұрынғы үлгі не үшін пайдалы?"
      ],
      [
        "Более ранний образец даёт внутриличностное сравнение; это не стандартизованная запись скорости.",
        "An older specimen supports within-person comparison, not standardized speed measurement.",
        "Ертерек үлгі адамды өзімен салыстыруға көмектеседі, бірақ жылдамдықтың стандартталған өлшемі емес."
      ],
      2,
      [
        [
          "force",
          [
            "Измеряет силу сжатия ручки",
            "Measures grip force on the pen",
            "Қаламды қысу күшін өлшейді"
          ],
          [
            "Датчика силы в описании нет.",
            "No force sensor was reported.",
            "Күш датчигі сипатталмаған."
          ],
          [
            "Почерк не даёт прямого измерения силы.",
            "Handwriting does not directly quantify force.",
            "Жазу күшті тікелей өлшемейді."
          ]
        ],
        [
          "registry",
          [
            "Задаёт норму для всех людей",
            "Defines a reference for everyone",
            "Барлығына ортақ норма береді"
          ],
          [
            "Образец принадлежит тому же человеку.",
            "The sample is from the same person.",
            "Үлгі сол адамның өзінікі."
          ],
          [
            "Это сравнение с собой, а не популяционная норма.",
            "This is a self-comparison, not a population norm.",
            "Бұл популяциялық норма емес, адамның өзімен салыстыру."
          ]
        ],
        [
          "baseline",
          [
            "Показывает прежний почерк этого человека",
            "Shows this person’s earlier handwriting",
            "Осы адамның бұрынғы жазуын көрсетеді"
          ],
          0,
          [
            "Можно сопоставить форму и размер, не предполагая одинаковую скорость.",
            "Shape and size can be compared without assuming identical speed.",
            "Жылдамдықты бірдей деп болжамай, пішін мен өлшемді салыстыруға болады."
          ]
        ]
      ]
    ],
    [
      "size",
      [
        "Начало и продолжение",
        "Start and continuation",
        "Басы және жалғасы"
      ],
      1,
      [
        "Как описать амплитуду и темп?",
        "How should amplitude and speed be described?",
        "Амплитуда мен қарқынды қалай сипаттау керек?"
      ],
      [
        "Малый масштаб движения может сочетаться с быстрым выполнением и не требует постепенного уменьшения.",
        "Small movement amplitude can coexist with fast execution and does not require progressive decrement.",
        "Қимыл амплитудасының кіші болуы жылдам орындаумен қатар жүруі мүмкін және біртіндеп азаюды қажет етпейді."
      ],
      1,
      [
        [
          "progressive",
          [
            "Буквы начинались крупными и уменьшались",
            "Letters started large and shrank",
            "Әріптер ірі басталып, кейін кішірейді"
          ],
          [
            "Мелкий размер был виден с начала.",
            "Letters were small from the beginning.",
            "Әріптер басынан ұсақ болды."
          ],
          [
            "Исходный размер и изменение размера по строке различаются.",
            "Initial size and within-line size change are distinct.",
            "Бастапқы өлшем мен жол бойындағы өзгеріс бөлек."
          ]
        ],
        [
          "scale",
          [
            "Быстрое письмо с исходно малым масштабом",
            "Fast writing with small initial size",
            "Бастапқы өлшемі кіші жылдам жазу"
          ],
          1,
          [
            "Скорость и амплитуду надо оценивать отдельно.",
            "Speed and amplitude must be assessed separately.",
            "Жылдамдық пен амплитуданы бөлек бағалау керек."
          ]
        ],
        [
          "slow",
          [
            "Письмо было медленным",
            "Writing was slow",
            "Жазу баяу болды"
          ],
          [
            "В отчёте темп назван быстрым.",
            "The report describes the pace as fast.",
            "Есепте жазу қарқыны жылдам деп сипатталған."
          ],
          [
            "Малый размер букв не равен низкой скорости.",
            "Small letters do not mean low speed.",
            "Ұсақ әріп баяу жазуды білдірмейді."
          ]
        ]
      ]
    ],
    [
      "finger",
      [
        "Другая проба кисти",
        "Another hand task",
        "Қолдың басқа сынағы"
      ],
      2,
      [
        "Что исключает эта проба?",
        "What does this test argue against?",
        "Бұл сынақ неге қарсы дәлел береді?"
      ],
      [
        "Сохранность быстрых чередований против грубого общего снижения доступной скорости всех движений пальцев.",
        "Normal rapid alternation argues against a gross generalized loss of available finger speed.",
        "Жылдам кезектесудің қалыптылығы саусақ қимылы жылдамдығының жалпы айқын төмендеуіне қарсы."
      ],
      0,
      [
        [
          "general",
          [
            "Общий грубый дефицит быстрых движений пальцев",
            "A gross generalized deficit of rapid finger motion",
            "Саусақтың жылдам қимылдарының жалпы айқын тапшылығы"
          ],
          2,
          [
            "Эта проба не опровергает отдельного нарушения письма.",
            "This finding does not rule out a specific handwriting problem.",
            "Бұл белгі жазудың жеке бұзылысын жоққа шығармайды."
          ]
        ],
        [
          "task",
          [
            "Избирательное изменение графомоторики",
            "A selective graphomotor change",
            "Жазу қимылының таңдамалы өзгерісі"
          ],
          [
            "Быстрые движения вне письма были доступны.",
            "Rapid movements outside writing were preserved.",
            "Жазудан тыс жылдам қимыл сақталған."
          ],
          [
            "Разные результаты задач согласуются с избирательностью.",
            "Different task outcomes are compatible with selectivity.",
            "Тапсырма нәтижелерінің айырмасы таңдамалылыққа сәйкес."
          ]
        ],
        [
          "others",
          [
            "Нарушение движений вне этой пробы",
            "Motor problems outside this particular test",
            "Осы сынақтан тыс қимыл бұзылыстары"
          ],
          [
            "Проба охватывает лишь чередование пальцев.",
            "This test covers finger alternation only.",
            "Сынақ саусақ кезектесуін ғана қамтиды."
          ],
          [
            "Один нормальный тест не оценивает всю моторику.",
            "One normal test cannot assess all motor function.",
            "Бір қалыпты сынақ барлық қимылды бағаламайды."
          ]
        ]
      ]
    ],
    [
      "body",
      [
        "Контекст осмотра",
        "Wider examination",
        "Жалпы тексеру"
      ],
      3,
      [
        "Что не противоречит быстрому письму?",
        "What can coexist with fast handwriting?",
        "Жылдам жазумен не қатар кездесуі мүмкін?"
      ],
      [
        "Брадикинезия в одних видах действия не требует обязательного замедления письма.",
        "Bradykinesia in some actions does not require handwriting to be slow.",
        "Кей әрекеттегі брадикинезия жазуды міндетті түрде баяулатпайды."
      ],
      2,
      [
        [
          "tremor",
          [
            "Размер букв доказанно определял тремор",
            "Tremor was proven to determine letter size",
            "Әріп өлшемін тремор анықтайтыны дәлелденген"
          ],
          [
            "Тремор не описан как наблюдавшийся признак.",
            "Tremor was not observed.",
            "Тремор байқалмаған."
          ],
          [
            "Нельзя объяснить размер признаком, которого не нашли.",
            "An unobserved sign cannot be treated as the established explanation.",
            "Байқалмаған белгіні дәлелденген себеп деуге болмайды."
          ]
        ],
        [
          "none",
          [
            "Других двигательных изменений не было",
            "There were no other motor findings",
            "Басқа қимыл өзгерістері болмаған"
          ],
          [
            "Отдельно отмечены ригидность и брадикинезия.",
            "Rigidity and bradykinesia were reported separately.",
            "Ригидтілік пен брадикинезия бөлек тіркелген."
          ],
          [
            "Данные письма не заменяют более широкий осмотр.",
            "Handwriting findings do not substitute for the wider exam.",
            "Жазу нәтижелері жалпы тексеруді алмастырмайды."
          ]
        ],
        [
          "context",
          [
            "Сочетание быстрых и медленных действий",
            "A mixture of fast and slow actions",
            "Жылдам және баяу әрекеттердің қатар болуы"
          ],
          3,
          [
            "Признаки зависят от измеряемого движения.",
            "Findings vary with the movement assessed.",
            "Белгілер бағаланатын қимылға тәуелді."
          ]
        ]
      ]
    ],
    [
      "image",
      [
        "Снимок и сеть",
        "Imaging and circuitry",
        "Сурет және жүйке желісі"
      ],
      4,
      [
        "Как сопоставить МРТ и поведение?",
        "How should imaging be related to behavior?",
        "МРТ мен қимылды қалай салыстыруға болады?"
      ],
      [
        "Паллидарная вовлечённость согласуется с нарушением масштаба, но другие изменения не позволяют выделить один очаг.",
        "Pallidal involvement fits altered scaling, but other abnormalities prevent isolation of one site.",
        "Паллидарлық аймақтың қатысуы масштаб бұзылысына сәйкес, бірақ басқа өзгерістер бір ошақты даралауға мүмкіндік бермейді."
      ],
      1,
      [
        [
          "isolated",
          [
            "Видно поражение только бледного шара",
            "Only the globus pallidus is affected",
            "Тек бозғылт шар зақымданған"
          ],
          [
            "Описаны также скорлупа и кора.",
            "The putamen and cortex were also abnormal.",
            "Қабықша мен ми қыртысында да өзгеріс болған."
          ],
          [
            "Снимок не поддерживает заявления об изолированном очаге.",
            "Imaging does not support an isolated-lesion claim.",
            "Сурет оқшауланған ошақ туралы тұжырымды қолдамайды."
          ]
        ],
        [
          "possible",
          [
            "Совместимо с вкладом широкой моторной сети",
            "Compatible with involvement of a wider motor network",
            "Кең қимыл желісінің қатысуына сәйкес"
          ],
          4,
          [
            "Участие конкретной структуры не равно доказательству её исключительной роли.",
            "Involvement does not prove an exclusive role for one structure.",
            "Құрылымның қатысуы оның жалғыз рөлін дәлелдемейді."
          ]
        ],
        [
          "neg",
          [
            "Снимок не показал изменений",
            "Imaging was unremarkable",
            "Сурет өзгеріс көрсетпеді"
          ],
          [
            "Зарегистрированы двусторонние изменения.",
            "Bilateral changes were reported.",
            "Екі жақтағы өзгерістер тіркелген."
          ],
          [
            "Нормальной эту структурную запись назвать нельзя.",
            "This structural record was not normal.",
            "Бұл құрылымдық жазба қалыпты емес."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Достаточен ли один признак?",
        "Is one sign sufficient?",
        "Бір белгі жеткілікті ме?"
      ],
      5,
      [
        "Как корректно использовать наблюдение?",
        "How should the observation be used?",
        "Бақылауды қалай дұрыс қолдануға болады?"
      ],
      [
        "Случай демонстрирует диссоциацию скорости и масштаба, но не даёт специфичности признака для одной зоны или болезни.",
        "The case demonstrates a speed–size dissociation but does not establish specificity for one site or disease.",
        "Бұл жағдай жылдамдық пен өлшемнің ажырауын көрсетеді, бірақ белгінің бір аймаққа не ауруға тән екенін дәлелдемейді."
      ],
      0,
      [
        [
          "hyp",
          [
            "Как пример разделения двигательных параметров",
            "As an example of separable movement parameters",
            "Қимыл көрсеткіштерінің ажырауына мысал ретінде"
          ],
          5,
          [
            "Сетевое объяснение остаётся проверяемой гипотезой.",
            "A circuit explanation remains a testable hypothesis.",
            "Желілік түсініктеме тексерілетін болжам болып қалады."
          ]
        ],
        [
          "pathognomonic",
          [
            "Как безошибочный маркер одного заболевания",
            "As an infallible marker of one disease",
            "Бір аурудың қателеспейтін белгісі ретінде"
          ],
          [
            "Нет сравнительной выборки.",
            "There was no comparison sample.",
            "Салыстырмалы іріктеме жоқ."
          ],
          [
            "Специфичность нельзя вывести из одного случая.",
            "Specificity cannot be inferred from one case.",
            "Бір жағдайдан ерекшелікті анықтау мүмкін емес."
          ]
        ],
        [
          "exclusive",
          [
            "Как прямую запись выхода бледного шара",
            "As a direct recording of pallidal output",
            "Бозғылт шар шығысының тікелей жазбасы ретінде"
          ],
          [
            "Показаны МРТ и поведение, не нейронная активность.",
            "The case provides imaging and behavior, not neuronal activity.",
            "Мұнда МРТ мен қимыл көрсетілген, нейрон белсенділігі емес."
          ],
          [
            "Прямой механизм синаптического выхода не измерялся.",
            "Synaptic output was not directly measured.",
            "Синапстық шығыс тікелей өлшенген жоқ."
          ]
        ]
      ]
    ]
  ]
};
export function m12R35(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m12R35Id,moduleId:12,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Meenakshisundaram, Velmurugendran & Prabash (2013). Fast micrographia: An unusual but distinctive sign.","href":"https://doi.org/10.4103/0972-2327.112459"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/12/cases?lang="+language,title:L(["Задачи модуля 12","Module 12 cases","12-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-12-"+m12R35Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
