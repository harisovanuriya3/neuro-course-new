import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m15R34Id = "spontaneous-temperature-episodes-r34";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Температура в нескольких записях",
    "Temperature across several records",
    "Бірнеше жазбадағы температура"
  ],
  "intro": [
    "Сопоставьте измерения и признаки в разные периоды у одного человека.",
    "Compare measurements and signs across different periods in one person.",
    "Бір адамның әр кезеңдегі өлшемдері мен белгілерін салыстырыңыз."
  ],
  "summary": [
    "Повторное снижение периферической температуры указывает на эпизодический фенотип, но не измеряет центральную температуру, баланс тепла или гипоталамический порог.",
    "Recurrent drops in peripheral temperature define an episodic pattern but do not measure core temperature, heat balance, or a hypothalamic threshold.",
    "Шеткі температураның қайталама төмендеуі эпизодтық үлгіні көрсетеді, бірақ ішкі температураны, жылу теңгерімін не гипоталамус табалдырығын өлшемейді."
  ],
  "facts": [
    [
      "В одном опубликованном наблюдении отмечены повторные эпизоды низкой температуры и спутанности. Явной сезонной или суточной закономерности не описали.",
      "The report describes recurrent episodes of low temperature and confusion without a reported seasonal or daily pattern.",
      "Есепте төмен температура мен сана шатасуының қайталанған эпизодтары сипатталды; айқын маусымдық не тәуліктік заңдылық байқалмаған."
    ],
    [
      "При пяти поступлениях периферическая температура была 30–34 °C; при эпизодах отмечалась спутанность сознания.",
      "Across five admissions, peripheral temperature ranged from 30 to 34 °C; confusion accompanied the episodes.",
      "Бес рет ауруханаға түскенде шеткі температура 30–34 °C болды; эпизодтарда сана шатасуы байқалды."
    ],
    [
      "Гипергидроз при эпизодах не отмечен.",
      "Excessive sweating was not noted during episodes.",
      "Эпизодтар кезінде шамадан тыс терлеу байқалмаған."
    ],
    [
      "Симптомы проходили в течение 3–5 дней; между эпизодами человек возвращался к своему обычному функционированию.",
      "The episodes resolved within 3–5 days; between episodes the person returned to their usual functioning.",
      "Белгілер 3–5 күн ішінде басылып, эпизодтар арасында адам әдеттегі қалпына оралған."
    ],
    [
      "Исследованные функции передней доли гипофиза, щитовидной железы и коры надпочечников были нормальными как исходно, так и в эпизодах; стандартные автономные пробы также без отклонений.",
      "Tested anterior pituitary, thyroid and adrenal cortical function was normal at baseline and during events; routine autonomic tests were unremarkable.",
      "Алдыңғы гипофиз, қалқанша без және бүйрекүсті безі қыртысының тексерілген қызметі бастапқыда да, эпизод кезінде де қалыпты; әдеттегі автономдық сынақтарда ауытқу болмаған."
    ],
    [
      "Повторная МРТ не выявила структурных изменений гипоталамуса, гипофиза или мозолистого тела; авторы обсуждали центральное нарушение регуляции как объяснение.",
      "Repeated MRI did not show structural abnormalities in the hypothalamus, pituitary, or corpus callosum; the authors discussed altered central regulation as an explanation.",
      "Қайталанған МРТ гипоталамус, гипофиз не сүйелді денеде құрылымдық ауытқу көрсетпеді; авторлар орталық реттелу бұзылысын ықтимал түсініктеме ретінде талқылады."
    ]
  ],
  "steps": [
    [
      "pattern",
      [
        "Время эпизодов",
        "Timing of episodes",
        "Эпизодтардың уақыты"
      ],
      0,
      [
        "Что можно сказать о ритме?",
        "What can be said about periodicity?",
        "Ырғақ туралы не айтуға болады?"
      ],
      [
        "Повторяемость события отличается от доказанного суточного или сезонного ритма.",
        "Recurrence differs from evidence of a daily or seasonal rhythm.",
        "Қайталану дәлелденген тәуліктік не маусымдық ырғақпен тең емес."
      ],
      1,
      [
        [
          "night",
          [
            "Был фиксированный ночной ритм",
            "There was a fixed nightly rhythm",
            "Тұрақты түнгі ырғақ болды"
          ],
          [
            "Ночного расписания в записи нет.",
            "No nightly timing pattern was reported.",
            "Жазбада түнгі тұрақты үлгі көрсетілмеген."
          ],
          [
            "Повторение в течение наблюдения не доказывает одну фазу суток.",
            "Recurrence does not establish a fixed daily phase.",
            "Қайталану тәуліктің бір ғана фазасын дәлелдемейді."
          ]
        ],
        [
          "recur",
          [
            "Эпизоды повторялись без выявленного ритма",
            "Episodes recurred without an identified rhythm",
            "Эпизодтар ырғақ анықталмай қайталанды"
          ],
          0,
          [
            "Не следует приписывать повторению период, который не измерен.",
            "Do not assign a period that was not demonstrated.",
            "Көрсетілмеген кезеңді қайталануға телуге болмайды."
          ]
        ],
        [
          "constant",
          [
            "Температура постоянно оставалась низкой",
            "Temperature was continuously low",
            "Температура үнемі төмен болды"
          ],
          [
            "Описаны отдельные эпизоды.",
            "Separate episodes were described.",
            "Бөлек эпизодтар сипатталған."
          ],
          [
            "Приступообразное течение отличается от постоянного состояния.",
            "Episodes differ from a continuous state.",
            "Эпизодтық ағым тұрақты күйден өзгеше."
          ]
        ]
      ]
    ],
    [
      "episode",
      [
        "Что значат 30–34 °C?",
        "What does 30–34 °C mean?",
        "30–34 °C нені білдіреді?"
      ],
      1,
      [
        "Как точно подписать этот диапазон?",
        "How should the range be labeled?",
        "Бұл ауқымды қалай дәл белгілеу керек?"
      ],
      [
        "Периферическое измерение не даёт напрямую температуры глубоких тканей или порога обратной связи.",
        "Peripheral readings do not directly provide deep-body temperature or a feedback threshold.",
        "Шеткі өлшем дененің ішкі температурасын немесе кері байланыс табалдырығын тікелей бермейді."
      ],
      2,
      [
        [
          "core",
          [
            "Строго измеренная внутренняя температура",
            "Directly measured core temperature",
            "Тікелей өлшенген ішкі температура"
          ],
          [
            "Авторы назвали измерение периферическим.",
            "The authors label the measurement peripheral.",
            "Авторлар өлшемді шеткі деп атаған."
          ],
          [
            "Значение нельзя выдавать за прямую центральную термометрию.",
            "It should not be reported as direct core thermometry.",
            "Оны ішкі температураның тікелей өлшемі деуге болмайды."
          ]
        ],
        [
          "setpoint",
          [
            "Измеренный порог гипоталамуса",
            "Measured hypothalamic threshold",
            "Өлшенген гипоталамус табалдырығы"
          ],
          [
            "Регистрировалась температура тела, а не порог.",
            "Temperature was recorded, not a threshold.",
            "Табалдырық емес, температура тіркелген."
          ],
          [
            "Низкое число не определяет целевую точку регулирования.",
            "A low reading does not identify a regulatory target.",
            "Төмен мән реттелудің мақсатты нүктесін анықтамайды."
          ]
        ],
        [
          "peripheral",
          [
            "Периферические значения при поступлениях",
            "Peripheral readings at admission",
            "Ауруханаға түскендегі шеткі өлшемдер"
          ],
          1,
          [
            "Указание места измерения предотвращает ложную точность.",
            "Specifying the measurement site prevents false precision.",
            "Өлшеу орнын көрсету жалған дәлдіктен сақтайды."
          ]
        ]
      ]
    ],
    [
      "sweat",
      [
        "Отмеченные признаки",
        "Reported signs",
        "Сипатталған белгілер"
      ],
      2,
      [
        "Что эта запись говорит о потере тепла через испарение?",
        "What does this say about evaporative heat loss?",
        "Бұл жазба булану арқылы жылу жоғалту туралы не айтады?"
      ],
      [
        "Без измерения испарения по одному отсутствию замеченного гипергидроза нельзя вычислить потерю тепла.",
        "Without measuring evaporation, unreported excessive sweating cannot quantify heat loss.",
        "Булану өлшенбесе, айқын терлеудің байқалмауы жылу жоғалуын есептеуге жеткіліксіз."
      ],
      0,
      [
        [
          "unknown",
          [
            "Количество теплопотерь не оценено",
            "The amount of heat loss was not assessed",
            "Жылу жоғалту мөлшері бағаланбаған"
          ],
          2,
          [
            "Признак и поток тепла — разные величины.",
            "A clinical sign and heat flux are different measures.",
            "Клиникалық белгі мен жылу ағыны бөлек шамалар."
          ]
        ],
        [
          "more",
          [
            "Доказано усиленное испарение",
            "Increased evaporation is established",
            "Буланудың күшейгені дәлелденген"
          ],
          [
            "Усиленное потоотделение не отмечено.",
            "Excessive sweating was not noted.",
            "Күшейген терлеу байқалмаған."
          ],
          [
            "Нет данных о влажности, испарении или потоке тепла.",
            "Humidity, evaporation and heat flux were not quantified here.",
            "Мұнда ылғалдылық, булану және жылу ағыны санмен бағаланбады."
          ]
        ],
        [
          "zero",
          [
            "Все способы потери тепла отсутствовали",
            "All heat loss was absent",
            "Жылу жоғалтудың барлық жолы болмады"
          ],
          [
            "Запись касается только заметного гипергидроза.",
            "The note concerns visible excessive sweating only.",
            "Бұл жазба тек айқын шамадан тыс терлеуге қатысты."
          ],
          [
            "Потери тепла возможны и другими путями.",
            "Heat can be lost through other routes.",
            "Жылу басқа жолдармен де жоғалуы мүмкін."
          ]
        ]
      ]
    ],
    [
      "between",
      [
        "Между эпизодами",
        "Between episodes",
        "Эпизодтар арасында"
      ],
      3,
      [
        "На что указывает возврат к обычному состоянию?",
        "What does a return to usual functioning indicate?",
        "Әдеттегі күйге оралу нені көрсетеді?"
      ],
      [
        "Клиническая способность между эпизодами сохранна, но природа повторного сбоя остаётся открытой.",
        "Usual functioning returns between episodes, but the recurrent disruption is not explained by that alone.",
        "Эпизодтар арасында әдеттегі қызмет қалпына келеді, бірақ қайталанған бұзылыстың себебі ашық қалады."
      ],
      2,
      [
        [
          "irreversible",
          [
            "Дефицит полностью необратим",
            "The deficit is fully irreversible",
            "Бұзылыс толық қайтымсыз"
          ],
          [
            "Симптомы проходили.",
            "The symptoms resolved.",
            "Белгілер басылған."
          ],
          [
            "Описана временная смена, а не непрерывная потеря функции.",
            "The record shows temporary change, not continuous functional loss.",
            "Жазба үздіксіз жоғалтуды емес, уақытша өзгерісті көрсетеді."
          ]
        ],
        [
          "guarantee",
          [
            "Рецидив больше невозможен",
            "Recurrence is no longer possible",
            "Қайталану енді мүмкін емес"
          ],
          [
            "Повторения происходили после восстановления.",
            "Episodes recurred after recovery.",
            "Белгілер қалпына келгеннен кейін де қайталанған."
          ],
          [
            "Временная нормализация не гарантирует отсутствия будущих эпизодов.",
            "Temporary recovery does not rule out future episodes.",
            "Уақытша қалпына келу келесі эпизодтарды жоққа шығармайды."
          ]
        ],
        [
          "episodic",
          [
            "Расстройство имело эпизодический характер",
            "The impairment was episodic",
            "Бұзылыс эпизодтық болған"
          ],
          3,
          [
            "Такой ход описывает временную структуру, но не конкретный механизм.",
            "This describes the temporal pattern without identifying a specific mechanism.",
            "Бұл уақыттық үлгіні сипаттайды, нақты механизмді анықтамайды."
          ]
        ]
      ]
    ],
    [
      "alternative",
      [
        "Данные о других системах",
        "Evidence from other systems",
        "Басқа жүйелер деректері"
      ],
      4,
      [
        "Как правильно ограничить вывод?",
        "How should the inference be bounded?",
        "Қорытындыны қалай дұрыс шектеу керек?"
      ],
      [
        "Нормальные результаты снижают поддержку некоторых альтернатив, но относятся только к исследованным функциям.",
        "Normal results weaken some alternatives but apply only to tested functions.",
        "Қалыпты нәтиже кей балама болжамдарды әлсіретеді, бірақ тек тексерілген қызметтерге қатысты."
      ],
      1,
      [
        [
          "prove",
          [
            "Доказан недостаток тиреоидных гормонов",
            "Thyroid hormone deficiency was established",
            "Қалқанша без гормондарының тапшылығы дәлелденді"
          ],
          [
            "Проверенная тиреоидная функция была нормальной.",
            "Measured thyroid function was normal.",
            "Тексерілген қалқанша без қызметі қалыпты."
          ],
          [
            "Этот отчёт не показывает недостаточность как установленную причину эпизодов.",
            "This report does not establish deficiency as the cause of episodes.",
            "Есеп тапшылық эпизодтардың дәлелденген себебі екенін көрсетпейді."
          ]
        ],
        [
          "limit",
          [
            "Эти пробы не выявили объясняющего нарушения",
            "These tests did not identify an explanatory deficit",
            "Бұл сынақтар түсіндіретін бұзылысты анықтамады"
          ],
          4,
          [
            "Проверенные системы и возможные ненаблюдавшиеся процессы надо различать.",
            "Tested systems should be distinguished from unobserved processes.",
            "Тексерілген жүйелерді бақыланбаған үдерістерден ажырату керек."
          ]
        ],
        [
          "all",
          [
            "Исключены все возможные системные причины",
            "Every systemic cause has been excluded",
            "Барлық жүйелік себеп жоққа шығарылды"
          ],
          [
            "Проверено несколько конкретных функций.",
            "Several specific functions were tested.",
            "Бірнеше нақты қызмет тексерілген."
          ],
          [
            "Результаты конкретных тестов нельзя переносить на все возможные причины.",
            "Specific results cannot exclude every possible cause.",
            "Нақты сынақ барлық ықтимал себепті жоққа шығара алмайды."
          ]
        ]
      ]
    ],
    [
      "image",
      [
        "Снимок и функция",
        "Imaging and function",
        "Сурет және қызмет"
      ],
      5,
      [
        "Можно ли по МРТ решить вопрос о центральной регуляции?",
        "Does MRI settle whether central regulation is altered?",
        "МРТ орталық реттелу жайын толық анықтай ма?"
      ],
      [
        "Структурная МРТ не измеряет динамику регуляции, поэтому центральный механизм остаётся возможным, но не доказанным.",
        "Structural MRI does not measure regulatory dynamics, so a central mechanism remains plausible but unproved.",
        "Құрылымдық МРТ реттелу динамикасын өлшемейді; орталық механизм ықтимал, бірақ дәлелденген жоқ."
      ],
      0,
      [
        [
          "possible",
          [
            "Механизм возможен без видимого повреждения",
            "A mechanism is possible without a visible lesion",
            "Механизм көрінетін зақымсыз да болуы мүмкін"
          ],
          5,
          [
            "Нужны отдельные функциональные данные, чтобы выделить механизм.",
            "Separate functional evidence is needed to isolate the mechanism.",
            "Механизмді даралау үшін бөлек қызметтік дерек қажет."
          ]
        ],
        [
          "absent",
          [
            "Отсутствие очага доказывает норму регуляции",
            "No lesion proves normal regulation",
            "Ошақтың болмауы реттелу қалыпты екенін дәлелдейді"
          ],
          [
            "Снимок показывает строение, а не обратную связь.",
            "Imaging depicts structure, not feedback.",
            "Сурет кері байланысты емес, құрылымды көрсетеді."
          ],
          [
            "Функциональное отклонение не обязательно имеет видимый структурный признак.",
            "Functional dysfunction need not have a visible structural correlate.",
            "Қызметтік өзгерістің көрінетін құрылымдық белгісі болуы міндетті емес."
          ]
        ],
        [
          "proved",
          [
            "Доказан конкретный сбой гипоталамических клеток",
            "A particular hypothalamic cell failure was proved",
            "Гипоталамустың нақты жасушалық бұзылысы дәлелденді"
          ],
          [
            "Отдельные клетки не регистрировались.",
            "Individual cells were not recorded.",
            "Жеке жасушалар тіркелген жоқ."
          ],
          [
            "Отчёт поддерживает гипотезу об уровне регуляции, а не устанавливает клеточный дефект.",
            "The report motivates a network-level hypothesis, not a cellular diagnosis.",
            "Есеп реттелу желісі туралы болжам ұсынады, бірақ жасушалық бұзылысты анықтамайды."
          ]
        ]
      ]
    ]
  ]
};
export function m15R34(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m15R34Id,moduleId:15,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Attout, Amichi & Belkheir (2020). Spontaneous Periodic Hypothermia in the Elderly: A Rare or Under-Recognised Syndrome.","href":"https://doi.org/10.12890/2020_001874"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/15/cases?lang="+language,title:L(["Задачи модуля 15","Module 15 cases","15-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-15-"+m15R34Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
