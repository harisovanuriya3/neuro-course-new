import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m13R28Id = "vestibular-gain-memory";
const rows = [
  {
    "key": "baseline",
    "title": [
      "Исходный ответ",
      "Baseline response",
      "Бастапқы жауап"
    ],
    "data": [
      "Голова +30°/с, глаза −24°/с.",
      "Head +30°/s, eyes −24°/s.",
      "Бас +30°/с, көз −24°/с."
    ],
    "task": [
      "Каков модуль коэффициента усиления?",
      "What is the gain magnitude?",
      "Күшейту коэффициентінің модулі қандай?"
    ],
    "correct": 0,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "0,8",
          "0.8",
          "0,8"
        ],
        "detail": [
          "24/30 = 0,8: модули скоростей делятся в этом порядке.",
          "24/30 = 0.8: divide eye speed by head speed.",
          "24/30 = 0,8: көз жылдамдығын бас жылдамдығына бөлеміз."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "1,25",
          "1.25",
          "1,25"
        ],
        "detail": [
          "Это обратное отношение: 30/24.",
          "That is the inverse ratio, 30/24.",
          "Бұл кері қатынас: 30/24."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "−0,8",
          "−0.8",
          "−0,8"
        ],
        "detail": [
          "Знак показывает направление; спрашивают модуль.",
          "The sign shows direction; the question asks for magnitude.",
          "Таңба бағытты көрсетеді; модуль сұралды."
        ]
      }
    ]
  },
  {
    "key": "slip",
    "title": [
      "Несовпадение",
      "Mismatch",
      "Сәйкессіздік"
    ],
    "data": [
      "В оптической модели для неподвижности изображения нужны глаза −36°/с при голове +30°/с.",
      "In the optical model, stabilizing the image requires eye velocity −36°/s at head velocity +30°/s.",
      "Оптикалық модельде бейне тұрақты болуы үшін бас +30°/с, көз −36°/с қозғалуы керек."
    ],
    "task": [
      "Каков требуемый модуль усиления?",
      "What gain magnitude is required?",
      "Күшейтудің қандай модулі керек?"
    ],
    "correct": 1,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "0,8",
          "0.8",
          "0,8"
        ],
        "detail": [
          "24°/с было до предъявления ошибки, а теперь нужно 36°/с.",
          "24°/s was the baseline; 36°/s is now required.",
          "24°/с бастапқы мән, енді 36°/с қажет."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "1,2",
          "1.2",
          "1,2"
        ],
        "detail": [
          "36/30 = 1,2; направление глаз остаётся противоположным.",
          "36/30 = 1.2; eye movement remains opposite to head movement.",
          "36/30 = 1,2; көз қозғалысы бас қозғалысына қарсы."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "0,2",
          "0.2",
          "0,2"
        ],
        "detail": [
          "0,2 — превышение над единицей, а не само отношение.",
          "0.2 is the amount above unity, not the ratio itself.",
          "0,2 — бірліктен асатын шама, қатынастың өзі емес."
        ]
      }
    ]
  },
  {
    "key": "practice",
    "title": [
      "Два условия",
      "Two conditions",
      "Екі жағдай"
    ],
    "data": [
      "При оптическом несовпадении усиление изменилось с 0,8 до 1,0; при тех же поворотах без него осталось 0,8.",
      "With optical mismatch gain changed from 0.8 to 1.0; matched head turns without mismatch left it at 0.8.",
      "Оптикалық сәйкессіздікпен күшейту 0,8-ден 1,0-ге өзгерді; сәйкессіздіксіз сондай бұрылыстарда 0,8 болып қалды."
    ],
    "task": [
      "Что поддерживает контроль?",
      "What does the control support?",
      "Бақылау нені қолдайды?"
    ],
    "correct": 2,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Повторение объясняет всё.",
          "Repetition explains everything.",
          "Бәрін қайталау түсіндіреді."
        ],
        "detail": [
          "Те же повороты без ошибки не изменили усиление.",
          "Identical turns without error did not change gain.",
          "Қатесіз бірдей бұрылыстар күшейтуді өзгертпеді."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Уже достигнута полная коррекция.",
          "Correction is already complete.",
          "Түзету толық аяқталды."
        ],
        "detail": [
          "Целевой коэффициент 1,2, а наблюдался 1,0.",
          "Target gain is 1.2; measured gain was 1.0.",
          "Мақсат 1,2, өлшенгені 1,0."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "В модели важна зрительная ошибка.",
          "Visual error matters in the model.",
          "Модельде көру қатесі маңызды."
        ],
        "detail": [
          "Различие двух условий согласуется с обучением по ошибке.",
          "The contrast supports error-driven learning.",
          "Екі жағдай айырмасы қате арқылы үйренуді қолдайды."
        ]
      }
    ]
  },
  {
    "key": "dark",
    "title": [
      "Без зрительной цели",
      "Without a visual target",
      "Көру нысанасынсыз"
    ],
    "data": [
      "В темноте усиление после пробы 1,0, до пробы 0,8.",
      "In darkness, gain is 1.0 after the trial versus 0.8 before.",
      "Қараңғыда күшейту сынамадан кейін 1,0, дейін 0,8."
    ],
    "task": [
      "Что отличает этот результат от текущего слежения?",
      "What distinguishes this result from online tracking?",
      "Бұл нәтиженің ағымдағы қадағалаудан айырмасы қандай?"
    ],
    "correct": 0,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Изменение сохраняется без видимой цели.",
          "The change persists without a visible target.",
          "Өзгеріс көрінетін нысанасыз сақталады."
        ],
        "detail": [
          "Это поддерживает изменение измеряемого рефлекса, а не только поправку в момент просмотра.",
          "This supports a change in the measured reflex, not just a visual correction in real time.",
          "Бұл тек сол сәттегі көру түзетуін емес, өлшенген рефлекс өзгерісін қолдайды."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Глаза следуют за яркой мишенью.",
          "The eyes follow a bright target.",
          "Көз жарқын нысананы қадағалайды."
        ],
        "detail": [
          "В пробе видимой мишени нет.",
          "There is no visible target in this trial.",
          "Сынамада көрінетін нысана жоқ."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Тёмная проба измеряет только зрение.",
          "The dark trial measures vision alone.",
          "Қараңғы сынама тек көруді өлшейді."
        ],
        "detail": [
          "Вестибулярный стимул сохранён: голова движется.",
          "The vestibular stimulus persists: the head moves.",
          "Вестибулярлық әсер сақталады: бас қозғалады."
        ]
      }
    ]
  },
  {
    "key": "axis",
    "title": [
      "Проверка переноса",
      "Testing transfer",
      "Тасымалды тексеру"
    ],
    "data": [
      "Обучение было горизонтальным; вертикальный ответ не измерялся.",
      "Training was horizontal; vertical response was not measured.",
      "Үйрену көлденең бағытта өтті; тік жауап өлшенген жоқ."
    ],
    "task": [
      "Как проверить перенос на другую ось?",
      "How would you test cross-axis transfer?",
      "Басқа оське ауысуды қалай тексересіз?"
    ],
    "correct": 1,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Повторить только горизонтальную пробу.",
          "Repeat only the horizontal trial.",
          "Тек көлденең сынаманы қайталау."
        ],
        "detail": [
          "Это проверяет сохранение эффекта в обученном направлении.",
          "This tests retention in the trained direction.",
          "Бұл үйренген бағыттағы әсердің сақталуын тексереді."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Сравнить вертикальное усиление до и после.",
          "Compare vertical gain before and after.",
          "Тік бағыттағы күшейтуді дейін және кейін салыстыру."
        ],
        "detail": [
          "Изменение в необученной оси измеряется относительно её исходного уровня.",
          "Change in the untrained axis needs its own baseline.",
          "Үйренбеген осьтің өзгерісі өз бастапқы деңгейімен салыстырылады."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Считать перенос полным.",
          "Assume complete transfer.",
          "Толық ауысты деп санау."
        ],
        "detail": [
          "Данных о вертикальной оси нет.",
          "There are no vertical-axis data.",
          "Тік ось бойынша дерек жоқ."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница вывода",
      "Inference limit",
      "Қорытынды шегі"
    ],
    "data": [
      "Симулятор измеряет движения, но не клетки.",
      "The simulator measures movements, not cells.",
      "Симулятор жасушаларды емес, қозғалысты өлшейді."
    ],
    "task": [
      "Какой вывод допустим?",
      "Which conclusion is justified?",
      "Қандай қорытынды негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Определена единственная клетка обучения.",
          "The one learning cell is identified.",
          "Үйренуге жауапты жалғыз жасуша анықталды."
        ],
        "detail": [
          "По выходному движению нельзя найти единственное место пластичности.",
          "Output movement does not uniquely localize plasticity.",
          "Шығыс қозғалысы пластикалылық орнын бірмәнді көрсетпейді."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Получена клиническая норма.",
          "A clinical norm was established.",
          "Клиникалық норма анықталды."
        ],
        "detail": [
          "Значения заданы в модели, а не измерены у пациентов.",
          "Values are simulated, not measured in patients.",
          "Мәндер пациенттерден өлшенбеген, модельде берілген."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Показана адаптация рефлекторного усиления в модели.",
          "The model illustrates reflex-gain adaptation.",
          "Модель рефлекс күшеюінің бейімделуін көрсетеді."
        ],
        "detail": [
          "Изменения усиления подтверждены сравнением одинаковых тёмных проб.",
          "Matched dark trials document the gain change.",
          "Бірдей қараңғы сынамалар күшейту өзгерісін растайды."
        ]
      }
    ]
  }
];
export function m13R28(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Тренажёр показывает угол и скорость движений головы и глаз.","A simulator shows head and eye angles and speeds.","Симулятор бас пен көз қозғалысының бұрыштары мен жылдамдықтарын көрсетеді."][i];
 const bounds=["Учебная симуляция. Числа и дорожки вымышлены; клинических данных нет.","Teaching simulation. Numbers and traces are fictional; no clinical data are used.","Оқу симуляциясы. Сандар мен жазбалар ойдан шығарылған; клиникалық дерек жоқ."][i];
 const hint=["Сначала объясните ответ по наблюдениям.","Explain your choice from the observations first.","Алдымен таңдауыңызды бақылауларға сүйеніп түсіндіріңіз."][i];
 const feedbackLead=["Сопоставьте вывод с моделью: ","Compare the inference with the model: ","Тұжырымды модельмен салыстырыңыз: "][i];
 return {id:m13R28Id,moduleId:13,title:["Движения головы и глаз","Head and eye movements","Бас пен көз қозғалысы"][i],visualProfile:null,patient:["Виртуальный участник","Virtual participant","Виртуалды қатысушы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Lisberger, Miles & Zee (1984), PMID 6335171",href:"https://pubmed.ncbi.nlm.nih.gov/6335171/"}]},
 stages:rows.map((r):VirtualPatientStage=>{
  const id="vp-13-"+m13R28Id+"-"+r.key;
  return {id,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,
   options:r.options.map(o=>({id:id+"-"+o.key,text:o.text[i],response:o.detail[i],feedback:feedbackLead+o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]};
 })};
}
