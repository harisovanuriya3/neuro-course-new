import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m13R31Id = "eye-trace-position-r31";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Две записи глаз",
    "Two eye recordings",
    "Көз қимылының екі жазбасы"
  ],
  "intro": [
    "Сопоставьте записи движений глаз одного человека в разных положениях.",
    "Compare one person’s eye movement records across positions.",
    "Бір адамның әр қалыптағы көз қимылы жазбаларын салыстырыңыз."
  ],
  "summary": [
    "Позиционная зависимость и повторение в покое разделяют компоненты ответа; клеточный механизм предложен, но не измерен.",
    "Position dependence and recurrence at rest separate response components; the cellular mechanism was proposed, not measured.",
    "Қалыпқа тәуелділік пен тыныш күйде қайталану жауап бөліктерін ажыратады; жасушалық механизм ұсынылған, бірақ өлшенбеген."
  ],
  "facts": [
    [
      "Спонтанного нистагма не зарегистрировали; плавное слежение и саккады при осмотре были нормальными.",
      "No spontaneous nystagmus was recorded; smooth pursuit and saccades were normal on examination.",
      "Өздігінен болатын нистагм тіркелмеді; тексерісте көзбен бірқалыпты ілесу мен саккадалар қалыпты болды."
    ],
    [
      "У человека, уже лежавшего на спине, повторялись головокружение и нисходящий нистагм: каждый эпизод ослабевал за 10–15 с.",
      "While already supine, the person had recurrent vertigo and downbeat nystagmus; each episode waned over 10–15 s.",
      "Шалқасынан жатқан адамда бас айналу мен төмен соғатын нистагм қайталанды; әр эпизод 10–15 с ішінде бәсеңдеді."
    ],
    [
      "В записи медленной смены положения начального приступа не было, но поздние эпизоды появились.",
      "In the slower positional record, the initial burst was absent but later episodes still occurred.",
      "Қалып баяу ауысқан жазбада бастапқы ұстама болмады, бірақ кейінгі эпизодтар байқалды."
    ],
    [
      "В другом положении с отклонённой головой возник сильный начальный нисходящий нистагм без позднего повторения.",
      "In another head position, there was a strong initial downbeat burst, without later recurrence.",
      "Бас басқа қалыпта болғанда бастапқы төмен соғатын нистагм айқын болды, бірақ кейін қайталанбады."
    ],
    [
      "МРТ выявила изменение в узелке и язычке червя мозжечка, соответствующее старому кровоизлиянию.",
      "MRI showed changes in the cerebellar nodulus and uvula consistent with an old hemorrhage.",
      "МРТ мишық құртының түйіншесі мен тілшігінде бұрынғы қан құйылуға сәйкес өзгерістерді көрсетті."
    ],
    [
      "Авторы предложили модель периодических нейронных разрядов с зависимостью от положения; глазная запись не измеряла эти клетки напрямую.",
      "The authors proposed position-dependent periodic neural discharges; the eye recording did not measure those cells directly.",
      "Авторлар қалыпқа тәуелді мерзімді нейрон разрядтарын болжады; көз қимылы жазбасы бұл жасушаларды тікелей өлшеген жоқ."
    ]
  ],
  "steps": [
    [
      "baseline",
      [
        "Исходная запись",
        "Baseline recording",
        "Бастапқы жазба"
      ],
      0,
      [
        "Как ограничить вывод?",
        "What is the limit of this finding?",
        "Тұжырымның шегі қандай?"
      ],
      [
        "Нормальная исходная запись не исключает ответ в другом положении.",
        "A normal baseline does not rule out a response in another position.",
        "Қалыпты бастапқы жазба басқа қалыптағы жауапты жоққа шығармайды."
      ],
      1,
      [
        [
          "global",
          [
            "Движения глаз нарушены постоянно",
            "Eye movements are impaired at all times",
            "Көз қимылы үнемі бұзылған"
          ],
          [
            "Слежение и саккады сохранены в этой записи.",
            "Pursuit and saccades were intact here.",
            "Бұл жазбада көзбен ілесу мен саккадалар сақталған."
          ],
          [
            "Постоянное нарушение не следует из сохранных проб.",
            "Preserved tests do not support constant impairment.",
            "Қалыпты сынақтар тұрақты бұзылысты қолдамайды."
          ]
        ],
        [
          "bounded",
          [
            "Сохранны проверенные компоненты",
            "Tested components were preserved",
            "Тексерілген бөліктер сақталған"
          ],
          0,
          [
            "Это описание конкретного состояния, а не всех будущих записей.",
            "This describes one condition, not every subsequent record.",
            "Бұл барлық кейінгі жазбалар емес, бір жағдайдың сипаттамасы."
          ]
        ],
        [
          "exclude",
          [
            "Нистагм в принципе исключён",
            "Nystagmus is ruled out altogether",
            "Нистагм толық жоққа шығарылған"
          ],
          [
            "Спонтанная запись не охватывает все положения.",
            "Spontaneous recording does not cover every position.",
            "Өздігінен болатын қимыл жазбасы барлық қалыпты қамтымайды."
          ],
          [
            "Зависимый от контекста признак может отсутствовать в покое.",
            "A context-dependent sign can be absent at baseline.",
            "Жағдайға тәуелді белгі бастапқы күйде болмауы мүмкін."
          ]
        ]
      ]
    ],
    [
      "rest",
      [
        "Уже в положении лёжа",
        "Already supine",
        "Шалқасынан жатып болғанда"
      ],
      1,
      [
        "Что отличает поздние эпизоды?",
        "What distinguishes the later episodes?",
        "Кейінгі эпизодтардың айырмасы қандай?"
      ],
      [
        "Повторяющийся ответ не требовал нового перехода в положение лёжа перед каждым эпизодом.",
        "Each recurrence did not require a fresh transition into the supine position.",
        "Әр қайталану үшін шалқасынан жату қалпына қайта ауысу қажет болмады."
      ],
      2,
      [
        [
          "move",
          [
            "Возникали только при смене положения",
            "They occurred only during transitions",
            "Тек қалып ауысқанда пайда болды"
          ],
          [
            "Эпизоды возвращались уже в положении лёжа.",
            "Episodes recurred after the person was already supine.",
            "Эпизодтар адам шалқасынан жатып болғанда қайталанды."
          ],
          [
            "Условие сохранялось между приступами.",
            "The position was maintained between episodes.",
            "Эпизодтар арасында қалып сақталды."
          ]
        ],
        [
          "constant",
          [
            "Нистагм был постоянным",
            "The nystagmus was constant",
            "Нистагм үздіксіз болды"
          ],
          [
            "Запись описывает ослабевающие эпизоды.",
            "The record describes waning episodes.",
            "Жазба біртіндеп бәсеңдейтін эпизодтарды сипаттайды."
          ],
          [
            "Перерывы отличают повторение от постоянного признака.",
            "Intervals distinguish recurrence from a continuous sign.",
            "Үзілістер қайталанатын құбылысты үздіксіз белгіден ажыратады."
          ]
        ],
        [
          "recur",
          [
            "Повторялись без нового перехода",
            "They recurred without a new transition",
            "Қалып қайта ауыспай-ақ қайталанды"
          ],
          1,
          [
            "Необходимо раздельно рассматривать смену положения и его удержание.",
            "Changing position and maintaining it must be considered separately.",
            "Қалыпты ауыстыру мен сақтауды бөлек қарастыру қажет."
          ]
        ]
      ]
    ],
    [
      "speed",
      [
        "Медленная смена положения",
        "Slower positional change",
        "Қалыптың баяу ауысуы"
      ],
      2,
      [
        "Что этот контраст говорит о начальном приступе?",
        "What does this contrast say about the initial burst?",
        "Бұл айырмашылық бастапқы ұстама туралы нені көрсетеді?"
      ],
      [
        "Начальный выраженный приступ не был обязательным условием последующего повторения.",
        "A marked initial burst was not necessary for later recurrence.",
        "Айқын бастапқы ұстама кейінгі қайталанудың міндетті шарты болмады."
      ],
      0,
      [
        [
          "necessary",
          [
            "Начальный приступ не необходим",
            "The initial burst is not necessary",
            "Бастапқы ұстама міндетті емес"
          ],
          2,
          [
            "Это опровергает необходимость видимого начального приступа, но не все формы адаптации.",
            "This refutes the need for a visible initial burst, not every form of adaptation.",
            "Бұл көрінетін бастапқы ұстаманың қажеттігін жоққа шығарады, бірақ бейімделудің барлық түрін емес."
          ]
        ],
        [
          "same",
          [
            "Обе части исчезли",
            "Both components disappeared",
            "Екі бөлігі де жоғалды"
          ],
          [
            "Поздние приступы всё же возникли.",
            "Later episodes still appeared.",
            "Кейінгі эпизодтар бәрібір пайда болды."
          ],
          [
            "Скорость смены положения не одинаково отражалась на двух компонентах.",
            "Change speed did not affect both components in the same way.",
            "Қалып ауысу жылдамдығы екі бөлікке бірдей әсер етпеді."
          ]
        ],
        [
          "proof",
          [
            "Все остаточные сигналы измерены",
            "All residual signals were measured",
            "Қалдық сигналдардың бәрі өлшенген"
          ],
          [
            "Регистрировали глазную реакцию.",
            "The observed variable was the eye response.",
            "Көздің жауабы тіркелді."
          ],
          [
            "Отсутствие начального нистагма не доказывает нулевой внутренний сигнал.",
            "No initial nystagmus does not prove zero internal signal.",
            "Бастапқы нистагмның болмауы ішкі сигналдың нөл болғанын дәлелдемейді."
          ]
        ]
      ]
    ],
    [
      "position",
      [
        "Другой угол",
        "Another head angle",
        "Бастың басқа бұрышы"
      ],
      3,
      [
        "Достаточен ли сильный начальный приступ?",
        "Was a strong initial burst sufficient?",
        "Күшті бастапқы ұстама жеткілікті ме?"
      ],
      [
        "Сильная начальная реакция в этом положении не привела к серии, поэтому сама по себе она недостаточна.",
        "A strong initial response in this position did not lead to recurrence, so it was not sufficient on its own.",
        "Бұл қалыптағы күшті бастапқы жауап қайталануға әкелмеді, демек өздігінен жеткіліксіз."
      ],
      1,
      [
        [
          "bigger",
          [
            "Чем сильнее, тем больше повторений",
            "Stronger bursts always mean more recurrences",
            "Ұстама күштірек болса, қайталану көп болады"
          ],
          [
            "Сильный приступ был одиночным.",
            "The strong burst remained isolated.",
            "Күшті ұстама бір рет қана болды."
          ],
          [
            "Начальная амплитуда не предсказывает повторение во всех положениях.",
            "Initial amplitude does not predict recurrence across positions.",
            "Бастапқы амплитуда барлық қалыпта қайталануды болжамайды."
          ]
        ],
        [
          "insufficient",
          [
            "Нет, условия различаются",
            "No, the conditions differ",
            "Жоқ, жағдайлар әртүрлі"
          ],
          3,
          [
            "В этой записи связь между двумя компонентами разорвана.",
            "In this record the two components dissociate.",
            "Бұл жазбада екі бөлік бір-бірінен ажырайды."
          ]
        ],
        [
          "none",
          [
            "Ни одной реакции не было",
            "There was no response at all",
            "Ешқандай жауап болмады"
          ],
          [
            "Начальный нисходящий нистагм был сильным.",
            "The initial downbeat burst was strong.",
            "Бастапқы төмен соғатын нистагм айқын болды."
          ],
          [
            "Отсутствие серии не равно отсутствию первого ответа.",
            "No recurrence does not mean no first response.",
            "Қайталанбау алғашқы жауаптың болмағанын білдірмейді."
          ]
        ]
      ]
    ],
    [
      "local",
      [
        "Где видно изменение",
        "Location of the structural change",
        "Құрылымдық өзгерістің орны"
      ],
      4,
      [
        "Какое объяснение стало правдоподобнее?",
        "Which explanation became more plausible?",
        "Қай түсініктеме ықтималырақ болды?"
      ],
      [
        "Область повреждения входит в сеть оценки положения головы относительно гравитации.",
        "The affected region participates in the network estimating head orientation relative to gravity.",
        "Зақымданған аймақ бастың гравитацияға қатысты қалпын бағалайтын желіге қатысады."
      ],
      2,
      [
        [
          "eye",
          [
            "Изолированная патология глаза",
            "Isolated eye pathology",
            "Тек көз патологиясы"
          ],
          [
            "Изменение локализовано в мозжечке.",
            "The change was in the cerebellum.",
            "Өзгеріс мишықта орналасқан."
          ],
          [
            "Глазная запись может отражать нарушение центрального управления.",
            "Eye recordings can reflect altered central control.",
            "Көз қимылының жазбасы орталық басқару бұзылысын көрсетуі мүмкін."
          ]
        ],
        [
          "force",
          [
            "Недостаток силы мышц глаз",
            "Loss of eye muscle strength",
            "Көз бұлшықеті күшінің азаюы"
          ],
          [
            "Саккады и слежение были сохранны.",
            "Saccades and pursuit were preserved.",
            "Саккадалар мен көзбен ілесу сақталған."
          ],
          [
            "Повторная позиционная реакция не является показателем слабости мышцы.",
            "Recurrent positional responses are not a measure of muscle weakness.",
            "Қайталанатын қалыптық жауап бұлшықет әлсіздігінің өлшемі емес."
          ]
        ],
        [
          "central",
          [
            "Нарушение мозжечково-вестибулярной сети",
            "Cerebellar–vestibular network disturbance",
            "Мишық-вестибулярлық желінің бұзылысы"
          ],
          4,
          [
            "Локализация согласуется с ролью этой сети, но не раскрывает каждый переход сигнала.",
            "The location fits this network’s role but does not resolve each signal step.",
            "Зақым орны желінің қызметіне сәйкес, бірақ сигналдың әр сатысын анықтамайды."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Статус модели",
        "Status of the model",
        "Модельдің мәртебесі"
      ],
      5,
      [
        "Как представить разряды клеток в отчёте?",
        "How should the neural discharges be stated?",
        "Нейрон разрядтарын есепте қалай сипаттау керек?"
      ],
      [
        "Модель объясняет наблюдения, не заменяя нейронной регистрации.",
        "The model explains observations without substituting for neuronal recordings.",
        "Модель бақылауды түсіндіреді, бірақ нейрондық жазбаны алмастырмайды."
      ],
      0,
      [
        [
          "hyp",
          [
            "Правдоподобная гипотеза",
            "A plausible hypothesis",
            "Ықтимал болжам"
          ],
          5,
          [
            "Сохраняется различие между моделью и измерением.",
            "The distinction between model and measurement is preserved.",
            "Модель мен өлшемнің айырмасы сақталады."
          ]
        ],
        [
          "measured",
          [
            "Разряды прямо измерены",
            "Discharges were measured directly",
            "Разрядтар тікелей өлшенген"
          ],
          [
            "В клинической записи измеряли движение глаз.",
            "The clinical record measured eye movement.",
            "Клиникалық жазба көз қимылын өлшеген."
          ],
          [
            "Движение глаза не локализует отдельные клетки.",
            "Eye movements do not identify individual cells.",
            "Көз қимылы жеке жасушаларды анықтамайды."
          ]
        ],
        [
          "impossible",
          [
            "Гипотеза отвергнута МРТ",
            "MRI refuted the hypothesis",
            "МРТ болжамды жоққа шығарды"
          ],
          [
            "МРТ установила анатомию, а не периодичность разрядов.",
            "MRI showed anatomy, not discharge periodicity.",
            "МРТ разрядтардың мерзімділігін емес, анатомияны көрсетті."
          ],
          [
            "Структурный снимок сам по себе здесь не подтверждает и не опровергает разряды.",
            "Structural imaging alone neither verifies nor refutes the discharges here.",
            "Құрылымдық сурет разрядтарды өздігінен растамайды да, жоққа шығармайды."
          ]
        ]
      ]
    ]
  ]
};
export function m13R31(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m13R31Id,moduleId:13,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Lee et al. (2023). Periodic Vertigo and Downbeat Nystagmus While Supine.","href":"https://doi.org/10.1002/acn3.51883"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/13/cases?lang="+language,title:L(["Задачи модуля 13","Module 13 cases","13-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-13-"+m13R31Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
