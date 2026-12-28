import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m13R29Id = "pause-interval-timing-r29";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Один темп, два движения",
    "One tempo, two movements",
    "Бір қарқын, екі қозғалыс"
  ],
  "intro": [
    "Сравните готовые записи ритмического движения. Все значения условны.",
    "Compare saved recordings of rhythmic movement. All values are synthetic.",
    "Ырғақты қимылдың дайын жазбаларын салыстырыңыз. Барлық мән шартты."
  ],
  "summary": [
    "Ровность интервалов может различаться при одинаковом среднем: явные паузы между циклами повышают требование к отсчёту отдельного события. Модель иллюстрирует гипотезу о мозжечковом контроле времени, не локализуя очаг.",
    "Regularity can differ at the same mean interval: explicit pauses increase the demand for timing discrete events. The model illustrates a cerebellar timing hypothesis without localizing a lesion.",
    "Аралық орташа бірдей болса да, оның тұрақтылығы әртүрлі болуы мүмкін: үзілістер жеке оқиғаның уақытын есептеуді талап етеді. Модель мишықтың уақытты реттеу болжамын көрсетеді, ошақ орнын анықтамайды."
  ],
  "facts": [
    [
      "Целевой интервал в обоих заданиях 500 мс.",
      "Both tasks have a target interval of 500 ms.",
      "Екі тапсырмада да мақсатты аралық 500 мс."
    ],
    [
      "Без пауз: 490, 500, 510 мс; с паузами: 420, 500, 580 мс. Оба средних равны 500 мс.",
      "Continuous: 490, 500, 510 ms; paused: 420, 500, 580 ms. Both means equal 500 ms.",
      "Үзіліссіз: 490, 500, 510 мс; үзіліспен: 420, 500, 580 мс. Екі орташа да 500 мс."
    ],
    [
      "В обоих случаях виртуальная рука описывает одну и ту же окружность.",
      "The virtual hand traces the same circle in both versions.",
      "Виртуалды қол екі нұсқада бір шеңбер сызады."
    ],
    [
      "Метроном отмечает целевой темп до записи, но во время сравнения сигналов нет.",
      "A metronome marks the target tempo before recording; no cues occur during measurement.",
      "Метроном жазбаға дейін бағдарлы қарқын береді; өлшеу кезінде белгі жоқ."
    ],
    [
      "Во всех циклах программа отмечает пересечение одной и той же линии в одном направлении.",
      "The program timestamps crossing the same line in the same direction on every cycle.",
      "Бағдарлама әр циклде бір сызықты бір бағытта кесіп өту уақытын белгілейді."
    ]
  ],
  "steps": [
    [
      "target",
      [
        "Что сравнивается?",
        "What is being compared?",
        "Не салыстырылады?"
      ],
      0,
      [
        "Какие величины нужно разделить?",
        "Which quantities must be distinguished?",
        "Қай шамаларды ажырату керек?"
      ],
      [
        "Цель задаёт эталон; среднее показывает общий темп, разброс — воспроизводимость от цикла к циклу.",
        "The target is a reference; the mean represents tempo and spread represents cycle-to-cycle consistency.",
        "Мақсат — бағдар; орташа қарқынды, шашырау циклдер арасындағы тұрақтылықты көрсетеді."
      ],
      0,
      [
        [
          "two",
          [
            "Записать средний интервал и разброс отдельно.",
            "Report mean interval and spread separately.",
            "Орташа аралық пен шашырауды бөлек жазу."
          ],
          0,
          [
            "Общий эталон не отменяет разных измерений.",
            "A common target does not replace distinct metrics.",
            "Ортақ бағдар бөлек өлшемдерді алмастырмайды."
          ]
        ],
        [
          "target-only",
          [
            "Принять 500 мс за каждое фактическое измерение.",
            "Treat 500 ms as every observed interval.",
            "500 мс-ты барлық нақты өлшем деп алу."
          ],
          [
            "В таблице отдельно стоят целевые и измеренные значения.",
            "The table separates target and observed values.",
            "Кестеде мақсатты және өлшенген мәндер бөлек."
          ],
          [
            "Цель не подменяет результат.",
            "The target does not substitute for observations.",
            "Мақсат нәтижені алмастырмайды."
          ]
        ],
        [
          "max",
          [
            "Заменить все интервалы самым длинным.",
            "Replace the series with its longest interval.",
            "Барлық аралықты ең ұзын мәнмен алмастыру."
          ],
          [
            "Один крайний интервал не описывает весь ряд.",
            "One extreme interval does not describe the full series.",
            "Бір шеткі аралық бүкіл қатарды сипаттамайды."
          ],
          [
            "Максимум не определяет ни центр, ни весь разброс.",
            "A maximum does not establish the center or full spread.",
            "Максимум орташа мен бүкіл шашырауды анықтамайды."
          ]
        ]
      ]
    ],
    [
      "interval",
      [
        "Среднее и разброс",
        "Mean and spread",
        "Орташа және шашырау"
      ],
      [
        "Есть по три готовых интервала на условие.",
        "There are three saved intervals per condition.",
        "Әр шартқа үш дайын аралық бар."
      ],
      [
        "Какой результат различит условия по регулярности, а не по темпу?",
        "What distinguishes regularity rather than tempo?",
        "Қай нәтиже қарқын емес, тұрақтылық айырмасын көрсетеді?"
      ],
      [
        "При одинаковом среднем больший диапазон означает больший наблюдаемый разброс. Три пробы иллюстрируют разницу, но не дают статистического обобщения.",
        "At an equal mean, a wider range indicates more observed spread. Three values illustrate rather than establish a population result.",
        "Орташа бірдей болса, кең ауқым шашыраудың үлкенін көрсетеді. Үш мән айырманы көрсетеді, бірақ популяцияға жалпыламайды."
      ],
      1,
      [
        [
          "slower",
          [
            "С паузами средний темп ниже.",
            "The paused mean tempo is slower.",
            "Үзілісті шарттың орташа қарқыны баяу."
          ],
          [
            "Средние обоих условий равны 500 мс.",
            "Both condition means are 500 ms.",
            "Екі шарттың орташа мәні 500 мс."
          ],
          [
            "Различие не в среднем интервале.",
            "The difference is not in the mean interval.",
            "Айырма орташа аралықта емес."
          ]
        ],
        [
          "range",
          [
            "При одинаковом среднем диапазон с паузами больше.",
            "The paused range is larger at the same mean.",
            "Орташа бірдей, үзілісті ауқым үлкен."
          ],
          1,
          [
            "Диапазоны составляют 20 и 160 мс.",
            "Ranges are 20 and 160 ms.",
            "Ауқымдар 20 және 160 мс."
          ]
        ],
        [
          "same",
          [
            "Равные средние означают одинаковую регулярность.",
            "Matching means imply equal regularity.",
            "Орташа тең болса, тұрақтылық бірдей."
          ],
          [
            "420 и 580 мс дальше от цели, чем 490 и 510 мс.",
            "420 and 580 ms lie farther from target than 490 and 510 ms.",
            "420 және 580 мс мақсаттан 490 және 510 мс-қа қарағанда алыс."
          ],
          [
            "Ошибки разных знаков могут усредняться.",
            "Opposite errors can cancel in the mean.",
            "Қарама-қарсы таңбалы қателер орташада теңесуі мүмкін."
          ]
        ]
      ]
    ],
    [
      "path",
      [
        "Геометрия или время?",
        "Geometry or timing?",
        "Геометрия ма, уақыт па?"
      ],
      2,
      [
        "Как уменьшить влияние разных траекторий?",
        "How is geometry controlled?",
        "Траектория ықпалын қалай шектеуге болады?"
      ],
      [
        "Одинаковая окружность отделяет явную остановку между циклами от различий длины и формы пути в модели.",
        "Matching the circle isolates an explicit pause from differences in path length and shape in the model.",
        "Бірдей шеңбер цикл арасындағы үзілісті жолдың ұзындығы мен пішінінен ажыратады."
      ],
      2,
      [
        [
          "bigger",
          [
            "Списать больший разброс на более длинный путь.",
            "Attribute more spread to a longer path.",
            "Шашырауды ұзын жолмен түсіндіру."
          ],
          2,
          [
            "Геометрия задана одинаковой.",
            "Geometry is matched.",
            "Геометрия бірдей."
          ]
        ],
        [
          "strength",
          [
            "Называть разброс прямой мерой силы.",
            "Call interval spread a direct force measure.",
            "Аралық шашырауын күштің тікелей өлшемі деу."
          ],
          [
            "В записи измерены интервалы, а не сила.",
            "The trace measures intervals rather than force.",
            "Жазба күшті емес, аралықтарды өлшеген."
          ],
          [
            "Не смешивайте свойства выхода.",
            "Do not confuse output properties.",
            "Шығыс қасиеттерін шатастырмаңыз."
          ]
        ],
        [
          "matched",
          [
            "Оставить путь одинаковым, меняя наличие паузы.",
            "Keep path identical while varying the pause.",
            "Жолды өзгертпей, үзілістің болуын өзгерту."
          ],
          [
            "Путь одинаков, одно условие включает запланированные остановки.",
            "Path is shared; one condition includes planned pauses.",
            "Жол бірдей; бір шартта жоспарлы тоқтау бар."
          ],
          [
            "Так сравниваются способы организации времени.",
            "This compares temporal organization.",
            "Осылай уақытты ұйымдастыру салыстырылады."
          ]
        ]
      ]
    ],
    [
      "cue",
      [
        "Внешний метроном",
        "External metronome",
        "Сыртқы метроном"
      ],
      3,
      [
        "Доказывает ли совпадение среднего, что движение шло по внешнему сигналу?",
        "Does a matching mean prove movements followed an external cue?",
        "Орташа сәйкестігі қимыл сыртқы белгіге ілескенін дәлелдей ме?"
      ],
      [
        "Сигнал до записи задаёт цель, но без сигнала во время движения нельзя объяснить каждый цикл непосредственным внешним запуском.",
        "A prior cue gives a target, but without cues during motion individual cycles are not directly triggered from outside.",
        "Алдын ала белгі мақсатты береді, бірақ қимыл кезіндегі белгі болмаса, циклдер тікелей сырттан басталмайды."
      ],
      0,
      [
        [
          "no",
          [
            "Различить задание темпа до старта и управление во время записи.",
            "Separate target setting from pacing during recording.",
            "Қарқынның бастапқы берілуін жазба кезіндегі басқарудан ажырату."
          ],
          3,
          [
            "Сходный темп не требует сигнала на каждом цикле.",
            "Similar tempo does not require a cue on each cycle.",
            "Ұқсас қарқын әр циклге белгі қажет етпейді."
          ]
        ],
        [
          "present",
          [
            "Приписать 500 мс каждому удару метронома во время теста.",
            "Credit each 500 ms interval to ongoing metronome beats.",
            "Әр 500 мс аралықты сынақтағы метроном соққысына телу."
          ],
          [
            "На тестовых трассах таких меток нет.",
            "Test traces contain no such markers.",
            "Сынақ жазбаларында мұндай белгілер жоқ."
          ],
          [
            "Нельзя добавлять отсутствующий вход.",
            "Do not add an absent input.",
            "Жоқ кірісті қоспаңыз."
          ]
        ],
        [
          "unrelated",
          [
            "Отрицать заданный ориентир целиком.",
            "Deny there was any target at all.",
            "Мақсат мүлде болған жоқ деу."
          ],
          0,
          [
            "Предварительный ориентир сохраняется как задача.",
            "A prior target is still assigned.",
            "Алдын ала бағдар тапсырма ретінде сақталады."
          ]
        ]
      ]
    ],
    [
      "event",
      [
        "Как размечать цикл?",
        "How is a cycle marked?",
        "Цикл қалай белгіленеді?"
      ],
      4,
      [
        "Как избежать ошибки при сравнении интервалов?",
        "How can interval measurement bias be reduced?",
        "Аралықты салыстыру қатесін қалай азайтуға болады?"
      ],
      [
        "Единый кинематический ориентир даёт сопоставимые измерения. Смена точки отсчёта может сама создать видимый временной сдвиг.",
        "A shared kinematic marker gives comparable measures. Changing the marker can create an apparent time shift.",
        "Ортақ кинематикалық белгі өлшемдерді салыстыруға мүмкіндік береді. Белгіні ауыстыру жалған уақыт ығысуын тудыруы мүмкін."
      ],
      1,
      [
        [
          "different",
          [
            "В одном условии отмечать старт, в другом вершину круга.",
            "Mark start in one condition and circle apex in the other.",
            "Бір шартта басталуды, екіншісінде шеңбер шыңын белгілеу."
          ],
          [
            "Точки отсчёта тогда различаются по положению.",
            "Markers then differ in position.",
            "Есеп нүктелері орналасуы бойынша өзгеше болады."
          ],
          [
            "Смена ориентира смешивается с эффектом задачи.",
            "Marker differences confound the task effect.",
            "Бағдар ауысуы тапсырма әсерімен араласады."
          ]
        ],
        [
          "same",
          [
            "Измерять интервалы между теми же пересечениями.",
            "Measure intervals between the same crossings.",
            "Бірдей кесіп өту нүктелері арасындағы аралықты өлшеу."
          ],
          4,
          [
            "Результаты выражены в одной временной шкале.",
            "The resulting intervals share one timing reference.",
            "Нәтижелер бір уақыт бағдарымен өлшенеді."
          ]
        ],
        [
          "force",
          [
            "Размечать циклы по пикам не измеренной силы.",
            "Mark cycles by peaks of unmeasured force.",
            "Циклді өлшенбеген күш шыңдарымен белгілеу."
          ],
          [
            "На записи есть траектория и время, но не сила.",
            "The trace contains position and time, not force.",
            "Жазбада орын мен уақыт бар, күш жоқ."
          ],
          [
            "Используйте доступный сигнал.",
            "Use a measured signal.",
            "Өлшенген сигналды қолданыңыз."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Что иллюстрирует модель?",
        "What does the model illustrate?",
        "Модель нені көрсетеді?"
      ],
      [
        "Записи численно заданы моделью, без снимков или обследования.",
        "The numbers are simulated; no imaging or examination is supplied.",
        "Сандар модельде берілген; сурет не тексеру жоқ."
      ],
      [
        "Как отличить гипотезу о временном контроле от диагноза?",
        "How can a timing hypothesis be kept distinct from diagnosis?",
        "Уақытты бақылау болжамын диагноздан қалай ажыратамыз?"
      ],
      [
        "Дискретный временной ориентир может предъявлять другие требования, чем непрерывное движение. Такое сравнение не диагностирует мозжечковое заболевание и не доказывает единственный внутренний механизм.",
        "Discrete timing can place different demands than continuous movement. This comparison neither diagnoses cerebellar disease nor proves a unique internal mechanism.",
        "Дискретті уақыт межесі үздіксіз қимылдан басқа талап қоя алады. Бұл салыстыру мишық ауруын анықтамайды және жалғыз ішкі механизмді дәлелдемейді."
      ],
      2,
      [
        [
          "lesion",
          [
            "Указать точный очаг по трём интервалам.",
            "Localize an exact lesion from three intervals.",
            "Үш аралықтан нақты ошақты анықтау."
          ],
          [
            "Снимки и клинические данные отсутствуют.",
            "There is no imaging or clinical dataset.",
            "Сурет пен клиникалық дерек жоқ."
          ],
          [
            "Модель не локализует пациента.",
            "A model does not localize a patient lesion.",
            "Модель пациент ошағын анықтамайды."
          ]
        ],
        [
          "all-timing",
          [
            "Приписать мозжечку все формы времени.",
            "Assign every form of timing to the cerebellum.",
            "Уақыттың бүкіл түрін мишыққа телу."
          ],
          1,
          [
            "Условия различаются, поэтому нельзя выводить единое правило для всех задач.",
            "The tasks differ, so they do not establish one rule for all timing.",
            "Тапсырмалар әртүрлі, сондықтан бәріне ортақ ереже шықпайды."
          ]
        ],
        [
          "bounded",
          [
            "Сказать, что условия различаются по регулярности при одном среднем.",
            "State that regularity differs despite a shared mean.",
            "Орташа бірдей болса да тұрақтылық өзгеше екенін айту."
          ],
          [
            "Численный контраст ограничен условными рядами.",
            "The numerical contrast belongs to the synthetic traces.",
            "Сандық айырма шартты жазбаларға тән."
          ],
          [
            "Мозжечковое объяснение можно обсуждать как гипотезу.",
            "Discuss cerebellar timing as a hypothesis.",
            "Мишықтық түсіндірмені болжам ретінде талқылауға болады."
          ]
        ]
      ]
    ]
  ]
};
export function m13R29(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m13R29Id,moduleId:13,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Участник симуляции","Simulation participant","Симуляция қатысушысы"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."]),
    provenance:{kind:"simulation",citations:[{"title":"Spencer et al. (2003). Disrupted timing of discontinuous but not continuous movements by cerebellar lesions.","href":"https://pubmed.ncbi.nlm.nih.gov/12775842/"}],documented:[],adaptationNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/13/cases?lang="+language,title:L(["Задачи модуля 13","Module 13 cases","13-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-13-"+m13R29Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
