import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m11R33Id = "grasp-without-transport-r33";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Предмет в двух местах",
    "An object in two places",
    "Екі орындағы зат"
  ],
  "intro": [
    "Сопоставьте, как расположение предмета меняло одно движение руки.",
    "Compare how an object’s location changed one hand action.",
    "Заттың орны бір қол қимылын қалай өзгерткенін салыстырыңыз."
  ],
  "summary": [
    "Размер раскрытия кисти и перенос руки связаны; их вклад можно различить, когда необходимость переноса меняется.",
    "Hand aperture and arm transport are linked; their contributions can be distinguished by varying the need to transport the hand.",
    "Қол басының ашылуы мен қолды нысанаға жеткізу өзара байланысты; қолды жеткізу қажеті өзгергенде олардың үлесін ажыратуға болады."
  ],
  "facts": [
    [
      "Исследователи меняли руку, половину поля зрения и размер предмета, регистрируя раскрытие кисти при захвате.",
      "The researchers varied the hand, visual hemifield, and object size while recording hand aperture during grasping.",
      "Зерттеушілер затты ұстау кезінде қол басының ашылуын тіркеп, қолды, көру өрісінің жартысын және зат өлшемін өзгертті."
    ],
    [
      "Объект размещался рядом с кистью либо в 30 см от неё. Нарушение настройки раскрытия кисти не обнаружили в близком условии.",
      "The object was next to the hand or 30 cm away. The grip-aperture scaling deficit was not found in the near condition.",
      "Зат қол басының жанында немесе одан 30 см жерде тұрды. Жақын жағдайда қол басының ашылуын зат өлшеміне бейімдеу бұзылысы анықталмады."
    ],
    [
      "При требуемом переносе кисти нарушение захвата выявили только для правой руки в правой половине поля зрения.",
      "When arm transport was required, grip scaling was impaired only for the right hand in the right visual hemifield.",
      "Қолды затқа жеткізу қажет болғанда ашылуды бейімдеу бұзылысы тек оң қолмен көру өрісінің оң жартысындағы затты ұстағанда байқалды."
    ],
    [
      "У этого человека ранее описывали ошибки достижения предмета для той же пары: правая рука и правая половина поля.",
      "This person’s previously described reaching errors involved the same pairing: right hand and right hemifield.",
      "Бұл адамда нысанаға қол жеткізу қателері бұрын да сол жұпта байқалған: оң қол және көру өрісінің оң жартысы."
    ],
    [
      "Авторы предложили, что неточность переноса руки может создавать пространственную неопределённость и вторично влиять на раскрытие кисти.",
      "The authors proposed that impaired transport can create spatial uncertainty and affect aperture secondarily.",
      "Авторлар қолды жеткізу дәлсіздігі кеңістіктік белгісіздік туғызып, қол басының ашылуына жанама әсер етуі мүмкін деп ұсынды."
    ],
    [
      "Данные получены у одного человека; авторы отличали вторичное изменение при переносе от возможного первичного нарушения захвата у других людей.",
      "This was one participant; the authors distinguished a transport-related secondary change from possible primary grasping deficits in other people.",
      "Бұл бір қатысушының деректері; авторлар жеткізуге байланысты жанама өзгерісті басқа адамдардағы ұстаудың ықтимал бастапқы бұзылысынан ажыратты."
    ]
  ],
  "steps": [
    [
      "measure",
      [
        "Что регистрировали?",
        "What was recorded?",
        "Не тіркелді?"
      ],
      0,
      [
        "Какой параметр связан с размером предмета?",
        "Which measure relates to object size?",
        "Зат өлшемімен қай көрсеткіш байланысты?"
      ],
      [
        "Раскрытие кисти можно сопоставлять с размером, не подменяя его силой сжатия.",
        "Hand aperture can be compared with size without treating it as grip force.",
        "Қол басының ашылуын қысу күшімен шатастырмай, зат өлшемімен салыстыруға болады."
      ],
      0,
      [
        [
          "aperture",
          [
            "Раскрытие кисти",
            "Hand aperture",
            "Қол басының ашылуы"
          ],
          0,
          [
            "Это пространственный параметр формы кисти.",
            "This is a spatial measure of hand shape.",
            "Бұл қол басы пішінінің кеңістіктік өлшемі."
          ]
        ],
        [
          "force",
          [
            "Сила сжатия",
            "Grip force",
            "Қысу күші"
          ],
          [
            "Здесь описано положение пальцев.",
            "Finger spacing is the reported quantity.",
            "Мұнда саусақтардың аралығы сипатталған."
          ],
          [
            "Сила и расстояние между пальцами не взаимозаменяемы.",
            "Force and finger spacing are not interchangeable.",
            "Күш пен саусақ аралығы бірін-бірі алмастырмайды."
          ]
        ],
        [
          "vision",
          [
            "Острота зрения",
            "Visual acuity",
            "Көру өткірлігі"
          ],
          [
            "Меняли сторону поля, а измеряли захват.",
            "Visual side varied, but grasp was measured.",
            "Көру өрісінің жағы өзгертілді, ал ұстау өлшенді."
          ],
          [
            "Раскрытие кисти не является мерой остроты зрения.",
            "Aperture is not a visual-acuity measurement.",
            "Қол басының ашылуы көру өткірлігін өлшемейді."
          ]
        ]
      ]
    ],
    [
      "near",
      [
        "Предмет рядом",
        "Object nearby",
        "Зат жақында"
      ],
      1,
      [
        "Что менялось между положениями?",
        "What changed between these positions?",
        "Орындар арасында не өзгерді?"
      ],
      [
        "Близкое положение убирает необходимость переноса руки, сохраняя сам захват.",
        "The near condition removes arm transport while retaining grasping.",
        "Жақын орналасқанда қолды нысанаға жеткізу қажет емес, бірақ затты ұстау сақталады."
      ],
      2,
      [
        [
          "none",
          [
            "Исчез сам захват",
            "Grasping was removed",
            "Затты ұстау алынып тасталды"
          ],
          [
            "В близком условии раскрытие кисти по-прежнему оценивали.",
            "The hand aperture was still assessed nearby.",
            "Жақын жағдайда да қол басының ашылуы бағаланды."
          ],
          [
            "Без захвата сравнение формы кисти не имело бы смысла.",
            "Removing grasping would remove the aperture comparison.",
            "Ұстау болмаса, қол басы пішінін салыстыру мүмкін болмас еді."
          ]
        ],
        [
          "sole",
          [
            "Расстояние доказано единственной причиной",
            "Distance is proved to be the only cause",
            "Арақашықтықтың жалғыз себеп екені дәлелденді"
          ],
          [
            "Вместе с расстоянием изменилась необходимость переноса руки.",
            "Changing distance changed transport demand as well.",
            "Арақашықтықпен бірге қолды жеткізу қажеттігі де өзгерді."
          ],
          [
            "Различие условий не позволяет приписать всё геометрическому расстоянию.",
            "The contrast does not isolate distance alone as the mechanism.",
            "Айырмашылық механизмді тек арақашықтыққа телуге мүмкіндік бермейді."
          ]
        ],
        [
          "remove",
          [
            "Менялась необходимость переноса",
            "The need for transport changed",
            "Қолды жеткізу қажеттігі өзгерді"
          ],
          1,
          [
            "Сохранность близкого захвата ограничивает гипотезу общего дефицита раскрытия.",
            "Preserved nearby grasp constrains a global aperture-deficit account.",
            "Жақында ұстаудың сақталуы ашылудың жалпы бұзылысы болжамын шектейді."
          ]
        ]
      ]
    ],
    [
      "field",
      [
        "Какая комбинация?",
        "Which combination?",
        "Қай үйлесім?"
      ],
      2,
      [
        "Как распределён дефицит?",
        "How is the deficit distributed?",
        "Бұзылыс қалай таралған?"
      ],
      [
        "Эффект наблюдался при определённой комбинации руки и поля, а не при каждом движении правой кисти.",
        "The effect was specific to a hand–field pair, not every right-hand action.",
        "Әсер оң қолдың әр қимылында емес, қол мен көру өрісінің нақты жұбында байқалған."
      ],
      1,
      [
        [
          "hand",
          [
            "Любое движение правой руки",
            "Any movement of the right hand",
            "Оң қолдың кез келген қимылы"
          ],
          [
            "Нарушение не найдено во всех полях.",
            "The deficit was not found in every visual field condition.",
            "Бұзылыс көру өрісінің барлық жағдайында анықталмады."
          ],
          [
            "Для эффекта имела значение сторона предмета.",
            "Object side mattered for the effect.",
            "Әсер үшін заттың қай жақта тұрғаны маңызды болды."
          ]
        ],
        [
          "pair",
          [
            "Правая рука в правой половине поля",
            "Right hand in the right hemifield",
            "Оң қол және көру өрісінің оң жартысы"
          ],
          2,
          [
            "Указание обеих переменных сохраняет специфичность результата.",
            "Stating both variables preserves the result’s specificity.",
            "Екі айнымалыны атау нәтиженің ерекшелігін сақтайды."
          ]
        ],
        [
          "field",
          [
            "Обе руки в правой половине поля",
            "Either hand in the right hemifield",
            "Көру өрісінің оң жартысында екі қол да"
          ],
          [
            "Эффект был описан для правой руки.",
            "The effect was reported for the right hand.",
            "Әсер оң қолда сипатталған."
          ],
          [
            "Одного указания стороны поля недостаточно.",
            "Visual field alone does not specify the pattern.",
            "Тек көру өрісінің жағын айту жеткіліксіз."
          ]
        ]
      ]
    ],
    [
      "reaching",
      [
        "Что было известно о достижении?",
        "Prior reaching finding",
        "Нысанаға жету туралы бұрын не белгілі?"
      ],
      3,
      [
        "Как соотнести два признака?",
        "How are the two findings related?",
        "Екі белгі қалай байланысты?"
      ],
      [
        "Совпадение условий связывает ошибки достижения и захвата, но само по себе не доказывает причинности.",
        "Matching conditions connect reaching and grasping errors without establishing causation.",
        "Бірдей жағдай екі қатенің байланысын көрсетеді, бірақ өздігінен себептілікті дәлелдемейді."
      ],
      0,
      [
        [
          "link",
          [
            "Они возникали в одной комбинации",
            "They occurred in the same pairing",
            "Екеуі бір жұпта пайда болған"
          ],
          3,
          [
            "Совпадение условий даёт проверяемую гипотезу.",
            "The matching conditions suggest a testable hypothesis.",
            "Жағдайлардың сәйкестігі тексерілетін болжам береді."
          ]
        ],
        [
          "opposite",
          [
            "Нарушения локализованы в противоположных полях",
            "They occur in opposite visual fields",
            "Бұзылыстар қарама-қарсы көру өрістерінде болды"
          ],
          [
            "Оба результата описаны справа.",
            "Both were reported on the right.",
            "Екі нәтиже де оң жақта сипатталған."
          ],
          [
            "Противоположности здесь нет.",
            "They are not opposing patterns here.",
            "Мұнда қарама-қарсылық жоқ."
          ]
        ],
        [
          "prove",
          [
            "Совпадение уже доказывает причинность",
            "Matching alone establishes causation",
            "Сәйкестік себептілікті бірден дәлелдейді"
          ],
          [
            "Условия совпадают без прямого измерения посредника.",
            "Conditions match without measuring a mediator directly.",
            "Аралық буын тікелей өлшенбесе де, жағдайлар сәйкес."
          ],
          [
            "Причинный механизм требует дополнительных сравнений.",
            "A causal mechanism requires additional comparisons.",
            "Себептік механизмге қосымша салыстыру керек."
          ]
        ]
      ]
    ],
    [
      "mechanism",
      [
        "Рабочее объяснение",
        "Working explanation",
        "Жұмыс болжамы"
      ],
      4,
      [
        "Какая цепочка предложена?",
        "Which sequence was proposed?",
        "Қандай тізбек ұсынылған?"
      ],
      [
        "Ошибка пространственного управления переносом может изменить подготовку кисти до контакта.",
        "A transport-related spatial error may alter hand shaping before contact.",
        "Қолды кеңістікте жеткізу қатесі жанасуға дейінгі қол пішініне әсер етуі мүмкін."
      ],
      2,
      [
        [
          "muscle",
          [
            "Мышцы пальцев перестают сокращаться",
            "Finger muscles can no longer contract",
            "Саусақ бұлшықеттері жиырылмай қалды"
          ],
          [
            "Близкий захват оставался доступным.",
            "Nearby grasp remained available.",
            "Жақындағы затты ұстау сақталған."
          ],
          [
            "Постоянный периферический паралич не объясняет контраст.",
            "Persistent peripheral paralysis does not explain this contrast.",
            "Тұрақты шеткі салдану бұл айырмашылықты түсіндірмейді."
          ]
        ],
        [
          "size",
          [
            "Изменился реальный размер предмета при переносе",
            "Transport changed physical object size",
            "Жеткізу заттың нақты өлшемін өзгертті"
          ],
          [
            "Размер был отдельной переменной опыта.",
            "Size was varied independently as a factor.",
            "Өлшем тәжірибенің бөлек айнымалысы болды."
          ],
          [
            "Объяснение относится к обработке положения, а не к физическому увеличению предмета.",
            "The proposed account concerns spatial processing, not physical enlargement.",
            "Болжам заттың физикалық ұлғаюына емес, орнын өңдеуге қатысты."
          ]
        ],
        [
          "uncertain",
          [
            "Неточный перенос меняет подготовку захвата",
            "Inaccurate transport affects preparation of grasp",
            "Дәл емес жеткізу ұстауға дайындықты өзгертеді"
          ],
          4,
          [
            "Это предложенный механизм, а не отдельная прямая запись неопределённости.",
            "The mechanism is proposed, not a direct recording of uncertainty.",
            "Бұл ұсынылған механизм, белгісіздіктің тікелей өлшемі емес."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Граница обобщения",
        "Limit of generalization",
        "Жалпылау шегі"
      ],
      5,
      [
        "Как применить вывод к другим случаям?",
        "How far does the conclusion extend?",
        "Қорытынды басқа жағдайларға қаншалықты таралады?"
      ],
      [
        "Критична проверка контраста задач у каждого человека, а не предположение об одинаковом механизме.",
        "It is important to compare task conditions rather than presume the same mechanism in everyone.",
        "Бәрінде бір механизм деп болжамай, әр адамда тапсырма жағдайларын салыстыру маңызды."
      ],
      1,
      [
        [
          "all",
          [
            "Любое нарушение захвата вторично",
            "All grasp deficits are secondary",
            "Ұстаудың барлық бұзылысы жанама"
          ],
          [
            "Это было единичное наблюдение.",
            "This was a single case.",
            "Бұл бір жағдай ғана."
          ],
          [
            "Другие локализации и сочетания симптомов остаются возможны.",
            "Other lesion locations and symptom combinations remain possible.",
            "Басқа зақым орындары мен белгілер үйлесімі болуы мүмкін."
          ]
        ],
        [
          "bound",
          [
            "Механизм поддержан для этого контраста",
            "The mechanism has support for this contrast",
            "Механизм осы салыстыру үшін қолдау тапты"
          ],
          5,
          [
            "Сохранный близкий захват относится именно к описанному человеку.",
            "Preserved nearby grasp applies to the person described.",
            "Жақында ұстаудың сақталуы осы сипатталған адамға қатысты."
          ]
        ],
        [
          "ignore",
          [
            "Данные не дают никакого механистического ограничения",
            "The data constrain no mechanism",
            "Деректер ешбір механизмді шектемейді"
          ],
          [
            "Два условия разошлись по одному важному требованию.",
            "The two conditions differed on an important task demand.",
            "Екі жағдай маңызды бір талап бойынша ажырады."
          ],
          [
            "Контраст ослабляет гипотезу нарушения захвата при любой задаче.",
            "The contrast weakens an across-task grasp deficit hypothesis.",
            "Салыстыру барлық тапсырмада ұстау бұзылады деген болжамды әлсіретеді."
          ]
        ]
      ]
    ]
  ]
};
export function m11R33(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m11R33Id,moduleId:11,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Cavina-Pratesi et al. (2010). Impaired grasping in a patient with optic ataxia.","href":"https://pubmed.ncbi.nlm.nih.gov/19766131/"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/11/cases?lang="+language,title:L(["Задачи модуля 11","Module 11 cases","11-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-11-"+m11R33Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
