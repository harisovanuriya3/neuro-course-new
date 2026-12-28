import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m12R39Id = "tremor-with-position-r39";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Дрожание в разных условиях",
    "Tremor in different conditions",
    "Әртүрлі жағдайдағы діріл"
  ],
  "intro": [
    "Пациентка обратилась из-за дрожания конечностей, которое мешало повседневным делам. При повторном обращении симптомы усилились и изменилась речь.",
    "A patient sought assessment for limb tremor interfering with daily activities. At reassessment the symptoms were worse and speech had changed.",
    "Аяқ-қол дірілі күнделікті істерге кедергі болғандықтан пациент тексеруге келді. Қайта келгенде белгілер күшейіп, сөйлеуі өзгерген."
  ],
  "summary": [
    "Покой, поза и движение проверяют разные проявления тремора; сочетание моторных и независимых клинических данных сильнее одного рисунка движения.",
    "Rest, posture and movement reveal distinct aspects of tremor; converging clinical evidence is stronger than any single pattern.",
    "Тыныш күй, қалып пен қимыл дірілдің бөлек қырларын көрсетеді; сәйкес клиникалық дәлелдер бір үлгіден сенімдірек."
  ],
  "facts": [
    [
      "При первичном обращении дрожание мешало бытовым действиям и усиливалось при движении. Позднее появилась дизартрия.",
      "Initially tremor interfered with daily activity and increased during movement. Dysarthria appeared later.",
      "Алғашында діріл күнделікті істерге кедергі болып, қимылда күшейген. Кейін дизартрия пайда болған."
    ],
    [
      "При повторном осмотре дрожание сохранялось в покое, усиливалось при движении и особенно при определённом положении плеча и локтя; в руках оно было выраженнее слева.",
      "At reassessment, tremor was present at rest, worsened with movement and especially in a particular arm posture, and was stronger on the left.",
      "Қайта тексеруде діріл тыныш күйде де байқалған, қимылда және әсіресе қолдың белгілі қалпында күшейген; сол қолда айқынырақ болған."
    ],
    [
      "Помимо дрожания, авторы описали повышение тонуса, заметное нарушение координации рук и позиционную дистонию шеи и лица.",
      "In addition to tremor, the report documents increased tone, marked arm incoordination and position-related neck and facial dystonia.",
      "Дірілден басқа авторлар тонустың жоғарылауын, қол үйлесімінің айқын бұзылуын және қалыпқа байланысты мойын мен бет дистониясын сипаттаған."
    ],
    [
      "В роговице были описаны кольца Кайзера–Флейшера. В таблице повторного обследования суточное выделение меди с мочой: 223,5 мкг/24 ч при референсе авторов 15–60.",
      "Corneal Kayser–Fleischer rings were described. The reassessment table lists urine copper of 223.5 µg/24 h against the authors’ reference of 15–60.",
      "Қасаң қабықта Кайзер–Флейшер сақиналары сипатталған. Қайта тексеру кестесінде несептегі тәуліктік мыс 223,5 мкг/24 сағ, авторлар референсі 15–60 деп берілген."
    ],
    [
      "На Т2-МРТ повторного обследования описан двусторонний симметричный повышенный сигнал в покрышке среднего мозга с относительной сохранностью красных ядер.",
      "On reassessment T2 MRI, symmetrical bilateral signal increase was described in the midbrain tegmentum, with relative sparing of the red nuclei.",
      "Қайта тексерудегі Т2-МРТ-да ортаңғы ми жамылғысында екі жақты симметриялы жоғары сигнал байқалған, қызыл ядролар салыстырмалы сақталған."
    ],
    [
      "Авторы расценили сочетание данных как неврологические проявления болезни Вильсона. Это один случай; МРТ не измеряет концентрацию меди непосредственно в ткани мозга.",
      "The authors interpreted the combined findings as neurological Wilson disease. This is one case; MRI does not directly measure copper concentration in brain tissue.",
      "Авторлар деректер жиынтығын Вильсон ауруының неврологиялық көріністері деп бағалаған. Бұл бір жағдай; МРТ ми тініндегі мыс концентрациясын тікелей өлшемейді."
    ]
  ],
  "steps": [
    [
      "course",
      [
        "Что изменилось?",
        "What changed?",
        "Не өзгерді?"
      ],
      0,
      [
        "Какой новый выход отмечен позднее?",
        "Which additional output changed later?",
        "Кейін қандай қосымша қызмет өзгерді?"
      ],
      [
        "Дизартрия добавляет нарушение моторного исполнения речи, отличное от дрожания конечностей.",
        "Dysarthria adds a speech motor finding distinct from limb tremor.",
        "Дизартрия аяқ-қол дірілінен бөлек сөйлеу қимылының бұзылуын көрсетеді."
      ],
      1,
      [
        [
          "vision",
          [
            "Цветоощущение",
            "Color perception",
            "Түс сезімі"
          ],
          [
            "Проб цвета здесь не описано.",
            "No color test is reported here.",
            "Түс сынағы сипатталмаған."
          ],
          [
            "Новая жалоба относится к речи.",
            "The additional symptom concerns speech.",
            "Жаңа белгі сөйлеуге қатысты."
          ]
        ],
        [
          "speech",
          [
            "Моторное оформление речи",
            "Speech motor execution",
            "Сөйлеу қимылы"
          ],
          0,
          [
            "В разборе важно различать эти двигательные выходы.",
            "These motor outputs should be distinguished.",
            "Бұл қимыл шығыстарын ажырату керек."
          ]
        ],
        [
          "touch",
          [
            "Чувствительность к касанию",
            "Touch detection",
            "Жанасуды сезу"
          ],
          [
            "Тактильный дефицит не указан.",
            "No tactile deficit is given.",
            "Сипап сезу бұзылысы көрсетілмеген."
          ],
          [
            "Сенсорный вывод не следует из дизартрии.",
            "Dysarthria does not imply sensory loss.",
            "Дизартрия сезімнің жоғалуын білдірмейді."
          ]
        ]
      ]
    ],
    [
      "position",
      [
        "Дрожание и положение руки",
        "Tremor and posture",
        "Діріл мен қол қалпы"
      ],
      1,
      [
        "Как классифицировать наблюдение?",
        "How should the observation be classified?",
        "Бақылауды қалай жіктеу керек?"
      ],
      [
        "Компонент покоя сосуществовал с усилением при активности и в определённом положении.",
        "A rest component coexisted with activity- and position-related worsening.",
        "Тыныш күй компоненті қимыл мен қалыпқа байланысты күшеюмен қатар болған."
      ],
      2,
      [
        [
          "rest",
          [
            "Исключительно дрожание покоя",
            "Pure rest tremor",
            "Тек тыныш күйдегі діріл"
          ],
          [
            "В определённой позе дрожание усилилось.",
            "Tremor increased in a specific posture.",
            "Белгілі қалыпта діріл күшейген."
          ],
          [
            "Покой не объясняет весь профиль.",
            "Rest does not account for the whole pattern.",
            "Тыныш күй бүкіл үлгіні түсіндірмейді."
          ]
        ],
        [
          "action",
          [
            "Наблюдалось только движение без дрожания в покое",
            "Action only, with no rest tremor",
            "Тек қимылдағы діріл, тыныш күйде жоқ"
          ],
          [
            "При повторном осмотре дрожание видели и в покое.",
            "Reassessment found tremor at rest too.",
            "Қайта тексеруде тыныш күйде де діріл байқалған."
          ],
          [
            "Усиление в позе не исключает фонового дрожания.",
            "Positional worsening does not exclude ongoing rest tremor.",
            "Қалыпта күшею тыныш күй дірілінің болмауын білдірмейді."
          ]
        ],
        [
          "mixed",
          [
            "Есть компонент покоя и позиционное усиление",
            "Rest component with positional amplification",
            "Тыныш күй компоненті мен қалыпта күшею бар"
          ],
          1,
          [
            "Описываем все условия, не подменяя их диагнозом.",
            "Describe each condition without treating it as a diagnosis.",
            "Әр жағдайды диагнозға айналдырмай сипаттау қажет."
          ]
        ]
      ]
    ],
    [
      "signs",
      [
        "Соседние признаки",
        "Associated findings",
        "Қатар жүретін белгілер"
      ],
      2,
      [
        "Что добавляет осмотр?",
        "What does examination add?",
        "Тексеру нені қосады?"
      ],
      [
        "Тонус, координация и дистония указывают на несколько аспектов моторного контроля.",
        "Tone, coordination and dystonia reflect different aspects of motor control.",
        "Тонус, үйлесім және дистония қимыл басқаруының бөлек қырларын көрсетеді."
      ],
      0,
      [
        [
          "multiple",
          [
            "Нарушение охватывает разные компоненты",
            "Several motor components are affected",
            "Қимылдың бірнеше құрамдасы бұзылған"
          ],
          2,
          [
            "Сопутствующие признаки расширяют сетевую гипотезу.",
            "Other signs broaden the circuit hypothesis.",
            "Қатар белгілер желілік болжамды кеңейтеді."
          ]
        ],
        [
          "isolated",
          [
            "Дано только усиление физиологического тремора",
            "Only physiological tremor was amplified",
            "Тек физиологиялық діріл күшейген"
          ],
          [
            "Дополнительно описана дистония.",
            "Dystonia was also reported.",
            "Дистония да сипатталған."
          ],
          [
            "Один тремор не объясняет весь профиль.",
            "Tremor alone does not account for the profile.",
            "Дірілдің өзі бүкіл үлгіні түсіндірмейді."
          ]
        ],
        [
          "same",
          [
            "Тонус измеряет частоту тремора",
            "Tone measures tremor frequency",
            "Тонус діріл жиілігін өлшейді"
          ],
          [
            "Тонус и колебания описаны отдельно.",
            "Tone and oscillation were described separately.",
            "Тонус пен тербеліс бөлек сипатталған."
          ],
          [
            "Тонус отражает сопротивление пассивному движению, не частоту колебаний.",
            "Tone concerns resistance to passive motion, not tremor frequency.",
            "Тонус діріл жиілігін емес, енжар қимылға қарсылықты сипаттайды."
          ]
        ]
      ]
    ],
    [
      "copper",
      [
        "Независимые данные",
        "Independent findings",
        "Тәуелсіз деректер"
      ],
      3,
      [
        "Как меняется гипотеза при их учёте?",
        "How do these findings change the hypothesis?",
        "Бұл деректер болжамды қалай өзгертеді?"
      ],
      [
        "Роговичные и лабораторные признаки независимо поддерживают нарушение обмена меди.",
        "Corneal and laboratory findings independently support altered copper handling.",
        "Қасаң қабық пен зертхана белгілері мыс алмасуының бұзылуын бөлек қолдайды."
      ],
      2,
      [
        [
          "source",
          [
            "Медь в моче прямо измеряет нейроны",
            "Urinary copper directly measures neurons",
            "Несептегі мыс нейрондарды тікелей өлшейді"
          ],
          [
            "Образец мочи отражает выведение меди.",
            "The urine sample concerns copper excretion.",
            "Несеп үлгісі мыс шығарылуын көрсетеді."
          ],
          [
            "Он не локализует медь в мозге.",
            "It does not localize copper within the brain.",
            "Ол мидағы мыстың орнын анықтамайды."
          ]
        ],
        [
          "normal",
          [
            "Число в пределах приведённого референса",
            "The value is within the reported range",
            "Мән көрсетілген аралықта"
          ],
          [
            "223,5 выше верхней границы 60.",
            "223.5 is above the upper bound of 60.",
            "223,5 мәні 60 жоғарғы шегінен жоғары."
          ],
          [
            "Для сравнения использована указанная авторами шкала.",
            "The comparison uses the authors’ reference interval.",
            "Салыстыру авторлар көрсеткен аралықпен жасалды."
          ]
        ],
        [
          "support",
          [
            "Данные усиливают метаболическую интерпретацию",
            "The findings support a metabolic interpretation",
            "Деректер метаболизмдік түсініктемені қолдайды"
          ],
          3,
          [
            "Поддержка не зависит от формы движения рук.",
            "This evidence is independent of arm movement shape.",
            "Бұл дәлел қол қимылының пішініне тәуелді емес."
          ]
        ]
      ]
    ],
    [
      "image",
      [
        "Карта МРТ",
        "The MRI pattern",
        "МРТ үлгісі"
      ],
      4,
      [
        "Как описать находку без переинтерпретации?",
        "How should imaging be described without overreach?",
        "Суретті артық түсіндірмей қалай сипаттауға болады?"
      ],
      [
        "Усиление сигнала — структурная карта; его нельзя подменять анализом вещества.",
        "Signal changes provide an imaging pattern, not a chemical assay.",
        "Сигнал өзгерісі суреттегі үлгі, химиялық талдау емес."
      ],
      1,
      [
        [
          "only",
          [
            "Указаны только красные ядра",
            "Only the red nuclei were affected",
            "Тек қызыл ядролар зақымданған"
          ],
          [
            "Красные ядра имели относительную сохранность.",
            "The red nuclei were relatively spared.",
            "Қызыл ядролар салыстырмалы сақталған."
          ],
          [
            "Это не изолированное поражение ядер.",
            "This is not an isolated nuclear lesion.",
            "Бұл ядролардың оқшау зақымы емес."
          ]
        ],
        [
          "mid",
          [
            "Описан симметричный рисунок покрышки",
            "A symmetric tegmental pattern is described",
            "Жамылғының симметриялы үлгісі сипатталған"
          ],
          4,
          [
            "Анатомический рисунок сопоставляют с другими данными.",
            "The imaging pattern is read alongside other findings.",
            "Анатомиялық үлгі басқа деректермен бірге қаралады."
          ]
        ],
        [
          "path",
          [
            "Установлено разрушение одного определённого тракта",
            "Destruction of one specific tract was established",
            "Бір нақты жолдың бұзылуы анықталған"
          ],
          [
            "Снимок не отслеживает проведение по одному пути.",
            "The image does not trace conduction through one pathway.",
            "Сурет бір жолмен өткізуді бақыламайды."
          ],
          [
            "Клиническая совместимость не равна прямой верификации тракта.",
            "Clinical compatibility is not direct tract verification.",
            "Клиникалық сәйкестік жолды тікелей растау емес."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Вес одного признака",
        "Weight of a single sign",
        "Бір белгінің салмағы"
      ],
      5,
      [
        "Что поддерживает общий вывод сильнее всего?",
        "What best supports the overall conclusion?",
        "Жалпы қорытындыны не көбірек қолдайды?"
      ],
      [
        "Совпадение независимых клинических, лабораторных и визуализационных признаков сильнее одного тремора.",
        "Convergent clinical, laboratory and imaging findings are stronger than tremor alone.",
        "Клиникалық, зертханалық және сурет деректерінің сәйкестігі жалғыз дірілден күшті."
      ],
      0,
      [
        [
          "combine",
          [
            "Совокупность независимых данных",
            "Converging independent findings",
            "Тәуелсіз деректердің жиынтығы"
          ],
          5,
          [
            "Такой вывод не требует считать каждый отдельный признак специфичным.",
            "The conclusion does not require each sign to be specific on its own.",
            "Әр жеке белгіні міндетті түрде ауруға тән деп санау қажет емес."
          ]
        ],
        [
          "single",
          [
            "Только вид дрожания",
            "Tremor appearance alone",
            "Тек дірілдің көрінісі"
          ],
          [
            "Форма тремора — одна часть профиля.",
            "Tremor shape is one piece of the profile.",
            "Діріл үлгісі жалпы көріністің бір бөлігі."
          ],
          [
            "Она не заменяет независимую оценку обмена меди.",
            "It does not replace independent evidence about copper.",
            "Ол мыс алмасуының тәуелсіз дәлелін алмастырмайды."
          ]
        ],
        [
          "general",
          [
            "Универсальный эффект во всех случаях",
            "A universal sign in all cases",
            "Барлық жағдайда ортақ белгі"
          ],
          [
            "Публикация описывает одного человека.",
            "This report concerns one person.",
            "Есеп бір адамды сипаттайды."
          ],
          [
            "Частоту признака из неё не определяют.",
            "It cannot determine the sign’s frequency.",
            "Одан белгінің жиілігін анықтау мүмкін емес."
          ]
        ]
      ]
    ]
  ]
};
export function m12R39(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m12R39Id,moduleId:12,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Dosi et al. (2025). Manifestation of “Wing-Beating” Tremors Along With Appearance of the “Giant Panda” Sign on Brain MRI in Neuro Wilson's Disease.","href":"https://doi.org/10.1002/ccr3.70456"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/12/cases?lang="+language,title:L(["Задачи модуля 12","Module 12 cases","12-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-12-"+m12R39Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
