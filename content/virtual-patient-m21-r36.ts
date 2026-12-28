import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m21R36Id = "odor-quality-change";
const rows = [
  {
    "key": "history",
    "title": [
      "Рассказ пациента",
      "Patient history",
      "Пациент анамнезі"
    ],
    "data": [
      "Кофе пахнет неприятно при наличии источника; в пустой комнате такой запах пациент не отмечает.",
      "Coffee smells unpleasant when present; the patient does not report this odor in an empty room.",
      "Кофе барда иісі жағымсыз; бос бөлмеде пациент мұндай иісті байқамайды."
    ],
    "task": [
      "Что отличает жалобу от запаха без источника?",
      "What distinguishes this from an odor without a stimulus?",
      "Бұл шағымды көзсіз иістен не ажыратады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Изменение связано с присутствием кофе.",
          "The change is linked to coffee being present.",
          "Өзгеріс кофенің болуына байланысты."
        ],
        "detail": [
          "Искажение возникает при стимуле, что согласуется с паросмией.",
          "The distortion is stimulus-linked, consistent with parosmia.",
          "Бұрмалану стимул болғанда туады, бұл паросмияға сай."
        ]
      },
      {
        "text": [
          "Запах возникает без источника.",
          "The smell occurs without a source.",
          "Иіс көзсіз пайда болады."
        ],
        "detail": [
          "В истории нет запаха в пустой комнате.",
          "The history does not describe an odor in the empty room.",
          "Анамнезде бос бөлмеде иіс сезілмейді."
        ]
      },
      {
        "text": [
          "Кофе вовсе не обнаруживается.",
          "Coffee is not detected at all.",
          "Кофе мүлде сезілмейді."
        ],
        "detail": [
          "Пациент замечает кофе, но качество запаха изменилось.",
          "The patient detects coffee, but its odor quality has changed.",
          "Пациент кофені сезеді, бірақ иіс сапасы өзгерген."
        ]
      }
    ]
  },
  {
    "key": "pattern",
    "title": [
      "Сравнение запахов",
      "Comparing odors",
      "Иістерді салыстыру"
    ],
    "data": [
      "Аромат кофе изменён, а запах апельсиновой кожуры воспринимается привычно.",
      "Coffee smells altered while orange peel smells familiar.",
      "Кофе иісі өзгерген, ал апельсин қабығының иісі таныс күйінде."
    ],
    "task": [
      "Какова специфичность жалобы?",
      "How specific is the disturbance?",
      "Шағым қаншалықты таңдамалы?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Все запахи исчезли.",
          "All odors are absent.",
          "Барлық иіс жоғалған."
        ],
        "detail": [
          "Оба источника обнаружены, но описаны по-разному.",
          "Both sources are detected but described differently.",
          "Екі көз де сезілген, бірақ әртүрлі сипатталған."
        ]
      },
      {
        "text": [
          "Изменение зависит от источника.",
          "The distortion depends on the source.",
          "Бұрмалану көзге тәуелді."
        ],
        "detail": [
          "Избирательность согласуется с необычной обработкой части компонентов запаха.",
          "Selectivity fits altered perception of some odor components.",
          "Таңдамалылық иістің кей құрамдастарының өзгеріп қабылдануына сай."
        ]
      },
      {
        "text": [
          "Цитрусовые тоже воспринимаются искажённо.",
          "Citrus also smells distorted.",
          "Цитрус иісі де бұрмаланған."
        ],
        "detail": [
          "В этой истории апельсиновая кожура пахнет привычно.",
          "Orange peel smells normal in this history.",
          "Бұл анамнезде апельсин қабығы таныс иістенеді."
        ]
      }
    ]
  },
  {
    "key": "taste",
    "title": [
      "Вкус отдельно",
      "Taste separately",
      "Дәмді бөлек бағалау"
    ],
    "data": [
      "В учебной карте сладкое и солёное распознаются, но аромат кофе остаётся искажённым.",
      "In the teaching chart, sweet and salty tastes are recognized, but coffee aroma remains distorted.",
      "Оқу картасында тәтті мен тұзды ажырату сақталған, бірақ кофе хош иісі бұрмаланған."
    ],
    "task": [
      "Какая гипотеза лучше подходит?",
      "Which hypothesis better fits?",
      "Қай болжам көбірек сәйкеседі?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Полная потеря вкуса.",
          "Complete loss of taste.",
          "Дәмнің толық жоғалуы."
        ],
        "detail": [
          "Сладкое и солёное узнаются в модели.",
          "Sweet and salty are identified in the model.",
          "Модельде тәтті мен тұзды ажыратылады."
        ]
      },
      {
        "text": [
          "Утрата всех обонятельных сигналов.",
          "Loss of all olfactory signals.",
          "Барлық иіс сигналдарының жоғалуы."
        ],
        "detail": [
          "Апельсиновый запах воспринимается привычно.",
          "Orange peel odor is perceived as familiar.",
          "Апельсин иісі таныс болып қабылданады."
        ]
      },
      {
        "text": [
          "Искажение качества запаха при сохранном распознавании проверенных вкусов.",
          "Altered odor quality with preserved identification of the tested tastes.",
          "Тексерілген дәмдер сақталып, иіс сапасының бұрмалануы."
        ],
        "detail": [
          "Вкус и обоняние вносят разные вклады в ощущение пищи.",
          "Taste and smell contribute differently to food perception.",
          "Дәм мен иіс тағамды сезуге әртүрлі үлес қосады."
        ]
      }
    ]
  },
  {
    "key": "intensity",
    "title": [
      "Сила или качество",
      "Intensity or quality",
      "Күші ме, сапасы ма?"
    ],
    "data": [
      "В учебной карточке слабый запах кофе обнаруживается, но описывается не как обычный кофе.",
      "In the teaching chart, a weak coffee odor is detected but does not smell like ordinary coffee.",
      "Оқу картасында әлсіз кофе иісі сезіледі, бірақ әдеттегі кофе ретінде сипатталмайды."
    ],
    "task": [
      "Какое различие важно?",
      "Which distinction matters?",
      "Қай айырма маңызды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Обнаружение не равнозначно нормальному качеству.",
          "Detection is not normal odor quality.",
          "Иісті байқау оның қалыпты сапасына тең емес."
        ],
        "detail": [
          "Наличие сигнала можно отметить, даже если его качество изменено.",
          "A signal can be detected despite altered quality.",
          "Иіс сапасы өзгерсе де, оны сезуге болады."
        ]
      },
      {
        "text": [
          "Любой обнаруживаемый запах нормален.",
          "Any detectable odor smells normal.",
          "Сезілетін кез келген иіс қалыпты."
        ],
        "detail": [
          "Пациент обнаружил запах, но не описал его как привычный.",
          "The patient detected the odor but did not describe it as familiar.",
          "Пациент иісті сезді, бірақ оны таныс деп сипаттамады."
        ]
      },
      {
        "text": [
          "Искажённый запах всегда означает высокий порог.",
          "Distortion always means a high detection threshold.",
          "Иіс бұрмаланса, табалдырық әрдайым жоғары."
        ],
        "detail": [
          "Одна проба не измеряет порог обнаружения.",
          "One observation does not measure a detection threshold.",
          "Бір бақылау сезу табалдырығын өлшемейді."
        ]
      }
    ]
  },
  {
    "key": "rival",
    "title": [
      "Другое объяснение",
      "Alternative explanation",
      "Балама түсіндірме"
    ],
    "data": [
      "Изменение повторяется с разными порциями кофе, тогда как другой знакомый запах остаётся обычным.",
      "The change recurs with different servings of coffee while another familiar odor stays ordinary.",
      "Өзгеріс әртүрлі құйылған кофеде қайталанады, ал басқа таныс иіс әдеттегідей қалады."
    ],
    "task": [
      "Какая версия ослаблена?",
      "Which explanation is weakened?",
      "Қай түсіндірме әлсірейді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Избирательное искажение запаха.",
          "Selective odor distortion.",
          "Иістің таңдамалы бұрмалануы."
        ],
        "detail": [
          "Повторяемость именно для кофе поддерживает избирательное искажение.",
          "Recurrence with coffee supports selective distortion.",
          "Тек кофемен қайталану таңдамалы бұрмалануды қолдайды."
        ]
      },
      {
        "text": [
          "Одна случайно испорченная порция.",
          "One accidentally spoiled serving.",
          "Кездейсоқ бұзылған бір кесе."
        ],
        "detail": [
          "Та же жалоба при разных порциях ослабляет объяснение одним продуктом с дефектом.",
          "The same complaint across servings weakens a one-off product explanation.",
          "Әртүрлі кеседе шағымның қайталануы бір бұзылған өнім түсіндірмесін әлсіретеді."
        ]
      },
      {
        "text": [
          "Зависимость от присутствия источника.",
          "Dependence on the source being present.",
          "Көздің болуына тәуелділік."
        ],
        "detail": [
          "Качество изменяется при предъявлении источника.",
          "Quality changes when the source is present.",
          "Иіс сапасы көзі барда өзгереді."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Итог",
      "Conclusion",
      "Қорытынды"
    ],
    "data": [
      "Анамнез и результаты учебных проб вымышлены.",
      "The history and teaching findings are fictional.",
      "Анамнез бен оқу нәтижелері ойдан шығарылған."
    ],
    "task": [
      "Чего не устанавливает этот пример?",
      "What does this example not establish?",
      "Бұл мысал нені анықтамайды?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Условного различия между вкусом и запахом.",
          "The modeled taste–odor distinction.",
          "Дәм мен иістің модельдік айырмасын."
        ],
        "detail": [
          "В примере эти модальности оценены отдельно.",
          "The example considers these modalities separately.",
          "Мысалда бұл модальдықтар бөлек қаралған."
        ]
      },
      {
        "text": [
          "Сохранности обнаружения запаха в описанной пробе.",
          "Preserved detection in the described probe.",
          "Сипатталған сынамада иісті байқаудың сақталуын."
        ],
        "detail": [
          "Запах обнаруживается, хотя его качество изменено.",
          "The odor is detected despite altered quality.",
          "Иіс сапасы өзгерсе де сезілген."
        ]
      },
      {
        "text": [
          "Точной локализации причины искажения.",
          "The exact site of the cause of distortion.",
          "Бұрмалану себебінің нақты орнын."
        ],
        "detail": [
          "Клинический рисунок не отличает с уверенностью рецепторные и центральные вклады.",
          "The pattern does not reliably partition receptor and central contributions.",
          "Клиникалық үлгі рецепторлық және орталық үлестерді сенімді ажыратпайды."
        ]
      }
    ]
  }
];
export function m21R36(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациента беспокоит, что после недавней респираторной инфекции привычные запахи вернулись, но кофе теперь пахнет иначе.","The patient is concerned that familiar smells returned after a recent respiratory illness, but coffee now smells different.","Пациентті жақындағы тыныс жолы ауруынан кейін иістер қайта сезілгенімен, кофенің иісі өзгергені мазалайды."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m21R36Id;
 return {id,moduleId:21,title:["Изменение привычных запахов","A change in familiar smells","Таныс иістердің өзгеруі"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Parker et al. (2022). Insights into the molecular triggers of parosmia. PMID 35647609",href:"https://pubmed.ncbi.nlm.nih.gov/35647609/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-21-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
