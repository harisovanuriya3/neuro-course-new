import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m15R39Id = "cortisol-signal-pair";
const rows = [
  {
    "key": "initial",
    "title": [
      "Первичные находки",
      "Initial findings",
      "Алғашқы деректер"
    ],
    "data": [
      "При поступлении обнаружены низкая глюкоза и низкий натрий, при калии в референсном диапазоне.",
      "Initial tests showed low glucose and sodium, with potassium within the reported reference range.",
      "Алғашқы талдауда глюкоза мен натрий төмен, калий көрсетілген референстік ауқымда болған."
    ],
    "task": [
      "Как использовать этот набор?",
      "How should this combination be interpreted?",
      "Бұл жиынтықты қалай бағалаймыз?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Как повод сопоставить метаболические и гормональные данные.",
          "As a reason to compare metabolic and endocrine findings.",
          "Метаболикалық және гормондық деректерді салыстыру негізі ретінде."
        ],
        "detail": [
          "Комбинация не определяет причину без дополнительных результатов.",
          "The combination does not establish a cause without further findings.",
          "Қосымша дерексіз бұл жиынтық себепті анықтамайды."
        ]
      },
      {
        "text": [
          "Как доказательство избытка инсулина без его измерения.",
          "As proof of excess insulin without measuring it.",
          "Инсулин өлшенбей-ақ оның артықтығының дәлелі ретінде."
        ],
        "detail": [
          "Низкая глюкоза имеет не только инсулиновые причины.",
          "Hypoglycemia has causes other than insulin excess.",
          "Төмен глюкозаның инсулин артықтығынан басқа себептері бар."
        ]
      },
      {
        "text": [
          "Как подтверждение высокого калия.",
          "As proof of high potassium.",
          "Калий жоғары болғанының дәлелі ретінде."
        ],
        "detail": [
          "Калий прямо описан как нормальный для указанного диапазона.",
          "Potassium was explicitly within the reported range.",
          "Калий көрсетілген ауқымда қалыпты."
        ]
      }
    ]
  },
  {
    "key": "pair",
    "title": [
      "Гормональная пара",
      "Hormone pair",
      "Гормон жұбы"
    ],
    "data": [
      "Утренний кортизол и АКТГ были снижены относительно указанных в статье интервалов.",
      "Morning cortisol and ACTH were both below the reported ranges.",
      "Таңғы кортизол мен АКТГ мақаладағы ауқымнан төмен болған."
    ],
    "task": [
      "Как интерпретировать направление изменений?",
      "How should the directions be interpreted?",
      "Өзгеріс бағытын қалай түсіндіреміз?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Как выраженный компенсаторный подъём АКТГ.",
          "As a large compensatory rise in ACTH.",
          "АКТГ-ның айқын компенсаторлық өсуі ретінде."
        ],
        "detail": [
          "АКТГ был низким, а не повышенным.",
          "ACTH was low, not elevated.",
          "АКТГ жоғары емес, төмен болған."
        ]
      },
      {
        "text": [
          "Как недостаточную центральную стимуляцию надпочечников.",
          "As insufficient central stimulation of the adrenals.",
          "Бүйрекүсті безіне орталық әсердің жеткіліксіздігі ретінде."
        ],
        "detail": [
          "Низкий АКТГ при низком кортизоле согласуется с центральным дефицитом сигнала.",
          "Low ACTH despite low cortisol fits a central signaling deficit.",
          "Кортизол төмен кезде АКТГ-ның төмен болуы орталық сигнал тапшылығына сай."
        ]
      },
      {
        "text": [
          "Как усиление секреции кортизола.",
          "As increased cortisol secretion.",
          "Кортизол бөлінуінің артуы ретінде."
        ],
        "detail": [
          "Кортизол был ниже приведённого референса.",
          "Cortisol was below the reported reference range.",
          "Кортизол көрсетілген референстен төмен."
        ]
      }
    ]
  },
  {
    "key": "mineral",
    "title": [
      "Другие показатели",
      "Other markers",
      "Басқа көрсеткіштер"
    ],
    "data": [
      "Активность ренина и альдостерон были описаны как нормальные.",
      "Renin activity and aldosterone were reported as normal.",
      "Ренин белсенділігі мен альдостерон қалыпты деп сипатталған."
    ],
    "task": [
      "Что добавляет эта пара?",
      "What does this pair add?",
      "Бұл жұп не қосады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Измерение функции щитовидной железы.",
          "A measure of thyroid function.",
          "Қалқанша без қызметінің өлшемі."
        ],
        "detail": [
          "Ренин и альдостерон не являются тиреоидными гормонами.",
          "Renin and aldosterone are not thyroid hormones.",
          "Ренин мен альдостерон қалқанша без гормондары емес."
        ]
      },
      {
        "text": [
          "Доказательство полного выпадения всех надпочечниковых функций.",
          "Proof of complete failure of all adrenal functions.",
          "Бүйрекүсті безінің бүкіл қызметі жоғалғанының дәлелі."
        ],
        "detail": [
          "Нормальный альдостерон не означает потери всей коры надпочечника.",
          "Normal aldosterone does not indicate global adrenal cortical failure.",
          "Қалыпты альдостерон бүкіл бүйрекүсті қыртысының қызметі жоғалғанын көрсетпейді."
        ]
      },
      {
        "text": [
          "Сведения о сохранности измеренной регуляции минералокортикоидов.",
          "Evidence of preserved measured mineralocorticoid regulation.",
          "Өлшенген минералокортикоид реттелуінің сақталғаны туралы дерек."
        ],
        "detail": [
          "Альдостерон в основном регулируется ренин-ангиотензиновой системой и калием.",
          "Aldosterone is regulated primarily by the renin–angiotensin system and potassium.",
          "Альдостерон негізінен ренин-ангиотензин жүйесі мен калий арқылы реттеледі."
        ]
      }
    ]
  },
  {
    "key": "rival",
    "title": [
      "Инсулиновая версия",
      "Insulin-related alternative",
      "Инсулинге қатысты балама"
    ],
    "data": [
      "В статье описаны низкие инсулин натощак и C-пептид.",
      "The report describes low fasting insulin and C-peptide.",
      "Есепте ашқарындағы инсулин мен C-пептид төмен болғаны сипатталған."
    ],
    "task": [
      "Почему это важно для сравнения?",
      "Why does this help compare explanations?",
      "Бұл баламаларды салыстыруға неге маңызды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Не поддерживает гипотезу избыточной эндогенной секреции инсулина.",
          "It does not support excess endogenous insulin secretion.",
          "Эндогендік инсулиннің шамадан тыс бөліну болжамын қолдамайды."
        ],
        "detail": [
          "Оба показателя низкие, а не чрезмерно высокие.",
          "Both markers are low rather than excessive.",
          "Екі көрсеткіш те артық емес, төмен."
        ]
      },
      {
        "text": [
          "Подтверждает избыток эндогенного инсулина.",
          "It confirms excess endogenous insulin.",
          "Эндогендік инсулин артықтығын растайды."
        ],
        "detail": [
          "Данные направлены противоположно гипотезе избытка секреции.",
          "The findings point away from excessive secretion.",
          "Деректер артық секреция болжамына кері бағытталған."
        ]
      },
      {
        "text": [
          "Однозначно устанавливает место дефицита АКТГ.",
          "It pinpoints the site of ACTH deficiency.",
          "АКТГ тапшылығының нақты орнын анықтайды."
        ],
        "detail": [
          "Показатели инсулина не локализуют центральную гормональную ось.",
          "Insulin findings do not localize the central endocrine defect.",
          "Инсулин дерегі орталық эндокриндік ақау орнын анықтамайды."
        ]
      }
    ]
  },
  {
    "key": "axes",
    "title": [
      "Другие оси",
      "Other axes",
      "Басқа осьтер"
    ],
    "data": [
      "Другие исследованные гормоны передней доли гипофиза описаны как сохранные.",
      "Other tested anterior pituitary hormones were reported as preserved.",
      "Алдыңғы гипофиздің басқа тексерілген гормондары сақталған деп сипатталған."
    ],
    "task": [
      "Как уточняется профиль?",
      "How does this refine the profile?",
      "Бұл профильді қалай нақтылайды?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Поддерживает выпадение всех гипофизарных осей.",
          "It supports failure of all pituitary axes.",
          "Ол бүкіл гипофиз осінің жоғалуын қолдайды."
        ],
        "detail": [
          "Другие измеренные оси не показали общего выпадения.",
          "Other tested axes did not show global failure.",
          "Басқа тексерілген осьтерде жалпы жоғалу байқалмаған."
        ]
      },
      {
        "text": [
          "Поддерживает относительную избирательность дефицита АКТГ в этом наблюдении.",
          "It supports relative selectivity of ACTH deficiency in this case.",
          "Осы жағдайда АКТГ тапшылығының салыстырмалы таңдамалылығын қолдайды."
        ],
        "detail": [
          "Избирательное нарушение сигнала возможно при сохранности других измеренных осей.",
          "Selective signaling impairment can coexist with preserved findings in other tested axes.",
          "Таңдамалы сигнал бұзылысы басқа тексерілген осьтер сақталғанда да болуы мүмкін."
        ]
      },
      {
        "text": [
          "Исключает любой центральный механизм.",
          "It excludes any central mechanism.",
          "Ол кез келген орталық механизмді жоққа шығарады."
        ],
        "detail": [
          "Сохранность других осей не отменяет сочетание низкого АКТГ и кортизола.",
          "Spared axes do not negate low ACTH together with low cortisol.",
          "Басқа осьтердің сақталуы АКТГ мен кортизолдың төмендігін жоққа шығармайды."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница вывода",
      "Limits",
      "Қорытынды шегі"
    ],
    "data": [
      "Авторы интерпретировали сочетание результатов как изолированный дефицит АКТГ.",
      "The authors interpreted the combined findings as isolated ACTH deficiency.",
      "Авторлар нәтижелер үйлесімін оқшау АКТГ тапшылығы деп түсіндірген."
    ],
    "task": [
      "Как сформулировать вывод?",
      "How should this conclusion be stated?",
      "Қорытындыны қалай тұжырымдаймыз?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Один эпизод низкого натрия однозначно указывает на дефицит АКТГ.",
          "A single low sodium value proves ACTH deficiency.",
          "Бір төмен натрий мәні АКТГ тапшылығын дәлелдейді."
        ],
        "detail": [
          "Натрий не локализует эндокринный дефект сам по себе.",
          "Sodium alone does not localize an endocrine defect.",
          "Натрий эндокриндік ақау орнын өздігінен анықтамайды."
        ]
      },
      {
        "text": [
          "Все случаи низкой глюкозы имеют эту причину.",
          "All hypoglycemia has this cause.",
          "Барлық төмен глюкозаның себебі осы."
        ],
        "detail": [
          "Гипогликемия имеет разные механизмы.",
          "Hypoglycemia has multiple mechanisms.",
          "Гипогликемияның механизмдері әртүрлі."
        ]
      },
      {
        "text": [
          "Именно сочетание гормональных и клинических данных поддержало этот вывод.",
          "The combination of clinical and hormonal findings supported this conclusion.",
          "Осы қорытындыны клиникалық пен гормондық деректер үйлесімі қолдады."
        ],
        "detail": [
          "Низкий АКТГ при низком кортизоле был ключевым различающим признаком в этом наблюдении.",
          "Low ACTH paired with low cortisol was the key discriminator in this case.",
          "Төмен кортизолмен бірге төмен АКТГ осы жағдайда басты ажыратушы белгі болды."
        ]
      }
    ]
  }
];
export function m15R39(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациентка поступила после потери сознания, которой предшествовали сердцебиение, сонливость и холодный пот. Ранее отмечались повторные эпизоды низкой глюкозы.","The patient presented after loss of consciousness preceded by palpitations, drowsiness and cold sweating. Recurrent low-glucose episodes had occurred before.","Пациент жүрек қағуы, ұйқышылдық пен салқын терден кейін есінен танып, қаралған. Бұған дейін глюкоза төмендеген эпизодтар қайталанған."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m15R39Id;
 return {id,moduleId:15,title:["Повторные эпизоды слабости","Recurring episodes of weakness","Қайталанатын әлсіздік эпизодтары"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Rehman et al. (2025). Isolated ACTH deficiency presenting with recurrent hypoglycemia and hyponatremia, PMC11918600",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11918600/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-15-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
