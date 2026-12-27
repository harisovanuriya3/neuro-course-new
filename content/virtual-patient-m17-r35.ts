import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m17R35Id = "cue-similarity-gradient";
const rows = [
  {
    "key": "baseline",
    "title": [
      "До обучения",
      "Before learning",
      "Үйренуге дейін"
    ],
    "data": [
      "До обучения все размеры дают показатель 2.",
      "Before learning, every size yields a value of 2.",
      "Үйренуге дейін барлық көлем 2 мәнін береді."
    ],
    "task": [
      "Что показала исходная проба?",
      "What does baseline show?",
      "Бастапқы сынама нені көрсетеді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Равные ответы.",
          "Equal responses.",
          "Тең жауаптар."
        ],
        "detail": [
          "Все начальные значения равны 2.",
          "All initial values are 2.",
          "Барлық бастапқы мән 2."
        ]
      },
      {
        "text": [
          "Сильнейший ответ на большой круг.",
          "Strongest response to the large circle.",
          "Үлкен шеңберге ең күшті жауап."
        ],
        "detail": [
          "До обучения преимущества большого круга нет.",
          "There is no large-circle advantage before training.",
          "Үйренуге дейін үлкен шеңбер артықшылығы жоқ."
        ]
      },
      {
        "text": [
          "Измерение страха человека.",
          "A measurement of human fear.",
          "Адамның қорқынышын өлшеу."
        ],
        "detail": [
          "Числа заданы программой, реального участника нет.",
          "Software generates the numbers; there is no human participant.",
          "Мәндерді бағдарлама жасайды, нақты қатысушы жоқ."
        ]
      }
    ]
  },
  {
    "key": "learn",
    "title": [
      "Два условных сигнала",
      "Two learned cues",
      "Үйретілген екі белгі"
    ],
    "data": [
      "Большой круг связан с условным неприятным исходом, малый — нет; после обучения значения 8 и 2 соответственно.",
      "The large circle predicts a simulated adverse outcome, the small does not; post-training values are 8 and 2 respectively.",
      "Үлкен шеңбер шартты жағымсыз нәтижені болжайды, кіші шеңбер болжамайды; үйренуден кейінгі мәндер тиісінше 8 және 2."
    ],
    "task": [
      "Какой контраст виден?",
      "What contrast is visible?",
      "Қандай айырма байқалады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Ответы одинаковы.",
          "Responses are equal.",
          "Жауаптар бірдей."
        ],
        "detail": [
          "8 и 2 — разные значения.",
          "The values 8 and 2 differ.",
          "8 және 2 — әртүрлі мәндер."
        ]
      },
      {
        "text": [
          "Ответ избирателен по сигналу.",
          "Response is selective for the cue.",
          "Жауап белгіге таңдамалы."
        ],
        "detail": [
          "Сигнал условного исхода вызывает больший ответ.",
          "The outcome-predicting cue elicits the larger response.",
          "Шартты нәтижені болжайтын белгі күштірек жауап тудырады."
        ]
      },
      {
        "text": [
          "Оба ответа исчезли.",
          "Both responses disappeared.",
          "Екі жауап та жоғалды."
        ],
        "detail": [
          "Оба показателя ненулевые.",
          "Both response values are nonzero.",
          "Екі жауап мәні де нөлден өзге."
        ]
      }
    ]
  },
  {
    "key": "gradient",
    "title": [
      "Три новых размера",
      "Three novel sizes",
      "Үш жаңа көлем"
    ],
    "data": [
      "От близкого к большому до близкого к малому кругу три новых размера дают 7, 5 и 3.",
      "From closest to the large cue to closest to the small cue, three novel sizes yield 7, 5, and 3.",
      "Үлкен белгіге ең жақыннан кішіге ең жақынға дейін үш жаңа көлем 7, 5 және 3 береді."
    ],
    "task": [
      "Какую закономерность видно?",
      "What pattern appears?",
      "Қандай заңдылық байқалады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "У новых кругов одинаковый ответ.",
          "Novel circles give equal responses.",
          "Жаңа шеңберлерге жауап бірдей."
        ],
        "detail": [
          "Три показателя различаются.",
          "All three values differ.",
          "Үш мән әртүрлі."
        ]
      },
      {
        "text": [
          "Только обученный круг вызывает ответ.",
          "Only the trained circle evokes a response.",
          "Тек үйретілген шеңбер жауап тудырады."
        ],
        "detail": [
          "Модельные ответы есть и на промежуточные размеры.",
          "Intermediate sizes also evoke modeled responses.",
          "Аралық көлемдер де модельдік жауап тудырады."
        ]
      },
      {
        "text": [
          "Ответ падает с уменьшением сходства с большим кругом.",
          "Responding declines as similarity to the large circle decreases.",
          "Үлкен шеңберге ұқсастық азайған сайын жауап төмендейді."
        ],
        "detail": [
          "Это градиент переноса выученной реакции на новые сигналы.",
          "This is a gradient of learned-response generalization to new cues.",
          "Бұл үйренген жауаптың жаңа белгілерге жалпылану градиенті."
        ]
      }
    ]
  },
  {
    "key": "setting",
    "title": [
      "Общая обстановка",
      "Common setting",
      "Ортақ жағдай"
    ],
    "data": [
      "Фон и контекст в пробе одинаковы для всех кругов.",
      "Background and context are matched across the circles.",
      "Сынама фоны мен жағдайы барлық шеңберге бірдей."
    ],
    "task": [
      "Почему важен этот контроль?",
      "Why is this control useful?",
      "Бұл бақылау неге маңызды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Он отделяет сходство фигур от различий контекста.",
          "It separates shape similarity from contextual differences.",
          "Ол пішін ұқсастығын жағдай айырмасынан ажыратады."
        ],
        "detail": [
          "Меняется размер сигнала, а не среда.",
          "Cue size varies while the setting stays fixed.",
          "Белгі көлемі өзгереді, орта тұрақты қалады."
        ]
      },
      {
        "text": [
          "Он создаёт новую среду для каждой фигуры.",
          "It creates a new setting for each shape.",
          "Ол әр пішінге жаңа орта жасайды."
        ],
        "detail": [
          "Все стимулы предъявлены в одной условной обстановке.",
          "All cues appear in the same modeled context.",
          "Барлық белгі бір шартты ортада берілген."
        ]
      },
      {
        "text": [
          "Он убирает различия между размерами.",
          "It removes size differences.",
          "Ол көлем айырмасын жояды."
        ],
        "detail": [
          "Размер остаётся переменной, которую сравнивают.",
          "Size remains the comparison variable.",
          "Көлем салыстырылатын айнымалы болып қалады."
        ]
      }
    ]
  },
  {
    "key": "flat",
    "title": [
      "Другой ряд",
      "Another sequence",
      "Басқа қатар"
    ],
    "data": [
      "В альтернативном модельном ряду те же размеры дают 7, 7 и 7.",
      "In an alternative model, the same sizes give 7, 7, and 7.",
      "Балама модельде сол көлемдер 7, 7 және 7 береді."
    ],
    "task": [
      "Чем этот ряд отличается от предыдущего?",
      "How does it differ from the previous series?",
      "Бұл қатар алдыңғысынан қалай өзгеше?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Ответ снижается быстрее.",
          "Responding declines faster.",
          "Жауап тезірек төмендейді."
        ],
        "detail": [
          "Одинаковые числа не показывают нисходящего градиента.",
          "Equal values do not show a downward gradient.",
          "Тең мәндер төмендейтін градиентті көрсетпейді."
        ]
      },
      {
        "text": [
          "Снижения нет в испытанном диапазоне.",
          "No decline occurs across the tested range.",
          "Тексерілген ауқымда төмендеу жоқ."
        ],
        "detail": [
          "Ответ остаётся высоким даже при меньшем сходстве в этом диапазоне.",
          "Output stays high even at lower similarity within this range.",
          "Осы ауқымда ұқсастық азайса да жауап жоғары қалады."
        ]
      },
      {
        "text": [
          "Все ответы нулевые.",
          "All responses are zero.",
          "Барлық жауап нөл."
        ],
        "detail": [
          "Каждое значение равно 7, а не нулю.",
          "Each value is 7, not zero.",
          "Әр мән нөл емес, 7."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Предел примера",
      "Limits of the example",
      "Мысал шегі"
    ],
    "data": [
      "Все значения запрограммированы; реальных наблюдений нет.",
      "All values are programmed; there are no real observations.",
      "Барлық мән бағдарламаланған; нақты бақылау жоқ."
    ],
    "task": [
      "Что демонстрирует пример?",
      "What does this example demonstrate?",
      "Бұл мысал нені көрсетеді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Диагноз по одной цифре.",
          "Diagnosis from a single score.",
          "Бір санға сүйенген диагноз."
        ],
        "detail": [
          "Условные баллы не являются диагностическим критерием.",
          "Programmed scores are not diagnostic criteria.",
          "Шартты балдар диагностикалық өлшем емес."
        ]
      },
      {
        "text": [
          "Роль одного измеренного ядра.",
          "The role of one measured nucleus.",
          "Бір өлшенген ядроның рөлі."
        ],
        "detail": [
          "В симуляторе нейронная структура не измерена.",
          "No neural structure is measured in the simulator.",
          "Симуляторда жүйкелік құрылым өлшенбеген."
        ]
      },
      {
        "text": [
          "Способ сравнить перенос ответа на ряд похожих сигналов.",
          "A way to compare response transfer across similar cues.",
          "Жауаптың ұқсас белгілерге ауысуын салыстыру тәсілі."
        ],
        "detail": [
          "Ряд похожих стимулов позволяет оценить форму градиента.",
          "A series of similar cues allows comparison of gradient shape.",
          "Ұқсас белгілер қатары градиент пішінін бағалауға мүмкіндік береді."
        ]
      }
    ]
  }
];
export function m17R35(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["На экране виртуальные пробы с фигурами разной величины.","The display shows simulated trials with different-sized shapes.","Экранда көлемі әртүрлі пішіндермен виртуалды сынамалар көрсетілген."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m17R35Id;
 return {id,moduleId:17,title:["Серия фигур","A series of shapes","Пішіндер қатары"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Lissek et al. (2008). Generalization of conditioned fear-potentiated startle in humans. PMID 18394587",href:"https://pubmed.ncbi.nlm.nih.gov/18394587/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-17-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
