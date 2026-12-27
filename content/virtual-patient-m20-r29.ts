import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m20R29Id = "two-temporal-fields";
const rows = [
  {
    "key": "map",
    "title": [
      "Оба глаза",
      "Both eyes",
      "Екі көз"
    ],
    "data": [
      "На периметрии отмечено выпадение височных половин поля обоих глаз.",
      "Perimetry showed temporal field loss in both eyes.",
      "Периметрия екі көздің де самай жақ көру өрісі жоғалғанын көрсетті."
    ],
    "task": [
      "Как описать рисунок?",
      "What is the field pattern?",
      "Өріс үлгісі қандай?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Одинаковая половина пространства.",
          "Same half of visual space.",
          "Кеңістіктің бірдей жартысы."
        ],
        "detail": [
          "Наружные половины обращены в разные стороны пространства.",
          "The outer halves face opposite sides of space.",
          "Сыртқы жартылар кеңістіктің қарама-қарсы жақтарына қарайды."
        ]
      },
      {
        "text": [
          "Наружные половины обоих полей.",
          "Outer halves of both fields.",
          "Екі өрістің сыртқы жартысы."
        ],
        "detail": [
          "Это битемпоральный, а не гомонимный рисунок.",
          "This is a bitemporal rather than homonymous pattern.",
          "Бұл гомонимді емес, битемпоралды үлгі."
        ]
      },
      {
        "text": [
          "Только правый глаз.",
          "Right eye only.",
          "Тек оң көз."
        ],
        "detail": [
          "В отчёте описаны оба глаза.",
          "Both eyes are described in the report.",
          "Есепте екі көз де сипатталған."
        ]
      }
    ]
  },
  {
    "key": "retina",
    "title": [
      "Проекция",
      "Projection",
      "Проекция"
    ],
    "data": [
      "Описан височный дефект с обеих сторон.",
      "The report describes temporal loss on both sides.",
      "Есепте екі жақты самай өрісі ақауы сипатталған."
    ],
    "task": [
      "Какие волокна несут эти сигналы?",
      "Which fibers carry these signals?",
      "Бұл сигналды қай талшық өткізеді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "От носовых половин сетчаток.",
          "From the nasal hemiretinas.",
          "Торқабықтың мұрын жақ жартысынан."
        ],
        "detail": [
          "Височное поле проецируется на носовую сетчатку.",
          "The temporal field projects onto nasal retina.",
          "Самай өрісі мұрын жақ торқабыққа проекцияланады."
        ]
      },
      {
        "text": [
          "От височных половин сетчаток.",
          "From the temporal hemiretinas.",
          "Торқабықтың самай жақ жартысынан."
        ],
        "detail": [
          "Височная сетчатка принимает носовую половину поля.",
          "Temporal retina receives the nasal visual field.",
          "Самай жақ торқабық мұрын жақ өрісті қабылдайды."
        ]
      },
      {
        "text": [
          "Только от центральных ямок.",
          "From the foveae alone.",
          "Тек орталық шұңқырлардан."
        ],
        "detail": [
          "Центральная ямка не представляет всю височную половину поля.",
          "The fovea does not represent the entire temporal hemifield.",
          "Орталық шұңқыр бүкіл самай өрісін қамтымайды."
        ]
      }
    ]
  },
  {
    "key": "compare",
    "title": [
      "Выраженность",
      "Severity comparison",
      "Айқындықты салыстыру"
    ],
    "data": [
      "Индекс поля зрения: справа 44%, слева 34%.",
      "Visual field index: right 44%, left 34%.",
      "Көру өрісінің индексі: оң жақта 44%, сол жақта 34%."
    ],
    "task": [
      "Должен ли рисунок быть одинаково выражен?",
      "Must the pattern be equally severe?",
      "Үлгінің айқындығы бірдей болуы керек пе?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Индексы совпадают.",
          "The indices are equal.",
          "Индекстер тең."
        ],
        "detail": [
          "Индексы различаются на десять процентных пунктов.",
          "The indices differ by ten percentage points.",
          "Индекстер он пайыздық тармаққа айырмашылық жасайды."
        ]
      },
      {
        "text": [
          "Левый глаз не исследовали.",
          "The left eye was not tested.",
          "Сол көз тексерілмеген."
        ],
        "detail": [
          "Для левого глаза приведён отдельный результат.",
          "A separate result is reported for the left eye.",
          "Сол көздің жеке нәтижесі берілген."
        ]
      },
      {
        "text": [
          "Двусторонний рисунок не означает равные индексы.",
          "A bilateral pattern need not have equal indices.",
          "Екіжақты үлгінің индекстері тең болмауы мүмкін."
        ],
        "detail": [
          "Характер поля и общая выраженность — разные признаки.",
          "Field pattern and overall severity describe different features.",
          "Өріс үлгісі мен жалпы айқындық әртүрлі белгі."
        ]
      }
    ]
  },
  {
    "key": "cross",
    "title": [
      "Уровень пути",
      "Pathway level",
      "Жол деңгейі"
    ],
    "data": [
      "Периметрия выявила височные дефекты в обоих глазах.",
      "Perimetry identified temporal defects in both eyes.",
      "Периметрия екі көздің самай өрісінде ақауды анықтады."
    ],
    "task": [
      "Какой участок объясняет сочетание лучше всего?",
      "What site best explains the combination?",
      "Бұл үйлесімді қай аймақ жақсы түсіндіреді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Правый зрительный тракт.",
          "Right optic tract.",
          "Оң көру тракты."
        ],
        "detail": [
          "Один тракт несёт представительство одной половины пространства обоих глаз.",
          "One optic tract represents a single side of space from both eyes.",
          "Бір тракт екі көздің кеңістіктегі бір жартысын өткізеді."
        ]
      },
      {
        "text": [
          "Зрительный перекрёст.",
          "Optic chiasm.",
          "Көру айқасы."
        ],
        "detail": [
          "В перекрёсте встречаются волокна от носовых половин обеих сетчаток.",
          "Nasal retinal fibers from both eyes cross at the chiasm.",
          "Айқаста екі торқабықтың мұрын жақ талшықтары тоғысады."
        ]
      },
      {
        "text": [
          "Один зрительный нерв.",
          "A single optic nerve.",
          "Бір көру жүйкесі."
        ],
        "detail": [
          "Один нерв не несёт сигналов от второго глаза.",
          "A single optic nerve does not carry input from the other eye.",
          "Бір көру жүйкесі екінші көзден сигнал өткізбейді."
        ]
      }
    ]
  },
  {
    "key": "mri",
    "title": [
      "Сопоставление методов",
      "Comparing measures",
      "Әдістерді салыстыру"
    ],
    "data": [
      "На МРТ описано селлярно-супраселлярное образование со сдавлением зрительного перекрёста.",
      "MRI described a sellar and suprasellar mass compressing the optic chiasm.",
      "МРТ түрік ершігі аймағындағы және оның үстіндегі түзілістің көру айқасын қысып тұрғанын көрсетті."
    ],
    "task": [
      "Какие данные показывают строение, а какие функцию?",
      "Which finding describes structure and which function?",
      "Қай дерек құрылымды, қайсысы қызметті сипаттайды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "МРТ — строение; периметрия — функция.",
          "MRI: structure; perimetry: function.",
          "МРТ — құрылым; периметрия — қызмет."
        ],
        "detail": [
          "Два метода независимо поддерживают одну анатомическую локализацию.",
          "The two methods independently support the same localization.",
          "Екі әдіс бір анатомиялық орынды тәуелсіз қолдайды."
        ]
      },
      {
        "text": [
          "МРТ измеряет границы поля.",
          "MRI measures visual-field boundaries.",
          "МРТ көру өрісінің шекарасын өлшейді."
        ],
        "detail": [
          "Участки видимости оценивает периметрия, не МРТ.",
          "Perimetry, not MRI, measures what parts of the field are seen.",
          "Көрінетін өрісті МРТ емес, периметрия бағалайды."
        ]
      },
      {
        "text": [
          "Периметрия измеряет размер образования.",
          "Perimetry measures mass size.",
          "Периметрия түзіліс мөлшерін өлшейді."
        ],
        "detail": [
          "Размер образования описывает визуализация.",
          "Imaging describes the size of the mass.",
          "Түзілістің өлшемін бейнелеу сипаттайды."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Предел вывода",
      "Limits of inference",
      "Қорытынды шегі"
    ],
    "data": [
      "В статье совместно описаны двусторонняя височная потеря поля и компрессия хиазмы.",
      "The report documents bilateral temporal field loss and chiasmal compression together.",
      "Мақалада екіжақты самай өрісі жоғалуы мен хиазма қысылуы қатар сипатталған."
    ],
    "task": [
      "Какой вывод подходит учебному разбору?",
      "What conclusion fits this teaching case?",
      "Оқу талдауына қай қорытынды сай?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Любой такой рисунок означает одну и ту же опухоль.",
          "This pattern always proves the same tumor.",
          "Бұл үлгі әрдайым бір ісікті дәлелдейді."
        ],
        "detail": [
          "Рисунок локализует нарушение, но не определяет единственную причину.",
          "The pattern localizes dysfunction but does not uniquely identify cause.",
          "Үлгі бұзылыс орнын шамалайды, бірақ жалғыз себепті анықтамайды."
        ]
      },
      {
        "text": [
          "Проценты равны зрительной остроте.",
          "The percentages are visual acuity.",
          "Пайыздар көру жітілігіне тең."
        ],
        "detail": [
          "Индекс поля не является измерением остроты зрения.",
          "The field index is not a visual acuity measurement.",
          "Өріс индексі көру жітілігінің өлшемі емес."
        ]
      },
      {
        "text": [
          "Находки согласуются с поражением перекрёста в этом случае.",
          "Findings fit chiasmal involvement in this case.",
          "Деректер осы жағдайда көру айқасының зақымына сай."
        ],
        "detail": [
          "Анатомия перекрёста объясняет функциональный рисунок.",
          "Chiasmal anatomy explains the functional pattern.",
          "Айқас анатомиясы қызметтік үлгіні түсіндіреді."
        ]
      }
    ]
  }
];
export function m20R29(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["В опубликованном наблюдении сопоставлены функциональная карта и МРТ.","The published case compares a functional map with MRI.","Жарияланған жағдайда қызмет картасы МРТ-мен салыстырылады."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m20R29Id;
 return {id,moduleId:20,title:["Карта полей зрения","A visual field map","Көру өрісінің картасы"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Non-functioning Pituitary Macroadenoma Resection in Twin Pregnancy: A Case Report (2023)",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC10474784/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-20-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
