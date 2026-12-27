import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m14R32Id = "thalamic-memory-formats-r32";
type T = [string, string, string];
type O = [string, T, T | number, T];
type Step = [string, T, T | number, T, T, number, [O,O,O]];
const copy: { title:T; intro:T; summary:T; facts:T[]; steps:Step[] } = {
  "title": [
    "Один список, две задачи",
    "One list, two tasks",
    "Бір тізім, екі тапсырма"
  ],
  "intro": [
    "Сопоставьте результаты нескольких заданий и снимок из одного наблюдения.",
    "Compare several task results and the imaging from one observation.",
    "Бір бақылаудағы бірнеше тапсырма нәтижесін және суретті салыстырыңыз."
  ],
  "summary": [
    "Разные форматы памяти и манипуляции информацией расходятся после очага в переднем таламусе; данные не выделяют один клеточный механизм.",
    "Memory formats and mental manipulation dissociate after an anterior thalamic lesion; the data do not isolate a cellular mechanism.",
    "Алдыңғы таламус зақымынан кейін жад тапсырмаларының нәтижелері мен ақпаратты ойша өңдеу ажырайды; деректер бір жасушалық механизмді дараламайды."
  ],
  "facts": [
    [
      "Человек подробно описывал многие занятия до болезни, но не помнил причину текущего пребывания в больнице.",
      "The person described many pre-illness activities in detail but did not recall the reason for the current hospital stay.",
      "Адам ауырғанға дейінгі көптеген істерін егжей-тегжейлі айтып берді, бірақ қазіргі ауруханаға не себепті түскенін есіне түсіре алмады."
    ],
    [
      "В отсроченном свободном воспроизведении через 10 минут названо 1 из 10 слов. При выборе узнаны 8 из 10 изученных слов; все 10 новых определены как новые.",
      "At 10-minute free recall, 1 of 10 words was recalled. With choices, 8 of 10 studied words were recognized; all 10 foils were identified as new.",
      "10 минуттан кейін еркін еске түсіруде 10 сөздің 1-еуі айтылды. Нұсқалар берілгенде бұрынғы 10 сөздің 8-і танылды, ал 10 бөгде сөздің бәрі жаңа деп белгіленді."
    ],
    [
      "Участница правильно повторяла до пяти цифр в прямом порядке, но не могла повторить три в обратном.",
      "The participant could repeat up to five digits forward but could not repeat three backward.",
      "Қатысушы бес цифрға дейін тура ретпен қайталады, бірақ үш цифрды кері ретпен айта алмады."
    ],
    [
      "В тесте на называние предъявленных предметов существенных затруднений не выявили; полного стандартизованного языкового обследования не было.",
      "Object naming showed no significant difficulty; a full standardized language assessment was not performed.",
      "Көрсетілген заттарды атауда елеулі қиындық анықталмады; толық стандартталған тіл тексеруі жүргізілмеді."
    ],
    [
      "На МРТ виден очаг в переднелатеральном таламусе слева, преимущественно в области переднего ядра. Мамиллоталамический тракт по описанию не поражён.",
      "MRI showed a left anterolateral thalamic lesion, mainly in the anterior nuclear region. The mammillothalamic tract was described as spared.",
      "МРТ сол жақ алдыңғы-бүйір таламуста, негізінен алдыңғы ядро аймағында, ошақ көрсетті. Сипаттама бойынша мамиллоталамустық жол зақымданбаған."
    ],
    [
      "Авторы также зарегистрировали снижение показателей бодрствующего внимания; выполнены разные задания, но наблюдение относится к одному человеку.",
      "The authors also found reduced alertness measures; several tasks were used, but this remains one observation.",
      "Авторлар сергектік көрсеткіштерінің төмендегенін де анықтады; түрлі тапсырмалар орындалғанымен, бұл бір адамның бақылауы."
    ]
  ],
  "steps": [
    [
      "period",
      [
        "Какой период забывается?",
        "Which period is affected?",
        "Қай кезеңнің жады бұзылған?"
      ],
      0,
      [
        "Что можно сказать без гипотезы о точном очаге?",
        "What can be said without a localization hypothesis?",
        "Нақты ошақ туралы болжамсыз не айтуға болады?"
      ],
      [
        "Неравномерность между недавним событием и прежними занятиями показывает, что память не исчезла одинаково для всех периодов.",
        "The contrast between a recent event and prior activities shows loss was not uniform across time periods.",
        "Жуырдағы оқиға мен бұрынғы істердің айырмасы жад барлық кезеңде бірдей бұзылмағанын көрсетеді."
      ],
      2,
      [
        [
          "remote",
          [
            "Потеряны только давние события",
            "Only remote memories are lost",
            "Тек бұрынғы оқиғалар ұмытылған"
          ],
          [
            "Многие прежние занятия описаны подробно.",
            "Many prior activities were described in detail.",
            "Бұрынғы көптеген іс егжей-тегжейлі сипатталған."
          ],
          [
            "Старые сведения не были утрачены целиком.",
            "Old information was not lost wholesale.",
            "Бұрынғы ақпарат толық жоғалмаған."
          ]
        ],
        [
          "global",
          [
            "Вся память отсутствует",
            "All memory is absent",
            "Жад түгел жоғалған"
          ],
          [
            "Подробности некоторых прежних занятий доступны.",
            "Details of some prior activities remained accessible.",
            "Бұрынғы кей істердің егжей-тегжейі есте сақталған."
          ],
          [
            "Сохранное содержание исключает полную утрату памяти.",
            "Retained content rules out total memory loss.",
            "Сақталған ақпарат жадтың толық жоғалуын жоққа шығарады."
          ]
        ],
        [
          "recent",
          [
            "Недавнее событие хуже доступно",
            "A recent event is less accessible",
            "Жуырдағы оқиғаны еске түсіру қиынырақ"
          ],
          0,
          [
            "Временной контраст здесь описательный, а не доказательство сохранности всех старых воспоминаний.",
            "The temporal contrast is descriptive, not proof that all old memories were intact.",
            "Уақыттық айырмашылық бақылауды сипаттайды, бұрынғы естеліктің бәрі сақталғанын дәлелдемейді."
          ]
        ]
      ]
    ],
    [
      "recall",
      [
        "Два формата ответа",
        "Two response formats",
        "Жауаптың екі түрі"
      ],
      1,
      [
        "Какой вывод наиболее точен?",
        "Which conclusion is most precise?",
        "Қай тұжырым ең нақты?"
      ],
      [
        "Узнавание с опорой на список и свободное извлечение предъявляют разные требования, и результаты отличаются.",
        "Recognition with a list and free retrieval place different demands and yield different performance.",
        "Тізім арқылы тану мен еркін еске түсірудің талаптары бөлек, нәтижелері де әртүрлі."
      ],
      1,
      [
        [
          "erase",
          [
            "Все следы предъявления исчезли",
            "All traces of prior exposure are gone",
            "Бұрынғы ұсынудың ізі түгел жойылған"
          ],
          [
            "Большинство изученных слов узнаётся.",
            "Most studied items were recognized.",
            "Бұрын берілген сөздердің көбі танылған."
          ],
          [
            "Это показывает доступность части информации при подсказке.",
            "Some information remained accessible with cues.",
            "Бұл нұсқалар берілсе, ақпараттың бір бөлігі қолжетімді екенін көрсетеді."
          ]
        ],
        [
          "format",
          [
            "Выбор помог получить доступ к словам",
            "Choices helped access studied items",
            "Нұсқалар сөздерді тануға көмектесті"
          ],
          1,
          [
            "Правильное отклонение новых слов отличает узнавание от простого согласия на любое слово.",
            "Correct rejection of new words separates recognition from endorsing every item.",
            "Жаңа сөздерді дұрыс ажырату тануды барлық сөзге бірдей келісуден бөледі."
          ]
        ],
        [
          "normal",
          [
            "Оба формата показывают норму",
            "Both formats show normal performance",
            "Екі тәсіл де қалыпты нәтиже көрсетті"
          ],
          [
            "Свободно названо лишь одно слово.",
            "Only one word was freely recalled.",
            "Еркін еске түсіруде бір сөз ғана айтылды."
          ],
          [
            "Результат узнавания нельзя переносить на свободное воспроизведение.",
            "Recognition performance cannot be substituted for free recall.",
            "Тану нәтижесі еркін еске түсіруді алмастырмайды."
          ]
        ]
      ]
    ],
    [
      "digits",
      [
        "Перестановка цифр",
        "Reordering digits",
        "Цифрларды қайта реттеу"
      ],
      2,
      [
        "Что добавляет обратный порядок?",
        "What does backward order add?",
        "Кері рет қандай қосымша талап қояды?"
      ],
      [
        "Обратный порядок требует удержать элементы и изменить их последовательность, а не только повторить.",
        "Backward span requires holding the digits and transforming their sequence, not merely repeating them.",
        "Кері рет цифрларды есте ұстап қана қоймай, олардың ретін ойша өзгертуді талап етеді."
      ],
      0,
      [
        [
          "manip",
          [
            "Требуется мысленно изменить порядок",
            "It requires mental reordering",
            "Ретті ойша өзгерту қажет"
          ],
          2,
          [
            "Сравнение указывает на сложность манипуляции, но не изолирует вклад внимания.",
            "The contrast indicates difficulty with manipulation without isolating attention.",
            "Айырмашылық ойша өңдеу қиындығын көрсетеді, бірақ зейіннің үлесін дараламайды."
          ]
        ],
        [
          "none",
          [
            "Требование в двух пробах одно и то же",
            "Both tasks make the same demand",
            "Екі сынақтың талабы бірдей"
          ],
          [
            "Вторая проба меняет последовательность.",
            "The second task changes the sequence.",
            "Екінші сынақта реттілік өзгереді."
          ],
          [
            "Простой повтор не требует такой операции.",
            "Simple repetition does not require this operation.",
            "Жай қайталау мұндай әрекетті талап етпейді."
          ]
        ],
        [
          "hearing",
          [
            "Показана неспособность слышать цифры",
            "The person could not hear the digits",
            "Адам цифрларды естімеген"
          ],
          [
            "До пяти цифр повторено правильно.",
            "Up to five digits were repeated correctly.",
            "Бес цифрға дейін дұрыс қайталанды."
          ],
          [
            "Успешное повторение против версии о полном отсутствии восприятия.",
            "Successful repetition argues against total lack of perception.",
            "Дұрыс қайталау толық қабылдамау болжамына қарсы."
          ]
        ]
      ]
    ],
    [
      "language",
      [
        "Что показывает называние",
        "What naming shows",
        "Атау нені көрсетеді"
      ],
      3,
      [
        "Что меняет сохранность называния?",
        "What does preserved naming change?",
        "Атау қабілетінің сақталуы нені өзгертеді?"
      ],
      [
        "Сохранность проверенного называния ослабляет объяснение всех ошибок речевым выходом, но не исключает отдельных речевых трудностей.",
        "Preserved tested naming weakens a broad speech-output explanation but does not exclude specific language difficulties.",
        "Тексерілген атау қабілетінің сақталуы барлық қатені сөйлеу жауабымен түсіндіруді әлсіретеді, бірақ жеке тіл қиындығын жоққа шығармайды."
      ],
      2,
      [
        [
          "cause",
          [
            "Все ошибки вызваны потерей называния",
            "All errors result from naming loss",
            "Барлық қате атау қабілетінің жоғалуынан"
          ],
          [
            "Называние предъявленных предметов удавалось.",
            "Naming presented objects was successful.",
            "Көрсетілген заттарды атау орындалды."
          ],
          [
            "Общая неспособность назвать предметы не объясняет контраст заданий.",
            "Global naming failure cannot explain the task contrast.",
            "Жалпы атау қабілетсіздігі тапсырмалар айырмасын түсіндірмейді."
          ]
        ],
        [
          "all",
          [
            "Вся речь формально подтверждена как нормальная",
            "All language function was formally proven normal",
            "Тілдің барлық қызметі қалыпты екені ресми дәлелденді"
          ],
          [
            "Полного языкового тестирования не проводили.",
            "A full language battery was not administered.",
            "Толық тіл тесті өткізілмеген."
          ],
          [
            "Один формат называния не охватывает все речевые функции.",
            "One naming format does not cover every language function.",
            "Бір атау форматы тілдің барлық қызметін қамтымайды."
          ]
        ],
        [
          "bounds",
          [
            "Объяснение через общий сбой называния слабее",
            "A general naming explanation is weaker",
            "Жалпы атау бұзылысымен түсіндіру әлсіздеу"
          ],
          3,
          [
            "Называние и самостоятельное извлечение материала нельзя считать одним процессом.",
            "Naming and self-directed retrieval need not be the same process.",
            "Атау мен материалды өздігінен еске түсіру бір үдеріс емес."
          ]
        ]
      ]
    ],
    [
      "anatomy",
      [
        "Снимок и путь",
        "Imaging and pathway",
        "Сурет және жол"
      ],
      4,
      [
        "Какое утверждение согласуется со снимком?",
        "Which statement fits the imaging?",
        "Қай тұжырым суретке сәйкес?"
      ],
      [
        "Память была нарушена без видимого поражения мамиллоталамического тракта, что совместимо с вкладом переднеталамического узла.",
        "Memory was impaired without visible damage to the mammillothalamic tract, consistent with a role for the anterior thalamic node.",
        "Мамиллоталамустық жолдың көрінетін зақымы болмаса да, жад бұзылған; бұл алдыңғы таламус түйінінің үлесіне сәйкес."
      ],
      1,
      [
        [
          "cut",
          [
            "Обязательно разрушен мамиллоталамический тракт",
            "The mammillothalamic tract must be destroyed",
            "Мамиллоталамустық жол міндетті түрде бұзылған"
          ],
          [
            "По снимку тракт сохранён.",
            "The tract was described as spared.",
            "Сипаттама бойынша жол сақталған."
          ],
          [
            "Такая локализация против требования видимого разрыва тракта в каждом случае.",
            "This location argues against requiring visible tract interruption in every case.",
            "Бұл орналасу әр жағдайда жол міндетті түрде көрініп үзілетінін қолдамайды."
          ]
        ],
        [
          "node",
          [
            "Совместимо с вкладом переднего таламуса",
            "Consistent with anterior thalamic involvement",
            "Алдыңғы таламустың қатысуына сәйкес"
          ],
          4,
          [
            "Структурная сохранность тракта не доказывает нормальную функцию всей сети.",
            "Structural preservation of the tract does not establish normal function of the entire network.",
            "Жолдың құрылымдық сақталуы тұтас желі қызметінің қалыптылығын дәлелдемейді."
          ]
        ],
        [
          "only",
          [
            "Точно определены отдельные повреждённые нейроны",
            "The affected individual neurons are known exactly",
            "Зақымдалған жеке нейрондар дәл анықталған"
          ],
          [
            "Приведена клиническая МРТ.",
            "The report presents clinical MRI.",
            "Есепте клиникалық МРТ берілген."
          ],
          [
            "Структурное изображение такого масштаба не разрешает клеточный механизм.",
            "Structural imaging at this scale cannot resolve a cellular mechanism.",
            "Осы ауқымдағы құрылымдық сурет жасушалық механизмді ажырата алмайды."
          ]
        ]
      ]
    ],
    [
      "limits",
      [
        "Какие пределы у вывода?",
        "What limits the conclusion?",
        "Қорытындының шегі қандай?"
      ],
      5,
      [
        "Какой итог уважает и память, и внимание?",
        "What conclusion respects memory and attention findings?",
        "Қай қорытынды жад пен зейін деректерін қатар ескереді?"
      ],
      [
        "Несколько проб показывают избирательность, но один очаг и сопутствующее снижение внимания не разделяют вклады всех механизмов.",
        "Several tasks show selectivity, but one lesion and reduced alertness do not isolate all mechanisms.",
        "Бірнеше сынақ таңдамалылықты көрсетеді, бірақ бір ошақ пен қатар төмендеген сергектік барлық механизмнің үлесін ажыратпайды."
      ],
      0,
      [
        [
          "network",
          [
            "Видна диссоциация; причины нельзя целиком разделить",
            "There is a dissociation, but causes are not fully separated",
            "Айырмашылық бар, бірақ себептер толық ажыратылмаған"
          ],
          5,
          [
            "Данные поддерживают сетевой вклад, а не доказательство единственной причины.",
            "The findings support network involvement rather than a single proven cause.",
            "Нәтиже жалғыз дәлелденген себепті емес, жүйке желісінің қатысуын қолдайды."
          ]
        ],
        [
          "attention",
          [
            "Всё полностью объяснено вниманием",
            "Alertness fully explains everything",
            "Бәрі тек сергектікпен түсіндіріледі"
          ],
          [
            "Форматы памяти разошлись при одном и том же общем состоянии.",
            "Memory formats diverged within the same overall clinical state.",
            "Жалпы клиникалық жағдай бір болғанда да жад тапсырмасының нәтижелері әртүрлі болды."
          ],
          [
            "Снижение внимания может влиять на пробы, но его достаточность не показана.",
            "Reduced alertness may contribute, but it is not shown to be sufficient.",
            "Сергектіктің төмендеуі әсер етуі мүмкін, бірақ оның жеткілікті себеп екені көрсетілмеген."
          ]
        ],
        [
          "universal",
          [
            "Один случай устанавливает механизм для всех",
            "One case establishes a mechanism for everyone",
            "Бір жағдай бәріне ортақ механизмді анықтайды"
          ],
          [
            "Исследован один человек.",
            "One person was studied.",
            "Бір адам зерттелген."
          ],
          [
            "Частоту профиля и универсальность причины оценить нельзя.",
            "Neither the frequency nor the universality of the mechanism is established.",
            "Үлгінің жиілігі де, механизмнің әмбебаптығы да анықталмаған."
          ]
        ]
      ]
    ]
  ]
};
export function m14R32(language: Language): VirtualPatientScenario {
  const L = ([ru,en,kz]:T) => language === "RU" ? ru : language === "EN" ? en : kz;
  const data = (v:T|number) => L(typeof v === "number" ? copy.facts[v] : v);
  return {id:m14R32Id,moduleId:14,visualProfile:null,title:L(copy.title),opening:L(copy.intro),
    patient:L(["Наблюдение из публикации","Published clinical observation","Жарияланған клиникалық бақылау"]),
    profile:L(["Взрослый; учебный разбор","Adult; teaching review","Ересек адам; оқу талдауы"]),
    syntheticNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."]),
    provenance:{kind:"published-case",citations:[{"title":"Grulich et al. (2025). Unique amnestic syndrome after isolated left anterolateral thalamic stroke: a case report.","href":"https://doi.org/10.1186/s12883-025-04085-9"}],documented:copy.facts.map(L),adaptationNote:L(["Опубликованное наблюдение; личные данные, изображения и лечение не включены.","Published observation; personal details, images and treatment omitted.","Жарияланған бақылау; жеке деректер, суреттер және ем берілмеген."])},
    mechanismSummary:L(copy.summary),comparisonLink:{href:"/modules/14/cases?lang="+language,title:L(["Задачи модуля 14","Module 14 cases","14-модуль тапсырмалары"])},
    stages:copy.steps.map(([k,title,evidence,task,mechanism,correctOption,choices]):VirtualPatientStage=>{
      const id="vp-14-"+m14R32Id+"-"+k;
      const O=([key,text,response,feedback]:O)=>({id:id+"-"+key,text:L(text),response:data(response),feedback:L(feedback)});
      return {id,title:L(title),situation:L(["Сопоставьте готовые данные.","Compare the available evidence.","Дайын деректерді салыстырыңыз."]),newData:data(evidence),
        task:L(task),mechanism:L(mechanism),mentorPrompt:L(["Свяжите вывод с наблюдением.","Tie the conclusion to the observation.","Тұжырымды бақылаумен байланыстырыңыз."]),
        correctOption,options:[O(choices[0]),O(choices[1]),O(choices[2])]};
    }),
  };
}
