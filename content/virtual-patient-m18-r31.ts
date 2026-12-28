import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";
export const m18R31Id = "handwriting-output";
const rows = [
  {
    "key": "writing",
    "title": [
      "Письмо от руки",
      "Handwriting",
      "Қолмен жазу"
    ],
    "data": [
      "В первом случае рукописные буквы формировались медленно, с искажениями и незавершёнными элементами.",
      "In case 1, handwriting was slow, with distorted and incomplete letters.",
      "Бірінші жағдайда қолмен жазылған әріптер баяу, бұрмаланып әрі толық аяқталмай қалыптасты."
    ],
    "task": [
      "Что непосредственно наблюдали?",
      "What was directly observed?",
      "Тікелей не байқалды?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Нарушение формирования букв.",
          "Impaired letter formation.",
          "Әріп пішінін қалыптастыру бұзылысы."
        ],
        "detail": [
          "Неполные и искажённые буквы характеризуют графический выход.",
          "Incomplete and distorted letters characterize written output.",
          "Аяқталмаған, бұрмаланған әріптер жазу нәтижесін сипаттайды."
        ]
      },
      {
        "text": [
          "Непонимание устной речи.",
          "Failure to understand speech.",
          "Ауызша тілді түсінбеу."
        ],
        "detail": [
          "Эта проба не измеряет понимание речи.",
          "This task does not assess spoken comprehension.",
          "Бұл тапсырма ауызша тілді түсінуді өлшемейді."
        ]
      },
      {
        "text": [
          "Утрату зрения.",
          "Loss of vision.",
          "Көрудің жоғалуы."
        ],
        "detail": [
          "Форма букв сама по себе не устанавливает зрительный дефицит.",
          "Letter form alone does not establish visual loss.",
          "Әріп пішіні көрудің жоғалуын дәлелдемейді."
        ]
      }
    ]
  },
  {
    "key": "spelling",
    "title": [
      "По буквам вслух",
      "Oral spelling",
      "Дауыстап әріптеу"
    ],
    "data": [
      "Способность произнести буквы слова по порядку была сохранена.",
      "Oral spelling was preserved.",
      "Сөзді әріп ретімен дауыстап айту сақталған."
    ],
    "task": [
      "Что поддерживает этот контраст?",
      "What does this contrast support?",
      "Бұл айырмашылық нені қолдайды?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Орфография полностью утрачена.",
          "Spelling knowledge is entirely lost.",
          "Емле білімі түгел жоғалған."
        ],
        "detail": [
          "Сохранное устное перечисление букв не согласуется с полной утратой орфографии.",
          "Preserved oral spelling argues against complete loss of spelling knowledge.",
          "Дауыстап әріптеудің сақталуы емленің толық жоғалуына сай емес."
        ]
      },
      {
        "text": [
          "Порядок букв доступен без рукописного выхода.",
          "Letter order is accessible without handwriting.",
          "Әріп реті қолмен жазбай-ақ қолжетімді."
        ],
        "detail": [
          "Получение буквенной последовательности отличается от формирования знаков рукой.",
          "Accessing letter order differs from forming strokes by hand.",
          "Әріп ретін табу мен таңбаны қолмен қалыптастыру бөлек."
        ]
      },
      {
        "text": [
          "Письмо и спеллинг одинаково нарушены.",
          "Handwriting and oral spelling are equally impaired.",
          "Қолмен жазу мен әріптеу бірдей бұзылған."
        ],
        "detail": [
          "Два способа ответа дали разные результаты.",
          "The two response modes gave different results.",
          "Екі жауап беру тәсілі әртүрлі нәтиже берді."
        ]
      }
    ]
  },
  {
    "key": "copy",
    "title": [
      "Копирование",
      "Copying",
      "Көшіру"
    ],
    "data": [
      "Копирование также было нарушено; образец письма был доступен.",
      "Copying was impaired even with a written model available.",
      "Жазу үлгісі болғанымен, көшіру де бұзылған."
    ],
    "task": [
      "Почему это полезное сравнение?",
      "Why is this comparison useful?",
      "Бұл салыстыру неге пайдалы?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Оно оценивает только слух.",
          "It assesses hearing alone.",
          "Ол тек естуді бағалайды."
        ],
        "detail": [
          "Копирование даёт зрительный, а не только слуховой вход.",
          "Copying provides visual rather than purely auditory input.",
          "Көшіру тек есту емес, көру кірісін береді."
        ]
      },
      {
        "text": [
          "Доступный образец устранил нарушение.",
          "A visible model removed the deficit.",
          "Көрінетін үлгі бұзылысты жойды."
        ],
        "detail": [
          "По отчёту копирование осталось нарушенным.",
          "Copying remained impaired in the report.",
          "Есепте көшіру бұзылысы сақталған."
        ]
      },
      {
        "text": [
          "Наличие образца не устранило трудность формирования букв.",
          "A model did not remove the letter-formation difficulty.",
          "Үлгі әріп қалыптастыру қиындығын жоймады."
        ],
        "detail": [
          "Трудность не ограничилась извлечением слова без зрительной опоры.",
          "Difficulty was not limited to retrieving a word without a visual model.",
          "Қиындық сөзді көру үлгісінсіз еске түсірумен шектелмеді."
        ]
      }
    ]
  },
  {
    "key": "dexterity",
    "title": [
      "Другие движения",
      "Other actions",
      "Басқа әрекеттер"
    ],
    "data": [
      "В первом случае сохранялась возможность завязать шнурки и застегнуть рубашку.",
      "In case 1, tying shoelaces and buttoning a shirt remained possible.",
      "Бірінші жағдайда бау байлау мен жейде түймелеу сақталған."
    ],
    "task": [
      "Как это влияет на гипотезу общей неловкости?",
      "How does this affect a general clumsiness hypothesis?",
      "Бұл жалпы епсіздік болжамына қалай әсер етеді?"
    ],
    "correct": 0,
    "options": [
      {
        "text": [
          "Некоторые другие сложные движения сохранены.",
          "Some other skilled actions are preserved.",
          "Кейбір басқа күрделі қимылдар сақталған."
        ],
        "detail": [
          "Контроль других навыков ограничивает вывод проверенными действиями.",
          "These skilled-action controls narrow the interpretation to the tested actions.",
          "Дағды бақылауы тұжырымды тексерілген әрекеттермен шектейді."
        ]
      },
      {
        "text": [
          "Все тонкие движения утрачены.",
          "All fine movements are lost.",
          "Барлық ұсақ қимыл жоғалған."
        ],
        "detail": [
          "Эти два действия прямо противоречат полной утрате.",
          "Both actions contradict complete loss.",
          "Екі әрекет те толық жоғалуға қайшы."
        ]
      },
      {
        "text": [
          "Письмо по этому признаку нормально.",
          "This proves handwriting is normal.",
          "Бұл жазудың қалыпты екенін дәлелдейді."
        ],
        "detail": [
          "Обычные действия могут сохраниться при нарушении письма.",
          "Everyday actions can persist despite impaired handwriting.",
          "Күнделікті әрекеттер жазу бұзылғанда да сақталуы мүмкін."
        ]
      }
    ]
  },
  {
    "key": "imaging",
    "title": [
      "МРТ",
      "MRI",
      "МРТ"
    ],
    "data": [
      "МРТ выявила лакунарный инфаркт в левом подкорковом белом веществе островковой области.",
      "MRI identified a lacunar infarct in left insular subcortical white matter.",
      "МРТ сол аралша аймағының қыртысасты ақ затында лакунарлық инфаркт анықтады."
    ],
    "task": [
      "Что добавляет МРТ?",
      "What does MRI add?",
      "МРТ не қосады?"
    ],
    "correct": 1,
    "options": [
      {
        "text": [
          "Она напрямую измеряет орфографию.",
          "It directly measures spelling ability.",
          "Ол емлені тікелей өлшейді."
        ],
        "detail": [
          "Орфографию оценивало отдельное устное задание.",
          "A separate oral task assessed spelling.",
          "Емле бөлек ауызша тапсырмамен бағаланды."
        ]
      },
      {
        "text": [
          "Она даёт анатомические данные, отличные от поведенческой пробы.",
          "It provides anatomy distinct from behavioral testing.",
          "Ол мінез-құлық сынамасынан бөлек анатомиялық дерек береді."
        ],
        "detail": [
          "Расположение поражения информирует гипотезу о путях письменного выхода.",
          "Lesion location informs hypotheses about writing-output pathways.",
          "Зақым орны жазу шығысының жолдары туралы болжамға негіз береді."
        ]
      },
      {
        "text": [
          "Она доказывает единственный центр письма.",
          "It proves one handwriting center.",
          "Ол жазудың жалғыз орталығын дәлелдейді."
        ],
        "detail": [
          "Один очаг не картирует всю сеть письма.",
          "One lesion cannot map the entire writing network.",
          "Бір ошақ бүкіл жазу желісін картаға түсірмейді."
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
      "Рукописное формирование знаков было нарушено, в то время как устное называние букв сохранилось.",
      "Handwritten letter formation was impaired while oral spelling remained available.",
      "Әріптерді қолмен қалыптастыру бұзылып, дауыстап әріптеу сақталған."
    ],
    "task": [
      "Как ограничить вывод?",
      "How should the conclusion be bounded?",
      "Қорытындыны қалай шектеуге болады?"
    ],
    "correct": 2,
    "options": [
      {
        "text": [
          "Любой похожий почерк имеет ту же причину.",
          "Any similar handwriting has the same cause.",
          "Ұқсас кез келген жазудың себебі бірдей."
        ],
        "detail": [
          "Сходство почерка не устанавливает этиологию.",
          "Similar handwriting does not establish etiology.",
          "Жазудың ұқсастығы себепті анықтамайды."
        ]
      },
      {
        "text": [
          "Все виды письменной речи исчезли.",
          "All forms of written language were lost.",
          "Жазбаша тілдің барлық түрі жоғалған."
        ],
        "detail": [
          "Нельзя переносить результат одной пробы на все способы письма.",
          "One task does not establish performance in every writing mode.",
          "Бір сынаманы барлық жазу тәсіліне таратуға болмайды."
        ]
      },
      {
        "text": [
          "В этом случае способы вывода разошлись.",
          "Output modes dissociated in this case.",
          "Осы жағдайда жауап беру тәсілдерінің нәтижелері ажырады."
        ],
        "detail": [
          "Диссоциация показывает частичную независимость преобразования букв в рукописные движения.",
          "The dissociation supports partial independence of transforming letters into handwriting movements.",
          "Айырмашылық әріпті қол қимылына айналдырудың ішінара тәуелсіздігін қолдайды."
        ]
      }
    ]
  }
];
export function m18R31(language:Language):VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const opening=["В опубликованном случае сравнили несколько заданий со словами.","The published case compares several tasks involving words.","Жарияланған жағдайда сөзбен орындалатын бірнеше тапсырма салыстырылған."][i];
 const bounds=["Учебный пересказ опубликованного случая. Оригинальные изображения, диалог и лечение не включены.","Teaching adaptation of a published case. Original images, dialogue and treatment are omitted.","Жарияланған жағдайдың оқу бейімдемесі. Түпнұсқа суреттер, диалог және емдеу берілмейді."][i];
 const hint=["Обоснуйте выбор по данным.","Explain your choice using the evidence.","Таңдауыңызды дерекпен негіздеңіз."][i];
 const id=m18R31Id;
 return {id,moduleId:18,title:["Задания со словами","Word tasks","Сөзбен орындалатын тапсырмалар"][i],visualProfile:null,patient:["Учебный разбор","Teaching case","Оқу жағдайы"][i],profile:bounds,opening,syntheticNote:bounds,mechanismSummary:rows[5].options[rows[5].correct].detail[i],
 provenance:{kind:"published-case",documented:[...new Set(rows.map(r=>r.data[i]))],adaptationNote:bounds,citations:[{title:"Billeri et al. Could pure agraphia be the only sign of stroke? (2021), patient 1",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC8253320/"}]},
 stages:rows.map((r):VirtualPatientStage=>{ const sid="vp-18-"+id+"-"+r.key;
 return {id:sid,title:r.title[i],situation:opening,newData:r.data[i],task:r.task[i],mentorPrompt:hint,mechanism:r.options[r.correct].detail[i],correctOption:r.correct,options:r.options.map((o,j)=>({id:sid+"-branch-"+(j+1),text:o.text[i],response:o.detail[i],feedback:o.detail[i]+" "+r.data[i]})) as VirtualPatientStage["options"]}; })};
}
