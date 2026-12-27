import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m12R33Id = "reward-expectation-trace-r33";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Одна награда, разные записи",
    "One reward, different traces",
    "Бір сыйақы, әртүрлі жазба"
  ],
  "intro": [
    "В учебном сценарии сравните виртуальный сигнал при нескольких исходах одной задачи.",
    "In this teaching scenario, compare a virtual signal across outcomes of one task.",
    "Оқу үлгісінде бір тапсырманың бірнеше нәтижесіндегі виртуалды сигналды салыстырыңыз."
  ],
  "summary": [
    "Фазовый сигнал модели сравнивает полученный исход с ожидаемым во времени; это не измерение удовольствия или уровня дофамина у человека.",
    "The model’s phasic signal compares actual and expected outcomes in time; it is not a measure of human pleasure or dopamine concentration.",
    "Модельдің фазалық сигналы нақты және күтілген нәтижені уақыт бойынша салыстырады; бұл адам рахатын не дофамин концентрациясын өлшемейді."
  ],
  "facts": [
    [
      "В учебной модели цветной знак предшествует одному жетону; после повторений знак предсказывает его появление.",
      "In the model, a colored cue precedes one token; after repetition, the cue predicts its delivery.",
      "Модельде түсті белгі бір жетонның алдында беріледі; қайталаудан кейін белгі оның берілуін болжайды."
    ],
    [
      "Тот же жетон в ожидаемый момент даёт 0 усл. ед. отклонения сигнала, без предварительной подсказки — +4 усл. ед.",
      "The same token gives 0 a.u. of signal change when expected, and +4 a.u. without an advance cue.",
      "Сол жетон күтілген сәтте сигналды 0 шартты бірлікке, алдын ала белгісіз +4 шартты бірлікке өзгертеді."
    ],
    [
      "Если ожидаемый жетон не появляется, виртуальный сигнал в ожидаемый момент отклоняется от исходного уровня на −3 усл. ед..",
      "If the expected token is omitted, the virtual signal at the expected time is −3 a.u. relative to baseline.",
      "Күтілген жетон берілмесе, күтілген сәттегі виртуалды сигнал бастапқы деңгейге қатысты −3 шартты бірлік болады."
    ],
    [
      "При неожиданной задержке сигнал модели сначала снижается в привычный момент, а затем возрастает при фактическом получении жетона.",
      "With an unexpected delay, the modeled signal first drops at the usual time, then rises at actual delivery.",
      "Күтпеген кідірісте модель сигналы алдымен әдеттегі мезетте төмендеп, жетон нақты берілгенде жоғарылайды."
    ],
    [
      "Если знак заранее надёжно указывает именно на позднюю выдачу, в модели в привычный ранний момент снижения нет.",
      "If the cue reliably predicts late delivery instead, the model shows no dip at the usual early time.",
      "Белгі кешірек берілетінін сенімді болжаса, модельде әдеттегі ерте мезетте төмендеу болмайды."
    ],
    [
      "Числа и жетоны вымышлены. Источник описывает активность части дофаминовых нейронов макак, а здесь показан только виртуальный сигнал.",
      "The values and tokens are fictional. The source describes activity in sampled macaque dopamine neurons; this is a virtual readout only.",
      "Сандар мен жетондар ойдан шығарылған. Дереккөз макакалардың зерттелген дофаминдік нейрондарының белсенділігін сипаттайды; мұндағы сигнал тек виртуалды."
    ]
  ],
  "steps": [
    [
      "cue",
      [
        "До результата",
        "Before the outcome",
        "Нәтижеге дейін"
      ],
      0,
      [
        "Что означает повторяемая связь?",
        "What does the repeated pairing mean?",
        "Қайталанатын байланыс нені білдіреді?"
      ],
      [
        "Сигнал становится предиктором, хотя физически не является наградой.",
        "A cue becomes predictive without itself being the reward.",
        "Белгі сыйақы болмаса да, оны болжауға мүмкіндік береді."
      ],
      2,
      [
        [
          "reward",
          [
            "Сам знак и есть жетон",
            "The cue itself is the token",
            "Белгінің өзі жетон"
          ],
          [
            "Жетон появляется позже знака.",
            "The token comes after the cue.",
            "Жетон белгіден кейін беріледі."
          ],
          [
            "Предсказатель отличается от предсказываемого события.",
            "A predictor is distinct from the event it predicts.",
            "Болжаушы белгі өзі болжайтын оқиғадан бөлек."
          ]
        ],
        [
          "surprise",
          [
            "Знак делает награду неожиданной",
            "The cue makes reward surprising",
            "Белгі сыйақыны күтпеген етеді"
          ],
          [
            "Знак многократно предшествует жетону.",
            "The cue repeatedly precedes the token.",
            "Белгі жетонның алдында бірнеше рет берілді."
          ],
          [
            "Стабильная связь повышает ожидаемость исхода.",
            "A reliable pairing increases predictability.",
            "Тұрақты байланыс нәтижені неғұрлым болжамды етеді."
          ]
        ],
        [
          "predict",
          [
            "Знак позволяет ожидать награду",
            "The cue supports reward expectation",
            "Белгі сыйақыны күтуге мүмкіндік береді"
          ],
          0,
          [
            "Прогноз можно менять, не меняя сам жетон.",
            "Expectation can change without changing the token.",
            "Жетон өзгермей-ақ күту өзгеруі мүмкін."
          ]
        ]
      ]
    ],
    [
      "outcome",
      [
        "Тот же результат",
        "The same outcome",
        "Бірдей нәтиже"
      ],
      1,
      [
        "Какая переменная объясняет контраст?",
        "Which variable explains the contrast?",
        "Айырмашылықты қай айнымалы түсіндіреді?"
      ],
      [
        "Один физический исход вызывает разный модельный сигнал в зависимости от его предсказуемости.",
        "The same outcome can produce different modeled signals depending on predictability.",
        "Бірдей нәтиже болжамдылығына қарай әртүрлі модельдік сигнал береді."
      ],
      1,
      [
        [
          "amount",
          [
            "Так как жетонов было разное число",
            "Different numbers of tokens explain it",
            "Жетон саны әртүрлі болғандықтан"
          ],
          [
            "В обоих случаях был один жетон.",
            "Both trials deliver one token.",
            "Екі жағдайда да бір жетон беріледі."
          ],
          [
            "Количество не различает эти пробы.",
            "Amount does not distinguish the trials.",
            "Жетон саны сынақтарды ажыратпайды."
          ]
        ],
        [
          "expect",
          [
            "Ожидаемость исхода различалась",
            "The outcome differed in expectedness",
            "Нәтиженің күтілуі әртүрлі болды"
          ],
          1,
          [
            "Тот же жетон позволяет выделить роль ожидания в модели.",
            "Holding the token constant isolates the role of expectation in the model.",
            "Жетонды өзгертпеу модельдегі күтудің рөлін ажыратады."
          ]
        ],
        [
          "absence",
          [
            "Нулевой сигнал означает отсутствие жетона",
            "Zero signal means no token",
            "Нөлдік сигнал жетон берілмеді деген сөз"
          ],
          [
            "Жетон доставлен и при нуле.",
            "The token is delivered even at zero.",
            "Нөлдік сигналда да жетон беріледі."
          ],
          [
            "Ноль характеризует отклонение сигнала, а не доставку.",
            "Zero describes signal change, not delivery.",
            "Нөл жетонның берілуін емес, сигнал өзгерісін сипаттайды."
          ]
        ]
      ]
    ],
    [
      "omission",
      [
        "Пропуск",
        "Omission",
        "Берілмей қалуы"
      ],
      2,
      [
        "Как трактовать отрицательное значение?",
        "How should the negative value be read?",
        "Теріс мәнді қалай түсінуге болады?"
      ],
      [
        "Отрицательное отклонение указывает на исход хуже ожидаемого, не на отрицательную частоту импульсов.",
        "A negative change marks an outcome below expectation, not a negative firing rate.",
        "Теріс ауытқу нәтижені күтілгеннен төмен деп сипаттайды, импульс жиілігі теріс деген сөз емес."
      ],
      0,
      [
        [
          "below",
          [
            "Сигнал упал относительно фона",
            "The signal fell relative to baseline",
            "Сигнал бастапқы деңгейден төмендеді"
          ],
          2,
          [
            "Знак отклонения зависит от направления расхождения с ожиданием.",
            "The sign reflects which way the outcome differs from expectation.",
            "Таңба нәтиженің күтуден қай бағытта ауытқығанын көрсетеді."
          ]
        ],
        [
          "negative",
          [
            "Частота импульсов стала отрицательной",
            "The firing rate became negative",
            "Импульс жиілігі теріс болды"
          ],
          [
            "Модель показывает отклонение, не абсолютную частоту.",
            "The model shows change, not absolute firing rate.",
            "Модель абсолют жиілікті емес, өзгерісті көрсетеді."
          ],
          [
            "Уменьшение положительной частоты не превращает её в отрицательную.",
            "A decrease in firing does not make firing negative.",
            "Жиіліктің төмендеуі оны теріс сан етпейді."
          ]
        ],
        [
          "none",
          [
            "Из-за отсутствия исхода сигнал невозможен",
            "No outcome means no signal can occur",
            "Нәтиже болмаса, сигнал пайда болмайды"
          ],
          [
            "Падение отмечено без фактического жетона.",
            "The dip occurs without a delivered token.",
            "Төмендеу жетон берілмесе де болды."
          ],
          [
            "Модель сравнивает отсутствие с ожиданием.",
            "The model compares absence with expectation.",
            "Модель жоқ нәтижені күтумен салыстырады."
          ]
        ]
      ]
    ],
    [
      "delay",
      [
        "Поздний результат",
        "A late outcome",
        "Кеш нәтиже"
      ],
      3,
      [
        "Почему возникли два отклонения?",
        "Why were there two changes?",
        "Неге екі ауытқу пайда болды?"
      ],
      [
        "В привычный момент условие не выполнено; позже появляется непредвиденный для этого момента результат.",
        "The expected-time outcome is missing; delivery is then surprising at the later moment.",
        "Күтілген сәтте нәтиже жоқ; кейін сол мезетке болжанбаған жетон беріледі."
      ],
      1,
      [
        [
          "double",
          [
            "Выдано два жетона",
            "Two tokens were delivered",
            "Екі жетон берілді"
          ],
          [
            "Выдан один жетон, но позже.",
            "Only one token is delivered, later.",
            "Бір жетон ғана кеш берілді."
          ],
          [
            "Два отклонения не означают два физических исхода.",
            "Two deviations do not imply two physical outcomes.",
            "Екі ауытқу екі физикалық нәтиже деген сөз емес."
          ]
        ],
        [
          "time",
          [
            "Ошибка касается и времени",
            "The discrepancy also concerns timing",
            "Айырмашылық уақытқа да қатысты"
          ],
          3,
          [
            "Одинаковое итоговое количество не отменяет расхождения в отдельные моменты.",
            "The same total does not eliminate discrepancies at particular moments.",
            "Жалпы санның бірдей болуы жекелеген сәттердегі айырманы жоймайды."
          ]
        ],
        [
          "independent",
          [
            "Сигнал не зависит от времени",
            "The signal is independent of time",
            "Сигнал уақытқа тәуелсіз"
          ],
          [
            "Знаки отклонения различны в разные моменты.",
            "The deviations have opposite signs at different times.",
            "Әр мезеттегі ауытқулардың таңбасы қарама-қарсы."
          ],
          [
            "Модель оценивает исход в конкретное время.",
            "The model evaluates outcomes at specific times.",
            "Модель нәтижені нақты мезетте бағалайды."
          ]
        ]
      ]
    ],
    [
      "sign",
      [
        "Предсказанная задержка",
        "A predicted delay",
        "Болжанған кідіріс"
      ],
      4,
      [
        "Почему прежнее падение исчезло?",
        "Why did the previous dip disappear?",
        "Бұрынғы төмендеу неге жоғалды?"
      ],
      [
        "Если поздний исход ожидаем заранее, раннее отсутствие перестаёт нарушать прогноз.",
        "If later delivery is predicted, the early absence stops violating the prediction.",
        "Кеш берілетіні алдын ала болжанса, ерте мезеттегі жоқтық болжамға қайшы келмейді."
      ],
      2,
      [
        [
          "reward",
          [
            "Поздняя выдача отменена",
            "Late delivery was canceled",
            "Кеш беру тоқтатылды"
          ],
          [
            "Знак предсказывает позднюю выдачу.",
            "The cue predicts late delivery.",
            "Белгі кеш берілетінін болжайды."
          ],
          [
            "Описано изменение ожидания, не отмена награды.",
            "Expectation changed, not reward availability.",
            "Сыйақы жойылған жоқ, күту өзгерді."
          ]
        ],
        [
          "signal",
          [
            "Любой знак подавляет отклонения",
            "Any cue suppresses changes",
            "Кез келген белгі ауытқуды басады"
          ],
          [
            "Значимо содержание подсказки о времени.",
            "The cue carries information about timing.",
            "Белгі уақыт туралы ақпарат береді."
          ],
          [
            "Неспецифический знак не обязательно исправляет прогноз.",
            "An uninformative cue need not correct a prediction.",
            "Ақпарат бермейтін белгі болжамды түзете бермейді."
          ]
        ],
        [
          "update",
          [
            "Изменился прогноз момента",
            "The predicted timing changed",
            "Күтілетін мезет өзгерді"
          ],
          4,
          [
            "Отсутствие раннего жетона соответствует новому прогнозу.",
            "No early token fits the updated prediction.",
            "Ерте жетонның болмауы жаңарған болжамға сай."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Граница переноса",
        "What generalizes?",
        "Жалпылау шегі"
      ],
      5,
      [
        "Что можно перенести из примера?",
        "What can be carried over from this example?",
        "Осы мысалдан нені қолдануға болады?"
      ],
      [
        "Схема иллюстрирует фазовую ошибку предсказания, но не измеряет субъективный опыт и не описывает все дофаминовые клетки.",
        "The example illustrates phasic prediction error but neither measures subjective experience nor describes all dopamine cells.",
        "Мысал фазалық болжау қатесін көрсетеді, бірақ субъективті сезімді өлшемейді және барлық дофаминдік жасушаны сипаттамайды."
      ],
      0,
      [
        [
          "principle",
          [
            "Принцип сравнения исхода с ожиданием",
            "The principle of comparing outcome with expectation",
            "Нәтижені күтумен салыстыру қағидасы"
          ],
          5,
          [
            "На человека можно переносить учебный принцип, не модельные числа.",
            "The teaching principle, not the numerical values, is the transferable part.",
            "Модель сандары емес, оқу қағидасы қолданылуы мүмкін."
          ]
        ],
        [
          "dopamine",
          [
            "Величина дофамина конкретного человека",
            "A specific human’s dopamine concentration",
            "Нақты адамның дофамин концентрациясы"
          ],
          [
            "Единицы условные и не лабораторные.",
            "The units are arbitrary, not assay units.",
            "Бірліктер шартты, зертханалық емес."
          ],
          [
            "Виртуальное отклонение не равно концентрации вещества.",
            "A virtual change is not a substance concentration.",
            "Виртуалды ауытқу зат концентрациясына тең емес."
          ]
        ],
        [
          "pleasure",
          [
            "Числовая шкала удовольствия",
            "A numerical pleasure scale",
            "Рахаттың сандық шкаласы"
          ],
          [
            "Самоотчёта об удовольствии нет.",
            "No pleasure report was collected.",
            "Рахат туралы субъективті жауап жиналған жоқ."
          ],
          [
            "Ошибка прогноза и субъективное переживание не взаимозаменяемы.",
            "Prediction error and subjective experience are not interchangeable.",
            "Болжау қатесі мен субъективті сезім бірін-бірі алмастырмайды."
          ]
        ]
      ]
    ]
  ]
};
export function m12R33(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m12R33Id,moduleId:12,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Участник симуляции","Simulation participant","Симуляция қатысушысы"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."]),
    provenance:{kind:"simulation",citations:[{"title":"Hollerman & Schultz (1998). Dopamine neurons report an error in the temporal prediction of reward during learning.","href":"https://doi.org/10.1038/1124"}],documented:[],adaptationNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/12/cases?lang="+language,title:L(["Задачи модуля 12","Module 12 cases","12-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-12-"+m12R33Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
