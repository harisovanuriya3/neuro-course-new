import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m18R35Id = "exact-and-approximate-number";
const rows = [
  {
    "key": "near",
    "title": [
      "Проверка равенства",
      "Checking an equation",
      "Теңдікті тексеру"
    ],
    "data": [
      "В отчёте пациент ошибочно принял равенство 2 + 2 = 5 за верное.",
      "In the report, the patient incorrectly accepted 2 + 2 = 5 as true.",
      "Есепте пациент 2 + 2 = 5 теңдігін қателесіп дұрыс деп қабылдаған."
    ],
    "task": [
      "Какой вид ответа нарушен в этом примере?",
      "Which response is impaired in this example?",
      "Бұл мысалда жауаптың қай түрі бұзылған?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Точная проверка результата сложения.",
          "Exact verification of an addition result.",
          "Қосу нәтижесін дәл тексеру."
        ],
        "detail": [
          "Принят результат 5 вместо точного результата 4.",
          "Five was accepted instead of the exact result four.",
          "Дәл төрт нәтижесінің орнына бес қабылданған."
        ]
      },
      {
        "text": [
          "Определение чёткости изображения.",
          "Assessment of image sharpness.",
          "Кескін анықтығын бағалау."
        ],
        "detail": [
          "Эта проба оценивает арифметическое равенство, не остроту зрения.",
          "The task evaluates arithmetic equality, not visual acuity.",
          "Тапсырма көру жітілігін емес, арифметикалық теңдікті бағалайды."
        ]
      },
      {
        "text": [
          "Распознавание знакомого лица.",
          "Recognition of a familiar face.",
          "Таныс бетті тану."
        ],
        "detail": [
          "В примере не предъявляли лица.",
          "No face is involved in this example.",
          "Мысалда бет көрсетілген жоқ."
        ]
      }
    ]
  },
  {
    "key": "far",
    "title": [
      "Сильно отличающийся результат",
      "A grossly discrepant answer",
      "Айқын алшақ жауап"
    ],
    "data": [
      "В том же случае равенство 2 + 2 = 9 было легко отвергнуто.",
      "In the same case, 2 + 2 = 9 was readily rejected.",
      "Сол жағдайда 2 + 2 = 9 теңдігі оңай теріске шығарылған."
    ],
    "task": [
      "Что показывает успешное отклонение?",
      "What does the successful rejection show?",
      "Сәтті теріске шығару нені көрсетеді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Что точный ответ всегда известен.",
          "The exact result is always known.",
          "Дәл жауап әрдайым белгілі."
        ],
        "detail": [
          "Точность нельзя вывести из отклонения одного далёкого результата.",
          "Rejecting one distant answer does not establish exact calculation.",
          "Бір алшақ жауапты теріске шығару дәл есептеуді дәлелдемейді."
        ]
      },
      {
        "text": [
          "Что грубо неверный результат отличался от правдоподобного.",
          "A grossly wrong total could be distinguished from a plausible one.",
          "Өте қате нәтиже ықтимал жауаптан ажыратылған."
        ],
        "detail": [
          "Большое расхождение можно заметить без вычисления точного итога.",
          "A large discrepancy can be detected without computing the precise total.",
          "Үлкен айырманы нақты нәтижені есептемей-ақ байқауға болады."
        ]
      },
      {
        "text": [
          "Что все неверные суммы принимались.",
          "All false sums were accepted.",
          "Барлық қате қосынды қабылданған."
        ],
        "detail": [
          "Отчёт прямо показывает отклонение неверной суммы 9.",
          "The report explicitly documents rejection of the false total nine.",
          "Есеп тоғыз деген қате қосындының теріске шығарылғанын нақты көрсетеді."
        ]
      }
    ]
  },
  {
    "key": "contrast",
    "title": [
      "Сопоставление двух задач",
      "Comparing the two judgments",
      "Екі бағалауды салыстыру"
    ],
    "data": [
      "При одинаковых слагаемых ответ 5 приняли, а ответ 9 отвергли.",
      "With the same operands, five was accepted and nine rejected.",
      "Қосылғыштар бірдей болғанда бес қабылданып, тоғыз теріске шығарылды."
    ],
    "task": [
      "Какой вывод поддерживают обе пробы вместе?",
      "What inference do the two judgments support together?",
      "Екі бағалау бірге нені қолдайды?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Оба результата распознаны как правильные.",
          "Both totals were judged correct.",
          "Екі нәтиже де дұрыс деп танылған."
        ],
        "detail": [
          "Вторая сумма была отклонена.",
          "The second total was rejected.",
          "Екінші қосынды теріске шығарылды."
        ]
      },
      {
        "text": [
          "Приблизительное знание тоже полностью утрачено.",
          "Approximate number knowledge was also entirely lost.",
          "Шамамен сандық білім де толық жоғалған."
        ],
        "detail": [
          "Отличие далёкого результата от правдоподобного указывает на остаточную оценку величины.",
          "Rejecting a distant answer suggests residual magnitude judgment.",
          "Алшақ нәтижені теріске шығару шаманы бағалаудың сақталғанын көрсетеді."
        ]
      },
      {
        "text": [
          "Точный результат нарушен, но грубая оценка величины сохранена.",
          "Exact processing was impaired while approximate magnitude judgment was spared.",
          "Дәл өңдеу бұзылғанымен, шаманы жуық бағалау сақталған."
        ],
        "detail": [
          "Контраст при неизменных слагаемых разделяет два вида числового суждения.",
          "Holding operands fixed separates two kinds of number judgment.",
          "Қосылғыштардың өзгермеуі сандық бағалаудың екі түрін ажыратады."
        ]
      }
    ]
  },
  {
    "key": "battery",
    "title": [
      "Более широкий набор",
      "A wider task set",
      "Тапсырмалардың кең топтамасы"
    ],
    "data": [
      "Авторы также сопоставили несколько числовых задач, включая чтение чисел, сравнение чисел и определение чётности.",
      "The authors also compared several numerical tasks, including number reading, numerical comparison and parity judgment.",
      "Авторлар сандарды оқу, сандарды салыстыру және жұптықты анықтау секілді бірнеше сандық тапсырманы да салыстырған."
    ],
    "task": [
      "Зачем сравнивать разные операции?",
      "Why compare different numerical operations?",
      "Неге әртүрлі сандық амалды салыстыру қажет?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Проверить, ограничен ли контраст одной формой задания.",
          "Test whether the contrast is limited to one task format.",
          "Айырмашылық бір ғана тапсырма түрімен шектеле ме, соны тексеру."
        ],
        "detail": [
          "Повторение диссоциации в разных задачах поддерживает различие процессов, а не только одного примера сложения.",
          "A dissociation across tasks supports a process difference beyond one addition example.",
          "Айырманың бірнеше тапсырмада қайталануы бір қосу мысалынан кең үдеріс айырмасын қолдайды."
        ]
      },
      {
        "text": [
          "Доказать нормальность любого чтения.",
          "Prove that all reading is normal.",
          "Барлық оқудың қалыпты екенін дәлелдеу."
        ],
        "detail": [
          "Чтение чисел входило в набор; это не устанавливает нормальность всего чтения.",
          "Number reading was one task; it does not establish normal reading overall.",
          "Сандарды оқу топтамаға кірген, бірақ бүкіл оқудың қалыптылығын дәлелдемейді."
        ]
      },
      {
        "text": [
          "Подменить оценку чисел исследованием движений.",
          "Replace number assessment with movement testing.",
          "Санды бағалауды қимыл сынамасымен алмастыру."
        ],
        "detail": [
          "Набор сравнивает формы числовой обработки, а не силу или координацию мышц.",
          "The battery compares numerical processing, not muscle strength or coordination.",
          "Топтама бұлшықет күші мен үйлесімін емес, сандық өңдеуді салыстырады."
        ]
      }
    ]
  },
  {
    "key": "language",
    "title": [
      "Сопутствующие признаки",
      "Coexisting findings",
      "Қатар жүрген белгілер"
    ],
    "data": [
      "В опубликованном наблюдении авторы описали и афазию, и акалькулию.",
      "The authors reported aphasia as well as acalculia.",
      "Авторлар акалькулиямен қатар афазияны да сипаттаған."
    ],
    "task": [
      "Как ограничить интерпретацию?",
      "How should the interpretation be qualified?",
      "Түсіндірмені қалай шектеу керек?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Назвать случай изолированной акалькулией без языкового нарушения.",
          "Call it isolated acalculia without a language deficit.",
          "Мұны тіл бұзылысы жоқ оқшауланған акалькулия деу."
        ],
        "detail": [
          "В отчёте присутствует языковое нарушение.",
          "A language impairment is reported.",
          "Есепте тіл бұзылысы сипатталған."
        ]
      },
      {
        "text": [
          "Отделить диссоциацию числовых операций от утверждения о полной сохранности языка.",
          "Distinguish the numerical dissociation from a claim that language was fully preserved.",
          "Сандық амалдар айырмасын тіл толық сақталды деген тұжырымнан ажырату."
        ],
        "detail": [
          "Сохранность приблизительной оценки не означает сохранности всех языковых операций.",
          "Spared approximation does not imply fully preserved language.",
          "Жуық бағалаудың сақталуы барлық тіл амалы сақталғанын білдірмейді."
        ]
      },
      {
        "text": [
          "Считать, что все числовые способности исчезли из-за афазии.",
          "Conclude that aphasia abolished all numerical abilities.",
          "Афазия барлық сандық қабілетті жойды деу."
        ],
        "detail": [
          "Приблизительная оценка оставалась доступной в приведённом примере.",
          "Some approximation remained available in the reported example.",
          "Келтірілген мысалда жуық бағалау сақталған."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница вывода",
      "Limits of inference",
      "Қорытынды шегі"
    ],
    "data": [
      "Авторы предложили различать точное символическое вычисление и приблизительную оценку величины.",
      "The authors proposed distinguishing exact symbolic calculation from approximate magnitude processing.",
      "Авторлар дәл таңбалық есептеу мен шаманы жуық бағалауды ажыратуды ұсынған."
    ],
    "task": [
      "Чего этот случай не доказывает?",
      "What does the case not prove?",
      "Бұл жағдай нені дәлелдемейді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Что некоторые точные решения были нарушены.",
          "That some exact judgments were impaired.",
          "Кейбір дәл бағалаулардың бұзылғанын."
        ],
        "detail": [
          "Принятие 2 + 2 = 5 это прямо иллюстрирует.",
          "Acceptance of 2 + 2 = 5 directly illustrates this.",
          "2 + 2 = 5 теңдігін қабылдау мұны тікелей көрсетеді."
        ]
      },
      {
        "text": [
          "Что один грубо неверный результат был отвергнут.",
          "That one grossly wrong total was rejected.",
          "Бір өте қате қосындының қабылданбағанын."
        ],
        "detail": [
          "Отклонение 2 + 2 = 9 документировано авторами.",
          "Rejection of 2 + 2 = 9 is documented by the authors.",
          "2 + 2 = 9 теңдігін теріске шығару авторлармен тіркелген."
        ]
      },
      {
        "text": [
          "Что каждый вид вычисления имеет единственный изолированный участок коры.",
          "That each calculation type has one isolated cortical site.",
          "Әр есептеу түріне қыртыстың бір ғана оқшау бөлігі сәйкес екенін."
        ],
        "detail": [
          "Функциональная диссоциация не означает уникальную анатомическую локализацию каждой операции.",
          "A functional dissociation does not establish a unique anatomical site for each operation.",
          "Қызметтік айырма әр амалдың жалғыз анатомиялық орнын дәлелдемейді."
        ]
      }
    ]
  }
];
export function m18R35(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["В опубликованном наблюдении сопоставляются ответы на разные задания с числами.","A published case compares responses across different number tasks.","Жарияланған жағдайда сандармен орындалған әртүрлі тапсырмалардың жауаптары салыстырылады."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m18R35Id;
 return {id,moduleId:18,title:["Решения и проверки чисел","Solving and checking numbers","Сандарды есептеу және тексеру"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Dehaene & Cohen (1991). Two mental calculation systems: a case study of severe acalculia with preserved approximation. PMID 1723179",href:"https://pubmed.ncbi.nlm.nih.gov/1723179/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-18-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
