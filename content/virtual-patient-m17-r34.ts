import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m17R34Id = "odor-taste-learning";
const rows = [
  {
    "key": "odor",
    "title": [
      "Один запах",
      "Odor alone",
      "Тек иіс"
    ],
    "data": [
      "После связи запаха с условным неприятным исходом избегание в этой серии слабое.",
      "In this series, pairing odor alone with an abstract adverse outcome yields weak avoidance.",
      "Бұл серияда иіс шартты жағымсыз нәтижемен байланысқанда, одан қашу әлсіз болды."
    ],
    "task": [
      "Что измерено в модели?",
      "What does the model measure?",
      "Модель нені өлшейді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Избегание сигнала в тесте.",
          "Cue avoidance during testing.",
          "Тексеру кезіндегі белгіден қашу."
        ],
        "detail": [
          "Регистрируется выбор, а не название запаха.",
          "The model records choice, not odor naming.",
          "Модель иіс атауын емес, таңдауды тіркейді."
        ]
      },
      {
        "text": [
          "Распознавание названия запаха.",
          "Naming the odor.",
          "Иіс атауын тану."
        ],
        "detail": [
          "Называние запаха не было модельной задачей.",
          "Naming was not part of the task.",
          "Иісті атау модель тапсырмасы емес."
        ]
      },
      {
        "text": [
          "Необратимое повреждение обоняния.",
          "Permanent olfactory damage.",
          "Иіс сезудің қайтымсыз зақымы."
        ],
        "detail": [
          "Модельный выбор не показывает повреждение рецепторов.",
          "A modeled choice does not show receptor damage.",
          "Модельдік таңдау рецептор зақымын көрсетпейді."
        ]
      }
    ]
  },
  {
    "key": "pair",
    "title": [
      "Совместный сигнал",
      "Combined cue",
      "Біріккен белгі"
    ],
    "data": [
      "При совместном предъявлении запаха и вкуса последующий тест запаха показывает выраженное избегание.",
      "When taste and odor are presented together, the later odor-only test shows stronger avoidance.",
      "Иіс пен дәм бірге берілгеннен кейін тек иіс сынамасында одан қашу күштірек."
    ],
    "task": [
      "Какую роль мог сыграть вкус?",
      "What role might taste play?",
      "Дәм қандай рөл атқаруы мүмкін?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Действовать только в момент теста.",
          "Act only during testing.",
          "Тек сынақ кезінде әсер ету."
        ],
        "detail": [
          "В момент теста вкус уже отсутствовал.",
          "Taste was absent at testing.",
          "Сынақ кезінде дәм болған жоқ."
        ]
      },
      {
        "text": [
          "Усилить формирование ассоциации с запахом.",
          "Strengthen formation of the odor association.",
          "Иіс ассоциациясының қалыптасуын күшейту."
        ],
        "detail": [
          "Вкус при обучении изменил последующий ответ на запах отдельно.",
          "Taste at learning changed the later response to odor alone.",
          "Үйрену кезіндегі дәм кейін тек иіске берілетін жауапты өзгертті."
        ]
      },
      {
        "text": [
          "Заменить запах в проверке.",
          "Replace odor at testing.",
          "Сынақта иісті алмастыру."
        ],
        "detail": [
          "Проверялся запах без вкуса.",
          "The probe used odor without taste.",
          "Сынақта дәмсіз иіс берілді."
        ]
      }
    ]
  },
  {
    "key": "unpaired",
    "title": [
      "Контроль связи",
      "Association control",
      "Байланысты бақылау"
    ],
    "data": [
      "При раздельном предъявлении сочетания сигналов и условного неприятного исхода устойчивого избегания нет.",
      "With cue compound and abstract adverse outcome unpaired, lasting avoidance is absent.",
      "Біріккен белгі мен шартты жағымсыз нәтиже байланыстырылмаса, тұрақты қашу болмайды."
    ],
    "task": [
      "Что добавляет контроль?",
      "What does this control add?",
      "Бақылау не қосады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Оба сигнала больше не различаются.",
          "Both cues become indistinguishable.",
          "Екі белгі ажыратылмай қалады."
        ],
        "detail": [
          "Контроль меняет связь с исходом, не показывает утрату различения.",
          "The control changes outcome pairing, not cue discriminability.",
          "Бақылау нәтиже байланысын өзгертеді, белгіні ажырату жоғалғанын көрсетпейді."
        ]
      },
      {
        "text": [
          "Любое знакомство с запахом вызывает избегание.",
          "Any odor exposure causes avoidance.",
          "Иіспен кез келген танысу қашуды туғызады."
        ],
        "detail": [
          "Воздействие было, но устойчивого эффекта не было.",
          "Exposure occurred without lasting avoidance.",
          "Белгі берілді, бірақ тұрақты әсер болған жоқ."
        ]
      },
      {
        "text": [
          "Само предъявление сигналов не объясняет устойчивое избегание.",
          "Cue exposure alone does not explain lasting avoidance.",
          "Белгілердің берілуі өздігінен тұрақты қашуды түсіндірмейді."
        ],
        "detail": [
          "Сопоставление поддерживает вклад ассоциации, а не одного знакомства.",
          "The contrast supports associative learning rather than simple exposure.",
          "Салыстыру қарапайым танысудан гөрі ассоциация үлесін қолдайды."
        ]
      }
    ]
  },
  {
    "key": "acquisition",
    "title": [
      "Момент формирования",
      "Timing of formation",
      "Қалыптасу уақыты"
    ],
    "data": [
      "Отключение условного входа базолатеральной сети в модели при обучении ослабляет последующую реакцию на запах.",
      "Disabling the modeled basolateral input during training weakens later odor avoidance.",
      "Модельде үйрену кезінде базолатералды кірісті өшіру кейін иістен қашуды әлсіретеді."
    ],
    "task": [
      "Какой этап затронут этим сравнением?",
      "Which stage is implicated by this comparison?",
      "Бұл салыстыру қай кезеңді көрсетеді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Формирование усиленной связи.",
          "Formation of the potentiated association.",
          "Күшейген байланыстың қалыптасуы."
        ],
        "detail": [
          "Изменение действует во время формирования связи.",
          "The modeled change occurs while the association forms.",
          "Өзгеріс байланыс қалыптасқанда әсер етеді."
        ]
      },
      {
        "text": [
          "Только выполнение теста после обучения.",
          "Only test performance after learning.",
          "Тек үйренуден кейінгі сынақты орындау."
        ],
        "detail": [
          "В этой ветке переключатель не действовал во время проверки.",
          "The switch was not active during testing in this branch.",
          "Бұл тармақта ауыстырғыш сынақ кезінде қосылмаған."
        ]
      },
      {
        "text": [
          "Генерация самого запаха.",
          "Generation of odor itself.",
          "Иістің өзін жасау."
        ],
        "detail": [
          "Стимул доступен в обоих условиях.",
          "The cue is available in both conditions.",
          "Белгі екі жағдайда да қолжетімді."
        ]
      }
    ]
  },
  {
    "key": "retrieval",
    "title": [
      "Проверка изученного",
      "Testing learned information",
      "Үйренгенді тексеру"
    ],
    "data": [
      "В другой ветке модель выключает тот же вход только при тесте; ранее приобретённое избегание сохраняется.",
      "A second branch disables the same input only at testing; acquired avoidance persists.",
      "Екінші тармақта сол кіріс тек сынақ кезінде өшіріледі; бұрын үйренген қашу сақталады."
    ],
    "task": [
      "Что различает две ветки?",
      "What distinguishes the branches?",
      "Екі тармақты не ажыратады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Природа запаха.",
          "Odor identity.",
          "Иіс түрі."
        ],
        "detail": [
          "В обеих ветках используется тот же запах.",
          "Both branches use the same odor.",
          "Екі тармақта да бір иіс қолданылады."
        ]
      },
      {
        "text": [
          "Момент влияния на сеть.",
          "Timing of the network manipulation.",
          "Желіге әсер ету уақыты."
        ],
        "detail": [
          "Разный исход при обучении и проверке разделяет формирование и выражение реакции.",
          "Different effects at learning and testing distinguish formation from expression.",
          "Үйрену мен сынақ нәтижесінің айырмасы реакцияның қалыптасуы мен көрінісін ажыратады."
        ]
      },
      {
        "text": [
          "Отсутствие предыдущего обучения в обеих ветках.",
          "No prior training in either branch.",
          "Екі тармақта да алдын ала үйрену жоқ."
        ],
        "detail": [
          "В проверочной ветке связь уже была сформирована.",
          "The association had already formed in the testing branch.",
          "Сынақ тармағында байланыс бұрын қалыптасқан."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница модели",
      "Model limit",
      "Модель шегі"
    ],
    "data": [
      "Использованы вымышленные сигналы и переключатели; воздействия на людей или животных нет.",
      "Fictional cues and switches were used; no person or animal was exposed.",
      "Ойдан шығарылған белгілер мен ауыстырғыштар берілген; адамға не жануарға әсер жасалмаған."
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
          "У миндалины всегда одна функция при любом избегании.",
          "The amygdala has one role in all avoidance.",
          "Амигдала кез келген қашуда бір ғана қызмет атқарады."
        ],
        "detail": [
          "Роль сети зависит от задачи и времени её вовлечения.",
          "A network’s contribution depends on the task and timing.",
          "Желі үлесі тапсырма мен уақытқа тәуелді."
        ]
      },
      {
        "text": [
          "Подтверждена индивидуальная причина пищевой неприязни.",
          "The cause of an individual food aversion is proven.",
          "Жеке тағам жақтырмаудың себебі дәлелденді."
        ],
        "detail": [
          "Условные параметры не объясняют опыт конкретного человека.",
          "Simulated parameters do not explain a specific person’s experience.",
          "Шартты параметрлер нақты адамның тәжірибесін түсіндірмейді."
        ]
      },
      {
        "text": [
          "Обучение комбинированному сигналу и последующее выражение ответа различимы в модели.",
          "Learning from a compound cue and later expressing the response are separable in the model.",
          "Біріккен белгіден үйрену мен кейін жауапты көрсету модельде ажыратылады."
        ],
        "detail": [
          "Контрасты по формату сигнала и времени вмешательства поддерживают ограниченный вывод.",
          "Cue-combination and timing contrasts support a bounded inference.",
          "Белгілер құрамы мен уақыт айырмасы шектеулі тұжырымды қолдайды."
        ]
      }
    ]
  }
];
export function m17R34(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Тренажёр показывает результаты учебных серий с запахом и вкусом.","A simulator shows teaching trials involving odor and taste.","Симулятор иіс пен дәмге қатысты оқу серияларының нәтижелерін көрсетеді."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m17R34Id;
 return {id,moduleId:17,title:["Сигналы по отдельности и вместе","Cues alone and together","Белгілер жеке және бірге"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Basolateral amygdala NMDA receptors are selectively involved in the acquisition of taste-potentiated odor aversion in the rat (2000). PMID 11085616",href:"https://pubmed.ncbi.nlm.nih.gov/11085616/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-17-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
