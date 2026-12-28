import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m4R31Id = "between-two-fast-peaks";
const meta = {
  "title": [
    "Метки вдоль волокна",
    "Markers along a fiber",
    "Талшық бойындағы белгілер"
  ],
  "opening": [
    "На условной схеме волокна несколько датчиков. Сопоставьте записи в разных точках.",
    "A simulated fiber has several sensors. Compare their recordings.",
    "Шартты талшықта бірнеше датчик бар. Олардың жазбаларын салыстырыңыз."
  ],
  "summary": [
    "Между узлами сигнал распространяется пассивно; быстрый импульс восстанавливается в активных узлах. В модели пропуск узла оставляет следующий ниже порога.",
    "Signal spreads passively between nodes and regenerates at active nodes. In this model skipping a node leaves the next site below threshold.",
    "Түйіндер арасында сигнал пассивті таралады, белсенді түйінде жылдам импульс қайта түзіледі. Модельде бір түйін өшсе, келесі орын табалдырықтан төмен қалады."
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
  "citation": "Huxley & Stämpfli (1949). Evidence for saltatory conduction in peripheral myelinated nerve fibres",
  "href": "https://pubmed.ncbi.nlm.nih.gov/18144923/"
} as const;
const rows = [
  {
    "key": "layout",
    "correct": 1,
    "title": [
      "Карта датчиков",
      "Sensor layout",
      "Датчик картасы"
    ],
    "situation": [
      "Тренажёр рисует три узла N0–N2.",
      "The simulator plots nodes N0–N2.",
      "Симулятор N0–N2 үш түйінді көрсетеді."
    ],
    "newData": [
      "Ещё один датчик стоит между N0 и N1.",
      "Another sensor sits between N0 and N1.",
      "Тағы бір датчик N0 мен N1 арасында тұр."
    ],
    "task": [
      "Зачем держать межузловую запись отдельно?",
      "Why keep the internodal trace separate?",
      "Түйінаралық жазбаны бөлек неге сақтаймыз?"
    ],
    "mechanism": [
      "Между активными участками ток распространяется пассивно, а в узлах может возникать регенеративный импульс. Два типа записи проверяют разные части механизма.",
      "Between active sites current spreads passively; regenerative spikes can occur at nodes. Both recording types probe different parts of that process.",
      "Белсенді аймақтар арасында ток пассивті таралады, түйіндерде регенеративті импульс туа алады. Екі жазба механизмнің бөлек бөлігін тексереді."
    ],
    "options": [
      [
        "1",
        [
          "Считать каждый датчик эквивалентом узла.",
          "Treat every sensor as a node.",
          "Әр датчикті түйін деп санау."
        ],
        [
          "Средняя метка стоит в межузловом участке.",
          "The middle marker is internodal.",
          "Ортаңғы белгі түйіндер арасында."
        ],
        [
          "Датчик не создаёт регенерацию.",
          "A sensor does not regenerate a spike.",
          "Датчик импульсті қайта тудырмайды."
        ]
      ],
      [
        "2",
        [
          "Сравнить плавный подъём и быстрый фронт по месту.",
          "Compare graded rise and rapid onset by location.",
          "Орын бойынша баяу жоғарылау мен жылдам фронтты салыстыру."
        ],
        [
          "Журнал помечает узловую и межузловую записи отдельно.",
          "The log separately labels nodal and internodal traces.",
          "Журнал түйіндік және түйінаралық жазбаларды бөледі."
        ],
        [
          "Так не смешиваются разные события.",
          "This keeps different events separate.",
          "Осылай оқиғалар араласпайды."
        ]
      ],
      [
        "3",
        [
          "Смотреть только последний датчик.",
          "Inspect only the final sensor.",
          "Тек соңғы датчикті қарау."
        ],
        [
          "Тогда не видно промежуточного участка.",
          "That omits the intervening segment.",
          "Аралық бөлік көрінбейді."
        ],
        [
          "Конечный ответ не раскрывает карту пути.",
          "The endpoint cannot map the full path.",
          "Соңғы жауап бүкіл жолды ашпайды."
        ]
      ]
    ]
  },
  {
    "key": "timing",
    "correct": 2,
    "title": [
      "Порядок узловых фронтов",
      "Order of nodal onsets",
      "Түйін фронттарының реті"
    ],
    "situation": [
      "Вход дан у N0; часы общие.",
      "The input is at N0; all sensors share a clock.",
      "Кіріс N0-де; датчиктердің сағаты ортақ."
    ],
    "newData": [
      "Быстрые метки в N0, N1, N2: 0,0 / 0,3 / 0,6 мс.",
      "Rapid events at N0, N1, N2 are 0.0 / 0.3 / 0.6 ms.",
      "N0, N1, N2 жылдам белгілері 0,0 / 0,3 / 0,6 мс."
    ],
    "task": [
      "Что сравнивается напрямую?",
      "What can be compared directly?",
      "Нені тікелей салыстыруға болады?"
    ],
    "mechanism": [
      "Выраженные фронты возникают последовательно, через 0,3 мс на каждом шаге этой симуляции. Последовательность не означает отсутствия сигнала между узлами.",
      "The rapid events occur successively, 0.3 ms apart in this simulation. This does not imply zero signal between nodes.",
      "Жылдам фронттар осы симуляцияда әр 0,3 мс сайын ретімен туады. Бұл түйіндер арасындағы сигнал нөл деген емес."
    ],
    "options": [
      [
        "1",
        [
          "Все узлы срабатывают одновременно.",
          "All nodes fire simultaneously.",
          "Барлық түйін бір уақытта қозады."
        ],
        [
          "Отметки отстоят на 0,3 мс.",
          "Markers are 0.3 ms apart.",
          "Белгілердің арасы 0,3 мс."
        ],
        [
          "События не синхронны.",
          "Events are not simultaneous.",
          "Оқиғалар бірмезгілдік емес."
        ]
      ],
      [
        "2",
        [
          "N2 срабатывает первым.",
          "N2 fires first.",
          "N2 бірінші қозады."
        ],
        [
          "Отметка N2 последняя.",
          "N2 has the last marker.",
          "N2 белгісі соңғы."
        ],
        [
          "Обратный ход не показан.",
          "Reverse order is not observed.",
          "Кері рет байқалмайды."
        ]
      ],
      [
        "3",
        [
          "Фронт появляется по порядку N0→N1→N2.",
          "The rapid front appears N0→N1→N2.",
          "Фронт N0→N1→N2 ретімен пайда болады."
        ],
        [
          "Два промежутка равны 0,3 мс.",
          "Both intervals equal 0.3 ms.",
          "Екі аралық та 0,3 мс."
        ],
        [
          "Это измерение порядка в заданной модели.",
          "This describes order in this model.",
          "Бұл берілген модельдегі ретті өлшейді."
        ]
      ]
    ]
  },
  {
    "key": "between",
    "correct": 0,
    "title": [
      "Не пустота между узлами",
      "There is signal between nodes",
      "Түйіндер арасында сигнал бар"
    ],
    "situation": [
      "Добавьте межузловую дорожку к трём быстрым отметкам.",
      "Add the internodal trace to the three rapid events.",
      "Үш жылдам оқиғаға түйінаралық жазбаны қосыңыз."
    ],
    "newData": [
      "Межузловой датчик показывает плавный +21 мВ без быстрого регенеративного фронта.",
      "The internodal sensor records a graded +21 mV rise with no rapid regenerative upstroke.",
      "Түйінаралық датчик жылдам регенеративті фронтсыз +21 мВ баяу жоғарылауды көрсетеді."
    ],
    "task": [
      "Как объяснить сочетание?",
      "How do the findings fit together?",
      "Нәтижелерді қалай біріктіреміз?"
    ],
    "mechanism": [
      "Местное течение тока деполяризует межузловой участок. Миелин ограничивает утечку; отсутствие местного фронта не означает отсутствие электрического сигнала.",
      "Local current depolarizes the internode. Myelin limits leakage; no local spike does not mean no electrical signal.",
      "Жергілікті ток түйінаралық аймақты деполяризациялайды. Миелин ағып кетуді шектейді; жергілікті импульс жоқ болса да, электр сигналы бар."
    ],
    "options": [
      [
        "1",
        [
          "Между узлами есть пассивное изменение напряжения.",
          "Between nodes there is passive voltage change.",
          "Түйіндер арасында пассивті кернеу өзгерісі бар."
        ],
        [
          "Кривая плавная и ненулевая.",
          "The trace is graded and nonzero.",
          "Қисық баяу және нөл емес."
        ],
        [
          "Сальтаторность не означает отсутствия тока между узлами.",
          "Saltatory propagation is not absence of internodal current.",
          "Сальтаторлық таралу түйін арасында ток жоқ деген емес."
        ]
      ],
      [
        "2",
        [
          "Сигнал буквально исчезает между узлами.",
          "The signal literally vanishes between nodes.",
          "Сигнал түйіндер арасында толық жоғалады."
        ],
        [
          "Записан подъём +21 мВ.",
          "The trace records a +21 mV rise.",
          "Жазба +21 мВ жоғарылау көрсетеді."
        ],
        [
          "Это ненулевое изменение.",
          "That is a nonzero change.",
          "Бұл нөлден өзгеше өзгеріс."
        ]
      ],
      [
        "3",
        [
          "Любой +21 мВ — местный потенциал действия.",
          "Any +21 mV rise is a local action potential.",
          "Кез келген +21 мВ — жергілікті әрекет потенциалы."
        ],
        [
          "Быстрого регенеративного фронта здесь нет.",
          "No rapid regenerative upstroke is detected here.",
          "Мұнда жылдам регенеративті фронт жоқ."
        ],
        [
          "Амплитуда сама не классифицирует событие.",
          "Amplitude alone does not classify the event.",
          "Амплитуданың өзі оқиғаны жіктемейді."
        ]
      ]
    ]
  },
  {
    "key": "next-node",
    "correct": 2,
    "title": [
      "Пропуск усиления",
      "One regeneration site removed",
      "Бір күшейту орны өшірілді"
    ],
    "situation": [
      "В цифровой копии выключена только регенерация N1; остальная геометрия прежняя.",
      "In a digital copy only N1 regeneration is disabled; geometry is unchanged.",
      "Цифрлық көшірмеде тек N1 регенерациясы өшірілді; геометрия өзгерген жоқ."
    ],
    "newData": [
      "N0 ещё даёт быстрый импульс. Порог следующего активного N2 задан +15 мВ.",
      "N0 still generates a rapid spike. The threshold at active node N2 is set at +15 mV.",
      "N0 әлі жылдам импульс тудырады. Белсенді N2 табалдырығы +15 мВ."
    ],
    "task": [
      "Что подтвердит недостаточную доставку сигнала к N2?",
      "What supports insufficient drive reaching N2?",
      "N2-ге жеткен сигналдың жеткіліксіздігін не қолдайды?"
    ],
    "mechanism": [
      "В этой модели пассивного распространения через удлинённый участок без добавочного усиления недостаточно: в N2 +5 мВ, ниже +15 мВ. Регенерация не обязана всегда пропадать при каждом пропущенном узле; это зависит от запаса возбуждения.",
      "Passive spread across the unboosted longer span is insufficient here: N2 reaches +5 mV, below +15 mV. Missing a node does not invariably cause block; it depends on the safety margin.",
      "Бұл модельде күшейтілмеген ұзағырақ аралықпен пассивті таралу жеткіліксіз: N2-де +5 мВ, +15 мВ-тан төмен. Әр өшірілген түйін міндетті түрде бөгелу емес; қозу қорына тәуелді."
    ],
    "options": [
      [
        "1",
        [
          "N0 должен исчезнуть первым.",
          "N0 must fail first.",
          "Алдымен N0 жоғалуы тиіс."
        ],
        [
          "Датчик N0 сохраняет быстрый фронт.",
          "The N0 sensor retains a rapid onset.",
          "N0 датчигі жылдам фронтты сақтайды."
        ],
        [
          "Первоначальный запуск сохранён.",
          "Initial excitation is preserved.",
          "Бастапқы қозу сақталған."
        ]
      ],
      [
        "2",
        [
          "N2 обязательно регенерирует при любом ненулевом подъёме.",
          "N2 must spike after any nonzero depolarization.",
          "Нөлден өзгеше кез келген жоғарылауда N2 импульс береді."
        ],
        [
          "Условный порог остаётся +15 мВ.",
          "The model threshold remains +15 mV.",
          "Шартты табалдырық +15 мВ күйінде."
        ],
        [
          "Пассивный подъём может остаться подпороговым.",
          "The passive rise can remain subthreshold.",
          "Пассивті жоғарылау табалдырықтан төмен қалуы мүмкін."
        ]
      ],
      [
        "3",
        [
          "В N2 только +5 мВ; быстрого фронта нет.",
          "N2 reaches only +5 mV; no rapid spike occurs.",
          "N2-де тек +5 мВ; жылдам фронт жоқ."
        ],
        [
          "Дальняя кривая подпороговая при сохранном входном импульсе.",
          "The distal trace is subthreshold despite a preserved input spike.",
          "Бастапқы импульс сақталса да, алыс қисық табалдырықтан төмен."
        ],
        [
          "Контроль отделяет начальный запуск от достаточного распространения.",
          "The control separates initiation from successful downstream spread.",
          "Бақылау бастапқы қозуды сәтті таралудан ажыратады."
        ]
      ]
    ]
  },
  {
    "key": "distance",
    "correct": 1,
    "title": [
      "Задержка и расстояние",
      "Delay and distance",
      "Кідіріс пен қашықтық"
    ],
    "situation": [
      "В исходной модели N0 и N1 разделены условными 0,3 мм.",
      "In the original model N0 and N1 are 0.3 mm apart.",
      "Бастапқы модельде N0 мен N1 арасы шартты 0,3 мм."
    ],
    "newData": [
      "Интервал фронтов 0,3 мс.",
      "Rapid events are 0.3 ms apart.",
      "Фронттар арасы 0,3 мс."
    ],
    "task": [
      "Какова средняя скорость между этими точками?",
      "What is the mean propagation speed over this interval?",
      "Осы нүктелер арасындағы орташа таралу жылдамдығы қанша?"
    ],
    "mechanism": [
      "Длина 0,3 мм, делённая на 0,3 мс, равна 1 мм/мс, или 1 м/с. Это средняя модельная скорость между точками, не локальная скорость канала.",
      "0.3 mm divided by 0.3 ms gives 1 mm/ms or 1 m/s. This is the modeled mean between sites, not local channel kinetics.",
      "0,3 мм-ді 0,3 мс-қа бөлу 1 мм/мс немесе 1 м/с береді. Бұл жергілікті арна кинетикасы емес, нүктелер арасындағы модельдік орташа жылдамдық."
    ],
    "options": [
      [
        "1",
        [
          "0,3 м/с.",
          "0.3 m/s.",
          "0,3 м/с."
        ],
        [
          "0,3 в числителе обозначает длину в мм.",
          "The numerator 0.3 is length in mm.",
          "Алымдағы 0,3 — мм-пен ұзындық."
        ],
        [
          "Нужно делить длину на время.",
          "Divide path length by time.",
          "Ұзындықты уақытқа бөліңіз."
        ]
      ],
      [
        "2",
        [
          "1 м/с.",
          "1 m/s.",
          "1 м/с."
        ],
        [
          "Численные значения длины и времени совпадают в мм и мс.",
          "Numeric length and time are equal in mm and ms.",
          "мм мен мс-пен өлшенген сан мәндері тең."
        ],
        [
          "Перевод 1 мм/мс = 1 м/с.",
          "1 mm/ms equals 1 m/s.",
          "1 мм/мс = 1 м/с."
        ]
      ],
      [
        "3",
        [
          "1000 м/с.",
          "1000 m/s.",
          "1000 м/с."
        ],
        [
          "Тысячные множители присутствуют в обеих единицах.",
          "Both units contain milli- factors.",
          "Екі бірлікте де мыңдық көбейткіш бар."
        ],
        [
          "Множители сокращаются при делении.",
          "The factors cancel in the ratio.",
          "Бөлгенде көбейткіштер қысқарады."
        ]
      ]
    ]
  },
  {
    "key": "limits",
    "correct": 0,
    "title": [
      "Предел модели",
      "Model limits",
      "Модельдің шегі"
    ],
    "situation": [
      "Записи полностью синтетические.",
      "All traces are synthetic.",
      "Барлық жазба синтетикалық."
    ],
    "newData": [
      "Проверена одна условная геометрия и один порог.",
      "One illustrative geometry and threshold were tested.",
      "Бір шартты геометрия мен бір табалдырық тексерілді."
    ],
    "task": [
      "Какой общий механизм поддержан без переноса чисел?",
      "What mechanism carries over without transferring the numbers?",
      "Сандарды телімей, қай жалпы механизмді айтамыз?"
    ],
    "mechanism": [
      "Узловая регенерация может поддерживать прохождение после пассивного межузлового распространения. Порог, расстояние и рабочий запас зависят от свойств волокна и не задаются одним примером.",
      "Nodal regeneration can sustain conduction after passive internodal spread. Threshold, distance and safety margin depend on fiber properties and are not set by one example.",
      "Түйін регенерациясы пассивті түйінаралық таралудан кейін өткізуді қолдай алады. Табалдырық, аралық пен қор талшық қасиеттеріне тәуелді; бір мысалмен белгіленбейді."
    ],
    "options": [
      [
        "1",
        [
          "Межузловое распространение и узловая регенерация дополняют друг друга.",
          "Internodal spread and nodal regeneration complement one another.",
          "Түйінаралық таралу мен түйін регенерациясы бірін-бірі толықтырады."
        ],
        [
          "Отчёт отделяет два типа сигнала.",
          "The report separates the two signal types.",
          "Есеп екі сигнал түрін ажыратады."
        ],
        [
          "Это общий принцип без универсальных чисел.",
          "This is a general principle without universal values.",
          "Бұл әмбебап сандарсыз жалпы принцип."
        ]
      ],
      [
        "2",
        [
          "+15 мВ — клиническая граница.",
          "+15 mV is a clinical cutoff.",
          "+15 мВ — клиникалық шек."
        ],
        [
          "Это настройка цифрового порога.",
          "It is a digital threshold setting.",
          "Бұл цифрлық табалдырық баптауы."
        ],
        [
          "Из модели клинический порог не следует.",
          "A clinical threshold does not follow.",
          "Модель клиникалық шек бермейді."
        ]
      ],
      [
        "3",
        [
          "Все волокна проводят со скоростью 1 м/с.",
          "Every fiber conducts at 1 m/s.",
          "Барлық талшық 1 м/с жылдамдықпен өткізеді."
        ],
        [
          "Другие волокна здесь не измеряли.",
          "No other fibers were measured.",
          "Басқа талшықтар өлшенген жоқ."
        ],
        [
          "Один цифровой путь не популяционная норма.",
          "A simulated path is not a population norm.",
          "Бір шартты жол популяция нормасы емес."
        ]
      ]
    ]
  }
] as const;

export function m4R31(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m4R31Id,moduleId:4,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-4-"+m4R31Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
