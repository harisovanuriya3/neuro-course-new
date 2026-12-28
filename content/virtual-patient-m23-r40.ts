import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m23R40Id = "kanji-kana-reading";
const steps:Step[] = [
 {
  "key": "compare",
  "correct": 1,
  "title": [
   "Что сравнивали?",
   "What was compared?",
   "Не салыстырылды?"
  ],
  "data": [
   "Авторы проверяли слова и псевдослова в кандзи и кана.",
   "The authors tested words and nonwords in Kanji and Kana.",
   "Авторлар кандзи мен канадағы сөздер мен жалған сөздерді тексерген."
  ],
  "task": [
   "Зачем нужны два измерения сравнения?",
   "Why compare along two dimensions?",
   "Неге екі өлшем бойынша салыстыру қажет?"
  ],
  "mechanism": [
   "Существующее слово может опираться на усвоенное словарное соответствие; псевдослово этого преимущества не имеет. Письменность тоже меняет требования.",
   "A real word may recruit established lexical knowledge; a nonword lacks that advantage. Script changes the demands too.",
   "Нақты сөз бұрынғы сөздік білімге сүйене алады; жалған сөзде бұл артықшылық жоқ. Жазу жүйесі де талапты өзгертеді."
  ],
  "options": [
   [
    "time",
    [
     "Сравнить только время проведения обследования.",
     "Compare only examination time.",
     "Тек тексеру уақытын салыстыру."
    ],
    [
     "Слово и тип письма не разделены.",
     "Word status and script are not distinguished.",
     "Сөз түрі мен жазу жүйесі ажыратылмаған."
    ],
    [
     "Время дня не выявляет избирательность.",
     "Clock time does not identify selectivity.",
     "Сынақ уақыты іріктемелілікті анықтамайды."
    ]
   ],
   [
    "two",
    [
     "Отдельно проверить, является ли строка словом, и какой письменностью она представлена.",
     "Distinguish lexical status and which script is used.",
     "Тіркестің сөз болуы мен қай жазу түрінде берілгенін бөлек тексеру."
    ],
    [
     "Появляются два сравнения.",
     "Two contrasts are available.",
     "Екі салыстыру пайда болады."
    ],
    [
     "Можно отличить общий дефицит от зависимого от условий.",
     "General difficulty can be distinguished from selective impairment.",
     "Жалпы қиындық іріктемелі бұзылыстан ажыратылады."
    ]
   ],
   [
    "all",
    [
     "Объединить все стимулы в один результат.",
     "Pool every item into one score.",
     "Барлық стимулды бір баллға біріктіру."
    ],
    [
     "Один счёт скрывает контраст.",
     "One score hides the contrast.",
     "Бір балл айырманы жасырады."
    ],
    [
     "Нельзя увидеть, где дефицит сильнее.",
     "The selective difficulty is obscured.",
     "Қай жерде қиындық басым екені көрінбейді."
    ]
   ]
  ]
 },
 {
  "key": "script",
  "correct": 2,
  "title": [
   "Кандзи и кана",
   "Kanji and Kana",
   "Кандзи және кана"
  ],
  "data": [
   "Двузнаковые псевдослова кандзи читались с трудом. Чтение слов и псевдослов кана и проверенных слов кандзи было возможно.",
   "Two-character Kanji nonwords were difficult. Kana words and nonwords and the tested Kanji words could be read.",
   "Екі таңбалы кандзи жалған сөздері қиын оқылған. Кана сөздері мен жалған сөздері және тексерілген кандзи сөздері оқылған."
  ],
  "task": [
   "Какой результат наиболее точен?",
   "Which description is most accurate?",
   "Қай сипаттама дәлірек?"
  ],
  "mechanism": [
   "Нарушение не охватило все новые строки и все кандзи: оно особенно проявилось при сочетании двух признаков.",
   "Difficulty did not affect all novel strings or all Kanji; the combination of features mattered.",
   "Қиындық барлық жаңа тіркес не бүкіл кандзиге таралмаған; екі белгінің қосындысында айқын болған."
  ],
  "options": [
   [
    "all",
    [
     "Не читались никакие псевдослова.",
     "No nonwords could be read.",
     "Ешбір жалған сөз оқылмаған."
    ],
    [
     "Псевдослова кана были доступны.",
     "Kana nonwords were readable.",
     "Кана жалған сөздері оқылған."
    ],
    [
     "Нельзя убрать письменность из результата.",
     "The script contrast matters.",
     "Жазу жүйесінің айырмасын жоғалтпау керек."
    ]
   ],
   [
    "kanji",
    [
     "Не читалось ничего в кандзи.",
     "No Kanji could be read.",
     "Кандзиде ешнәрсе оқылмаған."
    ],
    [
     "Проверенные реальные слова кандзи читались.",
     "Tested real Kanji words were readable.",
     "Тексерілген нақты кандзи сөздері оқылған."
    ],
    [
     "Лексический статус имеет значение.",
     "Lexical status matters.",
     "Сөздің бар-жоғы маңызды."
    ]
   ],
   [
    "selective",
    [
     "Наиболее проблемны псевдослова кандзи, а не все новые строки и не весь кандзи.",
     "Kanji nonwords were particularly difficult, not all nonwords or all Kanji.",
     "Негізінен кандзи жалған сөздері қиын, барлық жалған сөз не бүкіл кандзи емес."
    ],
    [
     "Оба сравнения сохранены.",
     "Both contrasts are retained.",
     "Екі салыстыру да сақталған."
    ],
    [
     "Так описана избирательность чтения.",
     "This preserves the selective reading deficit.",
     "Оқудың іріктемелі қиындығы сақталды."
    ]
   ]
  ]
 },
 {
  "key": "word",
  "correct": 0,
  "title": [
   "Одной знакомости мало",
   "Familiarity alone is insufficient",
   "Таныстық қана жеткіліксіз"
  ],
  "data": [
   "В карте псевдослова кана читались, но определённые псевдослова кандзи — с трудом.",
   "Kana nonwords were readable while tested Kanji nonwords were difficult.",
   "Кана жалған сөздері оқылған, тексерілген кандзи жалған сөздері қиын болған."
  ],
  "task": [
   "Какую альтернативу ослабляет это сравнение?",
   "Which alternative is weakened?",
   "Қай балама әлсірейді?"
  ],
  "mechanism": [
   "Проблему нельзя свести к общей невозможности произносить любой новый зрительный ряд.",
   "Difficulty cannot be reduced to inability to pronounce any novel visual string.",
   "Қиындықты кез келген жаңа көру тіркесін айта алмауға теңеуге болмайды."
  ],
  "options": [
   [
    "weaken",
    [
     "Общую невозможность читать любые новые последовательности.",
     "A global inability to read every new string.",
     "Кез келген жаңа тіркесті оқи алмау."
    ],
    [
     "На новых строках кана были успешные ответы.",
     "Novel Kana strings could be read.",
     "Жаңа кана тіркестері оқылған."
    ],
    [
     "Это прямой контрпример общему объяснению.",
     "That is a direct counterexample.",
     "Бұл жалпы түсіндірмеге тікелей қарсы мысал."
    ]
   ],
   [
    "context",
    [
     "Влияние конкретной письменности на результат.",
     "Influence of script on the result.",
     "Жазу түрінің нәтижеге ықпалы."
    ],
    [
     "Результаты менялись по письменности.",
     "Outcomes differed across scripts.",
     "Жазуға қарай нәтиже өзгеше."
    ],
    [
     "Это скорее поддерживает влияние.",
     "That supports rather than weakens the influence.",
     "Бұл ықпалды әлсіретпей, қолдайды."
    ]
   ],
   [
    "lex",
    [
     "Контраст реального слова и псевдослова в кандзи.",
     "The contrast between real Kanji words and nonwords.",
     "Кандзидегі нақты сөз бен жалған сөз айырмасы."
    ],
    [
     "В карте этот контраст есть.",
     "That contrast is documented.",
     "Мұндай айырма картада бар."
    ],
    [
     "Кана не отменяет результат кандзи.",
     "Kana does not erase the Kanji result.",
     "Кана кандзи нәтижесін жоққа шығармайды."
    ]
   ]
  ]
 },
 {
  "key": "repeat",
  "correct": 1,
  "title": [
   "Проба без чтения",
   "A task without written input",
   "Жазусыз тапсырма"
  ],
  "data": [
   "Авторы также описали невозможность повторить псевдослова в задании с перестановкой. Чтение кана при этом было доступно.",
   "The authors also report failure to repeat reversal nonwords. Kana reading remained possible.",
   "Авторлар қайта орналастырылған жалған сөздерді қайталау мүмкін болмағанын жазған. Кананы оқу мүмкін болған."
  ],
  "task": [
   "Почему эта находка не равна ошибке распознавания знаков?",
   "Why is this not equivalent to visual character recognition failure?",
   "Бұл таңбаны көру арқылы тану қатесіне неге тең емес?"
  ],
  "mechanism": [
   "Повторение с перестройкой проверяет другую операцию над звуковой формой; оно не измеряет только зрительное распознавание.",
   "Reversal repetition probes another operation on sound forms, not merely visual recognition.",
   "Қайта реттеп қайталау дыбыс пішінінің басқа әрекетін тексереді; бұл тек көру арқылы тану емес."
  ],
  "options": [
   [
    "eye",
    [
     "Это точная мера остроты зрения.",
     "It directly measures visual acuity.",
     "Бұл көру өткірлігінің тікелей өлшемі."
    ],
    [
     "В задании оценивается звуковая работа.",
     "The task involves phonological processing.",
     "Тапсырма дыбыстық өңдеуге қатысты."
    ],
    [
     "Другое задание — другой показатель.",
     "A different task measures something else.",
     "Бөлек тапсырма бөлек көрсеткіш."
    ]
   ],
   [
    "distinct",
    [
     "Это дополнение о звуковой манипуляции, отдельное от чтения знака.",
     "It adds evidence on sound manipulation, distinct from reading a character.",
     "Дыбыстық әрекет жайлы қосымша дерек, таңбаны оқудан бөлек."
    ],
    [
     "Можно описать оба результата отдельно.",
     "Both results can be stated separately.",
     "Екі нәтиже бөлек сипатталады."
    ],
    [
     "Полного отсутствия фонологической обработки этим не доказано.",
     "It does not show total absence of phonological processing.",
     "Фонологиялық өңдеудің толық жоғалуы дәлелденбейді."
    ]
   ],
   [
    "all",
    [
     "Повторение доказывает, что кана тоже никогда не читалась.",
     "Repetition failure proves Kana was never readable.",
     "Қайталау қатесі кана ешқашан оқылмағанын дәлелдейді."
    ],
    [
     "Кана читалась в описанных пробах.",
     "Kana was readable in the reported tasks.",
     "Кана сипатталған сынамада оқылған."
    ],
    [
     "Один дефицит не аннулирует сохранный результат.",
     "One deficit does not erase preserved performance.",
     "Бір бұзылыс сақталған нәтижені жоққа шығармайды."
    ]
   ]
  ]
 },
 {
  "key": "theory",
  "correct": 2,
  "title": [
   "Модель и наблюдение",
   "Model versus observation",
   "Үлгі және бақылау"
  ],
  "data": [
   "Авторы анализировали профиль с помощью когнитивных моделей чтения. Приведён один пациент и конкретные письменности.",
   "The authors interpreted the pattern using models of reading. The report concerns one patient and specific scripts.",
   "Авторлар көріністі когнитивтік оқу үлгілерімен түсіндірген. Бір пациент пен нақты жазулар қаралған."
  ],
  "task": [
   "Что не устанавливается этим сравнением?",
   "What does this comparison not establish?",
   "Салыстыру нені анықтамайды?"
  ],
  "mechanism": [
   "Модель может объяснять диссоциацию, но она не доказывает единственный анатомический путь или такой же профиль для всех письменностей.",
   "A model can account for the dissociation without proving one anatomical route or the same profile for every script.",
   "Үлгі алшақтауды түсіндіре алады, бірақ жалғыз анатомиялық жолды не барлық жазуда бірдей көріністі дәлелдемейді."
  ],
  "options": [
   [
    "case",
    [
     "Избирательная трудность для определённых строк зарегистрирована.",
     "Selective difficulty for particular strings was reported.",
     "Нақты тіркестердің іріктемелі қиындығы тіркелген."
    ],
    [
     "Это исходное наблюдение.",
     "That is an observed finding.",
     "Бұл бастапқы бақылау."
    ],
    [
     "Его можно сохранять в разборе.",
     "It remains part of the summary.",
     "Оны талдауда сақтауға болады."
    ]
   ],
   [
    "contrast",
    [
     "Кана и кандзи различались по результатам.",
     "Kana and Kanji results differed.",
     "Кана мен кандзи нәтижелері әртүрлі."
    ],
    [
     "Именно это сопоставлялось в статье.",
     "That contrast was reported.",
     "Бұл айырма мақалада берілген."
    ],
    [
     "Это не недоказанное обобщение.",
     "This is not an unsupported generalization.",
     "Бұл негізсіз жалпылау емес."
    ]
   ],
   [
    "exact",
    [
     "Один универсальный нейронный путь чтения всех письменностей.",
     "One universal neural route for reading every script.",
     "Барлық жазуды оқудың жалғыз әмбебап нейрондық жолы."
    ],
    [
     "Одно наблюдение не охватывает все языки.",
     "One case does not cover all languages.",
     "Бір жағдай барлық тілді қамтымайды."
    ],
    [
     "Модель не равна прямой анатомической записи.",
     "A model is not a direct anatomical recording.",
     "Үлгі тікелей анатомиялық жазба емес."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Предел формулировки",
   "Scope of the conclusion",
   "Қорытынды шегі"
  ],
  "data": [
   "Речь идёт об одной клинической истории с конкретными наборами слов и псевдослов.",
   "This is one clinical case with specific word and nonword sets.",
   "Бұл нақты сөз және жалған сөз топтамалары бар бір клиникалық жағдай."
  ],
  "task": [
   "Какая строка годится для записи?",
   "Which chart conclusion is appropriate?",
   "Картаға қай қорытынды дұрыс?"
  ],
  "mechanism": [
   "Указать сохранные и нарушенные условия без переноса на все тексты, языки или локализацию очага.",
   "State spared and impaired conditions without extrapolating to all texts, languages, or a lesion site.",
   "Сақталған және бұзылған жағдайларды атап, барлық мәтінге, тілге не ошақ орнына жалпыламау."
  ],
  "options": [
   [
    "bounded",
    [
     "В наблюдении трудность чтения зависит от письменности и статуса строки как слова.",
     "Reading difficulty in this case varied with script and lexical status.",
     "Осы жағдайда оқу қиындығы жазу мен тіркестің сөз болуына тәуелді."
    ],
    [
     "Обе стороны сравнения присутствуют в выводе.",
     "Both dimensions remain in the conclusion.",
     "Екі салыстыру өлшемі қорытындыда бар."
    ],
    [
     "Это не универсальная схема любой дислексии.",
     "It is not a universal account of dyslexia.",
     "Бұл дислексияның әмбебап үлгісі емес."
    ]
   ],
   [
    "none",
    [
     "Чтение всех материалов полностью утрачено.",
     "Reading all materials was completely lost.",
     "Барлық материалды оқу түгел жоғалған."
    ],
    [
     "Несколько условий читались успешно.",
     "Several conditions were readable.",
     "Бірнеше жағдай сәтті оқылған."
    ],
    [
     "Глобальная формулировка неверна.",
     "The global claim is inaccurate.",
     "Жалпы тұжырым дұрыс емес."
    ]
   ],
   [
    "cause",
    [
     "Установлен один очаг и назначено лечение.",
     "One lesion was localized and treatment established.",
     "Бір ошақ анықталып, ем белгіленген."
    ],
    [
     "Терапевтических данных в выдержке нет.",
     "No treatment data are supplied.",
     "Үзіндіде ем дерегі жоқ."
    ],
    [
     "Разбор относится к компонентам чтения.",
     "The teaching focus concerns reading components.",
     "Талдау оқу құрамдарына қатысты."
    ]
   ]
  ]
 }
];
const opening:T = ["В опубликованном случае японоговорящий пациент испытывал приобретённую трудность чтения. Сопоставьте результаты для известных слов и новых сочетаний знаков.", "A published Japanese-speaking patient developed difficulty reading. Compare results for known words and novel character strings.", "Жарияланған жағдайда жапон тілінде сөйлейтін пациенттің оқу қиындығы жүре пайда болған. Таныс сөздер мен жаңа таңба тіркестерінің нәтижелерін салыстырыңыз."];
const title:T = ["Одна жалоба, два вида письма", "One reading complaint, two scripts", "Бір оқу қиындығы, екі жазу жүйесі"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Один пациент по аннотации. Термины кандзи и кана сохранены; результаты в учебном примере не переносятся на другие письменности. Баллы и биографию не добавляли.", "One patient from the abstract. Kanji and Kana are retained; the pattern is not assumed to transfer to other writing systems. No scores or biographical details are added.", "Аңдатпадағы бір пациент. Кандзи мен кана атаулары сақталды; көрініс басқа жазу жүйелеріне көшірілмейді. Балл мен өмірбаян қосылмаған."];
const caption:T = ["Чтение зависит от реальности слова и письменности в этом случае; профиль не доказывает единственный маршрут чтения или такой же эффект в других языках.", "Reading depends on lexical status and script in this case; the profile does not prove a unique reading route or the same effect across languages.", "Бұл жағдайда оқу сөздің таныстығы мен жазуға тәуелді; жалғыз оқу жолы не басқа тілдегі бірдей әсер дәлелденбейді."];
export function m23R40(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m23R40Id,moduleId:23,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Uema, Uno, Hashimoto & Sambai (2022). A case of acquired phonological dyslexia with selective impairment of Kanji.",href:"https://pubmed.ncbi.nlm.nih.gov/35476607/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-23-${m23R40Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
