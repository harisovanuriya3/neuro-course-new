import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m3R43Id = "many-sites-after-fever";
const metadata = {
 "patient": [
  "Виртуальный пациент, 7 лет",
  "Fictional patient, age 7",
  "Ойдан шығарылған пациент, 7 жаста"
 ],
 "title": [
  "Сонливость и шаткость после лихорадки",
  "Drowsiness and unsteadiness after fever",
  "Қызбадан кейінгі ұйқышылдық пен теңселу"
 ],
 "opening": [
  "Семилетний ребёнок после недавней лихорадки необычно сонлив, ходит шатко и жалуется на неловкую левую руку.",
  "After a recent fever, a seven-year-old is unusually sleepy, unsteady and reports a clumsy left hand.",
  "Жақында қызбадан кейін жеті жастағы бала әдеттен тыс ұйқышыл, теңселіп жүреді, сол қолының епсіздігіне шағымданады."
 ],
 "summary": [
  "Энцефалопатия с многоочаговыми изменениями совместима с демиелинизирующим эпизодом; MOG-IgG интерпретируется вместе с фенотипом.",
  "Encephalopathy with multifocal findings is compatible with a demyelinating event; MOG-IgG must be interpreted with phenotype.",
  "Энцефалопатия мен көпошақты өзгерістер демиелинизациялық эпизодқа сай; MOG-IgG фенотиппен бірге бағаланады."
 ],
 "note": [
  "Вымышленный клинический случай; данные условны, это не медицинский совет.",
  "Fictional clinical history; findings are illustrative, not medical advice.",
  "Ойдан шығарылған клиникалық жағдай; деректер шартты, медициналық кеңес емес."
 ],
 "adapt": [
  "Ссылка подтверждает физиологический принцип, а не описывает этого вымышленного пациента.",
  "The reference supports the physiological principle, not this fictional patient.",
  "Сілтеме осы ойдан шығарылған пациентті емес, физиологиялық қағиданы негіздейді."
 ],
 "profile": [
  "История, обследование и клинический разбор",
  "History, examination and clinical reasoning",
  "Анамнез, тексеру және клиникалық талдау"
 ],
 "hint": [
  "Сопоставьте данные карты с объяснением.",
  "Tie your inference to the chart findings.",
  "Картадағы деректерді түсіндірмемен салыстырыңыз."
 ],
 "documented": []
} as const;
const stages = [
 {
  "key": "s1",
  "correct": 1,
  "title": [
   "Сочетание жалоб",
   "Symptom combination",
   "Шағымдар үйлесімі"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Ребёнок необычно сонлив, стал шататься, хуже пользуется левой рукой.",
   "The child is unusually drowsy, unsteady and uses the left hand less well.",
   "Бала ерекше ұйқышыл, теңселеді, сол қолын нашар қолданады."
  ],
  "task": [
   "Как лучше записать обращение?",
   "How should the presentation be summarized?",
   "Шағымды қалай түйіндейміз?"
  ],
  "mechanism": [
   "Изменение бодрствования и очаговые симптомы описывают разные функции.",
   "Vigilance and focal signs describe different functions.",
   "Сергектік пен ошақтық белгілер бөлек қызметті сипаттайды."
  ],
  "options": [
   [
    "1",
    [
     "Только головокружение",
     "Dizziness alone",
     "Тек бас айналу"
    ],
    [
     "Проверьте вывод: Неловкость руки и сонливость не учтены.",
     "Check the inference: This omits hand clumsiness and drowsiness.",
     "Қорытындыны тексеріңіз: Қол епсіздігі мен ұйқышылдық ескерілмейді."
    ],
    [
     "Неловкость руки и сонливость не учтены.",
     "This omits hand clumsiness and drowsiness.",
     "Қол епсіздігі мен ұйқышылдық ескерілмейді."
    ]
   ],
   [
    "2",
    [
     "Энцефалопатия и очаговые жалобы",
     "Encephalopathy and focal complaints",
     "Энцефалопатия және ошақтық шағымдар"
    ],
    [
     "В карте отмечено: Обе группы наблюдений важны.",
     "Chart observation: Both sets of findings matter.",
     "Картадағы бақылау: Екі топ дерегі де маңызды."
    ],
    [
     "Обе группы наблюдений важны.",
     "Both sets of findings matter.",
     "Екі топ дерегі де маңызды."
    ]
   ],
   [
    "3",
    [
     "Только мышечная слабость",
     "Muscle weakness alone",
     "Тек бұлшықет әлсіздігі"
    ],
    [
     "Проверьте вывод: Изменение бодрствования требует объяснения.",
     "Check the inference: Altered alertness needs an explanation.",
     "Қорытындыны тексеріңіз: Сергектік өзгерісін түсіндіру керек."
    ],
    [
     "Изменение бодрствования требует объяснения.",
     "Altered alertness needs an explanation.",
     "Сергектік өзгерісін түсіндіру керек."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 0,
  "title": [
   "Осмотр",
   "Examination",
   "Тексеру"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "Отмечены атаксия и асимметрия быстрых движений, сонливость сохраняется.",
   "Ataxia and asymmetric rapid movements were noted; drowsiness persisted.",
   "Атаксия және жылдам қимыл асимметриясы бар, ұйқышылдық сақталған."
  ],
  "task": [
   "Какой уровень вероятнее?",
   "Which level is more likely?",
   "Қай деңгей ықтималырақ?"
  ],
  "mechanism": [
   "Центральная интеграция нужна одновременно для координации и поддержания бодрствования.",
   "Central integration contributes to coordination and vigilance.",
   "Орталық біріктіру үйлесім мен сергектікке қатысады."
  ],
  "options": [
   [
    "1",
    [
     "Центральный многофункциональный процесс",
     "Central dysfunction across functions",
     "Бірнеше қызметке әсер ететін орталық үдеріс"
    ],
    [
     "В карте отмечено: Атаксия и сонливость не укладываются в один корешок.",
     "Chart observation: A root does not explain ataxia and drowsiness.",
     "Картадағы бақылау: Бір түбір атаксия мен ұйқышылдықты түсіндірмейді."
    ],
    [
     "Атаксия и сонливость не укладываются в один корешок.",
     "A root does not explain ataxia and drowsiness.",
     "Бір түбір атаксия мен ұйқышылдықты түсіндірмейді."
    ]
   ],
   [
    "2",
    [
     "Локальный нерв кисти",
     "Local nerve of the hand",
     "Қолдың жергілікті жүйкесі"
    ],
    [
     "Проверьте вывод: Не объясняет шаткость походки.",
     "Check the inference: It does not explain gait ataxia.",
     "Қорытындыны тексеріңіз: Жүріс теңселісін түсіндірмейді."
    ],
    [
     "Не объясняет шаткость походки.",
     "It does not explain gait ataxia.",
     "Жүріс теңселісін түсіндірмейді."
    ]
   ],
   [
    "3",
    [
     "Только мышечная утомляемость",
     "Muscle fatigability alone",
     "Тек бұлшықет тез шаршағыштығы"
    ],
    [
     "Проверьте вывод: Не объясняет сниженное бодрствование.",
     "Check the inference: It does not explain altered vigilance.",
     "Қорытындыны тексеріңіз: Сергектік төмендеуін түсіндірмейді."
    ],
    [
     "Не объясняет сниженное бодрствование.",
     "It does not explain altered vigilance.",
     "Сергектік төмендеуін түсіндірмейді."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 2,
  "title": [
   "Лихорадка и время",
   "Fever and timing",
   "Қызба және уақыт"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "Лихорадка уменьшилась до появления полного неврологического набора.",
   "Fever improved before the full neurologic pattern emerged.",
   "Толық неврологиялық белгілерге дейін қызба басылған."
  ],
  "task": [
   "Как использовать анамнез лихорадки?",
   "How should the fever history be used?",
   "Қызба анамнезін қалай қолданамыз?"
  ],
  "mechanism": [
   "Последовательность совместима с постинфекционным процессом, но временная связь не доказывает причину.",
   "Timing fits a postinfectious process but does not establish causality.",
   "Уақыт реті инфекциядан кейінгі үдеріске сай, бірақ себепті дәлелдемейді."
  ],
  "options": [
   [
    "1",
    [
     "Установить возбудителя по порядку симптомов",
     "Identify the pathogen from timing",
     "Белгі ретімен қоздырғышты анықтау"
    ],
    [
     "Проверьте вывод: Микробиологических данных здесь нет.",
     "Check the inference: No microbiology is provided here.",
     "Қорытындыны тексеріңіз: Мұнда микробиологиялық дерек жоқ."
    ],
    [
     "Микробиологических данных здесь нет.",
     "No microbiology is provided here.",
     "Мұнда микробиологиялық дерек жоқ."
    ]
   ],
   [
    "2",
    [
     "Не учитывать недавнюю болезнь",
     "Ignore the recent illness",
     "Жақындағы ауруды елемеу"
    ],
    [
     "Проверьте вывод: Её время помогает сравнивать гипотезы.",
     "Check the inference: Its timing helps compare hypotheses.",
     "Қорытындыны тексеріңіз: Уақыты болжамдарды салыстыруға көмектеседі."
    ],
    [
     "Её время помогает сравнивать гипотезы.",
     "Its timing helps compare hypotheses.",
     "Уақыты болжамдарды салыстыруға көмектеседі."
    ]
   ],
   [
    "3",
    [
     "Учитывать связь без механистической уверенности",
     "Use the association without causal certainty",
     "Байланысты себепке сенбей есепке алу"
    ],
    [
     "В карте отмечено: Инфекционный анамнез не определяет тканевый механизм.",
     "Chart observation: The history does not define the tissue mechanism.",
     "Картадағы бақылау: Инфекция анамнезі тіндік механизмді анықтамайды."
    ],
    [
     "Инфекционный анамнез не определяет тканевый механизм.",
     "The history does not define the tissue mechanism.",
     "Инфекция анамнезі тіндік механизмді анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 1,
  "title": [
   "Карта МРТ",
   "MRI distribution",
   "МРТ картасы"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "На FLAIR несколько широких нечетких очагов в обоих полушариях.",
   "FLAIR shows several broad poorly marginated lesions in both hemispheres.",
   "FLAIR-де екі сыңарда шекарасы көмескі бірнеше кең ошақ бар."
  ],
  "task": [
   "Какой принцип локализации нужен?",
   "What localization principle applies?",
   "Орналасудың қай қағидасы керек?"
  ],
  "mechanism": [
   "Рассеянные изменения поддерживают многоочаговое заболевание нервной ткани.",
   "Dispersed lesions support multifocal neural tissue involvement.",
   "Шашыраңқы ошақтар жүйке тінінің көпошақты қатысуын қолдайды."
  ],
  "options": [
   [
    "1",
    [
     "Один очаг в нерве руки",
     "A single hand nerve lesion",
     "Қол жүйкесінің жалғыз ошағы"
    ],
    [
     "Проверьте вывод: МРТ показывает внутричерепные изменения.",
     "Check the inference: MRI shows changes inside the brain.",
     "Қорытындыны тексеріңіз: МРТ ми ішіндегі өзгерістерді көрсетті."
    ],
    [
     "МРТ показывает внутричерепные изменения.",
     "MRI shows changes inside the brain.",
     "МРТ ми ішіндегі өзгерістерді көрсетті."
    ]
   ],
   [
    "2",
    [
     "Распределённое поражение",
     "Distributed involvement",
     "Таралған зақым"
    ],
    [
     "В карте отмечено: Очаги не принадлежат одной небольшой зоне.",
     "Chart observation: The lesions are not confined to one small region.",
     "Картадағы бақылау: Ошақтар бір шағын аймақпен шектелмеген."
    ],
    [
     "Очаги не принадлежат одной небольшой зоне.",
     "The lesions are not confined to one small region.",
     "Ошақтар бір шағын аймақпен шектелмеген."
    ]
   ],
   [
    "3",
    [
     "Изолированный мышечный очаг",
     "An isolated muscle lesion",
     "Бұлшықеттің жеке ошағы"
    ],
    [
     "Проверьте вывод: Такая версия не объясняет внутричерепную карту.",
     "Check the inference: That does not explain the intracranial distribution.",
     "Қорытындыны тексеріңіз: Бұл басішілік таралуды түсіндірмейді."
    ],
    [
     "Такая версия не объясняет внутричерепную карту.",
     "That does not explain the intracranial distribution.",
     "Бұл басішілік таралуды түсіндірмейді."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 0,
  "title": [
   "Антитела в контексте",
   "Antibody in context",
   "Антидене мәнмәтінде"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "В сыворотке обнаружен MOG-IgG в клеточном тесте.",
   "A serum cell-based assay detected MOG-IgG.",
   "Сарысудағы жасушалық талдау MOG-IgG анықтады."
  ],
  "task": [
   "Как связать этот результат с фенотипом?",
   "How does this result relate to the phenotype?",
   "Бұл нәтиже фенотиппен қалай байланысады?"
  ],
  "mechanism": [
   "MOG связан с миелином олигодендроцитов; сочетание с соответствующей картиной усиливает гипотезу.",
   "MOG relates to oligodendrocyte myelin; a concordant phenotype strengthens the interpretation.",
   "MOG олигодендроцит миелинімен байланысты; сәйкес фенотип болжамды күшейтеді."
  ],
  "options": [
   [
    "1",
    [
     "Поддержка миелин-связанного процесса",
     "Evidence supporting a myelin-associated process",
     "Миелинге қатысты үдеріске қолдау"
    ],
    [
     "В карте отмечено: Антитело сопоставляют с клиникой и МРТ.",
     "Chart observation: The result is read with symptoms and imaging.",
     "Картадағы бақылау: Антидене клиника мен МРТ-мен бірге бағаланады."
    ],
    [
     "Антитело сопоставляют с клиникой и МРТ.",
     "The result is read with symptoms and imaging.",
     "Антидене клиника мен МРТ-мен бірге бағаланады."
    ]
   ],
   [
    "2",
    [
     "Доказательство нейропатии стопы",
     "Proof of foot neuropathy",
     "Табан нейропатиясының дәлелі"
    ],
    [
     "Проверьте вывод: Это не тест проведения в периферическом нерве.",
     "Check the inference: This is not peripheral conduction testing.",
     "Қорытындыны тексеріңіз: Бұл шеткі өткізгіштік сынамасы емес."
    ],
    [
     "Это не тест проведения в периферическом нерве.",
     "This is not peripheral conduction testing.",
     "Бұл шеткі өткізгіштік сынамасы емес."
    ]
   ],
   [
    "3",
    [
     "Прямое измерение числа олигодендроцитов",
     "Direct oligodendrocyte count",
     "Олигодендроциттерді тікелей санау"
    ],
    [
     "Проверьте вывод: Тест распознаёт антитело.",
     "Check the inference: The assay detects antibody.",
     "Қорытындыны тексеріңіз: Талдау антиденені анықтайды."
    ],
    [
     "Тест распознаёт антитело.",
     "The assay detects antibody.",
     "Талдау антиденені анықтайды."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 2,
  "title": [
   "Динамика",
   "Follow-up",
   "Динамика"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Первое событие задокументировано; позднейшего клинического наблюдения нет.",
   "The first event is documented; long-term follow-up is not available.",
   "Алғашқы оқиға құжатталған, ұзақ бақылау жоқ."
  ],
  "task": [
   "Что пока не установлено?",
   "What is not established yet?",
   "Әзірге не анықталмады?"
  ],
  "mechanism": [
   "Один эпизод и один анализ не показывают всю последующую траекторию.",
   "One event and one test do not establish future trajectory.",
   "Бір оқиға мен бір талдау кейінгі ағымды анықтамайды."
  ],
  "options": [
   [
    "1",
    [
     "Были ли очаги на снимке",
     "Whether lesions were present on imaging",
     "Суретте ошақ болды ма"
    ],
    [
     "Проверьте вывод: Очаги уже описаны на FLAIR.",
     "Check the inference: Lesions were already described on FLAIR.",
     "Қорытындыны тексеріңіз: Ошақтар FLAIR-де сипатталған."
    ],
    [
     "Очаги уже описаны на FLAIR.",
     "Lesions were already described on FLAIR.",
     "Ошақтар FLAIR-де сипатталған."
    ]
   ],
   [
    "2",
    [
     "Менялось ли бодрствование",
     "Whether vigilance changed",
     "Сергектік өзгерді ме"
    ],
    [
     "Проверьте вывод: Сонливость уже была документирована.",
     "Check the inference: Drowsiness was already documented.",
     "Қорытындыны тексеріңіз: Ұйқышылдық бұрын тіркелген."
    ],
    [
     "Сонливость уже была документирована.",
     "Drowsiness was already documented.",
     "Ұйқышылдық бұрын тіркелген."
    ]
   ],
   [
    "3",
    [
     "Будет ли повторное событие",
     "Whether another attack occurs",
     "Қайталама оқиға бола ма"
    ],
    [
     "В карте отмечено: Будущие эпизоды не наблюдались.",
     "Chart observation: Future events have not been observed.",
     "Картадағы бақылау: Кейінгі оқиғалар бақыланбаған."
    ],
    [
     "Будущие эпизоды не наблюдались.",
     "Future events have not been observed.",
     "Кейінгі оқиғалар бақыланбаған."
    ]
   ]
  ]
 }
] as const;
export function m3R43(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m3R43Id,moduleId:3,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Clinical and Neuroimaging Characteristics of Pediatric Acute Disseminating Encephalomyelitis With and Without Antibodies to Myelin Oligodendrocyte Glycoprotein.",href:"https://pubmed.ncbi.nlm.nih.gov/33329345/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-3-"+m3R43Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
