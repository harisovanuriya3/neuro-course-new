import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m14R28Id = "thalamic-spindle-loop";
const rows = [
  {
    "key": "rhythm",
    "title": [
      "Узнать рисунок",
      "Recognize the pattern",
      "Үлгіні тану"
    ],
    "data": [
      "В модели видна короткая серия 12 Гц с ростом и спадом амплитуды.",
      "The model shows a short 12 Hz train that waxes and wanes.",
      "Модельде амплитудасы өсіп, кейін азаятын қысқа 12 Гц тізбек бар."
    ],
    "task": [
      "Как описать этот рисунок?",
      "How would you describe this pattern?",
      "Бұл үлгіні қалай сипаттайсыз?"
    ],
    "correct": 0,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Веретеноподобная серия.",
          "A spindle-like train.",
          "Ұршық тәрізді тізбек."
        ],
        "detail": [
          "Серия ограничена во времени, огибающая растёт и спадает.",
          "The train is brief with a waxing and waning envelope.",
          "Тізбек қысқа, амплитуда әуелі өседі, кейін азаяды."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Одиночный ответ.",
          "A single response.",
          "Жалғыз жауап."
        ],
        "detail": [
          "Несколько циклов исключают описание как одиночного ответа.",
          "Several cycles make this more than one response.",
          "Бірнеше цикл болғандықтан бұл жалғыз жауап емес."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Постоянный ритм.",
          "A continuous rhythm.",
          "Үздіксіз ырғақ."
        ],
        "detail": [
          "Отдельный пакет не равен непрерывному ритму.",
          "An isolated burst is not a continuous rhythm.",
          "Бөлек топтама үздіксіз ырғақ емес."
        ]
      }
    ]
  },
  {
    "key": "order",
    "title": [
      "Две дорожки",
      "Two traces",
      "Екі жазба"
    ],
    "data": [
      "Разряд ретикулярной клетки предшествует тормозному отклонению в релейной клетке.",
      "A reticular cell burst precedes an inhibitory deflection in the relay cell.",
      "Торлы ядро жасушасының разряды релелік жасушаның тежегіш ауытқуынан бұрын жүреді."
    ],
    "task": [
      "Какая связь согласуется с порядком?",
      "Which connection fits this order?",
      "Осы ретке қандай байланыс сай?"
    ],
    "correct": 1,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Ретикулярная клетка возбуждает релейную.",
          "The reticular cell excites the relay cell.",
          "Торлы ядро жасушасы релелік жасушаны қоздырады."
        ],
        "detail": [
          "После разряда видно тормозное, а не возбуждающее отклонение.",
          "The deflection after the burst is inhibitory, not excitatory.",
          "Разрядтан кейін қоздырушы емес, тежегіш ауытқу бар."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Ретикулярная клетка тормозит релейную.",
          "The reticular cell inhibits the relay cell.",
          "Торлы ядро жасушасы релелік жасушаны тежейді."
        ],
        "detail": [
          "Тормозное влияние соответствует модели связи.",
          "Inhibition fits the modeled connection.",
          "Тежеу модельдегі байланысқа сай."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Релейный ответ наступил первым.",
          "The relay response came first.",
          "Релелік жауап бірінші болды."
        ],
        "detail": [
          "Метки времени показывают обратное.",
          "The timestamps show the reverse.",
          "Уақыт белгілері керісінше көрсетеді."
        ]
      }
    ]
  },
  {
    "key": "rebound",
    "title": [
      "После торможения",
      "After inhibition",
      "Тежелуден кейін"
    ],
    "data": [
      "После гиперполяризации релейная клетка даёт пачку при её прекращении.",
      "The relay cell bursts when hyperpolarization ends.",
      "Гиперполяризация тоқтағанда релелік жасуша топталған импульс береді."
    ],
    "task": [
      "Что может объяснить пачку?",
      "What can explain the burst?",
      "Импульстер тобын не түсіндіре алады?"
    ],
    "correct": 2,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Непрерывное возбуждение во время торможения.",
          "Continuous firing during inhibition.",
          "Тежелу кезіндегі үздіксіз қозу."
        ],
        "detail": [
          "Пачка следует после торможения, а не во время него.",
          "The burst follows inhibition rather than occurring during it.",
          "Импульстер тобы тежелу кезінде емес, кейін пайда болады."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Повреждение клетки.",
          "Cell damage.",
          "Жасуша зақымы."
        ],
        "detail": [
          "Разметка показывает временную связь, а не повреждение.",
          "Timing shows a temporal relationship, not injury.",
          "Уақыт белгілері зақымды емес, уақыттық байланысты көрсетеді."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Посттормозное возвратное возбуждение.",
          "Post-inhibitory rebound.",
          "Тежелуден кейінгі қайта қозу."
        ],
        "detail": [
          "При гиперполяризации низкопороговые кальциевые каналы могут выйти из инактивации.",
          "Hyperpolarization can relieve inactivation of low-threshold calcium channels.",
          "Гиперполяризация төмен табалдырықты кальций арналарының инактивациясын жоя алады."
        ]
      }
    ]
  },
  {
    "key": "disconnect",
    "title": [
      "Разомкнуть модель",
      "Opening the modeled loop",
      "Модель тұзағын ашу"
    ],
    "data": [
      "При отключении ретикулярного входа пакеты пропали, но релейная клетка отвечает на внешний вход.",
      "With reticular input disabled, packets disappear but the relay cell still responds to external input.",
      "Торлы ядро кірісі өшірілгенде топтамалар жоғалды, бірақ релелік жасуша сыртқы кіріске жауап береді."
    ],
    "task": [
      "Что показывает это сравнение?",
      "What does this comparison establish?",
      "Бұл салыстыру нені көрсетеді?"
    ],
    "correct": 0,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Связь нужна для пакетов в данной модели.",
          "The connection is needed for packets in this model.",
          "Бұл модельде топтамаларға осы байланыс қажет."
        ],
        "detail": [
          "Утрата пакетов при сохранном ответе разделяет ритм и возбудимость.",
          "Losing packets while responses persist separates rhythmicity from excitability.",
          "Жауап сақталып, топтама жоғалуы ырғақ пен қозғыштықты ажыратады."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Релейная клетка полностью замолчала.",
          "The relay cell became entirely silent.",
          "Релелік жасуша мүлдем жауап бермейді."
        ],
        "detail": [
          "Внешний вход всё ещё вызывает ответ.",
          "External input still evokes a response.",
          "Сыртқы кіріс әлі жауап тудырады."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Кора не участвует ни в одном веретене.",
          "Cortex never participates in spindles.",
          "Қыртыс ешбір ұршыққа қатыспайды."
        ],
        "detail": [
          "Модель не исключает корковый вклад в реальном сне.",
          "The model does not exclude a cortical contribution in real sleep.",
          "Модель нақты ұйқыда қыртыс үлесін жоққа шығармайды."
        ]
      }
    ]
  },
  {
    "key": "restore",
    "title": [
      "Обратная проверка",
      "Restoration control",
      "Қайтару арқылы бақылау"
    ],
    "data": [
      "После возврата связи пакеты снова видны, внешний стимул не менялся.",
      "Packets return when the connection is restored; external input is unchanged.",
      "Байланыс қалпына келгенде топтамалар қайтты; сыртқы кіріс өзгерген жоқ."
    ],
    "task": [
      "Что усиливает этот контроль?",
      "What does this control strengthen?",
      "Бұл бақылау нені күшейтеді?"
    ],
    "correct": 2,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Связь с изменением внешнего сигнала.",
          "An explanation based on changed external input.",
          "Сыртқы сигнал өзгерісіне негізделген түсіндірме."
        ],
        "detail": [
          "Внешний вход не менялся.",
          "The external input was unchanged.",
          "Сыртқы кіріс өзгермеді."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Доказательство необратимости.",
          "Proof of irreversibility.",
          "Қайтымсыздықтың дәлелі."
        ],
        "detail": [
          "Эффект обратим в модели.",
          "The effect is reversible in the model.",
          "Модельдегі әсер қайтымды."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Связь пакетов с состоянием петли.",
          "A link between packets and loop state.",
          "Топтамалардың тұзақ күйімен байланысы."
        ],
        "detail": [
          "Возврат пакетов после восстановления связи поддерживает её роль.",
          "Restoring the connection brings packets back, supporting its role.",
          "Байланыс қайтарылғанда топтамалардың пайда болуы оның рөлін қолдайды."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Вывод без диагноза",
      "Conclusion without diagnosis",
      "Диагнозсыз қорытынды"
    ],
    "data": [
      "Наблюдения получены из модели, а не полисомнографии.",
      "These observations come from a model, not polysomnography.",
      "Бақылаулар полисомнографиядан емес, модельден алынған."
    ],
    "task": [
      "Что оправдано написать?",
      "What is justified in the report?",
      "Есепте нені жазуға негіз бар?"
    ],
    "correct": 1,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Эти метки диагностируют болезнь сна.",
          "These markers diagnose a sleep disorder.",
          "Бұл белгілер ұйқы ауруын анықтайды."
        ],
        "detail": [
          "Реальных клинических данных нет.",
          "There are no clinical data.",
          "Клиникалық дерек жоқ."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Модель демонстрирует вклад таламической петли в веретеноподобный ритм.",
          "The model illustrates a thalamic-loop contribution to spindle-like activity.",
          "Модель таламус тұзағының ұршық тәрізді ырғаққа үлесін көрсетеді."
        ],
        "detail": [
          "Это ограниченный механистический вывод, согласующийся с контрольными пробами.",
          "This bounded mechanistic inference fits the controls.",
          "Бұл шектеулі механизмдік тұжырым бақылау сынамаларына сай."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Точная стадия сна человека установлена.",
          "A person’s exact sleep stage is established.",
          "Адамның нақты ұйқы сатысы анықталды."
        ],
        "detail": [
          "Для стадирования нужны соответствующие физиологические записи человека.",
          "Human sleep staging requires appropriate physiological recordings.",
          "Адам ұйқысының сатысын анықтауға тиісті физиологиялық жазбалар керек."
        ]
      }
    ]
  }
];
export function m14R28(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["На экране учебные дорожки таламической сети.","The display shows simulated thalamic network traces.","Экранда таламус желісінің оқу жазбалары көрсетілген."][i];
 const bounds=["Учебная симуляция. Числа и дорожки вымышлены; клинических данных нет.","Teaching simulation. Numbers and traces are fictional; no clinical data are used.","Оқу симуляциясы. Сандар мен жазбалар ойдан шығарылған; клиникалық дерек жоқ."][i];
 const hint=["Сначала объясните ответ по наблюдениям.","Explain your choice from the observations first.","Алдымен таңдауыңызды бақылауларға сүйеніп түсіндіріңіз."][i];
 const feedbackLead=["Сопоставьте вывод с моделью: ","Compare the inference with the model: ","Тұжырымды модельмен салыстырыңыз: "][i];
 return {id:m14R28Id,moduleId:14,title:["Откуда берётся веретено?","Where does a spindle come from?","Ұйқы ұршығы қалай пайда болады?"][i],visualProfile:null,patient:["Виртуальный участник","Virtual participant","Виртуалды қатысушы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Steriade et al. (1985), PMID 4087044",href:"https://pubmed.ncbi.nlm.nih.gov/4087044/"}]},
 stages:rows.map((r):VirtualPatientStage=>{
  const id="vp-14-"+m14R28Id+"-"+r.key;
  return {id,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,
   options:r.options.map(o=>({id:id+"-"+o.key,text:o.text[i],response:o.detail[i],feedback:feedbackLead+o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]};
 })};
}
