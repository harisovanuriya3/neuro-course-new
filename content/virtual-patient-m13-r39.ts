import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m13R39Id = "axial-limb-exam";
const rows = [
  {
    "key": "onset",
    "title": [
      "Начало",
      "Onset",
      "Басталуы"
    ],
    "data": [
      "Головокружение началось внезапно.",
      "Dizziness began suddenly.",
      "Бас айналу кенет басталған."
    ],
    "task": [
      "Какой факт здесь установлен?",
      "What is established here?",
      "Бұл жерде не анықталған?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Временной характер жалобы.",
          "Timing of symptom onset.",
          "Шағымның басталу уақыты."
        ],
        "detail": [
          "Жалоба характеризует начало, но ещё не локализацию.",
          "Onset is described without yet localizing the disturbance.",
          "Басталуы белгілі, бірақ бұзылыс орны әлі анық емес."
        ]
      },
      {
        "text": [
          "Поражение только лабиринта.",
          "An isolated labyrinth lesion.",
          "Тек лабиринт зақымы."
        ],
        "detail": [
          "Головокружение имеет и центральные объяснения.",
          "Dizziness has central as well as peripheral explanations.",
          "Бас айналудың орталық та себептері болады."
        ]
      },
      {
        "text": [
          "Наличие паралича.",
          "Presence of paralysis.",
          "Салданудың болуы."
        ],
        "detail": [
          "Сила этой жалобой не измерена.",
          "Strength was not measured by this symptom.",
          "Бұл шағым күшті өлшемейді."
        ]
      }
    ]
  },
  {
    "key": "axial",
    "title": [
      "Туловище и шаг",
      "Trunk and gait",
      "Дене мен жүріс"
    ],
    "data": [
      "Отмечены лёгкая туловищная и походочная атаксия.",
      "Mild truncal and gait ataxia were reported.",
      "Дене қалпы мен жүрістің жеңіл атаксиясы байқалған."
    ],
    "task": [
      "Какую функцию это характеризует?",
      "Which function does this reflect?",
      "Бұл қай қызметті сипаттайды?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Различение звуков.",
          "Sound discrimination.",
          "Дыбысты ажырату."
        ],
        "detail": [
          "Осмотр оценивал устойчивость, не слух.",
          "The examination assessed stability, not hearing.",
          "Тексеру естуді емес, тұрақтылықты бағалады."
        ]
      },
      {
        "text": [
          "Координацию оси тела и ходьбы.",
          "Axial and gait coordination.",
          "Дене осі мен жүріс үйлесімі."
        ],
        "detail": [
          "Поза туловища и шаг требуют согласованной осевой работы.",
          "Trunk posture and stepping require coordinated axial control.",
          "Дене қалпы мен қадам дене осінің үйлесімді жұмысын қажет етеді."
        ]
      },
      {
        "text": [
          "Только координацию пальцев.",
          "Finger coordination alone.",
          "Тек саусақ үйлесімі."
        ],
        "detail": [
          "Ходьба и контроль туловища не сводятся к движению пальцев.",
          "Gait and trunk control cannot be reduced to finger movement.",
          "Жүріс пен дене қалпы саусақ қимылымен шектелмейді."
        ]
      }
    ]
  },
  {
    "key": "arm",
    "title": [
      "Рука",
      "Arm",
      "Қол"
    ],
    "data": [
      "Кроме осевых нарушений, отмечена лёгкая дискоординация левой руки.",
      "Besides axial impairment, mild left upper-limb incoordination was reported.",
      "Дене осі бұзылысымен бірге сол қолдың жеңіл үйлесімсіздігі байқалған."
    ],
    "task": [
      "Что добавляет эта находка?",
      "What does this finding add?",
      "Бұл нәтиже не қосады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Доказательство общей мышечной слабости.",
          "Proof of generalized weakness.",
          "Жалпы бұлшықет әлсіздігінің дәлелі."
        ],
        "detail": [
          "Дискоординация не равна слабости.",
          "Incoordination is not the same as weakness.",
          "Үйлесімсіздік әлсіздікке тең емес."
        ]
      },
      {
        "text": [
          "Отсутствие осевой атаксии.",
          "Absence of axial ataxia.",
          "Дене осі атаксиясының болмауы."
        ],
        "detail": [
          "Находка в руке дополняет осевой признак.",
          "The arm finding adds to the axial finding.",
          "Қолдағы белгі дене осі белгісін толықтырады."
        ]
      },
      {
        "text": [
          "Признак нарушения координации конечности.",
          "A sign of limb incoordination.",
          "Аяқ-қол үйлесімінің бұзылу белгісі."
        ],
        "detail": [
          "Совместная оценка показывает, что нарушены не только поза и шаг.",
          "Combined findings show that more than posture and gait were affected.",
          "Біріккен дерек тек дене қалпы мен жүріс бұзылмағанын көрсетеді."
        ]
      }
    ]
  },
  {
    "key": "image",
    "title": [
      "Очаг",
      "Lesion",
      "Ошақ"
    ],
    "data": [
      "МРТ выявила очаг в левой части заднего червя мозжечка, от ската до бугра.",
      "MRI identified a left posterior vermis infarct from the declive to the tuber.",
      "МРТ мишық құртының сол артқы бөлігінде еңісінен төмпешігіне дейін инфаркт анықтады."
    ],
    "task": [
      "Какая локализация лучше согласуется с осевыми знаками?",
      "Which localization best fits the axial signs?",
      "Дене осі белгілеріне қай орын көбірек сай?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Задний червь мозжечка.",
          "Posterior cerebellar vermis.",
          "Мишық құртының артқы бөлігі."
        ],
        "detail": [
          "Расположение очага согласуется с нарушенным контролем туловища и шага.",
          "The lesion location fits impaired trunk and gait control.",
          "Ошақ орны дене қалпы мен жүріс бұзылысына сай."
        ]
      },
      {
        "text": [
          "Изолированный слуховой нерв.",
          "An isolated auditory nerve.",
          "Тек есту жүйкесі."
        ],
        "detail": [
          "Слуховой нерв не объясняет совокупность координационных знаков.",
          "An auditory nerve lesion does not account for the coordination pattern.",
          "Есту жүйкесі үйлесім белгілерінің жиынтығын түсіндірмейді."
        ]
      },
      {
        "text": [
          "Нерв только левой кисти.",
          "A nerve of the left hand alone.",
          "Тек сол қол басының жүйкесі."
        ],
        "detail": [
          "Один нерв кисти не объясняет туловищную атаксию.",
          "A single hand nerve cannot explain truncal ataxia.",
          "Бір қол жүйкесі дене атаксиясын түсіндірмейді."
        ]
      }
    ]
  },
  {
    "key": "rival",
    "title": [
      "Другая гипотеза",
      "Alternative hypothesis",
      "Балама болжам"
    ],
    "data": [
      "В одном наблюдении головокружение сопровождалось осевой и левосторонней ручной дискоординацией.",
      "In the same case, dizziness accompanied axial and left arm incoordination.",
      "Сол жағдайда бас айналу дене осі мен сол қол үйлесімсіздігімен қатар жүрген."
    ],
    "task": [
      "Что ослабляет версию изолированного периферического головокружения?",
      "What weakens an isolated peripheral explanation?",
      "Тек шеткі бас айналу болжамын не әлсіретеді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Одна жалоба на головокружение.",
          "Dizziness alone.",
          "Тек бас айналу шағымы."
        ],
        "detail": [
          "Головокружение неспецифично.",
          "Dizziness is nonspecific.",
          "Бас айналу арнайы белгі емес."
        ]
      },
      {
        "text": [
          "Сочетание знаков осмотра с очагом мозжечка.",
          "The examination pattern together with the cerebellar lesion.",
          "Тексеру үлгісі мен мишық ошағының үйлесімі."
        ],
        "detail": [
          "Связь осевых и конечностных знаков с анатомией поддерживает центральную гипотезу.",
          "Axial and limb signs linked to imaging support central involvement.",
          "Дене мен қол белгілерінің бейнемен үйлесуі орталық болжамды қолдайды."
        ]
      },
      {
        "text": [
          "Отсутствие подробной аудиометрии в выдержке.",
          "Lack of audiometry in the excerpt.",
          "Үзіндіде аудиометрияның болмауы."
        ],
        "detail": [
          "Неописанная проба не является отрицательным результатом.",
          "An unreported test is not a negative finding.",
          "Сипатталмаған сынама теріс нәтиже емес."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница выводов",
      "Limits",
      "Қорытынды шегі"
    ],
    "data": [
      "У одного пациента МРТ и осмотр показали сочетание ограниченного очага червя и нескольких координационных нарушений.",
      "In one patient, imaging and examination linked a circumscribed vermis lesion with several coordination deficits.",
      "Бір пациентте бейнелеу мен тексеру шектеулі құрт ошағы мен бірнеше үйлесім бұзылысын қатар көрсетті."
    ],
    "task": [
      "Какой вывод обоснован?",
      "Which conclusion is justified?",
      "Қандай тұжырым негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Любой такой очаг даёт те же симптомы.",
          "Every such lesion produces the same symptoms.",
          "Мұндай әр ошақ бірдей белгі береді."
        ],
        "detail": [
          "Один случай не задаёт универсальное правило.",
          "One case cannot establish a universal rule.",
          "Бір жағдай әмбебап ереже бермейді."
        ]
      },
      {
        "text": [
          "МРТ напрямую измерила активность отдельных трактов.",
          "MRI directly measured activity in individual tracts.",
          "МРТ жекелеген жолдардың белсенділігін тікелей өлшеді."
        ],
        "detail": [
          "Структурная МРТ не подтверждает функциональное нарушение каждого конкретного тракта.",
          "Structural MRI does not prove functional impairment of a specific tract.",
          "Құрылымдық МРТ нақты жолдың қызметі бұзылғанын дәлелдемейді."
        ]
      },
      {
        "text": [
          "Медиальный мозжечковый очаг может сочетаться с осевой и конечностной дискоординацией.",
          "A medial cerebellar lesion can accompany axial and limb incoordination.",
          "Мишықтың медиалдық ошағы дене мен аяқ-қол үйлесімсіздігімен қатар болуы мүмкін."
        ],
        "detail": [
          "Вывод ограничен сочетанием зарегистрированных признаков в этом наблюдении.",
          "The inference is limited to the combination documented here.",
          "Қорытынды осы бақылауда тіркелген белгілер үйлесімімен шектеледі."
        ]
      }
    ]
  }
];
export function m13R39(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациентку беспокоило внезапное головокружение. В опубликованном случае отдельно описали ходьбу, туловище и левую руку.","The patient sought evaluation for sudden dizziness. The report describes gait, trunk control, and the left arm separately.","Пациентті кенет басталған бас айналу мазалаған. Мақалада жүріс, дене қалпы және сол қол бөлек сипатталған."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m13R39Id;
 return {id,moduleId:13,title:["Шаг и движения руки","Walking and arm movements","Жүру және қол қимылы"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"A case of infarction of the region from the declive to the tuber in the cerebellar vermis (2018)",href:"https://doi.org/10.1111/ncn3.12244"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-13-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
