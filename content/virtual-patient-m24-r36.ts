import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m24R36Id = "night-arousal-record";
const rows = [
  {
    "key": "history",
    "title": [
      "Анамнез",
      "History",
      "Анамнез"
    ],
    "data": [
      "Описаны повторные сложные ночные действия.",
      "Repeated complex nighttime behaviors were described.",
      "Қайталанатын күрделі түнгі әрекеттер сипатталған."
    ],
    "task": [
      "Что помогает различить причины?",
      "What helps distinguish causes?",
      "Себептерді не ажыратады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Стадия сна перед поведением.",
          "Sleep stage before the behavior.",
          "Әрекет алдындағы ұйқы сатысы."
        ],
        "detail": [
          "Запись связывает эпизод с предшествующим состоянием мозга.",
          "Recording links the episode to the preceding brain state.",
          "Жазба эпизодты алдыңғы ми күйімен байланыстырады."
        ]
      },
      {
        "text": [
          "Только сложность движений.",
          "Movement complexity alone.",
          "Тек қимыл күрделілігі."
        ],
        "detail": [
          "Сложные движения возможны при разных ночных событиях.",
          "Complex movements occur in different nocturnal events.",
          "Күрделі қимыл әртүрлі түнгі оқиғаларда кездеседі."
        ]
      },
      {
        "text": [
          "Любой пробел памяти.",
          "Any memory gap.",
          "Естегі кез келген үзіліс."
        ],
        "detail": [
          "Пробел памяти не устанавливает механизм.",
          "A memory gap does not establish the mechanism.",
          "Естегі үзіліс механизмді анықтамайды."
        ]
      }
    ]
  },
  {
    "key": "stage",
    "title": [
      "Стадия",
      "Sleep stage",
      "Ұйқы сатысы"
    ],
    "data": [
      "Оба показанных в статье эпизода начались из стадии N3.",
      "Both illustrated events began from N3.",
      "Мақаладағы екі эпизод та N3 сатысынан басталған."
    ],
    "task": [
      "Что означает N3?",
      "What does N3 denote?",
      "N3 нені білдіреді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Бодрствование.",
          "Wakefulness.",
          "Сергектік."
        ],
        "detail": [
          "До события запись показывала сон.",
          "The record shows sleep before the event.",
          "Оқиғаға дейін жазба ұйқыны көрсетті."
        ]
      },
      {
        "text": [
          "Глубокий NREM-сон.",
          "Deep NREM sleep.",
          "Терең NREM ұйқысы."
        ],
        "detail": [
          "N3 — медленноволновая стадия NREM.",
          "N3 is the slow-wave stage of NREM.",
          "N3 — NREM ұйқысының баяу толқынды сатысы."
        ]
      },
      {
        "text": [
          "REM-сон.",
          "REM sleep.",
          "REM ұйқысы."
        ],
        "detail": [
          "Записанное начало из N3 не является началом из REM.",
          "An event from N3 did not start in REM.",
          "N3-тен басталған оқиға REM-нен басталмаған."
        ]
      }
    ]
  },
  {
    "key": "eeg",
    "title": [
      "ЭЭГ",
      "EEG",
      "ЭЭГ"
    ],
    "data": [
      "При начале показанных событий эпилептиформных разрядов не выявлялось.",
      "No epileptiform discharges were seen at onset of the illustrated events.",
      "Көрсетілген оқиғалар басталғанда эпилептиформалық разряд анықталмады."
    ],
    "task": [
      "Как оценить отрицательную находку?",
      "How should this negative finding be weighed?",
      "Теріс нәтижені қалай бағалаймыз?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Она исключает все приступы.",
          "It excludes every seizure.",
          "Ол барлық ұстаманы жоққа шығарады."
        ],
        "detail": [
          "Отрицательная поверхностная ЭЭГ не исключает все приступы.",
          "Negative scalp EEG does not universally exclude seizures.",
          "Теріс беткей ЭЭГ барлық ұстаманы жоққа шығармайды."
        ]
      },
      {
        "text": [
          "Её не надо учитывать.",
          "Ignore it.",
          "Оны елемеу керек."
        ],
        "detail": [
          "Синхронная запись даёт сведения о моменте события.",
          "A synchronized record provides evidence at event onset.",
          "Синхронды жазба оқиға басталуы туралы дерек береді."
        ]
      },
      {
        "text": [
          "Сопоставить со стадией и поведением.",
          "Consider it with stage and behavior.",
          "Саты және әрекетпен бірге бағалау."
        ],
        "detail": [
          "Совокупность признаков весомее одного отрицательного результата.",
          "The combined findings outweigh a negative result alone.",
          "Белгілер жиынтығы бір теріс нәтижеден ақпараттырақ."
        ]
      }
    ]
  },
  {
    "key": "awareness",
    "title": [
      "Сопутствующие признаки",
      "Associated findings",
      "Қатар жүрген белгілер"
    ],
    "data": [
      "Авторы описали спутанность, яркие переживания при пробуждении и частичное забывание.",
      "The authors describe confusion, vivid experiences on awakening, and partial amnesia.",
      "Авторлар шатасуды, ояну кезіндегі айқын әсерлерді және ішінара ұмытуды сипаттаған."
    ],
    "task": [
      "Что может сочетаться с движениями?",
      "What can coexist with movement?",
      "Қимылмен не қатар болуы мүмкін?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Неполное пробуждение.",
          "Incomplete arousal.",
          "Толық емес ояну."
        ],
        "detail": [
          "Переход из N3 может сочетать движение и спутанность.",
          "Arousal from N3 can combine movement and confusion.",
          "N3-тен оянғанда қимыл мен шатасу қатар болуы мүмкін."
        ]
      },
      {
        "text": [
          "Обязательно полная ориентировка.",
          "Necessarily full orientation.",
          "Міндетті түрде толық бағдарлану."
        ],
        "detail": [
          "Спутанность противоречит обязательной ориентировке.",
          "Confusion argues against necessarily full orientation.",
          "Шатасу міндетті толық бағдарлануға қайшы."
        ]
      },
      {
        "text": [
          "Обязательно полная память.",
          "Necessarily full recall.",
          "Міндетті түрде толық еске түсіру."
        ],
        "detail": [
          "В отчёте описано частичное забывание.",
          "The report describes partial amnesia.",
          "Есепте ішінара ұмыту сипатталған."
        ]
      }
    ]
  },
  {
    "key": "rival",
    "title": [
      "Альтернативное объяснение",
      "Alternative explanation",
      "Балама түсіндірме"
    ],
    "data": [
      "Наблюдались повторные автоматические движения, и авторы рассматривали ночные приступы.",
      "Repetitive automatic movements prompted consideration of nocturnal seizures.",
      "Қайталанатын автоматты қимылдарға байланысты түнгі ұстама қарастырылған."
    ],
    "task": [
      "Что показывает этот признак?",
      "What does this clue show?",
      "Бұл белгі нені көрсетеді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Автоматизм всегда приступ.",
          "An automatism always means seizure.",
          "Автоматты қимыл әрдайым ұстама."
        ],
        "detail": [
          "Автоматические действия встречаются при разных ночных состояниях.",
          "Automatic acts occur in different nocturnal conditions.",
          "Автоматты әрекеттер әртүрлі түнгі күйлерде кездеседі."
        ]
      },
      {
        "text": [
          "Приступ — возможная, но не единственная гипотеза.",
          "Seizure is possible but not the only explanation.",
          "Ұстама — ықтимал, бірақ жалғыз түсіндірме емес."
        ],
        "detail": [
          "Характер движения нужно сопоставлять с началом эпизода и ЭЭГ.",
          "Movement features are weighed with event onset and EEG.",
          "Қимыл сипатын эпизод басталуы мен ЭЭГ-мен салыстыру қажет."
        ]
      },
      {
        "text": [
          "Движения вообще не имеют значения.",
          "Movements are entirely irrelevant.",
          "Қимылдың ешбір маңызы жоқ."
        ],
        "detail": [
          "Движения помогают сопоставить записанные эпизоды с анамнезом.",
          "Movements help compare captured events with the history.",
          "Қимыл тіркелген эпизодтарды анамнезбен салыстыруға көмектеседі."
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
      "Авторы расценили зафиксированные события как спутанные пробуждения из NREM-сна.",
      "The authors interpreted the captured events as confusional arousals from NREM.",
      "Авторлар тіркелген оқиғаларды NREM ұйқысынан шатасып ояну деп түсіндірді."
    ],
    "task": [
      "Как ограничить вывод?",
      "How should the conclusion be bounded?",
      "Қорытындыны қалай шектеу керек?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Так объясняются все ночные события.",
          "This explains every nocturnal event.",
          "Бұл барлық түнгі оқиғаны түсіндіреді."
        ],
        "detail": [
          "Единичный случай не объясняет все ночные поведения.",
          "One case does not explain all nocturnal behavior.",
          "Бір жағдай барлық түнгі әрекетті түсіндірмейді."
        ]
      },
      {
        "text": [
          "Это диагноз любого другого эпизода.",
          "This diagnoses any other episode.",
          "Бұл кез келген басқа эпизодтың диагнозы."
        ],
        "detail": [
          "Незаписанные события могут иметь другие признаки.",
          "Uncaptured events may have other features.",
          "Тіркелмеген оқиғалардың белгілері басқа болуы мүмкін."
        ]
      },
      {
        "text": [
          "Вывод относится к наблюдавшимся событиям.",
          "The conclusion concerns the observed events.",
          "Қорытынды бақыланған оқиғаларға қатысты."
        ],
        "detail": [
          "Именно записанные стадия и поведение поддерживают этот вывод.",
          "The recorded stage and behavior specifically support this conclusion.",
          "Осы қорытындыны нақты тіркелген саты мен әрекет қолдайды."
        ]
      }
    ]
  }
];
export function m24R36(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациентку беспокоили повторные необычные ночные эпизоды. Ранее отмечались разговоры и хождение во сне.","The patient was concerned about recurring unusual episodes at night. Her history included sleep talking and sleepwalking.","Пациентті қайталанатын әдеттен тыс түнгі эпизодтар мазалаған. Анамнезде ұйқыда сөйлеу мен жүру болған."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m24R36Id;
 return {id,moduleId:24,title:["Эпизоды ночью","Episodes at night","Түнгі эпизодтар"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"A Case of Complex and Abnormal Behaviors at Night (2020), PMC7011724",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC7011724/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-24-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
