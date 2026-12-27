import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m12R29Id = "hand-task-contrast-r29";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Кисть в разных задачах",
    "The hand across tasks",
    "Қол әртүрлі тапсырмада"
  ],
  "intro": [
    "У взрослого менялись движения кисти в повседневных действиях. Сопоставьте наблюдения.",
    "An adult’s hand movements changed across everyday actions. Compare the observations.",
    "Ересек адамның күнделікті әрекеттерінде қол қимылдары өзгерген. Бақылауларды салыстырыңыз."
  ],
  "summary": [
    "Разные задачи меняли проявления в правой кисти; смена используемой руки не устраняла реакцию правой. Феномен поддерживает зависимость от двигательной задачи, но не доказывает конкретный очаг или причину.",
    "Different tasks changed the right-hand findings; switching hands did not eliminate the right-hand response. This supports task dependence but does not pinpoint a lesion or cause.",
    "Әртүрлі тапсырма оң қолдағы белгілерді өзгертті; жұмыс істейтін қол ауысқанда оң қол жауабы жоғалмады. Бұл тапсырмаға тәуелділікті қолдайды, бірақ ошақты не себепті анықтамайды."
  ],
  "facts": [
    [
      "При письме описаны необычный захват пера и отклонение с разгибанием правого запястья, без тремора.",
      "Writing showed an abnormal pen grip and right wrist deviation with extension, without tremor.",
      "Жазғанда қалам ерекше ұсталған, оң білезік ауытқып жазылған, тремор болмаған."
    ],
    [
      "При работе мышью правой рукой наблюдали тремор правой кисти и небольшое локтевое отклонение запястья.",
      "Right-handed mouse use produced right-hand tremor and mild ulnar wrist deviation.",
      "Тінтуірді оң қолмен қолданғанда оң қол треморы және білезіктің шынтақ жағына аздап ауытқуы байқалған."
    ],
    [
      "При работе мышью левой рукой тремор и отклонение запястья возникали в правой руке.",
      "With left-handed mouse use, the right hand still showed tremor and wrist deviation.",
      "Тінтуір сол қолмен қолданылғанда тремор мен білезік ауытқуы оң қолда пайда болған."
    ],
    [
      "Другие действия кисти, по сообщению авторов, не вызывали этих проявлений.",
      "The authors reported no other hand task that elicited these findings.",
      "Авторлар қолдың басқа әрекеттерінде бұл белгілердің болмағанын хабарлаған."
    ],
    [
      "При поддержке правой кисти левой явного уменьшения тремора или позы не описано.",
      "Supporting the right hand with the left did not clearly reduce tremor or posturing.",
      "Оң қолды сол қолмен демегенде тремор не қалып ауытқуы айқын азаймаған."
    ],
    [
      "МРТ головы описана как нормальная, генетического исследования не было.",
      "Brain MRI was reported as normal; genetic testing was not done.",
      "Бас миының МРТ-сы қалыпты деп сипатталған; генетикалық зерттеу жасалмаған."
    ]
  ],
  "steps": [
    [
      "contrast",
      [
        "Две задачи",
        "Two tasks",
        "Екі тапсырма"
      ],
      [
        "Сравниваются записи письма и работы правой рукой с мышью.",
        "Compare records of writing and right-handed mouse use.",
        "Жазу мен тінтуірді оң қолмен қолдану жазбалары салыстырылады."
      ],
      [
        "Что меняется при смене задачи?",
        "What changes when the task changes?",
        "Тапсырма ауысқанда не өзгереді?"
      ],
      [
        "Поза и тремор — отдельные признаки; их сочетание зависит от выбранного моторного действия.",
        "Posture and tremor are distinct findings; their combination depends on the action.",
        "Қалып пен тремор бөлек белгілер; олардың үйлесімі әрекетке тәуелді."
      ],
      1,
      [
        [
          "both",
          [
            "Тремор одинаков в обеих задачах.",
            "Tremor is equal in both tasks.",
            "Екі тапсырмада тремор бірдей."
          ],
          0,
          [
            "Письмо описано без тремора.",
            "Writing did not show tremor.",
            "Жазуда тремор болмаған."
          ]
        ],
        [
          "compare",
          [
            "Сопоставить позу при письме и тремор при работе мышью.",
            "Compare writing posture with tremor during mouse use.",
            "Жазу қалпын тінтуір қолданудағы тремормен салыстыру."
          ],
          [
            "В той же правой кисти проявления различались: при письме поза без тремора, с мышью тремор и лёгкое отклонение.",
            "The same right hand showed posture without tremor in writing and tremor with mild deviation during mouse use.",
            "Сол оң қолда жазғанда треморсыз қалып ауытқуы, тінтуірде тремор мен аздап ауытқу болған."
          ],
          [
            "Общий эффектор не означает одинаковой организации действий.",
            "The same effector can be organized differently for each action.",
            "Ортақ эффектор әрекеттерді әртүрлі ұйымдастыра алады."
          ]
        ],
        [
          "no",
          [
            "Писать о нормальном движении с мышью.",
            "Describe mouse use as normal.",
            "Тінтуірмен қимыл қалыпты деу."
          ],
          1,
          [
            "Тремор был зарегистрирован именно в этой задаче.",
            "Tremor was recorded in this task.",
            "Тремор дәл осы тапсырмада тіркелген."
          ]
        ]
      ]
    ],
    [
      "hand",
      [
        "Работа другой рукой",
        "Changing hands",
        "Басқа қолмен жұмыс"
      ],
      2,
      [
        "Что даёт сравнение сторон?",
        "What does comparing sides add?",
        "Жақтарды салыстыру нені қосады?"
      ],
      [
        "Проявление в неиспользуемой правой кисти согласуется с зеркальным феноменом и не сводится к механической нагрузке на эту кисть.",
        "The unused right hand’s response fits mirroring and is not simply local mechanical load.",
        "Жұмыс істемеген оң қолдың жауабы айна тәрізді белгіге сай және сол қолға түскен жүктемемен ғана түсіндірілмейді."
      ],
      2,
      [
        [
          "left",
          [
            "Перенести тремор на левую руку.",
            "Move the tremor to the left hand.",
            "Треморды сол қолға ауыстыру."
          ],
          2,
          [
            "Сторона действия не равна стороне признака.",
            "Action side and symptom side differ.",
            "Әрекет жағы белгі жағымен бірдей емес."
          ]
        ],
        [
          "contact",
          [
            "Считать касание мыши правой рукой обязательным.",
            "Require right-hand contact with the mouse.",
            "Оң қолдың тінтуірге жанасуы міндетті деу."
          ],
          [
            "При работе левой рукой правого контакта не требовалось.",
            "Right-hand contact was not needed with left-handed use.",
            "Сол қол жұмыс істегенде оң қолдың жанасуы қажет болмаған."
          ],
          [
            "Механический контакт не объясняет зеркало.",
            "Contact cannot explain the mirroring.",
            "Жанасу айна тәрізді жауапты түсіндірмейді."
          ]
        ],
        [
          "mirror",
          [
            "Записать правосторонний зеркальный ответ.",
            "Record right-sided mirroring.",
            "Оң жақтағы айна тәрізді жауапты тіркеу."
          ],
          [
            "Тремор и отклонение правого запястья сопровождали задачу, выполняемую левой рукой.",
            "Right tremor and deviation accompanied the left-hand task.",
            "Сол қол тапсырмасы оң білезік треморы мен ауытқуымен қатар жүрген."
          ],
          [
            "Не требуется перенос симптома на активную руку.",
            "The symptom need not move to the acting hand.",
            "Белгі әрекеттегі қолға міндетті түрде ауыспайды."
          ]
        ]
      ]
    ],
    [
      "other",
      [
        "Граница задачи",
        "Task boundaries",
        "Тапсырма шегі"
      ],
      3,
      [
        "Следует ли из этих двух задач нарушение всех действий кисти?",
        "Do these two tasks establish impairment of every hand action?",
        "Екі тапсырма бүкіл қол әрекетінің бұзылғанын көрсете ме?"
      ],
      [
        "Сохранность других наблюдавшихся задач поддерживает избирательность. Она не является измерением максимальной силы.",
        "Other observed actions support selectivity, not a measurement of maximal force.",
        "Басқа бақыланған әрекеттер іріктелуді қолдайды, бірақ ең үлкен күшті өлшемейді."
      ],
      0,
      [
        [
          "selective",
          [
            "Ограничить вывод двумя описанными задачами.",
            "Limit the claim to the two documented tasks.",
            "Қорытындыны сипатталған екі тапсырмамен шектеу."
          ],
          3,
          [
            "Не обобщайте на все виды движений.",
            "Do not generalize to all movements.",
            "Барлық қимылға жалпыламаңыз."
          ]
        ],
        [
          "global",
          [
            "Описать общий паралич кисти.",
            "Describe generalized hand paralysis.",
            "Қолдың жалпы салдануын сипаттау."
          ],
          [
            "В статье есть сохранные другие действия.",
            "The report includes other preserved actions.",
            "Мақалада басқа әрекеттердің сақталғаны берілген."
          ],
          [
            "Избирательный паттерн не равен параличу.",
            "A selective pattern is not paralysis.",
            "Іріктелген көрініс салдануға тең емес."
          ]
        ],
        [
          "force",
          [
            "Объявить количественную силу измеренной.",
            "Claim force was quantified.",
            "Күш сандық түрде өлшенген деу."
          ],
          [
            "В этом сравнении оценивали движения при задачах, не силу динамометром.",
            "This comparison assesses task performance, not dynamometer force.",
            "Салыстыру тапсырма қимылын бағалайды, динамометрлік күшті емес."
          ],
          [
            "Не добавляйте измерение.",
            "Do not add a measurement.",
            "Өлшем қоспаңыз."
          ]
        ]
      ]
    ],
    [
      "touch",
      [
        "Сопровождающий жест",
        "Accompanying gesture",
        "Қатарлас ишара"
      ],
      4,
      [
        "Как описать подпирание кисти?",
        "How should hand support be described?",
        "Қолды демеу қалай сипатталады?"
      ],
      [
        "Жест может быть попыткой сенсорного или механического влияния, но явное уменьшение не зафиксировано.",
        "A gesture can be an attempt at sensory or mechanical modulation, but clear relief was not recorded.",
        "Ишара сезімдік не механикалық ықпалға талпыныс болуы мүмкін, бірақ айқын азаю тіркелмеген."
      ],
      1,
      [
        [
          "proof",
          [
            "Считать улучшение доказанным.",
            "Call relief proven.",
            "Жеңілдеу дәлелденген деу."
          ],
          4,
          [
            "Попытка не равна доказанному эффекту.",
            "An attempt does not establish an effect.",
            "Талпыныс әсерді дәлелдемейді."
          ]
        ],
        [
          "observed",
          [
            "Описать жест без эффекта, установленного как явный.",
            "Record the gesture without claiming clear benefit.",
            "Ишараны айқын пайда болды демей сипаттау."
          ],
          [
            "Наблюдали прикосновение или поддержку правой кисти.",
            "Contact with or support of the right hand was observed.",
            "Оң қолға жанасу не оны демеу байқалған."
          ],
          [
            "Назовите действие отдельно от результата.",
            "Keep the action separate from outcome.",
            "Әрекетті нәтижеден бөлек атаңыз."
          ]
        ],
        [
          "nonexistent",
          [
            "Сказать, что жеста не было.",
            "Say no gesture occurred.",
            "Ишара болмаған деу."
          ],
          [
            "Авторы описали поддержку левой рукой.",
            "The authors describe left-hand support.",
            "Авторлар сол қолмен демеуді сипаттаған."
          ],
          [
            "Отсутствие облегчения не отменяет наблюдение жеста.",
            "Lack of clear relief does not erase the gesture.",
            "Айқын жеңілдеудің болмауы ишараны жоққа шығармайды."
          ]
        ]
      ]
    ],
    [
      "mri",
      [
        "Что означает МРТ?",
        "What does MRI add?",
        "МРТ нені қосады?"
      ],
      5,
      [
        "Что нельзя утверждать по нормальной МРТ?",
        "What cannot be concluded from normal MRI?",
        "Қалыпты МРТ-дан нені айтуға болмайды?"
      ],
      [
        "Изображение не выявило структурной причины; оно не измеряет выбор моторной программы и не определяет наследственность.",
        "Imaging found no structural cause; it does not measure task program selection or establish heredity.",
        "Сурет құрылымдық себепті көрсетпеді; ол қимыл бағдарламасын таңдауды не тұқым қуалауды анықтамайды."
      ],
      2,
      [
        [
          "no-symptoms",
          [
            "Исключить сам наблюдаемый паттерн.",
            "Dismiss the observed pattern itself.",
            "Бақыланған көріністі жоққа шығару."
          ],
          1,
          [
            "МРТ и наблюдение задачи измеряют разное.",
            "Imaging and a task observation test different things.",
            "МРТ мен тапсырма бақылауы әртүрлі нәрсені өлшейді."
          ]
        ],
        [
          "gene",
          [
            "Считать генетическую причину доказанной.",
            "Call a genetic cause proven.",
            "Генетикалық себеп дәлелденген деу."
          ],
          5,
          [
            "Диагностическое предположение не генотип.",
            "A hypothesis is not a genotype.",
            "Болжам генотип емес."
          ]
        ],
        [
          "bounded",
          [
            "Сказать, что структурный очаг не описан.",
            "State that no structural lesion was reported.",
            "Құрылымдық ошақ сипатталмағанын айту."
          ],
          [
            "Т1- и Т2-записи не показали изменения, объясняющего проявления.",
            "T1 and T2 imaging did not show an explanatory lesion.",
            "T1 және T2 кескіндері белгілерді түсіндіретін өзгерісті көрсетпеген."
          ],
          [
            "Оставьте точный механизм неопределённым.",
            "Keep the precise mechanism undetermined.",
            "Нақты механизмді анықталмаған күйде қалдырыңыз."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Итог наблюдения",
        "What the case supports",
        "Бақылау қорытындысы"
      ],
      [
        "Проявления начались при письме; другая жалоба появилась спустя годы.",
        "Writing symptoms began first; another complaint appeared years later.",
        "Алдымен жазу белгілері басталып, басқа шағым жылдардан кейін пайда болған."
      ],
      [
        "Как сформулировать связь с задачей без вывода о причине?",
        "How can task dependence be stated without a causal claim?",
        "Себеп бекітпей, тапсырмаға тәуелділікті қалай айтуға болады?"
      ],
      [
        "Два паттерна в одной кисти не доказывают, что упражнения или привычка вызвали болезнь. Это клиническая характеристика действия и выхода.",
        "Two patterns in the same hand do not prove that practice caused disease. They characterize the task and its motor output.",
        "Бір қолдағы екі көрініс жаттығудың ауруға себеп болғанын дәлелдемейді. Бұл әрекет пен оның шығысын сипаттайды."
      ],
      0,
      [
        [
          "correct",
          [
            "Описать два различающихся паттерна в одной кисти.",
            "Describe two distinct patterns in one hand.",
            "Бір қолдағы екі бөлек көріністі сипаттау."
          ],
          [
            "В отчёте письмо и мышь связаны с различными проявлениями.",
            "The report links writing and mouse use to different findings.",
            "Мақала жазу мен тінтуірді әртүрлі белгімен байланыстырады."
          ],
          [
            "Это наблюдаемая зависимость, не этиология.",
            "That is an observed dependency, not etiology.",
            "Бұл байқалған тәуелділік, этиология емес."
          ]
        ],
        [
          "proof",
          [
            "Считать повторяющуюся работу доказанной причиной.",
            "Call repeated work a proven cause.",
            "Қайталанатын жұмысты дәлелденген себеп санау."
          ],
          [
            "У наблюдения нет такого сравнения причин.",
            "The case contains no causal comparison of that kind.",
            "Бұл жағдай ондай себептік салыстыру бермейді."
          ],
          [
            "Последовательность во времени не доказывает причинность.",
            "Temporal order does not prove causation.",
            "Уақыт реті себепті дәлелдемейді."
          ]
        ],
        [
          "same",
          [
            "Считать все проявления одним и тем же тремором.",
            "Call all signs the same tremor.",
            "Барлық белгіні бірдей тремор деу."
          ],
          0,
          [
            "Поза без тремора и тремор при другой задаче различаются.",
            "Posture without tremor differs from tremor during another action.",
            "Треморсыз қалып пен басқа әрекеттегі тремор бөлек."
          ]
        ]
      ]
    ]
  ]
};
export function m12R29(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m12R29Id,moduleId:12,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Two Task-Specific Dystonias in One Hand (2013), case and video caption.","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3737436/"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/12/cases?lang="+language,title:L(["Задачи модуля 12","Module 12 cases","12-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-12-"+m12R29Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
