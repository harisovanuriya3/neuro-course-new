import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m9R40Id = "breathing-output-cervical-r40";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Неожиданная находка на снимке",
    "An unexpected imaging finding",
    "Суреттегі күтпеген өзгеріс"
  ],
  "intro": [
    "Пациент обратился из-за стойкой боли в левой руке и онемения обеих кистей. Во время обследования выявили отдельное изменение, связанное с дыханием.",
    "A patient sought assessment for persistent left arm pain and numbness in both hands. The assessment found a separate breathing-related abnormality.",
    "Пациент сол қолының тұрақты ауырсынуы мен екі қол басының ұюына байланысты тексеруге келді. Тексеру барысында тыныс алуға қатысты бөлек өзгеріс анықталған."
  ],
  "summary": [
    "Дыхательные мышцы зависят от шейного моторного выхода; согласующиеся записи помогают отличить нарушение проводимости от одного анатомического совпадения.",
    "Respiratory muscles depend on cervical motor output; converging recordings distinguish functional impairment from incidental anatomy.",
    "Тыныс бұлшықеттері мойын деңгейіндегі қозғалтқыш шығысқа тәуелді; сәйкес жазбалар қызмет бұзылысын кездейсоқ анатомиялық табылымнан ажыратады."
  ],
  "facts": [
    [
      "Помимо боли и онемения, осмотр показал снижение силы дельтовидных мышц с обеих сторон и правого бицепса до 4/5.",
      "In addition to pain and numbness, examination found 4/5 strength in both deltoids and the right biceps.",
      "Ауырсыну мен ұюдан бөлек, екі дельта бұлшықеті мен оң бицепстің күші 4/5 болған."
    ],
    [
      "На снимках правая половина диафрагмы стояла выше и мало перемещалась между вдохом и выдохом.",
      "Imaging showed an elevated right hemidiaphragm with little movement between inspiration and expiration.",
      "Суреттерде диафрагманың оң жартысы жоғары тұрған және дем алу мен шығару арасында аз қозғалған."
    ],
    [
      "В записи ответа диафрагмы амплитуда справа была более чем на 50% меньше, чем слева.",
      "The recorded diaphragm response amplitude was more than 50% smaller on the right than on the left.",
      "Диафрагма жауабының тіркелген амплитудасы оң жақта сол жақтан 50%-дан астам кіші болған."
    ],
    [
      "ЭМГ паравертебральных мышц на уровне C4 справа выявила нейрогенные изменения.",
      "Right C4 paraspinal EMG showed neurogenic changes.",
      "C4 деңгейіндегі оң жақ омыртқа маңы бұлшықетінің ЭМГ-сы нейрогендік өзгерісті көрсеткен."
    ],
    [
      "На снимках позвоночника описано сужение межпозвонкового отверстия C3–C4 справа; слева было сужение на другом уровне.",
      "Spine imaging showed right C3–C4 foraminal narrowing; a different level was narrowed on the left.",
      "Омыртқа суреттерінде оң жақ C3–C4 омыртқааралық тесігінің тарылғаны, ал сол жақта басқа деңгейде тарылу бары көрсетілген."
    ],
    [
      "На более поздней записи движение правой половины диафрагмы вновь определялось. Авторы связали исходную слабость с поражением правого корешка C4.",
      "Later imaging again showed movement of the right hemidiaphragm. The authors linked the original deficit to right C4 root involvement.",
      "Кейінгі жазбада диафрагманың оң жартысының қимылы қайта байқалған. Авторлар бастапқы әлсіздікті оң C4 түбірінің зақымымен байланыстырған."
    ]
  ],
  "steps": [
    [
      "limb",
      [
        "Жалоба и осмотр",
        "Symptoms and examination",
        "Шағым және тексеріс"
      ],
      0,
      [
        "Что напрямую известно о мышцах рук?",
        "What is directly known about arm muscles?",
        "Қол бұлшықеттері туралы не тікелей белгілі?"
      ],
      [
        "Осмотр ограничивает вывод теми мышцами и задачами, которые были проверены.",
        "The examination measures the specific muscles and tasks assessed.",
        "Тексеру бағаланған нақты бұлшықеттер мен тапсырмаларды ғана қамтиды."
      ],
      1,
      [
        [
          "normal",
          [
            "Все мышцы нормальны",
            "All muscles are normal",
            "Барлық бұлшықет қалыпты"
          ],
          [
            "Оценки указанных мышц — 4/5.",
            "The named muscles were graded 4/5.",
            "Аталған бұлшықеттер 4/5 деп бағаланған."
          ],
          [
            "Это не полностью сохранная сила.",
            "This is not fully preserved strength.",
            "Бұл толық сақталған күш емес."
          ]
        ],
        [
          "arm",
          [
            "В указанных мышцах сила снижена",
            "Tested muscles showed some weakness",
            "Көрсетілген бұлшықет күші төмен"
          ],
          0,
          [
            "Дыхательный выход требует собственной записи.",
            "Respiratory output needs its own evidence.",
            "Тыныс шығысына бөлек дерек керек."
          ]
        ],
        [
          "diaph",
          [
            "Диафрагма уже оценена по силе руки",
            "Arm strength already measures diaphragm function",
            "Қол күші диафрагманы бағалап тұр"
          ],
          [
            "Измерялись мышцы плеча и локтя.",
            "Shoulder and elbow muscles were tested.",
            "Иық пен шынтақ бұлшықеттері тексерілген."
          ],
          [
            "Пробы руки не измеряют диафрагму.",
            "Arm testing does not measure the diaphragm.",
            "Қол сынағы диафрагманы өлшемейді."
          ]
        ]
      ]
    ],
    [
      "motion",
      [
        "Высота и экскурсия",
        "Height and excursion",
        "Биіктік пен қозғалыс ауқымы"
      ],
      1,
      [
        "Что добавляет сравнение фаз дыхания?",
        "What does comparing breathing phases add?",
        "Тыныс фазаларын салыстыру нені қосады?"
      ],
      [
        "Малая экскурсия показывает функциональное ограничение, чего одно высокое положение не устанавливает.",
        "Small excursion demonstrates limited movement, which static elevation alone cannot establish.",
        "Қозғалыс ауқымының аздығы шектеуді көрсетеді; жоғары орналасу өздігінен мұны дәлелдемейді."
      ],
      2,
      [
        [
          "none",
          [
            "Никаких сведений о движении",
            "No evidence about movement",
            "Қимыл туралы дерек жоқ"
          ],
          [
            "Сравнивались вдох и выдох.",
            "Inspiration and expiration were compared.",
            "Дем алу мен шығару салыстырылған."
          ],
          [
            "Это не одиночный статический кадр.",
            "This is not one static view.",
            "Бұл жалғыз статикалық сурет емес."
          ]
        ],
        [
          "side",
          [
            "Слабое движение слева",
            "Reduced movement on the left",
            "Сол жақта қозғалыс аз"
          ],
          [
            "Малоподвижна правая половина.",
            "The right half moved little.",
            "Оң жартысы аз қозғалған."
          ],
          [
            "Сторона важна для последующих сопоставлений.",
            "Side matters for later comparisons.",
            "Жақ кейінгі салыстыруға маңызды."
          ]
        ],
        [
          "right",
          [
            "Справа амплитуда движения мала",
            "Reduced right-sided excursion",
            "Оң жақтағы қозғалыс ауқымы аз"
          ],
          1,
          [
            "Запись движения поддерживает нарушение правого моторного выхода.",
            "Movement evidence supports right-sided motor impairment.",
            "Қимыл дерегі оң жақтағы қозғалтқыш бұзылысты қолдайды."
          ]
        ]
      ]
    ],
    [
      "amplitude",
      [
        "Электрический ответ",
        "Electrical response",
        "Электрлік жауап"
      ],
      2,
      [
        "Как читать сравнение амплитуд?",
        "How should amplitudes be compared?",
        "Амплитудалар қалай салыстырылады?"
      ],
      [
        "Электрическая асимметрия согласуется со слабым выходом справа, не измеряя общую вентиляцию.",
        "Electrical asymmetry supports weak right output; it is not whole-lung ventilation.",
        "Электрлік асимметрия оң шығыстың әлсіздігіне сәйкес, өкпенің жалпы желдетілуін өлшемейді."
      ],
      0,
      [
        [
          "smaller",
          [
            "Справа амплитуда менее половины левой",
            "Right amplitude is less than half of left",
            "Оң амплитуда солдың жартысынан аз"
          ],
          2,
          [
            "Процент относится к разнице ответов двух сторон.",
            "The percentage compares the two response amplitudes.",
            "Пайыз екі жақ жауап амплитудасын салыстырады."
          ]
        ],
        [
          "vent",
          [
            "Вентиляция всего лёгкого упала на 50%",
            "Total lung ventilation fell 50%",
            "Өкпенің жалпы желдетілуі 50% азайған"
          ],
          [
            "Регистрировали амплитуду ответа, а не объём воздуха.",
            "The test recorded response amplitude, not air volume.",
            "Сынақ ауа көлемін емес, жауап амплитудасын тіркеген."
          ],
          [
            "Электрический сигнал не равен объёму вентиляции.",
            "An electrical response is not ventilation volume.",
            "Электр жауабы желдетілу көлеміне тең емес."
          ]
        ],
        [
          "same",
          [
            "Амплитуды равны",
            "Amplitudes are equal",
            "Амплитудалар тең"
          ],
          [
            "Правый сигнал меньше левого.",
            "The right signal was smaller.",
            "Оң сигнал кіші болған."
          ],
          [
            "Данные показывают функциональную асимметрию.",
            "The finding shows functional asymmetry.",
            "Нәтиже қызметтік асимметрияны көрсетеді."
          ]
        ]
      ]
    ],
    [
      "root",
      [
        "Признаки у корешка",
        "Root-level findings",
        "Түбір деңгейіндегі белгі"
      ],
      3,
      [
        "Что добавляет ЭМГ у позвоночника?",
        "What does paraspinal EMG add?",
        "Омыртқа маңы ЭМГ-сы нені қосады?"
      ],
      [
        "Признаки в другой мышечной группе на том же уровне усиливают гипотезу о проксимальном звене.",
        "Findings in a second muscle group at the same level support a proximal source.",
        "Сол деңгейдегі басқа бұлшықет тобының белгісі проксималды себепті қолдайды."
      ],
      2,
      [
        [
          "only",
          [
            "Доказано изолированное заболевание диафрагмы",
            "Isolated diaphragm muscle disease is proved",
            "Тек диафрагма ауруы дәлелденген"
          ],
          [
            "Изменены паравертебральные мышцы.",
            "The paraspinal muscles showed findings.",
            "Омыртқа маңы бұлшықеттерінде өзгеріс болған."
          ],
          [
            "Профиль не ограничен самой диафрагмой.",
            "Findings are not confined to the diaphragm.",
            "Белгілер тек диафрагмамен шектелмейді."
          ]
        ],
        [
          "lung",
          [
            "Определена причина в альвеолах",
            "An alveolar cause is established",
            "Себеп альвеолада анықталған"
          ],
          [
            "ЭМГ оценивала мышцу, не альвеолы.",
            "EMG evaluated muscle, not alveoli.",
            "ЭМГ альвеоланы емес, бұлшықетті бағалаған."
          ],
          [
            "Анатомический уровень определяется по распределению признаков.",
            "The pattern of findings informs the anatomical level.",
            "Белгілердің таралуы анатомиялық деңгейді бағалауға көмектеседі."
          ]
        ],
        [
          "prox",
          [
            "Есть отдельный признак правого корешкового участия",
            "There is independent evidence of right root involvement",
            "Оң түбірдің қатысуына бөлек дәлел бар"
          ],
          3,
          [
            "Результат согласуется с шейным происхождением сигнала.",
            "The result supports involvement at a cervical level.",
            "Нәтиже мойын деңгейінің қатысуына сәйкес."
          ]
        ]
      ]
    ],
    [
      "image",
      [
        "К какой стороне относится находка?",
        "Which side matches the finding?",
        "Өзгеріс қай жаққа сәйкес?"
      ],
      4,
      [
        "Как связать анатомию с записями?",
        "How does the anatomy relate to the recordings?",
        "Анатомияны жазбалармен қалай байланыстырамыз?"
      ],
      [
        "C4 обычно вносит существенный вклад в диафрагмальный нерв, поэтому правостороннее совпадение имеет значение.",
        "C4 commonly contributes substantially to the phrenic nerve, making the right-sided agreement meaningful.",
        "C4 көкеттік жүйкеге елеулі үлес қосады, сондықтан оң жақтағы сәйкестік маңызды."
      ],
      1,
      [
        [
          "left",
          [
            "Объяснение даёт только левый уровень",
            "Only the left level explains it",
            "Тек сол жақ деңгей түсіндіреді"
          ],
          [
            "Основная асимметрия выхода была справа.",
            "The main output asymmetry was on the right.",
            "Негізгі шығыс асимметриясы оң жақта."
          ],
          [
            "Для локализации нужно совпадение стороны.",
            "Matching side is important for localization.",
            "Орналасуды бағалауда жақ сәйкестігі маңызды."
          ]
        ],
        [
          "right",
          [
            "Правое C3–C4 соответствует правым функциональным данным",
            "Right C3–C4 matches the right-sided functional evidence",
            "Оң C3–C4 оң жақ қызмет деректеріне сәйкес"
          ],
          4,
          [
            "Соответствие связано с анатомией диафрагмальной иннервации, но не выводится из одного снимка.",
            "The agreement fits phrenic anatomy but is not established by imaging alone.",
            "Сәйкестік көкеттік иннервацияға сәйкес, бірақ бір суреттен ғана шықпайды."
          ]
        ],
        [
          "unrelated",
          [
            "Шейные корешки не связаны с дыхательным выходом",
            "Cervical roots do not contribute to breathing",
            "Мойын түбірлері тыныс шығысына қатыспайды"
          ],
          [
            "Диафрагмальный нерв получает шейные волокна.",
            "The phrenic nerve receives cervical fibers.",
            "Көкеттік жүйкеге мойын талшықтары қосылады."
          ],
          [
            "Этот путь связывает шейный сегмент с дыхательной мышцей.",
            "That pathway links the cervical segment to the respiratory muscle.",
            "Бұл жол мойын сегментін тыныс бұлшықетімен байланыстырады."
          ]
        ]
      ]
    ],
    [
      "follow",
      [
        "Повторная запись",
        "Follow-up recording",
        "Қайта жазба"
      ],
      5,
      [
        "Каков предел заключения?",
        "What is the limit of the conclusion?",
        "Қорытындының шегі қандай?"
      ],
      [
        "Изменение выхода у одного пациента не доказывает прогноз или единственную причину для других.",
        "Change in one patient does not establish universal outcome or cause.",
        "Бір пациенттегі өзгеріс басқаларға ортақ нәтиже не себепті дәлелдемейді."
      ],
      0,
      [
        [
          "bounded",
          [
            "Движение улучшилось в этом наблюдении",
            "Movement improved in this case",
            "Осы бақылауда қимыл жақсарған"
          ],
          5,
          [
            "Данные поддерживают связь в этом конкретном случае.",
            "The evidence supports the link in this individual.",
            "Деректер осы нақты жағдайда байланысты қолдайды."
          ]
        ],
        [
          "always",
          [
            "У всех сужение ведёт к тому же исходу",
            "All narrowing leads to the same outcome",
            "Барлық тарылу сол нәтижеге әкеледі"
          ],
          [
            "Это единичное наблюдение.",
            "This is a single case.",
            "Бұл бір ғана жағдай."
          ],
          [
            "Частоту и прогноз нельзя переносить напрямую.",
            "Frequency and prognosis do not transfer directly.",
            "Жиілік пен болжамды тікелей жалпылауға болмайды."
          ]
        ],
        [
          "nothing",
          [
            "Изменения в поздней записи не было",
            "There was no later change",
            "Кейінгі жазбада өзгеріс болмаған"
          ],
          [
            "Справа движение было видно снова.",
            "Right-sided movement was visible again.",
            "Оң жақ қимыл қайта көрінген."
          ],
          [
            "Наблюдение описывает изменение, не отсутствие ответа навсегда.",
            "The finding describes change, not a permanent absence.",
            "Бақылау мәңгі жауап болмауын емес, өзгерісті көрсетеді."
          ]
        ]
      ]
    ]
  ]
};
export function m9R40(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m9R40Id,moduleId:9,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Manabe et al. (2019). Hemidiaphragmatic Paralysis Due to Cervical Spondylosis: A Case Report.","href":"https://doi.org/10.22603/ssrr.2018-0015"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/9/cases?lang="+language,title:L(["Задачи модуля 9","Module 9 cases","9-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-09-"+m9R40Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
