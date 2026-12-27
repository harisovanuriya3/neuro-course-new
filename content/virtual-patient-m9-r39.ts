import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m9R39Id = "reflexes-across-days-r39";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Записи после травмы",
    "Records after injury",
    "Жарақаттан кейінгі жазбалар"
  ],
  "intro": [
    "После травмы грудного отдела позвоночника пациент перестал произвольно двигать ногами. В вымышленной карте сравните повторные осмотры, а не рекомендации по обследованию.",
    "After a thoracic spinal injury, a patient lost voluntary leg movement. Compare the repeat examinations in this fictional chart.",
    "Кеуде омыртқасы жарақатынан кейін пациент аяқтарын ерікті қозғалта алмады. Ойдан шығарылған картадағы қайталама тексерулерді салыстырыңыз."
  ],
  "summary": [
    "Рефлекторная возбудимость ниже повреждения и произвольное управление могут изменяться независимо.",
    "Reflex excitability below an injury and voluntary control can change independently.",
    "Зақымнан төмен рефлекс қозғыштығы мен ерікті басқару бір-бірінен тәуелсіз өзгеруі мүмкін."
  ],
  "facts": [
    [
      "Сразу после травмы в моделируемом осмотре произвольных движений ног не было; коленные и ахилловы рефлексы не получены.",
      "In the first fictional examination after injury, there was no voluntary leg movement and neither knee nor ankle jerks were elicited.",
      "Жарақаттан кейінгі алғашқы модельдік тексеруде аяқтың ерікті қимылы болмаған; тізе және ахилл рефлекстері шақырылмаған."
    ],
    [
      "На 2-е сутки зарегистрировали замедленный подошвенный ответ; коленные и ахилловы рефлексы всё ещё не получались.",
      "On day 2, a delayed plantar response was recorded, while knee and ankle jerks were still absent.",
      "2-тәулікте кідірген табан жауабы тіркелді; тізе және ахилл рефлекстері әлі шақырылмаған."
    ],
    [
      "На 12-е сутки регистрировались коленные и ахилловы рефлексы; произвольное движение ног по-прежнему не отмечено.",
      "On day 12, knee and ankle jerks were recorded, but voluntary leg movement was still not observed.",
      "12-тәулікте тізе және ахилл рефлекстері тіркелген, бірақ аяқтардың ерікті қимылы әлі байқалмаған."
    ],
    [
      "Структурная МРТ в этой модели описывает грудной очаг выше пояснично-крестцовых центров исследованных реакций.",
      "The simulated MRI places the thoracic lesion above the lumbosacral centers of the recorded responses.",
      "Модельдік МРТ кеуде ошағын тіркелген жауаптардың бел-сегізкөз орталықтарынан жоғары көрсетеді."
    ],
    [
      "На двух более поздних осмотрах ответы выглядели живее, чем на первом осмотре, без документированного изменения волевого движения.",
      "On later examinations, reflex responses looked brisker than at first, with no recorded change in voluntary movement.",
      "Кейінгі тексерулерде рефлекстер алғашқысынан жылдамырақ, бірақ ерікті қимыл өзгерісі тіркелмеген."
    ],
    [
      "Дни, записи и пациент вымышлены; исход ходьбы не сообщается. В проспективном исследовании порядок возвращения рефлексов различался у разных пациентов.",
      "Days, data and patient are fictional; walking outcome is not supplied. The prospective study found varied reflex recovery patterns.",
      "Күндер, жазбалар және пациент ойдан шығарылған; жүру нәтижесі берілмеген. Проспективті зерттеуде рефлекстердің қалпына келу реті әртүрлі болған."
    ]
  ],
  "steps": [
    [
      "first",
      [
        "Первый осмотр",
        "First examination",
        "Алғашқы тексеру"
      ],
      0,
      [
        "Что уже можно утверждать?",
        "What is already established?",
        "Қазір қандай тұжырым жасауға болады?"
      ],
      [
        "В первые часы торможение ниже травмы может маскировать рефлексы, поэтому один осмотр не устанавливает их судьбу.",
        "Depression below the injury can mask reflexes early; one examination does not establish their fate.",
        "Жарақаттан төмен ерте бәсеңдеу рефлексті жасыруы мүмкін; бір тексеріс оның кейінгі күйін анықтамайды."
      ],
      1,
      [
        [
          "rv",
          [
            "Рефлексы необратимо утрачены",
            "The reflexes are irreversibly lost",
            "Рефлекстер қайтымсыз жоғалған"
          ],
          [
            "Повторных данных пока нет.",
            "No follow-up is given yet.",
            "Кейінгі дерек әлі жоқ."
          ],
          [
            "Прилагательное «необратимо» не следует из единичной записи.",
            "One examination cannot establish irreversibility.",
            "Бір жазба қайтымсыздықты дәлелдемейді."
          ]
        ],
        [
          "obs",
          [
            "Ответы не получены в первом осмотре",
            "No responses at the first examination",
            "Алғашқы тексеруде жауап алынбаған"
          ],
          0,
          [
            "Утверждение ограничено временем записи.",
            "The claim is confined to the examination time.",
            "Тұжырым жазба мезетімен шектеледі."
          ]
        ],
        [
          "arc",
          [
            "Разорваны оба периферических нерва",
            "Both peripheral nerves are severed",
            "Екі шеткі жүйке үзілген"
          ],
          [
            "Периферическое повреждение не показано.",
            "Peripheral injury was not demonstrated.",
            "Шеткі зақым көрсетілмеген."
          ],
          [
            "Центральное нарушение может подавлять ответ без разрыва нерва.",
            "A central lesion can suppress responses without severing nerves.",
            "Орталық зақым жүйкені үзбей-ақ жауапты бәсеңдетуі мүмкін."
          ]
        ]
      ]
    ],
    [
      "early",
      [
        "Первый вернувшийся ответ",
        "First returning response",
        "Алғаш оралған жауап"
      ],
      1,
      [
        "Что показывают эти два результата?",
        "What do these two findings show?",
        "Екі нәтиже нені көрсетеді?"
      ],
      [
        "Кожный и сухожильный ответы могут вернуться в разные моменты.",
        "Cutaneous and tendon responses can reappear at different times.",
        "Тері және сіңір жауаптары әртүрлі мезетте оралуы мүмкін."
      ],
      2,
      [
        [
          "simult",
          [
            "Все рефлексы возвращаются вместе",
            "All reflexes return together",
            "Барлық рефлекс бірге оралады"
          ],
          [
            "Стопа отреагировала, сухожильные ответы отсутствовали.",
            "The plantar response appeared while tendon jerks were absent.",
            "Табан жауабы пайда болды, сіңір жауаптары болмады."
          ],
          [
            "Синхронность не наблюдается.",
            "The responses were not synchronous.",
            "Жауаптар бір мезгілде оралмаған."
          ]
        ],
        [
          "done",
          [
            "Возвращение реакции означает полное восстановление",
            "One returned response means full recovery",
            "Бір жауаптың оралуы толық сауығу"
          ],
          [
            "Исследована одна разновидность ответа.",
            "One kind of response was recorded.",
            "Жауаптың бір түрі ғана тіркелген."
          ],
          [
            "Частичный возврат не доказывает полного восстановления.",
            "Partial return does not prove complete recovery.",
            "Ішінара оралу толық сауығуды дәлелдемейді."
          ]
        ],
        [
          "differ",
          [
            "Рефлексы меняются по-разному",
            "Reflexes follow different courses",
            "Рефлекстер әртүрлі өзгереді"
          ],
          1,
          [
            "У разных дуг неодинаковая динамика возбудимости.",
            "Excitability can evolve differently across circuits.",
            "Доға қозғыштығы әртүрлі өзгеруі мүмкін."
          ]
        ]
      ]
    ],
    [
      "day12",
      [
        "Поздняя проверка",
        "Later examination",
        "Кейінгі тексеріс"
      ],
      2,
      [
        "Что не вернулось вместе с рефлексами?",
        "What did not return with the reflexes?",
        "Рефлекспен бірге не қалпына келмеген?"
      ],
      [
        "Локальная рефлекторная дуга может работать без достаточной нисходящей команды.",
        "A local reflex arc may operate without sufficient descending voluntary input.",
        "Жергілікті рефлекс доғасы жеткілікті төмендейтін ерікті сигналсыз жұмыс істей алады."
      ],
      0,
      [
        [
          "voluntary",
          [
            "Произвольное управление ногами",
            "Voluntary leg control",
            "Аяқтардың ерікті басқарылуы"
          ],
          2,
          [
            "Наличие рефлекса не заменяет осмотр произвольного движения.",
            "A reflex cannot substitute for testing voluntary movement.",
            "Рефлекс ерікті қимылды бағалауды алмастырмайды."
          ]
        ],
        [
          "reflex",
          [
            "Сухожильные ответы",
            "Tendon responses",
            "Сіңір жауаптары"
          ],
          [
            "Коленный и ахиллов рефлексы теперь получены.",
            "Knee and ankle jerks were now recorded.",
            "Тізе және ахилл рефлекстері енді тіркелген."
          ],
          [
            "Именно этот выход изменился.",
            "That is the output that changed.",
            "Нақты осы жауап өзгерді."
          ]
        ],
        [
          "nothing",
          [
            "Вернулись обе функции",
            "Both functions returned",
            "Екі қызмет те оралды"
          ],
          [
            "Волевого движения по-прежнему не описано.",
            "Voluntary movement was still not reported.",
            "Ерікті қимыл әлі сипатталмаған."
          ],
          [
            "Улучшение одной функции не гарантирует другой.",
            "One functional gain does not guarantee another.",
            "Бір қызметтің жақсаруы екіншісіне кепіл емес."
          ]
        ]
      ]
    ],
    [
      "location",
      [
        "Уровень очага",
        "Lesion level",
        "Ошақ деңгейі"
      ],
      3,
      [
        "Почему дуга может сохраниться?",
        "Why can the arc survive?",
        "Доға неге сақталуы мүмкін?"
      ],
      [
        "Очаг выше центров нижних конечностей нарушает связь с мозгом, не разрывая обязательно локальную дугу.",
        "An injury above leg reflex centers can interrupt descending communication without destroying each local arc.",
        "Аяқ рефлексі орталықтарынан жоғары зақым жергілікті доғаны үзбей, мидан төмендейтін байланысты бұза алады."
      ],
      2,
      [
        [
          "below",
          [
            "Очаг расположен ниже обеих дуг",
            "The lesion lies below both arcs",
            "Ошақ екі доғадан да төмен"
          ],
          [
            "На МРТ указан грудной уровень.",
            "MRI places it at a thoracic level.",
            "МРТ кеуде деңгейін көрсетеді."
          ],
          [
            "Сегменты ног лежат ниже указанной зоны.",
            "Leg reflex segments lie below that area.",
            "Аяқ рефлексі сегменттері одан төмен орналасқан."
          ]
        ],
        [
          "brain",
          [
            "Дуга полностью замыкается в коре",
            "The arc closes entirely in cortex",
            "Доға толық қыртыста тұйықталады"
          ],
          [
            "Исследованы сегментарные рефлексы.",
            "These are segmental reflexes.",
            "Бұлар сегменттік рефлекстер."
          ],
          [
            "Кора влияет на возбудимость, но не обязательна для замыкания дуги.",
            "Cortex affects excitability but is not needed to close the arc.",
            "Қыртыс қозғыштыққа әсер етеді, бірақ доғаны тұйықтауға міндетті емес."
          ]
        ],
        [
          "above",
          [
            "Очаг выше сегментарных центров",
            "The lesion is above the segmental centers",
            "Ошақ сегменттік орталықтардан жоғары"
          ],
          3,
          [
            "Локализация согласуется с раздельной динамикой рефлекса и волевого движения.",
            "Location fits the distinct courses of reflex and voluntary function.",
            "Ошақ орны рефлекс пен ерікті қимылдың бөлек өзгерісіне сәйкес."
          ]
        ]
      ]
    ],
    [
      "later",
      [
        "Более живой ответ",
        "Brisker responses",
        "Күшейген жауап"
      ],
      4,
      [
        "Как трактовать изменение?",
        "How should the change be interpreted?",
        "Өзгерісті қалай түсіндіруге болады?"
      ],
      [
        "Усиление сегментарного ответа совместимо с перестройкой возбудимости ниже очага.",
        "Brisker segmental responses fit changing excitability below the lesion.",
        "Сегменттік жауаптың күшеюі ошақтан төмен қозғыштықтың өзгеруіне сәйкес."
      ],
      1,
      [
        [
          "force",
          [
            "Доказан прирост мышечной силы по команде",
            "Voluntary strength clearly increased",
            "Командамен берілетін күш артқаны дәлелденген"
          ],
          [
            "Нового волевого движения нет в карте.",
            "No new voluntary movement is recorded.",
            "Жаңа ерікті қимыл картада жоқ."
          ],
          [
            "Рефлексы не измеряют силу по команде.",
            "Reflexes do not measure commanded strength.",
            "Рефлекс командамен берілетін күшті өлшемейді."
          ]
        ],
        [
          "gain",
          [
            "Изменился рефлекторный выход",
            "Reflex output changed",
            "Рефлекс шығысы өзгерген"
          ],
          4,
          [
            "Это вывод о сегментарной реакции, не доказательство одного клеточного механизма.",
            "This describes a segmental response, not a proven cellular cause.",
            "Бұл сегменттік жауапты сипаттайды, нақты жасушалық себепті дәлелдемейді."
          ]
        ],
        [
          "regen",
          [
            "Доказана регенерация всех волокон",
            "All fibers demonstrably regenerated",
            "Барлық талшық қалпына келгені дәлелденген"
          ],
          [
            "Строение волокон не измеряли повторно.",
            "Fiber structure was not remeasured.",
            "Талшық құрылысы қайта өлшенбеген."
          ],
          [
            "Живость рефлекса не визуализирует восстановление аксонов.",
            "Briskness does not image regrowing axons.",
            "Рефлекстің күші аксонның өсуін бейнелемейді."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Предел прогноза",
        "Prediction limits",
        "Болжам шегі"
      ],
      5,
      [
        "Достаточно ли этого для прогноза ходьбы?",
        "Is this enough to predict walking?",
        "Жүруді болжауға осы жеткілікті ме?"
      ],
      [
        "Динамика рефлексов описывает физиологию, но конкретные дни модели не задают универсальный календарь восстановления.",
        "Reflex trajectories illustrate physiology; fictional dates do not define a universal recovery schedule.",
        "Рефлекс динамикасы физиологияны көрсетеді; ойдан шығарылған күндер қалпына келудің бәріне ортақ кестесін бермейді."
      ],
      0,
      [
        [
          "uncertain",
          [
            "Нет, исход ходьбы здесь не установлен",
            "No, walking outcome is not established",
            "Жоқ, жүру нәтижесі анықталмаған"
          ],
          5,
          [
            "Для функции ходьбы нужны отдельные данные.",
            "Walking function requires its own evidence.",
            "Жүру қызметіне бөлек дерек керек."
          ]
        ],
        [
          "yes",
          [
            "Ходьба обязательно вернётся",
            "Walking will certainly return",
            "Жүру міндетті түрде қалпына келеді"
          ],
          [
            "Конечный функциональный результат не приведён.",
            "No final functional outcome is given.",
            "Соңғы қызметтік нәтиже берілмеген."
          ],
          [
            "Наличие дуги недостаточно для гарантии ходьбы.",
            "An intact arc cannot guarantee walking.",
            "Сақталған доға жүруге кепіл емес."
          ]
        ],
        [
          "exact",
          [
            "У всех тот же порядок и срок",
            "Everyone follows the same timing and order",
            "Барлығында рет пен мерзім бірдей"
          ],
          [
            "Источник наблюдал различия между пациентами.",
            "The source found variation across patients.",
            "Дереккөз пациенттер айырмасын анықтады."
          ],
          [
            "Учебные дни нельзя переносить как правило.",
            "Teaching days are not a clinical rule.",
            "Оқу күндері клиникалық қағида емес."
          ]
        ]
      ]
    ]
  ]
};
export function m9R39(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m9R39Id,moduleId:9,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Участник симуляции","Simulation participant","Симуляция қатысушысы"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."]),
    provenance:{kind:"simulation",citations:[{"title":"Ko et al. (1999). The pattern of reflex recovery during spinal shock.","href":"https://pubmed.ncbi.nlm.nih.gov/10432259/"}],documented:[],adaptationNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/9/cases?lang="+language,title:L(["Задачи модуля 9","Module 9 cases","9-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-09-"+m9R39Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
