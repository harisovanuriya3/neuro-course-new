import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m17R31Id = "social-rating-input";
const rows = [
  {
    "key": "portrait",
    "title": [
      "Первый способ",
      "First format",
      "Бірінші тәсіл"
    ],
    "data": [
      "Для условных портретов модель A даёт более положительные оценки, чем модель B.",
      "For synthetic portraits, model A gives more positive ratings than model B.",
      "Шартты портреттерге A моделі B моделінен жағымдырақ баға береді."
    ],
    "task": [
      "Что измерено?",
      "What was measured?",
      "Не өлшенді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Различие субъективных оценок.",
          "A difference in subjective ratings.",
          "Субъективті бағалар айырмасы."
        ],
        "detail": [
          "Оценки отражают реакцию модели на изображение.",
          "Ratings reflect the model’s response to the image.",
          "Баға модельдің суретке жауабын көрсетеді."
        ]
      },
      {
        "text": [
          "Истинный характер персонажей.",
          "The characters’ true personalities.",
          "Кейіпкерлердің нақты мінезі."
        ],
        "detail": [
          "У вымышленных портретов нет проверяемого характера.",
          "The fictional portraits have no verified personalities.",
          "Ойдан шығарылған портреттердің тексерілетін мінезі жоқ."
        ]
      },
      {
        "text": [
          "Качество зрения.",
          "Visual acuity.",
          "Көру жітілігі."
        ],
        "detail": [
          "Зрительную остроту эта задача не измеряет.",
          "The task does not measure visual acuity.",
          "Тапсырма көру жітілігін өлшемейді."
        ]
      }
    ]
  },
  {
    "key": "text",
    "title": [
      "Второй способ",
      "Second format",
      "Екінші тәсіл"
    ],
    "data": [
      "При словесных описаниях оценки моделей сходны.",
      "For verbal descriptions, ratings from the two models are similar.",
      "Сөздік сипаттамада екі модельдің бағалары ұқсас."
    ],
    "task": [
      "Какой вывод поддержан?",
      "What inference is supported?",
      "Қай тұжырым қолдау табады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Различие одинаково для всех входов.",
          "The difference is equal across inputs.",
          "Айырма барлық кірісте бірдей."
        ],
        "detail": [
          "Портреты разделили модели; текстовые ответы сходны.",
          "Portrait ratings diverged; text ratings were similar.",
          "Портрет бағалары ажырады; мәтін бағалары ұқсас."
        ]
      },
      {
        "text": [
          "Различие зависит от формата подсказки.",
          "The difference depends on cue format.",
          "Айырма белгі тәсіліне тәуелді."
        ],
        "detail": [
          "Сходные текстовые оценки ослабляют гипотезу общего повышения всех оценок.",
          "Similar text ratings argue against a universal increase in ratings.",
          "Ұқсас мәтін бағалары барлық бағаның жалпы өсуі туралы болжамды әлсіретеді."
        ]
      },
      {
        "text": [
          "Оценки по словам отсутствуют.",
          "No ratings were made from words.",
          "Сөздер бойынша баға берілмеді."
        ],
        "detail": [
          "Для словесных описаний оценки были получены.",
          "Ratings were obtained for verbal descriptions.",
          "Сөздік сипаттамаларға баға берілген."
        ]
      }
    ]
  },
  {
    "key": "match",
    "title": [
      "Распознать изображение",
      "Recognize the image",
      "Суретті тану"
    ],
    "data": [
      "Обе модели одинаково успешно сопоставляют одинаковые условные портреты.",
      "Both models match identical synthetic portraits equally well.",
      "Екі модель бірдей шартты портреттерді бірдей жақсы сәйкестендіреді."
    ],
    "task": [
      "Что даёт эта проба?",
      "What does this control add?",
      "Бұл бақылау не қосады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Она доказывает правдивость оценок.",
          "It proves the ratings are true.",
          "Бағалардың шынайылығын дәлелдейді."
        ],
        "detail": [
          "Совпадение портретов не проверяет объективную правильность впечатления.",
          "Matching portraits does not verify subjective impressions.",
          "Портретті сәйкестендіру субъективті әсердің дұрыстығын тексермейді."
        ]
      },
      {
        "text": [
          "Она исключает абсолютно все зрительные отличия.",
          "It rules out every visual difference.",
          "Ол көрудегі барлық айырманы жоққа шығарады."
        ],
        "detail": [
          "Одна проверка не охватывает все этапы зрительной обработки.",
          "One control does not test every stage of visual processing.",
          "Бір бақылау көру өңдеуінің барлық кезеңін қамтымайды."
        ]
      },
      {
        "text": [
          "Она отделяет простое сопоставление от оценки впечатления.",
          "It separates basic matching from impression rating.",
          "Ол қарапайым сәйкестендіруді әсерді бағалаудан ажыратады."
        ],
        "detail": [
          "Модель может различать образы, но иначе связывать их с оценочной значимостью.",
          "A model may discriminate images but associate them with different evaluative significance.",
          "Модель бейнелерді ажыратып, олардың бағалық маңызын басқаша байланыстыра алады."
        ]
      }
    ]
  },
  {
    "key": "range",
    "title": [
      "Часть шкалы",
      "Part of the scale",
      "Шкаланың бөлігі"
    ],
    "data": [
      "Наиболее различаются оценки портретов из нижней части модельной шкалы B.",
      "Differences are largest for portraits at the lower end of model B’s rating scale.",
      "Ең үлкен айырма B моделінің шкаласының төменгі жағындағы портреттерде байқалады."
    ],
    "task": [
      "Одинаков ли эффект на всей шкале?",
      "Is the effect uniform across the scale?",
      "Әсер бүкіл шкалада бірдей ме?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Нет, различие зависит от участка шкалы.",
          "No, the difference varies across the scale.",
          "Жоқ, айырма шкала бөлігіне тәуелді."
        ],
        "detail": [
          "Разница наиболее выражена для низко оценённых в контрольной модели изображений.",
          "The disparity is strongest for images rated low by the comparison model.",
          "Айырма салыстыру моделі төмен бағалаған суреттерде айқынырақ."
        ]
      },
      {
        "text": [
          "Да, сдвиг одинаков для всех портретов.",
          "Yes, the shift is equal for all portraits.",
          "Иә, барлық портретте ығысу бірдей."
        ],
        "detail": [
          "Данные прямо выделяют один участок шкалы.",
          "The data single out one region of the scale.",
          "Деректер шкаланың бір бөлігін ерекше көрсетеді."
        ]
      },
      {
        "text": [
          "Нижние оценки отсутствуют.",
          "There are no low ratings.",
          "Төмен бағалар жоқ."
        ],
        "detail": [
          "Шкала B содержит низкие оценки, по ним и выполнено сравнение.",
          "Model B has low ratings that define this comparison.",
          "B моделінде салыстыруға алынған төмен бағалар бар."
        ]
      }
    ]
  },
  {
    "key": "mechanism",
    "title": [
      "Связать уровни",
      "Link processing levels",
      "Деңгейлерді байланыстыру"
    ],
    "data": [
      "Модель не меняет сопоставление портретов, но изменяет их оценку.",
      "The model leaves portrait matching unchanged but alters ratings.",
      "Модель портрет сәйкестігін өзгертпей, бағасын өзгертеді."
    ],
    "task": [
      "Какой уровень меняется в модели?",
      "Which level changes in the model?",
      "Модельде қай деңгей өзгереді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Только наличие зрительного входа.",
          "Only whether visual input exists.",
          "Тек көру кірісінің болуы."
        ],
        "detail": [
          "Зрительный вход доступен в задаче сопоставления.",
          "Visual input is available for matching.",
          "Сәйкестендіруге көру кірісі қолжетімді."
        ]
      },
      {
        "text": [
          "Связывание зрительной подсказки с оценочной значимостью.",
          "Linking visual cues with evaluative significance.",
          "Көру белгісін бағалық маңызбен байланыстыру."
        ],
        "detail": [
          "Эта интерпретация отличает узнавание образа от его оценки в сети.",
          "This interpretation separates image recognition from appraisal in a network.",
          "Бұл түсіндірме бейнені тануды желідегі бағалаудан ажыратады."
        ]
      },
      {
        "text": [
          "Общая способность понять любые слова.",
          "The general ability to understand words.",
          "Кез келген сөзді түсінудің жалпы қабілеті."
        ],
        "detail": [
          "Изменения текстовых оценок в модели не обнаружены.",
          "Text ratings did not differ in the model.",
          "Модельде мәтін бағасының айырмасы табылмады."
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
      "Персонажи и оценки вымышлены; реальных людей не оценивали.",
      "Characters and ratings are fictional; no real people were assessed.",
      "Кейіпкерлер мен бағалар ойдан шығарылған; нақты адамдар бағаланбаған."
    ],
    "task": [
      "Какой вывод допустим?",
      "Which conclusion is justified?",
      "Қандай қорытынды негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Внешность позволяет узнать характер человека.",
          "Appearance reveals a person’s character.",
          "Сыртқы келбет адамның мінезін анықтайды."
        ],
        "detail": [
          "Оценки впечатления не измеряют личные качества.",
          "Impression ratings do not measure personal traits.",
          "Әсер бағасы жеке қасиеттерді өлшемейді."
        ]
      },
      {
        "text": [
          "Миндалина одна выполняет все социальные оценки.",
          "The amygdala alone performs all social evaluations.",
          "Барлық әлеуметтік бағалауды тек амигдала орындайды."
        ],
        "detail": [
          "Исследование и модель не доказывают работу изолированного центра.",
          "Neither the study nor the simulation proves an isolated center.",
          "Зерттеу де, модель де жеке орталықтың жұмысын дәлелдемейді."
        ]
      },
      {
        "text": [
          "Оценочная реакция может изменяться избирательно для типа подсказки.",
          "Evaluative responses may change selectively for a cue type.",
          "Бағалық жауап белгі түріне қарай таңдамалы өзгеруі мүмкін."
        ],
        "detail": [
          "Вывод ограничен различием между визуальным и словесным входом в этой задаче.",
          "The inference is limited to this visual-versus-verbal task contrast.",
          "Қорытынды осы тапсырмадағы көрнекі және сөздік кіріс айырмасымен шектеледі."
        ]
      }
    ]
  }
];
export function m17R31(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Тренажёр сравнивает оценки условных персонажей по двум видам подсказок.","The simulator compares ratings of fictional characters from two cue types.","Симулятор ойдан шығарылған кейіпкерлерді екі түрлі белгі бойынша бағалауды салыстырады."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m17R31Id;
 return {id,moduleId:17,title:["Два источника впечатления","Two sources of an impression","Әсердің екі көзі"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Adolphs, Tranel & Damasio (1998). The human amygdala in social judgment. PMID 9624002",href:"https://pubmed.ncbi.nlm.nih.gov/9624002/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-17-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
