import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m15R29Id = "stalk-axis-pairs-r29";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Две строки анализа",
    "Two lines on a lab report",
    "Талдаудағы екі жол"
  ],
  "intro": [
    "Рассмотрите опубликованные лабораторные данные и сопоставьте пары показателей.",
    "Review published laboratory findings and compare paired measurements.",
    "Жарияланған зертханалық деректерді қарап, көрсеткіштер жұбын салыстырыңыз."
  ],
  "summary": [
    "Высокий по диапазону ТТГ при низком свободном T4 не исключил центральное нарушение в этом случае. Несколько осей и строение гипофиза поддерживают синдром прерывания ножки; функция каждой оси оценивается отдельно.",
    "An elevated reported TSH with low free T4 did not exclude central dysfunction in this case. Multiple axes and pituitary anatomy support stalk interruption; each axis is evaluated separately.",
    "Ауқымнан жоғары ТТГ мен төмен бос T4 осы жағдайда орталық бұзылысты жоққа шығармаған. Бірнеше ось және гипофиз құрылысы аяқшаның үзілуіне сай; әр ось бөлек бағаланады."
  ],
  "facts": [
    [
      "Свободный T4: 0,41 нг/дл (0,58–1,64). ТТГ: 10,33 мкМЕ/мл (0,28–3,8).",
      "Free T4: 0.41 ng/dL (0.58–1.64). TSH: 10.33 µIU/mL (0.28–3.8).",
      "Бос T4: 0,41 нг/дл (0,58–1,64). ТТГ: 10,33 мкХБ/мл (0,28–3,8)."
    ],
    [
      "Кортизол 2 мкг/дл, АКТГ 18 пг/мл; последующее исследование поддержало центральную надпочечниковую недостаточность.",
      "Cortisol was 2 µg/dL and ACTH 18 pg/mL; further assessment supported central adrenal insufficiency.",
      "Кортизол 2 мкг/дл, АКТГ 18 пг/мл; кейінгі зерттеу орталық бүйрекүсті жеткіліксіздігін қолдаған."
    ],
    [
      "Пролактин 10,4 нг/мл при приведённом лабораторном диапазоне 2,7–19,6.",
      "Prolactin was 10.4 ng/mL with a reported range of 2.7–19.6.",
      "Пролактин 10,4 нг/мл, мақаладағы ауқымы 2,7–19,6."
    ],
    [
      "МРТ: маленький аденогипофиз, не визуализируемая ножка и эктопический нейрогипофиз.",
      "MRI: small anterior pituitary, absent visible stalk, and ectopic posterior pituitary.",
      "МРТ: кіші аденогипофиз, көрінбейтін аяқша және эктопиялық нейрогипофиз."
    ],
    [
      "В статье также описаны низкие гонадотропины и низкий ИФР-1.",
      "The report also describes low gonadotropins and low IGF-1.",
      "Мақалада гонадотропиндер мен ИФР-1 деңгейінің төмендігі де берілген."
    ]
  ],
  "steps": [
    [
      "thyroid",
      [
        "Сочетание показателей",
        "Reading the pair",
        "Көрсеткіштерді жұппен оқу"
      ],
      [
        "В таблице отдельно приведены тиреоидный гормон и тропный сигнал.",
        "The table lists a thyroid hormone and a tropic signal separately.",
        "Кестеде қалқанша без гормоны мен троптық сигнал бөлек берілген."
      ],
      [
        "Почему не следует читать только показатель ТТГ?",
        "Why is TSH alone insufficient here?",
        "Неліктен мұнда тек ТТГ-ны оқу жеткіліксіз?"
      ],
      [
        "Иммунореактивное количество ТТГ не гарантирует достаточную биологическую стимуляцию; оценка уровня нарушения зависит от пары гормонов и других данных.",
        "Immunoreactive TSH does not guarantee adequate biological stimulation; localization depends on the hormone pair and other evidence.",
        "Иммунореактивті ТТГ мөлшері жеткілікті биологиялық ынталандыруға кепіл емес; бұзылыс деңгейін гормон жұбы және өзге дерек анықтайды."
      ],
      1,
      [
        [
          "normal",
          [
            "Считать свободный T4 нормальным из-за высокого ТТГ.",
            "Call free T4 normal because TSH is elevated.",
            "ТТГ жоғары болғандықтан бос T4 қалыпты деу."
          ],
          0,
          [
            "Свободный T4 ниже диапазона независимо от ТТГ.",
            "Free T4 is below range regardless of TSH.",
            "Бос T4 ТТГ-ға қарамастан ауқымнан төмен."
          ]
        ],
        [
          "pair",
          [
            "Сопоставить низкий T4 с повышенным ТТГ и остальными осями.",
            "Read low free T4 with elevated TSH and the other axes.",
            "Төмен бос T4-ті жоғары ТТГ және басқа осьтермен бірге оқу."
          ],
          [
            "Две строки не дают одного и того же ответа о состоянии обратной связи.",
            "The two lines are not interchangeable measures of feedback.",
            "Екі жол кері байланысты бірдей өлшемейді."
          ],
          [
            "Пара с контекстом информативнее одного ТТГ.",
            "The pair with context is more informative than TSH alone.",
            "Жұп пен мәнмәтін жалғыз ТТГ-дан маңыздырақ."
          ]
        ],
        [
          "threshold",
          [
            "По одному повышению ТТГ исключить центральную причину.",
            "Rule out a central cause from the elevated TSH alone.",
            "ТТГ жоғарылауына ғана қарап орталық себепті жоққа шығару."
          ],
          [
            "Позднее в статье описаны несколько осей и изменения гипофиза.",
            "The report also describes multiple axes and pituitary abnormalities.",
            "Мақалада бірнеше ось пен гипофиз өзгерістері де сипатталған."
          ],
          [
            "Повышенный ТТГ не исключает центральное нарушение в данном контексте.",
            "Elevated TSH does not exclude central dysfunction here.",
            "Осы жағдайда жоғары ТТГ орталық бұзылысты жоққа шығармайды."
          ]
        ]
      ]
    ],
    [
      "adrenal",
      [
        "Другой контур обратной связи",
        "A second feedback loop",
        "Екінші кері байланыс шеңбері"
      ],
      1,
      [
        "Почему АКТГ в пределах интервала не доказывает достаточную стимуляцию?",
        "Why does an in-range ACTH not prove adequate stimulation?",
        "АКТГ ауқымда болуы жеткілікті ынталандыруды неге дәлелдемейді?"
      ],
      [
        "При низком кортизоле ожидается усиление АКТГ, если центральный ответ достаточен. Значение внутри интервала может быть неадекватным данному кортизолу.",
        "Low cortisol should increase ACTH if central signaling is adequate. A value within range can be inappropriate for the cortisol level.",
        "Кортизол төмен болса, орталық жауап жеткілікті кезде АКТГ артуы тиіс. Ауқым ішіндегі мән берілген кортизолға жеткіліксіз болуы мүмкін."
      ],
      2,
      [
        [
          "ignore",
          [
            "Игнорировать низкий кортизол.",
            "Ignore low cortisol.",
            "Төмен кортизолды елемеу."
          ],
          1,
          [
            "Тропный сигнал читают вместе с выходом железы.",
            "Read the tropic signal alongside gland output.",
            "Троптық сигналды без шығысымен бірге оқыңыз."
          ]
        ],
        [
          "proven-high",
          [
            "Назвать АКТГ явно высоким.",
            "Call ACTH clearly elevated.",
            "АКТГ айқын жоғары деу."
          ],
          [
            "В статье 18 пг/мл находится в диапазоне 6–50.",
            "The paper places 18 pg/mL within its 6–50 range.",
            "Мақаладағы 18 пг/мл 6–50 ауқымының ішінде."
          ],
          [
            "Его адекватность зависит от низкого кортизола, а не только референса.",
            "Its adequacy depends on low cortisol, not just the reference interval.",
            "Сәйкестік тек ауқымға емес, төмен кортизолға да байланысты."
          ]
        ],
        [
          "context",
          [
            "Сравнить АКТГ с кортизолом, учитывая ожидаемую обратную связь.",
            "Compare ACTH and cortisol against expected feedback.",
            "АКТГ мен кортизолды күтілетін кері байланыспен салыстыру."
          ],
          [
            "Последующая оценка в статье поддержала центральный дефицит.",
            "Further assessment in the paper supported central deficiency.",
            "Мақаладағы кейінгі бағалау орталық тапшылықты қолдаған."
          ],
          [
            "Изолированный референс не равен достаточной реакции.",
            "A reference interval alone does not establish an adequate response.",
            "Ауқымның өзі жеткілікті жауапты дәлелдемейді."
          ]
        ]
      ]
    ],
    [
      "prolactin",
      [
        "Пролактин как отдельная ось",
        "Prolactin as a separate axis",
        "Пролактин — бөлек ось"
      ],
      2,
      [
        "Можно ли вписать гиперпролактинемию по предполагаемой связи с ножкой?",
        "Can hyperprolactinemia be inferred from suspected stalk dysfunction?",
        "Аяқша бұзылысына қарап гиперпролактинемияны қосуға бола ма?"
      ],
      [
        "Дофамин из гипоталамуса обычно тормозит секрецию пролактина. Нарушение доставки может повысить пролактин, но это не обязательная находка и не заменяет измерение.",
        "Hypothalamic dopamine normally inhibits prolactin release. Reduced delivery can raise prolactin, but this is not obligatory or a substitute for measurement.",
        "Гипоталамус дофамині әдетте пролактин бөлінуін тежейді. Оның жетуі азайса, пролактин артуы мүмкін, бірақ бұл міндетті емес және өлшемді алмастырмайды."
      ],
      0,
      [
        [
          "reported",
          [
            "Сохранить опубликованное нормальное значение.",
            "Retain the reported in-range value.",
            "Жарияланған ауқым ішіндегі мәнді сақтау."
          ],
          2,
          [
            "Теоретическая возможность не меняет измерение.",
            "A theoretical possibility does not alter the result.",
            "Теориялық мүмкіндік өлшемді өзгертпейді."
          ]
        ],
        [
          "high",
          [
            "Записать пролактин высоким при любой патологии ножки.",
            "Call prolactin high with any stalk abnormality.",
            "Аяқша бұзылса, пролактинді әрқашан жоғары деу."
          ],
          [
            "10,4 находится внутри опубликованного диапазона.",
            "10.4 falls within the published interval.",
            "10,4 жарияланған ауқымның ішінде."
          ],
          [
            "Эта ожидаемая находка не подтверждена.",
            "That possible finding is not present here.",
            "Бұл ықтимал белгі осы жағдайда жоқ."
          ]
        ],
        [
          "all-axes",
          [
            "По пролактину признать все оси нормальными.",
            "Call all axes normal from prolactin.",
            "Пролактинге қарап барлық осьті қалыпты деу."
          ],
          4,
          [
            "Оси проверяются независимо.",
            "Axes must be assessed separately.",
            "Осьтер бөлек бағаланады."
          ]
        ]
      ]
    ],
    [
      "anatomy",
      [
        "Три анатомических признака",
        "Three anatomic findings",
        "Үш анатомиялық белгі"
      ],
      3,
      [
        "Какой вывод соответствует описанию МРТ?",
        "Which interpretation fits the MRI description?",
        "МРТ сипаттамасына қай түсіндірме сай?"
      ],
      [
        "Ножка соединяет гипоталамус и гипофиз; изменения обоих отделов и ножки согласуются с общим уровнем нарушения нескольких регуляторных осей.",
        "The stalk links hypothalamus and pituitary; changes in both lobes and stalk fit a common level affecting several regulatory axes.",
        "Аяқша гипоталамус пен гипофизді байланыстырады; екі бөлік пен аяқша өзгерістері бірнеше реттеу осінің ортақ деңгейіне сай."
      ],
      1,
      [
        [
          "isolated",
          [
            "Предположить нормальный гипофиз с изолированным изменением щитовидной железы.",
            "Assume a normal pituitary with an isolated thyroid abnormality.",
            "Гипофиз қалыпты, тек қалқанша без өзгерген деу."
          ],
          3,
          [
            "Данные описывают аномалию именно гипофизарной области.",
            "The imaging documents pituitary-region abnormalities.",
            "Деректер гипофиз аймағының ауытқуын сипаттайды."
          ]
        ],
        [
          "triad",
          [
            "Указать малую переднюю долю, отсутствующую видимую ножку и эктопическую заднюю долю.",
            "Record the small anterior lobe, absent visible stalk and ectopic posterior lobe.",
            "Кіші алдыңғы бөлік, көрінбейтін аяқша және эктопиялық артқы бөлікті көрсету."
          ],
          [
            "В статье эта конфигурация поддерживает синдром прерывания ножки.",
            "The authors interpret that configuration as stalk interruption syndrome.",
            "Авторлар осы көріністі аяқшаның үзілу синдромына сай бағалаған."
          ],
          [
            "Так анатомия не заменяет функциональных данных, а дополняет их.",
            "Anatomy complements rather than replaces functional data.",
            "Анатомия қызмет дерегін алмастырмай, толықтырады."
          ]
        ],
        [
          "normal-back",
          [
            "Записать заднюю долю в обычном положении.",
            "Record the posterior lobe in its normal position.",
            "Артқы бөлік қалыпты орында деп жазу."
          ],
          [
            "Нейрогипофиз описан как эктопический.",
            "The posterior pituitary was described as ectopic.",
            "Артқы гипофиз эктопиялық деп сипатталған."
          ],
          [
            "Положение структуры — наблюдение МРТ.",
            "Structure position is an MRI finding.",
            "Құрылымның орны — МРТ дерегі."
          ]
        ]
      ]
    ],
    [
      "posterior",
      [
        "Место и функция не одно и то же",
        "Location and function differ",
        "Орны мен қызметі бірдей емес"
      ],
      3,
      [
        "Доказывает ли необычное положение задней доли отсутствие вазопрессина?",
        "Does the ectopic posterior lobe prove absence of vasopressin?",
        "Артқы бөліктің эктопиясы вазопрессиннің жоқтығын дәлелдей ме?"
      ],
      [
        "Вазопрессин образуется в гипоталамусе и поступает по аксонам к местам выброса. Анатомическая находка сама по себе не измеряет гормон или водный баланс.",
        "Vasopressin is produced in the hypothalamus and transported to release sites. Anatomy alone does not measure hormone output or water balance.",
        "Вазопрессин гипоталамуста түзіліп, бөліну орындарына аксонмен тасымалданады. Анатомия гормонды не су теңгерімін өлшемейді."
      ],
      2,
      [
        [
          "absent",
          [
            "Указать доказанный нулевой вазопрессин.",
            "Record proven zero vasopressin.",
            "Вазопрессин нөл екені дәлелденген деу."
          ],
          [
            "В этой записи есть положение задней доли, не числовой результат анализа вазопрессина.",
            "The record here gives posterior-lobe position, not a vasopressin result.",
            "Бұл жазбада артқы бөлік орны бар, вазопрессин өлшемі жоқ."
          ],
          [
            "Изображение не даёт такой концентрации.",
            "Imaging does not provide that concentration.",
            "Сурет ондай концентрацияны бермейді."
          ]
        ],
        [
          "synthesis",
          [
            "Поместить синтез вазопрессина только в переднюю долю.",
            "Assign vasopressin synthesis to the anterior pituitary.",
            "Вазопрессин түзілуін тек алдыңғы бөлікке жатқызу."
          ],
          [
            "Передняя и задняя доли обслуживают разные пути.",
            "Anterior and posterior lobes serve different routes.",
            "Алдыңғы және артқы бөліктер жолдары бөлек."
          ],
          [
            "Источник синтеза расположен в гипоталамусе.",
            "Synthesis occurs in the hypothalamus.",
            "Түзілу гипоталамуста жүреді."
          ]
        ],
        [
          "unknown",
          [
            "Оставить количественную функцию заднего пути неустановленной по МРТ.",
            "Leave quantitative posterior function undetermined by MRI.",
            "Артқы жол қызметінің шамасын МРТ бойынша анықталмаған күйде қалдыру."
          ],
          3,
          [
            "Положение — не функциональная проба.",
            "Location is not a function test.",
            "Орны — қызмет сынағы емес."
          ]
        ]
      ]
    ],
    [
      "multi",
      [
        "Почему важны несколько осей?",
        "Why do multiple axes matter?",
        "Бірнеше ось неге маңызды?"
      ],
      4,
      [
        "Как сформулировать итог без установления генетической причины?",
        "How can the case be summarized without asserting a genetic cause?",
        "Генетикалық себепті бекітпей қалай қорытындылауға болады?"
      ],
      [
        "Разнонаправленные показатели нескольких осей и общая анатомическая находка поддерживают нарушение гипоталамо-гипофизарной регуляции; конкретная причина развития этим не доказана.",
        "Multiple axis findings and shared anatomy support hypothalamic–pituitary dysfunction, not a proven developmental cause.",
        "Бірнеше ось дерегі және ортақ анатомия гипоталамус-гипофиз реттелуінің бұзылуын қолдайды, бірақ даму себебін дәлелдемейді."
      ],
      0,
      [
        [
          "bounded",
          [
            "Связать результаты нескольких осей с анатомией, не приписывая генотип.",
            "Link the multi-axis findings to anatomy without assigning a genotype.",
            "Бірнеше осьті анатомиямен байланыстырып, генотип телімеу."
          ],
          4,
          [
            "Это объясняет общий регуляторный уровень.",
            "This supports a shared regulatory level.",
            "Бұл ортақ реттелу деңгейін қолдайды."
          ]
        ],
        [
          "single",
          [
            "Описать только одно периферическое заболевание.",
            "Describe only one peripheral gland disorder.",
            "Тек бір шеткі без ауруын сипаттау."
          ],
          1,
          [
            "Другие оси не исчезают из данных.",
            "The other axes remain part of the evidence.",
            "Басқа осьтер де дерек болып қалады."
          ]
        ],
        [
          "gene",
          [
            "Назвать конкретную мутацию доказанной по МРТ.",
            "Call a specific mutation proven by MRI.",
            "Нақты мутацияны МРТ дәлелдеді деу."
          ],
          [
            "Анатомическая запись не является секвенированием.",
            "An anatomical image is not sequencing.",
            "Анатомиялық сурет секвенирлеу емес."
          ],
          [
            "Изображение не устанавливает генотип.",
            "Imaging does not establish genotype.",
            "Сурет генотипті анықтамайды."
          ]
        ]
      ]
    ]
  ]
};
export function m15R29(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m15R29Id,moduleId:15,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Choure & Shahla (2025). Pituitary Stalk Interruption Syndrome: A Case and Literature Review, case, Tables 1–2 and Figures 1–2.","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11784625/"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/15/cases?lang="+language,title:L(["Задачи модуля 15","Module 15 cases","15-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-15-"+m15R29Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
