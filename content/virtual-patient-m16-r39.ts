import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m16R39Id = "oral-exploration-after-illness";
const rows = [
  {
    "key": "acute",
    "title": [
      "Начало болезни",
      "Illness onset",
      "Аурудың басталуы"
    ],
    "data": [
      "На первом осмотре пациент был дезориентирован, не отвечал на словесные команды; глаза открывались самостоятельно.",
      "At first examination he was disoriented and did not follow verbal commands, but opened his eyes spontaneously.",
      "Алғашқы тексеруде пациент бағдарсыз болған, ауызша нұсқауға жауап бермеген, бірақ көзін өздігінен ашқан."
    ],
    "task": [
      "Как правильно описать исходное состояние?",
      "How should baseline status be described?",
      "Бастапқы күйді қалай сипаттаймыз?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Ориентировка и выполнение задания нарушены, даже если глаза открываются.",
          "Orientation and command-following were impaired despite eye opening.",
          "Көзі ашылса да, бағдарлану мен нұсқауды орындау бұзылған."
        ],
        "detail": [
          "Уровень открытия глаз не заменяет оценку осмысленного ответа.",
          "Eye opening is not equivalent to a meaningful response.",
          "Көз ашу мағыналы жауапқа тең емес."
        ]
      },
      {
        "text": [
          "Открытые глаза доказывают нормальную ориентировку.",
          "Eye opening proves normal orientation.",
          "Көз ашу қалыпты бағдарлануды дәлелдейді."
        ],
        "detail": [
          "Поведение при обращении прямо описано как нарушенное.",
          "Response to commands was impaired in the examination.",
          "Нұсқауға жауап тексеруде бұзылған деп сипатталған."
        ]
      },
      {
        "text": [
          "Установлена изолированная мышечная слабость.",
          "Isolated muscle weakness is established.",
          "Оқшау бұлшықет әлсіздігі анықталды."
        ],
        "detail": [
          "Дезориентация и реакция на речь не являются измерением периферической силы.",
          "Disorientation and following speech do not measure peripheral strength.",
          "Бағдарсыздық пен сөзге жауап шеткі күшті өлшемейді."
        ]
      }
    ]
  },
  {
    "key": "recovery",
    "title": [
      "Новый этап наблюдения",
      "A new phase",
      "Бақылаудың жаңа кезеңі"
    ],
    "data": [
      "Позднее пациент стал бодрствовать и реагировать на команды, но афазия сохранялась.",
      "Later he was alert and responsive to commands, but aphasia persisted.",
      "Кейін пациент сергек болып, нұсқауға жауап берген, бірақ афазия сақталған."
    ],
    "task": [
      "Почему важно отметить эту смену?",
      "Why does this transition matter?",
      "Бұл ауысымды белгілеу неге маңызды?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Потому что все функции восстановились одновременно.",
          "Because all functions recovered together.",
          "Себебі барлық қызмет бір уақытта қалпына келген."
        ],
        "detail": [
          "Авторы сообщают о сохранении афазии.",
          "The authors report persisting aphasia.",
          "Авторлар афазия сақталғанын хабарлайды."
        ]
      },
      {
        "text": [
          "Потому что последующее поведение наблюдалось уже при большей бодрости.",
          "Because later behavior was observed after alertness returned.",
          "Себебі кейінгі әрекет сергектік артқан кезде байқалды."
        ],
        "detail": [
          "Новая настороженность и ответ на команду не равнозначны нормализации поведения.",
          "Alertness and command-following do not amount to fully normalized behavior.",
          "Сергектік пен нұсқауға жауап әрекеттің толық қалыпқа келуіне тең емес."
        ]
      },
      {
        "text": [
          "Потому что афазия исчезла до новых симптомов.",
          "Because aphasia ended before the new symptoms.",
          "Себебі афазия жаңа белгілерге дейін жоғалған."
        ],
        "detail": [
          "Языковой дефицит оставался при изменении уровня бодрствования.",
          "Language impairment persisted despite improved alertness.",
          "Сергектік артса да тіл бұзылысы сақталған."
        ]
      }
    ]
  },
  {
    "key": "objects",
    "title": [
      "Предметы и еда",
      "Objects and food",
      "Заттар мен тағам"
    ],
    "data": [
      "После улучшения бодрствования описаны усиленное пищевое поведение и кусание непищевых предметов.",
      "After alertness improved, the report describes increased eating and biting nonfood objects.",
      "Сергектік артқаннан кейін тамақтану күшейіп, тағам емес заттарды тістеу сипатталған."
    ],
    "task": [
      "Что отличает эти действия от усиленного аппетита как единственной жалобы?",
      "What distinguishes these actions from increased appetite alone?",
      "Бұл әрекеттерді жалғыз тәбет артуынан не ажыратады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Только больший объём еды.",
          "Only greater food intake.",
          "Тек тағам көлемінің артуы."
        ],
        "detail": [
          "Одно увеличение еды не объясняет кусание непищевого.",
          "Increased intake alone does not explain biting nonfood objects.",
          "Тамақтың артуы тағам емес затты тістеуді түсіндірмейді."
        ]
      },
      {
        "text": [
          "Только нарушение речи.",
          "Speech impairment alone.",
          "Тек сөйлеу бұзылысы."
        ],
        "detail": [
          "Персистирующая афазия и новое обращение с объектами — разные наблюдения.",
          "Persistent aphasia and new object-directed behavior are distinct findings.",
          "Сақталған афазия мен затқа қатысты жаңа әрекет бөлек деректер."
        ]
      },
      {
        "text": [
          "Появление орального исследования непищевых объектов.",
          "Emergence of oral exploration of nonfood objects.",
          "Тағам емес заттарды ауызбен зерттеудің пайда болуы."
        ],
        "detail": [
          "Оральные действия переносились на предметы вне пищевого контекста.",
          "Oral behavior extended beyond the feeding context.",
          "Ауызбен әрекет тағамдық жағдайдан тыс заттарға тараған."
        ]
      }
    ]
  },
  {
    "key": "attention",
    "title": [
      "Сопутствующее внимание",
      "Associated attention change",
      "Қатар жүрген зейін өзгерісі"
    ],
    "data": [
      "В отчёте также отмечено, что пациент не удерживал внимание.",
      "The report also notes inability to sustain attention.",
      "Есепте пациенттің зейінді ұстап тұра алмағаны да айтылған."
    ],
    "task": [
      "Как использовать эту находку?",
      "How should this finding be used?",
      "Нәтижені қалай қолдану керек?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Как часть более широкого изменения поведения, а не доказательство одной причины.",
          "As part of broader behavioral change, not proof of one cause.",
          "Бір себептің дәлелі емес, кеңірек әрекет өзгерісінің бөлігі ретінде."
        ],
        "detail": [
          "Зейін и оральное поведение изменились одновременно, но измеряют разные функции.",
          "Attention and oral behavior both changed but concern distinct functions.",
          "Зейін мен ауызбен әрекет қатар өзгергенімен, бөлек қызметтерді сипаттайды."
        ]
      },
      {
        "text": [
          "Как прямую меру чувства голода.",
          "As a direct measure of hunger.",
          "Аштықтың тікелей өлшемі ретінде."
        ],
        "detail": [
          "Удержание внимания не измеряет сытость или голод.",
          "Sustained attention is not a measure of satiety or hunger.",
          "Зейінді сақтау тоқтық пен аштықты өлшемейді."
        ]
      },
      {
        "text": [
          "Как подтверждение сохранности всех когнитивных функций.",
          "As confirmation that all cognition is intact.",
          "Бүкіл таным қызметі сақталғанының дәлелі ретінде."
        ],
        "detail": [
          "Невозможность удерживать внимание — конкретное когнитивное затруднение.",
          "Difficulty sustaining attention is a cognitive deficit.",
          "Зейінді ұстай алмау — нақты таным қиындығы."
        ]
      }
    ]
  },
  {
    "key": "image",
    "title": [
      "Анатомический контекст",
      "Anatomical context",
      "Анатомиялық контекст"
    ],
    "data": [
      "На T2-МРТ отмечены двусторонние височные и лобные изменения.",
      "T2 MRI showed bilateral temporal and frontal abnormalities.",
      "T2-МРТ екіжақты самай және маңдай өзгерістерін көрсеткен."
    ],
    "task": [
      "Как связать снимок и поведение?",
      "How should imaging and behavior be related?",
      "Кескін мен әрекетті қалай байланыстырамыз?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Приписать все симптомы одной клетке миндалины.",
          "Attribute all symptoms to one amygdala cell.",
          "Барлық белгіні амигдаланың бір жасушасына жатқызу."
        ],
        "detail": [
          "Изменения охватывали несколько областей с двух сторон.",
          "Findings involved multiple regions bilaterally.",
          "Өзгерістер екі жақтағы бірнеше аймақты қамтыған."
        ]
      },
      {
        "text": [
          "Рассмотреть нарушение распределённой височно-лобной сети.",
          "Consider disruption of a distributed temporal–frontal network.",
          "Таралған самай-маңдай желісінің бұзылуын қарастыру."
        ],
        "detail": [
          "Множественное поражение согласуется с изменением значимости объектов и контролем поведения, но не выделяет один узел.",
          "Multiregional injury fits altered object salience and behavioral control without isolating one node.",
          "Бірнеше аймақ зақымы зат маңызы мен әрекет бақылауының өзгеруіне сай, бірақ бір түйінді бөліп көрсетпейді."
        ]
      },
      {
        "text": [
          "Считать МРТ тестом распознавания голода.",
          "Treat MRI as a hunger-recognition task.",
          "МРТ-ны аштықты тану сынағы деу."
        ],
        "detail": [
          "Структурное изображение не измеряет субъективную потребность в еде.",
          "Structural imaging does not measure subjective hunger.",
          "Құрылымдық бейнелеу субъективті аштықты өлшемейді."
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
      "Авторы описали синдром Клювера–Бьюси после энцефалита.",
      "The authors describe Klüver–Bucy syndrome following encephalitis.",
      "Авторлар энцефалиттен кейінгі Клювер–Бьюси синдромын сипаттаған."
    ],
    "task": [
      "Как ограничить учебный вывод?",
      "How should the teaching conclusion be bounded?",
      "Оқу қорытындысын қалай шектеу керек?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Любое необычное пищевое поведение означает этот синдром.",
          "Any unusual eating behavior implies this syndrome.",
          "Кез келген әдеттен тыс тамақтану осы синдромды білдіреді."
        ],
        "detail": [
          "У отдельного пищевого симптома много возможных причин.",
          "An isolated eating symptom has many possible causes.",
          "Жеке тағамдық белгінің ықтимал себептері көп."
        ]
      },
      {
        "text": [
          "Один признак доказывает анатомическую причину.",
          "One sign proves the anatomical cause.",
          "Бір белгі анатомиялық себепті дәлелдейді."
        ],
        "detail": [
          "Гипероральность не локализует конкретную мозговую структуру сама по себе.",
          "Hyperorality alone does not localize a specific brain structure.",
          "Гипероралдық өздігінен мидың нақты құрылымын анықтамайды."
        ]
      },
      {
        "text": [
          "Картина определяется сочетанием наблюдений и анатомического контекста.",
          "The pattern depends on the combination of observations and anatomical context.",
          "Үлгі бақылаулар үйлесімі мен анатомиялық контекстке тәуелді."
        ],
        "detail": [
          "Оральное исследование предметов после болезни и двусторонние изменения поддерживают ограниченную сетевую интерпретацию.",
          "Object-directed oral exploration and bilateral abnormalities support a bounded network interpretation.",
          "Аурудан кейінгі затты ауызбен зерттеу және екіжақты өзгеріс шектеулі желілік түсіндірмені қолдайды."
        ]
      }
    ]
  }
];
export function m16R39(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Пациента обследовали после лихорадки, головной боли и спутанности. Позднее во время наблюдения появились новые необычные действия с предметами и изменения пищевого поведения.","The patient was assessed after fever, headache, and confusion. New ways of handling objects and altered eating behavior appeared later during observation.","Пациент қызба, бас ауруы және шатасудан кейін тексерілген. Кейін бақылау кезінде заттармен әдеттен тыс әрекеттер мен тамақтану өзгерістері пайда болған."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m16R39Id;
 return {id,moduleId:16,title:["Изменение обращения с предметами","A change in handling objects","Заттармен әрекеттесудің өзгеруі"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Kluver–Bucy Syndrome Following Herpes Simplex Encephalitis, PMC4922926",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC4922926/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-16-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
