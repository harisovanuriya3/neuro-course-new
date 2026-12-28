import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m16R34Id = "recent-event-tract";
const rows = [
  {
    "key": "new",
    "title": [
      "Повторные вопросы",
      "Repeated questions",
      "Қайталанған сұрақтар"
    ],
    "data": [
      "Пациент несколько раз спрашивал дату и события дня, хотя только что слышал ответы.",
      "The patient repeatedly asked the date and what had happened that day despite just hearing the answers.",
      "Пациент жауапты жаңа ғана естісе де, күнді және сол күнгі оқиғаларды бірнеше рет сұрады."
    ],
    "task": [
      "Какой процесс прежде всего вызывает вопрос?",
      "Which process is most directly implicated?",
      "Ең алдымен қандай үдеріс назар аударады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Удержание новой информации.",
          "Retention of new information.",
          "Жаңа ақпаратты сақтау."
        ],
        "detail": [
          "Повторный вопрос вскоре после ответа указывает на трудность сохранения новой информации.",
          "Rapidly repeating a question suggests difficulty retaining new information.",
          "Жауаптан кейін сұрақты тез қайталау жаңа ақпаратты сақтау қиындығын көрсетеді."
        ]
      },
      {
        "text": [
          "Только воспоминание детства.",
          "Only childhood memory.",
          "Тек балалық шақты еске алу."
        ],
        "detail": [
          "Данные относятся к только что сообщённой информации.",
          "These observations concern newly presented information.",
          "Дерек жаңа ғана берілген ақпаратқа қатысты."
        ]
      },
      {
        "text": [
          "Подбор мышечной силы.",
          "Scaling muscle force.",
          "Бұлшықет күшін реттеу."
        ],
        "detail": [
          "Измерения силы не объясняют повторение вопросов.",
          "Force measurements do not explain repeated questions.",
          "Күш өлшемдері сұрақ қайталауын түсіндірмейді."
        ]
      }
    ]
  },
  {
    "key": "past",
    "title": [
      "Недавние события",
      "Recent events",
      "Жуырдағы оқиғалар"
    ],
    "data": [
      "Пациент не помнил часть событий предыдущего дня, но вспоминал другие недавние события.",
      "The patient could not recall part of the previous day but remembered other recent events.",
      "Пациент алдыңғы күннің бір бөлігін есіне түсіре алмай, басқа жуырдағы оқиғаларды есіне алды."
    ],
    "task": [
      "Что добавляет это наблюдение?",
      "What does this observation add?",
      "Бұл бақылау не қосады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Всё прошлое утрачено.",
          "All past memory is lost.",
          "Бүкіл өткен шақ ұмытылған."
        ],
        "detail": [
          "Другие недавние события вспоминались.",
          "Other recent events were recalled.",
          "Басқа жуырдағы оқиғалар есте сақталған."
        ]
      },
      {
        "text": [
          "Дефицит затронул отдельные ранее произошедшие события.",
          "Some previously experienced events were affected.",
          "Бұзылыс бұрын болған кейбір оқиғаны қамтыды."
        ],
        "detail": [
          "Сохранность отдельных воспоминаний не отменяет ограниченного ретроградного компонента.",
          "Preserved memories do not exclude a limited retrograde component.",
          "Кейбір естеліктердің сақталуы шектеулі ретроградтық бөлікті жоққа шығармайды."
        ]
      },
      {
        "text": [
          "Ранее произошедшие события вообще не оценивались.",
          "Previously experienced events were not addressed.",
          "Бұрын болған оқиғалар мүлдем бағаланбады."
        ],
        "detail": [
          "Описание специально сопоставляет разные недавние события.",
          "The report specifically compares different recent events.",
          "Есеп әртүрлі жуырдағы оқиғаларды арнайы салыстырады."
        ]
      }
    ]
  },
  {
    "key": "scan",
    "title": [
      "Первое изображение",
      "Initial imaging",
      "Алғашқы бейнелеу"
    ],
    "data": [
      "Ранняя МРТ выявила небольшую область ограничения диффузии в обеих колоннах переднего свода.",
      "Early MRI showed a small focus of restricted diffusion involving both columns of the anterior fornix.",
      "Ерте МРТ алдыңғы күмбездің екі бағанында диффузия шектеуінің шағын ошағын көрсетті."
    ],
    "task": [
      "Какой анатомический вопрос следует из находки?",
      "What anatomical question follows from this finding?",
      "Бұл деректен қандай анатомиялық сұрақ туындайды?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Повреждены ли оба зрительных нерва?",
          "Were both optic nerves injured?",
          "Екі көру жүйкесі де зақымданған ба?"
        ],
        "detail": [
          "Находка описана в своде, не в зрительных нервах.",
          "The report localizes the finding to the fornix, not the optic nerves.",
          "Есеп өзгерісті көру жүйкесінде емес, күмбезде көрсетеді."
        ]
      },
      {
        "text": [
          "Изолированы ли периферические нервы руки?",
          "Are peripheral arm nerves isolated?",
          "Қолдың шеткі жүйкелері оқшауланған ба?"
        ],
        "detail": [
          "МРТ описывает центральный путь белого вещества.",
          "MRI identifies a central white-matter pathway.",
          "МРТ орталық ақ зат жолын көрсетеді."
        ]
      },
      {
        "text": [
          "Как нарушение проводящего пути может влиять на сеть памяти?",
          "How can tract disruption affect a memory network?",
          "Өткізгіш жолдың бұзылысы жад желісіне қалай әсер етеді?"
        ],
        "detail": [
          "Свод связывает структуры гиппокампальной сети с другими лимбическими и диэнцефальными узлами.",
          "The fornix connects the hippocampal network to other limbic and diencephalic structures.",
          "Күмбез гиппокамп желісін басқа лимбиялық және аралық ми құрылымдарымен байланыстырады."
        ]
      }
    ]
  },
  {
    "key": "follow",
    "title": [
      "Повторное наблюдение",
      "Follow-up observation",
      "Қайталама бақылау"
    ],
    "data": [
      "Симптомы сохранялись; повторная МРТ на пятый день всё ещё выявляла ограничение диффузии.",
      "Symptoms persisted, and repeat MRI on day five still showed restricted diffusion.",
      "Белгілер сақталды, бесінші күнгі қайталама МРТ диффузия шектеуін әлі көрсетті."
    ],
    "task": [
      "Что добавляет срок?",
      "What does the timing add?",
      "Мерзім не қосады?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Нарушение не ограничилось моментом первого осмотра.",
          "The impairment extended beyond the initial examination.",
          "Бұзылыс алғашқы тексеру сәтімен шектелмеді."
        ],
        "detail": [
          "Повторные данные показывают сохранение, но сами по себе не определяют весь дальнейший ход.",
          "Follow-up shows persistence, not the entire subsequent course.",
          "Қайталама дерек сақталуды көрсетеді, бүкіл кейінгі барысын емес."
        ]
      },
      {
        "text": [
          "Симптомы исчезли до первого обследования.",
          "Symptoms had ended before the first examination.",
          "Белгілер алғашқы тексеруге дейін жоғалған."
        ],
        "detail": [
          "В статье указано, что симптомы сохранялись.",
          "The article states that symptoms persisted.",
          "Мақалада белгілердің сақталғаны айтылған."
        ]
      },
      {
        "text": [
          "Эффект был постоянным без возможных изменений.",
          "The effect was fixed and could never change.",
          "Әсер тұрақты және ешқашан өзгермейді."
        ],
        "detail": [
          "Пятый день показывает один отрезок, а не неизменность функции навсегда.",
          "Day five describes one interval, not permanent invariance.",
          "Бесінші күн бір уақыт кезеңін көрсетеді, мәңгі өзгермейтінін емес."
        ]
      }
    ]
  },
  {
    "key": "course",
    "title": [
      "Один месяц",
      "One month",
      "Бір ай"
    ],
    "data": [
      "Через месяц сохранялось лёгкое нарушение эпизодической памяти, хотя состояние улучшилось.",
      "At one month, mild episodic memory impairment persisted despite improvement.",
      "Бір айдан кейін жағдай жақсарса да, эпизодтық жадтың жеңіл бұзылысы сақталды."
    ],
    "task": [
      "Как точно описать ход?",
      "How should the course be described?",
      "Барысты қалай дәл сипаттаймыз?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Полная нормализация.",
          "Complete normalization.",
          "Толық қалыпқа келу."
        ],
        "detail": [
          "Сохранённый дефицит противоречит полной нормализации.",
          "The residual deficit rules out complete normalization.",
          "Қалдық бұзылыс толық қалыпқа келуге сай емес."
        ]
      },
      {
        "text": [
          "Частичное улучшение с остаточным нарушением.",
          "Partial improvement with a residual deficit.",
          "Қалдық бұзылыспен ішінара жақсару."
        ],
        "detail": [
          "Улучшение и сохранность отдельного дефицита не исключают друг друга.",
          "Improvement and residual impairment can coexist.",
          "Жақсару мен қалдық бұзылыс қатар болуы мүмкін."
        ]
      },
      {
        "text": [
          "Никаких изменений.",
          "No change whatsoever.",
          "Ешқандай өзгеріс жоқ."
        ],
        "detail": [
          "Авторы прямо сообщили об улучшении.",
          "The authors explicitly report improvement.",
          "Авторлар жақсаруды нақты хабарлаған."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Механизм и предел",
      "Mechanism and limit",
      "Механизм және шек"
    ],
    "data": [
      "В наблюдении сочетались амнезия и очаг переднего свода.",
      "The case combined amnesia with an anterior fornix lesion.",
      "Жағдайда амнезия мен алдыңғы күмбез ошағы қатар байқалды."
    ],
    "task": [
      "Какой вывод обоснован?",
      "Which conclusion is justified?",
      "Қандай қорытынды негізді?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "В своде доказано хранение всех воспоминаний.",
          "All memories are proven to be stored in the fornix.",
          "Барлық естелік күмбезде сақталатыны дәлелденді."
        ],
        "detail": [
          "Проводящий путь влияет на обмен в сети, не доказывая место хранения всех воспоминаний.",
          "A tract affects network communication without proving where all memories are stored.",
          "Өткізгіш жол желілік алмасуға әсер етеді, бірақ барлық естелік сақтау орнын дәлелдемейді."
        ]
      },
      {
        "text": [
          "Один случай объясняет любую амнезию.",
          "One case explains every amnesia.",
          "Бір жағдай барлық амнезияны түсіндіреді."
        ],
        "detail": [
          "Этиология другого случая требует собственных данных.",
          "Other cases require their own etiologic evidence.",
          "Басқа жағдайдың себебі жеке деректі қажет етеді."
        ]
      },
      {
        "text": [
          "Случай поддерживает вклад связей свода в работу сети эпизодической памяти.",
          "The case supports a contribution of fornix connections to episodic memory circuitry.",
          "Жағдай эпизодтық жад желісінде күмбез байланыстарының үлесін қолдайды."
        ],
        "detail": [
          "Локализация согласуется с нарушением передачи между узлами сети памяти.",
          "The location is consistent with impaired transfer among memory-network nodes.",
          "Зақым орны жад желісі түйіндері арасындағы беріліс бұзылысына сай."
        ]
      }
    ]
  }
];
export function m16R34(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["В опубликованном наблюдении сопоставлены память и результаты обследований в разные сроки.","A published case compares memory and examinations at different times.","Жарияланған жағдайда жад пен әртүрлі мерзімдегі тексерулер салыстырылған."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m16R34Id;
 return {id,moduleId:16,title:["Наблюдения в разные сроки","Observations at different times","Әртүрлі уақыттағы бақылаулар"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Takano et al. Isolated Fornix Infarction with Damage to the Limbic System as a Cause of Persistent Amnesia (2018)",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6266538/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-16-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
