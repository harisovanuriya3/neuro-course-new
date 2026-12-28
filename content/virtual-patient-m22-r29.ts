import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m22R29Id = "pupil-two-timescales";
const rows = [
  {
    "key": "light",
    "title": [
      "Светлая фаза",
      "Light phase",
      "Жарық кезеңі"
    ],
    "data": [
      "При освещении оба зрачка сужаются с 4 до 3 мм.",
      "In light both pupils constrict from 4 to 3 mm.",
      "Жарықта екі қарашық та 4-тен 3 мм-ге тарылады."
    ],
    "task": [
      "Какой эффектор участвует?",
      "Which effector is involved?",
      "Қай эффектор қатысады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Сфинктер зрачка.",
          "Pupil sphincter.",
          "Қарашық сфинктері."
        ],
        "detail": [
          "Сфинктер уменьшает диаметр, получая парасимпатический сигнал.",
          "The sphincter narrows the pupil under parasympathetic drive.",
          "Сфинктер парасимпатикалық әсермен диаметрді кішірейтеді."
        ]
      },
      {
        "text": [
          "Дилататор зрачка.",
          "Pupil dilator.",
          "Қарашық дилататоры."
        ],
        "detail": [
          "Дилататор увеличивает диаметр.",
          "The dilator increases diameter.",
          "Дилататор диаметрді үлкейтеді."
        ]
      },
      {
        "text": [
          "Ресничная мышца.",
          "Ciliary muscle.",
          "Кірпікшелі бұлшықет."
        ],
        "detail": [
          "Ресничная мышца участвует в аккомодации.",
          "The ciliary muscle contributes to accommodation.",
          "Кірпікшелі бұлшықет аккомодацияға қатысады."
        ]
      }
    ]
  },
  {
    "key": "dark",
    "title": [
      "Ранний ответ",
      "Early response",
      "Ерте жауап"
    ],
    "data": [
      "Через 5 с темноты левый зрачок 3,5 мм, правый 4,5 мм.",
      "At 5 s in darkness the left pupil is 3.5 mm and the right is 4.5 mm.",
      "Қараңғыда 5 с өткенде сол қарашық 3,5 мм, оң жақ 4,5 мм."
    ],
    "task": [
      "Какая сторона расширилась меньше?",
      "Which side dilated less?",
      "Қай жақ азырақ кеңейді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Правая.",
          "Right.",
          "Оң жақ."
        ],
        "detail": [
          "Правый диаметр увеличился на 1,5 мм относительно общей точки 3 мм.",
          "The right diameter increased 1.5 mm from the shared 3 mm baseline.",
          "Оң диаметр ортақ 3 мм бастапқы мәннен 1,5 мм артты."
        ]
      },
      {
        "text": [
          "Левая.",
          "Left.",
          "Сол жақ."
        ],
        "detail": [
          "Левый диаметр вырос только на 0,5 мм.",
          "Left diameter increased by only 0.5 mm.",
          "Сол диаметр тек 0,5 мм артты."
        ]
      },
      {
        "text": [
          "Изменения одинаковы.",
          "Changes are equal.",
          "Өзгеріс бірдей."
        ],
        "detail": [
          "Через 5 секунд диаметры различаются на 1 мм.",
          "At 5 seconds diameters differ by 1 mm.",
          "5 секундта диаметрлер 1 мм-ге ерекшеленеді."
        ]
      }
    ]
  },
  {
    "key": "later",
    "title": [
      "Поздний ответ",
      "Later response",
      "Кеш жауап"
    ],
    "data": [
      "Через 15 с темноты левый диаметр 4,7 мм, правый 5,0 мм.",
      "After 15 s in darkness the left pupil is 4.7 mm and the right 5.0 mm.",
      "Қараңғыда 15 с өткенде сол диаметр 4,7 мм, оң жақ 5,0 мм."
    ],
    "task": [
      "Как изменилась разница?",
      "How did the difference change?",
      "Айырма қалай өзгерді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Выросла до 2 мм.",
          "It grew to 2 mm.",
          "2 мм-ге ұлғайды."
        ],
        "detail": [
          "Поздние диаметры ближе друг к другу, а не дальше.",
          "The later diameters are closer, not farther apart.",
          "Кейінгі диаметрлер бір-біріне жақындады."
        ]
      },
      {
        "text": [
          "Не изменилась.",
          "It stayed constant.",
          "Өзгерген жоқ."
        ],
        "detail": [
          "Ранняя разница составляла 1 мм, поздняя иная.",
          "Early asymmetry was 1 mm; the later difference is different.",
          "Ерте айырма 1 мм болды, кеш айырма басқа."
        ]
      },
      {
        "text": [
          "Уменьшилась до 0,3 мм.",
          "It fell to 0.3 mm.",
          "0,3 мм-ге азайды."
        ],
        "detail": [
          "Раннее расхождение было больше; это рисунок задержанного расширения.",
          "The early disparity was larger, consistent with delayed dilation.",
          "Ерте айырма үлкен болды, бұл кеңеюдің кешігуіне сай."
        ]
      }
    ]
  },
  {
    "key": "path",
    "title": [
      "Эфферентный путь",
      "Efferent pathway",
      "Эфференттік жол"
    ],
    "data": [
      "Модель показывает сохранное сужение и замедленное расширение слева.",
      "The model shows preserved constriction and slower dilation on the left.",
      "Модель тарылудың сақталып, сол жақ кеңеюінің баяулағанын көрсетеді."
    ],
    "task": [
      "Какой вклад ослаблен в модели?",
      "Which contribution is weaker in the model?",
      "Модельде қай әсер әлсіреген?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Симпатический вклад в расширение слева.",
          "Left sympathetic contribution to dilation.",
          "Сол жақ кеңеюдің симпатикалық үлесі."
        ],
        "detail": [
          "Симпатический путь активирует дилататор; выход из света также уменьшает парасимпатический тонус.",
          "Sympathetic input activates the dilator; leaving light also withdraws parasympathetic tone.",
          "Симпатикалық жол дилататорды белсендіреді; жарықтан шыққанда парасимпатикалық тонус та азаяды."
        ]
      },
      {
        "text": [
          "Парасимпатическое сужение справа.",
          "Right parasympathetic constriction.",
          "Оң жақ парасимпатикалық тарылу."
        ],
        "detail": [
          "Обе реакции сужения сохранены в данных модели.",
          "Constriction is preserved on both sides in the model.",
          "Модельде екі жақта да тарылу сақталған."
        ]
      },
      {
        "text": [
          "Оба афферентных световых сигнала утрачены.",
          "Both afferent light signals are lost.",
          "Жарықтың екі афференттік сигналы да жоғалған."
        ],
        "detail": [
          "Оба зрачка реагировали сужением на освещение.",
          "Both pupils constricted to light.",
          "Жарықта екі қарашық та тарылды."
        ]
      }
    ]
  },
  {
    "key": "control",
    "title": [
      "Одна точка или ряд",
      "One point or a series",
      "Бір нүкте ме, қатар ма?"
    ],
    "data": [
      "В поздней точке разница мала, в ранней больше.",
      "The late difference is small; the early difference is larger.",
      "Кеш айырма шағын, ерте айырма үлкен."
    ],
    "task": [
      "Что лучше показывает динамику?",
      "What better captures dynamics?",
      "Динамиканы не жақсы көрсетеді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Только поздняя точка.",
          "Only the late point.",
          "Тек кеш нүкте."
        ],
        "detail": [
          "Поздняя точка может пропустить раннюю асимметрию.",
          "The late point can miss early asymmetry.",
          "Кеш нүкте ерте асимметрияны өткізіп алуы мүмкін."
        ]
      },
      {
        "text": [
          "Синхронное сравнение обоих рядов.",
          "Synchronized comparison of both series.",
          "Екі қатарды синхронды салыстыру."
        ],
        "detail": [
          "Общий отсчёт времени позволяет сравнить скорости и задержки.",
          "A common time origin allows rate and lag comparisons.",
          "Ортақ уақыт басы жылдамдық пен кешігуді салыстыруға мүмкіндік береді."
        ]
      },
      {
        "text": [
          "Только средний диаметр двух глаз.",
          "Only mean pupil size across eyes.",
          "Тек екі көз диаметрінің орташа мәні."
        ],
        "detail": [
          "Среднее двух глаз скрывает различия между сторонами.",
          "The two-eye average hides side differences.",
          "Екі көздің орташа мәні жақтар айырмасын жасырады."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Пределы модели",
      "Model limits",
      "Модель шегі"
    ],
    "data": [
      "Ни один диаметр не получен у реального человека.",
      "No diameter was measured from a real person.",
      "Ешбір диаметр нақты адамнан өлшенген жоқ."
    ],
    "task": [
      "Что доказала симуляция?",
      "What did the simulation demonstrate?",
      "Симуляция нені көрсетті?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Точную причину поражения.",
          "The precise cause of a lesion.",
          "Зақымның нақты себебін."
        ],
        "detail": [
          "Модель не локализует причину у человека.",
          "The model cannot establish a cause in a person.",
          "Модель адамдағы себепті анықтамайды."
        ]
      },
      {
        "text": [
          "Универсальный диагностический порог.",
          "A universal diagnostic cutoff.",
          "Әмбебап диагностикалық шекті."
        ],
        "detail": [
          "Числа демонстрационные, а не нормативные.",
          "Numbers are illustrative, not normative.",
          "Сандар оқу үшін берілген, норма емес."
        ]
      },
      {
        "text": [
          "Различие между сужением и динамикой расширения.",
          "The distinction between constriction and dilation dynamics.",
          "Тарылу мен кеңею динамикасының айырмасын."
        ],
        "detail": [
          "Раздельное наблюдение двух фаз позволяет сравнить автономные вклады.",
          "Separating the phases helps compare autonomic contributions.",
          "Екі кезеңді бөлек бақылау автономдық үлестерді салыстыруға мүмкіндік береді."
        ]
      }
    ]
  }
];
export function m22R29(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["На экране два ряда показаний модели зрачков.","The display shows two rows of simulated pupil measurements.","Экранда қарашық өлшемдерінің екі модельдік қатары бар."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m22R29Id;
 return {id,moduleId:22,title:["Две записи зрачков","Two pupil recordings","Қарашықтың екі жазбасы"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Pupillary dilation lag is intermittently present in patients with a stable oculosympathetic defect (2007), PMID 17386292",href:"https://pubmed.ncbi.nlm.nih.gov/17386292/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-22-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
