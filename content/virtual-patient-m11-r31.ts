import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m11R31Id = "grip-force-timing-r31";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Две силовые кривые",
    "Two force traces",
    "Күштің екі қисығы"
  ],
  "intro": [
    "На учебной записи различите удержание предмета и нагрузку на руку.",
    "Use a teaching recording to distinguish gripping an object from the load on the hand.",
    "Оқу жазбасында затты қысу күшін қолға түсетін жүктемеден ажыратыңыз."
  ],
  "summary": [
    "Сила захвата может опережать ожидаемую нагрузку; поздние поправки остаются возможными.",
    "Grip force can lead expected load while later corrective feedback remains possible.",
    "Қысу күші күтілетін жүктемеден бұрын өсуі мүмкін; кейінгі түзетулер де мүмкін."
  ],
  "facts": [
    [
      "Смоделированный датчик различает силу сжатия перпендикулярно контактной поверхности и нагрузку вдоль неё.",
      "Simulated sensors separate grip force normal to the contact surface from load along the surface.",
      "Модельдегі датчик жанасу бетіне перпендикуляр қысу күшін бет бойындағы жүктемеден ажыратады."
    ],
    [
      "В симуляции при ожидаемой нагрузке рост силы захвата начался в −60 мс; начало роста нагрузки принято за 0 мс.",
      "In the simulation, grip force began rising at −60 ms for an expected load; load onset defines 0 ms.",
      "Симуляцияда күтілетін жүктеме алдында қысу күші −60 мс-та өсе бастады; жүктеменің өсу басы 0 мс деп алынды."
    ],
    [
      "На моделируемой пробе с ожидавшейся, но отсутствующей нагрузкой ранний прирост захвата сохранился.",
      "On a simulated trial with expected load omitted, the early grip increase persisted.",
      "Күтілген жүктеме берілмеген симуляцияда қысу күшінің ерте өсуі сақталды."
    ],
    [
      "На моделируемой пробе без предварительной информации о нагрузке захват усилился лишь после её начала, в +90 мс.",
      "On a simulated trial without advance load information, grip force rose only after load onset, at +90 ms.",
      "Жүктеме туралы алдын ала ақпарат берілмеген симуляцияда қысу күші жүктеме басталғаннан кейін ғана, +90 мс-та артты."
    ],
    [
      "При каждой из двух ожидаемых нагрузок в модели ранний прирост различался: +2 Н и +4 Н соответственно.",
      "The two expected-load conditions had different early grip increases in the model: +2 N and +4 N, respectively.",
      "Модельдегі екі күтілетін жүктемеде қысу күші ерте кезеңде тиісінше +2 Н және +4 Н-ға өсті."
    ],
    [
      "Все числа симулированы. Записаны силы, но не активность отдельных клеток или субъективное ожидание.",
      "All numbers are simulated. Force was recorded in the model, not individual neuronal activity or subjective expectation.",
      "Барлық сандар модельдік. Күштер берілген, бірақ жеке нейрон белсенділігі мен субъективті күту өлшенген жоқ."
    ]
  ],
  "steps": [
    [
      "axes",
      [
        "Два канала",
        "Two channels",
        "Екі арна"
      ],
      0,
      [
        "Почему не стоит их складывать?",
        "Why should they not be summed?",
        "Неге оларды жай қоса салуға болмайды?"
      ],
      [
        "Нормальная и касательная составляющие относятся к разным направлениям и задачам управления.",
        "Normal and tangential components have different directions and control roles.",
        "Перпендикуляр және жанама құраушылар бағыттары мен басқарудағы рөлі бойынша бөлек."
      ],
      2,
      [
        [
          "same",
          [
            "Обе кривые измеряют сжатие",
            "Both traces measure compression",
            "Екі қисық та қысуды өлшейді"
          ],
          [
            "Один канал направлен вдоль поверхности.",
            "One channel is parallel to the surface.",
            "Бір арна бет бойымен бағытталған."
          ],
          [
            "Касательный канал отражает нагрузку, а не сжатие.",
            "The tangential channel reflects load, not squeezing.",
            "Жанама арна қысуды емес, жүктемені көрсетеді."
          ]
        ],
        [
          "position",
          [
            "Одна кривая измеряет положение",
            "One trace measures position",
            "Бір қисық қалыпты өлшейді"
          ],
          [
            "Обе величины — силы.",
            "Both quantities are forces.",
            "Екі шама да күшті сипаттайды."
          ],
          [
            "Положение потребовало бы отдельного пространственного показателя.",
            "Position would require a separate spatial measure.",
            "Қалыпты білу үшін бөлек кеңістіктік өлшем қажет."
          ]
        ],
        [
          "roles",
          [
            "Это разные компоненты силы",
            "They are different force components",
            "Бұлар күштің әртүрлі құраушылары"
          ],
          0,
          [
            "Сравнивают связь во времени между захватом и нагрузкой.",
            "The comparison concerns temporal coupling between grip and load.",
            "Салыстыру қысу күші мен жүктеменің уақыттық байланысына қатысты."
          ]
        ]
      ]
    ],
    [
      "timing",
      [
        "Кто раньше?",
        "Which comes first?",
        "Қайсысы бұрын?"
      ],
      1,
      [
        "Что совместимо с разницей во времени?",
        "What fits the timing difference?",
        "Уақыт айырмасына не сәйкес келеді?"
      ],
      [
        "Ответ не может быть вызван обратной связью от ещё не возникшей нагрузки, но может отражать предсказание или подготовительный сигнал.",
        "Feedback from a load that has not started cannot cause this response; prediction or a preparatory cue could.",
        "Әлі басталмаған жүктеменің кері байланысы бұл жауапты тудыра алмайды; болжау не дайындық белгісі әсер етуі мүмкін."
      ],
      1,
      [
        [
          "after",
          [
            "Захват позже нагрузки",
            "Grip follows the load",
            "Қысу күші жүктемеден кейін артты"
          ],
          [
            "Отрицательная метка стоит до нуля.",
            "The negative timestamp precedes zero.",
            "Теріс уақыт белгісі нөлден бұрын."
          ],
          [
            "Запаздывание здесь противоречит порядку записи.",
            "A delayed onset contradicts the observed sequence.",
            "Кеш басталу жазбадағы ретке қайшы."
          ]
        ],
        [
          "before",
          [
            "Захват опережает нагрузку",
            "Grip precedes the load",
            "Қысу күші жүктемеден бұрын артты"
          ],
          1,
          [
            "Такой порядок совместим с подготовительным управлением.",
            "This order is compatible with anticipatory control.",
            "Бұл рет алдын ала басқаруға сәйкес келеді."
          ]
        ],
        [
          "same",
          [
            "Изменения одновременны",
            "Both changes are simultaneous",
            "Екі өзгеріс бір мезгілде болды"
          ],
          [
            "Начала разделены 60 мс.",
            "Onsets are separated by 60 ms.",
            "Басталу арасы 60 мс."
          ],
          [
            "Совпадения по времени на данной шкале нет.",
            "The onsets do not coincide on this time scale.",
            "Осы уақыт шкаласында басталу сәттері сәйкес келмейді."
          ]
        ]
      ]
    ],
    [
      "omitted",
      [
        "Когда нагрузки нет",
        "When load is absent",
        "Жүктеме болмағанда"
      ],
      2,
      [
        "Какую гипотезу ослабляет эта проба?",
        "Which explanation does this trial weaken?",
        "Бұл сынақ қай түсініктемені әлсіретеді?"
      ],
      [
        "Реальная сила нагрузки не обязательна для ранней прибавки захвата.",
        "Actual load force is not necessary for the early grip increase.",
        "Қысу күшінің ерте артуы үшін нақты жүктеме міндетті емес."
      ],
      0,
      [
        [
          "actual",
          [
            "Только ответ на фактическую нагрузку",
            "Response only to actual load",
            "Тек нақты жүктемеге жауап"
          ],
          2,
          [
            "Такой механизм не объясняет раннюю прибавку в отсутствие нагрузки.",
            "That mechanism cannot explain early grip increase when load is absent.",
            "Бұл механизм жүктеме болмағандағы ерте өсімді түсіндірмейді."
          ]
        ],
        [
          "learned",
          [
            "Прибавка может быть подготовительной",
            "The increase can be preparatory",
            "Өсім дайындық жауабы болуы мүмкін"
          ],
          [
            "Подготовка сохранялась в пробе пропуска.",
            "Preparation persisted on an omission trial.",
            "Жүктеме өткізіліп жіберілген сынақта дайындық сақталды."
          ],
          [
            "Это объяснение поддерживается, а не ослабляется.",
            "This explanation is supported, not weakened.",
            "Бұл түсініктеме әлсіремейді, қайта қолдау табады."
          ]
        ],
        [
          "visual",
          [
            "Управление может зависеть от подсказки",
            "Control may depend on a cue",
            "Басқару белгіге тәуелді болуы мүмкін"
          ],
          [
            "Отдельной пробы без подсказки здесь нет.",
            "There is no separate no-cue trial here.",
            "Мұнда белгісіз бөлек сынақ жоқ."
          ],
          [
            "Эта проба разделяет ожидание и фактическую нагрузку, а не источники ожидания.",
            "This trial separates expected and actual load, not the origin of expectation.",
            "Бұл сынақ күту мен нақты жүктемені ажыратады, күту көздерін емес."
          ]
        ]
      ]
    ],
    [
      "unwarned",
      [
        "Без предупреждения",
        "Without warning",
        "Ескертусіз"
      ],
      3,
      [
        "Как интерпретировать +90 мс?",
        "How should +90 ms be interpreted?",
        "+90 мс нені білдіреді?"
      ],
      [
        "Позднее усиление времени совместимо с реактивной поправкой; путь обратной связи не зарегистрирован.",
        "A later increase is compatible with reactive correction; the feedback pathway was not recorded.",
        "Кейінгі өсім реактивті түзетуге сәйкес; кері байланыс жолы тіркелген жоқ."
      ],
      2,
      [
        [
          "early",
          [
            "Снова опережение",
            "Another anticipatory lead",
            "Күш тағы да алдын ала өсті"
          ],
          [
            "Метка стоит после нуля.",
            "The mark comes after zero.",
            "Белгі нөлден кейін тұр."
          ],
          [
            "Здесь ответ не опережает начало нагрузки.",
            "Here the response does not precede load onset.",
            "Мұнда жауап жүктеменің басталуынан бұрын емес."
          ]
        ],
        [
          "missing",
          [
            "Поправка полностью отсутствует",
            "No correction occurs",
            "Түзету мүлде жоқ"
          ],
          [
            "Увеличение силы зарегистрировано.",
            "An increase in force was recorded.",
            "Күштің өсуі тіркелді."
          ],
          [
            "Позднее изменение отличается от отсутствия изменения.",
            "A delayed change differs from no change.",
            "Кеш өзгеріс өзгерістің болмауымен тең емес."
          ]
        ],
        [
          "compatible",
          [
            "Это совместимо с реакцией на нагрузку",
            "Compatible with a response to the load",
            "Жүктемеге жауапқа сәйкес"
          ],
          3,
          [
            "Один порядок во времени не выявляет точный сенсорный канал.",
            "Timing alone does not identify the exact sensory channel.",
            "Уақыттық рет нақты сенсорлық арнаны өздігінен анықтамайды."
          ]
        ]
      ]
    ],
    [
      "gain",
      [
        "Разные прибавки",
        "Different increments",
        "Әртүрлі өсімдер"
      ],
      4,
      [
        "Какой признак отличает данные от фиксированной прибавки?",
        "What distinguishes these data from a fixed increment?",
        "Бұл деректерді тұрақты өсімнен не ажыратады?"
      ],
      [
        "Модельный ответ меняется по величине между ожиданиями, а не просто включается.",
        "The modeled response differs in magnitude across expectations rather than simply switching on.",
        "Модельдегі жауап жай қосылып қана қоймайды, күтілетін жүктемеге қарай шамасы өзгереді."
      ],
      1,
      [
        [
          "fixed",
          [
            "Прибавка одинакова",
            "The increments are identical",
            "Өсімдер бірдей"
          ],
          [
            "+2 Н и +4 Н не равны.",
            "+2 N and +4 N are unequal.",
            "+2 Н мен +4 Н тең емес."
          ],
          [
            "Фиксированная величина не описывает обе пробы.",
            "A single fixed magnitude does not describe both trials.",
            "Бір тұрақты шама екі сынақты да сипаттамайды."
          ]
        ],
        [
          "scaled",
          [
            "Сила изменяется с условием",
            "Grip magnitude varies by condition",
            "Қысу күшінің шамасы жағдайға қарай өзгереді"
          ],
          4,
          [
            "Это отличает настройку величины от фиксированного переключателя.",
            "This distinguishes scaling from fixed on-off control.",
            "Бұл шаманы бейімдеу мен тұрақты қосып-өшіруді нақты ажыратады."
          ]
        ],
        [
          "linear",
          [
            "Доказан линейный закон для всех нагрузок",
            "A universal linear rule is proved",
            "Барлық жүктемеге сызықтық заң дәлелденді"
          ],
          [
            "Приведены только две точки модели.",
            "Only two modeled points are given.",
            "Модельдің екі нүктесі ғана берілген."
          ],
          [
            "По двум значениям нельзя проверить форму зависимости на диапазоне.",
            "Two values cannot verify the shape of the function over a range.",
            "Екі мәнмен бүкіл диапазондағы тәуелділік пішінін тексеру мүмкін емес."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Что объясняет модель",
        "What the model explains",
        "Модель нені түсіндіреді"
      ],
      5,
      [
        "Какой вывод не выходит за рамки модели?",
        "Which conclusion stays within the model?",
        "Қай қорытынды модель шегінен шықпайды?"
      ],
      [
        "Данные иллюстрируют сочетание подготовительного и реактивного управления, но не локализуют конкретный контур.",
        "These data illustrate combined anticipatory and reactive control without identifying a specific neural circuit.",
        "Бұл деректер алдын ала және реактивті басқарудың үйлесуін көрсетеді, бірақ нақты жүйке тізбегін анықтамайды."
      ],
      0,
      [
        [
          "mixed",
          [
            "Два режима совместимы",
            "Both control modes are compatible",
            "Басқарудың екі түрі үйлесе алады"
          ],
          5,
          [
            "Временные сравнения помогают разделить режимы без анатомических утверждений.",
            "Timing separates control modes without anatomical claims.",
            "Уақыттық салыстыру анатомиялық тұжырым жасамай, басқару түрлерін ажыратады."
          ]
        ],
        [
          "location",
          [
            "Источник доказан на уровне отдельных клеток",
            "The source is proved at single-cell level",
            "Көз жеке жасуша деңгейінде дәлелденді"
          ],
          [
            "Клеточных записей нет.",
            "There are no cellular recordings.",
            "Жасушалық жазбалар жоқ."
          ],
          [
            "Силовые кривые не локализуют нейроны.",
            "Force traces cannot localize neurons.",
            "Күш қисықтары нейрондардың орнын анықтамайды."
          ]
        ],
        [
          "awareness",
          [
            "Измерено осознанное ожидание",
            "Conscious expectation was measured",
            "Саналы күту өлшенген"
          ],
          [
            "Самоотчёт об ожидании не собирали.",
            "No subjective report was collected.",
            "Субъективті есеп жиналған жоқ."
          ],
          [
            "Подготовка не обязательно означает осознанное предвосхищение.",
            "Preparation need not be conscious anticipation.",
            "Дайындық міндетті түрде саналы болжауды білдірмейді."
          ]
        ]
      ]
    ]
  ]
};
export function m11R31(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m11R31Id,moduleId:11,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Участник симуляции","Simulation participant","Симуляция қатысушысы"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."]),
    provenance:{kind:"simulation",citations:[{"title":"Flanagan & Wing (1997). The Role of Internal Models in Motion Planning and Control.","href":"https://pubmed.ncbi.nlm.nih.gov/9006993/"}],documented:[],adaptationNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/11/cases?lang="+language,title:L(["Задачи модуля 11","Module 11 cases","11-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-11-"+m11R31Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
