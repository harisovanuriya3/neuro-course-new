import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m15R28Id = "circadian-phase-marker";
const rows = [
  {
    "key": "marker",
    "title": [
      "Выбрать метку",
      "Choose a marker",
      "Белгіні таңдау"
    ],
    "data": [
      "В слабом свете начало подъёма мелатонина отмечено в 21:00; сон по расписанию в 23:00.",
      "In dim light, melatonin onset is 21:00; scheduled sleep is 23:00.",
      "Күңгірт жарықта мелатониннің көтерілуі 21:00-де, жоспарлы ұйқы 23:00-де."
    ],
    "task": [
      "Что служит меткой фазы в этой модели?",
      "What marks phase here?",
      "Бұл модельде фазаны не белгілейді?"
    ],
    "correct": 1,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Время по расписанию.",
          "Scheduled bedtime.",
          "Жоспарлы ұйқы уақыты."
        ],
        "detail": [
          "Расписание может меняться без сдвига эндогенного ритма.",
          "Schedule can change without shifting the endogenous rhythm.",
          "Кесте эндогендік ырғақ ығыспай-ақ өзгеруі мүмкін."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Начало подъёма мелатонина.",
          "Melatonin onset.",
          "Мелатонин көтеріле бастаған сәт."
        ],
        "detail": [
          "Начало подъёма в слабом свете задаёт метку, которую сравнивают между днями.",
          "Dim-light onset provides a marker to compare across days.",
          "Күңгірт жарықтағы көтерілу басы күндер арасында салыстырылатын белгі береді."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Максимальная концентрация.",
          "Maximum concentration.",
          "Ең жоғары концентрация."
        ],
        "detail": [
          "В этой записи максимум не указан; амплитуда и время различны.",
          "No maximum is given; amplitude and timing are different.",
          "Жазбада максимум берілмеген; амплитуда мен уақыт бөлек."
        ]
      }
    ]
  },
  {
    "key": "delay",
    "title": [
      "Направление сдвига",
      "Direction of shift",
      "Ығысу бағыты"
    ],
    "data": [
      "На следующей оценке в слабом свете метка сместилась с 21:00 на 22:00.",
      "At the next dim-light assessment the marker moves from 21:00 to 22:00.",
      "Күңгірт жарықта келесі бағалауда белгі 21:00-ден 22:00-ге ауысты."
    ],
    "task": [
      "Как описать изменение?",
      "How should the change be described?",
      "Өзгерісті қалай сипаттайсыз?"
    ],
    "correct": 0,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Задержка фазы на час.",
          "A one-hour phase delay.",
          "Фаза бір сағатқа кешікті."
        ],
        "detail": [
          "Та же метка наступила на час позже.",
          "The same marker occurred one hour later.",
          "Сол белгі бір сағат кейін пайда болды."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Опережение фазы на час.",
          "A one-hour phase advance.",
          "Фаза бір сағатқа ілгеріледі."
        ],
        "detail": [
          "Опережение означало бы более раннее время.",
          "An advance would mean an earlier time.",
          "Ілгерілеу ертерек уақытты білдіреді."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Удлинение периода на час доказано.",
          "The period increased by one hour.",
          "Период бір сағатқа ұзарды."
        ],
        "detail": [
          "Один сдвиг фазы не определяет длительность периода.",
          "One phase shift does not establish period length.",
          "Фазаның бір ығысуы период ұзақтығын анықтамайды."
        ]
      }
    ]
  },
  {
    "key": "contrast",
    "title": [
      "Разная фаза воздействия",
      "Different exposure phase",
      "Әсердің әртүрлі фазасы"
    ],
    "data": [
      "Два модельных импульса одинаковы: около биологического вечера метка позже на час, около биологического утра раньше на час.",
      "Matched simulated pulses yield a marker one hour later near biological evening and one hour earlier near biological morning.",
      "Бірдей модельдік импульс биологиялық кеште белгіні бір сағат кешіктірді, ал биологиялық таңға жуық бір сағат ілгерілетті."
    ],
    "task": [
      "Чем различаются условия?",
      "What differs between the conditions?",
      "Жағдайлар немен ерекшеленеді?"
    ],
    "correct": 2,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Интенсивностью света.",
          "Light intensity.",
          "Жарық қарқындылығымен."
        ],
        "detail": [
          "Импульсы имеют одинаковую интенсивность в модели.",
          "Pulse intensity is matched in the model.",
          "Модельде импульс қарқындылығы бірдей."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Одинаковым сдвигом в обеих пробах.",
          "The same shift in both trials.",
          "Екі сынамадағы бірдей ығысумен."
        ],
        "detail": [
          "Один сдвиг позже, второй раньше.",
          "One shift is later; the other earlier.",
          "Бірі кейін, екіншісі ерте."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Фазой внутренних часов при воздействии.",
          "Internal clock phase at exposure.",
          "Әсер кезіндегі ішкі сағат фазасымен."
        ],
        "detail": [
          "Знак ответа зависит от фазы, несмотря на одинаковый стимул.",
          "The shift sign depends on phase despite matched stimulation.",
          "Бірдей әсерге қарамастан ығысу таңбасы фазаға тәуелді."
        ]
      }
    ]
  },
  {
    "key": "masking",
    "title": [
      "Подавление или сдвиг?",
      "Suppression or shift?",
      "Басылу ма, ығысу ма?"
    ],
    "data": [
      "В отдельной модели мелатонин снижается во время света, но на следующий день метка в слабом свете остаётся 21:00.",
      "In a separate model melatonin falls during light, but next-day dim-light onset is still 21:00.",
      "Бөлек модельде жарық кезінде мелатонин төмендеді, бірақ келесі күні күңгірт жарықтағы белгі 21:00 болып қалды."
    ],
    "task": [
      "Какой вывод поддерживают данные?",
      "What do the data support?",
      "Деректер нені қолдайды?"
    ],
    "correct": 0,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Временное подавление без обнаруженного сдвига метки.",
          "Transient suppression without a detected marker shift.",
          "Белгінің ығысуы байқалмай, уақытша басылу болды."
        ],
        "detail": [
          "Немедленное падение уровня не равно изменению времени подъёма.",
          "An acute drop in concentration is not a change in onset time.",
          "Деңгейдің сол сәтте төмендеуі басталу уақытының өзгерісіне тең емес."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Устойчивое опережение фазы.",
          "A lasting phase advance.",
          "Фаза тұрақты ілгеріледі."
        ],
        "detail": [
          "На следующий день метка не стала раньше.",
          "The marker is not earlier the next day.",
          "Келесі күні белгі ертерек болған жоқ."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Полное прекращение ритма.",
          "Complete cessation of the rhythm.",
          "Ырғақ толық тоқтады."
        ],
        "detail": [
          "Метка подъёма на следующий день сохранена.",
          "An onset marker is still visible the next day.",
          "Келесі күні көтерілу белгісі сақталған."
        ]
      }
    ]
  },
  {
    "key": "control",
    "title": [
      "Контроль дрейфа",
      "Control for drift",
      "Өздігінен ығысуды бақылау"
    ],
    "data": [
      "Без светового импульса контрольная ветка сохраняет отметку 21:00 при той же процедуре измерения.",
      "Without a light pulse, the control retains 21:00 with the same assessment procedure.",
      "Жарық импульсінсіз бақылау тармағында сол өлшеу әдісімен белгі 21:00-де сақталады."
    ],
    "task": [
      "Что добавляет контроль?",
      "What does the control add?",
      "Бақылау не қосады?"
    ],
    "correct": 1,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Определяет универсальную дозу света.",
          "It sets a universal light dose.",
          "Әмбебап жарық мөлшерін анықтайды."
        ],
        "detail": [
          "Контроль не сравнивает дозы и не даёт рекомендаций.",
          "The control does not compare doses or support recommendations.",
          "Бақылау мөлшерлерді салыстырмайды және ұсыныс бермейді."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Показывает стабильность метки без импульса в этой модели.",
          "It shows marker stability without a pulse in this model.",
          "Бұл модельде импульссіз белгінің тұрақтылығын көрсетеді."
        ],
        "detail": [
          "Если метод тот же, стабильный контроль ослабляет версию о дрейфе измерения.",
          "With a matched procedure, stable controls argue against measurement drift.",
          "Әдіс бірдей болса, тұрақты бақылау өлшеу ауытқуы болжамын әлсіретеді."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Подтверждает, что расписание переведено на час.",
          "It confirms the schedule changed by an hour.",
          "Кестенің бір сағатқа өзгергенін растайды."
        ],
        "detail": [
          "Меняется модельный стимул; сдвиг расписания не показан.",
          "The simulated input differs; no schedule shift is shown.",
          "Модельдік әсер өзгереді; кесте ығысуы көрсетілмеген."
        ]
      }
    ]
  },
  {
    "key": "limit",
    "title": [
      "Итог модели",
      "Model conclusion",
      "Модель қорытындысы"
    ],
    "data": [
      "Сравнены условные метки, а не нарушения сна у людей.",
      "The comparison used simulated markers, not sleep disorders in people.",
      "Адамдардағы ұйқы бұзылысы емес, шартты белгілер салыстырылды."
    ],
    "task": [
      "Как сформулировать ограниченный вывод?",
      "What is the bounded conclusion?",
      "Шектеулі қорытынды қалай тұжырымдалады?"
    ],
    "correct": 2,
    "options": [
      {
        "key": "branch-1",
        "text": [
          "Эффект всегда одинаков по местным часам.",
          "The effect is always the same by local time.",
          "Жергілікті уақыт бойынша әсер әрдайым бірдей."
        ],
        "detail": [
          "Биологическая фаза и время на часах не обязательно совпадают.",
          "Biological phase and clock time need not align.",
          "Биологиялық фаза мен сағат уақыты міндетті түрде сәйкес емес."
        ]
      },
      {
        "key": "branch-2",
        "text": [
          "Одно измерение уровня заменяет оценку фазы.",
          "One concentration measurement replaces phase assessment.",
          "Бір деңгей өлшемі фазаны бағалауды алмастырады."
        ],
        "detail": [
          "Нужны временная метка и повторная оценка в тех же условиях.",
          "A timing marker and a repeat assessment under matched conditions are needed.",
          "Уақыт белгісі және бірдей жағдайда қайталама бағалау керек."
        ]
      },
      {
        "key": "branch-3",
        "text": [
          "Направление сдвига зависит от фазы; острое подавление не тождественно сдвигу.",
          "Shift direction depends on phase; acute suppression is not a phase shift.",
          "Ығысу бағыты фазаға тәуелді; жедел басылу фаза ығысуымен бірдей емес."
        ],
        "detail": [
          "Вывод различает два наблюдаемых эффекта, не назначая вмешательств.",
          "This distinguishes two observed effects without prescribing an intervention.",
          "Қорытынды шара ұсынбай, байқалған екі әсерді ажыратады."
        ]
      }
    ]
  }
];
export function m15R28(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["Модель показывает записи биологического ритма в нескольких условиях.","The model displays biological-rhythm recordings under several conditions.","Модель әртүрлі жағдайдағы биологиялық ырғақ жазбаларын көрсетеді."][i];
 const bounds=["Учебная симуляция. Числа и дорожки вымышлены; клинических данных нет.","Teaching simulation. Numbers and traces are fictional; no clinical data are used.","Оқу симуляциясы. Сандар мен жазбалар ойдан шығарылған; клиникалық дерек жоқ."][i];
 const hint=["Сначала объясните ответ по наблюдениям.","Explain your choice from the observations first.","Алдымен таңдауыңызды бақылауларға сүйеніп түсіндіріңіз."][i];
 const feedbackLead=["Сопоставьте вывод с моделью: ","Compare the inference with the model: ","Тұжырымды модельмен салыстырыңыз: "][i];
 return {id:m15R28Id,moduleId:15,title:["Две записи мелатонина","Two melatonin records","Мелатониннің екі жазбасы"][i],visualProfile:null,patient:["Виртуальный участник","Virtual participant","Виртуалды қатысушы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"simulation",documented:[],adaptationNote:bounds,citations:[{title:"Khalsa et al. (2003), PMID 12717008",href:"https://pubmed.ncbi.nlm.nih.gov/12717008/"}]},
 stages:rows.map((r):VirtualPatientStage=>{
  const id="vp-15-"+m15R28Id+"-"+r.key;
  return {id,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,
   options:r.options.map(o=>({id:id+"-"+o.key,text:o.text[i],response:o.detail[i],feedback:feedbackLead+o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]};
 })};
}
