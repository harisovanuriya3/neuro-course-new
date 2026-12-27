import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m11R40Id = "hand-when-addressed-r40";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Рука в разных ситуациях",
    "A hand in different situations",
    "Әртүрлі жағдайдағы қол"
  ],
  "intro": [
    "В остром периоде после инсульта у пациента почти не наблюдали самостоятельных движений одной руки. В карте отдельно описаны реакции в разных ситуациях.",
    "Early after stroke, a patient showed little self-initiated movement in one arm. His record separately describes what happened under different conditions.",
    "Инсульттен кейінгі жедел кезеңде пациент бір қолын өздігінен өте аз қимылдатқан. Картада әртүрлі жағдайдағы жауаптар бөлек сипатталған."
  ],
  "summary": [
    "Самостоятельное включение действия, способность развить силу и остановка автоматического ответа — разные стороны моторного контроля.",
    "Self-initiation, ability to generate force, and control of automatic responses are distinct motor functions.",
    "Қимылды өздігінен бастау, күш жұмсау және автоматты жауапты басқару — қозғалтқыш бақылаудың бөлек қырлары."
  ],
  "facts": [
    [
      "В остром периоде наблюдатели не отмечали самостоятельных движений одной руки при обычном тестировании.",
      "In the acute phase, examiners observed little self-initiated movement of one arm during routine testing.",
      "Жедел кезеңдегі әдеттегі тексеруде бір қолдың өздігінен қимылы өте аз байқалған."
    ],
    [
      "При отсутствии обычной самостоятельной активности той же руки, по прямой просьбе пациент развил полную силу захвата кистью в описанной пробе.",
      "Despite little self-initiated movement of that arm, the patient generated full grip strength when explicitly asked in the recorded examination.",
      "Сол қолдың өздігінен қимылы аз болғанына қарамастан, тікелей өтінішпен пациент сипатталған сынақта толық қысу күшін көрсетті."
    ],
    [
      "В отчёте отмечено, что до этой пробы пациент не осознавал сохранность движения и силы руки.",
      "The report notes that before this examination he was unaware that movement and strength were preserved in that arm.",
      "Есепте осы тексеруге дейін пациент қол қимылы мен күшінің сақталғанын білмегені көрсетілген."
    ],
    [
      "Авторы также описали слегка усиленное хватание.",
      "The authors also described mildly exaggerated grasping.",
      "Авторлар ұстап алу жауабының сәл күшейгенін де сипаттаған."
    ],
    [
      "Через пять месяцев моторное игнорирование исчезло почти без остаточного дефицита управления; отмечался лёгкий межручный конфликт.",
      "At five months, motor neglect had resolved and control had largely returned; slight intermanual conflict was noted.",
      "Бес айдан кейін қолды қозғалтқыш елемеу жоғалып, басқару негізінен қалпына келген; қолдар арасында аздаған қимыл қайшылығы байқалған."
    ],
    [
      "Этот участник перенёс обширный инфаркт в бассейне передней мозговой артерии; отчёт не изолирует одну мозговую структуру как причину всех симптомов.",
      "This individual had a large anterior cerebral artery territory infarct; the report does not isolate a single structure as the cause of all signs.",
      "Бұл адам алдыңғы ми артериясы аймағында ауқымды инфаркт өткерген; есеп барлық белгінің себебі ретінде бір құрылымды дараламайды."
    ]
  ],
  "steps": [
    [
      "use",
      [
        "Самостоятельное действие",
        "Self-initiated action",
        "Өздігінен әрекет"
      ],
      0,
      [
        "Как сформулировать видимое ограничение?",
        "How should the observed limitation be described?",
        "Байқалған шектеуді қалай сипаттаймыз?"
      ],
      [
        "Отсутствие самостоятельно запущенного действия не является прямым измерением максимальной силы.",
        "Lack of self-initiated action is not a direct measure of maximum strength.",
        "Өздігінен қимылдың болмауы барынша күштің тікелей өлшемі емес."
      ],
      0,
      [
        [
          "use",
          [
            "Снижено самостоятельное использование одной руки",
            "Reduced spontaneous use of one arm",
            "Бір қолды өздігінен қолдану азайған"
          ],
          0,
          [
            "Нужно отделять частоту действия от способности создать силу.",
            "Frequency of use differs from ability to generate force.",
            "Қолдану жиілігі мен күш жұмсау қабілеті бөлек."
          ]
        ],
        [
          "paralysis",
          [
            "Доказан полный паралич",
            "Complete paralysis is established",
            "Толық салдану дәлелденген"
          ],
          [
            "Прямой силовой результат пока не дан.",
            "No direct force result is given yet.",
            "Тікелей күш өлшемі әзірше берілмеген."
          ],
          [
            "Осмотр спонтанности не определяет полный парез.",
            "Observing spontaneous action does not establish complete paresis.",
            "Өздігінен қимылды бақылау толық парезді анықтамайды."
          ]
        ],
        [
          "bilateral",
          [
            "Обе руки не двигались",
            "Neither arm moved",
            "Екі қол да қимылдамаған"
          ],
          [
            "Признак описан у одной руки.",
            "The finding concerns one arm.",
            "Белгі бір қолға қатысты."
          ],
          [
            "Этот результат нельзя распространять на обе стороны.",
            "The finding cannot be applied to both sides.",
            "Нәтижені екі жаққа таратуға болмайды."
          ]
        ]
      ]
    ],
    [
      "command",
      [
        "Сила по просьбе",
        "Strength on request",
        "Өтініш бойынша күш"
      ],
      1,
      [
        "Что показывает сравнение той же руки?",
        "What does comparing the same arm establish?",
        "Сол қолды салыстыру нені көрсетеді?"
      ],
      [
        "Явное внешнее указание позволило получить доступ к сохранной силе, не делая её мерой спонтанного поведения.",
        "A clear external request revealed preserved force without making it a measure of spontaneous use.",
        "Нақты сыртқы өтініш сақталған күшті көрсетті, бірақ ол өздігінен қолдануды өлшемейді."
      ],
      2,
      [
        [
          "permanent",
          [
            "Мышцы вообще не могли сокращаться",
            "The muscles could not contract at all",
            "Бұлшықеттер мүлде жиырыла алмады"
          ],
          [
            "Сильный захват был зарегистрирован.",
            "Strong grip was observed.",
            "Күшті ұстау байқалған."
          ],
          [
            "Полная неспособность сокращаться не совместима с записью.",
            "Complete contractile failure is incompatible with the record.",
            "Толық жиырыла алмау жазбаға сәйкес емес."
          ]
        ],
        [
          "normal",
          [
            "Все действия рукой были нормальны",
            "All arm actions were normal",
            "Қолдың барлық әрекеті қалыпты"
          ],
          [
            "Самостоятельных движений почти не было.",
            "Self-initiated movement was limited.",
            "Өздігінен қимыл аз болған."
          ],
          [
            "Одна успешная команда не отменяет других трудностей.",
            "One successful instructed action does not negate other deficits.",
            "Бір дұрыс жауап басқа қиындықты жоймайды."
          ]
        ],
        [
          "context",
          [
            "Доступная сила и самостоятельное действие расходились",
            "Usable force and spontaneous action diverged",
            "Қолжетімді күш пен өздігінен әрекет ету ажыраған"
          ],
          1,
          [
            "Механизм может связывать запуск действия с контекстом.",
            "The mechanism may concern contextual access to a movement.",
            "Механизм қимылды бастау жағдайына қатысты болуы мүмкін."
          ]
        ]
      ]
    ],
    [
      "aware",
      [
        "Осознание сохранной функции",
        "Awareness of retained function",
        "Сақталған қызметті сезіну"
      ],
      2,
      [
        "Как читать высказывание пациента?",
        "How should this report be interpreted?",
        "Пациенттің бұл дерегін қалай түсіндіреміз?"
      ],
      [
        "Представление о доступном движении и объективная способность к нему могли различаться.",
        "Awareness of available movement and actual capacity could diverge.",
        "Қимыл мүмкіндігін білу мен оны нақты орындау қабілеті ажырауы мүмкін."
      ],
      1,
      [
        [
          "motor",
          [
            "Самоотчёт точно измерил нулевую силу",
            "Self-report measured zero strength",
            "Өзіндік есеп нөлдік күшті өлшеді"
          ],
          [
            "Захват в пробе был сильным.",
            "Grip was strong in testing.",
            "Сынақта қысу күші жоғары болды."
          ],
          [
            "Представление пациента не заменяет двигательную пробу.",
            "Patient awareness does not replace task performance.",
            "Пациент түсінігі қимыл сынағын алмастырмайды."
          ]
        ],
        [
          "awareness",
          [
            "Он не распознавал сохранную возможность",
            "He did not appreciate the retained capacity",
            "Сақталған мүмкіндігін білмеген"
          ],
          2,
          [
            "Осознание и исполнение следует оценивать по отдельности.",
            "Awareness and execution should be considered separately.",
            "Білу мен орындауды бөлек бағалау қажет."
          ]
        ],
        [
          "general",
          [
            "Полное отсутствие понимания речи доказано",
            "Total failure to understand speech is proven",
            "Сөйлеуді мүлде түсінбегені дәлелденген"
          ],
          [
            "Он выполнил прямую просьбу.",
            "He followed the direct request.",
            "Тікелей өтінішті орындаған."
          ],
          [
            "Из успеха одной просьбы не следует полная речевая оценка.",
            "A single successful command is not a comprehensive language assessment.",
            "Бір өтінішті орындау тілді толық бағаламайды."
          ]
        ]
      ]
    ],
    [
      "grasp",
      [
        "Другой двигательный признак",
        "A separate motor sign",
        "Басқа қозғалтқыш белгі"
      ],
      3,
      [
        "Почему усиленное хватание не опровергает малую инициативу?",
        "Why does exaggerated grasping not negate reduced initiation?",
        "Ұстаудың күшеюі өздігінен бастау аздығын неге жоққа шығармайды?"
      ],
      [
        "Усиленный автоматический ответ и слабое самостоятельное действие могут сосуществовать.",
        "Enhanced automatic grasping and poor self-initiation can coexist.",
        "Автоматты ұстап алудың күшеюі мен өздігінен әрекеттің аздығы қатар болуы мүмкін."
      ],
      2,
      [
        [
          "same",
          [
            "Это один и тот же показатель",
            "They are a single measure",
            "Бұл бір көрсеткіш"
          ],
          [
            "Отмечены признаки в разных условиях.",
            "The findings arose under different conditions.",
            "Белгілер бөлек жағдайда байқалған."
          ],
          [
            "Автоматическая реакция отличается от запланированного действия.",
            "An automatic response is not a planned action.",
            "Автоматты жауап жоспарлы әрекет емес."
          ]
        ],
        [
          "deliberate",
          [
            "Хватание доказывает обычную повседневную инициативу",
            "Grasping proves normal everyday initiative",
            "Ұстап алу күнделікті бастаманың қалыптылығын дәлелдейді"
          ],
          [
            "Обычных самостоятельных движений не наблюдали.",
            "Routine self-initiated movements were not observed.",
            "Әдеттегі өздігінен қимыл байқалмаған."
          ],
          [
            "Сильная реакция в одном контексте не описывает всё поведение.",
            "A strong response in one context does not describe all behavior.",
            "Бір жағдайдағы күшті жауап бүкіл әрекетті сипаттамайды."
          ]
        ],
        [
          "coexist",
          [
            "Условия запуска различны",
            "The triggers differ",
            "Жауапты тудыратын жағдайлар әртүрлі"
          ],
          3,
          [
            "Разные профили могут указывать на раздельную регуляцию запуска и подавления.",
            "Different profiles may reflect separable initiation and inhibition.",
            "Бөлек үлгілер бастау мен тежеудің ажыратылып реттелуіне сай болуы мүмкін."
          ]
        ]
      ]
    ],
    [
      "follow",
      [
        "Поздняя запись",
        "Follow-up",
        "Кейінгі жазба"
      ],
      4,
      [
        "Какие компоненты менялись по-разному?",
        "Which components followed different courses?",
        "Қай құрамдастар әртүрлі өзгерген?"
      ],
      [
        "Возврат использования руки и остаточный конфликт между руками не равны одному показателю.",
        "Return of use and residual intermanual conflict are not interchangeable outcomes.",
        "Қолды қайта қолдану және қалған екі қол қайшылығы — екі бөлек нәтиже."
      ],
      1,
      [
        [
          "none",
          [
            "Все признаки остались прежними",
            "All findings were unchanged",
            "Барлық белгілер өзгеріссіз"
          ],
          [
            "Моторное игнорирование исчезло.",
            "Motor neglect had resolved.",
            "Қолды қозғалтқыш елемеу жойылған."
          ],
          [
            "Динамика описана даже при остаточном признаке.",
            "Change was documented even with a residual sign.",
            "Қалдық белгі болса да өзгеріс тіркелген."
          ]
        ],
        [
          "split",
          [
            "Самостоятельное использование улучшилось, конфликт остался лёгким",
            "Use improved, with mild residual conflict",
            "Қолды өздігінен қолдану жақсарған, аздаған қайшылық қалған"
          ],
          4,
          [
            "Оценка по нескольким исходам точнее общей метки «восстановился».",
            "Separate outcomes are more precise than a single “recovered” label.",
            "Бөлек нәтижелер «қалпына келді» деген бір белгіден нақтырақ."
          ]
        ],
        [
          "perfect",
          [
            "Полностью исчезло всё",
            "Everything resolved fully",
            "Барлығы толық жоғалған"
          ],
          [
            "Небольшой конфликт между руками ещё отмечался.",
            "A slight intermanual conflict remained.",
            "Қолдар арасындағы аздаған қайшылық қалған."
          ],
          [
            "Улучшение не равно исчезновению всех признаков.",
            "Improvement is not disappearance of every sign.",
            "Жақсару барлық белгінің жоғалуына тең емес."
          ]
        ]
      ]
    ],
    [
      "site",
      [
        "Предел анатомического вывода",
        "Limit of the anatomical inference",
        "Анатомиялық тұжырым шегі"
      ],
      5,
      [
        "Что остаётся недоказанным?",
        "What remains unproven?",
        "Не дәлелденбеген?"
      ],
      [
        "Территория очага согласуется с вовлечением медиальных моторных систем, но не изолирует одну область.",
        "The lesion territory fits medial motor system involvement but does not isolate one area.",
        "Ошақ аумағы медиалды қозғалтқыш жүйелердің қатысуына сәйкес, бірақ бір аймақты дараламайды."
      ],
      0,
      [
        [
          "one",
          [
            "Единственная область, вызвавшая все признаки",
            "One area causing every sign",
            "Барлық белгіні туғызған бір аймақ"
          ],
          5,
          [
            "Обширный очаг даёт сетевую, а не точечную интерпретацию.",
            "A large lesion supports a network-scale rather than pinpoint interpretation.",
            "Ауқымды ошақ нүктелік емес, желілік түсіндіруді қолдайды."
          ]
        ],
        [
          "presence",
          [
            "Сам факт сосудистого очага",
            "Whether a vascular lesion was reported",
            "Тамырлық ошақтың бар-жоғы"
          ],
          [
            "Инфаркт в сосудистой территории описан.",
            "The vascular territory was reported.",
            "Тамырлық ошақ сипатталған."
          ],
          [
            "Локализация широкой зоны не равна доказательству одного узла.",
            "A territory does not establish one causal node.",
            "Аумақ бір себепші түйінді дәлелдемейді."
          ]
        ],
        [
          "grip",
          [
            "Сам факт сохранного захвата по просьбе",
            "Whether grip was preserved on request",
            "Өтінішпен ұстаудың сақталуы"
          ],
          [
            "Сила захвата при прямой просьбе описана.",
            "Grip on request was documented.",
            "Тікелей өтінішпен ұстау күші сипатталған."
          ],
          [
            "Наблюдение не устанавливает точный нейронный путь.",
            "This observation does not identify the exact neural pathway.",
            "Бұл бақылау нақты жүйке жолын анықтамайды."
          ]
        ]
      ]
    ]
  ]
};
export function m11R40(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m11R40Id,moduleId:11,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Brugger et al. (2015). Supplementary Motor Complex and Disturbed Motor Control. Individual P2 only.","href":"https://doi.org/10.3389/fneur.2015.00209"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/11/cases?lang="+language,title:L(["Задачи модуля 11","Module 11 cases","11-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-11-"+m11R40Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
