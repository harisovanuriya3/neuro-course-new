import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m15R31Id = "thirst-and-avp-r31";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Две линии регуляции",
    "Two lines of regulation",
    "Реттелудің екі желісі"
  ],
  "intro": [
    "Сопоставьте ощущения и лабораторные записи одного человека.",
    "Compare one person’s reported sensation and laboratory records.",
    "Бір адамның сезімі мен зертханалық жазбаларын салыстырыңыз."
  ],
  "summary": [
    "Жажда и секреция вазопрессина — раздельные выходы обратной связи. Сохранная способность к секреции не доказывает нормальную чувствительность к осмоляльности.",
    "Thirst and vasopressin secretion are distinct feedback outputs. Preserved secretion capacity does not establish normal osmotic sensitivity.",
    "Шөлдеу мен вазопрессиннің бөлінуі — кері байланыстың бөлек жауаптары. Секрецияның сақталуы осмоляльдыққа қалыпты сезімталдықты дәлелдемейді."
  ],
  "facts": [
    [
      "В публикации описано ранее выявленное образование в области гипоталамуса.",
      "The report describes a previously identified lesion in the hypothalamic region.",
      "Жарияланымда гипоталамус аймағынан бұрын анықталған түзіліс сипатталған."
    ],
    [
      "Осмоляльность плазмы была повышена, но человек не ощущал жажды.",
      "Plasma osmolality was elevated, but the person did not feel thirsty.",
      "Плазма осмоляльдығы жоғары болғанымен, адам шөл сезбеді."
    ],
    [
      "В одном образце при осмоляльности сыворотки 308 мОсм/кг вазопрессин (AVP) составил 1,32 пг/мл (таблица 2).",
      "In one sample with serum osmolality of 308 mOsm/kg, vasopressin (AVP) was 1.32 pg/mL (Table 2).",
      "Сарысу осмоляльдығы 308 мОсм/кг болған бір үлгіде вазопрессин (AVP) 1,32 пг/мл болды (2-кесте)."
    ],
    [
      "В другой серии записей собственный AVP вырос выше 14,16 пг/мл без введения вазопрессина (таблица 2).",
      "In a separate series, endogenous AVP was above 14.16 pg/mL without administered vasopressin (Table 2).",
      "Басқа жазба сериясында сырттан вазопрессин берілмей-ақ эндогендік AVP 14,16 пг/мл-ден асты (2-кесте)."
    ],
    [
      "В той же серии осмоляльность мочи выросла при повышенном AVP (таблица 2).",
      "In that series, urine osmolality rose while AVP was elevated (Table 2).",
      "Сол серияда AVP жоғары болғанда несеп осмоляльдығы артты (2-кесте)."
    ],
    [
      "В серии одновременно менялись объёмные и осмотические показатели; авторы предположили вклад неосмотического сигнала.",
      "Volume-related and osmotic variables changed in the series; the authors proposed a non-osmotic contribution.",
      "Серияда көлемге қатысты және осмостық көрсеткіштер бірге өзгерді; авторлар осмостық емес сигналдың үлесін болжады."
    ]
  ],
  "steps": [
    [
      "context",
      [
        "Где был очаг",
        "Where was the lesion?",
        "Ошақ қайда болды"
      ],
      0,
      [
        "Какую роль эта находка играет в разборе?",
        "What role does this finding play?",
        "Бұл анықтама талдауда қандай рөл атқарады?"
      ],
      [
        "Гипоталамус участвует в гомеостатическом ответе, но снимок не измеряет отдельные выходы.",
        "The hypothalamus contributes to homeostatic responses, but imaging does not measure individual outputs.",
        "Гипоталамус гомеостаздық жауапқа қатысады, бірақ сурет жеке жауаптарды өлшемейді."
      ],
      2,
      [
        [
          "complete",
          [
            "Доказывает полную утрату всех функций",
            "It proves all functions are lost",
            "Ол барлық қызметтің жоғалғанын дәлелдейді"
          ],
          [
            "Описана анатомическая область.",
            "An anatomical region is described.",
            "Анатомиялық аймақ сипатталған."
          ],
          [
            "По локализации нельзя измерить остаточную функцию.",
            "Location cannot quantify residual function.",
            "Орналасуына қарап сақталған қызметті өлшеу мүмкін емес."
          ]
        ],
        [
          "renal",
          [
            "Указывает на первичное поражение почки",
            "It locates a primary kidney lesion",
            "Ол бастапқы бүйрек зақымын көрсетеді"
          ],
          [
            "Находка относится к мозгу.",
            "The finding concerns the brain.",
            "Табылған өзгеріс миға қатысты."
          ],
          [
            "Почечный ответ требует отдельных данных.",
            "Renal response requires separate evidence.",
            "Бүйрек жауабын бағалау үшін бөлек дерек керек."
          ]
        ],
        [
          "candidate",
          [
            "Задаёт область для сопоставления с функцией",
            "It identifies a region to relate to function",
            "Қызметпен салыстыратын аймақты көрсетеді"
          ],
          0,
          [
            "Измерения жажды и гормона нужны отдельно от анатомии.",
            "Thirst and hormone data are separate from anatomy.",
            "Шөлдеу мен гормон деректері анатомиядан бөлек бағаланады."
          ]
        ]
      ]
    ],
    [
      "thirst",
      [
        "Ощущение и кровь",
        "Sensation and blood",
        "Сезім және қан"
      ],
      1,
      [
        "Какое звено явно разошлось с ожидаемым ответом?",
        "Which link clearly diverged from the expected response?",
        "Қай буын күтілетін жауапқа сай келмеді?"
      ],
      [
        "Обычно повышенная осмоляльность стимулирует жажду; здесь этого субъективного ответа не было.",
        "Elevated osmolality normally evokes thirst; that subjective response was absent here.",
        "Жоғары осмоляльдық әдетте шөл сезімін тудырады; мұнда ол байқалмады."
      ],
      1,
      [
        [
          "low",
          [
            "Осмотического сигнала не было",
            "There was no osmotic signal",
            "Осмостық сигнал болмады"
          ],
          [
            "Лабораторный показатель был повышен.",
            "The laboratory measure was elevated.",
            "Зертханалық көрсеткіш жоғары болды."
          ],
          [
            "Отсутствие ощущения не означает отсутствие физического сигнала.",
            "Absence of sensation does not mean absence of the physical signal.",
            "Сезімнің болмауы физикалық сигнал жоқ деген сөз емес."
          ]
        ],
        [
          "perception",
          [
            "Жажда не возникла вопреки стимулу",
            "Thirst failed to emerge despite the stimulus",
            "Стимул болса да, шөлдеу пайда болмады"
          ],
          1,
          [
            "Уровень стимула и субъективная реакция не совпали.",
            "Stimulus and subjective response did not match.",
            "Стимул деңгейі мен субъективті жауап сәйкес келмеді."
          ]
        ],
        [
          "avp",
          [
            "Доказана нулевая секреция AVP",
            "Zero AVP secretion is proved",
            "AVP секрециясы нөл екені дәлелденді"
          ],
          [
            "На этом шаге AVP не приведён.",
            "This record gives no AVP measurement.",
            "Бұл қадамда AVP өлшемі берілмеген."
          ],
          [
            "Жажда не заменяет анализ гормона.",
            "Thirst does not substitute for a hormone assay.",
            "Шөл сезімі гормон талдауын алмастырмайды."
          ]
        ]
      ]
    ],
    [
      "sample",
      [
        "Пара значений",
        "A pair of values",
        "Мәндер жұбы"
      ],
      2,
      [
        "Как читать AVP в том же образце?",
        "How should AVP in the same sample be read?",
        "Сол үлгідегі AVP-ны қалай түсінуге болады?"
      ],
      [
        "Значение в общем референсе не равно адекватному гормональному ответу при выраженном стимуле.",
        "A value in the general reference interval is not necessarily adequate under a strong stimulus.",
        "Жалпы референстік аралықтағы мән күшті стимулға жеткілікті жауап бола бермейді."
      ],
      0,
      [
        [
          "relative",
          [
            "Сравнить с силой осмотического стимула",
            "Compare it with the strength of the osmotic stimulus",
            "Осмостық стимулдың күшімен салыстыру"
          ],
          2,
          [
            "Гормональный ответ нужно оценивать в паре с осмоляльностью.",
            "Hormone response should be interpreted alongside osmolality.",
            "Гормондық жауап осмоляльдықпен бірге бағалануы керек."
          ]
        ],
        [
          "optimal",
          [
            "Любое референсное значение адекватно",
            "Any in-range value is adequate",
            "Аралықтағы кез келген мән жеткілікті"
          ],
          [
            "Повышенная осмоляльность задаёт контекст.",
            "Elevated osmolality provides the context.",
            "Жоғары осмоляльдық мәнмәтінді анықтайды."
          ],
          [
            "Референс не описывает ожидаемую реакцию на каждый уровень стимула.",
            "A reference interval does not specify the expected response to each stimulus level.",
            "Референстік аралық стимулдың әр деңгейіне күтілетін жауапты сипаттамайды."
          ]
        ],
        [
          "zero",
          [
            "Секреция равна нулю",
            "Secretion is zero",
            "Секреция нөлге тең"
          ],
          [
            "Гормон измерен выше нуля.",
            "The measured hormone was above zero.",
            "Өлшенген гормон нөлден жоғары болды."
          ],
          [
            "Ослабленная реакция отличается от абсолютного отсутствия гормона.",
            "A blunted response is not absolute hormone absence.",
            "Әлсіреген жауап гормонның толық болмауымен тең емес."
          ]
        ]
      ]
    ],
    [
      "rise",
      [
        "Другая серия измерений",
        "A second set of readings",
        "Өлшемдердің басқа сериясы"
      ],
      3,
      [
        "Что остаётся возможным у этого человека?",
        "What remained possible in this person?",
        "Бұл адамда қандай қабілет сақталған?"
      ],
      [
        "Рост собственного AVP показывает сохранность хотя бы части секреторной способности.",
        "A rise in endogenous AVP shows that some secretory capacity remains.",
        "Эндогендік AVP көтерілуі секреция қабілетінің кемінде бір бөлігі сақталғанын көрсетеді."
      ],
      2,
      [
        [
          "external",
          [
            "Рост обеспечен введённым гормоном",
            "Administered hormone explains the rise",
            "Көтерілу сырттан берілген гормонға байланысты"
          ],
          [
            "Вазопрессин извне не вводился.",
            "Vasopressin was not administered.",
            "Вазопрессин сырттан берілмеген."
          ],
          [
            "Повышение нельзя объяснить дозой извне.",
            "An external dose cannot account for this rise.",
            "Көтерілу сыртқы мөлшермен түсіндірілмейді."
          ]
        ],
        [
          "fixed",
          [
            "Концентрация не менялась",
            "Concentration did not change",
            "Концентрация өзгерген жоқ"
          ],
          [
            "Зафиксировано более высокое значение.",
            "A higher value was recorded.",
            "Жоғарырақ мән тіркелді."
          ],
          [
            "Разные показания исключают неизменность во всех условиях.",
            "Different readings rule out a fixed value across conditions.",
            "Өзге мәндер барлық жағдайда өзгермейді дегенді теріске шығарады."
          ]
        ],
        [
          "reserve",
          [
            "Способность выделять AVP сохранена",
            "Capacity to secrete AVP remains",
            "AVP бөлу қабілеті сақталған"
          ],
          3,
          [
            "Это свидетельствует о резервной реакции, а не о нормальной осмочувствительности.",
            "This shows a response capacity, not normal osmotic sensitivity.",
            "Бұл жауап беру қабілетін көрсетеді, қалыпты осмостық сезімталдықты емес."
          ]
        ]
      ]
    ],
    [
      "urine",
      [
        "Ответ мочи",
        "Urine response",
        "Несеп жауабы"
      ],
      4,
      [
        "Что показывает этот второй выход?",
        "What does this second output show?",
        "Бұл екінші жауап нені көрсетеді?"
      ],
      [
        "Рост осмоляльности мочи согласуется с сохранной способностью концентрировать её при повышенном AVP.",
        "Higher urine osmolality is consistent with retained concentrating capacity during elevated AVP.",
        "Несеп осмоляльдығының өсуі AVP жоғары кезде несепті қоюландыру қабілетінің сақталғанына сәйкес."
      ],
      1,
      [
        [
          "resistant",
          [
            "Концентрация невозможна",
            "Concentration is impossible",
            "Несепті қоюландыру мүмкін емес"
          ],
          [
            "Моча стала более концентрированной.",
            "Urine became more concentrated.",
            "Несептің концентрациясы артты."
          ],
          [
            "Наблюдение не поддерживает полной утраты этой способности.",
            "The observation argues against total loss of this capacity.",
            "Бақылау бұл қабілеттің толық жоғалуын қолдамайды."
          ]
        ],
        [
          "renal",
          [
            "Способность концентрировать мочу сохранена",
            "Urine-concentrating capacity remains",
            "Несепті қоюландыру қабілеті сақталған"
          ],
          4,
          [
            "Изменение мочи показывает выход эффектора, отдельно от ощущения жажды.",
            "Urine change shows an effector output separate from thirst.",
            "Несептің өзгерісі шөл сезімінен бөлек эффектор жауабын көрсетеді."
          ]
        ],
        [
          "thirst",
          [
            "Анализ мочи доказывает возврат жажды",
            "Urine proves thirst returned",
            "Несеп талдауы шөлдің қайтқанын дәлелдейді"
          ],
          [
            "Осмоляльность измеряет концентрацию мочи.",
            "Osmolality measures urine concentration.",
            "Осмоляльдық несеп концентрациясын өлшейді."
          ],
          [
            "Почечная реакция не сообщает о субъективном ощущении.",
            "A renal response does not measure a conscious sensation.",
            "Бүйрек жауабы субъективті сезімді өлшемейді."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Какой вход сработал?",
        "Which input contributed?",
        "Қай кіріс әсер етті?"
      ],
      5,
      [
        "Можно ли выделить точный вход по этой серии?",
        "Does the series isolate the exact input?",
        "Бұл серия нақты кірісті даралай ма?"
      ],
      [
        "Возможна неосмотическая реакция, но вклад каждого изменявшегося фактора отдельно не измерен.",
        "A non-osmotic response is plausible, but each changing factor was not measured independently.",
        "Осмостық емес жауап болуы ықтимал, бірақ әр өзгерген фактордың әсері жеке өлшенбеген."
      ],
      0,
      [
        [
          "mixed",
          [
            "Нет, вклад факторов не разделён",
            "No, contributions were not isolated",
            "Жоқ, факторлардың үлесі бөлінбеген"
          ],
          5,
          [
            "Секреторный резерв подтверждён лучше, чем точный путь его активации.",
            "Secretory capacity is better established than the exact route that activated it.",
            "Секреция қабілеті оны іске қосқан нақты жолға қарағанда жақсырақ дәлелденген."
          ]
        ],
        [
          "volume",
          [
            "Доказан вклад только объёма",
            "Volume alone was proved causal",
            "Себеп тек көлем екені дәлелденді"
          ],
          [
            "Осмотические показатели тоже менялись.",
            "Osmotic measures also changed.",
            "Осмостық көрсеткіштер де өзгерді."
          ],
          [
            "Для изоляции объёмного сигнала нужны независимые сравнения.",
            "Isolating volume signals requires independent contrasts.",
            "Көлем сигналын даралау үшін тәуелсіз салыстырулар қажет."
          ]
        ],
        [
          "normal",
          [
            "Вся осморегуляция доказанно нормальна",
            "All osmoregulation is proven normal",
            "Барлық осмореттелу қалыпты екені дәлелденді"
          ],
          [
            "Ранее отмечено расхождение жажды с осмоляльностью.",
            "Earlier, thirst and osmolality diverged.",
            "Бұрын шөл сезімі мен осмоляльдық сәйкес келмеді."
          ],
          [
            "Способность ответить не доказывает нормальную чувствительность.",
            "Capacity to respond does not establish normal sensitivity.",
            "Жауап беру қабілеті қалыпты сезімталдықты дәлелдемейді."
          ]
        ]
      ]
    ]
  ]
};
export function m15R31(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m15R31Id,moduleId:15,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Kang et al. (2001). Hypodipsic Hypernatremia with Intact AVP Response to Non-Osmotic Stimuli.","href":"https://doi.org/10.3346/jkms.2001.16.5.677"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/15/cases?lang="+language,title:L(["Задачи модуля 15","Module 15 cases","15-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-15-"+m15R31Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
