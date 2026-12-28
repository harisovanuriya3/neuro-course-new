import type {Language} from "./course";
import type {VirtualPatientScenario,VirtualPatientStage} from "./virtual-patients";
export const m4R40Id="weakness-in-episodes-r40";
type T=[string,string,string]; type O=[string,T,T,T]; type R=[string,T,T,T,T,number,[O,O,O]];
type P={kind:"published-case";citations:{title:string;href:string}[];documented:string[];adaptationNote:string};
export function m4R40(language:Language):VirtualPatientScenario & {provenance:P} {
 const i=language==="RU"?0:language==="EN"?1:2; const L=(x:T)=>x[i]; const id=m4R40Id;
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
const title:T=["Повторные эпизоды слабости","Recurring weakness","Қайталанатын әлсіздік"];
const opening:T=["У взрослого с подросткового возраста повторяются приступы слабости всех четырёх конечностей. Между приступами слабость проходит; на этот раз она мешала вставать и ходить.","An adult has had attacks of weakness in all four limbs since adolescence. Weakness clears between attacks; this time it prevented standing and walking.","Ересек адамның жасөспірім кезінен төрт аяқ-қолы қайталап әлсірейді. Ұстамалар арасында әлсіздік басылады; бұл жолы тұрып жүруге кедергі болған."];
const summary:T=["Приступы, низкий калий и вариант CACNA1S вместе поддерживают нарушение возбудимости мышечной мембраны, но не доказывают механизм по одному показателю.","Episodes, low potassium and the CACNA1S finding jointly support altered muscle membrane excitability, not a conclusion from one measurement.","Ұстамалар, төмен калий және CACNA1S дерегі бұлшықет мембрана қозғыштығының өзгергенін бірге қолдайды, бір өлшеммен дәлелдемейді."];
const source={"title":"Atypical electrophysiological pattern in hypokalemic periodic paralysis (2025) · PMC11937951","href":"https://pmc.ncbi.nlm.nih.gov/articles/PMC11937951/"};
const rows:R[]=[
 [
  "history",
  [
   "Прежние эпизоды",
   "Earlier episodes",
   "Бұрынғы ұстамалар"
  ],
  [
   "Прошлые эпизоды длились от 2 до 48 часов и прекращались самостоятельно.",
   "Earlier episodes lasted 2 to 48 hours and cleared spontaneously.",
   "Бұрынғы ұстамалар 2–48 сағатқа созылып, өздігінен басылған."
  ],
  [
   "Как записать течение?",
   "How should the course be recorded?",
   "Ағымды қалай жазу керек?"
  ],
  [
   "Восстановление между эпизодами важно для оценки функционального дефицита.",
   "Recovery between episodes informs interpretation of functional loss.",
   "Ұстамалар арасындағы қалпына келу қызмет тапшылығын түсіндіруге көмектеседі."
  ],
  0,
  [
   [
    "o1",
    [
     "Описать обратимый приступообразный профиль",
     "Describe a reversible episodic pattern",
     "Қайтымды ұстамалы көріністі жазу"
    ],
    [
     "Это сохраняет историю восстановления.",
     "This preserves the recovery history.",
     "Қалпына келу тарихы сақталады."
    ],
    [
     "Изменяемое состояние мембраны может давать преходящую слабость.",
     "A reversible membrane state can cause transient loss of force.",
     "Қайтымды мембрана күйі уақытша әлсіздік тудыруы мүмкін."
    ]
   ],
   [
    "o2",
    [
     "Считать слабость постоянной",
     "Call weakness permanent",
     "Әлсіздікті тұрақты деу"
    ],
    [
     "Описаны свободные интервалы.",
     "Symptom-free intervals were described.",
     "Белгісіз аралықтар сипатталған."
    ],
    [
     "Постоянное повреждение не описывает временную динамику.",
     "Fixed injury does not describe the observed timeline.",
     "Тұрақты зақым бұл уақыт барысын сипаттамайды."
    ]
   ],
   [
    "o3",
    [
     "Записать длительность в минутах",
     "Record attacks lasting minutes",
     "Ұстама минутқа созылады деу"
    ],
    [
     "Источник указывает часы.",
     "The source records hours.",
     "Дерек сағатты көрсетеді."
    ],
    [
     "Длительность помогает отличить похожие жалобы.",
     "Duration distinguishes superficially similar complaints.",
     "Ұзақтық ұқсас шағымдарды ажыратуға көмектеседі."
    ]
   ]
  ]
 ],
 [
  "exam",
  [
   "Моторная карта",
   "Motor findings",
   "Қимыл картасы"
  ],
  [
   "Во время тяжёлого приступа симметричная сила конечностей 2/5, нарушена работа туловища; лицо и бульбарные мышцы не вовлечены.",
   "During the severe attack, limb strength was symmetrically 2/5 with axial weakness; no facial or bulbar involvement.",
   "Ауыр ұстамада аяқ-қол күші симметриялы 2/5, дене бұлшықеттері әлсіреген; бет пен бульбарлық бұлшықет қатыспаған."
  ],
  [
   "Какой охват описан?",
   "What is the documented distribution?",
   "Қандай таралу сипатталған?"
  ],
  [
   "Симметрия и сохранные функции ограничивают допустимые объяснения.",
   "Symmetry and spared functions constrain the possible explanations.",
   "Симметрия мен сақталған қызметтер ықтимал түсіндірмелерді шектейді."
  ],
  1,
  [
   [
    "o1",
    [
     "Один локальный нерв объясняет все конечности",
     "One local nerve accounts for all limbs",
     "Бір жергілікті жүйке барлық аяқ-қолды түсіндіреді"
    ],
    [
     "Распределение шире одного нерва.",
     "The distribution exceeds one nerve.",
     "Таралу бір жүйкеден кең."
    ],
    [
     "Локальные нервы имеют ограниченную территорию.",
     "A peripheral nerve serves a restricted territory.",
     "Шеткі жүйке шектеулі аумаққа қызмет етеді."
    ]
   ],
   [
    "o2",
    [
     "Широкая слабость с сохранением некоторых мышечных групп",
     "Widespread weakness with sparing of some muscle groups",
     "Кей бұлшықет топтары сақталған кең әлсіздік"
    ],
    [
     "Это соответствует описанию осмотра.",
     "This fits the examination report.",
     "Бұл тексеру сипаттамасына сай."
    ],
    [
     "Распространённая смена возбудимости может затронуть много групп неравномерно.",
     "A widespread excitability change need not affect all muscle groups equally.",
     "Кең қозғыштық өзгерісі барлық бұлшықетке бірдей әсер етпеуі мүмкін."
    ]
   ],
   [
    "o3",
    [
     "Считать лицо основным местом дефицита",
     "Make the face the main site of deficit",
     "Бетті негізгі тапшылық орны деу"
    ],
    [
     "Лицо было сохранено.",
     "The face was spared.",
     "Бет қызметі сақталған."
    ],
    [
     "Расположение дефицита нельзя заменять общей тяжестью.",
     "Severity cannot replace the recorded distribution.",
     "Ауырлық тіркелген таралуды алмастырмайды."
    ]
   ]
  ]
 ],
 [
  "potassium",
  [
   "Лабораторная запись",
   "Blood result",
   "Қан нәтижесі"
  ],
  [
   "Калий сыворотки составил 2,5 ммоль/л; ЭКГ описана без отклонений.",
   "Serum potassium was 2.5 mmol/L; the ECG was reported normal.",
   "Сарысу калийі 2,5 ммоль/л; ЭКГ қалыпты деп сипатталған."
  ],
  [
   "Как сопоставить результаты?",
   "How should the results be compared?",
   "Нәтижелерді қалай салыстырамыз?"
  ],
  [
   "Электролит и сердечная запись — разные измерения.",
   "Electrolytes and cardiac recording are different measures.",
   "Электролит пен жүрек жазбасы бөлек өлшемдер."
  ],
  2,
  [
   [
    "o1",
    [
     "Нормальная ЭКГ отменяет низкий калий",
     "Normal ECG excludes low potassium",
     "Қалыпты ЭКГ төмен калийді жоққа шығарады"
    ],
    [
     "Низкий калий измерен независимо.",
     "Low potassium was measured independently.",
     "Төмен калий тәуелсіз өлшенген."
    ],
    [
     "ЭКГ не измеряет концентрацию электролита.",
     "The ECG does not measure electrolyte concentration.",
     "ЭКГ электролит концентрациясын өлшемейді."
    ]
   ],
   [
    "o2",
    [
     "Калий доказал точный вариант гена",
     "Potassium proved the exact gene variant",
     "Калий нақты ген нұсқасын дәлелдеді"
    ],
    [
     "Генетические данные ещё не раскрыты.",
     "Genetic findings have not yet been provided.",
     "Ген дерегі әлі берілмеген."
    ],
    [
     "Одинаковое биохимическое изменение бывает при разных механизмах.",
     "The same biochemical change can have different causes.",
     "Бір биохимиялық өзгерістің себептері әртүрлі болуы мүмкін."
    ]
   ],
   [
    "o3",
    [
     "Низкий калий поддерживает изменение возбудимости",
     "Low potassium supports altered excitability",
     "Төмен калий өзгерген қозғыштықты қолдайды"
    ],
    [
     "Это значимая находка во время слабости.",
     "It is relevant during the weakness.",
     "Бұл әлсіздік кезіндегі маңызды нәтиже."
    ],
    [
     "Внеклеточный калий влияет на мембранный потенциал и доступность натриевых каналов.",
     "Extracellular potassium influences membrane potential and sodium-channel availability.",
     "Жасушадан тыс калий мембрана потенциалы мен натрий арналарының қолжетімділігіне әсер етеді."
    ]
   ]
  ]
 ],
 [
  "trace",
  [
   "Моторный сигнал во времени",
   "Motor response over time",
   "Қимыл жауабының өзгерісі"
  ],
  [
   "В поздней электрофизиологической записи амплитуда сначала выросла на 12%, затем снизилась на 54% к 45 минутам.",
   "A later electrophysiology record showed a 12% rise followed by a 54% fall by 45 minutes.",
   "Кейінгі электрлік жазбада амплитуда 12% өсіп, 45 минутта 54% төмендеген."
  ],
  [
   "Что важно в этой последовательности?",
   "What matters in the sequence?",
   "Тізбектің қай тұсы маңызды?"
  ],
  [
   "Ранний и поздний ответы описывают разные фазы.",
   "Early and late measurements describe different phases.",
   "Ерте және кеш өлшемдер бөлек фазаларды сипаттайды."
  ],
  0,
  [
   [
    "o1",
    [
     "Сохранить рост и последующий спад",
     "Preserve the rise and later fall",
     "Өсу мен кейінгі төмендеуді сақтау"
    ],
    [
     "Обе фазы учтены.",
     "Both phases are retained.",
     "Екі фаза да сақталған."
    ],
    [
     "Один ранний результат не предсказывает позднюю возбудимость.",
     "An early response does not predict late excitability by itself.",
     "Ерте жауап кеш қозғыштықты өзі болжамайды."
    ]
   ],
   [
    "o2",
    [
     "Считать амплитуду неизменной",
     "Call amplitude unchanged",
     "Амплитуда өзгермеген деу"
    ],
    [
     "Описаны два изменения.",
     "Two changes were documented.",
     "Екі өзгеріс тіркелген."
    ],
    [
     "Амплитуда составного ответа связана с числом эффективно активируемых волокон.",
     "Compound amplitude reflects fibers effectively recruited.",
     "Жиынтық амплитуда тиімді қосылған талшықтарды көрсетеді."
    ]
   ],
   [
    "o3",
    [
     "Принять проценты за скорость аксона",
     "Treat amplitude percentages as axonal speed",
     "Амплитуда пайызын аксон жылдамдығы деу"
    ],
    [
     "В записи указана амплитуда.",
     "Amplitude is the reported measure.",
     "Жазылған өлшем — амплитуда."
    ],
    [
     "Величина ответа и задержка не взаимозаменяемы.",
     "Magnitude and delay are not interchangeable.",
     "Шама мен кідіріс бірін-бірі алмастырмайды."
    ]
   ]
  ]
 ],
 [
  "gene",
  [
   "Генетический результат",
   "Genetic finding",
   "Генетикалық нәтиже"
  ],
  [
   "Выявлен гетерозиготный вариант CACNA1S.",
   "A heterozygous CACNA1S variant was found.",
   "CACNA1S-тің гетерозиготалы нұсқасы анықталған."
  ],
  [
   "Какой уровень механизма поддержан?",
   "Which level of mechanism is supported?",
   "Механизмнің қай деңгейі қолдау табады?"
  ],
  [
   "CACNA1S кодирует субъединицу мышечного кальциевого канала, участвующую в сопряжении возбуждения и сокращения.",
   "CACNA1S encodes a muscle calcium-channel subunit involved in excitation–contraction coupling.",
   "CACNA1S қозу мен жиырылу байланысына қатысатын бұлшықет кальций арнасының бөлігін кодтайды."
  ],
  1,
  [
   [
    "o1",
    [
     "Доказана гибель всех мотонейронов",
     "All motor neurons have been shown to die",
     "Барлық мотонейрон өлгені дәлелденді"
    ],
    [
     "Такого измерения нет.",
     "No such finding exists.",
     "Мұндай өлшем жоқ."
    ],
    [
     "Обратимое снижение силы возможно без гибели мотонейронов.",
     "Reversible weakness can occur without motor-neuron loss.",
     "Қайтымды әлсіздік мотонейрон жоғалмай-ақ болады."
    ]
   ],
   [
    "o2",
    [
     "Паттерн совместим с мышечной каналопатией",
     "The pattern fits a muscle channelopathy",
     "Көрініс бұлшықет каналопатиясына сай"
    ],
    [
     "Ген и клинические данные взаимно дополняются.",
     "Genetic and clinical findings complement each other.",
     "Ген және клиникалық деректер бірін-бірі толықтырады."
    ],
    [
     "Нарушение мембранной функции меняет надёжность возбуждения мышцы.",
     "Abnormal membrane function can change the reliability of muscle activation.",
     "Мембрана қызметі бұзылса, бұлшықет қозуының сенімділігі өзгереді."
    ]
   ],
   [
    "o3",
    [
     "Вариант напрямую измеряет калий",
     "The variant directly measures potassium",
     "Нұсқа калийді тікелей өлшейді"
    ],
    [
     "Это отдельные анализы.",
     "These are separate tests.",
     "Бұл бөлек талдаулар."
    ],
    [
     "Генетика не заменяет концентрацию в крови.",
     "Genetics does not replace blood concentration measurement.",
     "Генетика қандағы концентрация өлшемін алмастырмайды."
    ]
   ]
  ]
 ],
 [
  "limit",
  [
   "Вывод из встречи",
   "Encounter conclusion",
   "Кездесу қорытындысы"
  ],
  [
   "Один случай объединяет клиническую динамику, анализ калия, динамику амплитуды и генетику.",
   "One case combines symptoms over time, potassium, motor amplitudes and genetics.",
   "Бір жағдайда белгі динамикасы, калий, амплитуда және генетика бар."
  ],
  [
   "Как не превратить случай в универсальное правило?",
   "How can the conclusion avoid overgeneralization?",
   "Қорытындыны қалай артық жалпыламаймыз?"
  ],
  [
   "Согласование независимых измерений важнее нетипичной формы одной пробы.",
   "Convergent findings matter more than one atypical response profile.",
   "Бір атипиялық жауаптан тәуелсіз деректердің үйлесуі маңызды."
  ],
  2,
  [
   [
    "o1",
    [
     "Любая гипокалиемия означает этот вариант",
     "All hypokalemia implies this variant",
     "Кез келген гипокалиемия осы нұсқаны білдіреді"
    ],
    [
     "Другие причины не исключены вообще.",
     "Other causes remain possible generally.",
     "Жалпы түсіндірмеде басқа себептер болуы мүмкін."
    ],
    [
     "Один уровень электролита неспецифичен.",
     "One electrolyte result is nonspecific.",
     "Бір электролит нәтижесі арнайы емес."
    ]
   ],
   [
    "o2",
    [
     "Каждый пациент покажет ту же амплитуду",
     "All patients will show the same amplitudes",
     "Барлық пациенттің амплитудасы бірдей болады"
    ],
    [
     "Числа относятся к этому наблюдению.",
     "The values belong to this observation.",
     "Сандар осы бақылауға қатысты."
    ],
    [
     "Состояние мышцы и метод влияют на запись.",
     "Muscle state and method affect the recording.",
     "Бұлшықет күйі мен әдіс жазбаға әсер етеді."
    ]
   ],
   [
    "o3",
    [
     "Объединить результаты, не обобщая числовой профиль",
     "Integrate findings without generalizing the numerical pattern",
     "Сандық көріністі жалпыламай, деректерді біріктіру"
    ],
    [
     "Это сохраняет связь и пределы.",
     "This preserves the linkage and its limits.",
     "Байланыс пен оның шегі сақталады."
    ],
    [
     "Несколько уровней данных поддерживают нарушение возбудимости в этом случае.",
     "Several levels of evidence support altered excitability in this case.",
     "Бірнеше деңгейдегі дерек осы жағдайдағы өзгерген қозғыштықты қолдайды."
    ]
   ]
  ]
 ]
];
const documented=rows.map(r=>r[2]);
const adaptation:T=["Анонимизированные факты первичного сообщения. Развилки учебные и не добавляют результатов.","Anonymized findings from the primary report. Teaching branches add no findings.","Бастапқы мақаланың жеке дерексіз нәтижелері. Оқу тармақтары жаңа дерек қоспайды."];
