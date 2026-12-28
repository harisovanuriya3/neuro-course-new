import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m20R36Id = "face-presentation-r36";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Лицо в разных условиях",
    "A face in different settings",
    "Әртүрлі жағдайдағы бет"
  ],
  "intro": [
    "Пациент обратился из-за длительного необычного изменения вида лиц. В карте есть его описания, результаты зрительных задач и МРТ.",
    "A patient sought assessment for a persistent change in how faces looked. The chart contains his reports, visual task results, and MRI findings.",
    "Пациент беттердің көрінісі ұзақ уақыт бойы өзгеше болғандықтан тексеруге келді. Картасында оның сипаттамасы, көру сынақтары және МРТ деректері бар."
  ],
  "summary": [
    "Вид лица, узнавание личности и контекст предъявления — отличимые компоненты. Локализация механизма по одному снимку невозможна.",
    "Facial appearance, identity recognition and presentation context are separable. One scan cannot establish the mechanism.",
    "Беттің көрінісі, адамды тану және ұсыну жағдайы — бөлек құрамдастар. Бір сурет механизмді анықтамайды."
  ],
  "facts": [
    [
      "Пациент описывал длительные искажения внешности встреченных людей; сами люди оставались для него реальными.",
      "The patient described persistent distortions in the appearance of people he encountered without losing insight about who they were.",
      "Пациент кездескен адамдардың бет әлпеті ұзақ уақыт бойы бұрмаланып көрінгенін айтқан; олардың кім екеніне қатысты шынайылықты түсінуі сақталған."
    ],
    [
      "Лица при личной встрече казались искажёнными, но изображения лиц на экране и бумаге и обычные предметы не казались искажёнными.",
      "Faces appeared distorted in person, but the patient did not report distortions in facial images on screens or paper, or in ordinary objects.",
      "Бетпе-бет кездескенде беттер бұрмаланып көрінген, бірақ экран мен қағаздағы бет суреттері және кәдімгі заттар бұрмаланбаған."
    ],
    [
      "Сам пациент говорил, что продолжал узнавать людей. В компьютерной пробе было лёгкое затруднение узнавания личности при нормальном распознавании выражений лица.",
      "He reported still recognizing people. Computerized testing found mildly impaired facial identity recognition but normal expression recognition.",
      "Пациент адамдарды әлі де танығанын айтқан. Компьютерлік сынақта беттен адамның кім екенін тану аздап қиындаған, ал бет білдірген эмоцияны тану қалыпты болған."
    ],
    [
      "При сопоставлении одного лица и фотографии того же человека в одинаковом освещении пациент продолжал различать искажённое живое лицо и неискажённую фотографию.",
      "Comparing a live face and a photograph of the same person under matched lighting, he still perceived distortion only in the live face.",
      "Бір адамның жүзі мен сол адамның фотосын бірдей жарықта салыстырғанда, пациент бұрмалануды тек тірі адамның жүзінен байқаған."
    ],
    [
      "Исследователи меняли фотографию на основе его описаний. Итоговое изображение отображало согласованную пациентом иллюстрацию переживания, а не прямую запись его зрительной активности.",
      "Researchers edited photographs based on his descriptions. The final image was a patient-validated illustration of his experience, not a direct recording of visual activity.",
      "Зерттеушілер фотосуретті пациенттің сипаттамасы бойынша өзгертті. Нәтиже пациент растаған көрнекі үлгі болды, көру белсенділігінің тікелей жазбасы емес."
    ],
    [
      "МРТ выявила образование около головки левого гиппокампа, расценённое как вероятная арахноидальная киста. Через год размер не изменился.",
      "MRI showed a lesion near the left hippocampal head, interpreted as a probable arachnoid cyst. Its size was unchanged after one year.",
      "МРТ сол гиппокамп басы маңындағы, ықтимал арахноидты киста деп бағаланған түзілісті көрсетті. Бір жылдан кейін өлшемі өзгермеген."
    ]
  ],
  "steps": [
    [
      "report",
      [
        "Описание пациента",
        "Patient report",
        "Пациент сипаттамасы"
      ],
      0,
      [
        "Какое различие важно в жалобе?",
        "What distinction matters in the report?",
        "Шағымдағы маңызды айырмашылық қандай?"
      ],
      [
        "Искажение уже видимого объекта отличается от восприятия объекта без внешнего стимула.",
        "Distortion of a present object differs from perceiving an object without an external stimulus.",
        "Бар нысанның бұрмалануы сыртқы нысансыз бейнені қабылдаудан бөлек."
      ],
      0,
      [
        [
          "existing",
          [
            "Менялся вид существующего лица",
            "A real face looked different",
            "Нақты бет басқаша көрінген"
          ],
          0,
          [
            "Жалоба привязана к воспринимаемому объекту.",
            "The experience was tied to an object being seen.",
            "Сезім көріп тұрған нысанға байланысты болды."
          ]
        ],
        [
          "absent",
          [
            "Лица появлялись без людей",
            "Faces appeared without people",
            "Беттер адам жоқта да көрінген"
          ],
          [
            "Описаны лица встреченных людей.",
            "He described faces of people he encountered.",
            "Ол кездескен адамдардың бетін сипаттаған."
          ],
          [
            "Безобъектное переживание в этой записи не показано.",
            "This record does not show perception without an object.",
            "Бұл жазба нысансыз қабылдауды көрсетпейді."
          ]
        ],
        [
          "belief",
          [
            "Он считал людей подменёнными",
            "He believed people had been replaced",
            "Ол адамдарды алмастырған деп санаған"
          ],
          [
            "Подмену личностей не описывал.",
            "He did not report identity substitution.",
            "Ол адамдарды алмастырғанын айтпаған."
          ],
          [
            "Необычный зрительный вид не равен убеждению о подмене.",
            "An unusual appearance is not a belief in replacement.",
            "Ерекше көрініс адамның ауыстырылғанына сенумен тең емес."
          ]
        ]
      ]
    ],
    [
      "contrast",
      [
        "Лицо и изображение",
        "Faces and images",
        "Бет пен сурет"
      ],
      1,
      [
        "Что показывает зависимость от условий?",
        "What does this context dependence show?",
        "Жағдайға тәуелділік нені көрсетеді?"
      ],
      [
        "В этой записи эффект зависел и от категории объекта, и от формата предъявления.",
        "The effect depended on object category and presentation format in this case.",
        "Бұл жағдайда әсер нысан санатына да, ұсыну форматына да тәуелді болды."
      ],
      2,
      [
        [
          "all",
          [
            "Искажение всех видимых объектов",
            "All visible objects were distorted",
            "Көрінетін заттың бәрі бұрмаланған"
          ],
          [
            "Бытовые предметы не казались искажёнными.",
            "Ordinary objects did not look distorted.",
            "Кәдімгі заттар бұрмаланып көрінбеген."
          ],
          [
            "Категории отличались по результату.",
            "The categories gave different outcomes.",
            "Санаттардың нәтижесі әртүрлі."
          ]
        ],
        [
          "faces",
          [
            "Все лица искажены при любом формате",
            "Faces are distorted in every format",
            "Беттер кез келген форматта бұрмаланған"
          ],
          [
            "На экране и бумаге искажение не отмечено.",
            "No distortion was reported on screen or paper.",
            "Экран мен қағазда бұрмалану байқалмаған."
          ],
          [
            "Одной принадлежности к категории лиц недостаточно.",
            "Being a face alone was not sufficient.",
            "Бет санатына жатудың өзі жеткіліксіз."
          ]
        ],
        [
          "format",
          [
            "Лица вживую и в изображении воспринимались по-разному",
            "Live and pictured faces were perceived differently",
            "Тірі жүз бен суреттегі бет әртүрлі қабылданған"
          ],
          1,
          [
            "Это ограничивает вывод данными одного формата у одного человека.",
            "The finding is bounded to these conditions in one person.",
            "Қорытынды бір адамның осы жағдайлардағы дерегімен шектеледі."
          ]
        ]
      ]
    ],
    [
      "identity",
      [
        "Вид и узнавание",
        "Appearance and identity",
        "Көрініс пен тану"
      ],
      2,
      [
        "Как учесть самоотчёт и пробу одновременно?",
        "How can the report and test both be represented?",
        "Өзіндік есеп пен сынақты қалай бірге түсіндіруге болады?"
      ],
      [
        "Узнавание было возможно в быту, но отдельная проба обнаружила лёгкий дефицит; это не полная сохранность.",
        "Everyday recognition was possible, but a test detected mild impairment; this is not fully intact recognition.",
        "Күнделікті адамды тани алған, бірақ арнайы тест жеңіл қиындықты көрсетті; тану толық сақталмаған."
      ],
      1,
      [
        [
          "intact",
          [
            "Узнавание доказанно безупречно",
            "Recognition was proven flawless",
            "Тану мінсіз екені дәлелденді"
          ],
          [
            "Компьютерная проба выявила лёгкое нарушение.",
            "Computer testing found mild impairment.",
            "Компьютерлік тест жеңіл бұзылысты көрсетті."
          ],
          [
            "Самоотчёт не заменяет измерение точности.",
            "Self-report does not replace performance testing.",
            "Өзіндік есеп дәлдік өлшемін алмастырмайды."
          ]
        ],
        [
          "difference",
          [
            "Различать субъективное узнавание и формальную пробу",
            "Keep self-report and formal testing distinct",
            "Өзіндік тану мен ресми сынақты ажырату"
          ],
          2,
          [
            "Признаки искажённого вида не сводятся к потере узнавания.",
            "Appearance distortion is not reducible to loss of recognition.",
            "Бұрмаланған көрініс адамды танымаумен тең емес."
          ]
        ],
        [
          "expression",
          [
            "Нарушено только распознавание выражений",
            "Only expression recognition is impaired",
            "Тек бет білдірген эмоцияны тану бұзылған"
          ],
          [
            "Распознавание выражений по тесту сохранено.",
            "Expression recognition was normal on testing.",
            "Бет білдірген эмоцияны тану тестте қалыпты болды."
          ],
          [
            "Личность и выражение проверяются разными задачами.",
            "Identity and expression are assessed separately.",
            "Адамды тану мен оның эмоциясын тану бөлек бағаланады."
          ]
        ]
      ]
    ],
    [
      "light",
      [
        "Сопоставимое освещение",
        "Matched lighting",
        "Бірдей жарық"
      ],
      3,
      [
        "Какую альтернативу ослабляет сопоставление?",
        "Which alternative does the comparison weaken?",
        "Салыстыру қай балама түсініктемені әлсіретеді?"
      ],
      [
        "Тот же человек и освещение ослабляют объяснение только личностью или только разницей освещения, не изолируя все различия формата.",
        "Matching identity and lighting weakens those explanations without isolating every format difference.",
        "Адам мен жарықты бірдей ету тек сол факторларға сүйенетін болжамды әлсіретеді, бірақ форматтың барлық айырмасын бөлмейді."
      ],
      1,
      [
        [
          "depth",
          [
            "Доказано, что причина только глубина",
            "Depth alone was proved causal",
            "Тереңдік жалғыз себеп екені дәлелденген"
          ],
          [
            "Глубину отдельно от остальных признаков не меняли.",
            "Depth was not varied independently.",
            "Тереңдік басқа белгілерден бөлек өзгертілмеген."
          ],
          [
            "Сравнение форматов включает несколько переменных.",
            "Formats differ in multiple variables.",
            "Форматтар бірнеше айнымалы бойынша ерекшеленеді."
          ]
        ],
        [
          "lighting",
          [
            "Разницу объясняет только освещение",
            "Lighting alone explains the difference",
            "Айырманы тек жарық түсіндіреді"
          ],
          3,
          [
            "При совпадающем освещении результат сохранился разным.",
            "The results still differed under matched lighting.",
            "Жарық бірдей болса да, нәтижелер әртүрлі болды."
          ]
        ],
        [
          "new",
          [
            "Сравнивались разные люди",
            "Different people were compared",
            "Әртүрлі адамдар салыстырылған"
          ],
          [
            "Фотография принадлежала тому же человеку.",
            "The photograph depicted the same person.",
            "Фотода сол адамның өзі болған."
          ],
          [
            "Идентичность объекта контролировалась.",
            "Identity was held constant.",
            "Адамның кім екені өзгертілмеген."
          ]
        ]
      ]
    ],
    [
      "image",
      [
        "Что показывает иллюстрация?",
        "What does the illustration convey?",
        "Көрнекі үлгі нені көрсетеді?"
      ],
      4,
      [
        "Как классифицировать результат редактирования?",
        "How should the edited result be classified?",
        "Өңделген нәтижені қалай жіктеу керек?"
      ],
      [
        "Иллюстрация основана на обратной связи пациента, а не на считывании зрительной коры.",
        "The illustration uses patient feedback, not a readout of visual cortex.",
        "Көрнекі үлгі көру қыртысының жазбасына емес, пациенттің кері байланысына негізделген."
      ],
      0,
      [
        [
          "reconstruction",
          [
            "Согласованное изображение субъективного опыта",
            "A patient-validated depiction of subjective experience",
            "Пациент растаған субъективті көрініс бейнесі"
          ],
          4,
          [
            "Изображение передаёт описание, не устанавливая нейронный источник.",
            "It represents the experience without locating its neural source.",
            "Сурет сезімді бейнелейді, нейрондық көзін анықтамайды."
          ]
        ],
        [
          "mri",
          [
            "Функциональная МРТ восприятия",
            "A functional MRI trace of perception",
            "Қабылдаудың функционалдық МРТ жазбасы"
          ],
          [
            "Изменяли фотографию по описанию.",
            "A photograph was edited using the report.",
            "Фото сипаттама бойынша өңделген."
          ],
          [
            "Метод не измерял активацию мозга.",
            "The method did not measure activation.",
            "Әдіс мидың белсенділігін өлшемеген."
          ]
        ],
        [
          "universal",
          [
            "Типичное искажение для всех пациентов",
            "The typical distortion for all patients",
            "Барлық пациентке тән бұрмалану"
          ],
          [
            "Выход соответствовал ответам одного человека.",
            "The output matched one individual’s feedback.",
            "Нәтиже бір адамның жауабына сәйкестендірілген."
          ],
          [
            "По такому материалу нельзя обобщить вид искажений.",
            "This material cannot establish a universal appearance.",
            "Мұндай дерек бәріне ортақ көріністі анықтамайды."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Находка на МРТ",
        "MRI finding",
        "МРТ нәтижесі"
      ],
      5,
      [
        "Устанавливает ли снимок причину?",
        "Does imaging establish the cause?",
        "МРТ себепті анықтай ма?"
      ],
      [
        "Стабильная структурная находка сама по себе не доказывает, что она вызывает симптом.",
        "A stable structural finding alone does not prove it causes the symptom.",
        "Тұрақты құрылымдық өзгерістің өзі белгінің себебі екенін дәлелдемейді."
      ],
      2,
      [
        [
          "prove",
          [
            "Киста доказана причиной всех эффектов",
            "The cyst is proved to cause all effects",
            "Киста барлық әсердің себебі екені дәлелденген"
          ],
          [
            "Образование описано как вероятная киста.",
            "The finding was interpreted as a probable cyst.",
            "Түзіліс ықтимал киста деп бағаланған."
          ],
          [
            "Вероятная анатомическая интерпретация не является доказательством причинности.",
            "A probable anatomical interpretation is not proof of causation.",
            "Ықтимал анатомиялық түсіндіру себептіліктің дәлелі емес."
          ]
        ],
        [
          "growth",
          [
            "Быстрый рост подтверждён",
            "Rapid growth was confirmed",
            "Жылдам өсу расталған"
          ],
          [
            "Размер через год не изменился.",
            "Its size was unchanged after one year.",
            "Бір жылдан кейін өлшемі өзгермеген."
          ],
          [
            "Серия МРТ не показала роста.",
            "Serial imaging did not show growth.",
            "Қайталанған сурет өсуді көрсетпеді."
          ]
        ],
        [
          "uncertain",
          [
            "Причинность остаётся неопределённой",
            "Causality remains uncertain",
            "Себептік байланыс анықталмаған"
          ],
          5,
          [
            "Временная стабильность и локализация ограничивают, но не решают вопрос механизма.",
            "Anatomy and stability constrain but do not settle the mechanism.",
            "Орналасу мен тұрақтылық механизм туралы сұрақты шектейді, бірақ шешпейді."
          ]
        ]
      ]
    ]
  ]
};
export function m20R36(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m20R36Id,moduleId:20,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Mello et al. (2024). Visualising facial distortions in prosopometamorphopsia.","href":"https://doi.org/10.1016/S0140-6736(24)00136-3"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/20/cases?lang="+language,title:L(["Задачи модуля 20","Module 20 cases","20-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-20-"+m20R36Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
