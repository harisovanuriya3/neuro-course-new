import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m15R40Id = "cycle-and-central-signals";
const rows = [
  {
    "key": "history",
    "title": [
      "Изменение в анамнезе",
      "History change",
      "Анамнездегі өзгеріс"
    ],
    "data": [
      "В вымышленной карте цикл отсутствует три месяца после периода регулярных менструаций.",
      "The fictional chart records three months without periods after previously regular cycles.",
      "Ойдан шығарылған картада бұрын тұрақты циклдің үш айға тоқтағаны жазылған."
    ],
    "task": [
      "Как описать изменение?",
      "How should the change be described?",
      "Өзгерісті қалай сипаттаймыз?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Приобретённое прекращение ранее регулярного цикла.",
          "Acquired cessation of previously regular cycles.",
          "Бұрын тұрақты циклдің кейін тоқтауы."
        ],
        "detail": [
          "Ранее менструации были, поэтому это вторичный, а не первичный профиль.",
          "Prior periods make this a secondary rather than primary pattern.",
          "Бұрын етеккір болғандықтан бұл алғашқы емес, екіншілік үлгі."
        ]
      },
      {
        "text": [
          "Первичное отсутствие циклов с начала развития.",
          "Primary absence of menstrual cycles.",
          "Алғашқы дамудан бері циклдің болмауы."
        ],
        "detail": [
          "Предшествующий регулярный цикл противоречит первичному отсутствию.",
          "Prior regular cycles rule out primary absence in this story.",
          "Бұрын тұрақты цикл болғаны алғашқы болмауға қайшы."
        ]
      },
      {
        "text": [
          "Доказанная недостаточность яичников.",
          "Proven ovarian insufficiency.",
          "Аналық без жеткіліксіздігі дәлелденген."
        ],
        "detail": [
          "Изменение цикла само по себе не локализует причину.",
          "A cycle change alone does not localize the cause.",
          "Цикл өзгерісі өздігінен себеп орнын анықтамайды."
        ]
      }
    ]
  },
  {
    "key": "labs",
    "title": [
      "Сигналы оси",
      "Axis signals",
      "Ось сигналдары"
    ],
    "data": [
      "В учебной записи беременность не выявлена; эстрадиол снижён, а ФСГ не повышен.",
      "In the teaching chart, pregnancy is not detected; estradiol is low and FSH is not raised.",
      "Оқу картасында жүктілік анықталмаған; эстрадиол төмен, ал ФСГ жоғары емес."
    ],
    "task": [
      "Какой рисунок лучше согласуется с этой парой?",
      "Which pattern is more consistent with this pair?",
      "Бұл жұпқа қай үлгі көбірек сай?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Явное компенсаторное повышение ФСГ.",
          "A clear compensatory FSH rise.",
          "ФСГ-ның айқын компенсаторлық жоғарылауы."
        ],
        "detail": [
          "Такого повышения ФСГ в учебной записи нет.",
          "That FSH rise is not present in the teaching chart.",
          "Оқу картасында ФСГ-ның мұндай жоғарылауы жоқ."
        ]
      },
      {
        "text": [
          "Недостаточный центральный сигнал как рабочая гипотеза.",
          "Reduced central drive as a working hypothesis.",
          "Әлсіз орталық сигнал — жұмыс болжамы."
        ],
        "detail": [
          "Слабый ответ гонадотропина при низком эстрадиоле больше согласуется с центральным вкладом.",
          "Low estradiol with no gonadotropin rise is more consistent with central contribution.",
          "Эстрадиол төмендеп, гонадотропин өспеуі орталық үлеске көбірек сай."
        ]
      },
      {
        "text": [
          "Избыточное образование эстрадиола.",
          "Excess estradiol production.",
          "Эстрадиолдың шамадан тыс түзілуі."
        ],
        "detail": [
          "Измеренный эстрадиол снижен, а не повышен.",
          "Measured estradiol is low, not high.",
          "Өлшенген эстрадиол жоғары емес, төмен."
        ]
      }
    ]
  },
  {
    "key": "context",
    "title": [
      "Нагрузка и питание",
      "Activity and intake",
      "Жүктеме мен тамақтану"
    ],
    "data": [
      "В её дневнике рост тренировок совпал с нерегулярными приёмами пищи; масса тела почти не менялась.",
      "Her diary shows increased training alongside irregular meals, with little change in body weight.",
      "Күнделікте жаттығу көбейіп, тамақтану ретсіз болған; дене массасы аз өзгерген."
    ],
    "task": [
      "Исключает ли стабильная масса изменение доступности энергии?",
      "Does stable weight exclude altered energy availability?",
      "Тұрақты масса энергия қолжетімділігінің өзгеруін жоққа шығара ма?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Да, масса полностью измеряет доступную энергию.",
          "Yes, weight fully measures available energy.",
          "Иә, масса қолжетімді энергияны толық өлшейді."
        ],
        "detail": [
          "Стабильная масса не является прямой мерой доступной энергии.",
          "Stable weight is not a direct measure of energy availability.",
          "Тұрақты масса энергия қолжетімділігінің тікелей өлшемі емес."
        ]
      },
      {
        "text": [
          "Да, потому что регулярность пищи не связана с поступлением энергии.",
          "Yes, because meal timing has no relationship to energy intake.",
          "Иә, тамақтану реті энергия түсуіне қатыссыз."
        ],
        "detail": [
          "Дневник показывает изменение условий питания, но не даёт точной оценки поступления.",
          "The diary documents altered eating patterns without precisely quantifying intake.",
          "Күнделік тамақтану өзгерісін көрсетеді, бірақ түскен энергияны дәл өлшемейді."
        ]
      },
      {
        "text": [
          "Нет; нужно рассматривать поступление и расход вместе.",
          "No; intake and expenditure must be considered together.",
          "Жоқ, энергия түсуі мен шығынын бірге қарау қажет."
        ],
        "detail": [
          "Энергия, доступная для других функций, зависит от разницы поступления и затрат.",
          "Energy available for other functions depends on intake relative to demand.",
          "Басқа қызметтерге қолжетімді энергия түсім мен шығын арақатынасына тәуелді."
        ]
      }
    ]
  },
  {
    "key": "pulses",
    "title": [
      "Динамика сигнала",
      "Signal dynamics",
      "Сигнал динамикасы"
    ],
    "data": [
      "Одиночный результат ЛГ в учебной карте низко-нормальный; временной ряд не получен.",
      "The chart shows a single low-normal LH result; no time series was collected.",
      "Картада бір реттік ЛГ төмен қалыпты; уақыттық қатар алынбаған."
    ],
    "task": [
      "Чего один результат не измеряет?",
      "What does one result not measure?",
      "Бір нәтиже нені өлшемейді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Частоту импульсов.",
          "Pulse frequency.",
          "Импульс жиілігін."
        ],
        "detail": [
          "Импульсность требует временной информации, одной точки недостаточно.",
          "Pulsatility requires time information, which one value cannot provide.",
          "Импульстік ырғаққа уақыттық дерек керек, жалғыз мән жеткіліксіз."
        ]
      },
      {
        "text": [
          "Концентрацию в момент взятия.",
          "Concentration at the sampling time.",
          "Өлшеу сәтіндегі концентрацияны."
        ],
        "detail": [
          "Одиночное измерение оценивает именно концентрацию в один момент.",
          "A single value reports concentration at one time.",
          "Бір мән бір сәттегі концентрацияны көрсетеді."
        ]
      },
      {
        "text": [
          "То, что ЛГ в карте присутствует.",
          "Whether an LH result is in the chart.",
          "Картада ЛГ нәтижесінің болуын."
        ],
        "detail": [
          "Факт измерения есть, но динамика не установлена.",
          "The result exists, but the dynamics are not established.",
          "Нәтиже бар, бірақ динамика анықталмаған."
        ]
      }
    ]
  },
  {
    "key": "rival",
    "title": [
      "Другие причины",
      "Other explanations",
      "Басқа түсіндірмелер"
    ],
    "data": [
      "В этой учебной карте тиреотропная функция и пролактин не выходят за указанные лабораторные интервалы.",
      "Thyroid-related results and prolactin are within the stated reference ranges in this fictional chart.",
      "Оқу картасында қалқанша безге қатысты нәтижелер мен пролактин көрсетілген зертханалық ауқымда."
    ],
    "task": [
      "Что это добавляет?",
      "What does this add?",
      "Бұл не қосады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Подтверждает единственную причину.",
          "It confirms one unique cause.",
          "Ол жалғыз себепті растайды."
        ],
        "detail": [
          "Нормальные значения не исключают все остальные причины нарушения цикла.",
          "Normal values do not exclude every other cause.",
          "Қалыпты мәндер цикл бұзылысының барлық басқа себебін жоққа шығармайды."
        ]
      },
      {
        "text": [
          "Ослабляет некоторые альтернативы, но не доказывает функциональный механизм.",
          "It weakens some alternatives without proving a functional mechanism.",
          "Кей баламаны әлсіретеді, бірақ қызметтік механизмді дәлелдемейді."
        ],
        "detail": [
          "Результаты не поддерживают явную гиперпролактинемию или выраженное тиреоидное отклонение в модели.",
          "The results do not support apparent hyperprolactinemia or a marked thyroid abnormality in the model.",
          "Деректер модельде айқын гиперпролактинемияны не қалқанша без ауытқуын қолдамайды."
        ]
      },
      {
        "text": [
          "Не связано с оценкой эндокринной оси.",
          "It is unrelated to endocrine assessment.",
          "Бұл эндокриндік бағалауға қатыссыз."
        ],
        "detail": [
          "Эти сигналы входят в сравнение возможных эндокринных объяснений.",
          "These signals inform comparison of endocrine explanations.",
          "Бұл сигналдар ықтимал эндокриндік түсіндірмелерді салыстыруға көмектеседі."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Формулировка вывода",
      "Bounded conclusion",
      "Шектеулі қорытынды"
    ],
    "data": [
      "В вымышленном случае представлены жалоба, анамнез и ограниченные лабораторные данные.",
      "The fictional case gives symptoms, history, and limited laboratory findings.",
      "Ойдан шығарылған жағдайда шағым, анамнез және шектеулі зертхана дерегі берілген."
    ],
    "task": [
      "Какой вывод корректен?",
      "Which conclusion is justified?",
      "Қандай қорытынды негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Универсальный порог нагрузки установлен.",
          "A universal exercise threshold is established.",
          "Жүктеменің әмбебап шегі анықталды."
        ],
        "detail": [
          "В исследовании и в сценарии нельзя переносить групповые условия на индивидуальный порог.",
          "Group research conditions do not establish an individual threshold.",
          "Топтық зерттеу жағдайлары жеке шекті анықтамайды."
        ]
      },
      {
        "text": [
          "Один результат доказал подавление импульсов ГнРГ.",
          "One result proved suppression of GnRH pulses.",
          "Бір нәтиже ГнРГ импульстері басылғанын дәлелдеді."
        ],
        "detail": [
          "Динамику ГнРГ в примере непосредственно не измеряли.",
          "GnRH dynamics were not directly measured in the example.",
          "Мысалда ГнРГ динамикасы тікелей өлшенбеген."
        ]
      },
      {
        "text": [
          "Гипотеза центрального вклада согласуется с данными, но не доказана.",
          "A central contribution fits the observations but is not proven.",
          "Орталық үлес дерекке сай, бірақ дәлелденбеген."
        ],
        "detail": [
          "Сопоставление истории с гормональной парой поддерживает ограниченную интерпретацию.",
          "History and hormone pattern together support a bounded inference.",
          "Анамнез бен гормон үлгісі шектеулі түсіндірмені қолдайды."
        ]
      }
    ]
  }
];
export function m15R40(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациентку беспокоит исчезновение ранее регулярных менструаций. За несколько месяцев до этого нагрузка выросла, а приёмы пищи стали менее регулярными.","The patient is concerned that previously regular periods have stopped. In the preceding months training increased and meals became irregular.","Пациентті бұрын тұрақты етеккірдің тоқтауы мазалайды. Алдыңғы айларда жаттығу көбейіп, тамақтану ретсіз болған."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m15R40Id;
 return {id,moduleId:15,title:["Изменение цикла","A changing cycle","Етеккір циклінің өзгеруі"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Loucks & Thuma (2003). Luteinizing hormone pulsatility is disrupted at a threshold of energy availability. PMID 12519869",href:"https://pubmed.ncbi.nlm.nih.gov/12519869/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-15-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
