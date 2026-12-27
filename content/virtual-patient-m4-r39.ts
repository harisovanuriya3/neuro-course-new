import type {Language} from "./course";
import type {VirtualPatientScenario,VirtualPatientStage} from "./virtual-patients";
export const m4R39Id="warm-feet-burning-r39";
type T=[string,string,string]; type O=[string,T,T,T]; type R=[string,T,T,T,T,number,[O,O,O]];
type P={kind:"published-case";citations:{title:string;href:string}[];documented:string[];adaptationNote:string};
export function m4R39(language:Language):VirtualPatientScenario & {provenance:P} {
 const i=language==="RU"?0:language==="EN"?1:2; const L=(x:T)=>x[i]; const id=m4R39Id;
 return {id,moduleId:4,visualProfile:null,title:L(title),opening:L(opening),mechanismSummary:L(summary),
 patient:L(["Учебное наблюдение","Teaching observation","Оқу бақылауы"]),profile:L(["Текстовый разбор","Text-only review","Мәтіндік талдау"]),
 syntheticNote:L(["Разбор опубликованного случая. Выбор и порядок раскрытия учебные; новых результатов нет.","Published-case review. Choices and reveal order are instructional; no findings were added.","Жарияланған жағдайды талдау. Таңдау мен ашылу реті оқу үшін жасалған; жаңа дерек қосылмаған."]),
 provenance:{kind:"published-case",citations:[source],documented:documented.map(L),adaptationNote:L(adaptation)},
 stages:rows.map(([key,title,data,task,mechanism,correctOption,options],index):VirtualPatientStage=>{
  const sid="vp-04-"+id+"-"+key;
  return {id:sid,title:L(title),situation:index===0?L(opening):["Запись "+(index+1)+" из 6","Record "+(index+1)+" of 6","6 жазбаның "+(index+1)+"-і"][i],newData:L(data),task:L(task),mechanism:L(mechanism),correctOption,
   mentorPrompt:L(["Разделите наблюдение и вывод.","Distinguish observation from inference.","Бақылау мен қорытындыны ажыратыңыз."]),
   options:options.map(([key,text,response,feedback])=>({id:sid+"-"+key,text:L(text),response:L(response),feedback:L(feedback)})) as VirtualPatientStage["options"]};
 })};
}
const T3=(s:string)=>s.split("|") as T;
const O3=(key:string,...fields:string[]):O=>{
 const parts=fields.flatMap(field=>field.split("|"));
 if(parts.length!==9||parts.some(part=>!part.trim())) throw new Error("Invalid localization at "+key);
 return [key,parts.slice(0,3) as T,parts.slice(3,6) as T,parts.slice(6,9) as T];
};
const title:T=["Жжение в стопах","Burning feet","Табандағы күйдіру"];
const opening:T=["Взрослый с детства испытывает жгучую боль в стопах. Раньше она усиливалась в тепле и при ходьбе; со временем стала постоянной.","An adult has had burning foot pain since childhood. It used to worsen with warmth and activity and later became persistent.","Ересек адамның табаны бала кезден күйдіріп ауырады. Бұрын жылыда және қозғалыста күшейген, кейін тұрақты болған."];
const summary:T=["Селективная гиперчувствительность к тепловой боли и вариант SCN9A поддерживают механизм изменённой возбудимости ноцицепторов, не измеряя ток у пациента.","Selective heat-pain hypersensitivity and an SCN9A variant support altered nociceptor excitability without directly measuring the person's channel current.","Жылу ауруына жоғары сезімталдық пен SCN9A нұсқасы ноцицептор қозғыштығының өзгерісін қолдайды, бірақ адамның арналарының тогын өлшемейді."];
const source={"title":"Segerdahl et al. (2012) · PMC3438450","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC3438450/"};
const rows:R[]=[
 [
  "history",
  [
   "История симптома",
   "Symptom history",
   "Белгінің тарихы"
  ],
  [
   "Начало в детстве, раньше симптомы колебались, теперь боль постоянна.",
   "Symptoms began in childhood, initially fluctuated, and later persisted.",
   "Бала кезде басталған, бұрын құбылған, кейін тұрақты болған."
  ],
  [
   "Как сохранить особенности течения?",
   "What preserves the symptom course?",
   "Ағым ерекшелігін қалай сақтаймыз?"
  ],
  [
   "Фактор усиления не равен причине болезни.",
   "An aggravating condition is not the underlying cause.",
   "Күшейтетін жағдай негізгі себепке тең емес."
  ],
  0,
  [
   [
    "o1",
    [
     "Отметить ранние обострения и позднюю постоянную боль",
     "Record early flares and later persistent pain",
     "Ерте өршулер мен кейінгі тұрақты ауырсынуды жазу"
    ],
    [
     "Различены два периода.",
     "Two phases are distinguished.",
     "Екі кезең ажыратылды."
    ],
    [
     "Контекстная возбудимость не исключает устойчивых симптомов позже.",
     "Context-sensitive excitability does not exclude later persistent symptoms.",
     "Контекстік қозғыштық кейін тұрақты белгі болуын жоққа шығармайды."
    ]
   ],
   [
    "o2",
    [
     "Считать тепло единственной доказанной причиной",
     "Treat warmth as the sole proven cause",
     "Жылуды дәлелденген жалғыз себеп деу"
    ],
    [
     "Тепло усиливало симптом, а не объясняло всё.",
     "Warmth aggravated pain but does not explain it all.",
     "Жылыда ауырсыну күшейген, бірақ бәрі түсіндірілмейді."
    ],
    [
     "Триггер и мембранная предрасположенность относятся к разным уровням.",
     "A trigger and membrane predisposition operate at different levels.",
     "Триггер мен мембраналық бейімділік бөлек деңгейлерде."
    ]
   ],
   [
    "o3",
    [
     "Записать внезапное начало во взрослом возрасте",
     "Record sudden adult onset",
     "Ересек шақта кенет басталған деу"
    ],
    [
     "Начало было в детстве.",
     "Onset was in childhood.",
     "Бала кезде басталған."
    ],
    [
     "Длительность важна для различения хронического профиля и нового события.",
     "Duration separates a long-standing pattern from a new event.",
     "Ұзақтық созылмалы үлгіні жаңа оқиғадан ажыратады."
    ]
   ]
  ]
 ],
 [
  "exam",
  [
   "Внешний вид и осмотр",
   "Appearance and examination",
   "Сыртқы көрініс пен тексеру"
  ],
  [
   "На осмотре пальцы и стопы красные; обычный неврологический осмотр без отклонений.",
   "The fingers and feet were red; routine neurological examination was normal.",
   "Саусақтар мен табан қызарған; әдеттегі неврологиялық тексеру қалыпты."
  ],
  [
   "Как сохранить оба факта?",
   "How should the two findings be recorded?",
   "Екі деректі қалай сақтаймыз?"
  ],
  [
   "Обычный осмотр не измеряет каждую сенсорную модальность.",
   "A routine examination does not measure every sensory modality.",
   "Әдеттегі тексеру сезімнің әр түрін өлшемейді."
  ],
  1,
  [
   [
    "o1",
    [
     "Отрицать боль при нормальном осмотре",
     "Reject pain because the examination was normal",
     "Тексеру қалыпты болғандықтан ауруды жоққа шығару"
    ],
    [
     "Боль относится к отдельному сообщению.",
     "Pain is separately reported.",
     "Ауырсыну бөлек айтылған."
    ],
    [
     "Оценка силы и обычной чувствительности не заменяет тепловой порог боли.",
     "Strength and routine sensation are not heat-pain thresholds.",
     "Күш пен әдеттегі сезім жылулық ауру табалдырығын алмастырмайды."
    ]
   ],
   [
    "o2",
    [
     "Раздельно указать эритему и обычный неврологический осмотр",
     "Record erythema separately from routine neurological findings",
     "Қызару мен әдеттегі тексеру нәтижесін бөлек жазу"
    ],
    [
     "Сохранены оба результата.",
     "Both findings are preserved.",
     "Екі нәтиже сақталды."
    ],
    [
     "Краснота и нервное кодирование боли не равнозначны.",
     "Skin redness and neural pain coding are not equivalent.",
     "Тері қызаруы мен ауруды жүйкелік кодтау бірдей емес."
    ]
   ],
   [
    "o3",
    [
     "Документировать полную утрату чувствительности",
     "Document complete sensory loss",
     "Сезім түгел жоғалған деу"
    ],
    [
     "Такой находки нет.",
     "No such finding was recorded.",
     "Мұндай дерек жоқ."
    ],
    [
     "Нормальный общий осмотр не подтверждает глобальное выпадение.",
     "A normal routine examination does not support global loss.",
     "Қалыпты жалпы тексеру толық тапшылықты растамайды."
    ]
   ]
  ]
 ],
 [
  "heat",
  [
   "Ответ на тепло",
   "Response to heat",
   "Жылуға жауап"
  ],
  [
   "В записи количественной чувствительности порог тепловой боли на стопах был ниже среднего контрольной группы на три стандартных отклонения.",
   "The recorded foot heat-pain threshold was three standard deviations below the matched control mean.",
   "Табанның жылулық ауру табалдырығы бақылау тобының орташа мәнінен үш стандартты ауытқуға төмен болған."
  ],
  [
   "Как читать сниженный порог?",
   "How should the lower threshold be interpreted?",
   "Төмен табалдырықты қалай түсінеміз?"
  ],
  [
   "Меньший порог означает, что боль отмечается при меньшем тепловом воздействии в этих данных.",
   "A lower threshold means pain was reported at less heat in these data.",
   "Төмен табалдырық деректе аз жылуда ауру сезілгенін білдіреді."
  ],
  2,
  [
   [
    "o1",
    [
     "Порог означает полную потерю тепловой боли",
     "The threshold means loss of heat pain",
     "Табалдырық жылу ауруының жоғалуын білдіреді"
    ],
    [
     "Направление изменения обратное.",
     "The direction is the reverse.",
     "Өзгеріс бағыты керісінше."
    ],
    [
     "Снижение порога связано с большей, а не меньшей чувствительностью.",
     "A lower threshold reflects greater, not lower, sensitivity.",
     "Төмен табалдырық жоғары сезімталдыққа сай."
    ]
   ],
   [
    "o2",
    [
     "Три отклонения равны трём градусам",
     "Three deviations equal three degrees",
     "Үш ауытқу үш градусқа тең"
    ],
    [
     "Это не температурная разность в градусах.",
     "This is not a temperature difference in degrees.",
     "Бұл градуспен температура айырмасы емес."
    ],
    [
     "Стандартное отклонение выражает разброс контрольной группы.",
     "A standard deviation describes reference-group dispersion.",
     "Стандартты ауытқу бақылау тобының шашырауын сипаттайды."
    ]
   ],
   [
    "o3",
    [
     "Тепловая боль возникала при меньшей интенсивности",
     "Heat pain appeared at a lower intensity",
     "Жылу ауруы төменірек қарқында пайда болған"
    ],
    [
     "Это следует из направления порога.",
     "This follows from the direction of the threshold change.",
     "Бұл табалдырық өзгерісі бағытына сай."
    ],
    [
     "Поведенческий порог отражает несколько этапов обработки, не ток одного канала.",
     "A perceptual threshold reflects multiple processing stages, not single-channel current.",
     "Сезім табалдырығы бірнеше өңдеу сатысын көрсетеді, бір арна тогын емес."
    ]
   ]
  ]
 ],
 [
  "modal",
  [
   "Разные ощущения",
   "Different sensory modalities",
   "Сезімнің әртүрлі түрі"
  ],
  [
   "Чувствительность к давлению, вызывающему боль, и обнаружению вибрации в стопах были снижены.",
   "Sensitivity to pressure pain and vibration detection in the feet was reduced.",
   "Табанда қысым ауруына сезімталдық пен дірілді анықтау төмен болған."
  ],
  [
   "Что добавляют эти результаты к тепловому профилю?",
   "What do these findings add to the heat-pain profile?",
   "Бұл деректер жылу көрінісіне нені қосады?"
  ],
  [
   "Сенсорные модальности не обязаны меняться в одном направлении.",
   "Sensory modalities need not change in the same direction.",
   "Сезім түрлері міндетті түрде бір бағытта өзгермейді."
  ],
  0,
  [
   [
    "o1",
    [
     "Сохранить разнонаправленные изменения модальностей",
     "Preserve different directions across modalities",
     "Сезім түрлерінің әр бағыттағы өзгерісін сақтау"
    ],
    [
     "Профиль не сводится к общей чувствительности.",
     "The profile is not global sensitivity.",
     "Көрініс жалпы сезімталдыққа сыймайды."
    ],
    [
     "Тепловые, механические и вибрационные сигналы частично разделены.",
     "Thermal, mechanical, and vibration coding are partly distinct.",
     "Жылу, механика және діріл кодтары ішінара бөлек."
    ]
   ],
   [
    "o2",
    [
     "Объявить все пороги одинаково сниженными",
     "Call all thresholds uniformly low",
     "Барлық табалдырық бірдей төмен деу"
    ],
    [
     "Направления неодинаковы.",
     "The directions differ.",
     "Бағыттары әртүрлі."
    ],
    [
     "Дефицит обнаружения вибрации не равен гипералгезии к теплу.",
     "Poor vibration detection is not heat hyperalgesia.",
     "Дірілді нашар сезу жылуға гипералгезияға тең емес."
    ]
   ],
   [
    "o3",
    [
     "Удалить вибрационные данные как невозможные",
     "Discard vibration findings as impossible",
     "Діріл дерегін мүмкін емес деп өшіру"
    ],
    [
     "Это задокументированный отдельный результат.",
     "It is a separately documented result.",
     "Бұл бөлек құжатталған дерек."
    ],
    [
     "Смешанный профиль требует объяснения, а не удаления.",
     "A mixed profile requires interpretation, not deletion.",
     "Аралас көріністі өшіру емес, түсіндіру керек."
    ]
   ]
  ]
 ],
 [
  "gene",
  [
   "Молекулярная запись",
   "Molecular finding",
   "Молекулалық дерек"
  ],
  [
   "Обнаружен гетерозиготный вариант L858F гена SCN9A, кодирующего Nav1.7.",
   "A heterozygous SCN9A L858F variant was found; this gene encodes Nav1.7.",
   "Nav1.7-ні кодтайтын SCN9A-ның гетерозиготалы L858F нұсқасы анықталған."
  ],
  [
   "Что связывает ген с болевой жалобой?",
   "What links the gene finding to pain?",
   "Ген дерегін аурумен не байланыстырады?"
  ],
  [
   "Nav1.7 участвует в пороговой возбудимости ноцицепторов.",
   "Nav1.7 contributes to threshold excitability in nociceptors.",
   "Nav1.7 ноцицептор табалдырық қозғыштығына қатысады."
  ],
  1,
  [
   [
    "o1",
    [
     "Генетический результат измеряет боль в градусах",
     "The genetic result measures pain in degrees",
     "Ген нәтижесі ауруды градуспен өлшейді"
    ],
    [
     "Результат описывает последовательность.",
     "The result describes sequence.",
     "Нәтиже тізбекті сипаттайды."
    ],
    [
     "Генотип не измеряет субъективный порог.",
     "Genotype does not directly measure subjective threshold.",
     "Генотип субъективті табалдырықты тікелей өлшемейді."
    ]
   ],
   [
    "o2",
    [
     "Вариант поддерживает изменение возбудимости болевого входа",
     "The variant supports altered pain-pathway excitability",
     "Нұсқа ауырсыну кірісінің қозғыштығы өзгергенін қолдайды"
    ],
    [
     "Мишень связана с мембранным сигналом.",
     "The target participates in membrane signaling.",
     "Нысана мембраналық сигналға қатысады."
    ],
    [
     "Изменённая работа натриевого канала может облегчать запуск разряда.",
     "Altered sodium-channel function can make firing easier.",
     "Натрий арнасының өзгеруі разряд басталуын жеңілдетуі мүмкін."
    ]
   ],
   [
    "o3",
    [
     "Нужно считать все мышцы денервированными",
     "All muscles must be denervated",
     "Барлық бұлшықет жүйкесіз қалған деу"
    ],
    [
     "Такого результата не описано.",
     "No such finding was reported.",
     "Мұндай дерек сипатталмаған."
    ],
    [
     "Возбудимость сенсорных волокон не равна утрате моторной иннервации.",
     "Sensory excitability does not imply loss of motor innervation.",
     "Сезім талшығының қозғыштығы қимыл жүйкесінің жоғалуына тең емес."
    ]
   ]
  ]
 ],
 [
  "limit",
  [
   "Итог наблюдения",
   "Overall conclusion",
   "Бақылау қорытындысы"
  ],
  [
   "В одном наблюдении есть анамнез, сравнение порогов и результат генетики.",
   "This observation combines history, sensory comparisons, and a genetic result.",
   "Бір бақылауда анамнез, сезім салыстыруы және ген нәтижесі бар."
  ],
  [
   "Как не выйти за пределы данных?",
   "How can the conclusion stay within the data?",
   "Дерек шегінен қалай шықпаймыз?"
  ],
  [
   "Совпадение типов данных поддерживает механизм, но не измеряет все его звенья.",
   "Convergent results support a mechanism without measuring all its steps.",
   "Үйлесімді деректер механизмді қолдайды, бірақ әр буынын өлшемейді."
  ],
  2,
  [
   [
    "o1",
    [
     "Любое жжение в стопах вызвано этим вариантом",
     "All burning feet arise from this variant",
     "Табанның барлық күйдіруіне осы нұсқа себеп"
    ],
    [
     "Другие причины здесь не изучались.",
     "Other causes were not examined here.",
     "Басқа себептер зерттелмеген."
    ],
    [
     "Одна история не оценивает диагностическую специфичность.",
     "One history cannot estimate diagnostic specificity.",
     "Бір анамнез диагностикалық ерекшелікті бағаламайды."
    ]
   ],
   [
    "o2",
    [
     "Работа каждого канала пациента измерена",
     "Every channel in the person was measured",
     "Пациенттің әр арнасы өлшенді"
    ],
    [
     "Этого измерения нет.",
     "No such measurement was reported.",
     "Мұндай өлшеу жоқ."
    ],
    [
     "Последовательность ДНК не равна записи тока.",
     "DNA sequence is not a current recording.",
     "ДНҚ тізбегі ток жазбасына тең емес."
    ]
   ],
   [
    "o3",
    [
     "В данном случае независимые результаты согласуются",
     "Independent findings converge in this case",
     "Бұл жағдайда тәуелсіз деректер үйлеседі"
    ],
    [
     "Это ограниченный вывод.",
     "That is a bounded conclusion.",
     "Бұл шектеулі қорытынды."
    ],
    [
     "История, селективная чувствительность и генетика относятся к разным уровням одного объяснения.",
     "History, selective sensitivity, and genetics address different levels of one explanation.",
     "Анамнез, таңдамалы сезім және генетика бір түсіндірменің бөлек деңгейлерін қамтиды."
    ]
   ]
  ]
 ]
];
const documented=rows.map(r=>r[2]);
const adaptation:T=["Анонимизированные факты первичного сообщения. Развилки учебные и не добавляют результатов.","Anonymized findings from the primary report. Teaching branches add no findings.","Бастапқы мақаланың жеке дерексіз нәтижелері. Оқу тармақтары жаңа дерек қоспайды."];
