import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m10R30Id = "tongue-medulla-contrast-r30";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Речь и движение языка",
    "Speech and tongue movement",
    "Сөйлеу және тіл қимылы"
  ],
  "intro": [
    "У взрослого возникли новые трудности с артикуляцией и началом глотания. Разберите отдельные данные осмотра.",
    "An adult developed new difficulty articulating and initiating a swallow. Review the individual findings.",
    "Ересек адамда артикуляция және жұтынуды бастау қиындаған. Тексерудің жеке деректерін қарастырыңыз."
  ],
  "summary": [
    "Левое отклонение языка указывает на асимметрию моторного выхода XII. Стволового инфаркта в нижней медулле на DWI не выявили; данные поддерживают гипотезу автора о цистернальном поражении нерва рядом с диссекцией, но не доказывают способ его повреждения.",
    "Left tongue deviation indicates asymmetric XII motor output. DWI did not show a lower medullary infarct; the case supports the proposed cisternal nerve lesion near the dissection but does not prove its injury mechanism.",
    "Тілдің солға ауытқуы XII қозғалтқыш шығысының асимметриясына сай. DWI төменгі сопақша ми инфарктісін көрсетпеген; деректер диссекция жанындағы цистерналық жүйке зақымы болжамын қолдайды, бірақ зақым механизмін дәлелдемейді."
  ],
  "facts": [
    [
      "После боли слева в шее появилось нарушение артикуляции и стало трудно перемещать пищу во рту и начинать глоток.",
      "Left neck pain preceded impaired articulation and difficulty manipulating food and initiating a swallow.",
      "Мойынның сол жағы ауырғаннан кейін артикуляция, тағамды ауызда жылжыту және жұтынуды бастау қиындаған."
    ],
    [
      "При выдвижении язык отклонялся влево.",
      "On protrusion, the tongue deviated left.",
      "Тілді шығарғанда ол солға ауытқыған."
    ],
    [
      "Пациентка не сообщала о слабости или онемении конечностей, двоении и неустойчивости.",
      "The patient did not report limb weakness or numbness, double vision, or imbalance.",
      "Пациент аяқ-қол әлсіздігін не ұюын, көру қосарлануын немесе тұрақсыздықты айтпаған."
    ],
    [
      "DWI не выявила очага в нижней части продолговатого мозга.",
      "DWI did not show an abnormality in the lower medulla.",
      "DWI сопақша мидың төменгі бөлігінде ошақ көрсетпеген."
    ],
    [
      "На проекционном изображении МРА диссекция не видна, но на исходных TOF-изображениях описан лоскут интимы в левом сегменте V4.",
      "Dissection was not apparent on the MRA projection, but source TOF images showed a reported intimal flap in left V4.",
      "МРА проекциясында диссекция көрінбеген, бірақ бастапқы TOF кескіндерінде сол V4 сегментінде интима қатпары сипатталған."
    ],
    [
      "Автор предположил поражение цистернального отрезка XII нерва рядом с левым сегментом V4; механизм напрямую не измеряли.",
      "The author proposed involvement of the cisternal XII segment near left V4; the mechanism was not measured directly.",
      "Автор сол V4 жанындағы XII жүйкенің цистерналық бөлігі зақымданғанын болжаған; механизм тікелей өлшенбеген."
    ]
  ],
  "steps": [
    [
      "tongue",
      [
        "Как описать затруднение?",
        "How should the difficulty be described?",
        "Қиындықты қалай сипаттауға болады?"
      ],
      0,
      [
        "Какой более конкретный признак связывает жалобу с моторикой языка?",
        "Which more specific finding links the complaint to tongue motor function?",
        "Қай белгі шағымды тілдің қозғалтқыш қызметімен нақты байланыстырады?"
      ],
      [
        "Артикуляция и перемещение пищи используют мышцы языка. Асимметрия его движения указывает на моторный компонент, не измеряя речевое понимание.",
        "Articulation and food manipulation use tongue muscles. Asymmetric movement identifies a motor component without measuring language comprehension.",
        "Артикуляция мен тағамды жылжыту тіл бұлшықеттерін қолданады. Қимыл асимметриясы қозғалтқыш бөлігін көрсетеді, тілді түсінуді өлшемейді."
      ],
      1,
      [
        [
          "aphasia",
          [
            "Приравнять нечёткую артикуляцию к потере понимания речи.",
            "Equate slurred articulation with lost comprehension.",
            "Анық емес артикуляцияны сөйлеуді түсінудің жоғалуымен теңестіру."
          ],
          0,
          [
            "Жалоба не содержит исследования языкового понимания.",
            "The complaint is not a comprehension test.",
            "Шағым тілді түсіну сынағы емес."
          ]
        ],
        [
          "motor",
          [
            "Сопоставить артикуляцию с наблюдаемым движением языка.",
            "Relate articulation to observed tongue movement.",
            "Артикуляцияны байқалған тіл қимылымен салыстыру."
          ],
          1,
          [
            "Выявлен направленный моторный признак.",
            "A directional motor finding was documented.",
            "Бағыты бар қозғалтқыш белгі тіркелген."
          ]
        ],
        [
          "face-only",
          [
            "Ограничиться предположением о слабости лица.",
            "Assume facial weakness alone.",
            "Тек бет бұлшықетінің әлсіздігін болжау."
          ],
          [
            "Наблюдение непосредственно относится к движению языка.",
            "The observation concerns tongue movement directly.",
            "Бақылау тіл қимылына тікелей қатысты."
          ],
          [
            "Нельзя подменять описанный эффектор другим.",
            "Do not substitute a different effector for the one tested.",
            "Сипатталған эффекторды басқамен алмастырмаңыз."
          ]
        ]
      ]
    ],
    [
      "side",
      [
        "Сторона мышечного выхода",
        "Side of motor output",
        "Қозғалтқыш шығыс жағы"
      ],
      1,
      [
        "Как трактовать левое отклонение при предполагаемом поражении нижнего мотонейрона?",
        "How should left deviation be read if a lower motor pathway lesion is suspected?",
        "Төменгі қозғалтқыш жол зақымы болжанса, солға ауытқуды қалай түсіндіреміз?"
      ],
      [
        "При одностороннем нарушении нижнего выхода XII здоровая мышца при выдвижении смещает язык к более слабой стороне. Сторона не уточняет сегмент нерва сама по себе.",
        "With unilateral lower XII weakness, the intact side pushes the protruded tongue toward the weaker side. Laterality alone does not identify the nerve segment.",
        "XII төменгі шығысы бір жақта әлсіресе, сау жақ шығарылған тілді әлсіз жаққа ығыстырады. Бағыт жүйке бөлігін жеке анықтамайды."
      ],
      2,
      [
        [
          "right",
          [
            "Вывести слабость справа только из направления отклонения.",
            "Infer right-sided weakness from deviation alone.",
            "Тек ауытқу бағытына қарап оң жақ әлсіздік деу."
          ],
          1,
          [
            "В модели нижнего мотонейрона язык отклоняется к слабой стороне.",
            "In the lower motor pathway account the tongue turns toward weakness.",
            "Төменгі жол зақымында тіл әлсіз жаққа ауытқиды."
          ]
        ],
        [
          "precise",
          [
            "По стороне сразу установить конкретный цистернальный участок.",
            "Identify the exact cisternal segment from side alone.",
            "Жағына қарап нақты цистерналық бөлікті бірден анықтау."
          ],
          [
            "Одна сторона совместима с несколькими уровнями пути XII.",
            "The same side fits multiple levels along XII.",
            "Бір жақ XII жолының бірнеше деңгейіне сәйкес келуі мүмкін."
          ],
          [
            "Нужны независимые данные уровня.",
            "Independent evidence is needed to infer level.",
            "Деңгей үшін тәуелсіз дерек қажет."
          ]
        ],
        [
          "left",
          [
            "Записать признак слева и отдельно выяснять уровень.",
            "Record left-sided motor dysfunction and assess level separately.",
            "Сол жақ қозғалтқыш бұзылысты тіркеп, деңгейін бөлек бағалау."
          ],
          [
            "Автор описал изолированный левосторонний парез XII.",
            "The author described an isolated left XII palsy.",
            "Автор сол жақ XII жүйкесінің оқшау парезін сипаттаған."
          ],
          [
            "Сторона эффектора не подменяет локализацию.",
            "Effector side does not settle localization.",
            "Эффектор жағы локализацияны алмастырмайды."
          ]
        ]
      ]
    ],
    [
      "pattern",
      [
        "Изолированный или широкий паттерн?",
        "Isolated or broad pattern?",
        "Оқшау ма, кең таралған ба?"
      ],
      2,
      [
        "Что сообщает сочетание отрицательных жалоб с одним моторным признаком?",
        "What do the absent complaints add to the focal motor finding?",
        "Бір қимыл белгісіне басқа шағымдардың болмауы нені қосады?"
      ],
      [
        "Сочетание совместимо с более ограниченным нарушением, но отсутствие жалоб не доказывает, что все проводящие пути полностью исследованы.",
        "The combination fits a restricted deficit, but absent complaints do not prove every tract was tested.",
        "Бірігуі шектеулі бұзылысқа сай, бірақ шағым болмауы барлық жол тексерілді деген сөз емес."
      ],
      0,
      [
        [
          "limited",
          [
            "Сохранить описание изолированного признака с оговоркой о полноте оценки.",
            "Retain a focal finding without claiming a complete survey.",
            "Толық тексерілді демей, ошақты белгіні сақтау."
          ],
          2,
          [
            "Отрицательные жалобы не заменяют объективные пробы.",
            "Absent symptoms do not replace objective testing.",
            "Шағымның болмауы объективті сынақтарды алмастырмайды."
          ]
        ],
        [
          "hemi",
          [
            "Добавить гемипарез, характерный для другой стволовой картины.",
            "Add hemiparesis typical of another brainstem pattern.",
            "Басқа ми бағаны көрінісіне тән гемипарезді қосу."
          ],
          [
            "Жалобы на слабость конечностей в источнике отрицаются.",
            "Limb weakness is denied in the source.",
            "Деректе аяқ-қол әлсіздігі туралы шағым жоқ."
          ],
          [
            "Не дополняйте случай типовым синдромом.",
            "Do not complete the case with a textbook pattern.",
            "Жағдайды оқулық синдромымен толықтырмаңыз."
          ]
        ],
        [
          "none",
          [
            "Считать боль в шее опровержением неврологического признака.",
            "Use neck pain to dismiss the neurological finding.",
            "Мойын ауырсынуын неврологиялық белгіні жоққа шығару үшін қолдану."
          ],
          0,
          [
            "Сосуществование симптомов не отменяет ни один из них.",
            "Coexisting symptoms do not invalidate each other.",
            "Қатар жүрген белгілер бірін-бірі жоққа шығармайды."
          ]
        ]
      ]
    ],
    [
      "medulla",
      [
        "Граница диффузионного снимка",
        "What DWI can show",
        "DWI мүмкіндігінің шегі"
      ],
      3,
      [
        "Что говорит отрицательная DWI нижней медуллы?",
        "What does a negative lower-medullary DWI tell us?",
        "Төменгі сопақша мидың теріс DWI-і нені білдіреді?"
      ],
      [
        "Отсутствие видимого инфаркта в этой зоне ослабляет объяснение через установленный очаг медуллы, но не визуализирует сам нерв и не доказывает альтернативу автоматически.",
        "No visible infarct weakens a documented medullary-lesion explanation, but does not image the nerve or automatically prove an alternative.",
        "Көрінетін инфарктінің жоқтығы сопақша мида дәлелденген ошақ түсіндірмесін әлсіретеді, бірақ жүйкені көрсетпейді және баламаны автоматты дәлелдемейді."
      ],
      1,
      [
        [
          "proves",
          [
            "Назвать медуллярный инфаркт визуализированным.",
            "Call a medullary infarct visualized.",
            "Сопақша ми инфарктісі көрінді деу."
          ],
          3,
          [
            "Это противоположно отчёту.",
            "That reverses the reported finding.",
            "Бұл мақаладағы белгіге кері."
          ]
        ],
        [
          "limited",
          [
            "Указать отсутствие находки на данном снимке, оставив поиск уровня отдельным.",
            "Report the negative finding on that scan without declaring the nerve level proven.",
            "Осы суретте белгі жоқ екенін, жүйке деңгейі дәлелденбегенін айту."
          ],
          [
            "Именно эта последовательность не показала очага в нижней медулле.",
            "The sequence did not show a lower-medullary abnormality.",
            "Осы кескін төменгі сопақша мида ошақ көрсетпеген."
          ],
          [
            "Отрицательная находка ограничена методом и областью.",
            "The negative result is limited to the method and region.",
            "Теріс нәтиже әдіс пен аймақ шегінде."
          ]
        ],
        [
          "zero",
          [
            "Из нормальной DWI исключить любые сосудистые изменения.",
            "Rule out all vascular abnormalities because DWI was normal.",
            "DWI қалыпты болғандықтан барлық тамыр өзгерісін жоққа шығару."
          ],
          4,
          [
            "Диффузия ткани и изображение артерии — разные вопросы.",
            "Tissue diffusion and arterial imaging address different questions.",
            "Тін диффузиясы мен тамыр кескіні бөлек сұрақтар."
          ]
        ]
      ]
    ],
    [
      "projection",
      [
        "Проекция и исходный кадр",
        "Projection versus source frames",
        "Проекция мен бастапқы кескін"
      ],
      4,
      [
        "Почему два результата МРА не следует уравнивать?",
        "Why should the two MRA views not be treated as equivalent?",
        "МРА-ның екі көрінісін неге теңестіруге болмайды?"
      ],
      [
        "Проекция обобщает объёмные данные и может не показать небольшую деталь. Исходные кадры позволяют описать находку отдельно, не перенося результат одного представления на другое.",
        "A projection summarizes volume data and may hide a small detail. Source frames can depict a finding that the projection does not show.",
        "Проекция көлемдік деректі жинақтайды, ұсақ бөлшекті көрсетпеуі мүмкін. Бастапқы кескін проекцияда көрінбеген белгіні бөлек көрсете алады."
      ],
      2,
      [
        [
          "ruleout",
          [
            "Остановиться на проекции и исключить описанную диссекцию.",
            "Stop at the projection and exclude the reported dissection.",
            "Тек проекцияға сүйеніп, сипатталған диссекцияны жоққа шығару."
          ],
          4,
          [
            "Исходные кадры содержат дополнительную находку.",
            "Source frames contain additional evidence.",
            "Бастапқы кадрларда қосымша белгі бар."
          ]
        ],
        [
          "both",
          [
            "Сказать, что признак одинаково виден во всех представлениях.",
            "Say the sign was equally visible in every view.",
            "Белгі барлық көріністе бірдей көрінді деу."
          ],
          [
            "На проекции лоскут не был показан.",
            "The flap was not shown on the projection.",
            "Қатпар проекцияда көрінбеген."
          ],
          [
            "Не выравнивайте результаты задним числом.",
            "Do not make the modalities agree by rewriting them.",
            "Нәтижелерді кейіннен теңестірмеңіз."
          ]
        ],
        [
          "distinguish",
          [
            "Различить отрицательную проекцию и положительную находку в исходных данных.",
            "Distinguish the unrevealing projection from the source-image finding.",
            "Белгісіз проекция мен бастапқы деректегі белгіні ажырату."
          ],
          [
            "Описанный лоскут соответствует левому сегменту V4 на исходных TOF-кадрах.",
            "The proposed flap is described in left V4 on source TOF images.",
            "Сипатталған қатпар бастапқы TOF кескіндерінде сол V4 сегментіне сәйкес."
          ],
          [
            "Сохраняйте метод, сторону и уровень наблюдения.",
            "Retain the method, side, and level of the finding.",
            "Бақылаудың әдісін, жағын және деңгейін сақтаңыз."
          ]
        ]
      ]
    ],
    [
      "cause",
      [
        "Соседство и механизм",
        "Proximity and mechanism",
        "Іргелес орналасу және механизм"
      ],
      5,
      [
        "Как сохранить гипотезу автора без чрезмерной уверенности?",
        "How should the author’s hypothesis be stated without overclaiming?",
        "Автор болжамын артық сенімсіз қалай жеткіземіз?"
      ],
      [
        "Соседство артерии и нервных корешков делает гипотезу поражения нерва правдоподобной. Оно не измеряет кровоснабжение нерва и не доказывает точный механизм повреждения.",
        "Proximity of artery and nerve rootlets supports possible nerve involvement. It does not measure nerve perfusion or prove the precise injury mechanism.",
        "Тамыр мен жүйке түбіршектерінің іргелестігі жүйке зақымы болжамын қолдайды. Ол жүйке қанмен қамтылуын өлшемейді не нақты механизмді дәлелдемейді."
      ],
      0,
      [
        [
          "qualified",
          [
            "Разделить подтверждённые находки и предложенный механизм.",
            "Separate documented findings from the proposed mechanism.",
            "Тіркелген дерек пен ұсынылған механизмді ажырату."
          ],
          5,
          [
            "Это ограниченный вывод одного наблюдения.",
            "That is a bounded single-case conclusion.",
            "Бұл бір бақылау шегіндегі тұжырым."
          ]
        ],
        [
          "proven",
          [
            "Назвать ишемию самого нерва измеренной.",
            "Call nerve ischemia directly measured.",
            "Жүйке ишемиясы тікелей өлшенген деу."
          ],
          [
            "Измерение перфузии нерва в случае не приводится.",
            "No nerve perfusion measurement was supplied.",
            "Жағдайда жүйке перфузиясы өлшенбеген."
          ],
          [
            "Не усиливайте статус гипотезы.",
            "Do not upgrade the hypothesis to proof.",
            "Болжамды дәлелге айналдырмаңыз."
          ]
        ],
        [
          "ignore",
          [
            "Не учитывать сосудистую находку вообще.",
            "Ignore the vascular finding entirely.",
            "Тамыр белгісін мүлде елемеу."
          ],
          4,
          [
            "Находка относится к гипотезе, даже не будучи её полным доказательством.",
            "The finding informs the hypothesis without proving it.",
            "Белгі толық дәлел болмаса да, болжамға қатысты."
          ]
        ]
      ]
    ]
  ]
};
export function m10R30(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m10R30Id,moduleId:10,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Kesserwani (2020). Isolated Palsy of the Cisternal Segment of the Hypoglossal Nerve Due to Arterial Dissection of the V4 Segment of the Vertebral Artery.","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC7505623/"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/10/cases?lang="+language,title:L(["Задачи модуля 10","Module 10 cases","10-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-10-"+m10R30Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
