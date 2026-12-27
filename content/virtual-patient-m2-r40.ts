import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m2R40Id = "two-spells-one-chart";
const meta = {
  "title": [
    "Два рассказа об эпизодах",
    "Two Accounts of Spells",
    "Эпизодтар туралы екі әңгіме"
  ],
  "opening": [
    "Вымышленная пациентка, 38 лет, описывает два повторяющихся эпизода: то внезапно обрывается речь, то возникают более длительные неритмичные движения рук. В её карте есть видео-ЭЭГ обоих событий.",
    "A fictional 38-year-old patient describes two recurring spells: abrupt speech arrest and longer irregular arm movements. Her chart contains video-EEG of both events.",
    "Ойдан шығарылған 38 жастағы пациент екі қайталанатын эпизодты айтады: сөйлеу кенет үзіледі немесе қолдары ұзағырақ ретсіз қимылдайды. Картада екі оқиғаның бейне-ЭЭГ жазбасы бар."
  ],
  "summary": [
    "У одного пациента различные клинические события могут иметь разные механизмы; видео-ЭЭГ интерпретируют по типу события, а не одним ярлыком.",
    "One patient may have different event mechanisms; video-EEG findings should be assigned to each event type, not one blanket label.",
    "Бір пациенттің оқиғалары әртүрлі механизмнен туындауы мүмкін; бейне-ЭЭГ әр оқиғаға бөлек түсіндіріледі."
  ],
  "profile": [
    "Карточка вымышленного пациента",
    "Fictional patient chart",
    "Ойдан шығарылған пациент картасы"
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
  "citation": "El-Naggar et al. (2018), Simultaneous occurrence of nonepileptic and epileptic seizures during a single period of in-patient video-EEG monitoring",
  "href": "https://pubmed.ncbi.nlm.nih.gov/29588977/"
} as const;
const rows = [
  {
    "key": "types",
    "correct": 1,
    "title": [
      "Что повторяется",
      "What recurs",
      "Не қайталанады?"
    ],
    "situation": [
      "Близкий описывает два разных внешних вида событий.",
      "A relative describes two different appearances.",
      "Жақыны оқиғалардың сырттай екі түрін сипаттайды."
    ],
    "newData": [
      "При первом пациентка не отвечает и перестаёт говорить, при втором движения рук неритмичны и длительнее.",
      "In one she stops speaking and does not respond; in the other arm movements are irregular and prolonged.",
      "Бірінде сөзі үзіліп, жауап бермейді, екіншісінде қолы ұзағырақ ретсіз қимылдайды."
    ],
    "task": [
      "Как сначала организовать рассказ?",
      "How should the history be organized first?",
      "Алдымен әңгімені қалай жүйелейміз?"
    ],
    "mechanism": [
      "Форма, длительность и последовательность позволяют выделить фенотипы до объяснения их причины.",
      "Appearance, duration and sequence distinguish phenotypes before assigning a cause.",
      "Пішін, ұзақтық және рет себепті атамай тұрып фенотиптерді ажыратады."
    ],
    "options": [
      [
        "1",
        [
          "Объединить их в одно событие",
          "Combine them into one event",
          "Бір оқиғаға біріктіру"
        ],
        [
          "В рассказе эпизоды разные.",
          "The spells differ in the account.",
          "Әңгімеде эпизодтар бөлек."
        ],
        [
          "Один ярлык потеряет различия.",
          "One label would lose the differences.",
          "Бір атау айырманы жоғалтады."
        ]
      ],
      [
        "2",
        [
          "Отдельно описать каждый тип",
          "Describe each type separately",
          "Әр түрді бөлек сипаттау"
        ],
        [
          "Форма и длительность сохранены в карте.",
          "Appearance and duration remain documented.",
          "Пішін мен ұзақтық картада сақталады."
        ],
        [
          "Это позволит проверить соответствие записи каждому типу.",
          "This permits matching a record to each type.",
          "Бұл жазбаны әр түрмен салыстыруға мүмкіндік береді."
        ]
      ],
      [
        "3",
        [
          "Учитывать только более длинный тип",
          "Consider only the longer type",
          "Тек ұзағырақ түрді есептеу"
        ],
        [
          "Остановка речи тоже повторяется.",
          "Speech arrest also recurs.",
          "Сөйлеу үзілісі де қайталанады."
        ],
        [
          "Краткость не делает событие несущественным.",
          "Brevity does not make a spell irrelevant.",
          "Қысқалық оқиғаны маңызсыз етпейді."
        ]
      ]
    ]
  },
  {
    "key": "match",
    "correct": 2,
    "title": [
      "Совпадение с обычными событиями",
      "Matches to habitual events",
      "Әдеттегі оқиғамен сәйкестік"
    ],
    "situation": [
      "На видео есть два отмеченных отрезка.",
      "Two excerpts are marked on video.",
      "Бейнеде екі бөлік белгіленген."
    ],
    "newData": [
      "Пациентка и близкий узнают в них оба привычных события.",
      "Patient and relative recognize both habitual spells.",
      "Пациент пен жақыны екі әдеттегі эпизодты таниды."
    ],
    "task": [
      "Почему это важно?",
      "Why does this matter?",
      "Бұл неге маңызды?"
    ],
    "mechanism": [
      "Интерпретация относится к описанному типу лишь если захваченный эпизод на него похож.",
      "Interpretation applies to the reported type only if the captured event matches it.",
      "Қорытынды тіркелген эпизод сипатталған түрге ұқсаса ғана соған қатысты."
    ],
    "options": [
      [
        "1",
        [
          "Доказывает причину обоих событий",
          "It proves the cause of both spells",
          "Екі эпизод себебін дәлелдейді"
        ],
        [
          "Родные узнают внешний вид, не электрический механизм.",
          "Relatives recognize appearance, not electrical mechanism.",
          "Жақындары пішінін таниды, механизмін емес."
        ],
        [
          "Типичность не равна диагнозу.",
          "Typicality is not a diagnosis.",
          "Әдеттегі болуы диагноз емес."
        ]
      ],
      [
        "2",
        [
          "Заменяет анализ дорожек",
          "It replaces trace review",
          "Ізді талдауды алмастырады"
        ],
        [
          "Видео-ЭЭГ остаётся отдельным наблюдением.",
          "Video-EEG is a separate observation.",
          "Бейне-ЭЭГ бөлек бақылау болып қалады."
        ],
        [
          "Внешний вид и сигнал нужно сопоставить.",
          "Appearance and signal must be compared.",
          "Пішін мен сигналды салыстыру керек."
        ]
      ],
      [
        "3",
        [
          "Связывает записи с жалобами по типу",
          "It maps captured events to the complaint types",
          "Жазбаларды шағым түрлерімен байланыстырады"
        ],
        [
          "Оба отрезка узнаваемы как привычные.",
          "Both excerpts match habitual spells.",
          "Екі бөлік те әдеттегі эпизодқа сәйкес."
        ],
        [
          "Вывод можно привязывать к каждому из них.",
          "The conclusion can be tied to each one.",
          "Қорытындыны әрқайсысына бөлек байланыстыруға болады."
        ]
      ]
    ]
  },
  {
    "key": "compare",
    "correct": 0,
    "title": [
      "Два электрических контекста",
      "Two electrical contexts",
      "Екі электрлік жағдай"
    ],
    "situation": [
      "Врач просмотрел видео и электрическую запись в общей шкале времени.",
      "The clinician reviewed video and EEG on a shared clock.",
      "Дәрігер бейне мен ЭЭГ-ні ортақ уақыт шкаласында қарады."
    ],
    "newData": [
      "При остановке речи височная ритмичная активность меняет частоту и распространение. При длительных движениях такого развития на читаемых каналах нет.",
      "During speech arrest a temporal rhythm evolves in frequency and spread. That evolution is absent on readable channels during prolonged movements.",
      "Сөйлеу үзілгенде самайлық ырғақтың жиілігі мен таралуы өзгереді. Ұзақ қимылда оқылатын арналарда ондай даму жоқ."
    ],
    "task": [
      "Как следует прочитать расхождение?",
      "How should the difference be read?",
      "Айырма қалай түсіндіріледі?"
    ],
    "mechanism": [
      "Эволюция синхронно с клиническим событием несёт иной вес, чем отсутствие такого рисунка в другом событии.",
      "Evolution aligned with one event carries different evidentiary weight from absence of that pattern in another.",
      "Бір оқиғамен қатар дамитын ырғақтың дәлелдік салмағы екіншісінде ондай үлгі болмауынан бөлек."
    ],
    "options": [
      [
        "1",
        [
          "Электроклиническая связь показана для остановки речи",
          "An electroclinical link is shown for speech arrest",
          "Электроклиникалық байланыс сөйлеу үзілісінде көрінеді"
        ],
        [
          "Именно там ритм меняется во времени.",
          "Only that spell shows evolving rhythm.",
          "Тек сол эпизодта ырғақ уақыт өте өзгереді."
        ],
        [
          "Нельзя переносить эту находку на другой тип.",
          "This finding cannot be assigned to the other type.",
          "Табылған белгіні басқа түрге көшіруге болмайды."
        ]
      ],
      [
        "2",
        [
          "Оба типа имеют одинаковую электрическую запись",
          "Both types share the same electrical recording",
          "Екі түрдің электрлік жазбасы бірдей"
        ],
        [
          "Отчёт отдельно описывает различия.",
          "The report explicitly distinguishes them.",
          "Есеп айырманы бөлек сипаттайды."
        ],
        [
          "Эволюция есть не в обоих.",
          "Evolution is not present in both.",
          "Ырғақтың дамуы бір эпизодта ғана бар."
        ]
      ],
      [
        "3",
        [
          "Остановка речи была лишь движением мышц",
          "Speech arrest was merely muscle activity",
          "Сөйлеу үзілісі тек бұлшықет белсенділігі болды"
        ],
        [
          "Ритм развивался в височных отведениях.",
          "The evolving rhythm was temporal.",
          "Дамыған ырғақ самай арналарында болды."
        ],
        [
          "Его синхронность нельзя отбросить без объяснения.",
          "Its timing cannot be discarded without reason.",
          "Уақыттық сәйкестікті себепсіз алып тастауға болмайды."
        ]
      ]
    ]
  },
  {
    "key": "artifact",
    "correct": 1,
    "title": [
      "Качество второго отрезка",
      "Quality of the second segment",
      "Екінші бөліктің сапасы"
    ],
    "situation": [
      "При движениях часть дорожек закрыта мышечной примесью.",
      "Movement contaminates some channels with muscle activity.",
      "Қимыл кезінде кей арналарға бұлшықет сигналы араласқан."
    ],
    "newData": [
      "Начало и участки с остановкой движений читаются, но не каждое мгновение записи.",
      "Onset and pauses are readable, but not every instant is interpretable.",
      "Басталуы мен қимыл үзілістері оқылады, бірақ әр сәті емес."
    ],
    "task": [
      "Что ограничивает отрицательный вывод?",
      "What limits a negative inference?",
      "Теріс қорытындыны не шектейді?"
    ],
    "mechanism": [
      "Скальповая ЭЭГ может пропускать малый или глубокий очаг; артефакт снижает доступность данных дополнительно.",
      "Scalp EEG may miss a small or deep source; artifact further reduces usable evidence.",
      "Бас терісіндегі ЭЭГ шағын не терең ошақты өткізіп алуы мүмкін; артефакт деректі одан әрі азайтады."
    ],
    "options": [
      [
        "1",
        [
          "Никаких ограничений нет",
          "There are no limitations",
          "Еш шектеу жоқ"
        ],
        [
          "Часть каналов нечитаема.",
          "Some channels are unreadable.",
          "Кей арна оқылмайды."
        ],
        [
          "Пропуск нельзя считать отрицательной записью.",
          "Missing data cannot count as a negative result.",
          "Жоқ дерек теріс нәтиже емес."
        ]
      ],
      [
        "2",
        [
          "Нельзя исключить все очаговые события по отсутствию признака",
          "A missing pattern cannot rule out all focal events",
          "Белгінің болмауы барлық ошақтық оқиғаны жоққа шығармайды"
        ],
        [
          "Документ показывает предел внешней записи.",
          "The record shows a limit of scalp recording.",
          "Құжат бас терісіндегі жазба шегін көрсетеді."
        ],
        [
          "Качество и клиническую форму оценивают вместе.",
          "Quality and clinical behavior must be interpreted together.",
          "Сапа мен клиникалық көрініс бірге түсіндіріледі."
        ]
      ],
      [
        "3",
        [
          "Ритм первого отрезка точно повторился",
          "The first segment's rhythm certainly recurred",
          "Алғашқы ырғақ дәл қайталанды"
        ],
        [
          "Повторения не описано.",
          "Recurrence of the pattern was not seen.",
          "Қайталану сипатталмаған."
        ],
        [
          "Ограничение не даёт положительного доказательства.",
          "A limitation does not constitute positive evidence.",
          "Шектеу оң дәлел болмайды."
        ]
      ]
    ]
  },
  {
    "key": "independent",
    "correct": 2,
    "title": [
      "Разные эпизоды могут сосуществовать",
      "Different events can coexist",
      "Бөлек эпизодтар қатар болуы мүмкін"
    ],
    "situation": [
      "Пациентка спрашивает, делает ли одна находка все эпизоды одинаковыми.",
      "She asks whether one finding makes all spells the same.",
      "Пациент бір белгі барлық эпизодты бірдей ете ме деп сұрайды."
    ],
    "newData": [
      "В карте указаны два узнаваемых типа и различные электрические контексты.",
      "There are two recognizable types and distinct electrical contexts.",
      "Картада танылатын екі түр және бөлек электрлік жағдай бар."
    ],
    "task": [
      "Как избежать ошибки одного ярлыка?",
      "How can one avoid a blanket label?",
      "Бір атаумен шектеу қатесін қалай болдырмаймыз?"
    ],
    "mechanism": [
      "У одного пациента могут сосуществовать разные механизмы, поэтому лучший вывод привязан к типу эпизода.",
      "Different mechanisms can coexist in one patient, so the best conclusion is event-specific.",
      "Бір адамда әртүрлі механизм қатар жүруі мүмкін, сондықтан қорытынды оқиға түріне байланады."
    ],
    "options": [
      [
        "1",
        [
          "Назвать все эпизоды эпилептическими",
          "Call all spells epileptic",
          "Барлық эпизодты эпилепсиялық деу"
        ],
        [
          "Не у всех есть положительная электрическая связь.",
          "Not all have a positive EEG correlate.",
          "Бәрінде оң электрлік байланыс жоқ."
        ],
        [
          "Первый тип не определяет второй автоматически.",
          "One type cannot automatically classify the other.",
          "Бір түр екіншісін автоматты анықтамайды."
        ]
      ],
      [
        "2",
        [
          "Считать первый эпизод неэпилептическим из-за второго",
          "Reclassify the first as nonepileptic because of the second",
          "Екіншіге қарап біріншіні эпилепсиялық емес деу"
        ],
        [
          "У первого остаётся самостоятельный положительный паттерн.",
          "The first retains independent positive evidence.",
          "Біріншінің тәуелсіз оң үлгісі сақталады."
        ],
        [
          "Другой тип не отменяет эту связь.",
          "The other type does not negate that correlate.",
          "Басқа түр бұл байланысты жоймайды."
        ]
      ],
      [
        "3",
        [
          "Оставить выводы раздельными",
          "Keep the conclusions separate",
          "Қорытындыларды бөлек ұстау"
        ],
        [
          "Каждый вывод относится к своему фрагменту.",
          "Each conclusion applies to its own excerpt.",
          "Әр қорытынды өз бөлігіне қатысты."
        ],
        [
          "Так сохраняется различие доказательств.",
          "The difference in evidence is preserved.",
          "Дәлелдер айырмасы сақталады."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Краткая запись",
      "Brief note",
      "Қысқа жазба"
    ],
    "situation": [
      "Семья спрашивает, что уже установлено.",
      "The family asks what is established.",
      "Отбасы не анықталғанын сұрайды."
    ],
    "newData": [
      "В одном эпизоде есть эволюция височного ритма, во втором её не показано.",
      "One spell has temporal evolution; the other does not show it.",
      "Бір эпизодта самайлық ырғақ дамиды, екіншісінде ол көрсетілмеген."
    ],
    "task": [
      "Какая запись точнее?",
      "Which note is most accurate?",
      "Қай жазба дәлірек?"
    ],
    "mechanism": [
      "Положительный коррелят в одном типе и неопределённость другого не противоречат друг другу.",
      "Positive correlation for one type and uncertainty about another are compatible.",
      "Бір түрдің оң корреляты мен екінші түрдің белгісіздігі бір-біріне қайшы емес."
    ],
    "options": [
      [
        "1",
        [
          "Данные поддерживают эпилептический механизм короткого эпизода; длинный остаётся отдельно оцениваемым",
          "Data support an epileptic mechanism for the short spell; the long spell remains separate",
          "Дерек қысқа эпизодтың эпилепсиялық механизмін қолдайды; ұзақ эпизод бөлек бағаланады"
        ],
        [
          "Заключение разделяет степень уверенности.",
          "The note distinguishes certainty levels.",
          "Қорытынды сенімділік деңгейін ажыратады."
        ],
        [
          "Отсутствие картины не превращено в диагноз второго типа.",
          "A missing pattern is not turned into a diagnosis for the second type.",
          "Үлгінің болмауы екінші түрдің диагнозына айналмайды."
        ]
      ],
      [
        "2",
        [
          "Оба эпизода доказанно одного происхождения",
          "Both spells are proven to have the same origin",
          "Екі эпизодтың тегі бірдей екені дәлелденді"
        ],
        [
          "Такого сопоставимого доказательства нет.",
          "There is no matching evidence for that.",
          "Оған ортақ дәлел жоқ."
        ],
        [
          "Утверждение стирает различия.",
          "This erases the documented differences.",
          "Бұл жазылған айырманы жояды."
        ]
      ],
      [
        "3",
        [
          "По записи установлена точная тканевая причина",
          "The recording establishes an exact tissue cause",
          "Жазба нақты тіндік себепті анықтады"
        ],
        [
          "Записан электрический паттерн, не гистология.",
          "An electrical pattern, not histology, was recorded.",
          "Гистология емес, электрлік үлгі жазылған."
        ],
        [
          "Это разные уровни объяснения.",
          "They are different levels of explanation.",
          "Бұл түсіндірудің бөлек деңгейлері."
        ]
      ]
    ]
  }
] as const;

export function m2R40(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m2R40Id,moduleId:2,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-2-"+m2R40Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
