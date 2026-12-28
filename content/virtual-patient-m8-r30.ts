import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m8R30Id = "opposed-axon-fronts";
const rows = [
  {
    "key": "single",
    "title": [
      "Одна дорожка",
      "One trace",
      "Бір жолақ"
    ],
    "data": [
      "В отдельном повторе фронт от A доходит до B за 8 мс.",
      "On a separate replay, a front from A reaches B after 8 ms.",
      "Бөлек қайталауда A-дан шыққан фронт B-ға 8 мс-та жетеді."
    ],
    "task": [
      "Что известно из этой дорожки?",
      "What is established by this trace?",
      "Осы жазбадан не белгілі?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Есть проведение A → B.",
          "Conduction from A to B occurs.",
          "A → B өткізуі бар."
        ],
        "detail": [
          "Метки показывают начало у A и последующее прибытие к B.",
          "The markers show departure at A and subsequent arrival at B.",
          "Белгілер A-дан шығуды және кейін B-ға жетуді көрсетеді."
        ]
      },
      {
        "text": [
          "Каждый фронт идёт только к A.",
          "Every front moves toward A only.",
          "Әр фронт тек A-ға қарай жүреді."
        ],
        "detail": [
          "Наблюдаемое направление прямо противоположно этому предположению.",
          "The recorded direction is the opposite of that assumption.",
          "Тіркелген бағыт бұл болжамға қарама-қарсы."
        ]
      },
      {
        "text": [
          "Есть обязательная задержка в синапсе.",
          "A synaptic delay must occur.",
          "Синапстық кідіріс міндетті."
        ],
        "detail": [
          "Время прохождения само по себе не указывает на наличие синапса.",
          "Transit time alone does not identify a synapse.",
          "Өту уақыты өздігінен синапстың барын көрсетпейді."
        ]
      }
    ]
  },
  {
    "key": "reverse",
    "title": [
      "Другой повтор",
      "Another replay",
      "Басқа қайталау"
    ],
    "data": [
      "В другом повторе фронт от B достигает A за 8 мс.",
      "In another replay, a front from B reaches A after 8 ms.",
      "Басқа қайталауда B-дан шыққан фронт A-ға 8 мс-та жетеді."
    ],
    "task": [
      "Доказывают ли два отдельных повтора общий аксон?",
      "Do the two separate replays prove a shared axon?",
      "Екі бөлек қайталау ортақ аксонды дәлелдей ме?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Да, одинаковое время достаточно.",
          "Yes, matching times are enough.",
          "Иә, бірдей уақыт жеткілікті."
        ],
        "detail": [
          "Одинаковые задержки могут быть и у разных волокон.",
          "Different fibers can have matching delays.",
          "Әртүрлі талшықтардың кідірісі бірдей болуы мүмкін."
        ]
      },
      {
        "text": [
          "Нет, отдельные пути могут иметь равное время.",
          "No, separate pathways can have equal transit times.",
          "Жоқ, бөлек жолдарда өту уақыты бірдей болуы мүмкін."
        ],
        "detail": [
          "Для различения нужна информация о взаимодействии фронтов.",
          "Distinguishing the paths requires information on how the fronts interact.",
          "Жолдарды ажырату үшін фронттардың өзара әсері туралы дерек керек."
        ]
      },
      {
        "text": [
          "Нет, обратное проведение в аксоне невозможно.",
          "No, reverse axonal conduction is impossible.",
          "Жоқ, аксонда кері өткізу мүмкін емес."
        ],
        "detail": [
          "Фронт может распространяться по аксону в обратную сторону, если начался дистально.",
          "An axonal front can travel in reverse if it starts distally.",
          "Фронт дисталдық жақтан басталса, аксон бойымен кері тарала алады."
        ]
      }
    ]
  },
  {
    "key": "overlap",
    "title": [
      "Одновременная запись",
      "Simultaneous replay",
      "Бір мезгілдегі жазба"
    ],
    "data": [
      "В модели при одновременном старте фронтов из A и B ни один не достигает противоположного конца.",
      "In the model, when fronts start simultaneously from A and B neither reaches the opposite endpoint.",
      "Модельде фронттар A мен B-дан бір мезгілде шыққанда ешқайсысы қарсы шетке жетпейді."
    ],
    "task": [
      "Какой вариант лучше объясняет эту модельную запись?",
      "Which option best explains this simulated trace?",
      "Осы модельдік жазбаны қай нұсқа жақсы түсіндіреді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Оба фронта свободно прошли по независимым волокнам.",
          "Both fronts traveled freely on independent fibers.",
          "Екі фронт тәуелсіз талшықпен еркін өтті."
        ],
        "detail": [
          "В независимых невзаимодействующих волокнах оба ответа сохранились бы.",
          "On independent noninteracting fibers, both responses would persist.",
          "Өзара әсерлеспейтін тәуелсіз талшықтарда екі жауап та сақталар еді."
        ]
      },
      {
        "text": [
          "От точки A сигнал никогда не распространяется.",
          "A can never launch a propagating signal.",
          "A нүктесінен сигнал ешқашан таралмайды."
        ],
        "detail": [
          "Отдельная запись A → B показывает, что от A проведение возможно.",
          "The A → B replay demonstrates conduction from A.",
          "A → B жеке жазбасы A-дан өткізу мүмкін екенін көрсетеді."
        ]
      },
      {
        "text": [
          "Встречные фронты столкнулись на общем участке.",
          "Opposing fronts collided on a shared segment.",
          "Қарама-қарсы фронттар ортақ бөлікте соқтығысты."
        ],
        "detail": [
          "В модели участок сразу за каждым фронтом рефрактерен; встречные фронты не проходят сквозь друг друга.",
          "In the model, tissue just behind each front is refractory; the fronts cannot pass through each other.",
          "Модельде әр фронттың артындағы бөлік рефрактерлі, сондықтан фронттар бір-бірінен өте алмайды."
        ]
      }
    ]
  },
  {
    "key": "recovery",
    "title": [
      "Разнесённые во времени",
      "Separated in time",
      "Уақыт бойынша бөлек"
    ],
    "data": [
      "При большом интервале в модели оба фронта снова доходят до своих конечных точек.",
      "With a long interval, both simulated fronts again reach their destinations.",
      "Аралық ұзақ болса, екі модельдік фронт та өз соңғы нүктесіне қайта жетеді."
    ],
    "task": [
      "От чего зависит исчезновение ответа?",
      "What does disappearance depend on?",
      "Жауаптың жоғалуы неге тәуелді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "От временного перекрытия пробегов фронтов.",
          "From temporal overlap of the fronts in transit.",
          "Таралатын фронттардың уақыт бойынша қабаттасуынан."
        ],
        "detail": [
          "Если фронты проходят по очереди после восстановления возбудимости, столкновения нет.",
          "If fronts traverse in sequence after recovery, collision cannot occur.",
          "Фронттар қозғыштық қалпына келген соң кезекпен өтсе, соқтығысу болмайды."
        ]
      },
      {
        "text": [
          "От постоянного разрыва участка.",
          "From a permanent break in the segment.",
          "Бөліктің тұрақты үзілуінен."
        ],
        "detail": [
          "При постоянном разрыве большой интервал не восстановил бы прохождение.",
          "A long interval would not overcome a permanent break.",
          "Ұзақ аралық тұрақты үзілісті қалпына келтірмес еді."
        ]
      },
      {
        "text": [
          "От отсутствия проведения в обе стороны.",
          "From absent conduction in both directions.",
          "Екі бағытта да өткізу болмауынан."
        ],
        "detail": [
          "При разнесении оба ответа присутствуют.",
          "Both responses are present when separated in time.",
          "Уақыт бойынша ажыратқанда екі жауап та бар."
        ]
      }
    ]
  },
  {
    "key": "control",
    "title": [
      "Два независимых волокна",
      "Two independent fibers",
      "Екі тәуелсіз талшық"
    ],
    "data": [
      "В контрольной схеме A → B и B → A идут по невзаимодействующим волокнам; оба ответа видны при одновременном старте.",
      "In the control, A → B and B → A use noninteracting fibers; both responses appear at simultaneous onset.",
      "Бақылауда A → B және B → A өзара әсерлеспейтін талшықтармен өтеді; қатар басталғанда екі жауап та көрінеді."
    ],
    "task": [
      "Что добавляет контроль?",
      "What does the control add?",
      "Бақылау не қосады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Два волокна никогда не проводят одновременно.",
          "Two fibers can never conduct at once.",
          "Екі талшық ешқашан қатар өткізбейді."
        ],
        "detail": [
          "Два ответа видны именно при одновременном старте.",
          "Both responses are visible at simultaneous onset.",
          "Екі жауап та қатар басталғанда көрінеді."
        ]
      },
      {
        "text": [
          "Одновременность сама по себе не устраняет ответы.",
          "Simultaneity alone does not erase responses.",
          "Қатар басталу жауаптарды өздігінен жоймайды."
        ],
        "detail": [
          "Утрата зависит от общей траектории и локальной рефрактерности в модели.",
          "Loss depends on the shared route and local refractoriness in the model.",
          "Модельде жоғалу ортақ жол мен жергілікті рефрактерлікке тәуелді."
        ]
      },
      {
        "text": [
          "По временам доказано наличие одного синапса.",
          "Timing proves there is one synapse.",
          "Уақыт бір синапстың барын дәлелдейді."
        ],
        "detail": [
          "Контроль меняет топологию пути, а не число синапсов.",
          "The control changes pathway topology, not synapse count.",
          "Бақылау синапс санын емес, жол құрылымын өзгертеді."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Только модель",
      "Model only",
      "Тек модель"
    ],
    "data": [
      "Дорожки построены программой; измерений человека нет.",
      "The traces are software-generated; no human measurements are included.",
      "Жазбалар бағдарлама арқылы жасалған; адамнан өлшем алынбаған."
    ],
    "task": [
      "Как сформулировать ограниченный вывод?",
      "What is the bounded conclusion?",
      "Шектеулі қорытынды қалай тұжырымдалады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Время 8 мс — диагностическая норма.",
          "Eight milliseconds is a diagnostic norm.",
          "8 мс диагностикалық норма."
        ],
        "detail": [
          "Число выбрано для иллюстрации простой схемы.",
          "The value is chosen for a simple illustration.",
          "Мән қарапайым сызбаны түсіндіру үшін таңдалған."
        ]
      },
      {
        "text": [
          "Любое исчезновение ответа доказывает столкновение.",
          "Every missing response proves collision.",
          "Кез келген жауап жоғалуы соқтығысуды дәлелдейді."
        ],
        "detail": [
          "Нужны контроль независимых путей и сравнение временных условий.",
          "Independent-path control and timing comparisons constrain the inference.",
          "Тұжырымды шектеу үшін тәуелсіз жол бақылауы мен уақытты салыстыру қажет."
        ]
      },
      {
        "text": [
          "Парное сравнение иллюстрирует проведение по общему участку в этой модели.",
          "The paired comparison illustrates a shared conduction segment in this model.",
          "Жұптық салыстыру осы модельдегі ортақ өткізу бөлігін көрсетеді."
        ],
        "detail": [
          "Исчезновение при встрече и возвращение при разнесении согласуются с механизмом столкновения.",
          "Loss during overlap and recovery with separation fit the collision mechanism.",
          "Қабаттасқанда жоғалып, бөлек кезде қайту соқтығысу механизміне сай."
        ]
      }
    ]
  }
];
export function m8R30(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["На экране условные дорожки проведения между точками A и B.","The display shows simulated conduction traces between points A and B.","Экранда A және B нүктелері арасындағы өткізу жазбалары көрсетілген."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m8R30Id;
 return {id,moduleId:8,title:["Две метки на схеме","Two markers on a trace","Сызбадағы екі белгі"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Superposition of antidromic responses in pyramidal tract cell clusters (1985), PMID 4029342",href:"https://pubmed.ncbi.nlm.nih.gov/4029342/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-8-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
