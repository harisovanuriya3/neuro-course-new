import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m1R36Id = "two-hands-one-zip";
const meta = {
  "title": [
    "Молния на куртке",
    "The Jacket Zipper",
    "Күртеше сыдырмасы"
  ],
  "opening": [
    "Вымышленная пациентка, 22 года, с детства с трудом застёгивает молнию: пальцы удерживающей руки двигаются вместе с пальцами другой. Симптом не нарастает.",
    "A fictional 22-year-old patient has struggled with zippers since childhood: fingers on the holding hand move with the other hand. The symptom has not progressed.",
    "Ойдан шығарылған 22 жастағы пациент бала кезінен сыдырманы әрең жабады: ұстап тұрған қолының саусақтары екінші қолмен бірге қозғалады. Белгі күшеймеген."
  ],
  "summary": [
    "Синхронный двусторонний моторный выход может нарушать независимость рук без слабости; короткие двусторонние ответы не доказывают точную анатомию.",
    "Synchronous bilateral motor output can impair hand independence without weakness; short bilateral responses cannot prove exact anatomy.",
    "Екі жақты синхронды моторлық шығыс әлсіздіксіз қолдардың дербестігін бұза алады; қысқа екіжақты жауап нақты анатомияны дәлелдемейді."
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
  "citation": "Cincotta et al. (2003), Separate ipsilateral and contralateral corticospinal projections in congenital mirror movements",
  "href": "https://pubmed.ncbi.nlm.nih.gov/14639670/"
} as const;
const rows = [
  {
    "key": "history",
    "correct": 1,
    "title": [
      "История жалобы",
      "History of the complaint",
      "Шағым тарихы"
    ],
    "situation": [
      "Пациентка вспоминает трудности со шнурками и застёжками в школе.",
      "She recalls trouble with shoelaces and fasteners at school.",
      "Пациент мектепте бау мен ілгекке қиналғанын еске алады."
    ],
    "newData": [
      "В карте нет резкого начала или недавнего усиления.",
      "The chart records no abrupt onset or recent worsening.",
      "Картада кенет басталу не соңғы күшею жоқ."
    ],
    "task": [
      "Как описать течение?",
      "How should the course be described?",
      "Ағымын қалай сипаттаймыз?"
    ],
    "mechanism": [
      "Давний стабильный паттерн совместим с особенностью развивавшегося моторного контроля, без доказательства причины.",
      "A stable longstanding pattern fits altered developmental motor control without proving the cause.",
      "Ертеден тұрақты үлгі моторлық бақылаудың даму ерекшелігіне сәйкес, бірақ себебін дәлелдемейді."
    ],
    "options": [
      [
        "1",
        [
          "Внезапный новый дефицит",
          "A sudden new deficit",
          "Кенет жаңа бұзылыс"
        ],
        [
          "В истории нет момента острого начала.",
          "The history lacks an acute onset.",
          "Тарихта жедел басталу жоқ."
        ],
        [
          "Детские эпизоды предшествуют взрослой жалобе.",
          "Childhood episodes predate the adult complaint.",
          "Балалық эпизод ересек шағымнан бұрын."
        ]
      ],
      [
        "2",
        [
          "Давний стабильный феномен",
          "A longstanding stable finding",
          "Ертеден тұрақты құбылыс"
        ],
        [
          "Школьная и текущая жалобы похожи.",
          "School-age and current complaints align.",
          "Мектептегі және қазіргі шағым ұқсас."
        ],
        [
          "Хронология ограничивает, но не определяет причину.",
          "Chronology constrains but does not identify the cause.",
          "Уақыт ағымы себепті шектейді, бірақ анықтамайды."
        ]
      ],
      [
        "3",
        [
          "Быстрое нарастание",
          "Rapid progression",
          "Тез үдеу"
        ],
        [
          "Усиление в карте не описано.",
          "Worsening is not documented.",
          "Күшею картада сипатталмаған."
        ],
        [
          "Трудность задачи не равна прогрессированию.",
          "Task difficulty is not progression.",
          "Тапсырма қиындығы үдеу емес."
        ]
      ]
    ]
  },
  {
    "key": "exam",
    "correct": 2,
    "title": [
      "Раздельная работа",
      "Independent hands",
      "Қолдардың дербес жұмысы"
    ],
    "situation": [
      "В карте есть наблюдение при удержании предмета одной рукой.",
      "The chart records her holding an object in one hand.",
      "Картада бір қолмен зат ұстау жазылған."
    ],
    "newData": [
      "Максимальная сила и лёгкое касание симметричны; помеха появляется при разных действиях двух рук.",
      "Maximal force and light touch are symmetric; interference occurs with different actions in both hands.",
      "Ең үлкен күш пен жеңіл жанасу симметриялы; кедергі екі қол бөлек әрекет еткенде шығады."
    ],
    "task": [
      "Что лучше объясняет жалобу?",
      "What best describes the complaint?",
      "Шағымды не жақсы сипаттайды?"
    ],
    "mechanism": [
      "Наличие силы и способность независимо распределять команды — разные свойства моторной системы.",
      "Strength and independent command allocation are separate motor functions.",
      "Күш пен пәрмендерді дербес бөлу — моторлық жүйенің бөлек қасиеттері."
    ],
    "options": [
      [
        "1",
        [
          "Стойкий паралич",
          "Persistent paralysis",
          "Тұрақты салдану"
        ],
        [
          "Предмет удерживается обеими руками.",
          "Either hand can hold the object.",
          "Затты екі қолдың кез келгені ұстай алады."
        ],
        [
          "Непроизвольное движение не равнозначно параличу.",
          "An unwanted movement is not paralysis.",
          "Еріксіз қимыл салдану емес."
        ]
      ],
      [
        "2",
        [
          "Потеря лёгкого касания",
          "Loss of light touch",
          "Жеңіл жанасуды жоғалту"
        ],
        [
          "Асимметрия касания не описана.",
          "Touch asymmetry is not recorded.",
          "Жанасу асимметриясы жазылмаған."
        ],
        [
          "Основная трудность возникает в распределении действий.",
          "The main difficulty is allocating actions.",
          "Негізгі қиындық әрекеттерді бөлуге қатысты."
        ]
      ],
      [
        "3",
        [
          "Нарушение независимости движений",
          "Reduced movement independence",
          "Қимыл дербестігінің төмендеуі"
        ],
        [
          "Одна кисть мешает другой при разных задачах.",
          "One hand interferes with the other during different actions.",
          "Әрекеттер бөлек болса, бір қол екіншісіне кедергі жасайды."
        ],
        [
          "Сохранная сила не исключает такой моторный феномен.",
          "Preserved force does not exclude this motor finding.",
          "Күштің сақталуы бұл моторлық құбылысты жоққа шығармайды."
        ]
      ]
    ]
  },
  {
    "key": "emg",
    "correct": 0,
    "title": [
      "Без контакта",
      "No contact",
      "Жанаспай"
    ],
    "situation": [
      "Архив содержит запись двух кистей во время одностороннего движения.",
      "The record shows both hands during a one-sided action.",
      "Архивте бір қол қимылдағандағы екі қолдың ізі бар."
    ],
    "newData": [
      "Кисти не соприкасаются; вместе с правой активируются соответствующие мышцы левой.",
      "The hands do not touch; matching left-hand muscles activate alongside the right.",
      "Қолдар жанаспайды; оң қолмен қатар сол қолдың сәйкес бұлшықеттері белсенеді."
    ],
    "task": [
      "Какая гипотеза теперь слабее?",
      "Which hypothesis is weakened?",
      "Қай жорамал әлсірейді?"
    ],
    "mechanism": [
      "Активность отдельной кисти без контакта не объясняется простым движением общего предмета.",
      "Activity in a separate hand without contact is not explained by movement of a shared object.",
      "Жанаспайтын бөлек қолдың белсенділігі ортақ заттың қозғалысымен түсіндірілмейді."
    ],
    "options": [
      [
        "1",
        [
          "Пассивное увлечение общим предметом",
          "Passive coupling through a shared object",
          "Ортақ зат арқылы пассивті ілесу"
        ],
        [
          "Мышечная активность видна без общего предмета.",
          "Muscle activity appears without a shared object.",
          "Ортақ затсыз да бұлшықет белсенділігі көрінеді."
        ],
        [
          "Это поддерживает активный, а не чисто механический выход.",
          "This supports active rather than purely mechanical output.",
          "Бұл таза механикалық емес, белсенді шығысты қолдайды."
        ]
      ],
      [
        "2",
        [
          "Непроизвольная активация обеих кистей",
          "Unintended bilateral activation",
          "Екі қолдың еріксіз белсенуі"
        ],
        [
          "Обе дорожки содержат мышечные сигналы.",
          "Both traces contain muscle signals.",
          "Екі ізде де бұлшықет сигналы бар."
        ],
        [
          "Это согласуется с записью, а не ослабляется ею.",
          "The observation supports rather than weakens this account.",
          "Бақылау бұл нұсқаны әлсіретпейді, қолдайды."
        ]
      ],
      [
        "3",
        [
          "Связь с попыткой движения",
          "Link to intended movement",
          "Қимыл ниетімен байланыс"
        ],
        [
          "Левый сигнал возникает вместе с правым.",
          "The left trace coincides with the right.",
          "Сол із оң ізбен қатар шығады."
        ],
        [
          "Связь во времени сохраняется.",
          "The timing relationship remains.",
          "Уақыттық байланыс сақталады."
        ]
      ]
    ]
  },
  {
    "key": "quiet",
    "correct": 2,
    "title": [
      "Между действиями",
      "Between actions",
      "Әрекеттер арасында"
    ],
    "situation": [
      "Позже в карте отмечено, что кисти спокойно лежат на столе.",
      "Later the chart shows both hands resting on a table.",
      "Кейін картада екі қол үстелде тыныш жатқаны көрсетілген."
    ],
    "newData": [
      "В покое нет серий ритмических движений; при намеренном движении феномен возвращается.",
      "At rest there are no rhythmic runs; the finding returns during intended movement.",
      "Тыныштықта ырғақты қимылдар жоқ; әдейі қимылдағанда белгі қайта шығады."
    ],
    "task": [
      "Какое описание наиболее точное?",
      "Which description is most accurate?",
      "Қай сипаттама дәлірек?"
    ],
    "mechanism": [
      "Сопутствующее движение, связанное с командой другой кисти, отличается от независимых ритмических колебаний в покое.",
      "Movement linked to the other hand's command differs from independent rhythmic oscillation at rest.",
      "Екінші қол пәрменіне байланысты қимыл тыныштықтағы тәуелсіз ырғақтан бөлек."
    ],
    "options": [
      [
        "1",
        [
          "Непрерывный тремор покоя",
          "Continuous rest tremor",
          "Үздіксіз тыныштық треморы"
        ],
        [
          "В покое повторных колебаний нет.",
          "Repeated oscillations are absent at rest.",
          "Тыныштықта қайталанатын тербеліс жоқ."
        ],
        [
          "Этот ярлык не описывает записанный паттерн.",
          "That label does not fit the recorded pattern.",
          "Бұл атау жазылған үлгіге сәйкес емес."
        ]
      ],
      [
        "2",
        [
          "Одинаковое движение всегда",
          "Unchanged movement in all states",
          "Барлық күйде бірдей қозғалыс"
        ],
        [
          "Запись различается между действием и покоем.",
          "The recording differs across action and rest.",
          "Әрекет пен тыныштық жазбалары бөлек."
        ],
        [
          "Зависимость от контекста имеет значение.",
          "Context dependence matters.",
          "Күйге тәуелділік маңызды."
        ]
      ],
      [
        "3",
        [
          "Феномен привязан к намеренному действию",
          "The finding is linked to intended action",
          "Құбылыс әдейі қимылмен байланысты"
        ],
        [
          "Движение возвращается при действии другой кисти.",
          "The movement returns when the other hand acts.",
          "Екінші қол әрекет еткенде қимыл қайтады."
        ],
        [
          "Пусковой момент помогает описать тип движения.",
          "The trigger helps characterize the movement.",
          "Басталу сәті қимыл түрін сипаттауға көмектеседі."
        ]
      ]
    ]
  },
  {
    "key": "cortex",
    "correct": 1,
    "title": [
      "Ответ по обе стороны",
      "Responses on both sides",
      "Екі жақтағы жауап"
    ],
    "situation": [
      "Архивное нейрофизиологическое заключение описывает ответы кистей, связанные с одной моторной областью.",
      "An archived neurophysiology report describes hand responses linked to one motor region.",
      "Архивтік нейрофизиологиялық қорытынды бір моторлық аймақпен байланысты екі қол жауабын сипаттайды."
    ],
    "newData": [
      "Отмечены ранние ответы мышц обеих кистей; точный ход волокон в заключении не указан.",
      "Early responses appear in both hands; the exact fibre trajectory is not specified.",
      "Екі қол бұлшықетінде ерте жауап бар; талшықтың нақты жолы қорытындыда көрсетілмеген."
    ],
    "task": [
      "Что поддерживает это заключение?",
      "What does the report support?",
      "Қорытынды нені қолдайды?"
    ],
    "mechanism": [
      "Один кортикальный вход может быть связан с выходом к обеим кистям; сам по себе ответ не рисует ход каждого волокна.",
      "One cortical input can be linked to output to both hands; the response cannot map every fibre.",
      "Бір қыртыстық кіріс екі қол шығысымен байланысуы мүмкін; жауап әр талшықтың жолын көрсетпейді."
    ],
    "options": [
      [
        "1",
        [
          "Только одна кисть имеет моторный выход",
          "Only one hand receives motor output",
          "Моторлық шығыс тек бір қолға жетеді"
        ],
        [
          "Записаны два мышечных ответа.",
          "Two muscle responses are recorded.",
          "Екі бұлшықет жауабы жазылған."
        ],
        [
          "Это противоречит строго односторонней записи.",
          "This contradicts a strictly one-sided record.",
          "Бұл қатаң біржақты жазбаға қайшы."
        ]
      ],
      [
        "2",
        [
          "Быстрый двусторонний выход возможен",
          "Fast bilateral output is possible",
          "Жылдам екіжақты шығыс мүмкін"
        ],
        [
          "Ранние ответы видны с обеих сторон.",
          "Early responses appear bilaterally.",
          "Ерте жауап екі жақтан көрінеді."
        ],
        [
          "Их связь не устанавливает строение путей с уверенностью.",
          "Their association does not establish tract anatomy with certainty.",
          "Байланыс жол анатомиясын анық дәлелдемейді."
        ]
      ],
      [
        "3",
        [
          "Известна точная точка ветвления",
          "The exact branching point is known",
          "Тармақталатын нүкте анық"
        ],
        [
          "Траектория волокон не показана.",
          "Fibre trajectories are not shown.",
          "Талшық жолдары көрсетілмеген."
        ],
        [
          "Временная характеристика не является картой анатомии.",
          "Timing is not an anatomical map.",
          "Уақыт анатомиялық карта емес."
        ]
      ]
    ]
  },
  {
    "key": "limit",
    "correct": 0,
    "title": [
      "Запись в итог",
      "Final chart note",
      "Қорытынды жазба"
    ],
    "situation": [
      "В карте нет генетических данных и изображения нисходящих путей.",
      "The chart has no genetic results or images of descending tracts.",
      "Картада генетикалық дерек пен төмендеуші жол кескіні жоқ."
    ],
    "newData": [
      "Симптом давний, двусторонний при попытке одностороннего действия, сила сохранна.",
      "The longstanding finding is bilateral during one-sided action, with preserved strength.",
      "Белгі ертеден бар, біржақты әрекетте екіжақты, күш сақталған."
    ],
    "task": [
      "Как записать итог?",
      "How should it be summarized?",
      "Қорытынды қалай жазылады?"
    ],
    "mechanism": [
      "Фенотип описывают по наблюдениям; ген и тип организации путей остаются открытыми вопросами.",
      "The phenotype follows the observations; gene and pathway organization remain unresolved.",
      "Фенотип бақылаумен сипатталады; ген мен жол құрылысы анықталмаған."
    ],
    "options": [
      [
        "1",
        [
          "Зависимое от действия двустороннее сопряжение, причина не установлена",
          "Action-linked bilateral coupling, cause unestablished",
          "Әрекетпен байланысты екіжақты ілесу, себебі анықталмаған"
        ],
        [
          "Формулировка совпадает с наблюдениями.",
          "The wording matches the observations.",
          "Тұжырым бақылауға сай."
        ],
        [
          "Она отделяет описание от доказательства причины.",
          "It separates description from proof of cause.",
          "Бұл сипаттаманы себеп дәлелінен бөледі."
        ]
      ],
      [
        "2",
        [
          "Подтверждена конкретная мутация",
          "A specific variant is confirmed",
          "Нақты нұсқа расталды"
        ],
        [
          "Генетического результата нет.",
          "No genetic result exists.",
          "Генетикалық нәтиже жоқ."
        ],
        [
          "Один паттерн не определяет вариант.",
          "One pattern cannot identify a genetic variant.",
          "Бір үлгі генетикалық нұсқаны анықтамайды."
        ]
      ],
      [
        "3",
        [
          "Доказано отсутствие всех перекрещённых волокон",
          "All crossed fibres are proven absent",
          "Барлық айқасқан талшық жоқ екені дәлелденді"
        ],
        [
          "Данные об анатомии отсутствуют.",
          "Anatomical data are absent.",
          "Анатомиялық дерек жоқ."
        ],
        [
          "Двусторонний ответ не исключает нормальных перекрещённых путей.",
          "Bilateral output does not rule out usual crossed pathways.",
          "Екіжақты шығыс қалыпты айқасқан жолдарды жоққа шығармайды."
        ]
      ]
    ]
  }
] as const;

export function m1R36(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy = (v:readonly [string,string,string])=>v[i];
 const patient=["Виртуальная участница занятия","Virtual workshop participant","Виртуалды сабақ қатысушысы"] as const;
 const note=["Учебная симуляция: все данные и числа вымышлены; это не клиническая рекомендация.","Teaching simulation: all traces and numbers are fictional, not clinical recommendations.","Оқу симуляциясы: барлық дерек пен сан ойдан шығарылған; клиникалық кеңес емес."] as const;
 return {id:m1R36Id,moduleId:1,visualProfile:null,title:copy(meta.title),patient:copy(patient),profile:copy(meta.profile),opening:copy(meta.opening),syntheticNote:copy(note),mechanismSummary:copy(meta.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(meta.adaptation),citations:[{title:meta.citation,href:meta.href}]},
  stages:rows.map((s):VirtualPatientStage=>{
   const id="vp-1-"+m1R36Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(meta.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  }),
 };
}
