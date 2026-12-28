import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m20R30Id = "retinal-border-contrast";
const rows = [
  {
    "key": "center",
    "title": [
      "Малое пятно",
      "Small spot",
      "Кіші дақ"
    ],
    "data": [
      "Фон 10 имп/с; свет в центре даёт 25 имп/с.",
      "Baseline 10 spikes/s; center light gives 25 spikes/s.",
      "Фон 10 имп/с; орталық жарығы 25 имп/с береді."
    ],
    "task": [
      "Каков эффект центра?",
      "What is the center effect?",
      "Орталық әсері қандай?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Возбуждение.",
          "Excitation.",
          "Қозу."
        ],
        "detail": [
          "Частота выросла на 15 имп/с.",
          "Firing increased by 15 spikes/s.",
          "Жиілік 15 имп/с артты."
        ]
      },
      {
        "text": [
          "Подавление.",
          "Suppression.",
          "Тежелу."
        ],
        "detail": [
          "При подавлении частота упала бы ниже фона.",
          "Suppression would lower firing below baseline.",
          "Тежелу жиілікті фоннан төмен түсірер еді."
        ]
      },
      {
        "text": [
          "Нулевое изменение.",
          "No change.",
          "Өзгеріс жоқ."
        ],
        "detail": [
          "Частота отличается от исходных 10 имп/с.",
          "Firing differs from the 10 spikes/s baseline.",
          "Жиілік бастапқы 10 имп/с-тан өзгеше."
        ]
      }
    ]
  },
  {
    "key": "ring",
    "title": [
      "Кольцо",
      "Annulus",
      "Сақина"
    ],
    "data": [
      "Световое кольцо вокруг центра даёт 4 имп/с при фоне 10 имп/с.",
      "A bright ring around the center gives 4 spikes/s from a 10 spikes/s baseline.",
      "Орталық айналасындағы жарық сақина 10 имп/с фоннан 4 имп/с береді."
    ],
    "task": [
      "Каков эффект окружения?",
      "What is the surround effect?",
      "Айнала әсері қандай?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Как у центра.",
          "Same as center.",
          "Орталықпен бірдей."
        ],
        "detail": [
          "Центр усиливал ответ, кольцо его ослабило.",
          "Center light increased firing; ring light reduced it.",
          "Орталық жауапты күшейтіп, сақина оны әлсіретті."
        ]
      },
      {
        "text": [
          "Противоположен центру.",
          "Opposite to center.",
          "Орталыққа қарама-қарсы."
        ],
        "detail": [
          "Окружение снижает частоту на 6 имп/с.",
          "The surround lowers firing by 6 spikes/s.",
          "Айнала жиілікті 6 имп/с азайтады."
        ]
      },
      {
        "text": [
          "Наблюдения нет.",
          "No observation is available.",
          "Бақылау жоқ."
        ],
        "detail": [
          "В модели есть отдельная запись при освещении кольца.",
          "The model includes an annulus-only recording.",
          "Модельде тек сақина жарықтанған жеке жазба бар."
        ]
      }
    ]
  },
  {
    "key": "full",
    "title": [
      "Всё поле",
      "Full field",
      "Бүкіл өріс"
    ],
    "data": [
      "Всё поле даёт 13 имп/с, центр отдельно — 25 имп/с.",
      "Full-field light gives 13 spikes/s versus 25 for center alone.",
      "Бүкіл өрісте 13 имп/с, тек орталықта 25 имп/с."
    ],
    "task": [
      "Почему больше света дало меньший ответ?",
      "Why did more light give a smaller response?",
      "Неге көбірек жарық әлсіз жауап берді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Центр выключен.",
          "The center is off.",
          "Орталық өшірулі."
        ],
        "detail": [
          "Полное поле включает и центр.",
          "Full-field illumination includes the center.",
          "Бүкіл өріс орталықты да қамтиды."
        ]
      },
      {
        "text": [
          "Клетка больше не отвечает.",
          "The cell no longer responds.",
          "Жасуша жауап бермейді."
        ],
        "detail": [
          "Сохраняется 13 имп/с; ответ не исчез.",
          "Firing remains at 13 spikes/s; it has not disappeared.",
          "13 имп/с сақталған; жауап жоғалған жоқ."
        ]
      },
      {
        "text": [
          "Окружение частично подавляет вклад центра.",
          "The surround partly suppresses the center contribution.",
          "Айнала орталық үлесін ішінара тежейді."
        ],
        "detail": [
          "Противоположные вклады дают меньший суммарный ответ; точная линейность не предполагается.",
          "Opposing contributions reduce firing; exact linearity is not assumed.",
          "Қарама-қарсы үлестер жауапты азайтады; дәл сызықтылық болжанбайды."
        ]
      }
    ]
  },
  {
    "key": "edge",
    "title": [
      "Граница",
      "Border",
      "Шекара"
    ],
    "data": [
      "В модели яркая сторона границы может попасть только на центр поля.",
      "The bright side of a border can fall on the center only.",
      "Шекараның жарық жағы тек өріс орталығына түсуі мүмкін."
    ],
    "task": [
      "Где ожидается больший ON-ответ?",
      "Where would ON firing be stronger?",
      "ON жауабы қайда күштірек болады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Яркий центр и более тёмное окружение.",
          "Bright center and darker surround.",
          "Жарық орталық және күңгірт айнала."
        ],
        "detail": [
          "Свет в центре усиливает ответ, а окружение не освещено так же ярко.",
          "Center light excites without equally bright surround illumination.",
          "Орталық жарығы жауапты күшейтеді, айнала соншалық жарық емес."
        ]
      },
      {
        "text": [
          "Тёмный центр и яркое окружение.",
          "Dark center and bright surround.",
          "Қараңғы орталық және жарық айнала."
        ],
        "detail": [
          "Яркое окружение подавляло ответ.",
          "A bright surround suppressed firing.",
          "Жарық айнала жауапты тежеді."
        ]
      },
      {
        "text": [
          "Всегда при равномерном поле.",
          "Always with full-field light.",
          "Әрдайым біркелкі жарықта."
        ],
        "detail": [
          "Равномерный свет дал меньший ответ, чем пятно в центре.",
          "Full-field light gave less firing than a central spot.",
          "Біркелкі жарық орталық дақтан әлсіз жауап берді."
        ]
      }
    ]
  },
  {
    "key": "off",
    "title": [
      "Обратная модель",
      "Opposite model",
      "Кері модель"
    ],
    "data": [
      "Отдельная OFF-клетка модели усиливает ответ при затемнении центра.",
      "A separate modeled OFF cell fires more when the center darkens.",
      "Бөлек OFF модель жасушасы орталық қараңғыланғанда жиірек импульс береді."
    ],
    "task": [
      "Что изменилось?",
      "What has changed?",
      "Не өзгерді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Место измерения исчезло.",
          "The measurement site vanished.",
          "Өлшеу орны жоғалды."
        ],
        "detail": [
          "Клетка по-прежнему даёт измеряемый сигнал.",
          "The cell still gives a measurable signal.",
          "Жасуша әлі өлшенетін сигнал береді."
        ]
      },
      {
        "text": [
          "Знак предпочитаемого изменения света в центре.",
          "The preferred sign of the center luminance change.",
          "Орталық жарығының қолайлы өзгеру таңбасы."
        ],
        "detail": [
          "OFF реагирует на затемнение, ON — на осветление центра.",
          "OFF favors center darkening; ON favors center brightening.",
          "OFF орталық қараңғылануына, ON жарықтануына жауап береді."
        ]
      },
      {
        "text": [
          "OFF означает ноль импульсов.",
          "OFF means zero spikes.",
          "OFF нөл импульсті білдіреді."
        ],
        "detail": [
          "OFF-клетка может повысить частоту при нужном стимуле.",
          "An OFF cell can fire more to its preferred stimulus.",
          "OFF жасушасы сәйкес стимулда жиілігін арттыра алады."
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
      "Это условные записи одной модельной клетки.",
      "These are synthetic traces from one modeled cell.",
      "Бұл бір модельдік жасушаның шартты жазбалары."
    ],
    "task": [
      "Что иллюстрирует модель?",
      "What does the model illustrate?",
      "Модель нені көрсетеді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Остроту зрения конкретного человека.",
          "An individual person’s visual acuity.",
          "Нақты адамның көру жітілігін."
        ],
        "detail": [
          "Человек не обследовался.",
          "No person was examined.",
          "Ешбір адам тексерілмеді."
        ]
      },
      {
        "text": [
          "Восприятие скорости движения.",
          "Motion speed perception.",
          "Қозғалыс жылдамдығын қабылдауды."
        ],
        "detail": [
          "В пробах меняли распределение света, а не скорость движения.",
          "The trials changed light distribution, not motion speed.",
          "Сынақта қозғалыс жылдамдығы емес, жарық таралуы өзгерді."
        ]
      },
      {
        "text": [
          "Кодирование пространственного контраста.",
          "Spatial contrast coding.",
          "Кеңістіктік контрастты кодтауды."
        ],
        "detail": [
          "Антагонизм центра и окружения подчёркивает различия освещённости.",
          "Center–surround antagonism emphasizes luminance differences.",
          "Орталық пен айналаның антагонизмі жарық айырмасын айқындайды."
        ]
      }
    ]
  }
];
export function m20R30(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Тренажёр сравнивает ответ клетки при разных световых рисунках.","A simulator compares cell responses to different light patterns.","Симулятор жасушаның әртүрлі жарық үлгісіне жауабын салыстырады."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m20R30Id;
 return {id,moduleId:20,title:["Световые пятна","Light patches","Жарық дақтары"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Kuffler (1953). Discharge patterns and functional organization of mammalian retina. PMID 13035466",href:"https://pubmed.ncbi.nlm.nih.gov/13035466/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-20-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
