import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";
type T = [string,string,string];
type Choice = [string,T,T,T];
type Step = {key:string; correct:0|1|2; title:T; data:T; task:T; mechanism:T; options:[Choice,Choice,Choice]};
export const m17R40Id = "tone-expression-gap";
const steps:Step[] = [
 {
  "key": "flat",
  "correct": 1,
  "title": [
   "Что изменилось в речи?",
   "What changed in the speech?",
   "Сөйлеуде не өзгерді?"
  ],
  "data": [
   "Голос был монотонным с малой вариацией высоты; при этом пациент правильно называл предметы и повторял фразы.",
   "Speech was monotone with little pitch variation, while object naming and phrase repetition were correct.",
   "Дауыс биіктігі аз өзгерген, бірсарынды болған; зат атау мен сөйлем қайталау дұрыс орындалған."
  ],
  "task": [
   "Что отделить от выбора и повторения слов?",
   "What should be separated from word selection and repetition?",
   "Сөз таңдау мен қайталаудан нені ажыратамыз?"
  ],
  "mechanism": [
   "Интонация накладывается на слова; правильное повторение не означает сохранности эмоционального тона.",
   "Prosody overlays words; correct repetition does not guarantee intact emotional tone.",
   "Интонация сөздерге үстемеленеді; дұрыс қайталау эмоциялық рең сақталды деген емес."
  ],
  "options": [
   [
    "aphasia",
    [
     "Подтверждена невозможность повторить слова.",
     "Inability to repeat words was confirmed.",
     "Сөз қайталау мүмкін еместігі расталды."
    ],
    [
     "Вместо этого описано верное повторение.",
     "Correct repetition was reported instead.",
     "Керісінше, дұрыс қайталау сипатталған."
    ],
    [
     "Не следует заменять наблюдаемую интонацию другим дефицитом.",
     "Do not replace prosody difficulty with another deficit.",
     "Интонация қиындығын басқа тапшылықпен алмастырмау керек."
    ]
   ],
   [
    "voice",
    [
     "Отдельно оценить интонацию и точность слов.",
     "Distinguish intonation from word accuracy.",
     "Интонация мен сөз дәлдігін бөлек қарастыру."
    ],
    [
     "Слова повторяются при уплощённом тоне.",
     "Words can be repeated with a flat tone.",
     "Сөздер бірсарынды үнмен қайталанады."
    ],
    [
     "Так выявляется особенность выражения.",
     "This isolates an expressive feature.",
     "Бұл білдіру ерекшелігін даралайды."
    ]
   ],
   [
    "normal",
    [
     "Правильные слова исключают любое речевое изменение.",
     "Correct words exclude any speech change.",
     "Дұрыс сөздер кез келген сөйлеу өзгерісін жоққа шығарады."
    ],
    [
     "Высота голоса менялась мало.",
     "Pitch variation was limited.",
     "Дауыс биіктігі аз өзгерген."
    ],
    [
     "Это измерение отличается от выбора слов.",
     "Pitch variation is distinct from word choice.",
     "Дауыс биіктігі сөз таңдаудан бөлек."
    ]
   ]
  ]
 },
 {
  "key": "contrast",
  "correct": 2,
  "title": [
   "Свой голос и чужой",
   "One's voice and another’s",
   "Өз дауысы мен өзгенің дауысы"
  ],
  "data": [
   "Пациент не мог менять эмоциональную интонацию повторяемых предложений, но распознавал эмоциональное намерение в речи обследующего.",
   "The patient could not alter emotional tone in repeated sentences but accurately interpreted the examiner’s emotional intent.",
   "Пациент қайталаған сөйлемнің эмоциялық үнін өзгерте алмаған, бірақ тексеруші сөзінің эмоциялық ниетін таныған."
  ],
  "task": [
   "Какой компонент нарушен по описанию?",
   "Which component was impaired in the report?",
   "Сипаттама бойынша қай құрамдас бұзылған?"
  ],
  "mechanism": [
   "Выражение эмоции через голос и распознавание чужой интонации — разные функции. Трудность преимущественно экспрессивная.",
   "Producing emotional tone and recognizing another’s tone are distinct. The reported difficulty is mainly expressive.",
   "Эмоциялық үн шығару мен өзгенің үнін тану бөлек. Сипатталған қиындық негізінен білдіруге қатысты."
  ],
  "options": [
   [
    "receptive",
    [
     "Преимущественно нарушено понимание чужой эмоции.",
     "Recognition of another’s emotion was primarily impaired.",
     "Негізінен өзгенің эмоциясын түсіну бұзылған."
    ],
    [
     "Намерение собеседника распознавалось правильно.",
     "The examiner’s emotional intent was recognized.",
     "Тексерушінің эмоциялық ниеті дұрыс танылған."
    ],
    [
     "Это направление диссоциации обратное.",
     "That reverses the dissociation.",
     "Бұл алшақтау бағытын керісінше көрсетеді."
    ]
   ],
   [
    "both",
    [
     "Оба компонента полностью утрачены.",
     "Both components were completely absent.",
     "Екі құрам да түгел жоғалған."
    ],
    [
     "Распознавание было сохранено в описанной проверке.",
     "Recognition was preserved in the reported task.",
     "Сипатталған тексеруде тану сақталған."
    ],
    [
     "Нельзя считать оба исхода одинаковыми.",
     "The two results should not be equated.",
     "Екі нәтижені теңестіруге болмайды."
    ]
   ],
   [
    "expressive",
    [
     "Нарушено выражение эмоционального тона при сохранном распознавании в данной пробе.",
     "Emotional expression was impaired despite preserved recognition in the reported task.",
     "Осы сынамада тану сақталып, эмоциялық үнді білдіру бұзылған."
    ],
    [
     "Два задания дали разные результаты.",
     "The two tasks had different outcomes.",
     "Екі тапсырма нәтижесі әртүрлі."
    ],
    [
     "Это соответствует экспрессивной апросодии.",
     "This fits expressive aprosodia.",
     "Бұл білдіру апросодиясына сай."
    ]
   ]
  ]
 },
 {
  "key": "feeling",
  "correct": 0,
  "title": [
   "Интонация и эмоция",
   "Prosody and feeling",
   "Интонация және сезім"
  ],
  "data": [
   "Оценено, как пациент выражал тон и как понимал чужую интонацию. Субъективные чувства отдельно не измеряли.",
   "Testing assessed expression and recognition of tone. The patient's subjective feelings were not measured separately.",
   "Пациенттің үнді білдіруі мен өзгенің интонациясын түсінуі бағаланған. Өз сезімі бөлек өлшенбеген."
  ],
  "task": [
   "Что нельзя выводить из уплощённого тона?",
   "What cannot be inferred from flat intonation?",
   "Бірсарынды үннен нені тұжырымдауға болмайды?"
  ],
  "mechanism": [
   "Неумение передать эмоцию интонацией не показывает отсутствие эмоционального переживания.",
   "Failure to convey emotion through prosody does not establish lack of emotional experience.",
   "Эмоцияны үнмен жеткізе алмау эмоциялық сезімнің жоқтығын дәлелдемейді."
  ],
  "options": [
   [
    "feeling",
    [
     "Что пациент не испытывает никаких эмоций.",
     "That the patient feels no emotion.",
     "Пациент еш эмоция сезбейді."
    ],
    [
     "Прямая оценка чувства не описана.",
     "Internal feeling was not directly assessed.",
     "Ішкі сезім тікелей бағаланбаған."
    ],
    [
     "Канал выражения и чувство различны.",
     "Expression and experience are distinct.",
     "Білдіру мен сезіну бөлек."
    ]
   ],
   [
    "flat",
    [
     "Что голос был монотонным.",
     "That the voice was monotone.",
     "Дауыс бірсарынды болды."
    ],
    [
     "Это непосредственно описано.",
     "The report directly describes this.",
     "Бұл тікелей сипатталған."
    ],
    [
     "Наблюдение тона допустимо.",
     "Observed tone can be reported.",
     "Байқалған үнді сипаттауға болады."
    ]
   ],
   [
    "words",
    [
     "Что в проверенной пробе слова повторялись.",
     "That the tested phrases were repeated.",
     "Тексерілген сөйлемдер қайталанды."
    ],
    [
     "Повторение было сохранено.",
     "Repetition was preserved.",
     "Қайталау сақталған."
    ],
    [
     "Это не вывод о чувствах.",
     "This is not an inference about feelings.",
     "Бұл сезім жайлы тұжырым емес."
    ]
   ]
  ]
 },
 {
  "key": "image",
  "correct": 1,
  "title": [
   "Нейровизуализация",
   "Neuroimaging",
   "Нейробейнелеу"
  ],
  "data": [
   "На МРТ описаны правые лобные ишемические очаги с вовлечением соседней островковой области.",
   "MRI showed right frontal ischemic infarcts extending into adjacent insula.",
   "МРТ оң маңдайдағы ишемиялық ошақтарды және көршілес аралшық аймағының қатысуын көрсеткен."
  ],
  "task": [
   "Как соотнести это с нарушением интонации?",
   "How should this relate to prosody?",
   "Мұны интонация бұзылысымен қалай салыстырамыз?"
  ],
  "mechanism": [
   "Правые лобно-островковые связи могут участвовать в организации эмоционального речевого выхода. Один очаг не выделяет универсальный узел.",
   "Right frontal–insular networks can contribute to affective speech production; one lesion does not isolate a universal node.",
   "Оң маңдай-аралшық желілері эмоциялық сөйлеуді ұйымдастыруға қатысуы мүмкін. Бір ошақ әмбебап түйінді ажыратпайды."
  ],
  "options": [
   [
    "left",
    [
     "Находка исключительно слева в зрительной коре.",
     "The lesion was exclusively left visual cortex.",
     "Ошақ тек сол көру қыртысында."
    ],
    [
     "Локализация описана справа лобно-островково.",
     "The report describes a right frontal–insular lesion.",
     "Мақалада оң маңдай-аралшық аймағы көрсетілген."
    ],
    [
     "Не меняйте сторону и область.",
     "Keep region and laterality accurate.",
     "Жақ пен аймақты өзгертпеу керек."
    ]
   ],
   [
    "linked",
    [
     "Лобно-островковая находка согласуется с нарушением речевого выражения.",
     "The frontal–insular finding fits impaired affective speech expression.",
     "Маңдай-аралшық ошағы эмоциялық сөйлеу қиындығына сай."
    ],
    [
     "Поведение и изображение сопоставлены, но не равнозначны.",
     "Behavior and imaging are compared, not equated.",
     "Мінез-құлық пен бейнелеу салыстырылған, тең емес."
    ],
    [
     "Так сохраняется сетевой характер вывода.",
     "This retains a network-level inference.",
     "Тұжырым желілік деңгейде қалады."
    ]
   ],
   [
    "only",
    [
     "Доказан единственный центр всех эмоций.",
     "One center for every emotion is proven.",
     "Барлық эмоцияның жалғыз орталығы дәлелденген."
    ],
    [
     "Ни все эмоции, ни все связи не исследованы.",
     "Not all emotions or connections were studied.",
     "Барлық эмоция мен байланыс зерттелмеген."
    ],
    [
     "Один случай не устанавливает универсальный центр.",
     "One case cannot identify a universal center.",
     "Бір жағдай әмбебап орталықты анықтамайды."
    ]
   ]
  ]
 },
 {
  "key": "alternatives",
  "correct": 2,
  "title": [
   "Широкая афазия или избирательная трудность?",
   "Broad aphasia or a selective difficulty?",
   "Жалпы афазия ма, іріктемелі қиындық па?"
  ],
  "data": [
   "Описаны правильное называние, повторение и понимание задач при нарушенной эмоциональной модуляции голоса.",
   "Naming, repetition and task comprehension were preserved despite impaired emotional voice modulation.",
   "Дауыс реңі бұзылғанмен, атау, қайталау және тапсырманы түсіну сақталған."
  ],
  "task": [
   "Как это ограничивает объяснение?",
   "How does this constrain the explanation?",
   "Бұл түсіндірмені қалай шектейді?"
  ],
  "mechanism": [
   "Сохранность базовых речевых задач ослабляет трактовку, что любая языковая обработка была нарушена одинаково.",
   "Preserved basic language tasks weaken an account based on equally widespread language impairment.",
   "Негізгі тіл тапсырмаларының сақталуы тілдің барлық өңдеуі бірдей бұзылды деген түсіндірмені әлсіретеді."
  ],
  "options": [
   [
    "global",
    [
     "Доказана утрата понимания любых инструкций.",
     "All instruction comprehension was lost.",
     "Барлық нұсқауды түсіну жоғалған."
    ],
    [
     "Задания выполнялись с пониманием.",
     "Instructions were understood.",
     "Тапсырмалар түсініліп орындалған."
    ],
    [
     "Генерализация противоречит записи.",
     "That generalization contradicts the report.",
     "Жалпылау жазбаға қайшы."
    ]
   ],
   [
    "word",
    [
     "Пациент не мог назвать знакомые предметы.",
     "The patient could not name familiar objects.",
     "Пациент таныс заттарды атай алмаған."
    ],
    [
     "Называние было правильным.",
     "Object naming was correct.",
     "Зат атауы дұрыс болған."
    ],
    [
     "Нарушение нельзя заменить аномией.",
     "The profile cannot be reduced to anomia.",
     "Көрініс аномиямен алмастырылмайды."
    ]
   ],
   [
    "selective",
    [
     "Основные языковые функции в проверках сохранены, а эмоциональная модуляция избирательно страдала.",
     "Tested basic language functions were preserved while affective modulation was impaired.",
     "Тексерілген негізгі тіл қызметтері сақталған, эмоциялық үн іріктемелі бұзылған."
    ],
    [
     "Это описание сохранных и нарушенного звена.",
     "The preserved and impaired components are both stated.",
     "Сақталған және бұзылған құрамдар бірге берілген."
    ],
    [
     "Это не утверждение об идеальной сохранности любой речи.",
     "It does not claim normality in every speech function.",
     "Бұл бүкіл сөйлеу қалыпты деген сөз емес."
    ]
   ]
  ]
 },
 {
  "key": "report",
  "correct": 0,
  "title": [
   "Граница клинического разбора",
   "Clinical scope",
   "Клиникалық талдау шегі"
  ],
  "data": [
   "Один пациент демонстрировал плоскую интонацию, понимал эмоциональный тон другого человека и имел правую лобно-островковую находку.",
   "One patient showed flat intonation, understood another’s emotional tone, and had a right frontal–insular finding.",
   "Бір пациенттің үні бірсарынды, өзгенің эмоциялық үнін түсінуі сақталған, оң маңдай-аралшық ошағы болған."
  ],
  "task": [
   "Какая подпись соответствует наблюдениям?",
   "Which caption preserves the observations?",
   "Қай түсіндірме бақылауларға сәйкес?"
  ],
  "mechanism": [
   "Моторная апросодия может отделяться от понимания интонации. Одна история не определяет прогноз или все возможные причины.",
   "Motor aprosodia can dissociate from prosody recognition. One record does not establish prognosis or every cause.",
   "Қимылдық апросодия интонацияны танудан алшақтауы мүмкін. Бір жағдай болжамды не барлық себепті анықтамайды."
  ],
  "options": [
   [
    "bounded",
    [
     "Выражение эмоциональной интонации страдало, распознавание в проверке было сохранно.",
     "Emotional prosody production was impaired with recognition preserved in the tested condition.",
     "Эмоциялық интонацияны білдіру бұзылған, тексерілген тану сақталған."
    ],
    [
     "Два исхода остаются раздельными.",
     "The two outcomes remain separate.",
     "Екі нәтиже бөлек сақталған."
    ],
    [
     "Подпись соответствует пределу одного случая.",
     "The statement remains within a single case.",
     "Тұжырым бір жағдай шегінде."
    ]
   ],
   [
    "every",
    [
     "Все пациенты с правым инсультом имеют такой профиль.",
     "Every person with a right-sided stroke has this pattern.",
     "Оң жақ инсульті бар барлық адамда осы көрініс болады."
    ],
    [
     "Один пациент не задаёт частоту.",
     "One case does not determine frequency.",
     "Бір жағдай жиілікті анықтамайды."
    ],
    [
     "Универсальное утверждение не поддержано.",
     "The generalization is unsupported.",
     "Жалпылау негізсіз."
    ]
   ],
   [
    "cure",
    [
     "Эта запись устанавливает прогноз и лечение.",
     "This record establishes prognosis and treatment.",
     "Бұл жазба болжам мен емді анықтайды."
    ],
    [
     "Здесь анализируются наблюдения речи.",
     "The analysis concerns speech findings.",
     "Мұнда сөйлеу бақылаулары талданады."
    ],
    [
     "Лечение и прогноз отдельно не оценивались.",
     "Treatment and prognosis are not assessed here.",
     "Ем мен болжам мұнда бағаланбаған."
    ]
   ]
  ]
 }
];
const opening:T = ["У пациента внезапно изменилась речь. Сопоставьте опубликованные наблюдения о понимании, словах и интонации.", "The patient’s speech changed suddenly. Compare published observations of comprehension, words, and tone.", "Пациенттің сөйлеуі кенет өзгерген. Түсіну, сөз және интонация жайлы жарияланған бақылауларды салыстырыңыз."];
const title:T = ["Слова и интонация", "Words and intonation", "Сөз және интонация"];
const note:T = ["Учебный разбор одного опубликованного наблюдения; идентифицирующие детали не приводятся. Варианты ответа — учебные, а не дополнительные результаты пациента.", "Teaching analysis of one published case; identifying details omitted. Choices are educational interpretations, not new findings for this individual.", "Бір жарияланған жағдайдың оқу талдауы; сәйкестендіретін мәліметтер көрсетілмейді. Нұсқалар — оқу түсіндірулері, пациенттің жаңа деректері емес."];
const adaptation:T = ["Пересказ одного пациента. Видео, лицо, биографические сведения и клиническое ведение не включены.", "One patient is summarized. No video, likeness, identifying details, or clinical management is included.", "Бір пациент сипатталған. Бейне, келбет, жеке мәлімет және клиникалық жүргізу берілмеген."];
const caption:T = ["Выражение эмоции голосом и её распознавание могли расходиться. Чужой голос не измерял чувства пациента, а снимок не выделяет один универсальный центр.", "Vocal emotional expression and recognition dissociated. Judging another voice did not measure the patient’s feelings, and imaging does not identify a universal center.", "Эмоцияны дауыспен білдіру мен тану алшақтаған. Өзге дауысты бағалау пациент сезімін өлшемейді, бейнелеу әмбебап орталықты анықтамайды."];
export function m17R40(language:Language):VirtualPatientScenario {
 const i = language==="RU"?0:language==="EN"?1:2;
 const patient:T = ["Опубликованный случай: один пациент","Published case: one patient","Жарияланған жағдай: бір пациент"];
 const profile:T = ["Обезличенные наблюдения","De-identified clinical observations","Тұлғасыздандырылған клиникалық бақылаулар"];
 const prompt:T = ["Свяжите выбор с наблюдаемыми данными.","Tie your choice to the observed results.","Таңдауыңызды бақыланған нәтижемен байланыстырыңыз."];
 const follow:T = ["Откройте следующий раздел клинической записи.","Review the next section of the clinical record.","Клиникалық жазбаның келесі бөлімін қараңыз."];
 return {id:m17R40Id,moduleId:17,title:title[i],patient:patient[i],profile:profile[i],opening:opening[i],visualProfile:null,syntheticNote:note[i],mechanismSummary:caption[i],
  provenance:{kind:"published-case",documented:steps.map(s=>s.data[i]),adaptationNote:adaptation[i],citations:[{title:"Jumah, Allen & Navalkele (2026). Motor aprosodia: when stroke speaks in monotone.",href:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13387960/"}]},
  stages:steps.map((s,index):VirtualPatientStage=>{
   const id=`vp-17-${m17R40Id}-${s.key}`;
   return {id,title:s.title[i],situation:index===0?opening[i]:follow[i],newData:s.data[i],task:s.task[i],mentorPrompt:prompt[i],mechanism:s.mechanism[i],correctOption:s.correct,
    options:s.options.map(([key,text,response,feedback])=>({id:`${id}-${key}`,text:text[i],response:response[i],feedback:feedback[i]})) as VirtualPatientStage["options"]};
  }),
 };
}
