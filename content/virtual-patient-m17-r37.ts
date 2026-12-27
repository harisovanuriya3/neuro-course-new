import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m17R37Id = "knowing-without-conditioning";
const steps:Step[] = [
 {
  "key": "measures",
  "correct": 1,
  "title": [
   "Что уже измерено?",
   "What was measured?",
   "Не өлшенген?"
  ],
  "data": [
   "Запись одного пациента включает словесный отчёт о сочетании сигналов и измеряемый автономный ответ.",
   "The patient's record includes verbal knowledge of pairings and measured autonomic response.",
   "Пациент жазбасына белгілер жұбы туралы ауызша есеп және өлшенген автономдық жауап кірген."
  ],
  "task": [
   "Как различить эти две находки?",
   "How should the two findings be distinguished?",
   "Екі нәтижені қалай ажыратамыз?"
  ],
  "mechanism": [
   "Явное знание отношений и выработка физиологического ответа — разные результаты обучения.",
   "Explicit knowledge and physiology-based acquisition are separate learning outcomes.",
   "Айқын білім мен шартты физиологиялық жауап — үйренудің бөлек нәтижелері."
  ],
  "options": [
   [
    "same",
    [
     "Словесный отчёт автоматически подтверждает условный ответ.",
     "A verbal report automatically confirms conditioning.",
     "Ауызша есеп шартты жауапты автоматты растайды."
    ],
    [
     "Автономный канал оценивался отдельно.",
     "The autonomic channel was evaluated separately.",
     "Автономдық арна бөлек бағаланған."
    ],
    [
     "Один результат нельзя вывести из другого.",
     "One outcome does not imply the other.",
     "Бір нәтижеден екіншісі шықпайды."
    ]
   ],
   [
    "distinct",
    [
     "Сопоставить знание пары сигналов с изменением автономной записи.",
     "Compare knowledge of pairings with the autonomic recording.",
     "Белгі жұптарын білуді автономдық жазбамен салыстыру."
    ],
    [
     "Две находки остаются независимыми в карте.",
     "The chart distinguishes the outcomes.",
     "Картада екі нәтиже бөлек қалады."
    ],
    [
     "Так можно заметить расхождение.",
     "This can detect a dissociation.",
     "Бұл алшақтауды байқауға мүмкіндік береді."
    ]
   ],
   [
    "feel",
    [
     "Подставить оценку переживаемого страха вместо обоих показателей.",
     "Replace both measures with self-rated felt fear.",
     "Екі өлшемді де сезілген қорқыныш бағасымен алмастыру."
    ],
    [
     "Так пропадут результаты двух исходных проверок.",
     "Both original measures would be lost.",
     "Бастапқы екі тексеру дерегі жоғалады."
    ],
    [
     "Субъективное чувство — третья переменная.",
     "Subjective feeling is a third outcome.",
     "Субъективті сезім — үшінші айнымалы."
    ]
   ]
  ]
 },
 {
  "key": "contrast",
  "correct": 2,
  "title": [
   "Знание есть, условный ответ не выявлен",
   "Knowledge without the measured conditioned response",
   "Білім бар, шартты жауап анықталмаған"
  ],
  "data": [
   "Пациент усвоил явные сведения о сочетании зрительных или звуковых сигналов. Условные автономные ответы не выработались.",
   "The patient learned the explicit visual or auditory cue pairings but did not acquire conditioned autonomic responses.",
   "Пациент көру не есту белгілерінің жұптарын айқын меңгерген, бірақ шартты автономдық жауап қалыптаспаған."
  ],
  "task": [
   "Какая формулировка совпадает с записью?",
   "Which wording fits the chart?",
   "Қай тұжырым жазбаға сай?"
  ],
  "mechanism": [
   "Этот человек показал явное знание при отсутствии приобретённой автономной реакции в исследованной задаче.",
   "This person showed explicit knowledge despite absent acquisition of the measured autonomic response.",
   "Осы адам айқын білім көрсетті, зерттелген шартты автономдық жауап қалыптаспаған."
  ],
  "options": [
   [
    "bothnone",
    [
     "Обе формы обучения отсутствовали.",
     "Neither outcome was acquired.",
     "Үйренудің екі түрі де болмаған."
    ],
    [
     "Пациент назвал сочетания сигналов.",
     "The patient could report the pairings.",
     "Пациент белгі жұптарын айта алған."
    ],
    [
     "Явное знание было получено.",
     "Explicit knowledge was acquired.",
     "Айқын білім меңгерілген."
    ]
   ],
   [
    "inverse",
    [
     "Условный ответ сформировался, а факты не были усвоены.",
     "Conditioning occurred, but facts were not learned.",
     "Шартты жауап қалыптасқан, деректер меңгерілмеген."
    ],
    [
     "Для этого человека приведён обратный рисунок.",
     "The reverse pattern is reported for this person.",
     "Осы адамда кері көрініс берілген."
    ],
    [
     "Нельзя менять направление диссоциации.",
     "The direction of dissociation matters.",
     "Диссоциация бағытын ауыстыруға болмайды."
    ]
   ],
   [
    "present",
    [
     "Явные связи усвоены, измеренная условная автономная реакция — нет.",
     "Explicit pairings were learned, the measured autonomic response was not.",
     "Айқын жұптар меңгерілген, өлшенген шартты автономдық жауап қалыптаспаған."
    ],
    [
     "Оба результата принадлежат одному пациенту.",
     "Both findings are from the same patient.",
     "Екі нәтиже де бір пациентке қатысты."
    ],
    [
     "Это конкретная диссоциация.",
     "That is the specific dissociation.",
     "Бұл нақты диссоциация."
    ]
   ]
  ]
 },
 {
  "key": "sensory",
  "correct": 0,
  "title": [
   "Трудность одного или обоих входов?",
   "One cue modality or both?",
   "Бір не екі белгі модальдігі ме?"
  ],
  "data": [
   "Отсутствие приобретённой автономной реакции описано для зрительных и звуковых сигналов, факты о сочетаниях были доступны.",
   "Failure to acquire the response was reported for visual and auditory cues; knowledge of pairings was available.",
   "Жауаптың қалыптаспауы көру және есту белгілерінде байқалған; жұптар туралы білім сақталған."
  ],
  "task": [
   "Что это меняет в объяснении через один орган чувств?",
   "How does this affect an explanation based on just one sensory organ?",
   "Бұл бір сезім мүшесіне негізделген түсіндірмені қалай өзгертеді?"
  ],
  "mechanism": [
   "Результат в двух модальностях и явное знание ослабляют объяснение только утратой слуха либо зрения; все сенсорные функции этим не оценены.",
   "Two cue modalities and acquired knowledge weaken an explanation based solely on vision or hearing loss; they do not test every sensory function.",
   "Екі модальдік пен айқын білім тек көру не есту жоғалуын түсіндірме ретінде әлсіретеді; барлық сезім қызметі тексерілген жоқ."
  ],
  "options": [
   [
    "weaken",
    [
     "Изолированное нарушение одного входа хуже объясняет рисунок.",
     "An isolated deficit in one input is a weaker account.",
     "Бір кірістің оқшау бұзылысы көріністі нашар түсіндіреді."
    ],
    [
     "Задействованы два вида сигналов.",
     "Two cue modalities were involved.",
     "Екі белгі модальдігі қатысқан."
    ],
    [
     "Два вида данных уменьшают одноканальную альтернативу.",
     "Two modalities weaken a single-channel account.",
     "Екі модальдік бір арналы баламаны әлсіретеді."
    ]
   ],
   [
    "blind",
    [
     "Доказана полная слепота.",
     "Total blindness is established.",
     "Толық соқырлық дәлелденген."
    ],
    [
     "Зрительные сочетания были усвоены.",
     "Visual pairings were learned.",
     "Көру жұптары меңгерілген."
    ],
    [
     "Условный ответ не является проверкой наличия зрения.",
     "Conditioning is not a test of vision itself.",
     "Шартты жауап көрудің барын тексермейді."
    ]
   ],
   [
    "perfect",
    [
     "Все органы чувств доказанно нормальны.",
     "All sensory systems are proven normal.",
     "Барлық сезім жүйесі қалыпты екені дәлелденген."
    ],
    [
     "Серия не оценивает всё сенсорное функционирование.",
     "The report does not evaluate every sensory function.",
     "Мақала барлық сезім қызметін бағаламайды."
    ],
    [
     "Из двух условий нельзя вывести общую норму.",
     "Two conditions do not establish universal normality.",
     "Екі жағдайдан толық қалыптылық шықпайды."
    ]
   ]
  ]
 },
 {
  "key": "scope",
  "correct": 1,
  "title": [
   "Запись ответа и переживание",
   "Recorded response and felt emotion",
   "Тіркелген жауап және сезім"
  ],
  "data": [
   "Описан конкретный условный автономный показатель. Исходы других эмоциональных реакций этого пациента в учебный разбор не включены.",
   "A specific conditioned autonomic outcome was reported. Other emotional responses are not included here.",
   "Нақты шартты автономдық көрсеткіш сипатталған. Басқа эмоциялық жауаптар талдауға енгізілмеген."
  ],
  "task": [
   "Можно ли утверждать, что пациент ничего эмоционально не чувствовал?",
   "Can we infer the patient felt no emotion?",
   "Пациент эмоцияны мүлде сезбеді деп айтуға бола ма?"
  ],
  "mechanism": [
   "Отсутствие измеренной условной реакции не измеряет напрямую все переживания и автономные ответы.",
   "Absence of the measured conditioned response does not directly measure all feelings or autonomic responses.",
   "Өлшенген шартты жауаптың болмауы барлық сезім мен автономдық жауапты тікелей өлшемейді."
  ],
  "options": [
   [
    "none",
    [
     "Да; любые эмоции отсутствуют.",
     "Yes; all emotion is absent.",
     "Иә; еш эмоция жоқ."
    ],
    [
     "Описан один физиологический результат.",
     "One physiological outcome is described.",
     "Бір физиологиялық нәтиже сипатталған."
    ],
    [
     "Нельзя обобщить его на все переживания.",
     "It cannot generalize to all feelings.",
     "Оны барлық сезімге жалпылауға болмайды."
    ]
   ],
   [
    "separate",
    [
     "Нет; можно говорить лишь об отсутствии измеренного условного ответа.",
     "No; only absence of the measured conditioned response is supported.",
     "Жоқ; өлшенген шартты жауаптың болмағанын ғана айтуға болады."
    ],
    [
     "Описание привязано к каналу и задаче.",
     "The claim is specific to the channel and task.",
     "Тұжырым осы арна мен тапсырмаға қатысты."
    ],
    [
     "Это не оценка всей эмоциональной жизни.",
     "This is not an assessment of all emotional experience.",
     "Бұл бүкіл эмоциялық өмірді бағаламайды."
    ]
   ],
   [
    "equiv",
    [
     "Явное знание является прямой мерой силы чувства.",
     "Explicit knowledge directly measures the intensity of feeling.",
     "Айқын білім сезім күшін тікелей өлшейді."
    ],
    [
     "Декларативная задача оценивает факт.",
     "The declarative task tests fact knowledge.",
     "Декларативті тапсырма деректі бағалайды."
    ],
    [
     "Знание не является шкалой переживания.",
     "Knowledge is not a feeling scale.",
     "Білім сезім шкаласы емес."
    ]
   ]
  ]
 },
 {
  "key": "anatomy",
  "correct": 2,
  "title": [
   "Анатомическая связь",
   "Anatomical association",
   "Анатомиялық байланыс"
  ],
  "data": [
   "Для этого участника авторы описали избирательное двустороннее поражение миндалины.",
   "The authors described selective bilateral amygdala damage in this patient.",
   "Авторлар осы пациентте амигдаланың екіжақты іріктемелі зақымын сипаттады."
  ],
  "task": [
   "Какой вывод анатомически уместен?",
   "Which anatomical inference is warranted?",
   "Қай анатомиялық қорытынды орынды?"
  ],
  "mechanism": [
   "Случай поддерживает участие миндалины в измеренной условной автономной реакции, но не определяет задачу одной структурой и не доказывает, что она действует изолированно.",
   "The case supports amygdala involvement in the measured conditioned autonomic response without implying an isolated or exclusive circuit.",
   "Жағдай өлшенген шартты автономдық жауапқа амигдаланың қатысуын қолдайды, бірақ оқшау не жалғыз тізбекті дәлелдемейді."
  ],
  "options": [
   [
    "hippo",
    [
     "В этом описании изолированно повреждён гиппокамп.",
     "The patient had an isolated hippocampal lesion.",
     "Бұл пациенттің гиппокампы ғана зақымданған."
    ],
    [
     "Для выбранного человека указана миндалина.",
     "Amygdala damage is reported for this individual.",
     "Осы адамда амигдала зақымы берілген."
    ],
    [
     "Случаи исследования нельзя объединять.",
     "Patients reported in the paper cannot be merged.",
     "Мақаладағы пациенттерді біріктіруге болмайды."
    ]
   ],
   [
    "only",
    [
     "Условный ответ реализует только миндалина.",
     "The amygdala alone generates the conditioned response.",
     "Шартты жауапты амигдала ғана жасайды."
    ],
    [
     "Остальные звенья сети этим не исключены.",
     "Other network components were not ruled out.",
     "Басқа желі құрамдары жоққа шығарылмаған."
    ],
    [
     "Участие не равно исключительной достаточности.",
     "Involvement does not establish exclusive sufficiency.",
     "Қатысу жалғыз жеткіліктілікті білдірмейді."
    ]
   ],
   [
    "role",
    [
     "Наблюдение согласуется с участием миндалины в данном ответе.",
     "The observation supports a role for the amygdala in this response.",
     "Бақылау осы жауапқа амигдаланың қатысуымен үйлеседі."
    ],
    [
     "Анатомическая находка согласована с поведением этого пациента.",
     "The anatomy aligns with this patient's findings.",
     "Анатомиялық дерек осы пациенттің нәтижесімен сәйкес."
    ],
    [
     "Это ограниченная связь, не универсальное правило.",
     "This is a limited inference, not a universal rule.",
     "Бұл әмбебап емес, шектеулі тұжырым."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Фраза для разбора",
   "Teaching conclusion",
   "Оқу қорытындысы"
  ],
  "data": [
   "У одного пациента описана сохранность знания пары сигналов при отсутствии условного автономного ответа, измеренного методом статьи.",
   "One person showed preserved pairing knowledge and no acquired autonomic response under the study measure.",
   "Бір адамда белгі жұптары туралы білім сақталып, мақаладағы өлшеммен шартты автономдық жауап қалыптаспаған."
  ],
  "task": [
   "Какая запись не выходит за пределы наблюдения?",
   "Which statement stays within the record?",
   "Қай тұжырым бақылау шегінде қалады?"
  ],
  "mechanism": [
   "Данные показывают расхождение двух форм результата у этого пациента, а не частоту или диагноз для других людей.",
   "The case shows a dissociation within this individual, not prevalence or a diagnostic rule for others.",
   "Жағдай осы адамның екі нәтижесінің алшақтығын көрсетеді, жиілік не басқаға диагноз ережесін емес."
  ],
  "options": [
   [
    "bounded",
    [
     "У этого пациента явные сведения усвоены, а измеренный условный ответ не сформировался.",
     "This patient acquired explicit knowledge without the measured conditioned response.",
     "Бұл пациент айқын білім меңгерген, өлшенген шартты жауап қалыптаспаған."
    ],
    [
     "Сохранены оба клинических наблюдения.",
     "Both patient findings are preserved.",
     "Пациенттің екі нәтижесі де сақталған."
    ],
    [
     "Вывод ограничен своим случаем.",
     "The inference stays within the case.",
     "Қорытынды осы жағдаймен шектеледі."
    ]
   ],
   [
    "all",
    [
     "Так отвечают все люди с лимбическими поражениями.",
     "All people with limbic damage respond this way.",
     "Лимбиялық зақымы бар барлық адам осылай жауап береді."
    ],
    [
     "Здесь только один выбранный пациент.",
     "Only one individual is used here.",
     "Мұнда бір пациент қана алынған."
    ],
    [
     "Частота и универсальность не установлены.",
     "Prevalence and universality are not established.",
     "Жиілік пен әмбебаптық анықталмаған."
    ]
   ],
   [
    "treat",
    [
     "Описание уже определяет необходимое лечение.",
     "The finding specifies a required treatment.",
     "Сипаттама қажетті емді белгілейді."
    ],
    [
     "Данных сравнения лечения нет.",
     "Treatment comparisons are absent.",
     "Емді салыстыру дерегі жоқ."
    ],
    [
     "Разбор поясняет физиологию, а не лечение.",
     "The case concerns physiology, not treatment.",
     "Талдау емді емес, физиологияны түсіндіреді."
    ]
   ]
  ]
 }
];
const opening:T = ["У пациента с известным поражением лимбических структур сопоставили ответы о значении сигналов и динамику автономных показателей.", "Clinicians compared answers about cues and recorded autonomic responses in a patient with known limbic damage.", "Лимбиялық аймақ зақымы белгілі пациентте белгілер туралы жауаптар мен автономдық көрсеткіштер салыстырылды."];
const title:T = ["Правило и реакция на сигнал", "A cue rule and its response", "Белгі ережесі мен жауап"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Адаптирован только пациент с поражением миндалины в статье Bechara et al. Другие участники и экспериментальные процедуры не перенесены; баллы и биография не добавлены.", "Only the patient with amygdala damage in Bechara et al. is represented. Other participants and experimental procedures are omitted; no scores or biographical details were added.", "Bechara және әріптестері мақаласындағы амигдаласы зақымданған бір пациент қана берілді. Басқа қатысушылар, сынама жүргізу тәсілі, балл мен өмірбаян қосылмаған."];
const caption:T = ["Знание связи может сохраняться при отсутствии измеренного условного ответа. Это не означает отсутствия всех эмоциональных и автономных реакций.", "Cue knowledge can survive in the absence of the measured conditioned response. This does not imply absence of all emotional or autonomic responses.", "Белгі байланысын білу өлшенген шартты жауапсыз сақтала алады. Бұл барлық эмоциялық және автономдық жауаптың жоғалуын білдірмейді."];
export function m17R37(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m17R37Id,moduleId:17,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Bechara, Tranel, Damasio, Adolphs, Rockland & Damasio (1995). Double dissociation of conditioning and declarative knowledge relative to the amygdala and hippocampus in humans.",href:"https://pubmed.ncbi.nlm.nih.gov/7652558/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-17-${m17R37Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
