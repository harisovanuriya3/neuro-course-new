import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
export const m16R51Id = "when-a-familiar-sign-triggers-urge";
const metadata = {
 "patient": [
  "Виртуальный пациент, 42 лет",
  "Fictional patient, age 42",
  "Ойдан шығарылған пациент, 42 жаста"
 ],
 "title": [
  "Позыв при знакомой вывеске",
  "An urge at a familiar sign",
  "Таныс маңдайша көргендегі құмарлық"
 ],
 "opening": [
  "42-летний пациент после прекращения употребления алкоголя замечает, что внезапное желание возвращается только в некоторых привычных местах. В кабинете обсудили два разных контекста.",
  "A 42-year-old who has stopped drinking describes brief urges in specific familiar places. The visit compares two settings.",
  "Алкоголь тұтынуды тоқтатқан 42 жастағы пациент таныс жерлерде қысқа құмарлықты айтады. Қабылдауда екі орта салыстырылды."
 ],
 "summary": [
  "Контекстные сигналы могут вызывать обученную мотивационную реакцию; одна оценка позыва не измеряет употребление или неизбежность рецидива.",
  "Contextual cues can evoke a learned motivational response; an urge rating does not measure alcohol use or inevitable relapse.",
  "Жағдай белгілері үйренген мотивациялық жауап туғызуы мүмкін; құмарлық бағасы тұтынуды не міндетті қайта бастауын өлшемейді."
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
   "Уточнение истории",
   "Clarifying the history",
   "Анамнезді нақтылау"
  ],
  "situation": [
   "Начните с истории обращения.",
   "Start with the presenting history.",
   "Шағым анамнезінен бастаңыз."
  ],
  "newData": [
   "Желание вспыхивает рядом с привычным местом и ослабевает в нейтральной обстановке.",
   "Urge rises near a familiar setting and eases in a neutral one.",
   "Таныс жер маңында құмарлық артып, бейтарапта басылады."
  ],
  "task": [
   "Как отличить краткий эффект?",
   "How can you characterize the brief effect?",
   "Қысқа әсерді қалай ажыратамыз?"
  ],
  "mechanism": [
   "Зависимость от сигнала отличается от постоянного состояния.",
   "Cue dependence differs from a sustained state.",
   "Белгіге тәуелділік тұрақты күйден бөлек."
  ],
  "options": [
   [
    "1",
    [
     "Безусловно постоянная тяга",
     "A uniformly constant urge",
     "Әрдайым тұрақты құмарлық"
    ],
    [
     "Проверьте вывод: В другом месте она слабее.",
     "Check the inference: It is lower in the other setting.",
     "Қорытындыны тексеріңіз: Басқа жерде әлсіз."
    ],
    [
     "В другом месте она слабее.",
     "It is lower in the other setting.",
     "Басқа жерде әлсіз."
    ]
   ],
   [
    "2",
    [
     "Контекстный подъём позыва",
     "Context-linked rise in urge",
     "Жағдайға байланысты құмарлық артуы"
    ],
    [
     "В карте отмечено: Реакция меняется между местами.",
     "Chart observation: The response differs across settings.",
     "Картадағы бақылау: Жауап орынға қарай өзгереді."
    ],
    [
     "Реакция меняется между местами.",
     "The response differs across settings.",
     "Жауап орынға қарай өзгереді."
    ]
   ],
   [
    "3",
    [
     "Доказанное употребление",
     "Confirmed drinking",
     "Тұтыну расталған"
    ],
    [
     "Проверьте вывод: Измеряли желание, не потребление.",
     "Check the inference: Urge, not consumption, was recorded.",
     "Қорытындыны тексеріңіз: Тұтыну емес, құмарлық тіркелген."
    ],
    [
     "Измеряли желание, не потребление.",
     "Urge, not consumption, was recorded.",
     "Тұтыну емес, құмарлық тіркелген."
    ]
   ]
  ]
 },
 {
  "key": "s2",
  "correct": 0,
  "title": [
   "Сравнимый фон",
   "Matched baseline",
   "Салыстырмалы бастапқы күй"
  ],
  "situation": [
   "Перейдите к первому осмотру.",
   "Move to the initial examination.",
   "Бастапқы тексеруге өтіңіз."
  ],
  "newData": [
   "До предъявления картинок нейтрального и знакомого окружения записана исходная оценка.",
   "Baseline was rated before neutral and familiar setting images.",
   "Бейтарап және таныс орта суреттеріне дейін бастапқы баға тіркелді."
  ],
  "task": [
   "Что устраняет исходная запись?",
   "What does recording baseline control?",
   "Бастапқы жазба нені бақылайды?"
  ],
  "mechanism": [
   "Исходное напряжение может отличаться между сессиями и имитировать эффект.",
   "Baseline distress can differ by session and mimic an effect.",
   "Бастапқы ширығу сессияда бөлек болып, әсерге ұқсауы мүмкін."
  ],
  "options": [
   [
    "1",
    [
     "Различие до сигнала",
     "Difference before the cue",
     "Белгіге дейінгі айырма"
    ],
    [
     "В карте отмечено: Можно сравнить изменение от исходного уровня.",
     "Chart observation: Change from baseline can be compared.",
     "Картадағы бақылау: Бастапқы деңгейден өзгерісті салыстыруға болады."
    ],
    [
     "Можно сравнить изменение от исходного уровня.",
     "Change from baseline can be compared.",
     "Бастапқы деңгейден өзгерісті салыстыруға болады."
    ]
   ],
   [
    "2",
    [
     "Влияние всех внешних факторов",
     "Influence of every external factor",
     "Барлық сыртқы фактор ықпалы"
    ],
    [
     "Проверьте вывод: Базовая оценка их все не контролирует.",
     "Check the inference: Baseline does not control every influence.",
     "Қорытындыны тексеріңіз: Бастапқы баға бәрін бақыламайды."
    ],
    [
     "Базовая оценка их все не контролирует.",
     "Baseline does not control every influence.",
     "Бастапқы баға бәрін бақыламайды."
    ]
   ],
   [
    "3",
    [
     "Качество каждой фотографии",
     "Quality of all photographs",
     "Әр сурет сапасы"
    ],
    [
     "Проверьте вывод: Субъективная оценка этого не измеряет.",
     "Check the inference: The rating does not measure image quality.",
     "Қорытындыны тексеріңіз: Баға сурет сапасын өлшемейді."
    ],
    [
     "Субъективная оценка этого не измеряет.",
     "The rating does not measure image quality.",
     "Баға сурет сапасын өлшемейді."
    ]
   ]
  ]
 },
 {
  "key": "s3",
  "correct": 2,
  "title": [
   "Оценка ответа",
   "Response rating",
   "Жауап бағасы"
  ],
  "situation": [
   "Сравните дополнительную пробу.",
   "Compare the next test.",
   "Қосымша сынаманы салыстырыңыз."
  ],
  "newData": [
   "После знакомого контекста позыв вырос сильнее, чем после нейтрального.",
   "Urge rose more after the familiar than neutral context.",
   "Таныс мәнмәтіннен кейін құмарлық бейтараптан көбірек артты."
  ],
  "task": [
   "К чему относится результат?",
   "What variable changed?",
   "Қай айнымалы өзгерді?"
  ],
  "mechanism": [
   "Самоотчёт отражает мотивационное состояние, а не действие.",
   "Self-report reflects motivational state rather than behavior.",
   "Өзіндік баға әрекетті емес, мотивациялық күйді көрсетеді."
  ],
  "options": [
   [
    "1",
    [
     "Фактический объём выпитого",
     "Amount actually consumed",
     "Ішілген нақты көлем"
    ],
    [
     "Проверьте вывод: Потребление не наблюдали.",
     "Check the inference: Consumption was not observed.",
     "Қорытындыны тексеріңіз: Тұтыну бақыланбаған."
    ],
    [
     "Потребление не наблюдали.",
     "Consumption was not observed.",
     "Тұтыну бақыланбаған."
    ]
   ],
   [
    "2",
    [
     "Утрата способности запоминать",
     "Loss of memory ability",
     "Есте сақтау қабілетінің жоғалуы"
    ],
    [
     "Проверьте вывод: Память здесь не тестировали.",
     "Check the inference: Memory was not tested.",
     "Қорытындыны тексеріңіз: Ес бұл жерде тексерілмеген."
    ],
    [
     "Память здесь не тестировали.",
     "Memory was not tested.",
     "Ес бұл жерде тексерілмеген."
    ]
   ],
   [
    "3",
    [
     "Интенсивность субъективного позыва",
     "Intensity of subjective urge",
     "Субъектив құмарлық қарқыны"
    ],
    [
     "В карте отмечено: Сравнивали шкалу желания.",
     "Chart observation: The measure was an urge scale.",
     "Картадағы бақылау: Салыстыру құмарлық шкаласымен болды."
    ],
    [
     "Сравнивали шкалу желания.",
     "The measure was an urge scale.",
     "Салыстыру құмарлық шкаласымен болды."
    ]
   ]
  ]
 },
 {
  "key": "s4",
  "correct": 1,
  "title": [
   "Сигнал без исхода",
   "Cue without outcome",
   "Нәтижесіз белгі"
  ],
  "situation": [
   "Прочтите подтверждающую запись.",
   "Read the supporting record.",
   "Қосымша растайтын жазбаны оқыңыз."
  ],
  "newData": [
   "Реакция появилась на знакомое место без фактического употребления.",
   "The familiar setting elicited a response without alcohol consumption.",
   "Таныс орта нақты тұтынусыз жауап туғызды."
  ],
  "task": [
   "Как модель обучения это объясняет?",
   "How does a learning model explain this?",
   "Үйрену үлгісі мұны қалай түсіндіреді?"
  ],
  "mechanism": [
   "Ранее связанный с результатом контекст приобретает мотивационную значимость.",
   "A context once paired with an outcome can acquire motivational salience.",
   "Нәтижемен бұрын жұптасқан орта мотивациялық мәнге ие болады."
  ],
  "options": [
   [
    "1",
    [
     "Непосредственный химический эффект",
     "Direct pharmacological effect",
     "Тікелей фармакологиялық әсер"
    ],
    [
     "Проверьте вывод: Употребления в сравнении не было.",
     "Check the inference: No consumption occurred in the comparison.",
     "Қорытындыны тексеріңіз: Салыстыруда тұтыну болған жоқ."
    ],
    [
     "Употребления в сравнении не было.",
     "No consumption occurred in the comparison.",
     "Салыстыруда тұтыну болған жоқ."
    ]
   ],
   [
    "2",
    [
     "Выученный контекстный ответ",
     "Learned context response",
     "Үйренген мәнмәтін жауабы"
    ],
    [
     "В карте отмечено: Реакция возникла и без результата.",
     "Chart observation: The response occurred without the outcome.",
     "Картадағы бақылау: Жауап нәтижесіз де пайда болды."
    ],
    [
     "Реакция возникла и без результата.",
     "The response occurred without the outcome.",
     "Жауап нәтижесіз де пайда болды."
    ]
   ],
   [
    "3",
    [
     "Случайная ошибка памяти всегда",
     "Always a random memory error",
     "Әрдайым кездейсоқ ес қатесі"
    ],
    [
     "Проверьте вывод: Ответ варьировал систематически по контексту.",
     "Check the inference: The response varied systematically by context.",
     "Қорытындыны тексеріңіз: Жауап мәнмәтінге қарай жүйелі өзгерді."
    ],
    [
     "Ответ варьировал систематически по контексту.",
     "The response varied systematically by context.",
     "Жауап мәнмәтінге қарай жүйелі өзгерді."
    ]
   ]
  ]
 },
 {
  "key": "s5",
  "correct": 0,
  "title": [
   "Другие объяснения",
   "Alternative explanations",
   "Баламалы түсініктер"
  ],
  "situation": [
   "Сопоставьте альтернативные объяснения.",
   "Compare alternative explanations.",
   "Баламалы түсініктерді салыстырыңыз."
  ],
  "newData": [
   "Снимки подобраны по освещению, но знакомое место ещё связано с эмоциональными воспоминаниями.",
   "Images were matched for illumination; the familiar place may also evoke emotional memories.",
   "Суреттер жарығы тең, бірақ таныс орын эмоциялық еске де байланысты."
  ],
  "task": [
   "Что остаётся потенциальным смешением?",
   "What may still confound the comparison?",
   "Қай ықпал әлі араласуы мүмкін?"
  ],
  "mechanism": [
   "Совпадение физических параметров не выравнивает психологическую значимость.",
   "Matching physical parameters does not equate psychological salience.",
   "Физикалық параметрлерді теңестіру психологиялық мәнді тең етпейді."
  ],
  "options": [
   [
    "1",
    [
     "Эмоциональная значимость знакомой сцены",
     "Emotional salience of the familiar setting",
     "Таныс көріністің эмоциялық мәні"
    ],
    [
     "В карте отмечено: Шкала не разделила два источника значения.",
     "Chart observation: The rating did not separate these sources.",
     "Картадағы бақылау: Шкала екі мән көзін бөлмеді."
    ],
    [
     "Шкала не разделила два источника значения.",
     "The rating did not separate these sources.",
     "Шкала екі мән көзін бөлмеді."
    ]
   ],
   [
    "2",
    [
     "Отсутствие изображения в одном условии",
     "No image in one condition",
     "Бір жағдайда сурет жоқтығы"
    ],
    [
     "Проверьте вывод: Изображения были в обоих условиях.",
     "Check the inference: Both conditions contained images.",
     "Қорытындыны тексеріңіз: Екі жағдайда да сурет болды."
    ],
    [
     "Изображения были в обоих условиях.",
     "Both conditions contained images.",
     "Екі жағдайда да сурет болды."
    ]
   ],
   [
    "3",
    [
     "Употребление в эксперименте",
     "Consumption during the comparison",
     "Салыстыру кезіндегі тұтыну"
    ],
    [
     "Проверьте вывод: Его не было.",
     "Check the inference: No consumption took place.",
     "Қорытындыны тексеріңіз: Тұтыну болған жоқ."
    ],
    [
     "Его не было.",
     "No consumption took place.",
     "Тұтыну болған жоқ."
    ]
   ]
  ]
 },
 {
  "key": "s6",
  "correct": 2,
  "title": [
   "Прогноз",
   "Prediction",
   "Болжам"
  ],
  "situation": [
   "Сформулируйте итог и его предел.",
   "State the conclusion and its limit.",
   "Қорытындыны және оның шегін айтыңыз."
  ],
  "newData": [
   "Изменение зарегистрировано дважды, но длительный исход не изучался.",
   "The change recurred twice; long-term outcome was not examined.",
   "Өзгеріс екі рет қайталанды; ұзақ нәтиже зерттелмеді."
  ],
  "task": [
   "Что обоснованно утверждать?",
   "What can reasonably be concluded?",
   "Нені негізді айтуға болады?"
  ],
  "mechanism": [
   "Реакция на стимул и реальное поведение требуют отдельных наблюдений.",
   "A cue response and actual behavior require different observations.",
   "Белгі жауабы мен нақты әрекетке бөлек бақылаулар керек."
  ],
  "options": [
   [
    "1",
    [
     "Рецидив неизбежен",
     "Relapse is inevitable",
     "Қайталану сөзсіз"
    ],
    [
     "Проверьте вывод: Продольных данных нет.",
     "Check the inference: There are no longitudinal data.",
     "Қорытындыны тексеріңіз: Бойлық дерек жоқ."
    ],
    [
     "Продольных данных нет.",
     "There are no longitudinal data.",
     "Бойлық дерек жоқ."
    ]
   ],
   [
    "2",
    [
     "Субъективная реакция клинически ничего не значит",
     "Subjective response has no clinical relevance",
     "Субъектив жауаптың клиникалық мәні жоқ"
    ],
    [
     "Проверьте вывод: Переживание остаётся частью анамнеза.",
     "Check the inference: The experience remains part of the history.",
     "Қорытындыны тексеріңіз: Сезім анамнез бөлігі болып қалады."
    ],
    [
     "Переживание остаётся частью анамнеза.",
     "The experience remains part of the history.",
     "Сезім анамнез бөлігі болып қалады."
    ]
   ],
   [
    "3",
    [
     "Позыв контекстно-зависим, исход не предсказан",
     "Urge is context-sensitive; outcome is unknown",
     "Құмарлық мәнмәтінге тәуелді, нәтиже белгісіз"
    ],
    [
     "В карте отмечено: Есть данные о реакции, не о дальнейшем поведении.",
     "Chart observation: Data concern reactivity, not future behavior.",
     "Картадағы бақылау: Дерек жауапқа қатысты, кейінгі әрекетке емес."
    ],
    [
     "Есть данные о реакции, не о дальнейшем поведении.",
     "Data concern reactivity, not future behavior.",
     "Дерек жауапқа қатысты, кейінгі әрекетке емес."
    ]
   ]
  ]
 }
] as const;
export function m16R51(language: Language): VirtualPatientScenario {
 const i=language==="RU"?0:language==="EN"?1:2;
 const copy=(v:readonly [string,string,string])=>v[i];
 return {
  id:m16R51Id,moduleId:16,visualProfile:null,title:copy(metadata.title),patient:copy(metadata.patient),profile:copy(metadata.profile),
  opening:copy(metadata.opening),syntheticNote:copy(metadata.note),mechanismSummary:copy(metadata.summary),
  provenance:{kind:"simulation",documented:[],adaptationNote:copy(metadata.adapt),citations:[{title:"Subcortical correlates of craving in recently abstinent alcoholic patients.",href:"https://pubmed.ncbi.nlm.nih.gov/11431229/"}]},
  stages:stages.map((s):VirtualPatientStage=>{
   const id="vp-16-"+m16R51Id+"-"+s.key;
   return {id,title:copy(s.title),situation:copy(s.situation),newData:copy(s.newData),task:copy(s.task),mentorPrompt:copy(metadata.hint),mechanism:copy(s.mechanism),correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:id+"-"+key,text:copy(text),response:copy(response),feedback:copy(feedback)})) as VirtualPatientStage["options"]};
  })
 };
}
