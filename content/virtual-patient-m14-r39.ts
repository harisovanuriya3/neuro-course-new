import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m14R39Id = "thalamic-formed-images";
const rows = [
  {
    "key": "history",
    "title": [
      "Последовательность",
      "Sequence",
      "Реті"
    ],
    "data": [
      "Левая лицевая слабость и слабость конечностей разрешились к поступлению.",
      "Left facial and limb weakness resolved by arrival.",
      "Бет пен аяқ-қолдың сол жақ әлсіздігі келгенге дейін басылған."
    ],
    "task": [
      "Какую роль играет этот анамнез?",
      "Why does this history matter?",
      "Бұл анамнез неге маңызды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Описывает предшествующие очаговые симптомы.",
          "It records preceding focal symptoms.",
          "Ол алдыңғы ошақтық белгілерді сипаттайды."
        ],
        "detail": [
          "Преходящие очаговые симптомы информируют ход наблюдения.",
          "Transient focal symptoms inform the clinical sequence.",
          "Өтпелі ошақтық белгілер клиникалық ретті нақтылайды."
        ]
      },
      {
        "text": [
          "Подтверждает стойкий паралич.",
          "It confirms persistent paralysis.",
          "Ол тұрақты салдануды растайды."
        ],
        "detail": [
          "Ослабление к поступлению не равно стойкому дефициту.",
          "Resolution by arrival is inconsistent with persistent weakness.",
          "Келгенге дейін басылу тұрақты әлсіздікке сай емес."
        ]
      },
      {
        "text": [
          "Объясняет все зрительные образы без дальнейших данных.",
          "It fully explains every image without further data.",
          "Ол қосымша дерексіз барлық бейнені түсіндіреді."
        ],
        "detail": [
          "Последовательность важна, но сама по себе не устанавливает точный механизм.",
          "Sequence matters but does not identify an exact mechanism.",
          "Реті маңызды, бірақ нақты механизмді өздігінен анықтамайды."
        ]
      }
    ]
  },
  {
    "key": "images",
    "title": [
      "Что воспринималось",
      "What was perceived",
      "Не қабылданды"
    ],
    "data": [
      "Пациент видел знакомые предметы и сцены без соответствующего зрительного стимула, например передачу на выключенном телевизоре.",
      "He perceived familiar objects and scenes without a matching stimulus, including a program on a switched-off television.",
      "Пациент сәйкес көру стимулы жоқта таныс заттар мен көріністерді, мысалы өшірілген теледидардағы бағдарламаны көрген."
    ],
    "task": [
      "Как описать переживание?",
      "How should this experience be characterized?",
      "Бұл әсерді қалай сипаттау керек?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Выпадение половины поля.",
          "Loss of half the visual field.",
          "Көру өрісінің жартысын жоғалту."
        ],
        "detail": [
          "Здесь добавился образ, а не исчез участок поля.",
          "An image was added rather than part of the field being lost.",
          "Өріс бөлігі жоғалмай, бейне қосылған."
        ]
      },
      {
        "text": [
          "Сформированный положительный зрительный образ.",
          "A formed positive visual phenomenon.",
          "Қалыптасқан оң көру феномені."
        ],
        "detail": [
          "Пациент описывал узнаваемую сцену без её внешнего источника.",
          "A recognizable scene was perceived without an external source.",
          "Таныс көрініс сыртқы көзсіз қабылданған."
        ]
      },
      {
        "text": [
          "Потеря остроты зрения как единственный признак.",
          "Visual acuity loss as the sole feature.",
          "Жалғыз белгі ретінде көру жітілігінің төмендеуі."
        ],
        "detail": [
          "Жалоба касается содержания восприятия, а не измеренной остроты.",
          "The symptom concerns perceptual content, not measured acuity.",
          "Шағым өлшенген жітілікке емес, қабылдау мазмұнына қатысты."
        ]
      }
    ]
  },
  {
    "key": "attention",
    "title": [
      "Реакция в беседе",
      "Response in conversation",
      "Әңгімедегі реакция"
    ],
    "data": [
      "По отчёту внимание пациента можно было легко переключить.",
      "The report says the patient was easily redirected.",
      "Есепте пациенттің зейінін оңай басқаға бұруға болатыны айтылған."
    ],
    "task": [
      "Что добавляет наблюдение?",
      "What does this add?",
      "Бұл бақылау не қосады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Полностью исключает все другие причины.",
          "It rules out every other cause.",
          "Ол барлық басқа себепті жоққа шығарады."
        ],
        "detail": [
          "Переключаемость неспецифична для одной причины.",
          "Redirectability is not specific to one cause.",
          "Зейінді ауыстыру бір себепке ғана тән емес."
        ]
      },
      {
        "text": [
          "Доказывает отсутствие зрительного переживания.",
          "It proves there was no visual experience.",
          "Ол көру әсері болмағанын дәлелдейді."
        ],
        "detail": [
          "Образ был описан отдельно от реакции на обращение.",
          "The image was reported separately from response to redirection.",
          "Бейне зейін ауыстыру реакциясынан бөлек сипатталған."
        ]
      },
      {
        "text": [
          "Уточняет поведение во время эпизода, не определяя его причину.",
          "It characterizes behavior without establishing cause.",
          "Ол эпизод кезіндегі әрекетті нақтылайды, бірақ себебін анықтамайды."
        ],
        "detail": [
          "Две характеристики можно описывать независимо.",
          "The two features can be documented separately.",
          "Екі белгіні бөлек сипаттауға болады."
        ]
      }
    ]
  },
  {
    "key": "image",
    "title": [
      "МРТ",
      "MRI",
      "МРТ"
    ],
    "data": [
      "Диффузионная МРТ показала острый инфаркт правого таламуса.",
      "Diffusion-weighted MRI showed an acute right thalamic infarct.",
      "Диффузиялық МРТ оң таламустың жедел инфарктын көрсетті."
    ],
    "task": [
      "Что добавляет локализация?",
      "What does the location contribute?",
      "Орны не қосады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Связывает симптомы с возможным нарушением центральной сети.",
          "It links symptoms with possible central network disruption.",
          "Белгілерді орталық желінің ықтимал бұзылуымен байланыстырады."
        ],
        "detail": [
          "Таламический очаг может изменять работу связанных сетей даже вне первичной зрительной коры.",
          "A thalamic lesion may change connected networks outside primary visual cortex.",
          "Таламус ошағы бастапқы көру қыртысынан тыс байланысқан желілерге әсер етуі мүмкін."
        ]
      },
      {
        "text": [
          "Доказывает повреждение сетчатки.",
          "It proves retinal injury.",
          "Ол торқабық зақымын дәлелдейді."
        ],
        "detail": [
          "Находка локализована в головном мозге.",
          "The finding is located in the brain.",
          "Өзгеріс мида орналасқан."
        ]
      },
      {
        "text": [
          "Измеряет активность каждой зрительной области.",
          "It measures activity in every visual area.",
          "Ол әр көру аймағының белсенділігін өлшейді."
        ],
        "detail": [
          "Клиническая МРТ описывает очаг, а не активность всех связанных областей.",
          "Clinical MRI describes the lesion rather than all connected activity.",
          "Клиникалық МРТ ошақты сипаттайды, барлық байланысқан белсенділікті емес."
        ]
      }
    ]
  },
  {
    "key": "course",
    "title": [
      "Динамика",
      "Course",
      "Барысы"
    ],
    "data": [
      "Зрительные переживания стали реже и исчезли примерно за двое суток.",
      "The visual experiences grew less frequent and resolved over about two days.",
      "Көру әсерлері сиреп, шамамен екі тәулікте жоғалған."
    ],
    "task": [
      "Что означает такая динамика?",
      "What does this course show?",
      "Бұл барыс нені білдіреді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Симптом был постоянным.",
          "The symptom was permanent.",
          "Белгі тұрақты болған."
        ],
        "detail": [
          "По отчёту эпизоды прекратились.",
          "The report describes resolution of the episodes.",
          "Есепте эпизодтардың тоқтағаны сипатталған."
        ]
      },
      {
        "text": [
          "Зрительное явление было преходящим в этом случае.",
          "The visual phenomenon was transient in this case.",
          "Бұл жағдайда көру феномені өтпелі болған."
        ],
        "detail": [
          "Краткий ход дополняет временной профиль конкретного случая.",
          "Brief duration adds to this case’s time course.",
          "Қысқа барыс нақты жағдайдың уақыттық профилін толықтырады."
        ]
      },
      {
        "text": [
          "У всех пациентов исход обязательно такой же.",
          "Every patient has the same outcome.",
          "Барлық пациенттің нәтижесі міндетті түрде бірдей."
        ],
        "detail": [
          "Один случай не предсказывает исход другим людям.",
          "One case cannot predict other people’s outcomes.",
          "Бір жағдай басқа адамның нәтижесін болжамайды."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница вывода",
      "Limits",
      "Қорытынды шегі"
    ],
    "data": [
      "Авторы описали сформированные зрительные образы после правостороннего таламического инсульта.",
      "The authors describe formed visual experiences after a right thalamic stroke.",
      "Авторлар оң таламус инсультінен кейін қалыптасқан көру бейнелерін сипаттаған."
    ],
    "task": [
      "Что нельзя выводить из одного случая?",
      "What cannot be inferred from one case?",
      "Бір жағдайдан нені қорытындылауға болмайды?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Что образы были описаны.",
          "That images were reported.",
          "Бейнелер сипатталғанын."
        ],
        "detail": [
          "Описание переживаний является прямой частью отчёта.",
          "The experiences are documented in the report.",
          "Әсерлер есепте тікелей сипатталған."
        ]
      },
      {
        "text": [
          "Что на МРТ был таламический очаг.",
          "That MRI identified a thalamic lesion.",
          "МРТ таламус ошағын анықтағанын."
        ],
        "detail": [
          "Место инфаркта подтверждено визуализацией.",
          "Imaging documented infarct location.",
          "Бейнелеу инфаркт орнын құжаттаған."
        ]
      },
      {
        "text": [
          "Что любая зрительная галлюцинация локализована в таламусе.",
          "That every visual hallucination localizes to the thalamus.",
          "Кез келген көру елесі таламуста орналасатынын."
        ],
        "detail": [
          "Сходное явление возможно при разных механизмах; здесь связь поддерживают анамнез и МРТ.",
          "Similar phenomena have multiple causes; here history and imaging support the link.",
          "Ұқсас құбылыс әртүрлі себептен болады; бұл жерде байланысты анамнез бен МРТ қолдайды."
        ]
      }
    ]
  }
];
export function m14R39(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациент поступил после преходящей левосторонней слабости лица и конечностей. Во время наблюдения появились яркие зрительные образы без соответствующих внешних объектов.","The patient presented after transient left facial and limb weakness. During observation he experienced vivid images without corresponding external objects.","Пациент бетінің және аяқ-қолының сол жақтағы уақытша әлсіздігінен кейін түскен. Бақылауда сыртқы затқа сәйкес келмейтін айқын бейнелер көрінген."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m14R39Id;
 return {id,moduleId:14,title:["Необычные зрительные образы","Unexpected visual images","Әдеттен тыс көру бейнелері"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Peduncular hallucinosis after a thalamic stroke (2021), PMC8126318",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8126318/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-14-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
