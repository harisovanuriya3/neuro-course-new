import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m7R40Id = "ankle-rhythm-record-r40";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Повторяющиеся движения стопы",
    "Repeated ankle movements",
    "Табанның қайталанатын қимылы"
  ],
  "intro": [
    "После давней травмы шеи пациент замечает непроизвольные повторные движения стопы при переносе ноги. В учебной карте уже есть две записи движения и мышечной активности.",
    "After a remote neck injury, a patient notices repeated involuntary ankle movements during transfers. The fictional chart contains two motion and muscle recordings.",
    "Мойынның бұрынғы жарақатынан кейін пациент аяғын ауыстырғанда табаны еріксіз қайталай қимылдайтынын байқаған. Оқу картасында қимыл мен бұлшықет белсенділігінің екі жазбасы бар."
  ],
  "summary": [
    "Повторные ЭМГ-разряды отличают активные циклы от простого пассивного качания; чувствительный вход может менять их ход.",
    "Repeated EMG bursts distinguish active cycles from passive swinging; sensory input can influence the sequence.",
    "ЭМГ-ның қайталама серпіндері белсенді циклді енжар тербелістен ажыратады; сезім кірісі олардың барысына әсер етуі мүмкін."
  ],
  "facts": [
    [
      "По вымышленной записи серия могла возникать при перемещении ноги; её нельзя было произвольно начать командой на движение стопы.",
      "In the fictional record, a series could appear during a transfer; a command to move the ankle did not voluntarily start the series.",
      "Ойдан шығарылған жазбада серия аяқты ауыстырғанда пайда болған; табанды қимылдату нұсқауы серияны ерікті бастамаған."
    ],
    [
      "В основной записи повторные движения стопы сопровождались отдельными разрядами ЭМГ камбаловидной мышцы в каждом цикле.",
      "In the main record, every movement cycle had its own soleus EMG burst.",
      "Негізгі жазбада әр табан қимылы цикліне камбала тәрізді бұлшықеттің жеке ЭМГ серпіні сәйкес келген."
    ],
    [
      "В другой учебной записи после одного первоначального разряда стопа качнулась ещё дважды без новых разрядов ЭМГ.",
      "In a second fictional record, the ankle swung twice more after a single initial burst, with no additional EMG bursts.",
      "Екінші оқу жазбасында бір бастапқы серпіннен кейін табан тағы екі рет тербелген, бірақ жаңа ЭМГ серпіні болмаған."
    ],
    [
      "В основной записи промежутки между разрядами составили 180, 185 и 210 мс. Это модельные значения.",
      "In the main record, burst intervals were 180, 185 and 210 ms. These are fictional values.",
      "Негізгі жазбадағы серпіндер аралығы 180, 185 және 210 мс. Бұлар модельдік мәндер."
    ],
    [
      "В эпизоде с изменившейся опорой стопы серия прерывалась; наблюдение не разделяло изменение афферентного входа и механической нагрузки.",
      "In an episode with changed foot support the series stopped; this did not separate sensory changes from mechanical load changes.",
      "Табан тірегі өзгерген эпизодта серия тоқтаған; бақылау сезім кірісі мен механикалық жүктеме өзгерісін дараламаған."
    ],
    [
      "Единственная поверхностная запись активной мышцы не показывает точный состав контура. Учебные данные не заменяют клинический диагноз.",
      "A single surface muscle recording cannot reveal the exact circuit. These fictional results do not establish a clinical diagnosis.",
      "Бір бұлшықеттің беткей жазбасы нақты жүйке тізбегін көрсетпейді. Модельдік дерек клиникалық диагнозды анықтамайды."
    ]
  ],
  "steps": [
    [
      "history",
      [
        "Что было произвольным?",
        "What was voluntary?",
        "Не ерікті болды?"
      ],
      0,
      [
        "Что прямо установлено?",
        "What is directly established?",
        "Не тікелей анықталған?"
      ],
      [
        "Контекст появления и возможность запуска по команде — разные характеристики.",
        "Context and voluntary initiation are separate properties.",
        "Пайда болу жағдайы мен ерікті бастау — бөлек қасиеттер."
      ],
      2,
      [
        [
          "planned",
          [
            "Серия полностью под произвольным контролем",
            "The series is fully under voluntary control",
            "Серия толық ерікті басқарылады"
          ],
          [
            "Запуск по команде не удался.",
            "Voluntary initiation was unsuccessful.",
            "Ерікті бастау орындалмаған."
          ],
          [
            "Это ослабляет произвольное объяснение.",
            "This weakens an account based on voluntary control.",
            "Бұл ерікті басқару болжамын әлсіретеді."
          ]
        ],
        [
          "idle",
          [
            "Серия не зависит от контекста",
            "The series is independent of context",
            "Серия жағдайға тәуелсіз"
          ],
          [
            "Серии связаны с переносом ноги.",
            "Episodes accompanied transfers.",
            "Эпизодтар аяқты ауыстырумен қатар болған."
          ],
          [
            "Одна запись не проверяет другие условия.",
            "One record does not sample every condition.",
            "Бір жазба барлық жағдайды тексермейді."
          ]
        ],
        [
          "invol",
          [
            "Наблюдался непроизвольный эпизод в определённом контексте",
            "An involuntary episode occurred in a particular context",
            "Белгілі жағдайда еріксіз эпизод болған"
          ],
          0,
          [
            "Контекст помогает описать запуск, не определяя полный механизм.",
            "Context describes triggering without settling mechanism.",
            "Жағдай басталуды сипаттайды, бірақ механизмді анықтамайды."
          ]
        ]
      ]
    ],
    [
      "bursts",
      [
        "Движение и ЭМГ",
        "Movement and EMG",
        "Қимыл мен ЭМГ"
      ],
      1,
      [
        "Что говорит о повторном мышечном выходе?",
        "What indicates repeated muscle output?",
        "Қай дерек қайталама бұлшықет шығысын көрсетеді?"
      ],
      [
        "Отдельные ЭМГ-разряды означают повторные эпизоды мышечной активности, в отличие от описания углового движения.",
        "Separate EMG bursts indicate repeated activity rather than just changes in joint angle.",
        "Бөлек ЭМГ серпіндері тек буын бұрышының өзгерісін емес, бұлшықет белсенділігінің қайталануын көрсетеді."
      ],
      1,
      [
        [
          "only",
          [
            "Один разряд, дальше только качание",
            "One burst, then passive swinging",
            "Бір серпін, кейін тек тербеліс"
          ],
          [
            "Разряды повторяются в записи.",
            "The bursts repeat.",
            "Серпіндер қайталанады."
          ],
          [
            "Модель одного сокращения не объясняет повторную ЭМГ.",
            "One contraction does not explain repeated EMG bursts.",
            "Бір жиырылу қайталама ЭМГ-ны түсіндірмейді."
          ]
        ],
        [
          "cycles",
          [
            "Новый разряд в каждом цикле",
            "A fresh burst in every cycle",
            "Әр циклде жаңа серпін"
          ],
          1,
          [
            "Обозначение нового моторного события не устанавливает его точный источник.",
            "A new motor event does not identify its precise source.",
            "Жаңа қимыл оқиғасы нақты көзін анықтамайды."
          ]
        ],
        [
          "static",
          [
            "Только неподвижный тонус",
            "Only static tone",
            "Тек тұрақты тонус"
          ],
          [
            "Сигнал образует отдельные пики.",
            "The signal contains distinct bursts.",
            "Сигналда бөлек серпіндер бар."
          ],
          [
            "Это фазическая, а не только постоянная активность.",
            "This is phasic, not just sustained activity.",
            "Бұл тек тұрақты емес, фазалық белсенділік."
          ]
        ]
      ]
    ],
    [
      "passive",
      [
        "Другая запись",
        "Another trace",
        "Басқа жазба"
      ],
      2,
      [
        "Что может объяснить эту запись?",
        "What could explain this trace?",
        "Бұл жазбаны не түсіндіруі мүмкін?"
      ],
      [
        "При пассивных колебаниях повторный угол движения не обязательно сопровождается разрядом.",
        "During passive oscillation, repeated motion need not be accompanied by repeated EMG bursts.",
        "Енжар тербелісте қайталама қимылға жаңа ЭМГ серпіні міндетті емес."
      ],
      0,
      [
        [
          "pass",
          [
            "Пассивные колебания после начального движения",
            "Passive oscillation after initial movement",
            "Алғашқы қимылдан кейінгі енжар тербеліс"
          ],
          2,
          [
            "Совместимость с пассивным движением не исключает активности неизмеренных мышц.",
            "Passive motion is compatible with the trace, but unrecorded muscles are not excluded.",
            "Жазба енжар қимылға сәйкес, бірақ өлшенбеген бұлшықет белсенділігі жоққа шығарылмайды."
          ]
        ],
        [
          "identical",
          [
            "Тот же ряд разрядов, что и раньше",
            "The same burst series as before",
            "Алдыңғыдай серпін сериясы"
          ],
          [
            "Дополнительных разрядов не видно.",
            "No additional bursts were recorded.",
            "Қосымша серпін тіркелмеген."
          ],
          [
            "Одинаковая кинематика не означает одинаковую ЭМГ.",
            "Similar kinematics do not mean identical EMG.",
            "Ұқсас қимыл ЭМГ бірдей деген сөз емес."
          ]
        ],
        [
          "still",
          [
            "После разряда движения нет",
            "No motion after the burst",
            "Серпіннен кейін қимыл болмаған"
          ],
          [
            "Указаны два движения после первого разряда.",
            "Two movements followed the initial burst.",
            "Алғашқы серпіннен кейін екі қимыл болған."
          ],
          [
            "Отсутствие ЭМГ в одной мышце не равно отсутствию движения.",
            "No EMG in one muscle does not imply no movement.",
            "Бір бұлшықетте ЭМГ болмауы қимылдың жоқтығы емес."
          ]
        ]
      ]
    ],
    [
      "period",
      [
        "Интервалы",
        "Intervals",
        "Аралықтар"
      ],
      3,
      [
        "Что следует из 180, 185 и 210 мс?",
        "What follows from 180, 185 and 210 ms?",
        "180, 185 және 210 мс нені көрсетеді?"
      ],
      [
        "Повторение не обязано быть метрономически постоянным.",
        "A recurring response need not be perfectly periodic.",
        "Қайталанатын жауап мінсіз мерзімді болуға міндетті емес."
      ],
      2,
      [
        [
          "same",
          [
            "Интервал оставался одинаковым",
            "Intervals were identical",
            "Аралықтар бірдей"
          ],
          [
            "В записи приведены три разных числа.",
            "The record gives three different values.",
            "Жазбада үш түрлі мән берілген."
          ],
          [
            "Ритмичность совместима с вариацией периода.",
            "Rhythmicity is compatible with varying intervals.",
            "Ырғақ аралық өзгерісімен үйлесе алады."
          ]
        ],
        [
          "larger",
          [
            "Последний интервал короче первого",
            "The last interval was shorter",
            "Соңғы аралық алғашқыдан қысқа"
          ],
          [
            "210 мс больше 180 мс.",
            "210 ms exceeds 180 ms.",
            "210 мс 180 мс-тан үлкен."
          ],
          [
            "Это удлинение интервала, а не укорочение.",
            "The interval lengthened rather than shortened.",
            "Аралық қысқармай, ұзарған."
          ]
        ],
        [
          "variable",
          [
            "Интервал изменялся по ходу серии",
            "The interval varied across the series",
            "Серияда аралық өзгерген"
          ],
          3,
          [
            "Пример не делает позднее удлинение обязательным для всех эпизодов.",
            "This example does not make late slowing universal.",
            "Бұл мысал кейінгі баяулау әр эпизодта міндетті дегенді білдірмейді."
          ]
        ]
      ]
    ],
    [
      "support",
      [
        "Изменилась опора",
        "Support changed",
        "Тірек өзгерді"
      ],
      4,
      [
        "Как отделить наблюдение от причинности?",
        "How should observation and causation be separated?",
        "Бақылау мен себептілікті қалай ажыратамыз?"
      ],
      [
        "Смена опоры одновременно меняет механику и возможный афферентный сигнал.",
        "Support changes both mechanics and potential afferent input.",
        "Тіректің ауысуы механиканы да, ықтимал афференттік сигналды да өзгертеді."
      ],
      1,
      [
        [
          "pure",
          [
            "Доказана только афферентная причина",
            "Only sensory input was causal",
            "Себеп тек сезім кірісі екені дәлелденді"
          ],
          [
            "Нагрузка тоже менялась.",
            "Mechanical load changed too.",
            "Механикалық жүктеме де өзгерген."
          ],
          [
            "Единственную переменную не выделили.",
            "No single factor was isolated.",
            "Бір фактор жеке бөлінбеген."
          ]
        ],
        [
          "mixed",
          [
            "Серия зависела от контекста, причины не разделены",
            "The series depended on context, with causes not isolated",
            "Серия жағдайға тәуелді, себептер дараланбаған"
          ],
          4,
          [
            "Изменившийся вход совместим с петлёй обратной связи.",
            "Changed input is compatible with a feedback loop.",
            "Кірістің өзгеруі кері байланыс ілмегіне сәйкес."
          ]
        ],
        [
          "none",
          [
            "Опора не повлияла на запись",
            "Support did not change the record",
            "Тірек жазбаға әсер етпеген"
          ],
          [
            "Серия прекратилась в другом условии.",
            "The series stopped in the changed condition.",
            "Басқа жағдайда серия тоқтаған."
          ],
          [
            "Это наблюдаемое различие, даже если причина не изолирована.",
            "That is an observed contrast even without isolated causation.",
            "Себеп дараланбаса да, бұл байқалған айырмашылық."
          ]
        ]
      ]
    ],
    [
      "limit",
      [
        "Что можно обобщить?",
        "What can be generalized?",
        "Нені жалпылауға болады?"
      ],
      5,
      [
        "Как представить механизм?",
        "How should the mechanism be stated?",
        "Механизмді қалай сипаттау керек?"
      ],
      [
        "Схема активных циклов совместима с рефлекторной обратной связью, но не выделяет все звенья.",
        "Active cycling is consistent with reflex feedback but does not isolate all links.",
        "Белсенді цикл рефлекстік кері байланысқа сәйкес, бірақ барлық буынды дараламайды."
      ],
      0,
      [
        [
          "bound",
          [
            "Объяснительная гипотеза для записанного паттерна",
            "A working account of the recorded pattern",
            "Тіркелген үлгінің жұмыс болжамы"
          ],
          5,
          [
            "Мышечная запись поддерживает механизм, но не заменяет независимые данные.",
            "Muscle recordings support the mechanism but cannot replace independent evidence.",
            "Бұлшықет жазбасы механизмді қолдайды, бірақ тәуелсіз деректі алмастырмайды."
          ]
        ],
        [
          "fixed",
          [
            "Доказана одна клеточная цепь",
            "One exact cellular chain is proven",
            "Бір нақты жасушалық тізбек дәлелденген"
          ],
          [
            "Записи спинальных интернейронов нет.",
            "There are no spinal interneuron recordings.",
            "Жұлын интернейрондарының жазбасы жоқ."
          ],
          [
            "Поверхностная ЭМГ не локализует отдельные клетки.",
            "Surface EMG cannot localize individual cells.",
            "Беткей ЭМГ жеке жасушаның орнын анықтамайды."
          ]
        ],
        [
          "diagnose",
          [
            "Цифры ставят диагноз любой похожей жалобе",
            "The numbers diagnose any similar complaint",
            "Сандар кез келген ұқсас шағымға диагноз қояды"
          ],
          [
            "Числа учебные.",
            "The values are fictional.",
            "Мәндер ойдан шығарылған."
          ],
          [
            "Переносить их на реальные диагнозы нельзя.",
            "They are not clinical diagnostic criteria.",
            "Оларды клиникалық диагнозға қолдануға болмайды."
          ]
        ]
      ]
    ]
  ]
};
export function m7R40(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m7R40Id,moduleId:7,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Участник симуляции","Simulation participant","Симуляция қатысушысы"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."]),
    provenance:{kind:"simulation",citations:[{"title":"Wallace, Ross & Thomas (2012). Characteristics of Lower Extremity Clonus after Human Cervical Spinal Cord Injury.","href":"https://pubmed.ncbi.nlm.nih.gov/21910643/"}],documented:[],adaptationNote:L(["Учебные числа и персонаж вымышлены. Пробы не воспроизводятся.","Teaching numbers and person are fictional. No procedures are reenacted.","Оқу сандары мен кейіпкер ойдан шығарылған. Сынақтар қайталанбайды."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/7/cases?lang="+language,title:L(["Задачи модуля 7","Module 7 cases","7-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-07-"+m7R40Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
