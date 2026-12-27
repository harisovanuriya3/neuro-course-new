import type {Language} from "./course";
import type {VirtualPatientScenario,VirtualPatientStage} from "./virtual-patients";
export const m10R39Id="mouth-and-jaw-change-r39";
type T=[string,string,string]; type O=[string,T,T,T]; type R=[string,T,T,T,T,number,[O,O,O]];
type P={kind:"published-case";citations:{title:string;href:string}[];documented:string[];adaptationNote:string};
export function m10R39(language:Language):VirtualPatientScenario & {provenance:P} {
 const i=language==="RU"?0:language==="EN"?1:2; const L=(x:T)=>x[i]; const id=m10R39Id;
 return {id,moduleId:10,visualProfile:null,title:L(title),opening:L(opening),mechanismSummary:L(summary),
 patient:L(["Учебное наблюдение","Teaching observation","Оқу бақылауы"]),profile:L(["Текстовый разбор","Text-only review","Мәтіндік талдау"]),
 syntheticNote:L(["Разбор опубликованного случая. Выбор и порядок раскрытия учебные; новых результатов нет.","Published-case review. Choices and reveal order are instructional; no findings were added.","Жарияланған жағдайды талдау. Таңдау мен ашылу реті оқу үшін жасалған; жаңа дерек қосылмаған."]),
 provenance:{kind:"published-case",citations:[source],documented:documented.map(L),adaptationNote:L(adaptation)},
 stages:rows.map(([key,title,data,task,mechanism,correctOption,options],index):VirtualPatientStage=>{
  const sid="vp-10-"+id+"-"+key;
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
const title:T=["Ощущение у рта и движение челюсти","A change around the mouth and jaw","Ауыз маңы сезімі және жақ қимылы"];
const opening:T=["Взрослый внезапно заметил онемение слева вокруг рта и боль в верхней челюсти. До получения снимка известны жалоба и записи осмотра.","An adult suddenly noticed left perioral numbness and pain in the upper jaw. Start with the reported symptoms and examination records.","Ересек адам ауыздың сол маңы кенет ұйып, жоғарғы жағы ауырғанын байқаған. Шағым мен тексеру жазбаларын қараңыз."];
const summary:T=["Соседство тройничных чувствительных и моторных структур в мосту объясняет совместный дефицит лучше, чем одна суставная находка.","Neighboring trigeminal sensory and motor structures in the pons explain the combined deficit better than a joint finding alone.","Көпірдегі үшкіл жүйкенің сезім және қимыл құрылымдарының жақындығы бір буын дерегінен гөрі қосарлы тапшылықты жақсы түсіндіреді."];
const source={"title":"Uesugi et al. (2010) · PMID 20844309","href":"https://pubmed.ncbi.nlm.nih.gov/20844309/"};
const rows:R[]=[
 [
  "history",
  [
   "Первые симптомы",
   "Initial symptoms",
   "Алғашқы белгілер"
  ],
  [
   "Онемение вокруг рта появилось слева одновременно с болью в области верхней челюсти.",
   "Left perioral numbness began with upper-jaw pain.",
   "Сол ауыз маңының ұюы жоғарғы жақ ауруымен қатар басталған."
  ],
  [
   "Что сохранить в записи до объяснения?",
   "What should the history retain before explaining it?",
   "Түсіндіруге дейін анамнезде нені сақтау керек?"
  ],
  [
   "Боль и онемение отражают разные виды сенсорного переживания.",
   "Pain and numbness represent different sensory experiences.",
   "Ауырсыну мен ұю сезімнің әртүрлі түрі."
  ],
  0,
  [
   [
    "o1",
    [
     "Описать сторону и оба ощущения",
     "Record the side and both sensations",
     "Жағын және екі сезімді де жазу"
    ],
    [
     "Запись остаётся конкретной.",
     "The record stays specific.",
     "Жазба нақты қалады."
    ],
    [
     "Совместная карта полезнее общего слова «дискомфорт».",
     "A combined map is more helpful than the generic word discomfort.",
     "Ортақ карта жалпы жайсыздық сөзінен пайдалы."
    ]
   ],
   [
    "o2",
    [
     "Записать только боль",
     "Record pain alone",
     "Тек ауырсынуды жазу"
    ],
    [
     "Онемение пропадёт из анамнеза.",
     "Numbness would be lost from the history.",
     "Ұю анамнезден түсіп қалады."
    ],
    [
     "Снижение ощущений не следует автоматически из наличия боли.",
     "Reduced sensation does not automatically follow from pain.",
     "Ауырсыну сезім төмендеуін автоматты білдірмейді."
    ]
   ],
   [
    "o3",
    [
     "Назвать мышечный паралич установленным",
     "Record confirmed muscle paralysis",
     "Бұлшықет салын расталған деу"
    ],
    [
     "Есть жалобы, но пока нет моторной записи.",
     "Only symptoms have been supplied so far.",
     "Әзірге тек шағым берілген."
    ],
    [
     "Сенсорный сигнал не заменяет наблюдение за движением.",
     "A sensory report does not replace a motor observation.",
     "Сезімдік шағым қимылды бақылауды алмастырмайды."
    ]
   ]
  ]
 ],
 [
  "exam",
  [
   "Движение челюсти",
   "Jaw movement",
   "Жақтың қимылы"
  ],
  [
   "При открывании рта челюсть отклонялась влево; других неврологических признаков не описано.",
   "The jaw deviated left during opening; no other neurological findings were reported.",
   "Ауыз ашылғанда жақ солға ауытқыған; басқа неврологиялық белгі сипатталмаған."
  ],
  [
   "Что добавляет отклонение челюсти?",
   "What does the deviation add?",
   "Жақ ауытқуы нені қосады?"
  ],
  [
   "Асимметрия движения добавляет моторный признак к сенсорным жалобам.",
   "Movement asymmetry adds a motor sign to sensory complaints.",
   "Қимыл асимметриясы сезім шағымдарына қимыл белгісін қосады."
  ],
  1,
  [
   [
    "o1",
    [
     "Это только повторная запись онемения",
     "It is merely another report of numbness",
     "Бұл тек ұюдың қайталама жазбасы"
    ],
    [
     "Наблюдалось видимое движение.",
     "Visible movement was observed.",
     "Көзге көрінетін қимыл байқалған."
    ],
    [
     "Моторный выход не измеряет кожную чувствительность.",
     "Motor output does not measure skin sensation.",
     "Қимыл шығысы тері сезімін өлшемейді."
    ]
   ],
   [
    "o2",
    [
     "Указать отдельный признак асимметрии жевательного аппарата",
     "Record a distinct sign of jaw motor asymmetry",
     "Жақ қозғалысының бөлек асимметриясын жазу"
    ],
    [
     "Оба типа сведений теперь доступны.",
     "Both types of evidence are now available.",
     "Екі дерек түрі де бар."
    ],
    [
     "Неравный вклад парных мышц может смещать челюсть к более слабой стороне.",
     "Unequal paired muscle contributions can draw the jaw toward the weaker side.",
     "Жұп бұлшықет күші тең болмаса, жақ әлсіз жаққа ауытқуы мүмкін."
    ]
   ],
   [
    "o3",
    [
     "Назвать это слабостью мимических мышц",
     "Call it weakness of facial expression",
     "Мимикалық бұлшықет әлсіздігі деу"
    ],
    [
     "Имеется отклонение нижней челюсти.",
     "The recorded change is mandibular deviation.",
     "Жазбада төменгі жақтың ауытқуы бар."
    ],
    [
     "Мимические и жевательные мышцы имеют разную двигательную иннервацию.",
     "Facial expression and mastication use different motor innervation.",
     "Мимика мен шайнаудың қимыл жүйкеленуі бөлек."
    ]
   ]
  ]
 ],
 [
  "joint",
  [
   "Суставная запись",
   "Joint finding",
   "Буын дерегі"
  ],
  [
   "На рентгенограммах подвижность левого височно-нижнечелюстного сустава была ограничена.",
   "Radiographs indicated reduced mobility of the left temporomandibular joint.",
   "Рентгенде сол самай-төменгі жақ буынының қимылы шектелген."
  ],
  [
   "Что демонстрирует этот результат?",
   "What does this finding demonstrate?",
   "Бұл нәтиже нені көрсетеді?"
  ],
  [
   "Ограничение движения не указывает само по себе, первично ли нарушен сустав или управляющий вход.",
   "Reduced motion alone does not distinguish a primary joint disorder from altered motor drive.",
   "Шектеулі қимыл бастапқы буын бұзылысы мен өзгерген қимыл кірісін өздігінен ажыратпайды."
  ],
  2,
  [
   [
    "o1",
    [
     "Сустав доказан как причина всего",
     "The joint is proven to cause everything",
     "Буын барлық белгінің расталған себебі"
    ],
    [
     "Причина снимком не установлена.",
     "The film does not establish the cause.",
     "Бейне себепті анықтамайды."
    ],
    [
     "Суставная механика не объясняет обязательно карту онемения.",
     "Joint mechanics do not necessarily explain the sensory map.",
     "Буын механикасы ұю картасын міндетті түрде түсіндірмейді."
    ]
   ],
   [
    "o2",
    [
     "Рентген измерил проведение по нерву",
     "The radiograph measured nerve conduction",
     "Рентген жүйке өткізгіштігін өлшеді"
    ],
    [
     "Измерялось движение сустава.",
     "Joint motion, not conduction, was assessed.",
     "Өткізгіштік емес, буын қимылы бағаланған."
    ],
    [
     "Метод изображения не регистрирует электрические импульсы.",
     "Imaging does not record electrical impulses.",
     "Бейнелеу электр импульсін тіркемейді."
    ]
   ],
   [
    "o3",
    [
     "Результат подтверждает механическую асимметрию, не её причину",
     "The finding confirms motion asymmetry, not its cause",
     "Дерек қимыл асимметриясын көрсетеді, себебін емес"
    ],
    [
     "Это согласуется с наблюдением при открывании.",
     "This fits the opening movement.",
     "Бұл ауыз ашу қимылына сәйкес."
    ],
    [
     "Один видимый выход может меняться при разных причинах.",
     "The same visible output can change for different reasons.",
     "Бір қимыл әртүрлі себептен өзгеруі мүмкін."
    ]
   ]
  ]
 ],
 [
  "imaging",
  [
   "Запись МРТ",
   "MRI report",
   "МРТ жазбасы"
  ],
  [
   "Диффузионная МРТ показала малый инфаркт в левой покрышке моста.",
   "Diffusion MRI showed a small infarct in the left pontine tegmentum.",
   "Диффузиялық МРТ көпірдің сол жабындысындағы шағын инфарктіні көрсеткен."
  ],
  [
   "Как находка меняет понимание уровня поражения?",
   "How does this change the level considered?",
   "Бұл дерек қарастырылатын деңгейді қалай өзгертеді?"
  ],
  [
   "Стволовой очаг может затронуть несколько соседних функций.",
   "A brainstem lesion can involve several neighboring functions.",
   "Ми бағанындағы ошақ көрші бірнеше қызметті қозғауы мүмкін."
  ],
  0,
  [
   [
    "o1",
    [
     "Добавляет центральное объяснение сочетания",
     "Adds a central explanation for the combination",
     "Үйлесімге орталық түсіндірме қосады"
    ],
    [
     "На снимке есть стволовой очаг слева.",
     "Imaging shows a left brainstem lesion.",
     "Бейнеде сол жақтағы ми бағаны ошағы бар."
    ],
    [
     "В мосту соседствуют тройничные структуры чувствительности и жевания.",
     "Trigeminal sensory and masticatory structures lie near each other in the pons.",
     "Көпірде үшкіл жүйкенің сезім және шайнау құрылымдары жақын."
    ]
   ],
   [
    "o2",
    [
     "Переносит очаг в правое полушарие",
     "Relocates the lesion to the right hemisphere",
     "Ошақты оң ми сыңарына ауыстырады"
    ],
    [
     "На снимке указан левый мост.",
     "The report identifies the left pons.",
     "Жазба сол көпірді көрсетеді."
    ],
    [
     "Сторону нельзя менять, применяя общее правило перекрёста.",
     "A generalized crossing rule cannot override documented laterality.",
     "Жалпы айқасу ережесі тіркелген жақты алмастырмайды."
    ]
   ],
   [
    "o3",
    [
     "Доказывает полное повреждение всего нерва",
     "Proves complete injury of the whole nerve",
     "Бүкіл жүйке толық зақымдалғанын дәлелдейді"
    ],
    [
     "Описан небольшой локальный очаг.",
     "A small focal lesion was described.",
     "Шағын жергілікті ошақ сипатталған."
    ],
    [
     "Селективные признаки не равны утрате всей функции нерва.",
     "Selective findings do not equal loss of all nerve functions.",
     "Таңдамалы белгілер бүкіл жүйке қызметінің жоғалуына тең емес."
    ]
   ]
  ]
 ],
 [
  "course",
  [
   "Исход наблюдения",
   "Follow-up",
   "Бақылау нәтижесі"
  ],
  [
   "Онемение, боль и одностороннее ограничение движения прошли в пределах двух месяцев.",
   "Numbness, pain, and unilateral movement limitation resolved within two months.",
   "Ұю, ауырсыну және біржақты қимыл шектеуі екі ай ішінде басылған."
  ],
  [
   "Что можно сказать о ходе случая?",
   "What does the course establish?",
   "Жағдайдың барысы нені анықтайды?"
  ],
  [
   "Временной исход помогает описать течение, не измеряя восстановление каждого волокна.",
   "Recovery time describes the course, not repair of every fiber.",
   "Қалпына келу уақыты ағымды сипаттайды, әр талшықтың жөнделуін өлшемейді."
  ],
  1,
  [
   [
    "o1",
    [
     "Функция не менялась",
     "Function did not change",
     "Қызмет өзгермеген"
    ],
    [
     "Данные указывают на разрешение симптомов.",
     "The symptoms were reported to resolve.",
     "Белгілердің басылғаны жазылған."
    ],
    [
     "Исходная находка и последующее состояние различались.",
     "The initial findings and later state differed.",
     "Алғашқы нәтиже мен кейінгі күй әртүрлі болған."
    ]
   ],
   [
    "o2",
    [
     "Отмечено улучшение по нескольким отдельным признакам",
     "Improvement was observed across multiple distinct findings",
     "Бірнеше жеке белгі жақсарған"
    ],
    [
     "Изменились и ощущения, и движение.",
     "Both sensation and movement changed.",
     "Сезім де, қимыл да өзгерген."
    ],
    [
     "Согласованный ход совместим с общей связью признаков, но не доказывает её.",
     "A parallel course fits a shared mechanism but does not prove it.",
     "Қатар жақсару ортақ механизмге сай, бірақ оны дәлелдемейді."
    ]
   ],
   [
    "o3",
    [
     "Все будущие случаи пройдут в тот же срок",
     "All future cases will recover on that schedule",
     "Кейінгі жағдайлардың бәрі осы мерзімде өтеді"
    ],
    [
     "Такой срок описан для одного случая.",
     "That timeline describes one case.",
     "Бұл мерзім бір жағдайға қатысты."
    ],
    [
     "Степень очага и резерв сетей могут различаться.",
     "Lesion burden and network reserve can differ.",
     "Ошақ көлемі мен желі қоры әртүрлі болуы мүмкін."
    ]
   ]
  ]
 ],
 [
  "limit",
  [
   "Проверка вывода",
   "Review the conclusion",
   "Қорытындыны тексеру"
  ],
  [
   "Известны сенсорная жалоба, асимметрия движений и локальный стволовой очаг.",
   "The record includes sensory complaints, movement asymmetry, and a focal brainstem lesion.",
   "Жазбада сезім шағымы, қимыл асимметриясы және ми бағаны ошағы бар."
  ],
  [
   "Что не выходит за пределы наблюдения?",
   "Which conclusion remains within the observation?",
   "Қай қорытынды бақылау шегінде қалады?"
  ],
  [
   "Один случай поддерживает механизм для данного сочетания, не универсальную локализацию.",
   "One case supports a mechanism for this pattern, not a universal localization.",
   "Бір жағдай осы көріністің механизмін қолдайды, әмбебап орынды анықтамайды."
  ],
  2,
  [
   [
    "o1",
    [
     "Любая боль в челюсти означает очаг в мосту",
     "Any jaw pain signals a pontine lesion",
     "Кез келген жақ ауруы көпір ошағын білдіреді"
    ],
    [
     "Случай не устанавливает специфичность боли.",
     "The case does not establish pain specificity.",
     "Жағдай аурудың ерекшелігін анықтамайды."
    ],
    [
     "Разные соматические и нервные системы могут давать сходную жалобу.",
     "Different somatic and neural systems can yield similar complaints.",
     "Ұқсас шағым әртүрлі денелік және жүйкелік жүйеден туындауы мүмкін."
    ]
   ],
   [
    "o2",
    [
     "МРТ указала точный поражённый синапс",
     "MRI identified the exact affected synapse",
     "МРТ нақты зақымдалған синапсты тапты"
    ],
    [
     "Указана тканевая область, не отдельная связь.",
     "The report locates tissue, not individual synapses.",
     "Жазба тін аймағын көрсетеді, жеке байланысты емес."
    ],
    [
     "Размер изображения отличен от масштаба синапса.",
     "Imaging and synapses operate at different scales.",
     "Бейнелеу мен синапс ауқымы бөлек."
    ]
   ],
   [
    "o3",
    [
     "Локальный очаг согласуется со смешанным тройничным профилем",
     "The focal lesion fits combined trigeminal findings",
     "Жергілікті ошақ аралас үшкіл жүйке белгілеріне сай"
    ],
    [
     "Это учитывает осмотр и снимок.",
     "This integrates examination and imaging.",
     "Бұл тексеру мен бейнені қамтиды."
    ],
    [
     "Один компактный участок может содержать компоненты для обеих функций.",
     "A compact region can contain components of both functions.",
     "Шағын аймақта екі қызметтің құрамдастары қатар жатуы мүмкін."
    ]
   ]
  ]
 ]
];
const documented=rows.map(r=>r[2]);
const adaptation:T=["Анонимизированные факты первичного сообщения. Развилки учебные и не добавляют результатов.","Anonymized findings from the primary report. Teaching branches add no findings.","Бастапқы мақаланың жеке дерексіз нәтижелері. Оқу тармақтары жаңа дерек қоспайды."];
