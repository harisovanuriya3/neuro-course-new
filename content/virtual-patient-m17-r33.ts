import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m17R33Id = "second-word-window";
const rows = [
  {
    "key": "first",
    "title": [
      "Первое слово",
      "First word",
      "Бірінші сөз"
    ],
    "data": [
      "Обе группы моделей одинаково распознают первое слово.",
      "Both model groups identify the first word equally well.",
      "Модельдердің екі тобы да бірінші сөзді бірдей таниды."
    ],
    "task": [
      "Зачем нужна эта проба?",
      "Why include this measure?",
      "Бұл өлшем не үшін керек?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Проверить сопоставимость первой цели.",
          "Check comparability on the first target.",
          "Бірінші нысананың салыстырмалылығын тексеру."
        ],
        "detail": [
          "Равный результат уменьшает вероятность спутать различия второй цели с провалом первой.",
          "Matching first-target performance reduces a first-target confound.",
          "Бірінші нысанадағы тең нәтиже екіншісіндегі айырманы бірінші тапсырма қатесімен шатастырмауға көмектеседі."
        ]
      },
      {
        "text": [
          "Установить смысл второго слова.",
          "Establish the second word’s meaning.",
          "Екінші сөздің мағынасын анықтау."
        ],
        "detail": [
          "Первое слово не устанавливает смысл второго.",
          "The first word does not establish the second word’s meaning.",
          "Бірінші сөз екінші сөздің мағынасын анықтамайды."
        ]
      },
      {
        "text": [
          "Определить силу эмоционального переживания.",
          "Measure strength of emotional experience.",
          "Эмоциялық сезім күшін анықтау."
        ],
        "detail": [
          "Распознавание слова не измеряет субъективное переживание.",
          "Word identification does not measure subjective experience.",
          "Сөзді тану субъективті сезімді өлшемейді."
        ]
      }
    ]
  },
  {
    "key": "gap",
    "title": [
      "Короткий интервал",
      "Short interval",
      "Қысқа аралық"
    ],
    "data": [
      "При коротком интервале в базовой модели второе нейтральное слово замечают реже, чем при длинном.",
      "In the baseline model, a neutral second word is reported less often at a short interval than at a long one.",
      "Бастапқы модельде бейтарап екінші сөз қысқа аралықта ұзақ аралыққа қарағанда сирек байқалады."
    ],
    "task": [
      "Какой эффект виден?",
      "What effect is shown?",
      "Қандай әсер байқалды?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Нарушение чтения при любом времени.",
          "Reading failure at all timings.",
          "Кез келген уақытта оқу бұзылысы."
        ],
        "detail": [
          "При длинном интервале распознавание лучше.",
          "Identification improves at long separation.",
          "Ұзақ аралықта тану жақсырақ."
        ]
      },
      {
        "text": [
          "Ограничение внимания на коротком интервале.",
          "An attention limit at short spacing.",
          "Қысқа аралықтағы зейін шектеуі."
        ],
        "detail": [
          "В модели две цели конкурируют во времени: это аналог мигания внимания.",
          "The modeled targets compete in time, illustrating the attentional blink.",
          "Модельдегі нысаналар уақыт бойынша бәсекелеседі, бұл зейіннің қысқа үзілуін көрсетеді."
        ]
      },
      {
        "text": [
          "Неспособность назвать первое слово.",
          "Inability to name the first word.",
          "Бірінші сөзді атай алмау."
        ],
        "detail": [
          "Результат относится ко второй цели.",
          "The result concerns the second target.",
          "Нәтиже екінші нысанаға қатысты."
        ]
      }
    ]
  },
  {
    "key": "valence",
    "title": [
      "Два типа слова",
      "Two word types",
      "Сөздің екі түрі"
    ],
    "data": [
      "На коротком интервале базовая модель чаще замечает эмоционально значимое второе слово, чем нейтральное; в сравнительной модели преимущества нет.",
      "At short spacing, the baseline model reports a salient second word more often than a neutral one; the comparison model has no advantage.",
      "Қысқа аралықта бастапқы модель эмоциялық маңызы бар екінші сөзді бейтарап сөзден жиірек байқайды; салыстыру моделінде артықшылық жоқ."
    ],
    "task": [
      "Что различается между моделями?",
      "What differs between the models?",
      "Модельдер арасында не өзгеше?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Время предъявления слов.",
          "Word presentation timing.",
          "Сөзді көрсету уақыты."
        ],
        "detail": [
          "Сравнение проведено при одинаковом интервале.",
          "The comparison uses the same interval.",
          "Салыстыру бірдей аралықта жүргізілген."
        ]
      },
      {
        "text": [
          "Значение всех слов утрачено.",
          "Meaning of all words is lost.",
          "Барлық сөздің мағынасы жоғалған."
        ],
        "detail": [
          "Этот результат касается обнаружения, не понимания значения.",
          "This result concerns detection, not comprehension.",
          "Бұл нәтиже мағынаны түсінуге емес, байқауға қатысты."
        ]
      },
      {
        "text": [
          "Преимущество значимого сигнала при дефиците внимания.",
          "The advantage of a salient cue under limited attention.",
          "Зейін шектеулі кезде маңызды белгінің артықшылығы."
        ],
        "detail": [
          "Различие ограничено преимуществом одного типа второй цели.",
          "The difference concerns the advantage for one kind of second target.",
          "Айырма екінші нысананың бір түрінің артықшылығына қатысты."
        ]
      }
    ]
  },
  {
    "key": "meaning",
    "title": [
      "Вне потока",
      "Outside the stream",
      "Ағыннан тыс"
    ],
    "data": [
      "Если слова предъявлены отдельно, обе модели различают их эмоциональное значение.",
      "When words appear alone, both models distinguish their emotional meaning.",
      "Сөздер бөлек берілсе, екі модель де олардың эмоциялық мағынасын ажыратады."
    ],
    "task": [
      "Какую гипотезу это ослабляет?",
      "Which hypothesis does this weaken?",
      "Бұл қай болжамды әлсіретеді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Что утрачено понимание значения слов.",
          "That word meaning is no longer understood.",
          "Сөз мағынасы түсінілмейді деген болжамды."
        ],
        "detail": [
          "Значение различается, когда конкуренции быстрых целей нет.",
          "Meaning is distinguished without rapid target competition.",
          "Жылдам нысана бәсекесі болмаса, мағына ажыратылады."
        ]
      },
      {
        "text": [
          "Что внимание ограничено временем.",
          "That attention is limited in time.",
          "Зейін уақытпен шектеледі деген болжамды."
        ],
        "detail": [
          "Изолированное слово не проверяет взаимодействие двух целей во времени.",
          "An isolated word does not test temporal competition between targets.",
          "Жеке сөз екі нысананың уақыттық бәсекесін тексермейді."
        ]
      },
      {
        "text": [
          "Что нужен контроль первой цели.",
          "That a first-target control is needed.",
          "Бірінші нысананы бақылау қажет деген болжамды."
        ],
        "detail": [
          "Семантическая проба и контроль первой цели отвечают на разные вопросы.",
          "The semantic probe and first-target control answer different questions.",
          "Мағына сынамасы мен бірінші нысана бақылауы әртүрлі сұраққа жауап береді."
        ]
      }
    ]
  },
  {
    "key": "matching",
    "title": [
      "Контроль слов",
      "Word control",
      "Сөздерді бақылау"
    ],
    "data": [
      "Два списка в тренажёре уравнены по длине слова и времени показа.",
      "The two simulated lists are matched in word length and display time.",
      "Симуляторда екі тізім сөз ұзындығы мен көрсету уақыты бойынша тең."
    ],
    "task": [
      "Что контролирует такой дизайн?",
      "What does this design control?",
      "Мұндай дизайн нені бақылайды?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Все различия в опыте и памяти.",
          "All differences in experience and memory.",
          "Тәжірибе мен жадтың барлық айырмасын."
        ],
        "detail": [
          "Два совпадения не покрывают все возможные различия слов.",
          "Matching two properties does not address every possible word difference.",
          "Екі қасиетті теңестіру сөздердің барлық ықтимал айырмасын қамтымайды."
        ]
      },
      {
        "text": [
          "Два заданных свойства стимулов.",
          "Two specified stimulus properties.",
          "Стимулдың берілген екі қасиетін."
        ],
        "detail": [
          "Длина и экспозиция не должны объяснять различие между списками сами по себе.",
          "Length and exposure should not themselves explain the list contrast.",
          "Ұзындық пен көрсету уақыты тізім айырмасын өздігінен түсіндірмеуі тиіс."
        ]
      },
      {
        "text": [
          "Обязательное преимущество любого эмоционального слова.",
          "A guaranteed advantage for every emotional word.",
          "Кез келген эмоциялық сөздің міндетті артықшылығын."
        ],
        "detail": [
          "Согласование параметров не гарантирует определённого результата.",
          "Matching stimulus parameters does not guarantee an outcome.",
          "Параметрлерді теңестіру нәтижеге кепіл емес."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница модели",
      "Model limit",
      "Модель шегі"
    ],
    "data": [
      "Привилегия значимой цели показана только для одного условия тренажёра.",
      "A salient-target advantage is shown in one simulator condition only.",
      "Маңызды нысана артықшылығы симулятордың бір жағдайында ғана көрсетілді."
    ],
    "task": [
      "Чего нельзя обобщать?",
      "What should not be generalized?",
      "Нені жалпылауға болмайды?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Что пример различает обнаружение и понимание.",
          "That the example separates detection and understanding.",
          "Мысал байқау мен түсінуді ажырататынын."
        ],
        "detail": [
          "Сравнение потока и отдельного предъявления именно это демонстрирует.",
          "The stream-versus-isolated contrast does demonstrate that distinction.",
          "Ағын мен жеке көрсету салыстыруы осы айырманы көрсетеді."
        ]
      },
      {
        "text": [
          "Что ответ зависел от интервала в базовой модели.",
          "That timing mattered in the baseline model.",
          "Бастапқы модельде жауап аралыққа тәуелді болғанын."
        ],
        "detail": [
          "Короткий и длинный интервалы действительно дали разные результаты.",
          "Short and long spacing did differ in the model.",
          "Қысқа және ұзақ аралықта нәтиже өзгеше болды."
        ]
      },
      {
        "text": [
          "Что любая эмоциональная задача зависит от одного узла.",
          "That every emotional task depends on a single node.",
          "Әр эмоциялық тапсырма бір түйінге тәуелді дегенді."
        ],
        "detail": [
          "Вывод касается данного задания и не локализует все эмоциональные эффекты.",
          "The finding is task-specific and does not localize all emotional effects.",
          "Тұжырым осы тапсырмаға тән, барлық эмоциялық әсер орнын анықтамайды."
        ]
      }
    ]
  }
];
export function m17R33(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Тренажёр показывает результаты для двух отмеченных слов в быстром потоке.","A simulator shows results for two marked words in a rapid stream.","Симулятор жылдам ағындағы екі белгіленген сөздің нәтижесін көрсетеді."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m17R33Id;
 return {id,moduleId:17,title:["Два слова в потоке","Two words in a stream","Ағындағы екі сөз"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Anderson & Phelps (2001). Lesions of the human amygdala impair enhanced perception of emotionally salient events. PMID 11357132",href:"https://pubmed.ncbi.nlm.nih.gov/11357132/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-17-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
