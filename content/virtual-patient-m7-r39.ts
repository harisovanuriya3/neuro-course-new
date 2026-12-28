import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m7R39Id = "jaw-and-blink-r39";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Изменения при жевании",
    "Changes while chewing",
    "Шайнаудағы өзгеріс"
  ],
  "intro": [
    "Пациентка заметила нарастающую слабость челюсти слева и уменьшение объёма мышц щеки и виска. В карте есть результаты осмотра и записей нервно-мышечной активности.",
    "A patient noticed progressive left jaw weakness and wasting around the cheek and temple. Her chart contains examination and neurophysiological records.",
    "Пациент сол жақ жақ сүйегіндегі әлсіздік үдеп, бет пен самай бұлшықеті жұқарғанын байқаған. Картада тексеру мен жүйке-бұлшықет жазбалары бар."
  ],
  "summary": [
    "Выход к жевательным мышцам и дуга моргания используют разные ветви и эффекторные мышцы.",
    "Jaw motor output and blinking use distinct branches and effector muscles.",
    "Шайнау бұлшықетінің шығысы мен жыпылықтау доғасы бөлек тармақтар мен эффекторларды пайдаланады."
  ],
  "facts": [
    [
      "Левые жевательная и височная мышцы были слабы и уменьшены в объёме; при открывании челюсть отклонялась влево.",
      "Left masseter and temporalis were weak and wasted; the jaw deviated left on opening.",
      "Сол шайнау және самай бұлшықеттері әлсіз әрі жұқарған; ауызды ашқанда жақ солға ауытқыған."
    ],
    [
      "Чувствительность лица и корнеальный рефлекс были сохранены. Записанный мигательный рефлекс тоже был нормален.",
      "Facial sensation and corneal reflex were preserved. The recorded blink reflex was also normal.",
      "Бет сезімі мен қасаң қабық рефлексі сақталған. Тіркелген жыпылықтау рефлексі де қалыпты болған."
    ],
    [
      "ЭМГ левых жевательной и височной мышц выявила спонтанную активность и хронические нейрогенные изменения.",
      "EMG of the left masseter and temporalis showed spontaneous activity and chronic neurogenic changes.",
      "Сол шайнау және самай бұлшықеттерінің ЭМГ-сы өздігінен болатын белсенділік пен созылмалы нейрогендік өзгерістерді көрсетті."
    ],
    [
      "Проверенные мышцы с иннервацией VII, XI и XII нервами были сохранны; проводимость левого лицевого нерва нормальна.",
      "Tested muscles supplied by nerves VII, XI and XII were normal; left facial nerve conduction was normal.",
      "VII, XI және XII жүйкелері қозғайтын тексерілген бұлшықеттер сақталған; сол бет жүйкесінің өткізгіштігі қалыпты."
    ],
    [
      "МРТ показала атрофию левых жевательных мышц и контрастирующее образование по ходу левого овального отверстия.",
      "MRI showed left chewing muscle atrophy and an enhancing lesion at the left foramen ovale.",
      "МРТ сол шайнау бұлшықеттерінің атрофиясын және сол сопақ тесіктегі контраст жинайтын түзілісті көрсетті."
    ],
    [
      "Микроскопического подтверждения типа образования не было: биопсия не выполнялась.",
      "There was no tissue confirmation of the lesion type; no biopsy was performed.",
      "Түзіліс түрі тіндік зерттеумен расталмаған: биопсия жасалмаған."
    ]
  ],
  "steps": [
    [
      "side",
      [
        "Движение челюсти",
        "Jaw movement",
        "Жақ қимылы"
      ],
      0,
      [
        "Какая сторона моторного выхода ослабла?",
        "Which motor output is weaker?",
        "Қай жақ қозғалтқыш шығысы әлсіреген?"
      ],
      [
        "Совпадение стороны атрофии и слабости важнее изолированной трактовки отклонения.",
        "Atrophy and weakness on the same side are stronger evidence than deviation alone.",
        "Атрофия мен әлсіздіктің бір жақта болуы ауытқудың өзінен салмақтырақ дәлел."
      ],
      1,
      [
        [
          "right",
          [
            "Справа",
            "Right",
            "Оң жақ"
          ],
          [
            "Справа слабость не описана.",
            "Right-sided weakness was not reported.",
            "Оң жақ әлсіздігі сипатталмаған."
          ],
          [
            "Сторона движения не заменяет прямую оценку мышц.",
            "Movement direction does not replace muscle findings.",
            "Қимыл бағыты бұлшықет дерегін алмастырмайды."
          ]
        ],
        [
          "left",
          [
            "Слева",
            "Left",
            "Сол жақ"
          ],
          0,
          [
            "Слева совпадают два признака.",
            "Two signs converge on the left.",
            "Екі белгі сол жақта сәйкес."
          ]
        ],
        [
          "both",
          [
            "Симметрично",
            "Symmetric",
            "Екі жақ бірдей"
          ],
          [
            "Данные асимметричны.",
            "Findings are asymmetric.",
            "Деректер асимметриялы."
          ],
          [
            "Односторонняя атрофия против равного поражения.",
            "Unilateral atrophy argues against equal involvement.",
            "Бір жақты атрофия тең зақымға қарсы."
          ]
        ]
      ]
    ],
    [
      "cornea",
      [
        "Другой ответ лица",
        "Another facial response",
        "Беттің басқа жауабы"
      ],
      1,
      [
        "Как совместить сохранный рефлекс и слабость?",
        "How can the reflex and weakness coexist?",
        "Қалыпты рефлекс пен әлсіздік қалай қатар болады?"
      ],
      [
        "Корнеальная дуга использует чувствительный вход V1 и выход VII, а жевательные мышцы — двигательный V3.",
        "The corneal arc uses V1 sensory input and VII output, while chewing uses V3 motor fibers.",
        "Қасаң қабық доғасына V1 сезім кірісі мен VII шығысы, ал шайнауға V3 қозғалтқыш талшықтары қатысады."
      ],
      2,
      [
        [
          "all",
          [
            "Весь тройничный нерв нормально работает",
            "All trigeminal function is normal",
            "Үшкіл жүйкенің барлық қызметі қалыпты"
          ],
          [
            "Чувствительный ответ сохранён, жевательный выход слаб.",
            "Sensation is preserved; chewing output is weak.",
            "Сезім сақталған, шайнау әлсіз."
          ],
          [
            "Один рефлекс не проверяет весь нерв.",
            "One reflex does not test the whole nerve.",
            "Бір рефлекс бүкіл жүйкені тексермейді."
          ]
        ],
        [
          "vii",
          [
            "Выход моргания отсутствует",
            "Blink motor output is absent",
            "Жыпылықтау шығысы жоқ"
          ],
          [
            "Мигательный ответ зарегистрирован.",
            "A blink response was recorded.",
            "Жыпылықтау жауабы тіркелген."
          ],
          [
            "Выход VII для этой дуги функционирует.",
            "VII output for this arc is functioning.",
            "Бұл доғада VII шығысы жұмыс істейді."
          ]
        ],
        [
          "branch",
          [
            "Проверены разные ветви и эффекторные мышцы",
            "Different branches and effectors were tested",
            "Бөлек тармақтар мен эффекторлар тексерілген"
          ],
          1,
          [
            "Сохранность дуги не противоречит повреждению соседней моторной ветви.",
            "An intact arc can coexist with a nearby motor-branch lesion.",
            "Сақталған доға көрші қозғалтқыш тармақтың зақымын жоққа шығармайды."
          ]
        ]
      ]
    ],
    [
      "emg",
      [
        "Мышечная запись",
        "Muscle recording",
        "Бұлшықет жазбасы"
      ],
      2,
      [
        "Что добавляет ЭМГ?",
        "What does EMG add?",
        "ЭМГ нені қосады?"
      ],
      [
        "Нейрогенные потенциалы поддерживают поражение двигательной иннервации.",
        "Neurogenic potentials support motor innervation involvement.",
        "Нейрогендік потенциалдар қозғалтқыш иннервация зақымын қолдайды."
      ],
      0,
      [
        [
          "nerve",
          [
            "Признаки нейрогенной дисфункции",
            "Signs of neurogenic dysfunction",
            "Нейрогендік бұзылыс белгілері"
          ],
          2,
          [
            "Проба измеряла электрическую активность мышц.",
            "The test recorded muscle electrical activity.",
            "Сынақ бұлшықеттің электр белсенділігін тіркеген."
          ]
        ],
        [
          "sensory",
          [
            "Полную потерю чувствительности",
            "Complete sensory loss",
            "Сезімнің толық жоғалуы"
          ],
          [
            "ЭМГ здесь регистрировала мышцы.",
            "EMG sampled muscles here.",
            "Мұнда ЭМГ бұлшықеттерді тіркеген."
          ],
          [
            "Чувствительность требует отдельной оценки.",
            "Sensation requires separate assessment.",
            "Сезім бөлек бағаланады."
          ]
        ],
        [
          "cause",
          [
            "Точный тип образования",
            "Exact lesion type",
            "Түзілістің нақты түрі"
          ],
          [
            "На ЭМГ описан нейрогенный паттерн.",
            "EMG showed a neurogenic pattern.",
            "ЭМГ нейрогендік үлгіні көрсетті."
          ],
          [
            "По этому сигналу нельзя определить ткань образования.",
            "This signal does not identify lesion tissue.",
            "Бұл сигнал түзіліс тінін анықтамайды."
          ]
        ]
      ]
    ],
    [
      "other",
      [
        "Соседние нервы",
        "Other cranial nerves",
        "Басқа бассүйек жүйкелері"
      ],
      3,
      [
        "Как меняется гипотеза?",
        "How does the hypothesis change?",
        "Болжам қалай өзгереді?"
      ],
      [
        "Сохранность соседних нервов ослабляет предположение об общем бульбарном выходе.",
        "Preserved neighboring nerves weaken a broad bulbar motor explanation.",
        "Көрші жүйкелердің сақталуы жалпы бульбарлық бұзылыс болжамын әлсіретеді."
      ],
      1,
      [
        [
          "general",
          [
            "Нарушен весь моторный выход головы",
            "All cranial motor output is affected",
            "Бассүйек қозғалтқыш шығысы түгел бұзылған"
          ],
          [
            "Несколько других моторных проб нормальны.",
            "Several other motor tests were normal.",
            "Басқа бірнеше қозғалтқыш сынақ қалыпты."
          ],
          [
            "Профиль не охватывает все черепные нервы.",
            "The deficit does not span all cranial nerves.",
            "Бұзылыс барлық бассүйек жүйкелерін қамтымайды."
          ]
        ],
        [
          "select",
          [
            "Поддержано избирательное нарушение жевательного выхода",
            "Selective jaw motor impairment is supported",
            "Шайнау шығысының таңдамалы бұзылысы қолдау табады"
          ],
          3,
          [
            "Сравнение отделяет жевательную группу от соседних выходов.",
            "The contrast separates jaw muscles from neighboring outputs.",
            "Салыстыру шайнау тобын көрші шығыстардан бөледі."
          ]
        ],
        [
          "cortex",
          [
            "Доказана изолированная корковая причина",
            "An isolated cortical cause is proven",
            "Тек қыртыстық себеп дәлелденген"
          ],
          [
            "Исследована проводимость и иннервация, не кора.",
            "The tests concerned conduction and innervation, not cortex.",
            "Өткізгіштік пен иннервация зерттелген, қыртыс емес."
          ],
          [
            "Эти данные не изолируют повреждение коры.",
            "These data do not isolate a cortical lesion.",
            "Бұл деректер қыртыс зақымын дараламайды."
          ]
        ]
      ]
    ],
    [
      "image",
      [
        "Овальное отверстие",
        "Foramen ovale",
        "Сопақ тесік"
      ],
      4,
      [
        "Какой путь согласуется со снимком?",
        "Which route fits the scan?",
        "Суретке қай жол сәйкес?"
      ],
      [
        "Через овальное отверстие проходит нижнечелюстная ветвь V3.",
        "V3 passes through the foramen ovale.",
        "V3 тармағы сопақ тесік арқылы өтеді."
      ],
      2,
      [
        [
          "optic",
          [
            "Зрительный нерв",
            "Optic nerve",
            "Көру жүйкесі"
          ],
          [
            "МРТ описывает отверстие, не зрительный канал.",
            "MRI describes the foramen, not the optic canal.",
            "МРТ көру өзегін емес, тесікті сипаттайды."
          ],
          [
            "Зрительный путь не иннервирует жевательные мышцы.",
            "The visual pathway does not innervate chewing muscles.",
            "Көру жолы шайнау бұлшықетіне бармайды."
          ]
        ],
        [
          "facial",
          [
            "Лицевой нерв VII",
            "Facial nerve VII",
            "VII бет жүйкесі"
          ],
          [
            "Проводимость VII сохранна.",
            "VII conduction was preserved.",
            "VII өткізгіштігі сақталған."
          ],
          [
            "Иннервация мимических и жевательных мышц отличается.",
            "Facial expression and chewing have distinct innervation.",
            "Ым және шайнау иннервациясы бөлек."
          ]
        ],
        [
          "mand",
          [
            "Нижнечелюстная ветвь V3",
            "Mandibular division V3",
            "V3 төменгі жақ тармағы"
          ],
          4,
          [
            "Локализация согласуется с клинической стороной.",
            "Location fits the clinical side.",
            "Орналасуы клиникалық жаққа сәйкес."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Степень доказанности",
        "Level of evidence",
        "Дәлел дәрежесі"
      ],
      5,
      [
        "Как описать причину?",
        "How should the cause be stated?",
        "Себепті қалай сипаттау керек?"
      ],
      [
        "Локализация поддержана, гистологический тип не установлен.",
        "Localization is supported; histology was not established.",
        "Орналасуы қолдау табады; гистологиялық түрі анықталмаған."
      ],
      0,
      [
        [
          "uncertain",
          [
            "Структурная находка согласуется с симптомом, тип не подтверждён",
            "Imaging fits the deficit, but tissue type is unconfirmed",
            "Құрылымдық өзгеріс белгіге сәйкес, тін түрі расталмаған"
          ],
          5,
          [
            "Наблюдение и морфологический вывод нужно разделять.",
            "Keep the observation separate from histological inference.",
            "Бақылау мен гистологиялық қорытындыны бөлу қажет."
          ]
        ],
        [
          "prove",
          [
            "Тип опухоли точно подтверждён",
            "Tumor type was proven",
            "Ісік түрі дәлелденген"
          ],
          [
            "Тканевого анализа нет.",
            "There was no tissue analysis.",
            "Тіндік талдау жоқ."
          ],
          [
            "Изображение не равно гистологии.",
            "Imaging is not histology.",
            "Сурет гистологияға тең емес."
          ]
        ],
        [
          "nothing",
          [
            "МРТ не показала ничего",
            "MRI showed nothing",
            "МРТ ештеңе көрсетпеді"
          ],
          [
            "Образование было видно.",
            "An enhancing lesion was visible.",
            "Контраст жинайтын түзіліс көрінген."
          ],
          [
            "Отсутствие биопсии не отменяет визуальную находку.",
            "No biopsy does not negate the imaging result.",
            "Биопсияның болмауы суреттегі өзгерісті жоққа шығармайды."
          ]
        ]
      ]
    ]
  ]
};
export function m7R39(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m7R39Id,moduleId:7,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Unilateral Trigeminal Mandibular Motor Neuropathy Caused by Tumor in the Foramen Ovale (2006).","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC2854964/"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/7/cases?lang="+language,title:L(["Задачи модуля 7","Module 7 cases","7-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-07-"+m7R39Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
