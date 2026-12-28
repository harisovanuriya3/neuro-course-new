import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m14R35Id = "auditory-stages-r35";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Две записи слуха",
    "Two hearing records",
    "Естудің екі жазбасы"
  ],
  "intro": [
    "Сопоставьте ответы человека и вызванную электрическую запись.",
    "Compare a person’s hearing responses with an evoked electrical record.",
    "Адамның есту жауаптарын шақырылған электрлік жазбамен салыстырыңыз."
  ],
  "summary": [
    "Ранний вызванный ответ и слуховое восприятие проверяют разные звенья; локализация требует согласования нескольких данных.",
    "Early evoked responses and hearing perception assess distinct processing levels; localization needs converging evidence.",
    "Ерте шақырылған жауап пен естіп қабылдау әртүрлі буынды тексереді; ошақ орны бірнеше деректі салыстыру арқылы анықталады."
  ],
  "facts": [
    [
      "Человек внезапно заметил ухудшение слуха. Тональная аудиометрия показала выраженное двустороннее снижение слуха.",
      "The person noticed sudden hearing difficulty. Pure-tone audiometry showed severe bilateral hearing loss.",
      "Адам естудің кенет нашарлағанын байқады. Тондық аудиометрия естудің екі жақты айқын төмендегенін көрсетті."
    ],
    [
      "При выраженном двустороннем снижении тонального слуха ответа в речевой аудиометрии не наблюдали, а стволовые слуховые вызванные потенциалы были нормальными.",
      "Despite severe bilateral loss on pure-tone audiometry and no response on speech audiometry, auditory brainstem evoked potentials were normal.",
      "Тондық аудиометрияда есту екі жақты айқын төмендеп, сөйлеу аудиометриясында жауап байқалмады, бірақ ми бағанының есту шақырылған потенциалдары қалыпты болды."
    ],
    [
      "МРТ показала хронический очаг справа и подострый очаг слева на границе таламуса и среднего мозга.",
      "MRI showed a chronic right and a subacute left lesion at the thalamic–midbrain junction.",
      "МРТ таламус пен ортаңғы ми шекарасында оң жақтағы ескі ошақты және сол жақтағы жеделдеу кезеңдегі ошақты көрсетті."
    ],
    [
      "На контрастном изображении слева описано поражение медиального коленчатого тела, слухового реле таламуса.",
      "Contrast imaging on the left showed involvement of the medial geniculate body, a thalamic auditory relay.",
      "Сол жақтағы контрастты суретте таламустың есту релесі — медиалды тізелі дененің зақымдануы сипатталған."
    ],
    [
      "Авторы предложили, что более старый и более новый очаги вместе объясняют двустороннее нарушение; стадии очагов на МРТ различались.",
      "The authors proposed that older and newer lesions together explained the bilateral deficit; the lesions differed in MRI age.",
      "Авторлар ескі және жаңа ошақ екеуі бірге екі жақты бұзылысты түсіндіруі мүмкін деп ұсынды; МРТ-да ошақтардың кезеңдері әртүрлі болған."
    ],
    [
      "При наблюдении в течение года существенного улучшения тональной или речевой аудиометрии не описали.",
      "No significant improvement in pure-tone or speech audiometry was reported during one year of follow-up.",
      "Бір жылдық бақылауда тондық не сөйлеу аудиометриясының елеулі жақсаруы сипатталмаған."
    ]
  ],
  "steps": [
    [
      "tones",
      [
        "Первое измерение",
        "First measure",
        "Алғашқы өлшем"
      ],
      0,
      [
        "Что показывает тональная проба?",
        "What does the pure-tone result show?",
        "Тондық сынақ нені көрсетеді?"
      ],
      [
        "Тональная аудиограмма описывает доступность тонов при слуховой задаче, но сама не локализует нарушенное звено.",
        "The audiogram shows performance on detecting tones, but alone does not localize the affected stage.",
        "Аудиограмма тонды анықтау нәтижесін көрсетеді, бірақ зақымданған буынды өздігінен анықтамайды."
      ],
      0,
      [
        [
          "bilateral",
          [
            "Выраженное снижение слышимости тонов с обеих сторон",
            "Marked difficulty detecting tones bilaterally",
            "Екі жақтан да тондарды есту айқын қиындаған"
          ],
          0,
          [
            "Сторона и выраженность ответа известны, уровень пути — нет.",
            "Side and severity are known, but not the pathway level.",
            "Жауаптың жағы мен ауырлығы белгілі, жол деңгейі белгісіз."
          ]
        ],
        [
          "speech",
          [
            "Изолированное неузнавание слов",
            "Isolated inability to recognize words",
            "Тек сөздерді тану қиындығы"
          ],
          [
            "В этой пробе предъявлялись тоны.",
            "This test used tones.",
            "Бұл сынақта тондар берілген."
          ],
          [
            "Речевое распознавание оценивается отдельно.",
            "Speech recognition is assessed separately.",
            "Сөйлеуді тану бөлек бағаланады."
          ]
        ],
        [
          "ear",
          [
            "Доказано поражение только улитки",
            "An isolated cochlear lesion is proved",
            "Тек ұлу зақымы дәлелденген"
          ],
          [
            "Аудиограмма отражает результат слуховой задачи.",
            "The audiogram measures performance on a hearing task.",
            "Аудиограмма есту тапсырмасының нәтижесін өлшейді."
          ],
          [
            "Для установления места нужны другие данные.",
            "Localization requires additional measures.",
            "Ошақ орнын білу үшін қосымша дерек қажет."
          ]
        ]
      ]
    ],
    [
      "brainstem",
      [
        "Ответы разошлись",
        "The results diverged",
        "Нәтижелер ажырады"
      ],
      1,
      [
        "Как читать эту комбинацию?",
        "How should this combination be interpreted?",
        "Бұл нәтижелер үйлесімін қалай түсіндіруге болады?"
      ],
      [
        "Стволовые потенциалы отражают раннее проведение; нормальная запись не гарантирует нормального поведения или обработки выше по пути.",
        "Brainstem potentials reflect early transmission; a normal trace cannot guarantee normal behavior or later processing.",
        "Ми бағаны потенциалдары ерте өткізуді көрсетеді; қалыпты жазба мінез-құлықтық жауаптың не кейінгі өңдеудің қалыптылығына кепіл емес."
      ],
      2,
      [
        [
          "normal",
          [
            "Слух нормален, потому что потенциалы нормальны",
            "Hearing must be normal because potentials are normal",
            "Потенциалдар қалыпты болса, есту де қалыпты"
          ],
          [
            "Тональные и речевые результаты снижены.",
            "Tone and speech performance were impaired.",
            "Тондық және сөйлеу нәтижелері нашарлаған."
          ],
          [
            "Ранний ответ не заменяет оценку восприятия.",
            "An early response is not a substitute for perception testing.",
            "Ерте жауап қабылдауды бағалауды алмастырмайды."
          ]
        ],
        [
          "absent",
          [
            "Весь слуховой путь не передаёт сигнал",
            "The whole auditory pathway fails to transmit",
            "Бүкіл есту жолы сигнал өткізбейді"
          ],
          [
            "Стволовой ответ зарегистрирован.",
            "A brainstem response was recorded.",
            "Ми бағанының жауабы тіркелген."
          ],
          [
            "Нельзя считать проведение полностью утрачённым.",
            "Transmission cannot be considered entirely absent.",
            "Өткізу толық жойылған деп айтуға болмайды."
          ]
        ],
        [
          "levels",
          [
            "Уровни слуховой обработки могут расходиться",
            "Auditory processing levels can dissociate",
            "Естіп өңдеу деңгейлері ажырауы мүмкін"
          ],
          1,
          [
            "Вывод требует сопоставления физиологического и поведенческого результатов.",
            "The interpretation compares a physiological measure with behavioral performance.",
            "Тұжырым физиологиялық өлшемді мінез-құлық нәтижесімен салыстырады."
          ]
        ]
      ]
    ],
    [
      "mri",
      [
        "Два очага",
        "Two lesions",
        "Екі ошақ"
      ],
      2,
      [
        "Какая временная картина описана на снимке?",
        "What temporal pattern was reported on imaging?",
        "Суретте уақытқа қатысты қандай үлгі сипатталған?"
      ],
      [
        "Различие стадий совместимо с последовательным, а не обязательно одновременным вовлечением двух сторон.",
        "Different lesion ages fit sequential rather than necessarily simultaneous involvement of the two sides.",
        "Ошақтардың кезеңдері әртүрлі болуы екі жақтың міндетті түрде бір мезгілде емес, бірінен кейін бірі зақымдануына сәйкес."
      ],
      1,
      [
        [
          "simultaneous",
          [
            "Оба очага одной стадии",
            "Both lesions have the same age",
            "Екі ошақ бір кезеңде"
          ],
          [
            "Справа старый, слева более новый очаг.",
            "The right lesion was older and the left newer.",
            "Оң жақтағы ошақ ескі, сол жақтағысы жаңарақ."
          ],
          [
            "Снимок не показывает одно время для обоих.",
            "The scan does not assign one age to both lesions.",
            "Сурет екі ошақтың уақыты бірдей екенін көрсетпейді."
          ]
        ],
        [
          "different",
          [
            "Очаги имели разные стадии",
            "The lesions differed in age",
            "Ошақтардың кезеңдері әртүрлі"
          ],
          2,
          [
            "Точный день первого события по одной МРТ не устанавливается.",
            "One scan does not determine the exact day of the first event.",
            "Бір МРТ алғашқы оқиғаның нақты күнін анықтамайды."
          ]
        ],
        [
          "only",
          [
            "Видна только одна сторона",
            "Only one side is visible",
            "Тек бір жақ көрінеді"
          ],
          [
            "Изменения описаны с обеих сторон.",
            "Findings were reported bilaterally.",
            "Өзгерістер екі жақта сипатталған."
          ],
          [
            "Двусторонность отлична от одинакового возраста очагов.",
            "Bilaterality differs from equal lesion age.",
            "Екі жақты болу ошақтар кезеңінің бірдей екенін білдірмейді."
          ]
        ]
      ]
    ],
    [
      "relay",
      [
        "Узел слухового пути",
        "An auditory relay",
        "Есту жолының түйіні"
      ],
      3,
      [
        "Какую роль имеет эта структура?",
        "What role does this structure have?",
        "Бұл құрылым қандай қызмет атқарады?"
      ],
      [
        "Медиальное коленчатое тело служит таламическим звеном слуховой передачи к коре.",
        "The medial geniculate body is a thalamic auditory relay toward cortex.",
        "Медиалды тізелі дене — есту сигналын қыртысқа өткізетін таламус буыны."
      ],
      0,
      [
        [
          "auditory",
          [
            "Передача слуховых сигналов к коре",
            "Relaying auditory signals toward cortex",
            "Есту сигналдарын қыртысқа жеткізу"
          ],
          3,
          [
            "Поражение выше ранних стволовых звеньев совместимо с их сохранным ответом.",
            "A lesion above early brainstem stages can coexist with preserved responses there.",
            "Ерте ми бағаны буындарынан жоғары зақым олардың жауабы сақталса да болуы мүмкін."
          ]
        ],
        [
          "vision",
          [
            "Главный таламический узел зрения",
            "Main visual thalamic relay",
            "Көрудің басты таламустық релесі"
          ],
          [
            "В статье указано медиальное, не латеральное коленчатое тело.",
            "The report refers to medial, not lateral, geniculate.",
            "Мақалада латералды емес, медиалды тізелі дене көрсетілген."
          ],
          [
            "Латеральное коленчатое тело связано прежде всего со зрением.",
            "The lateral geniculate body is primarily visual.",
            "Латералды тізелі дене негізінен көруге қатысады."
          ]
        ],
        [
          "cochlea",
          [
            "Преобразование звука волосковыми клетками",
            "Conversion of sound by hair cells",
            "Дыбысты түкті жасушалар арқылы түрлендіру"
          ],
          [
            "Находка относится к таламусу, не внутреннему уху.",
            "The finding is thalamic, not inner-ear.",
            "Табылған өзгеріс ішкі құлақта емес, таламуста."
          ],
          [
            "Сенсорная трансдукция в улитке находится на другом уровне.",
            "Cochlear transduction occurs at a different level.",
            "Ұлудағы сенсорлық түрлену басқа деңгейде өтеді."
          ]
        ]
      ]
    ],
    [
      "joint",
      [
        "Как могли сочетаться очаги?",
        "How might the lesions combine?",
        "Ошақтар қалай бірге әсер етуі мүмкін?"
      ],
      4,
      [
        "Что является гипотезой, а не наблюдением?",
        "Which is an inference rather than a direct observation?",
        "Қайсысы тікелей бақылау емес, болжам?"
      ],
      [
        "Совместное влияние двух очагов на функцию правдоподобно, но механизм не был напрямую измерен.",
        "A combined effect of the two lesions is plausible, but not directly measured.",
        "Екі ошақтың бірлескен әсері ықтимал, бірақ механизмі тікелей өлшенбеген."
      ],
      2,
      [
        [
          "images",
          [
            "На МРТ описаны два очага",
            "Two lesions were described on MRI",
            "МРТ-да екі ошақ сипатталған"
          ],
          [
            "Это структурная находка.",
            "That is a structural finding.",
            "Бұл құрылымдық дерек."
          ],
          [
            "Наличие очагов наблюдали, их взаимодействие выводится.",
            "The lesions were seen; their interaction is inferred.",
            "Ошақтар көрінді, ал олардың өзара әсері болжанды."
          ]
        ],
        [
          "behavior",
          [
            "Тональный слух был снижен с двух сторон",
            "Tone detection was reduced bilaterally",
            "Тондарды екі жақтан есту төмендеген"
          ],
          [
            "Это результат аудиометрии.",
            "This is an audiometric finding.",
            "Бұл аудиометрия нәтижесі."
          ],
          [
            "Снижение измерено заданием и не является только гипотезой.",
            "Impaired performance was measured, not simply posited.",
            "Төмен нәтиже сынақта өлшенген, тек болжам емес."
          ]
        ],
        [
          "combine",
          [
            "Два повреждения совместно изменили передачу",
            "Both lesions jointly disrupted transmission",
            "Екі зақым бірге өткізуге әсер еткен"
          ],
          4,
          [
            "Сопоставление данных не равнозначно записи прохождения сигнала через каждый очаг.",
            "Converging evidence does not trace transmission through each lesion directly.",
            "Деректердің сәйкестігі әр ошақтағы сигнал өткізуді тікелей тіркеумен тең емес."
          ]
        ]
      ]
    ],
    [
      "follow",
      [
        "Год наблюдения",
        "One year of follow-up",
        "Бір жылдық бақылау"
      ],
      5,
      [
        "О чём говорит поздняя запись?",
        "What can be concluded from follow-up?",
        "Кейінгі жазбадан нені айтуға болады?"
      ],
      [
        "Отсутствие существенного улучшения характеризует измеренные исходы этого пациента, а не прогноз для всех.",
        "Lack of significant improvement describes this person’s measured outcomes, not a general prognosis.",
        "Елеулі жақсарудың болмауы осы адамның өлшенген нәтижелеріне қатысты, жалпы болжам емес."
      ],
      1,
      [
        [
          "all",
          [
            "Такое поражение всегда необратимо",
            "Such lesions are always irreversible",
            "Мұндай зақым әрдайым қайтымсыз"
          ],
          [
            "Наблюдали одного человека.",
            "One person was followed.",
            "Бір адам бақыланған."
          ],
          [
            "Универсальный прогноз не следует из одного случая.",
            "One case cannot establish a universal prognosis.",
            "Бір жағдай жалпы болжамды анықтай алмайды."
          ]
        ],
        [
          "specific",
          [
            "В этом наблюдении существенного улучшения не выявили",
            "No significant improvement was noted in this case",
            "Осы бақылауда елеулі жақсару анықталмаған"
          ],
          5,
          [
            "Уточнение периода и проб ограничивает вывод.",
            "Time and test type define the scope of the conclusion.",
            "Уақыт пен сынақ түрі қорытындының шегін анықтайды."
          ]
        ],
        [
          "normal",
          [
            "Слух по двум пробам восстановился полностью",
            "Both hearing measures normalized",
            "Екі есту өлшемі де толық қалыпқа келді"
          ],
          [
            "Источник не описал улучшения ни в одной из двух проб.",
            "The report describes no significant improvement on either measure.",
            "Есеп екі өлшемнің ешқайсысында елеулі жақсару көрсетпеген."
          ],
          [
            "Задержка наблюдения не означает автоматически восстановления.",
            "A later examination does not itself imply recovery.",
            "Кейінгі тексеру өздігінен қалпына келуді білдірмейді."
          ]
        ]
      ]
    ]
  ]
};
export function m14R35(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m14R35Id,moduleId:14,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Lee, Park, Ahn & Heo (2017). Bilateral Sudden Hearing Difficulty Caused by Bilateral Thalamic Infarction.","href":"https://doi.org/10.3988/jcn.2017.13.1.107"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/14/cases?lang="+language,title:L(["Задачи модуля 14","Module 14 cases","14-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-14-"+m14R35Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
