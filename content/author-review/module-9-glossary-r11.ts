import type { Language, SectionLesson } from "../types";

const m9Terms = [
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Сегмент спинного мозга",
      "definition": "Участок спинного мозга, соответствующий паре спинномозговых нервов. Его уровень не обязательно совпадает с одноимённым позвонком."
    },
    "EN": {
      "term": "Spinal cord segment",
      "definition": "A cord region associated with a pair of spinal nerves; its level need not coincide with the vertebra of the same name."
    },
    "KZ": {
      "term": "Жұлын сегменті",
      "definition": "Жұлын жүйкелерінің бір жұбына сәйкес келетін жұлын бөлігі; оның деңгейі аттас омыртқамен міндетті түрде сәйкес келмейді."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Серое вещество спинного мозга",
      "definition": "Центральное вещество, где сосредоточены тела нейронов, дендриты, синапсы и местные связи."
    },
    "EN": {
      "term": "Spinal gray matter",
      "definition": "The central region rich in neuronal cell bodies, dendrites, synapses and local connections."
    },
    "KZ": {
      "term": "Жұлынның сұр заты",
      "definition": "Нейрон денелері, дендриттер, синапстар және жергілікті байланыстар шоғырланған орталық аймақ."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Белое вещество спинного мозга",
      "definition": "Наружная область, содержащая главным образом продольно идущие аксоны, многие из которых миелинизированы."
    },
    "EN": {
      "term": "Spinal white matter",
      "definition": "The outer region containing mainly longitudinal axons, many of which are myelinated."
    },
    "KZ": {
      "term": "Жұлынның ақ заты",
      "definition": "Көбісі миелинді, ұзыннан өтетін аксондар басым сыртқы аймақ."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Задний рог",
      "definition": "Область серого вещества, куда поступают многие первичные чувствительные сигналы и где они локально преобразуются."
    },
    "EN": {
      "term": "Dorsal horn",
      "definition": "A gray matter region receiving and locally processing many primary sensory signals."
    },
    "KZ": {
      "term": "Артқы мүйіз",
      "definition": "Көптеген алғашқы сезімдік сигналдар келіп, жергілікті өңделетін сұр зат аймағы."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Передний рог",
      "definition": "Область серого вещества, где находятся тела соматических мотонейронов и часть местных интернейронов."
    },
    "EN": {
      "term": "Ventral horn",
      "definition": "A gray matter region containing somatic motor neuron cell bodies and some local interneurons."
    },
    "KZ": {
      "term": "Алдыңғы мүйіз",
      "definition": "Соматикалық мотонейрондардың денелері мен жергілікті аралық нейрондардың бір бөлігі орналасатын сұр зат аймағы."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Латеральный рог",
      "definition": "Выраженная часть промежуточного серого вещества на грудных и верхнепоясничных уровнях, где находятся симпатические преганглионарные нейроны."
    },
    "EN": {
      "term": "Lateral horn",
      "definition": "A prominent part of intermediate gray matter at thoracic and upper lumbar levels containing sympathetic preganglionic neurons."
    },
    "KZ": {
      "term": "Бүйір мүйіз",
      "definition": "Кеуде мен жоғарғы бел деңгейлеріндегі симпатикалық түйіналды нейрондар орналасқан аралық сұр зат бөлігі."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Промежуточная зона",
      "definition": "Серое вещество между передним и задним рогами; содержит местные связи для сенсомоторных и вегетативных контуров."
    },
    "EN": {
      "term": "Intermediate zone",
      "definition": "Gray matter between the dorsal and ventral horns, containing local connections for sensorimotor and autonomic circuits."
    },
    "KZ": {
      "term": "Аралық аймақ",
      "definition": "Алдыңғы және артқы мүйіздер арасындағы сұр зат; онда сезімдік-қозғалтқыш және вегетативтік тізбектердің жергілікті байланыстары бар."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Задний корешок",
      "definition": "Пучок, по которому первичные чувствительные аксоны входят в спинной мозг."
    },
    "EN": {
      "term": "Dorsal root",
      "definition": "The bundle through which primary sensory axons enter the spinal cord."
    },
    "KZ": {
      "term": "Артқы түбір",
      "definition": "Алғашқы сезімтал аксондар жұлынға кіретін буда."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Передний корешок",
      "definition": "Пучок выходящих аксонов соматических мотонейронов; на соответствующих уровнях также содержит преганглионарные вегетативные волокна."
    },
    "EN": {
      "term": "Ventral root",
      "definition": "A bundle of outgoing somatic motor axons that also carries preganglionic autonomic fibers at the relevant levels."
    },
    "KZ": {
      "term": "Алдыңғы түбір",
      "definition": "Соматикалық мотонейрондардың шығатын аксондарының будасы; тиісті деңгейлерде вегетативтік түйіналды талшықтар да өтеді."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Спинномозговой узел",
      "definition": "Узел заднего корешка, содержащий тела первичных чувствительных нейронов."
    },
    "EN": {
      "term": "Dorsal root ganglion",
      "definition": "A ganglion on a dorsal root containing primary sensory neuron cell bodies."
    },
    "KZ": {
      "term": "Жұлын түйіні",
      "definition": "Бастапқы сезімтал нейрондардың денелері орналасқан артқы түбір түйіні."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Смешанный спинномозговой нерв",
      "definition": "Нерв, возникающий после соединения заднего и переднего корешков и несущий чувствительные и двигательные волокна."
    },
    "EN": {
      "term": "Mixed spinal nerve",
      "definition": "The nerve formed by joining dorsal and ventral roots; it carries sensory and motor fibers."
    },
    "KZ": {
      "term": "Аралас жұлын жүйкесі",
      "definition": "Артқы және алдыңғы түбірлер қосылғанда түзілетін, сезімтал және қозғалтқыш талшықтары бар жүйке."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Спинномозговой тракт",
      "definition": "Группа аксонов белого вещества, определяемая маршрутом и функцией, а не только расположением в одном канатике."
    },
    "EN": {
      "term": "Spinal tract",
      "definition": "A group of white-matter axons defined by pathway and function, not merely by sharing a funiculus."
    },
    "KZ": {
      "term": "Жұлын жолы",
      "definition": "Тек бір бағанда жатуы бойынша емес, бағыты мен қызметіне қарай айқындалатын ақ зат аксондарының тобы."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Задний канатик",
      "definition": "Область белого вещества между задними рогами; содержит, среди прочего, восходящие волокна системы задних столбов."
    },
    "EN": {
      "term": "Dorsal funiculus",
      "definition": "White matter between the dorsal horns that includes ascending dorsal-column fibers."
    },
    "KZ": {
      "term": "Артқы баған",
      "definition": "Артқы мүйіздер арасындағы ақ зат бөлігі; онда артқы баған жүйесінің көтерілетін талшықтары да орналасады."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Латеральный канатик",
      "definition": "Боковая область белого вещества, в которой проходят некоторые восходящие и нисходящие пути."
    },
    "EN": {
      "term": "Lateral funiculus",
      "definition": "Lateral white matter carrying several ascending and descending pathways."
    },
    "KZ": {
      "term": "Бүйір баған",
      "definition": "Бірқатар көтерілетін және төмендейтін жолдар өтетін ақ заттың бүйір бөлігі."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Передний канатик",
      "definition": "Вентральная область белого вещества, проводящая, в частности, волокна ряда нисходящих путей."
    },
    "EN": {
      "term": "Ventral funiculus",
      "definition": "Ventral white matter carrying, among other fibers, parts of several descending pathways."
    },
    "KZ": {
      "term": "Алдыңғы баған",
      "definition": "Бірнеше төмендейтін жолдың талшықтарын да өткізетін ақ заттың алдыңғы бөлігі."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Восходящий путь",
      "definition": "Центральный путь, передающий сигналы от спинного мозга к более высоким уровням ЦНС."
    },
    "EN": {
      "term": "Ascending pathway",
      "definition": "A central pathway conveying signals from the spinal cord toward higher CNS levels."
    },
    "KZ": {
      "term": "Көтерілетін жол",
      "definition": "Сигналдарды жұлыннан ОЖЖ-нің жоғары деңгейлеріне жеткізетін орталық жол."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Нисходящий путь",
      "definition": "Путь, по которому вышележащие структуры влияют на спинальные сенсорные, двигательные или вегетативные сети."
    },
    "EN": {
      "term": "Descending pathway",
      "definition": "A pathway through which higher centers influence spinal sensory, motor or autonomic circuits."
    },
    "KZ": {
      "term": "Төмендейтін жол",
      "definition": "Жоғары орталықтар жұлынның сезімдік, қозғалтқыш немесе вегетативтік желілеріне әсер ететін жол."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Передняя белая спайка",
      "definition": "Участок белого вещества перед центральным каналом, где часть аксонов пересекает срединную линию, включая многие болевые и температурные волокна второго порядка."
    },
    "EN": {
      "term": "Anterior white commissure",
      "definition": "White matter anterior to the central canal where some axons cross the midline, including many second-order pain and temperature fibers."
    },
    "KZ": {
      "term": "Алдыңғы ақ комиссура",
      "definition": "Орталық өзектің алдындағы, кейбір аксондар, соның ішінде ауырсыну мен температураны өткізетін көптеген екінші реттік талшықтар, ортаңғы сызықты кесіп өтетін ақ зат бөлігі."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Проприоспинальные связи",
      "definition": "Связи между сегментами спинного мозга, которые позволяют местным цепям координировать выход на разных уровнях."
    },
    "EN": {
      "term": "Propriospinal connections",
      "definition": "Connections between spinal cord segments that allow local circuits to coordinate output across levels."
    },
    "KZ": {
      "term": "Проприоспиналдық байланыстар",
      "definition": "Жергілікті тізбектерге әртүрлі деңгейдегі шығысты үйлестіруге мүмкіндік беретін жұлын сегменттері арасындағы байланыстар."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Шейное утолщение",
      "definition": "Область увеличенного поперечника спинного мозга, связанная с иннервацией верхних конечностей."
    },
    "EN": {
      "term": "Cervical enlargement",
      "definition": "A wider cord region associated with innervation of the upper limbs."
    },
    "KZ": {
      "term": "Мойын жуандауы",
      "definition": "Жоғарғы аяқ-қолдың жүйкеленуіне байланысты жұлынның көлденеңі ұлғайған аймақ."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Пояснично-крестцовое утолщение",
      "definition": "Область увеличенного поперечника спинного мозга, связанная с иннервацией нижних конечностей."
    },
    "EN": {
      "term": "Lumbosacral enlargement",
      "definition": "A wider cord region associated with innervation of the lower limbs."
    },
    "KZ": {
      "term": "Бел-сегізкөз жуандауы",
      "definition": "Төменгі аяқ-қолдың жүйкеленуіне байланысты жұлынның көлденеңі ұлғайған аймақ."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Конус спинного мозга",
      "definition": "Суженный нижний конец самого спинного мозга. Ниже него в канале идут преимущественно нервные корешки."
    },
    "EN": {
      "term": "Conus medullaris",
      "definition": "The tapered lower end of the spinal cord. Below it, the canal mainly contains nerve roots."
    },
    "KZ": {
      "term": "Жұлын конусы",
      "definition": "Жұлынның жіңішкерген төменгі ұшы. Одан төмен омыртқа өзегінде негізінен жүйке түбірлері өтеді."
    }
  },
  {
    "anchor": "spinal-gray-white-matter",
    "RU": {
      "term": "Конский хвост",
      "definition": "Пучок нисходящих поясничных, крестцовых и копчиковых корешков ниже конуса спинного мозга."
    },
    "EN": {
      "term": "Cauda equina",
      "definition": "The bundle of descending lumbar, sacral and coccygeal roots below the conus medullaris."
    },
    "KZ": {
      "term": "Ат құйрығы",
      "definition": "Жұлын конусынан төмен түсетін бел, сегізкөз және құйымшақ жүйке түбірлерінің будасы."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Дерматом",
      "definition": "Кожная область, преимущественно соответствующая одному спинальному корешку. Соседние зоны перекрываются."
    },
    "EN": {
      "term": "Dermatome",
      "definition": "A skin region supplied mainly by one spinal root; adjacent regions overlap."
    },
    "KZ": {
      "term": "Дерматом",
      "definition": "Негізінен бір жұлын түбіріне сәйкес келетін тері аймағы; көрші аймақтар қабаттасады."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Миотом",
      "definition": "Функциональная группа мышц, в движении которой преобладает вклад одного сегмента или корешка; иннервация обычно не строго одноуровневая."
    },
    "EN": {
      "term": "Myotome",
      "definition": "A functional muscle group whose action depends chiefly on one segment or root, although innervation usually overlaps."
    },
    "KZ": {
      "term": "Миотом",
      "definition": "Қимылына негізінен бір сегмент не түбір үлес қосатын бұлшықеттер тобы; жүйкелену әдетте бірнеше деңгейді қамтиды."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Мотонейронный пул",
      "definition": "Совокупность мотонейронов, иннервирующих одну мышцу; различные входы регулируют их совместную активность."
    },
    "EN": {
      "term": "Motor neuron pool",
      "definition": "The motor neurons innervating one muscle; different inputs regulate their collective activity."
    },
    "KZ": {
      "term": "Мотонейрондар пулы",
      "definition": "Бір бұлшықетті жүйкелендіретін мотонейрондар жиынтығы; олардың бірлескен белсенділігі әртүрлі кірістермен реттеледі."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Моторная единица",
      "definition": "Один альфа-мотонейрон и все экстрафузальные мышечные волокна, которым он передаёт сигнал."
    },
    "EN": {
      "term": "Motor unit",
      "definition": "One alpha motor neuron together with all the extrafusal fibers it innervates."
    },
    "KZ": {
      "term": "Қозғалтқыш бірлік",
      "definition": "Бір альфа-мотонейрон және ол жүйкелендіретін барлық экстрафузалды бұлшықет талшықтары."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Конечный общий путь",
      "definition": "Мотонейронный выход, на котором сходятся местные и нисходящие влияния перед активацией скелетной мышцы."
    },
    "EN": {
      "term": "Final common pathway",
      "definition": "Motor neuron output where local and descending influences converge before skeletal muscle activation."
    },
    "KZ": {
      "term": "Соңғы ортақ жол",
      "definition": "Қаңқа бұлшықеті белсенер алдында жергілікті және төмендейтін әсерлер тоғысатын мотонейрондық шығыс."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Сегментарный рефлекс",
      "definition": "Ответ, чьё центральное переключение происходит в спинальных цепях одного или соседних уровней, хотя вышележащие отделы могут менять его силу."
    },
    "EN": {
      "term": "Segmental reflex",
      "definition": "A response relayed by spinal circuits at one or nearby levels, although higher centers can alter its strength."
    },
    "KZ": {
      "term": "Сегменттік рефлекс",
      "definition": "Орталық ауысуы жұлынның бір не көрші деңгейлеріндегі тізбекте өтетін жауап; жоғары бөлімдер жауап күшін өзгерте алады."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Рефлекс отдёргивания",
      "definition": "Полисинаптическая защитная реакция на потенциально повреждающий стимул, направляющая конечность в сторону от него."
    },
    "EN": {
      "term": "Withdrawal reflex",
      "definition": "A polysynaptic protective response to a potentially damaging stimulus that moves the limb away."
    },
    "KZ": {
      "term": "Тартып алу рефлексі",
      "definition": "Зақымдауы ықтимал тітіркендіргіштен аяқ-қолды алыстататын полисинапстық қорғаныш жауабы."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Перекрёстный разгибательный ответ",
      "definition": "Разгибательный ответ противоположной конечности, который может поддержать опору во время отдёргивания стимулированной конечности."
    },
    "EN": {
      "term": "Crossed extensor response",
      "definition": "Extension on the opposite side that may support weight during withdrawal of the stimulated limb."
    },
    "KZ": {
      "term": "Айқасқан жазылу жауабы",
      "definition": "Тітіркендірілген аяқ-қол тартылып алынғанда тіректі сақтауға көмектесетін қарама-қарсы аяқ-қолдың жазылуы."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Комиссуральный интернейрон",
      "definition": "Интернейрон, аксон которого пересекает среднюю линию и влияет на цепи противоположной стороны спинного мозга."
    },
    "EN": {
      "term": "Commissural interneuron",
      "definition": "An interneuron with an axon crossing the midline to influence circuits on the opposite side of the cord."
    },
    "KZ": {
      "term": "Комиссуралдық аралық нейрон",
      "definition": "Аксоны ортаңғы сызықтан өтіп, жұлынның қарсы жағындағы тізбектерге әсер ететін аралық нейрон."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Клетка Реншоу",
      "definition": "Тормозный интернейрон, который может активироваться коллатералями мотонейронов и обеспечивать возвратное торможение."
    },
    "EN": {
      "term": "Renshaw cell",
      "definition": "An inhibitory interneuron activated by motor neuron collaterals that can provide recurrent inhibition."
    },
    "KZ": {
      "term": "Реншоу жасушасы",
      "definition": "Мотонейрон аксон тармақтары арқылы белсеніп, қайтымды тежелуге қатысатын аралық нейрон."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Пресинаптическое торможение чувствительного входа",
      "definition": "Уменьшение влияния афферента на следующую клетку за счёт модуляции его окончания, а не просто гиперполяризации мотонейрона."
    },
    "EN": {
      "term": "Presynaptic inhibition of sensory input",
      "definition": "Reduced influence of an afferent on its target through modulation of its terminal, rather than merely hyperpolarizing a motor neuron."
    },
    "KZ": {
      "term": "Сезімдік кірістің пресинапстық тежелуі",
      "definition": "Мотонейронды тек гиперполяризациялау емес, афферент ұшын өзгерту арқылы оның келесі жасушаға әсерін азайту."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Сенсомоторная обратная связь",
      "definition": "Коррекция двигательного выхода по сенсорной информации о фактически получившемся движении, нагрузке или положении."
    },
    "EN": {
      "term": "Sensorimotor feedback",
      "definition": "Adjustment of motor output using sensory information about actual movement, load or position."
    },
    "KZ": {
      "term": "Сезімдік-қозғалтқыш кері байланыс",
      "definition": "Нақты қозғалыс, жүктеме немесе қалып туралы сезімдік ақпарат бойынша қозғалтқыш шығысты түзету."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Центральный генератор ритма",
      "definition": "Сеть, способная образовывать ритмический паттерн при подходящей активации; сенсорные сигналы и команды организма перестраивают реальное движение."
    },
    "EN": {
      "term": "Central pattern generator",
      "definition": "A network capable of producing a rhythmic pattern under suitable activation; sensory input and descending commands shape actual movement."
    },
    "KZ": {
      "term": "Орталық ырғақ генераторы",
      "definition": "Тиісті белсендіру кезінде ырғақтық үлгі тудыратын желі; нақты қимылды сезімдік кірістер мен төмендейтін пәрмендер өзгертеді."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Локомоторная фаза",
      "definition": "Часть цикла движения, например опора или перенос ноги. Один и тот же сенсорный вход может давать разные эффекты в разных фазах."
    },
    "EN": {
      "term": "Locomotor phase",
      "definition": "A part of the movement cycle, such as stance or swing; the same input can have different effects across phases."
    },
    "KZ": {
      "term": "Қозғалыс фазасы",
      "definition": "Тірек не аяқтың алға өтуі сияқты қимыл циклінің бөлігі; бір кіріс әр фазада әртүрлі әсер етуі мүмкін."
    }
  },
  {
    "anchor": "spinal-reflex-circuits",
    "RU": {
      "term": "Фазовая модуляция рефлекса",
      "definition": "Изменение величины или направления ответа на один и тот же стимул в зависимости от стадии движения."
    },
    "EN": {
      "term": "Phase-dependent reflex modulation",
      "definition": "A change in the magnitude or direction of the response to the same stimulus depending on movement phase."
    },
    "KZ": {
      "term": "Рефлекстің фазаға тәуелді өзгеруі",
      "definition": "Қимыл фазасына қарай бірдей тітіркендіргішке жауаптың шамасы не бағытының өзгеруі."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Ипсилатеральный дефицит",
      "definition": "Нарушение на той же стороне, что и рассматриваемый очаг; интерпретация зависит от места перекрёста соответствующего пути."
    },
    "EN": {
      "term": "Ipsilateral deficit",
      "definition": "Impairment on the same side as the lesion in question; interpretation depends on where the pathway crosses."
    },
    "KZ": {
      "term": "Ипсилатералды бұзылыс",
      "definition": "Зақым ошағымен бір жағындағы бұзылыс; оны түсіндіру тиісті жолдың айқасу орнына тәуелді."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Контралатеральный дефицит",
      "definition": "Нарушение на стороне, противоположной очагу; связь с очагом зависит от уровня и хода исследуемого пути."
    },
    "EN": {
      "term": "Contralateral deficit",
      "definition": "Impairment on the side opposite a lesion; the relationship depends on lesion level and pathway course."
    },
    "KZ": {
      "term": "Контралатералды бұзылыс",
      "definition": "Зақымға қарсы жақтағы бұзылыс; байланыс зақым деңгейі мен жол бағытына тәуелді."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Сенсорная граница",
      "definition": "Уровень перехода между относительно сохранённой и изменившейся чувствительностью при осмотре; сам по себе не задаёт точный сегмент повреждения."
    },
    "EN": {
      "term": "Sensory boundary",
      "definition": "A transition between relatively preserved and altered sensation on examination; it does not alone locate the exact injured segment."
    },
    "KZ": {
      "term": "Сезімталдық шекарасы",
      "definition": "Тексеру кезінде салыстырмалы сақталған және өзгерген сезімталдық арасындағы шекара; ол зақымның нақты сегментін жалғыз өзі анықтамайды."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Гемисекция спинного мозга",
      "definition": "Учебная модель повреждения одной половины спинного мозга, позволяющая сопоставлять симптомы с расположением путей и их перекрёстов."
    },
    "EN": {
      "term": "Spinal cord hemisection",
      "definition": "A model of injury to one half of the spinal cord that relates signs to tract positions and crossings."
    },
    "KZ": {
      "term": "Жұлын гемисекциясы",
      "definition": "Белгілерді жолдардың орналасуы және айқасуымен байланыстыруға мүмкіндік беретін жұлынның бір жартысы зақымданған модель."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Синдром Броун–Секара",
      "definition": "Сочетание признаков, характерное для преимущественного одностороннего поражения спинного мозга. Реальные случаи редко полностью повторяют картину идеальной гемисекции."
    },
    "EN": {
      "term": "Brown-Séquard syndrome",
      "definition": "A pattern associated with predominantly unilateral spinal cord damage; actual cases rarely reproduce ideal hemisection in full."
    },
    "KZ": {
      "term": "Броун–Секар синдромы",
      "definition": "Жұлынның басым түрде біржақты зақымдануына тән белгілер жиынтығы; нақты жағдайлар мінсіз гемисекция көрінісін сирек толық қайталайды."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Сегментарный двигательный дефицит",
      "definition": "Слабость или другие двигательные признаки на уровне повреждённого сегмента, например из-за поражения переднего рога или выходящего корешка."
    },
    "EN": {
      "term": "Segmental motor deficit",
      "definition": "Weakness or other motor signs at the affected level, for example from injury to the ventral horn or exiting root."
    },
    "KZ": {
      "term": "Сегменттік қозғалтқыш бұзылыс",
      "definition": "Алдыңғы мүйіз не шығатын түбір зақымданғанда кездесетін, зақым сегменті деңгейіндегі әлсіздік немесе өзге қозғалтқыш белгі."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Проводниковый дефицит",
      "definition": "Нарушение, проявляющееся за пределами повреждённого сегмента, поскольку прервана связь по длинному пути."
    },
    "EN": {
      "term": "Long-tract deficit",
      "definition": "A deficit extending beyond an injured segment because communication along a long pathway is interrupted."
    },
    "KZ": {
      "term": "Өткізгіштік бұзылыс",
      "definition": "Ұзын жол бойымен байланыс үзілгенде, зақымданған сегмент шегінен тыс көрінетін бұзылыс."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Нижний мотонейрон",
      "definition": "Соматический мотонейрон переднего рога или двигательного ядра черепного нерва вместе с его выходным аксоном, прямо управляющий мышцей."
    },
    "EN": {
      "term": "Lower motor neuron",
      "definition": "A somatic motor neuron in a ventral horn or cranial motor nucleus, with its axon, that directly controls skeletal muscle."
    },
    "KZ": {
      "term": "Төменгі мотонейрон",
      "definition": "Алдыңғы мүйізде не бассүйек жүйкесінің қозғалтқыш ядросында орналасып, аксон арқылы қаңқа бұлшықетін тікелей басқаратын нейрон."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Признаки поражения верхнего мотонейрона",
      "definition": "Изменения при нарушении нисходящего контроля, например слабость, оживлённые рефлексы или скоростезависимое повышение тонуса. После острого повреждения они могут появиться не сразу."
    },
    "EN": {
      "term": "Upper motor neuron signs",
      "definition": "Findings from disrupted descending control, such as weakness, brisk reflexes or velocity-dependent tone; these may not appear immediately after acute injury."
    },
    "KZ": {
      "term": "Жоғарғы мотонейрон зақымының белгілері",
      "definition": "Төмендейтін бақылау бұзылғанда байқалатын әлсіздік, күшейген рефлекстер немесе жылдамдыққа тәуелді тонус артуы сияқты өзгерістер; жедел зақымнан кейін бірден білінбеуі мүмкін."
    }
  },
  {
    "anchor": "spinal-lesion-localization",
    "RU": {
      "term": "Нейрогенный шок",
      "definition": "Острое нарушение кровообращения из-за потери симпатической поддержки, например после высокого поражения спинного мозга. Это не временное исчезновение рефлексов при спинальном шоке."
    },
    "EN": {
      "term": "Neurogenic shock",
      "definition": "Acute circulatory disturbance caused by loss of sympathetic support, for instance after high cord injury; distinct from transient reflex suppression in spinal shock."
    },
    "KZ": {
      "term": "Нейрогендік шок",
      "definition": "Мысалы, жұлынның жоғары деңгейі зақымданғаннан кейін симпатикалық қолдау жоғалуынан болатын жедел қанайналым бұзылысы. Бұл жұлындық шоктағы рефлекстердің уақытша бәсеңдеуі емес."
    }
  }
] as const;

export function applyR11SpinalGlossary(moduleId: number, language: Language, lesson: SectionLesson | undefined): SectionLesson | undefined {
  if (moduleId !== 9 || lesson?.kind !== "glossary") return lesson;
  if (lesson.terms.length !== 2) throw new Error("R11 glossary baseline differs");
  const normalized = (t: string) => t.normalize("NFKC").trim().toLocaleLowerCase();
  const existing = new Set(lesson.terms.map(item => normalized(item.term)));
  const append = m9Terms.map(({anchor, ...translations}, i) => {
    const item = translations[language];
    const key = normalized(item.term);
    if (existing.has(key)) throw new Error("Duplicate R11 term: " + item.term);
    existing.add(key);
    return {id: "r11-m9-term-" + (i + 1), ...item, target: {section: "theory" as const, anchor}};
  });
  const original = lesson.terms.map(x => {
    if (!x.target.anchor) return {...x, target:{section:"theory" as const,anchor:"spinal-reflex-circuits"}};
    return x;
  });
  return {...lesson, terms: [...original, ...append]};
}
