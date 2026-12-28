import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m15R43Id = "normal-tsh-low-thyroxine";
const meta = {"patient":["Вымышленный клинический случай","Fictional clinical case","Ойдан шығарылған клиникалық жағдай"],"title":["Две строки гормонального анализа","Two lines in a hormone report","Гормон талдауының екі жолы"],"opening":["Вымышленная пациентка жалуется на утомляемость и зябкость. В карте есть повторные измерения гормонов.","A fictional patient reports fatigue and feeling cold. Her chart contains repeat hormone tests.","Ойдан шығарылған пациент шаршау мен тоңуды айтады. Картада қайталанған гормон өлшемдері бар."],"note":["Учебная история. Не клиническая рекомендация.","Teaching scenario. Not clinical advice.","Оқу жағдайы. Клиникалық кеңес емес."],"adapt":["Клиническая история и данные вымышлены. Источник подтверждает общий принцип, а не сведения об этом пациенте.","The history and findings are fictional. The source supports the general principle, not findings about this patient.","Анамнез бен деректер ойдан шығарылған. Дереккөз бұл пациенттің мәліметін емес, жалпы қағиданы растайды."],"hint":["Укажите, какой факт меняет вывод.","Point to the finding that changes your interpretation.","Қай дерек қорытындыны өзгертетінін көрсетіңіз."],"summary":["На оси гипоталамус–гипофиз–щитовидная железа низкий гормон обычно усиливает стимулирующий сигнал.","On the hypothalamic-pituitary-thyroid axis, low thyroid hormone would normally strengthen stimulatory drive.","Гипоталамус–гипофиз–қалқанша осінде төмен гормон әдетте ынталандыруды күшейтеді."],"doc":[],"citation":"Prieto-Tenreiro et al. Isolated idiopathic central hypothyroidism in an adult, possibly caused by TRH deficiency.","href":"https://pubmed.ncbi.nlm.nih.gov/20687402/"} as const;
const rows = [
 {
  "key": "history",
  "title": [
   "Неспецифические жалобы",
   "Nonspecific symptoms",
   "Бейспецификалық шағым"
  ],
  "newData": [
   "За месяцы появились утомляемость, зябкость и замедленность.",
   "Fatigue, cold intolerance and slowness developed over months.",
   "Бірнеше айда шаршау, тоңғыштық және баяулық дамыды."
  ],
  "mechanism": [
   "Симптомы совместимы с низкой тиреоидной функцией, но не подтверждают её сами.",
   "Symptoms fit low thyroid function but do not confirm it on their own.",
   "Белгілер қалқанша без қызметі төмендеуіне сай, бірақ өзі растамайды."
  ],
  "task": [
   "С чего начать описание жалобы?",
   "How should the presenting problem be described?",
   "Бастапқы шағымды қалай сипаттау керек?"
  ],
  "options": [
   [
    "alternative",
    [
     "Считать жалобы специфичным диагнозом",
     "Treat symptoms as a specific diagnosis",
     "Шағымды нақты диагноз санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Симптомы совместимы с низкой тиреоидной функцией, но не подтверждают её сами.",
     "Compare with the key observation: Symptoms fit low thyroid function but do not confirm it on their own.",
     "Негізгі бақылаумен салыстырыңыз: Белгілер қалқанша без қызметі төмендеуіне сай, бірақ өзі растамайды."
    ]
   ],
   [
    "evidence",
    [
     "Проверить гипотезу измерениями",
     "Test the hypothesis against measurements",
     "Болжамды өлшеммен тексеру"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Симптомы совместимы с низкой тиреоидной функцией, но не подтверждают её сами.",
     "Symptoms fit low thyroid function but do not confirm it on their own.",
     "Белгілер қалқанша без қызметі төмендеуіне сай, бірақ өзі растамайды."
    ]
   ],
   [
    "overreach",
    [
     "Отнести все симптомы к слуху",
     "Attribute all symptoms to hearing",
     "Барлық белгіні естумен байланыстыру"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Симптомы совместимы с низкой тиреоидной функцией, но не подтверждают её сами.",
     "That option does not follow from the record. Symptoms fit low thyroid function but do not confirm it on their own.",
     "Бұл нұсқа жазбадан шықпайды. Белгілер қалқанша без қызметі төмендеуіне сай, бірақ өзі растамайды."
    ]
   ]
  ],
  "correct": 1
 },
 {
  "key": "context",
  "title": [
   "История анализа",
   "Laboratory history",
   "Талдау анамнезі"
  ],
  "newData": [
   "Раньше пациентке сказали, что ТТГ находится в интервале лаборатории.",
   "She was previously told TSH was inside the laboratory interval.",
   "Бұрын ТТГ зертхана аралығында деп айтылған."
  ],
  "mechanism": [
   "Интервал популяции не гарантирует адекватной реакции ТТГ на конкретный Т4.",
   "A population interval does not ensure an appropriate TSH response to that patient’s T4.",
   "Популяциялық аралық ТТГ-ның осы Т4-ке сай жауап бергенін білдірмейді."
  ],
  "task": [
   "Что важнее в анамнезе?",
   "What matters most in the history?",
   "Анамнезде қандай дерек маңызды?"
  ],
  "options": [
   [
    "evidence",
    [
     "Оценить одновременно ТТГ и свободный Т4",
     "Evaluate TSH and free T4 together",
     "ТТГ мен бос Т4-ті бірге бағалау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Интервал популяции не гарантирует адекватной реакции ТТГ на конкретный Т4.",
     "A population interval does not ensure an appropriate TSH response to that patient’s T4.",
     "Популяциялық аралық ТТГ-ның осы Т4-ке сай жауап бергенін білдірмейді."
    ]
   ],
   [
    "alternative",
    [
     "Закрыть вопрос по одному ТТГ",
     "Stop inquiry after a single TSH result",
     "Тек ТТГ нәтижесімен сұрақты жабу"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Интервал популяции не гарантирует адекватной реакции ТТГ на конкретный Т4.",
     "Compare with the key observation: A population interval does not ensure an appropriate TSH response to that patient’s T4.",
     "Негізгі бақылаумен салыстырыңыз: Популяциялық аралық ТТГ-ның осы Т4-ке сай жауап бергенін білдірмейді."
    ]
   ],
   [
    "overreach",
    [
     "Считать ТТГ прямой мерой температуры",
     "Treat TSH as a direct temperature measurement",
     "ТТГ-ны температура өлшемі санау"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Интервал популяции не гарантирует адекватной реакции ТТГ на конкретный Т4.",
     "That option does not follow from the record. A population interval does not ensure an appropriate TSH response to that patient’s T4.",
     "Бұл нұсқа жазбадан шықпайды. Популяциялық аралық ТТГ-ның осы Т4-ке сай жауап бергенін білдірмейді."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "exam",
  "title": [
   "Парные результаты",
   "Paired tests",
   "Жұп өлшем"
  ],
  "newData": [
   "Свободный Т4 ниже интервала в двух пробах, ТТГ не повышен.",
   "Free T4 is below range twice; TSH is not raised.",
   "Бос Т4 екі сынамада төмен, ТТГ жоғары емес."
  ],
  "mechanism": [
   "При первичном гипотиреозе ожидается компенсаторное повышение ТТГ; здесь ответ неадекватен уровню Т4.",
   "Primary hypothyroidism normally raises TSH; here the response is inappropriate to the T4 level.",
   "Бастапқы гипотиреозда ТТГ өтемдік өседі; мұнда Т4-ке жауабы жеткіліксіз."
  ],
  "task": [
   "Какой вывод поддерживает осмотр?",
   "What interpretation is supported by the examination?",
   "Тексеру қандай түсіндірмені қолдайды?"
  ],
  "options": [
   [
    "evidence",
    [
     "Подозрение на центральный уровень регуляции",
     "A central regulatory problem is suspected",
     "Орталық реттелу бұзылысына күдік"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "При первичном гипотиреозе ожидается компенсаторное повышение ТТГ; здесь ответ неадекватен уровню Т4.",
     "Primary hypothyroidism normally raises TSH; here the response is inappropriate to the T4 level.",
     "Бастапқы гипотиреозда ТТГ өтемдік өседі; мұнда Т4-ке жауабы жеткіліксіз."
    ]
   ],
   [
    "alternative",
    [
     "Типичный высокий ТТГ при первичном снижении",
     "Typical high TSH in primary failure",
     "Бастапқы бұзылудағы әдеттегі жоғары ТТГ"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: При первичном гипотиреозе ожидается компенсаторное повышение ТТГ; здесь ответ неадекватен уровню Т4.",
     "Compare with the key observation: Primary hypothyroidism normally raises TSH; here the response is inappropriate to the T4 level.",
     "Негізгі бақылаумен салыстырыңыз: Бастапқы гипотиреозда ТТГ өтемдік өседі; мұнда Т4-ке жауабы жеткіліксіз."
    ]
   ],
   [
    "overreach",
    [
     "Подтверждённый избыток свободного Т4",
     "Confirmed excess free T4",
     "Бос Т4 артықтығы расталды"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. При первичном гипотиреозе ожидается компенсаторное повышение ТТГ; здесь ответ неадекватен уровню Т4.",
     "That option does not follow from the record. Primary hypothyroidism normally raises TSH; here the response is inappropriate to the T4 level.",
     "Бұл нұсқа жазбадан шықпайды. Бастапқы гипотиреозда ТТГ өтемдік өседі; мұнда Т4-ке жауабы жеткіліксіз."
    ]
   ]
  ],
  "correct": 0
 },
 {
  "key": "comparison",
  "title": [
   "Контекст пробы",
   "Test context",
   "Сынама мәнмәтіні"
  ],
  "newData": [
   "В учебной записи нет острого тяжёлого заболевания и известных влияющих препаратов.",
   "The teaching record notes no severe acute illness or known interfering drugs.",
   "Оқу картасында ауыр жедел ауру және белгілі әсер етуші дәрі жоқ."
  ],
  "mechanism": [
   "Нетипичный гормональный профиль оценивают с конфаундерами и аналитическими ограничениями.",
   "An atypical profile is interpreted with confounders and analytic limits in mind.",
   "Әдеттен тыс профиль шатастырушы факторлар мен талдау шегін ескеріп түсіндіріледі."
  ],
  "task": [
   "Как сопоставить эти данные?",
   "How should these data be reconciled?",
   "Осы деректерді қалай салыстырамыз?"
  ],
  "options": [
   [
    "alternative",
    [
     "Считать любые лекарства несущественными",
     "Consider all medications irrelevant",
     "Барлық дәріні елеусіз санау"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Нетипичный гормональный профиль оценивают с конфаундерами и аналитическими ограничениями.",
     "Compare with the key observation: An atypical profile is interpreted with confounders and analytic limits in mind.",
     "Негізгі бақылаумен салыстырыңыз: Әдеттен тыс профиль шатастырушы факторлар мен талдау шегін ескеріп түсіндіріледі."
    ]
   ],
   [
    "overreach",
    [
     "Считать каждую погрешность исключённой",
     "Assume every assay interference is excluded",
     "Барлық өлшеу қатесі жоққа шықты деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Нетипичный гормональный профиль оценивают с конфаундерами и аналитическими ограничениями.",
     "That option does not follow from the record. An atypical profile is interpreted with confounders and analytic limits in mind.",
     "Бұл нұсқа жазбадан шықпайды. Әдеттен тыс профиль шатастырушы факторлар мен талдау шегін ескеріп түсіндіріледі."
    ]
   ],
   [
    "evidence",
    [
     "Взвесить клинический и лабораторный контекст",
     "Weigh clinical and laboratory context",
     "Клиника мен зертхана мәнмәтінін таразылау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Нетипичный гормональный профиль оценивают с конфаундерами и аналитическими ограничениями.",
     "An atypical profile is interpreted with confounders and analytic limits in mind.",
     "Әдеттен тыс профиль шатастырушы факторлар мен талдау шегін ескеріп түсіндіріледі."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "mechanism",
  "title": [
   "Обратная связь",
   "Feedback control",
   "Кері байланыс"
  ],
  "newData": [
   "Низкий свободный Т4 сочетается с ТТГ внутри интервала.",
   "Low free T4 occurs with TSH inside the interval.",
   "Төмен бос Т4 аралықтағы ТТГ-мен қатар."
  ],
  "mechanism": [
   "На оси гипоталамус–гипофиз–щитовидная железа низкий гормон обычно усиливает стимулирующий сигнал.",
   "On the hypothalamic-pituitary-thyroid axis, low thyroid hormone would normally strengthen stimulatory drive.",
   "Гипоталамус–гипофиз–қалқанша осінде төмен гормон әдетте ынталандыруды күшейтеді."
  ],
  "task": [
   "Какой механизм лучше согласуется с данными?",
   "Which mechanism best fits the findings?",
   "Қай механизм деректерге көбірек сәйкес келеді?"
  ],
  "options": [
   [
    "alternative",
    [
     "Нормальная отрицательная обратная связь полностью доказана",
     "Intact negative feedback is fully proven",
     "Теріс кері байланыс толық сақталғаны дәлелденді"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: На оси гипоталамус–гипофиз–щитовидная железа низкий гормон обычно усиливает стимулирующий сигнал.",
     "Compare with the key observation: On the hypothalamic-pituitary-thyroid axis, low thyroid hormone would normally strengthen stimulatory drive.",
     "Негізгі бақылаумен салыстырыңыз: Гипоталамус–гипофиз–қалқанша осінде төмен гормон әдетте ынталандыруды күшейтеді."
    ]
   ],
   [
    "overreach",
    [
     "Установлен усиленный выброс тироксина",
     "Increased thyroxine release is proven",
     "Тироксиннің артық бөлінуі дәлелденді"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. На оси гипоталамус–гипофиз–щитовидная железа низкий гормон обычно усиливает стимулирующий сигнал.",
     "That option does not follow from the record. On the hypothalamic-pituitary-thyroid axis, low thyroid hormone would normally strengthen stimulatory drive.",
     "Бұл нұсқа жазбадан шықпайды. Гипоталамус–гипофиз–қалқанша осінде төмен гормон әдетте ынталандыруды күшейтеді."
    ]
   ],
   [
    "evidence",
    [
     "Стимулирующая реакция недостаточна",
     "The stimulatory response is insufficient",
     "Ынталандырушы жауап жеткіліксіз"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "На оси гипоталамус–гипофиз–щитовидная железа низкий гормон обычно усиливает стимулирующий сигнал.",
     "On the hypothalamic-pituitary-thyroid axis, low thyroid hormone would normally strengthen stimulatory drive.",
     "Гипоталамус–гипофиз–қалқанша осінде төмен гормон әдетте ынталандыруды күшейтеді."
    ]
   ]
  ],
  "correct": 2
 },
 {
  "key": "limits",
  "title": [
   "Локализация",
   "Localization",
   "Орналасу"
  ],
  "newData": [
   "Парное исследование не содержит прямого измерения гипоталамического ТРГ.",
   "The paired test does not directly measure hypothalamic TRH.",
   "Жұп сынама гипоталамустық ТРГ-ны тікелей өлшемейді."
  ],
  "mechanism": [
   "Профиль указывает на центральную ось, но сам не отличает гипофизарную и гипоталамическую причину.",
   "The pattern suggests the central axis but cannot alone separate pituitary and hypothalamic causes.",
   "Профиль орталық осьті көрсетеді, бірақ гипофиз бен гипоталамус себебін өзі ажыратпайды."
  ],
  "task": [
   "Какую границу вывода указать в разборе?",
   "What limit should the final review state?",
   "Соңғы талдауда қандай шектеуді көрсету керек?"
  ],
  "options": [
   [
    "alternative",
    [
     "Поставить точный диагноз поражения ядра",
     "Declare a precise nuclear lesion",
     "Нақты ядро зақымын бекіту"
    ],
    [
     "Сопоставление для первого варианта.",
     "Comparison for the first alternative.",
     "Бірінші нұсқаны салыстыру."
    ],
    [
     "Сравните с ключевым наблюдением: Профиль указывает на центральную ось, но сам не отличает гипофизарную и гипоталамическую причину.",
     "Compare with the key observation: The pattern suggests the central axis but cannot alone separate pituitary and hypothalamic causes.",
     "Негізгі бақылаумен салыстырыңыз: Профиль орталық осьті көрсетеді, бірақ гипофиз бен гипоталамус себебін өзі ажыратпайды."
    ]
   ],
   [
    "evidence",
    [
     "Не уточнять уровень до одного ядра",
     "Do not localize to one nucleus",
     "Бір ядроға дейін нақтыламау"
    ],
    [
     "Запись согласуется с выбранным объяснением.",
     "The record supports this interpretation.",
     "Жазба осы түсіндірмені қолдайды."
    ],
    [
     "Профиль указывает на центральную ось, но сам не отличает гипофизарную и гипоталамическую причину.",
     "The pattern suggests the central axis but cannot alone separate pituitary and hypothalamic causes.",
     "Профиль орталық осьті көрсетеді, бірақ гипофиз бен гипоталамус себебін өзі ажыратпайды."
    ]
   ],
   [
    "overreach",
    [
     "Указать наличие доказанного дефицита ТРГ",
     "Claim proven TRH deficiency",
     "ТРГ тапшылығы дәлелденді деу"
    ],
    [
     "Сопоставление для второго варианта.",
     "Comparison for the second alternative.",
     "Екінші нұсқаны салыстыру."
    ],
    [
     "Этот вариант не следует из записи. Профиль указывает на центральную ось, но сам не отличает гипофизарную и гипоталамическую причину.",
     "That option does not follow from the record. The pattern suggests the central axis but cannot alone separate pituitary and hypothalamic causes.",
     "Бұл нұсқа жазбадан шықпайды. Профиль орталық осьті көрсетеді, бірақ гипофиз бен гипоталамус себебін өзі ажыратпайды."
    ]
   ]
  ],
  "correct": 1
 }
] as const;

export function m15R43(language: Language): VirtualPatientScenario {
 const i = language==="RU" ? 0 : language==="EN" ? 1 : 2;
 const copy = (s: readonly [string,string,string]) => s[i];
 const following = ["В карте доступен следующий фрагмент данных.","The chart reveals the next set of findings.","Картадан келесі деректер ашылады."] as const;
 return {id:m15R43Id,moduleId:15,visualProfile:null,title:copy(meta.title),patient:copy(meta.patient),profile:copy(meta.patient),opening:copy(meta.opening),syntheticNote:copy(meta.note),mechanismSummary:copy(meta.summary),
 provenance:{kind:'simulation',documented:[],adaptationNote:copy(meta.adapt),citations:[{title:meta.citation,href:meta.href}]},
 stages:rows.map((r,index):VirtualPatientStage=>{
  const id="vp-15-"+m15R43Id+"-"+r.key;
  return {id,title:copy(r.title),situation:index===0?copy(meta.opening):copy(following),newData:copy(r.newData),task:copy(r.task),mentorPrompt:copy(meta.hint),mechanism:copy(r.mechanism),correctOption:r.correct,
   options:r.options.map(([k,text,response,feedback])=>({id:id+"-"+k,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
 })};
}
