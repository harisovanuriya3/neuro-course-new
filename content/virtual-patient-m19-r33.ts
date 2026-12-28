import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m19R33Id = "brush-surround-response";
const rows = [
  {
    "key": "before",
    "title": [
      "Исходная проба",
      "Baseline probe",
      "Бастапқы сынама"
    ],
    "data": [
      "Лёгкое касание до изменения параметров не вызывает боли ни в одной зоне.",
      "Before the parameter change, light touch is not painful in either zone.",
      "Параметр өзгермей тұрып жеңіл жанасу еш аймақта ауыртпайды."
    ],
    "task": [
      "Что фиксирует исходная проба?",
      "What does baseline establish?",
      "Бастапқы сынама нені анықтайды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Исходное качество ощущения.",
          "Baseline sensation quality.",
          "Бастапқы сезім сапасын."
        ],
        "detail": [
          "Касание ощущается, но не болит.",
          "Touch is detected but not painful.",
          "Жанасу сезіледі, бірақ ауыртпайды."
        ]
      },
      {
        "text": [
          "Исходную мышечную силу.",
          "Baseline muscle strength.",
          "Бастапқы бұлшықет күшін."
        ],
        "detail": [
          "Касание не является измерением силы.",
          "Touch is not a measure of strength.",
          "Жанасу күш өлшемі емес."
        ]
      },
      {
        "text": [
          "Размер поражения.",
          "Lesion size.",
          "Зақым көлемін."
        ],
        "detail": [
          "Сенсорный ответ не измеряет структурную границу.",
          "A sensory response does not measure a structural boundary.",
          "Сезімдік жауап құрылымдық шекараны өлшемейді."
        ]
      }
    ]
  },
  {
    "key": "surround",
    "title": [
      "Ответ после изменения",
      "Response after the change",
      "Өзгерістен кейінгі жауап"
    ],
    "data": [
      "То же лёгкое касание в соседней зоне теперь вызывает модельный сигнал боли.",
      "The same light touch in the neighboring zone now evokes simulated pain.",
      "Көрші аймақтағы сол жеңіл жанасу енді модельдік ауырсыну тудырады."
    ],
    "task": [
      "Как назвать новое качество?",
      "What is this change called?",
      "Жаңа сезім қалай аталады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Исчезновение чувствительности.",
          "Loss of sensation.",
          "Сезімнің жоғалуы."
        ],
        "detail": [
          "Сигнал появился, а не исчез.",
          "A pain signal appeared rather than disappeared.",
          "Сигнал жоғалмай, жаңа ауырсыну пайда болды."
        ]
      },
      {
        "text": [
          "Аллодиния в модели.",
          "Modeled allodynia.",
          "Модельдік аллодиния."
        ],
        "detail": [
          "Обычно неболезненное касание стало болезненным.",
          "Normally nonpainful touch became painful.",
          "Әдетте ауыртпайтын жанасу ауырсыну тудырды."
        ]
      },
      {
        "text": [
          "Слабость мышцы.",
          "Muscle weakness.",
          "Бұлшықет әлсіздігі."
        ],
        "detail": [
          "В этой пробе не измеряется двигательная функция.",
          "Motor function is not measured in this task.",
          "Бұл сынамада қимыл қызметі өлшенбейді."
        ]
      }
    ]
  },
  {
    "key": "input",
    "title": [
      "Механический вход",
      "Mechanical input",
      "Механикалық кіріс"
    ],
    "data": [
      "Механорецепторный вход в симуляции одинаков до и после изменения параметра обработки.",
      "Simulated mechanoreceptive input is unchanged across the processing parameter change.",
      "Өңдеу параметрі өзгерсе де, модельдегі механорецепторлық кіріс бірдей."
    ],
    "task": [
      "Что изменилось в модели?",
      "What changed in the model?",
      "Модельде не өзгерді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Физическая сила касания.",
          "Physical touch force.",
          "Жанасудың механикалық күші."
        ],
        "detail": [
          "Сила стимула не менялась.",
          "Stimulus strength was held constant.",
          "Стимул күші өзгерген жоқ."
        ]
      },
      {
        "text": [
          "Число рецепторов обязательно выросло.",
          "Receptor count necessarily increased.",
          "Рецептор саны міндетті түрде өсті."
        ],
        "detail": [
          "Увеличение числа рецепторов не задано.",
          "No receptor increase was modeled.",
          "Рецептор санының артуы модельде берілмеген."
        ]
      },
      {
        "text": [
          "Преобразование входа в сенсорный ответ.",
          "The transformation of input into sensory output.",
          "Кірістің сезімдік жауапқа түрленуі."
        ],
        "detail": [
          "При том же входе изменился выход, что соответствует изменению обработки.",
          "The same input yields a different output, consistent with altered processing.",
          "Бірдей кірісте шығыс өзгерді, бұл өңдеу өзгерісіне сай."
        ]
      }
    ]
  },
  {
    "key": "zone",
    "title": [
      "Пространственный контраст",
      "Spatial contrast",
      "Кеңістіктік салыстыру"
    ],
    "data": [
      "Исходное воздействие в модели задано в центре, а новый болезненный ответ отмечен и в соседней зоне.",
      "The model applies the initial perturbation centrally, but painful touch also appears nearby.",
      "Модельде бастапқы әсер орталықта, ал жаңа ауырсыну көрші аймақта да байқалады."
    ],
    "task": [
      "Какие границы расходятся?",
      "Which boundaries differ?",
      "Қай шекаралар сәйкес емес?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Место воздействия и область изменённого ощущения.",
          "The perturbation site and altered-sensation area.",
          "Әсер орны мен өзгерген сезім аймағы."
        ],
        "detail": [
          "Изменённый ответ выходит за пределы начального модельного воздействия.",
          "The altered response extends outside the initial modeled perturbation.",
          "Өзгерген жауап бастапқы модельдік әсер шегінен асып түседі."
        ]
      },
      {
        "text": [
          "Границы двух разных мышц.",
          "The boundaries of two muscles.",
          "Екі бұлшықеттің шекарасы."
        ],
        "detail": [
          "Сравниваются сенсорные области, не мышцы.",
          "The comparison is between sensory zones, not muscles.",
          "Бұлшықеттер емес, сезім аймақтары салыстырылады."
        ]
      },
      {
        "text": [
          "Границы поражения доказаны одинаковыми.",
          "Lesion boundaries are proven identical.",
          "Зақым шекараларының бірдейлігі дәлелденді."
        ],
        "detail": [
          "Карта ощущений не является картой структурного повреждения.",
          "A sensation map does not equal a map of structural damage.",
          "Сезім картасы құрылымдық зақым картасына тең емес."
        ]
      }
    ]
  },
  {
    "key": "reset",
    "title": [
      "Возврат параметра",
      "Parameter reset",
      "Параметрді қайтару"
    ],
    "data": [
      "После возврата параметра то же касание снова неболезненно.",
      "After resetting the parameter, the same touch is nonpainful again.",
      "Параметр қайтарылған соң сол жанасу қайта ауыртпайды."
    ],
    "task": [
      "Что показывает эта проверка?",
      "What does this control show?",
      "Бұл тексеріс нені көрсетеді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Стимул убрали.",
          "The stimulus was removed.",
          "Стимул алынды."
        ],
        "detail": [
          "Касание сохранили, изменился ответ.",
          "Touch remained present; the response changed.",
          "Жанасу сақталып, жауап өзгерді."
        ]
      },
      {
        "text": [
          "Эффект обратим в этой модели.",
          "The effect is reversible in this model.",
          "Әсер осы модельде қайтымды."
        ],
        "detail": [
          "Возврат прежнего параметра возвращает неболезненное ощущение.",
          "Restoring the earlier parameter restores nonpainful sensation.",
          "Алдыңғы параметр қайтқанда ауыртпайтын сезім қалпына келеді."
        ]
      },
      {
        "text": [
          "Рецепторы перестали работать.",
          "The receptors stopped functioning.",
          "Рецепторлар жұмысын тоқтатты."
        ],
        "detail": [
          "Касание остаётся обнаружимым, хотя не болит.",
          "Touch remains detectable despite being painless.",
          "Жанасу ауыртпаса да сезіледі."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Вывод",
      "Conclusion",
      "Қорытынды"
    ],
    "data": [
      "Все ответы условные, ткань и люди не подвергались воздействию.",
      "All responses are synthetic; no people or tissue were exposed.",
      "Барлық жауап шартты; адамдарға не тінге әсер жасалған жоқ."
    ],
    "task": [
      "Какой вывод допустим?",
      "Which inference is justified?",
      "Қай қорытынды негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Установлена причина боли у конкретного человека.",
          "A particular person’s pain cause has been diagnosed.",
          "Нақты адамның ауырсыну себебі анықталды."
        ],
        "detail": [
          "Нет данных реального обследования.",
          "There are no real examination data.",
          "Нақты тексеру дерегі жоқ."
        ]
      },
      {
        "text": [
          "Обнаружен единственный спинальный нейрон.",
          "One specific spinal neuron is identified.",
          "Бір нақты жұлын нейроны анықталды."
        ],
        "detail": [
          "Переменная обработки не определяет точную клетку.",
          "A processing parameter does not identify a precise cell.",
          "Өңдеу параметрі нақты жасушаны анықтамайды."
        ]
      },
      {
        "text": [
          "Обработка может изменять болезненность одинакового механического входа.",
          "Processing can change painfulness at the same mechanical input.",
          "Өңдеу бірдей механикалық кірістің ауырсыну сипатын өзгерте алады."
        ],
        "detail": [
          "Модель иллюстрирует сенсорную пластичность без диагностического вывода.",
          "The model illustrates sensory plasticity without a diagnostic claim.",
          "Модель диагноз қоймай, сезім пластикалылығын көрсетеді."
        ]
      }
    ]
  }
];
export function m19R33(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Тренажёр сопоставляет сенсорные ответы в двух соседних областях.","A simulator compares sensory responses in two neighboring zones.","Симулятор көршілес екі аймақтың сезімдік жауабын салыстырады."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m19R33Id;
 return {id,moduleId:19,title:["Две области и два сигнала","Two zones and two signals","Екі аймақ және екі сигнал"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Torebjörk et al. (1992). Central changes in processing of mechanoreceptive input. PMID 1593489",href:"https://pubmed.ncbi.nlm.nih.gov/1593489/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-19-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
