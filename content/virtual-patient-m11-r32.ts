import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m11R32Id = "posture-before-arm";
const rows = [
  {
    "key": "timing",
    "title": [
      "Сравнение времени",
      "Timing comparison",
      "Уақытты салыстыру"
    ],
    "data": [
      "При подъёме руки изменение опорного сигнала начинается в −70 мс, разгон руки — в 0 мс.",
      "During arm lifting, the support trace changes at −70 ms; arm acceleration begins at 0 ms.",
      "Қол көтерілген кезде тірек сигналы −70 мс-та өзгереді, қол үдеуі 0 мс-та басталады."
    ],
    "task": [
      "Что началось первым?",
      "What started first?",
      "Қайсысы бұрын басталды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Изменение опоры.",
          "The support change.",
          "Тірек өзгерісі."
        ],
        "detail": [
          "Отрицательное время отмечено относительно старта разгона руки.",
          "Negative time is defined relative to the onset of arm acceleration.",
          "Теріс уақыт қол үдеуінің басталуына қатысты берілген."
        ]
      },
      {
        "text": [
          "Разгон руки.",
          "Arm acceleration.",
          "Қол үдеуі."
        ],
        "detail": [
          "Разгон использован как более поздняя нулевая отметка.",
          "Acceleration provides the later time-zero reference.",
          "Үдеу кейінгі нөлдік белгі ретінде алынған."
        ]
      },
      {
        "text": [
          "Оба одновременно.",
          "Both simultaneously.",
          "Екеуі бір мезгілде."
        ],
        "detail": [
          "Начала разделены 70 мс в этой модели.",
          "The onsets differ by 70 ms in the model.",
          "Модельде басталу уақыттары 70 мс-қа ажырайды."
        ]
      }
    ]
  },
  {
    "key": "react",
    "title": [
      "Упреждение или ответ",
      "Anticipation or reaction",
      "Алдын ала ма, кейін бе?"
    ],
    "data": [
      "Сдвиг опоры начинается до разгона руки; механическое возмущение от её ускорения ещё не наступило.",
      "The support shift starts before arm acceleration, so the modeled disturbance from acceleration has not yet occurred.",
      "Тірек ығысуы қол үдеуіне дейін басталады, үдеуден болатын модельдік әсер әлі болған жоқ."
    ],
    "task": [
      "Какой механизм лучше согласуется со временем?",
      "Which mechanism better fits the timing?",
      "Уақытқа қай механизм сай?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Реакция только на уже начавшееся ускорение руки.",
          "Reaction only to arm acceleration already underway.",
          "Басталып кеткен қол үдеуіне ғана реакция."
        ],
        "detail": [
          "В этой модели следствие не предшествует механическому возмущению, которое его вызвало бы.",
          "Feedback from that mechanical disturbance cannot precede the disturbance itself.",
          "Сол механикалық әсерге кері жауап әсердің өзінен бұрын болмайды."
        ]
      },
      {
        "text": [
          "Подготовительная постуральная настройка.",
          "Preparatory postural adjustment.",
          "Дайындық постуралық реттелуі."
        ],
        "detail": [
          "Временное опережение поддерживает прогнозируемую настройку опоры.",
          "The lead supports a predicted adjustment of support.",
          "Уақыт бойынша озу тіректің болжамды реттелуін қолдайды."
        ]
      },
      {
        "text": [
          "Оба сигнала не связаны со временем.",
          "Neither trace has timing information.",
          "Екі жазбада да уақыт ақпараты жоқ."
        ],
        "detail": [
          "Общая временная шкала показывает последовательность.",
          "The common time axis reveals order.",
          "Ортақ уақыт шкаласы ретін көрсетеді."
        ]
      }
    ]
  },
  {
    "key": "direction",
    "title": [
      "Два направления",
      "Two directions",
      "Екі бағыт"
    ],
    "data": [
      "В противоположных движениях руки знак раннего изменения опоры в модели меняется.",
      "In opposite arm movements, the early support shift changes sign in the model.",
      "Қолдың қарама-қарсы қимылдарында модельдегі ерте тірек ығысуының таңбасы ауысады."
    ],
    "task": [
      "Что показывает смена знака?",
      "What does the sign reversal show?",
      "Таңбаның ауысуы нені көрсетеді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Неизменную подготовку для любого движения.",
          "Identical preparation for every movement.",
          "Барлық қимылға бірдей дайындық."
        ],
        "detail": [
          "Противоположные знаки несовместимы с неизменной настройкой.",
          "Opposite signs do not fit identical preparation.",
          "Қарама-қарсы таңбалар бірдей дайындыққа сай емес."
        ]
      },
      {
        "text": [
          "Полное отсутствие опорного ответа.",
          "No support response at all.",
          "Тірек жауабы мүлдем жоқ."
        ],
        "detail": [
          "Изменения зарегистрированы в обоих условиях.",
          "Support changes are recorded in both conditions.",
          "Тірек өзгерістері екі жағдайда да тіркелген."
        ]
      },
      {
        "text": [
          "Зависимость подготовки от направления действия.",
          "Preparation depends on action direction.",
          "Дайындық әрекет бағытына тәуелді."
        ],
        "detail": [
          "Разные механические последствия требуют разных упреждающих изменений.",
          "Different expected mechanical consequences can require different preparation.",
          "Күтілетін механикалық салдар әртүрлі болса, алдын ала өзгерістер де әртүрлі болуы мүмкін."
        ]
      }
    ]
  },
  {
    "key": "support",
    "title": [
      "Заданная опора",
      "Given external support",
      "Берілген сыртқы тірек"
    ],
    "data": [
      "В модели при внешней поддержке туловища разгон руки тот же, ранний сигнал опоры меньше.",
      "With simulated trunk support, arm acceleration is matched but the early support signal is smaller.",
      "Модельде денеге сыртқы тірек берілгенде қол үдеуі бірдей, ерте тірек сигналы әлсіз."
    ],
    "task": [
      "Что различает это сравнение?",
      "What does this contrast separate?",
      "Бұл салыстыру нені ажыратады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Движение руки и потребность в стабилизации.",
          "Arm movement and stabilization demand.",
          "Қол қимылы мен тұрақтандыру қажеттілігін."
        ],
        "detail": [
          "Поддержка изменила постуральную задачу, хотя движение осталось тем же.",
          "Support changed the postural demand while the movement was maintained.",
          "Қимыл сақталып, тірек дене қалпын реттеу талабын өзгертті."
        ]
      },
      {
        "text": [
          "Наличие и отсутствие движения руки.",
          "Presence versus absence of arm movement.",
          "Қол қимылының болуы мен болмауын."
        ],
        "detail": [
          "Разгон руки присутствовал в обоих условиях.",
          "Arm acceleration occurred in both conditions.",
          "Қол үдеуі екі жағдайда да болды."
        ]
      },
      {
        "text": [
          "Слабость и паралич.",
          "Weakness and paralysis.",
          "Әлсіздік пен салдануды."
        ],
        "detail": [
          "В модели нет клинических измерений силы.",
          "The model contains no clinical strength measurements.",
          "Модельде клиникалық күш өлшемі жоқ."
        ]
      }
    ]
  },
  {
    "key": "late",
    "title": [
      "Две фазы",
      "Two phases",
      "Екі кезең"
    ],
    "data": [
      "Помимо раннего изменения, на дорожке есть более поздняя поправка после разгона.",
      "Besides the early change, a later adjustment follows arm acceleration.",
      "Ерте өзгеріспен қатар, қол үдеуінен кейін кеш түзету бар."
    ],
    "task": [
      "Могут ли сосуществовать два механизма?",
      "Can two mechanisms coexist?",
      "Екі механизм қатар бола ала ма?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Нет, ранний ответ исключает поздний.",
          "No, the early response rules out the late one.",
          "Жоқ, ерте жауап кеш жауапты жоққа шығарады."
        ],
        "detail": [
          "В одной записи видны обе фазы.",
          "Both phases appear in the same trace.",
          "Бір жазбада екі кезең де көрінеді."
        ]
      },
      {
        "text": [
          "Да, подготовка и последующая обратная связь различимы.",
          "Yes, preparation and later feedback can be distinguished.",
          "Иә, дайындық пен кейінгі кері байланысты ажыратуға болады."
        ],
        "detail": [
          "Раннее изменение упреждает возмущение; позднее может учитывать обратную связь.",
          "Early activity anticipates disturbance; later activity can include feedback.",
          "Ерте өзгеріс әсерді алдын ала, кеш өзгеріс кері байланысты ескере алады."
        ]
      },
      {
        "text": [
          "Любая поздняя поправка возникла до движения.",
          "Any late correction occurred before motion.",
          "Кез келген кеш түзету қимылдан бұрын болды."
        ],
        "detail": [
          "По меткам поздняя поправка следует после разгона.",
          "Timestamps place the later adjustment after acceleration.",
          "Уақыт белгісі кеш түзетудің үдеуден кейін болғанын көрсетеді."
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
      "Времена условные, анатомический источник управляющего сигнала не измерялся.",
      "Timing is synthetic, and the controller’s anatomical origin was not measured.",
      "Уақыттар шартты, басқару сигналының анатомиялық көзі өлшенбеген."
    ],
    "task": [
      "Какой вывод обоснован?",
      "Which conclusion is justified?",
      "Қандай қорытынды негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Доказан единственный управляющий центр.",
          "A single control center is proven.",
          "Жалғыз басқару орталығы дәлелденді."
        ],
        "detail": [
          "Порядок сигналов не указывает на один анатомический узел.",
          "Timing order alone does not identify one anatomical control node.",
          "Сигнал реті бір анатомиялық басқару түйінін анықтамайды."
        ]
      },
      {
        "text": [
          "70 мс — клинический порог.",
          "70 ms is a clinical cutoff.",
          "70 мс клиникалық шек."
        ],
        "detail": [
          "Интервал задан в учебном примере, а не получен как норма.",
          "The interval is a teaching setting, not a normative value.",
          "Аралық норма ретінде емес, оқу мысалына берілген."
        ]
      },
      {
        "text": [
          "Модель иллюстрирует координацию позы с будущим движением.",
          "The model illustrates coordination of posture with forthcoming movement.",
          "Модель дене қалпының алдағы қимылмен үйлесуін көрсетеді."
        ],
        "detail": [
          "Опережение и зависимость от условий поддерживают вывод о постуральной подготовке.",
          "The lead and condition dependence support preparatory postural control.",
          "Алдын ала өзгеру және жағдайға тәуелділік постуралық дайындықты қолдайды."
        ]
      }
    ]
  }
];
export function m11R32(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Тренажёр показывает записи руки и опоры на общей шкале времени.","A simulator shows arm and support traces on one time axis.","Симулятор қол мен тірек жазбаларын бір уақыт шкаласында көрсетеді."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m11R32Id;
 return {id,moduleId:11,title:["Две дорожки движения","Two movement traces","Қимылдың екі жазбасы"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Bouisset & Zattara (1981). A sequence of postural movements precedes voluntary movement. DOI 10.1016/0304-3940(81)90117-8",href:"https://www.sciencedirect.com/science/article/pii/0304394081901178"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-11-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
