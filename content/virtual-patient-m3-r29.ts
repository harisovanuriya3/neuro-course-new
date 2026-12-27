import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m3R29Id = "cargo-on-two-tracks";
const meta = {
  "title": [
    "Две карты груза",
    "Two cargo maps",
    "Жүктің екі картасы"
  ],
  "opening": [
    "На экране отмечены условные частицы в отростке. Сопоставьте последовательные карты.",
    "The display marks simulated particles in a neurite. Compare successive maps.",
    "Экранда өсіндідегі шартты бөлшектер белгіленген. Карталарды ретімен салыстырыңыз."
  ],
  "summary": [
    "В модели снижение направленного транспорта уменьшает доставку груза к окончанию прежде, чем меняется регистрация импульсов. Статическое распределение не показывает направление или молекулярную причину.",
    "Reduced directed transport lowers terminal cargo before the spike trace changes. A static distribution does not establish direction or molecular cause.",
    "Бағытталған тасымал азайса, импульс жазбасы өзгермей тұрып ұшқа жеткізу кемиді. Статикалық карта бағытты не молекулалық себепті анықтамайды."
  ],
  "profile": [
    "Цифровая учебная модель",
    "Digital teaching model",
    "Цифрлық оқу моделі"
  ],
  "adaptation": [
    "Статья обосновывает принцип; её записи, числа и процедуры не воспроизведены.",
    "The study supports the principle; its recordings, numbers and procedures are not reproduced.",
    "Мақала принципті негіздейді; оның жазбалары, сандары және әдісі қайталанбайды."
  ],
  "hint": [
    "Сопоставьте численные результаты и контроль.",
    "Compare the numbers and their control.",
    "Сандар мен бақылауды салыстырыңыз."
  ],
  "citation": "Vale et al. (1985). Identification of a novel force-generating protein, kinesin, involved in microtubule-based motility",
  "href": "https://pubmed.ncbi.nlm.nih.gov/3926325/"
} as const;
const rows = [
  {
    "key": "track",
    "correct": 1,
    "title": [
      "Направление движения",
      "Direction of travel",
      "Қозғалу бағыты"
    ],
    "situation": [
      "На карте виртуального аксона видны частицы.",
      "A virtual axon map shows particles.",
      "Виртуалды аксон картасында бөлшектер көрінеді."
    ],
    "newData": [
      "Сома слева, окончание справа; есть два кадра.",
      "Soma left, terminal right; two frames are available.",
      "Сома солда, ұшы оңда; екі кадр бар."
    ],
    "task": [
      "Как определить направление?",
      "How can direction be identified?",
      "Бағытты қалай анықтаймыз?"
    ],
    "mechanism": [
      "Направление — изменение положения той же частицы во времени, а не её яркость или конечное положение.",
      "Direction is a change in position of the same particle over time, not brightness or final location.",
      "Бағыт — сол бөлшектің уақыт өте орын ауыстыруы, жарықтық та, соңғы орын да емес."
    ],
    "options": [
      [
        "1",
        [
          "Посмотреть последний кадр.",
          "Use the final frame alone.",
          "Тек соңғы кадрды қарау."
        ],
        [
          "Виден груз у окончания без исходного положения.",
          "Terminal cargo is visible without a starting point.",
          "Ұштағы жүк көрінеді, бастапқы орны жоқ."
        ],
        [
          "Один кадр не показывает траекторию.",
          "One frame cannot show a trajectory.",
          "Бір кадр траекторияны көрсетпейді."
        ]
      ],
      [
        "2",
        [
          "Проследить одну метку между кадрами.",
          "Track the same label between frames.",
          "Кадрлар арасында сол белгіні қадағалау."
        ],
        [
          "Метка сместилась от сомы вправо.",
          "A mark moves rightward away from the soma.",
          "Белгі сомадан оңға жылжыды."
        ],
        [
          "Это антероградное движение в заданных координатах.",
          "That is anterograde motion in these coordinates.",
          "Бұл берілген координаттағы антероградтық қозғалыс."
        ]
      ],
      [
        "3",
        [
          "Измерить яркость.",
          "Measure brightness.",
          "Жарықтықты өлшеу."
        ],
        [
          "Яркость изменилась и у неподвижной метки.",
          "Brightness changed even for a stationary label.",
          "Қозғалмаған белгінің жарықтығы да өзгерді."
        ],
        [
          "Яркость не имеет направления пути.",
          "Brightness does not encode direction.",
          "Жарықтық жол бағытын көрсетпейді."
        ]
      ]
    ]
  },
  {
    "key": "both",
    "correct": 2,
    "title": [
      "Два направления",
      "Two directions",
      "Екі бағыт"
    ],
    "situation": [
      "Наставник открывает последовательность кадров.",
      "The mentor opens the image sequence.",
      "Тәлімгер кадрлар тізбегін ашады."
    ],
    "newData": [
      "За интервал 12 частиц прошли к окончанию, 6 к соме.",
      "Over one interval 12 particles move terminalward, 6 soma-ward.",
      "Бір аралықта ұшқа 12, сомаға 6 бөлшек жылжыды."
    ],
    "task": [
      "Что сообщает обратное движение?",
      "What does reverse movement reveal?",
      "Кері қозғалыс нені көрсетеді?"
    ],
    "mechanism": [
      "Антероградный и ретроградный потоки могут сосуществовать. Эти числа оценивают прохождение меток, но не идентифицируют мотор каждой частицы.",
      "Anterograde and retrograde streams can coexist. Counts measure labeled traffic, not the motor on every particle.",
      "Антероградтық және ретроградтық ағын қатар болуы мүмкін. Санақ белгіленген ағынды өлшейді, әр бөлшек моторын анықтамайды."
    ],
    "options": [
      [
        "1",
        [
          "Только доставка к окончанию возможна.",
          "Only terminalward transport occurs.",
          "Тек ұшқа тасымал бар."
        ],
        [
          "Шесть траекторий направлены к соме.",
          "Six trajectories point toward the soma.",
          "Алты траектория сомаға бағытталған."
        ],
        [
          "Односторонняя схема не подходит.",
          "A one-way scheme does not fit.",
          "Бір бағытты сызба сәйкес емес."
        ]
      ],
      [
        "2",
        [
          "Каждый мотор определён по цвету.",
          "Every motor is identified by color.",
          "Әр мотор түсімен анықталған."
        ],
        [
          "Цвет отмечает груз, а не мотор.",
          "Color labels cargo, not the motor.",
          "Түс моторды емес, жүкті белгілейді."
        ],
        [
          "Мотор не измерен напрямую.",
          "The motor was not measured directly.",
          "Мотор тікелей өлшенбеген."
        ]
      ],
      [
        "3",
        [
          "Доставка и возврат происходят одновременно.",
          "Delivery and return coexist.",
          "Жеткізу мен қайту қатар жүреді."
        ],
        [
          "В журнале сохранены оба числа, 12 и 6.",
          "The log retains both counts, 12 and 6.",
          "Журналда 12 және 6 сандары сақталды."
        ],
        [
          "Два направления надо считать отдельно.",
          "Count the two directions separately.",
          "Екі бағытты бөлек санау керек."
        ]
      ]
    ]
  },
  {
    "key": "motion",
    "correct": 0,
    "title": [
      "Поток и скорость",
      "Flux versus speed",
      "Ағын және жылдамдық"
    ],
    "situation": [
      "В новой цифровой серии у входа меньше грузовых меток.",
      "In another digital run fewer cargo labels start moving.",
      "Жаңа цифрлық серияда азырақ жүк белгісі қозғала бастайды."
    ],
    "newData": [
      "За такой же интервал через отметку проходит меньше меток; скорости отдельных прошедших частиц не изменились.",
      "Fewer labels cross in the same interval, but the speeds of passing particles are unchanged.",
      "Сол аралықта белгі арқылы азырақ бөлшек өтеді, бірақ өткен жеке бөлшектердің жылдамдығы өзгермейді."
    ],
    "task": [
      "Какие величины здесь не равнозначны?",
      "Which measures are not equivalent?",
      "Қай шамалар тең емес?"
    ],
    "mechanism": [
      "Поток учитывает число частиц, пересекающих метку за время; скорость описывает изменение положения одной частицы. Меньший поток не обязан означать более медленный мотор.",
      "Flux counts particles crossing a mark per time; speed tracks single-particle displacement. Lower flux need not mean a slower motor.",
      "Ағын уақыт бірлігінде шектен өткен бөлшек санын, жылдамдық бір бөлшектің орын ауысуын сипаттайды. Аз ағын мотор баяулағанын міндетті түрде білдірмейді."
    ],
    "options": [
      [
        "1",
        [
          "Поток уменьшился без замедления видимых частиц.",
          "Flux fell without slowing those tracked particles.",
          "Ағын азайды, бақыланған бөлшектер баяулаған жоқ."
        ],
        [
          "Траектории пересекают отметку реже, но имеют прежний наклон.",
          "Trajectories cross less often but retain their slopes.",
          "Траекториялар азырақ өтеді, бірақ көлбеулігі сол күйінде."
        ],
        [
          "Число и скорость разделены.",
          "Count and speed are distinct.",
          "Сан мен жылдамдық бөлек."
        ]
      ],
      [
        "2",
        [
          "Скорость сократилась пропорционально числу.",
          "Speed fell in proportion to count.",
          "Жылдамдық санға пропорционалды төмендеді."
        ],
        [
          "Наклон отдельных пройденных траекторий не менялся.",
          "Individual trajectory slopes did not change.",
          "Жеке траектория көлбеулігі өзгермеді."
        ],
        [
          "Счёт сам по себе не скорость.",
          "Count alone is not speed.",
          "Санның өзі жылдамдық емес."
        ]
      ],
      [
        "3",
        [
          "Груз перестал двигаться совсем.",
          "Cargo stops moving entirely.",
          "Жүк толық тоқтады."
        ],
        [
          "Движущиеся метки остаются.",
          "Moving labels remain visible.",
          "Қозғалатын белгілер әлі бар."
        ],
        [
          "Меньше событий не означает ноль.",
          "Fewer events does not mean none.",
          "Оқиға азайса да, нөл емес."
        ]
      ]
    ]
  },
  {
    "key": "delivery",
    "correct": 2,
    "title": [
      "Изменить один поток",
      "Change one transport stream",
      "Бір ағынды өзгерту"
    ],
    "situation": [
      "Цифровой переключатель ослабляет антероградную доставку без изменения обратного потока, синтеза или распада.",
      "A software switch reduces terminalward delivery without changing reverse input, synthesis or degradation.",
      "Цифрлық ауыстырғыш кері ағынды, түзілу мен ыдырауды өзгертпей, ұшқа жеткізуді азайтады."
    ],
    "newData": [
      "К окончанию: 12 → 3; к соме по-прежнему 6 за интервал.",
      "Terminalward: 12 to 3; soma-ward remains 6 per interval.",
      "Ұшқа: 12-ден 3-ке; сомаға бір аралықта әлі 6."
    ],
    "task": [
      "Какая переменная изменилась непосредственно?",
      "Which variable changed directly?",
      "Тікелей қай айнымалы өзгерді?"
    ],
    "mechanism": [
      "Ассиметричное уменьшение потока при фиксированных иных членах выделяет модельную доставку. Меньшее поступление к окончанию не требует роста обратного транспорта.",
      "An asymmetric decrease with other terms fixed isolates modeled delivery. Reduced terminal input does not require increased retrograde transport.",
      "Басқа шамалар тұрақтыда біржақты азаю модельдік жеткізуді бөледі. Ұшқа кіріс азаюы кері тасымалдың артуын қажет етпейді."
    ],
    "options": [
      [
        "1",
        [
          "Возврат вырос до 12.",
          "Return traffic rose to 12.",
          "Кері ағын 12-ге артты."
        ],
        [
          "Обратная дорожка всё ещё показывает 6.",
          "The reverse trace still counts six.",
          "Кері арна әлі алтыны көрсетеді."
        ],
        [
          "Числа потоков не взаимозаменяемы.",
          "Direction counts are not interchangeable.",
          "Бағыт сандары бірін-бірі алмастырмайды."
        ]
      ],
      [
        "2",
        [
          "Снизился синтез груза.",
          "Cargo synthesis declined.",
          "Жүктің түзілуі азайды."
        ],
        [
          "Параметр синтеза не переключали.",
          "Synthesis was not changed.",
          "Түзілу параметрі өзгермеген."
        ],
        [
          "Не приписывайте эффект неизменённой переменной.",
          "Do not attribute the result to a fixed variable.",
          "Әсерді өзгермеген айнымалыға телімеңіз."
        ]
      ],
      [
        "3",
        [
          "Снизилась доставка к окончанию при сохранном возврате.",
          "Terminalward delivery fell with return unchanged.",
          "Кері ағын сақталып, ұшқа жеткізу азайды."
        ],
        [
          "Вперёд стало 3 вместо 12.",
          "Forward count is now 3 instead of 12.",
          "Алға қарай 12 орнына 3 болды."
        ],
        [
          "Контроль выделяет направление изменения.",
          "The control isolates the affected direction.",
          "Бақылау өзгерген бағытты бөледі."
        ]
      ]
    ]
  },
  {
    "key": "electrical",
    "correct": 1,
    "title": [
      "Груз и электрический сигнал",
      "Cargo and electrical signals",
      "Жүк және электр сигналы"
    ],
    "situation": [
      "Один канал измеряет груз, другой — импульсы аксона.",
      "One channel measures cargo; another records spikes.",
      "Бір арна жүкке, екіншісі аксон импульстеріне арналған."
    ],
    "newData": [
      "При сниженной доставке краткая электрическая проба всё ещё показывает 10/10 импульсов.",
      "With delivery reduced, the short electrical test still records 10/10 spikes.",
      "Жеткізу азайса да, қысқа электр сынамасы әлі 10/10 импульс тіркейді."
    ],
    "task": [
      "Что соответствует обоим измерениям?",
      "What fits both measures?",
      "Екі өлшемге не сәйкес келеді?"
    ],
    "mechanism": [
      "Перевозка груза и распространение импульса измеряют разные процессы и имеют разный масштаб времени. Краткая сохранность импульсов не гарантирует долгую сохранность функции окончания.",
      "Cargo movement and electrical propagation are different processes on different timescales. Briefly preserved spikes do not establish long-term terminal function.",
      "Жүк тасымалы мен импульс таралуы уақыт ауқымы бөлек үдерістер. Импульстің қысқа сақталуы ұш қызметінің ұзақ сақталуына кепіл емес."
    ],
    "options": [
      [
        "1",
        [
          "Импульс доставил ровно столько же груза.",
          "The spike restored the same cargo delivery.",
          "Импульс дәл сондай жүк жеткізді."
        ],
        [
          "Канал груза остаётся сниженным.",
          "Cargo delivery remains reduced.",
          "Жүк арнасының көрсеткіші әлі төмен."
        ],
        [
          "Импульс не является частью счёта груза.",
          "A spike is not a cargo count.",
          "Импульс жүк санағы емес."
        ]
      ],
      [
        "2",
        [
          "Короткое проведение сохранено при сниженной доставке.",
          "Short-term propagation persists despite reduced cargo delivery.",
          "Жеткізу азайса да қысқа импульс өткізу сақталған."
        ],
        [
          "10/10 есть на электрической дорожке, не на карте груза.",
          "10/10 is a spike count, not a cargo result.",
          "10/10 — жүк емес, импульс санағы."
        ],
        [
          "Два канала нельзя подменять друг другом.",
          "The channels are not interchangeable.",
          "Арналар бірін-бірі алмастырмайды."
        ]
      ],
      [
        "3",
        [
          "Транспорт полностью доказан по ЭМГ.",
          "EMG proves transport is intact.",
          "ЭМГ тасымалдың сақталғанын дәлелдейді."
        ],
        [
          "В модели записан аксонный импульс, не ЭМГ.",
          "The model records axon spikes, not EMG.",
          "Модель ЭМГ емес, аксон импульсін тіркейді."
        ],
        [
          "Электрическая запись не заменяет карту груза.",
          "Electrical recordings do not replace cargo tracking.",
          "Электр жазбасы жүк картасын алмастырмайды."
        ]
      ]
    ]
  },
  {
    "key": "report",
    "correct": 0,
    "title": [
      "Предел наблюдения",
      "Limits of the observation",
      "Бақылаудың шегі"
    ],
    "situation": [
      "Сопоставьте метки потока и импульсов.",
      "Compare traffic and spike markers.",
      "Ағын мен импульс белгілерін салыстырыңыз."
    ],
    "newData": [
      "Все траектории и числа условны.",
      "All traces and counts are fictional.",
      "Барлық траекториялар мен сандар шартты."
    ],
    "task": [
      "Какой итог допустим?",
      "Which conclusion is warranted?",
      "Қай қорытынды негізді?"
    ],
    "mechanism": [
      "Микротрубочковые моторы могут обеспечивать направленное перемещение груза. Направление на карте, молекулярная причина и функция окончания — отдельные вопросы.",
      "Microtubule motors can enable directed cargo movement. Map direction, molecular cause and terminal function are separate questions.",
      "Микротүтікше моторлары жүктің бағытталған қозғалуын қамтамасыз ете алады. Картадағы бағыт, молекулалық себеп және ұш қызметі бөлек сұрақтар."
    ],
    "options": [
      [
        "1",
        [
          "В модели выделена потеря доставки к окончанию, а не причина болезни.",
          "The model isolates reduced terminal delivery, not a disease cause.",
          "Модель ұшқа жеткізу азаюын бөледі, ауру себебін емес."
        ],
        [
          "В итоговой записи источники доказательств раздельны.",
          "The note separates the evidence sources.",
          "Есепте дәлел көздері бөлек."
        ],
        [
          "Причинность ограничена цифровым переключателем.",
          "Causality is limited to the digital control.",
          "Себептік қорытынды цифрлық бақылаумен шектеледі."
        ]
      ],
      [
        "2",
        [
          "Три частицы — диагностический порог.",
          "Three particles define a diagnostic cutoff.",
          "Үш бөлшек — диагноз шегі."
        ],
        [
          "Нет клинических данных для порога.",
          "No clinical data define a cutoff.",
          "Диагноз шегін анықтайтын дерек жоқ."
        ],
        [
          "Эти числа не клинические.",
          "These are not clinical quantities.",
          "Бұл клиникалық көрсеткіш емес."
        ]
      ],
      [
        "3",
        [
          "Сохранный импульс исключает все долгие изменения.",
          "Preserved spikes exclude every long-term change.",
          "Сақталған импульс барлық ұзақ өзгерісті жоққа шығарады."
        ],
        [
          "Длительный исход не наблюдали.",
          "Long-term outcomes were not observed.",
          "Ұзақ нәтиже бақыланбаған."
        ],
        [
          "Краткое наблюдение не заменяет длительное.",
          "Brief observation cannot replace long follow-up.",
          "Қысқа бақылау ұзақ бақылауды алмастырмайды."
        ]
      ]
    ]
  }
] as const;

export function m3R29(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m3R29Id,moduleId:3,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R29Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
