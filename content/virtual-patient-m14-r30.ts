import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m14R30Id = "thalamic-upright-balance-r30";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Трудно удерживать положение",
    "Difficulty maintaining posture",
    "Дене қалпын ұстау қиындады"
  ],
  "intro": [
    "Взрослый сообщил о новой трудности при удержании положения тела. Сопоставьте результаты осмотра.",
    "An adult reported new difficulty maintaining posture. Compare the examination findings.",
    "Ересек адам дене қалпын ұстау жаңадан қиындағанын хабарлады. Тексеру нәтижелерін салыстырыңыз."
  ],
  "summary": [
    "Трудность сидеть и стоять была ведущим признаком при нормальных описанных пробах конечностей; МРТ показала небольшой левый заднелатеральный таламический инфаркт. Разрыв вестибулоцеребеллярного входа — гипотеза, не измеренный тракт.",
    "Difficulty sitting and standing was the prominent finding despite normal reported limb tests; MRI showed a small left posterolateral thalamic infarct. Disruption of vestibulocerebellar input was hypothesized, not measured.",
    "Аяқ-қол сынақтары қалыпты болғанымен, отыру мен тұру қиындығы негізгі белгі болды; МРТ сол жақ артқы-бүйір таламустағы шағын инфарктіні көрсетті. Вестибулоцеребеллярлық кірістің үзілуі — өлшенген жол емес, болжам."
  ],
  "facts": [
    [
      "Взрослой пациентке стало трудно стоять и сидеть; при осмотре она была в ясном сознании, других двигательных или сенсорных нарушений не нашли.",
      "An adult developed difficulty standing and sitting; she was alert on examination, with no other motor or sensory abnormalities found.",
      "Ересек пациентке тұру және отыру қиындаған; тексеруде есі анық, басқа қозғалтқыш не сезім бұзылысы табылмаған."
    ],
    [
      "Пальценосовая и пяточно-коленная пробы нормальны; дисдиадохокинез не описан.",
      "Finger-to-nose and heel-to-knee testing were normal; no dysdiadochokinesia was seen.",
      "Саусақ-мұрын және өкше-тізе сынақтары қалыпты; дисдиадохокинез байқалмаған."
    ],
    [
      "МРТ показала очаг инфаркта 14 × 8 мм в заднелатеральной части левого таламуса; авторы указали область VPL–LP.",
      "MRI showed a 14 × 8 mm infarct in the left posterolateral thalamus, assigned by the authors to the VPL–LP region.",
      "МРТ сол таламустың артқы-латералды бөлігінде 14 × 8 мм инфаркт көрсеткен; авторлар VPL–LP аймағын атаған."
    ],
    [
      "Авторы предложили нарушение афферентного пути от вестибулоцеребеллярной системы, но отметили отсутствие физиологического и морфологического подтверждения.",
      "The authors proposed disruption of vestibulocerebellar afferent input but noted the lack of physiological and pathological confirmation.",
      "Авторлар вестибулоцеребеллярлық афференттік жол бұзылысын болжаған, бірақ физиологиялық немесе морфологиялық растау берілмеген."
    ],
    [
      "Нарушение равновесия постепенно уменьшилось и исчезло в последующие 15 дней.",
      "Imbalance gradually improved and disappeared over the following 15 days.",
      "Тепе-теңдік бұзылысы кейінгі 15 күн ішінде біртіндеп басылып, жоғалған."
    ]
  ],
  "steps": [
    [
      "posture",
      [
        "Что именно затруднено?",
        "What is impaired?",
        "Нақты не қиын?"
      ],
      [
        "Нужно отделить ведущее затруднение от его возможной причины.",
        "Separate the main difficulty from its possible cause.",
        "Негізгі қиындығын ықтимал себептен ажыратыңыз."
      ],
      [
        "Как описать наблюдение без неподтверждённой слабости?",
        "How should the finding be described without adding weakness?",
        "Бақылауды дәлелденбеген әлсіздік қоспай қалай сипаттаймыз?"
      ],
      [
        "Удержание вертикальной позы зависит от координации и интеграции сигналов. Оно может быть нарушено при сохранных отдельных моторных и сенсорных пробах.",
        "Maintaining an upright posture depends on coordination and integration. It can fail despite preserved individual motor and sensory findings.",
        "Тік қалыпты ұстау үйлесім мен сигналдардың бірігуіне тәуелді. Жеке сезімдік және қимыл сынақтары сақталса да, бұл қызмет бұзылуы мүмкін."
      ],
      1,
      [
        [
          "only",
          [
            "Указать трудность только при ходьбе.",
            "Report difficulty in walking only.",
            "Тек жүру қиындығын жазу."
          ],
          0,
          [
            "Важно заметить, что пострадало и сидение.",
            "Sitting was affected too.",
            "Отыру да қиындаған."
          ]
        ],
        [
          "postural",
          [
            "Описать нарушение удержания позы сидя и стоя без зарегистрированного пареза.",
            "Describe difficulty holding sitting and standing posture without a reported paresis.",
            "Тіркелген парезсіз отыру мен тұру қалпын ұстаудың қиындығын сипаттау."
          ],
          [
            "На осмотре аномальное удержание позы было ведущей находкой.",
            "Impaired posture was the main examination finding.",
            "Қалып ұстаудың бұзылуы негізгі тексеру белгісі болған."
          ],
          [
            "Затруднение позы не эквивалентно потере силы.",
            "Postural difficulty is not equivalent to weakness.",
            "Қалып қиындығы күш жоғалуына тең емес."
          ]
        ],
        [
          "sensory",
          [
            "Записать потерю чувствительности как установленную причину.",
            "Record sensory loss as the established cause.",
            "Сезім жоғалуын дәлелденген себеп деп жазу."
          ],
          [
            "Других сенсорных нарушений при описанном осмотре не нашли.",
            "No other sensory abnormalities were found on the reported examination.",
            "Сипатталған тексеруде басқа сезім бұзылысы табылмаған."
          ],
          [
            "Не добавляйте непоказанную модальность.",
            "Do not add an unreported sensory deficit.",
            "Берілмеген сезім тапшылығын қоспаңыз."
          ]
        ]
      ]
    ],
    [
      "limbs",
      [
        "Рука, нога и осевая поза",
        "Limbs and axial posture",
        "Аяқ-қол және дене қалпы"
      ],
      1,
      [
        "Что показывают нормальные пробы конечностей?",
        "What do normal limb tests establish?",
        "Аяқ-қол сынақтарының қалыпты болуы нені көрсетеді?"
      ],
      [
        "Координация отдельных конечностей и удержание осевой позы перекрываются, но не тождественны. Нормальные целевые движения не исключают астазию.",
        "Limb coordination and axial posture overlap but are not identical. Normal targeted movements do not exclude astasia.",
        "Аяқ-қол үйлесімі мен дене қалпын ұстау ішінара ортақ, бірақ бірдей емес. Нысаналы қимылдың қалыптылығы астазияны жоққа шығармайды."
      ],
      2,
      [
        [
          "global",
          [
            "Считать все координаторные функции нормальными.",
            "Call all coordination normal.",
            "Барлық үйлесімді қалыпты деу."
          ],
          0,
          [
            "Поза не оценивается пальценосовой пробой.",
            "Finger-to-nose does not measure upright posture.",
            "Саусақ-мұрын сынағы тік қалыпты өлшемейді."
          ]
        ],
        [
          "dysmetria",
          [
            "Записать положительную пальценосовую пробу.",
            "Record an abnormal finger-to-nose result.",
            "Саусақ-мұрын сынағын бұзылған деп жазу."
          ],
          1,
          [
            "Это противоречит источнику.",
            "This contradicts the source.",
            "Бұл дерекке қайшы."
          ]
        ],
        [
          "dissociation",
          [
            "Отделить сохранные движения конечностей от нарушенного удержания позы.",
            "Separate preserved limb movements from impaired posture.",
            "Сақталған аяқ-қол қимылын бұзылған қалып ұстаудан ажырату."
          ],
          [
            "В источнике нарушения быстрых чередующихся движений также не отмечено.",
            "Rapid alternating movement impairment was also not found.",
            "Жылдам алма-кезек қимылдың бұзылысы да байқалмаған."
          ],
          [
            "Совокупность проб поддерживает избирательность признака.",
            "The combination supports a selective finding.",
            "Сынақтар жиынтығы белгінің іріктелуін қолдайды."
          ]
        ]
      ]
    ],
    [
      "image",
      [
        "Где расположен очаг?",
        "Where is the lesion?",
        "Ошақ қай жерде?"
      ],
      2,
      [
        "Как точно сохранить результат МРТ?",
        "How should the MRI result be recorded accurately?",
        "МРТ нәтижесін қалай дәл сақтау керек?"
      ],
      [
        "Постеролатеральный таламус — измеренная область. По размеру очага нельзя считать все соседние ядра вовлечёнными или отождествлять изображение с записью нейронов.",
        "The posterolateral thalamus is the reported region. Lesion size does not show that all nearby nuclei were involved or substitute for neural recordings.",
        "Артқы-бүйір таламус — тіркелген аймақ. Ошақ өлшемі көрші ядролардың бәрі қатысқанын көрсетпейді әрі нейрон жазбасын алмастырмайды."
      ],
      0,
      [
        [
          "left",
          [
            "Записать небольшой левый заднелатеральный таламический инфаркт.",
            "Record a small left posterolateral thalamic infarct.",
            "Сол жақ артқы-бүйір таламустың шағын инфарктісін жазу."
          ],
          2,
          [
            "Это совпадает с локализацией в статье.",
            "That matches the article’s localization.",
            "Бұл мақаладағы ошақ орнына сәйкес."
          ]
        ],
        [
          "cerebellar",
          [
            "Назвать его прямым поражением мозжечка.",
            "Call this direct cerebellar injury.",
            "Мұны мишықтың тікелей зақымы деу."
          ],
          [
            "Авторы указали таламус, а не мозжечок.",
            "The authors localized it to the thalamus, not cerebellum.",
            "Авторлар мишықты емес, таламусты атаған."
          ],
          [
            "Релейный узел не равен источнику всех сигналов.",
            "A relay is not the origin of all its inputs.",
            "Реле барлық кірістің көзі емес."
          ]
        ],
        [
          "bilateral",
          [
            "Записать двусторонний таламический инфаркт.",
            "Record bilateral thalamic infarction.",
            "Екі жақты таламус инфарктісін жазу."
          ],
          [
            "В описании указан один очаг слева.",
            "The report describes one left-sided lesion.",
            "Мақалада бір сол жақ ошақ берілген."
          ],
          [
            "Поза может пострадать и при односторонней находке.",
            "An upright-posture deficit can follow a unilateral finding.",
            "Қалып бұзылысы біржақты ошақта да болуы мүмкін."
          ]
        ]
      ]
    ],
    [
      "region",
      [
        "Область не равна функции",
        "Region is not function",
        "Аймақ қызметке тең емес"
      ],
      2,
      [
        "Следует ли из метки VPL–LP полный чувствительный синдром?",
        "Does the VPL–LP label establish a full sensory syndrome?",
        "VPL–LP атауы толық сезім синдромын дәлелдей ме?"
      ],
      [
        "Таламические релейные области связаны с несколькими сетями. При небольшом очаге название области не определяет, какие связи нарушены в достаточной степени, чтобы вызвать клинические признаки.",
        "Thalamic relay regions connect to multiple networks. With a small lesion, the regional label alone does not show which connections are impaired enough to produce clinical signs.",
        "Таламустың релейлік аймақтары бірнеше желімен байланысады. Шағын ошақтың аймақ атауы клиникалық белгі туғызатындай бұзылған байланысты анықтамайды."
      ],
      1,
      [
        [
          "all-sensation",
          [
            "По названию области вписать утрату всех видов чувствительности.",
            "Infer loss of all sensation from the regional label.",
            "Аймақ атауынан барлық сезімнің жоғалуын шығару."
          ],
          0,
          [
            "Осмотр не подтверждает такой синдром.",
            "The exam does not support that syndrome.",
            "Тексеру мұндай синдромды қолдамайды."
          ]
        ],
        [
          "restricted",
          [
            "Оставить региональную локализацию и отдельно перечислить сохранные функции.",
            "Keep regional localization separate from preserved findings.",
            "Аймақ орнын және сақталған қызметтерді бөлек көрсету."
          ],
          [
            "Очаг описан в зоне VPL–LP, но новых сенсорных нарушений при осмотре не нашли.",
            "The lesion was assigned to VPL–LP, but no additional sensory abnormality was found on examination.",
            "Ошақ VPL–LP аймағында сипатталған, бірақ тексеруде қосымша сезім бұзылысы табылмаған."
          ],
          [
            "Видимая область не заменяет функциональную карту.",
            "An imaged region is not a functional map.",
            "Көрінген аймақ қызметтік картаны алмастырмайды."
          ]
        ],
        [
          "dismiss",
          [
            "Отвергнуть МРТ, раз грубого чувствительного дефицита нет.",
            "Reject MRI because a gross sensory deficit is absent.",
            "Айқын сезім тапшылығы жоқ болғандықтан МРТ-ны жоққа шығару."
          ],
          2,
          [
            "Нормальная отдельная проба не отменяет структурной находки.",
            "A preserved test does not erase a structural finding.",
            "Қалыпты жеке сынақ құрылымдық белгіні жоққа шығармайды."
          ]
        ]
      ]
    ],
    [
      "network",
      [
        "Гипотеза о пути",
        "A pathway hypothesis",
        "Жол туралы болжам"
      ],
      3,
      [
        "Как связать очаг с позой, сохранив доказательность?",
        "How should lesion and posture be linked without overclaiming?",
        "Ошақ пен дене қалпын дәлел шегінде қалай байланыстырамыз?"
      ],
      [
        "Таламус участвует в передаче информации о равновесии и пространственной ориентации. По клинике и МРТ можно предложить вклад этой сети, но не подтвердить проведение отдельных волокон.",
        "The thalamus helps relay signals involved in balance and spatial orientation. Clinical and MRI evidence supports discussing network involvement, not proving conduction in individual fibers.",
        "Таламус тепе-теңдік пен кеңістіктік бағдар сигналдарын жеткізуге қатысады. Клиника мен МРТ желі ықпалын болжауға мүмкіндік береді, жеке талшық өткізгіштігін растамайды."
      ],
      1,
      [
        [
          "proven",
          [
            "Записать разрыв пути как измеренный.",
            "Record pathway interruption as measured.",
            "Жолдың үзілуін өлшенген деп жазу."
          ],
          3,
          [
            "В отчёте прямо указана необходимость дополнительной проверки.",
            "The report explicitly notes that further verification is needed.",
            "Мақала қосымша растау керегін нақты көрсетеді."
          ]
        ],
        [
          "hypothesis",
          [
            "Представить вестибулоцеребеллярную гипотезу с оговоркой.",
            "Present the vestibulocerebellar hypothesis with a caveat.",
            "Вестибулоцеребеллярлық болжамды шектеуімен беру."
          ],
          [
            "Сопоставлены поведение и место очага, а не физиологический сигнал пути.",
            "The study compared behavior and lesion site, not a pathway’s physiological signal.",
            "Зерттеу жолдың физиологиялық сигналын емес, мінез-құлық пен ошақ орнын салыстырған."
          ],
          [
            "Гипотеза совместима с наблюдением, но не доказана напрямую.",
            "The hypothesis is compatible with the observation but not proved directly.",
            "Болжам бақылауға сай, бірақ тікелей дәлелденбеген."
          ]
        ],
        [
          "no-network",
          [
            "Исключить вклад сети из-за нормальных проб конечностей.",
            "Rule out a network contribution because limb tests were normal.",
            "Аяқ-қол қалыпты болғандықтан желі ықпалын жоққа шығару."
          ],
          1,
          [
            "Обследованы другие функции, не сам путь удержания позы.",
            "The tasks assess other functions, not the upright-posture pathway itself.",
            "Сынақтар тік қалып жолының өзін емес, басқа қызметтерді бағалайды."
          ]
        ]
      ]
    ],
    [
      "course",
      [
        "Изменение во времени",
        "Change over time",
        "Уақыт өте өзгеруі"
      ],
      4,
      [
        "Как описать это улучшение, не превращая его в прогноз?",
        "How can improvement be described without making a prognosis?",
        "Жақсаруды болжамға айналдырмай қалай сипаттаймыз?"
      ],
      [
        "Динамика относится к одному пациенту. Исчезновение признака не доказывает, что исчез структурный очаг или как произошло улучшение.",
        "The time course describes one person. Loss of the sign does not establish lesion disappearance or the recovery mechanism.",
        "Уақыт барысы бір адамға қатысты. Белгінің жоғалуы ошақтың жойылғанын немесе жақсару механизмін дәлелдемейді."
      ],
      2,
      [
        [
          "always",
          [
            "Предсказать 15-дневное восстановление всем таким пациентам.",
            "Predict 15-day recovery for every similar patient.",
            "Барлық ұқсас пациентке 15 күндік қалпына келуді болжау."
          ],
          4,
          [
            "Одно наблюдение не задаёт универсальный срок.",
            "One observation does not establish a universal time course.",
            "Бір бақылау әмбебап мерзім белгілемейді."
          ]
        ],
        [
          "scan",
          [
            "Объявить инфаркт исчезнувшим на повторной МРТ.",
            "Declare the infarct gone on repeat MRI.",
            "Қайталап түсірілген МРТ-да инфаркт жоғалды деу."
          ],
          [
            "Описана динамика равновесия, а не исчезновение очага.",
            "The report describes balance recovery, not disappearance of the lesion.",
            "Мақала ошақтың жоғалуын емес, тепе-теңдіктің жақсаруын сипаттайды."
          ],
          [
            "Клинический признак и изображение не одно и то же.",
            "A clinical sign and an image are not the same outcome.",
            "Клиникалық белгі мен сурет бір нәтиже емес."
          ]
        ],
        [
          "case",
          [
            "Указать улучшение в пределах описанного срока у этого пациента.",
            "Report improvement over the documented interval in this patient.",
            "Осы пациенттің сипатталған мерзімдегі жақсаруын көрсету."
          ],
          [
            "Вывод относится только к изменению равновесия в этом наблюдении.",
            "The conclusion concerns balance change in this case only.",
            "Тұжырым осы жағдайдағы тепе-теңдік өзгерісіне қатысты."
          ],
          [
            "Механизм восстановления не измеряли.",
            "The recovery mechanism was not measured.",
            "Қалпына келу механизмі өлшенбеген."
          ]
        ]
      ]
    ]
  ]
};
export function m14R30(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m14R30Id,moduleId:14,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Misumi, Nishida & Araki (2006). Astasia in a patient with unilateral thalamic infarction: clinical and MRI study.","href":"https://pubmed.ncbi.nlm.nih.gov/17260808/"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/14/cases?lang="+language,title:L(["Задачи модуля 14","Module 14 cases","14-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-14-"+m14R30Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
