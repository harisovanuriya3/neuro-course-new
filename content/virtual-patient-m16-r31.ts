import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m16R31Id = "scene-binding";
const rows = [
  {
    "key": "items",
    "title": [
      "Названия предметов",
      "Naming objects",
      "Заттарды атау"
    ],
    "data": [
      "Модель называет фонарь, мост и скамью по словесной подсказке.",
      "The model names a lamp, bridge and bench from a verbal cue.",
      "Модель сөздік белгі бойынша шам, көпір мен орындықты атайды."
    ],
    "task": [
      "Что проверено?",
      "What was tested?",
      "Не тексерілді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Доступ к отдельным деталям.",
          "Access to separate details.",
          "Жеке бөлшектерге қолжетімділік."
        ],
        "detail": [
          "Названия получены отдельно, без взаимного расположения.",
          "Names were obtained separately, without spatial relations.",
          "Атаулар өзара орналасусыз жеке алынды."
        ]
      },
      {
        "text": [
          "Связная пространственная сцена.",
          "A coherent spatial scene.",
          "Тұтас кеңістіктік көрініс."
        ],
        "detail": [
          "Перечень предметов не описывает их расположение.",
          "A list does not describe their arrangement.",
          "Тізім орналасуды сипаттамайды."
        ]
      },
      {
        "text": [
          "Воспоминание реального события.",
          "Recall of a real event.",
          "Нақты оқиғаны еске түсіру."
        ],
        "detail": [
          "Никакое произошедшее событие не предъявлялось.",
          "No past event was presented.",
          "Өткен оқиға көрсетілген жоқ."
        ]
      }
    ]
  },
  {
    "key": "layout",
    "title": [
      "Расположение",
      "Arrangement",
      "Орналасу"
    ],
    "data": [
      "В свободном описании три предмета названы, но их взаимное положение не указано.",
      "The free description names three objects but gives no spatial relationships.",
      "Еркін сипаттамада үш зат аталған, бірақ өзара орны көрсетілмеген."
    ],
    "task": [
      "Чего не хватает?",
      "What is missing?",
      "Не жетіспейді?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Названий всех предметов.",
          "Names for all objects.",
          "Барлық зат атауы."
        ],
        "detail": [
          "Все три объекта перечислены.",
          "All three objects were listed.",
          "Үш зат та аталды."
        ]
      },
      {
        "text": [
          "Связей между деталями.",
          "Relations connecting the details.",
          "Бөлшектер арасындағы байланыс."
        ],
        "detail": [
          "Описание фрагментарно, хотя отдельные элементы доступны.",
          "The description is fragmented despite access to individual elements.",
          "Жеке бөлшектер қолжетімді, бірақ сипаттама бөлшектенген."
        ]
      },
      {
        "text": [
          "Способности услышать подсказку.",
          "Ability to hear the cue.",
          "Белгіні есту қабілеті."
        ],
        "detail": [
          "Модель ответила на словесную подсказку.",
          "The model responded to the verbal cue.",
          "Модель сөздік белгіге жауап берді."
        ]
      }
    ]
  },
  {
    "key": "map",
    "title": [
      "Заданная схема",
      "Provided map",
      "Берілген сызба"
    ],
    "data": [
      "Когда схема дана извне, модель верно указывает мост слева от скамьи.",
      "With a supplied map, the model correctly locates the bridge left of the bench.",
      "Дайын сызба берілгенде модель көпірдің орындықтан сол жақта екенін дұрыс көрсетеді."
    ],
    "task": [
      "Что даёт такое сравнение?",
      "What does this contrast show?",
      "Бұл салыстыру не береді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Доказывает восстановление памяти.",
          "It proves restored memory.",
          "Жадтың қалпына келуін дәлелдейді."
        ],
        "detail": [
          "Схема была доступна сейчас; запоминание не проверялось.",
          "The map was present; memorization was not tested.",
          "Сызба қазір қолжетімді; есте сақтау тексерілмеген."
        ]
      },
      {
        "text": [
          "Доказывает отсутствие всякой пространственной функции.",
          "It proves all spatial function is absent.",
          "Барлық кеңістіктік қызмет жоқ екенін дәлелдейді."
        ],
        "detail": [
          "Заданное пространственное отношение указано верно.",
          "A supplied spatial relation was reported correctly.",
          "Берілген кеңістіктік қатынас дұрыс айтылды."
        ]
      },
      {
        "text": [
          "Чтение готовой схемы и построение новой сцены различимы.",
          "Reading a map and constructing a new scene are separable.",
          "Дайын сызбаны оқу мен жаңа көріністі құру ажыратылады."
        ],
        "detail": [
          "Внешняя структура может помочь без самостоятельного построения связей.",
          "External structure may help without self-generated binding.",
          "Сыртқы құрылым байланысты өздігінен құрусыз көмектесе алады."
        ]
      }
    ]
  },
  {
    "key": "features",
    "title": [
      "Одинаковые детали",
      "Matched details",
      "Бірдей бөлшектер"
    ],
    "data": [
      "Два описания содержат те же три объекта; только одно связывает их в общее место.",
      "Two descriptions contain the same three objects; only one binds them into one place.",
      "Екі сипаттамада да бірдей үш зат бар, бірақ тек біреуі оларды бір орынға біріктіреді."
    ],
    "task": [
      "Какой показатель различит ответы?",
      "What measure separates the responses?",
      "Жауаптарды қай көрсеткіш ажыратады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Пространственная связность.",
          "Spatial coherence.",
          "Кеңістіктік тұтастық."
        ],
        "detail": [
          "Связность оценивает, образуют ли детали целую сцену.",
          "Coherence assesses whether elements form a whole scene.",
          "Тұтастық бөлшектердің бір көрініс құруын бағалайды."
        ]
      },
      {
        "text": [
          "Число названных предметов.",
          "Number of named objects.",
          "Аталған зат саны."
        ],
        "detail": [
          "Число одинаково в обоих описаниях.",
          "The count is the same in both descriptions.",
          "Екі сипаттамада да саны тең."
        ]
      },
      {
        "text": [
          "Длина подсказки.",
          "Cue length.",
          "Белгінің ұзындығы."
        ],
        "detail": [
          "Подсказка та же; отличается организация ответа.",
          "The cue is the same; response organization differs.",
          "Белгі бірдей, жауаптың ұйымдасуы өзгеше."
        ]
      }
    ]
  },
  {
    "key": "novel",
    "title": [
      "Новое или старое",
      "New or remembered",
      "Жаңа ма, естелік пе"
    ],
    "data": [
      "Подсказка требует придумать новое место, а не вспоминать известное.",
      "The cue asks for a new place, not recall of a known one.",
      "Белгі таныс орынды еске алуды емес, жаңа орын құруды сұрайды."
    ],
    "task": [
      "Что позволяет оценить проба?",
      "What can this task assess?",
      "Бұл тапсырма нені бағалайды?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Точность воспоминания о прошлом.",
          "Accuracy of past recall.",
          "Өткенді еске түсіру дәлдігін."
        ],
        "detail": [
          "Заданного прошлого эпизода для сверки нет.",
          "No specified past episode is available for checking recall.",
          "Еске түсіруді тексеретін берілген өткен эпизод жоқ."
        ]
      },
      {
        "text": [
          "Построение сцены из разрозненных элементов.",
          "Construction of a scene from separate elements.",
          "Бөлек бөлшектерден көрініс құруды."
        ],
        "detail": [
          "Новая сцена требует организации деталей, а не повторения готового эпизода.",
          "A new scene requires organizing details rather than repeating a stored episode.",
          "Жаңа көрініс дайын эпизодты қайталауды емес, бөлшектерді ұйымдастыруды талап етеді."
        ]
      },
      {
        "text": [
          "Распознавание знакомого лица.",
          "Recognition of a familiar face.",
          "Таныс бетті тануды."
        ],
        "detail": [
          "В пробе нет лиц.",
          "The task contains no faces.",
          "Тапсырмада беттер жоқ."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Граница модели",
      "Model limits",
      "Модель шегі"
    ],
    "data": [
      "Описания и результаты сгенерированы тренажёром.",
      "Descriptions and outcomes are generated by the simulator.",
      "Сипаттамалар мен нәтижелерді симулятор жасаған."
    ],
    "task": [
      "Какой вывод корректен?",
      "What conclusion is justified?",
      "Қандай қорытынды негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Модель диагностирует повреждение гиппокампа.",
          "The model diagnoses hippocampal injury.",
          "Модель гиппокамп зақымын анықтайды."
        ],
        "detail": [
          "Вымышленные ответы не локализуют поражение у человека.",
          "Fictional responses do not localize injury in a person.",
          "Ойдан шығарылған жауап адамдағы зақым орнын анықтамайды."
        ]
      },
      {
        "text": [
          "Гиппокамп — единственное место воображения.",
          "The hippocampus is the sole site of imagination.",
          "Гиппокамп қиялдың жалғыз орны."
        ],
        "detail": [
          "Построение сцены опирается на сеть, не на изолированный центр.",
          "Scene construction relies on a network rather than a single center.",
          "Көрініс құру жеке орталыққа емес, желіге сүйенеді."
        ]
      },
      {
        "text": [
          "Детали и их пространственное связывание можно оценивать раздельно.",
          "Detail access and spatial binding can be assessed separately.",
          "Бөлшектер мен олардың кеңістіктік байланысын бөлек бағалауға болады."
        ],
        "detail": [
          "Сравнение различает количество элементов и организацию целой сцены.",
          "The comparison separates element count from organization of the whole scene.",
          "Салыстыру бөлшек санын және тұтас көріністің ұйымдасуын ажыратады."
        ]
      }
    ]
  }
];
export function m16R31(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Тренажёр сравнивает несколько описаний условных мест.","A simulator compares descriptions of fictional places.","Симулятор ойдан шығарылған орындардың сипаттамаларын салыстырады."][i];
 const bounds=["Учебная симуляция. Все записи и числа вымышлены.","Teaching simulation. All recordings and values are fictional.","Оқу симуляциясы. Барлық жазба мен сандар ойдан шығарылған."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m16R31Id;
 return {id,moduleId:16,title:["Описание новой сцены","Describing a new scene","Жаңа көріністі сипаттау"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Hassabis et al. (2007). Patients with hippocampal amnesia cannot imagine new experiences. PMID 17229836",href:"https://pubmed.ncbi.nlm.nih.gov/17229836/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-16-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
