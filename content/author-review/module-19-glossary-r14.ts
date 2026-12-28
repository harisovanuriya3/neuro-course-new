import type { Language, SectionLesson } from "../types";

const m19Terms = [
  {
    "anchor": "mechanism",
    "RU": {
      "term": "Соматосенсорная модальность",
      "definition": "Вид телесной чувствительности, например вибрация или температура, который кодируется характерными рецепторами и нейронными путями."
    },
    "EN": {
      "term": "Somatosensory modality",
      "definition": "A category of bodily sensation, such as vibration or temperature, encoded by characteristic receptors and neural pathways."
    },
    "KZ": {
      "term": "Соматосенсорлық модальдік",
      "definition": "Діріл немесе температура сияқты, өзіне тән рецепторлар мен жүйке жолдары арқылы кодталатын дене сезімталдығының түрі."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Кожный механорецептор",
      "definition": "Сенсорное окончание или рецепторный комплекс, преобразующий деформацию кожи в электрический ответ."
    },
    "EN": {
      "term": "Cutaneous mechanoreceptor",
      "definition": "A sensory ending or receptor complex that converts deformation of the skin into an electrical response."
    },
    "KZ": {
      "term": "Терінің механорецепторы",
      "definition": "Терінің деформациясын электрлік жауапқа айналдыратын сезімтал ұш немесе рецепторлық кешен."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Механотрансдукция",
      "definition": "Преобразование механической силы в электрический сигнал; растяжение мембраны может открывать механочувствительные каналы."
    },
    "EN": {
      "term": "Mechanotransduction",
      "definition": "Conversion of mechanical force into an electrical signal; membrane deformation can open mechanically gated channels."
    },
    "KZ": {
      "term": "Механотрансдукция",
      "definition": "Механикалық күштің электрлік сигналға айналуы; мембрана деформациясы механосезімтал арналарды аша алады."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Канал PIEZO2",
      "definition": "Механочувствительный катионный канал, существенно участвующий в кодировании лёгкого прикосновения и проприоцепции."
    },
    "EN": {
      "term": "PIEZO2 channel",
      "definition": "A mechanically gated cation channel that makes a major contribution to light touch and proprioception."
    },
    "KZ": {
      "term": "PIEZO2 арнасы",
      "definition": "Жеңіл жанасу мен проприоцепцияны кодтауға елеулі үлес қосатын механосезімтал катион арнасы."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Рецепторный потенциал",
      "definition": "Градуальное изменение мембранного потенциала при стимуляции рецептора; это не отдельный потенциал действия."
    },
    "EN": {
      "term": "Receptor potential",
      "definition": "A graded change in membrane voltage evoked by a stimulus at the receptor; it is not an individual action potential."
    },
    "KZ": {
      "term": "Рецепторлық потенциал",
      "definition": "Рецептор тітіркенгенде мембрана потенциалының біртіндеп өзгеруі; ол жеке әрекет потенциалы емес."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Частотное кодирование",
      "definition": "Передача информации изменением частоты импульсов; в пределах рабочего диапазона более сильное воздействие может увеличивать частоту ответа."
    },
    "EN": {
      "term": "Rate coding",
      "definition": "Representing information through changes in firing rate; a stronger stimulus may increase firing within the operating range."
    },
    "KZ": {
      "term": "Жиілікпен кодтау",
      "definition": "Ақпаратты жүйке импульстері жиілігінің өзгеруімен жеткізу; жұмыс ауқымында күштірек әсер жауап жиілігін арттыра алады."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Быстрая адаптация",
      "definition": "Резкое ослабление разрядов при постоянном воздействии: окончание особенно хорошо сигнализирует о начале, изменении или снятии стимула."
    },
    "EN": {
      "term": "Rapid adaptation",
      "definition": "A marked decline in firing during a maintained stimulus, allowing an ending to signal onset, change or offset especially well."
    },
    "KZ": {
      "term": "Жылдам бейімделу",
      "definition": "Тұрақты әсерде импульс жиілігінің айқын төмендеуі; жүйке ұшы әсердің басталуын, өзгерісін не аяқталуын жақсы білдіреді."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Медленная адаптация",
      "definition": "Сохранение разрядов при продолжающемся воздействии, хотя их частота может постепенно уменьшаться."
    },
    "EN": {
      "term": "Slow adaptation",
      "definition": "Persistence of firing during a maintained stimulus, even though the firing rate may gradually decline."
    },
    "KZ": {
      "term": "Баяу бейімделу",
      "definition": "Әсер жалғасқанда импульстердің сақталуы; олардың жиілігі біртіндеп төмендеуі мүмкін."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Комплекс клетки Меркеля и нейрита",
      "definition": "Рецепторный комплекс, связанный с медленно адаптирующимися афферентами типа I и кодированием краёв и формы при вдавлении кожи."
    },
    "EN": {
      "term": "Merkel cell–neurite complex",
      "definition": "A receptor complex associated with slowly adapting type I afferents and encoding edges and shape during skin indentation."
    },
    "KZ": {
      "term": "Меркель жасушасы мен нейрит кешені",
      "definition": "Баяу бейімделетін I типті афферентпен байланысты, тері ойысқанда жиектер мен пішінді кодтайтын рецепторлық кешен."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Тельце Мейснера",
      "definition": "Поверхностный инкапсулированный механорецептор безволосой кожи; его афференты чувствительны к скольжению и низкочастотным колебаниям."
    },
    "EN": {
      "term": "Meissner corpuscle",
      "definition": "A superficial encapsulated receptor in glabrous skin whose afferents respond to slip and low-frequency flutter."
    },
    "KZ": {
      "term": "Мейснер денешігі",
      "definition": "Түксіз терінің беткей капсулалы механорецепторы; оның афференттері сырғу мен төмен жиілікті тербеліске сезімтал."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Тельце Пачини",
      "definition": "Слоистый механорецептор с быстро адаптирующимся афферентом, особенно чувствительным к высокочастотной вибрации."
    },
    "EN": {
      "term": "Pacinian corpuscle",
      "definition": "A lamellated mechanoreceptor with a rapidly adapting afferent particularly sensitive to high-frequency vibration."
    },
    "KZ": {
      "term": "Пачини денешігі",
      "definition": "Жоғары жиілікті дірілге ерекше сезімтал, жылдам бейімделетін афференті бар қабатталған механорецептор."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Растяжение кожи и афференты SA II",
      "definition": "Медленно адаптирующиеся афференты типа II реагируют на устойчивое растяжение кожи и могут сигнализировать о направлении деформации."
    },
    "EN": {
      "term": "Skin stretch and SA II afferents",
      "definition": "Slowly adapting type II afferents respond to sustained skin stretch and can signal the direction of deformation."
    },
    "KZ": {
      "term": "Терінің созылуы және SA II афференттері",
      "definition": "Баяу бейімделетін II типті афференттер терінің ұзақ созылуына жауап береді және деформация бағытын білдіре алады."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Проприоцепция",
      "definition": "Информация о положении и движении частей тела и о мышечном усилии, поступающая от мышц, сухожилий и других тканей."
    },
    "EN": {
      "term": "Proprioception",
      "definition": "Information about body-part position, movement and muscular effort derived from muscles, tendons and other tissues."
    },
    "KZ": {
      "term": "Проприоцепция",
      "definition": "Бұлшықеттен, сіңірден және басқа тіндерден келетін дене бөліктерінің қалпы, қозғалысы мен бұлшықет күші туралы ақпарат."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Мышечное веретено",
      "definition": "Рецептор внутри мышцы с интрафузальными волокнами; его афференты сигнализируют о длине мышцы и её изменении."
    },
    "EN": {
      "term": "Muscle spindle",
      "definition": "An intramuscular receptor with intrafusal fibres whose afferents signal muscle length and its change."
    },
    "KZ": {
      "term": "Бұлшықет ұршығы",
      "definition": "Интрафузалдық талшықтары бар бұлшықет ішіндегі рецептор; афференттері бұлшықет ұзындығы мен оның өзгерісін білдіреді."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Сухожильный орган Гольджи",
      "definition": "Рецептор в области перехода мышцы в сухожилие, где афферент Ib реагирует на напряжение, особенно при сокращении."
    },
    "EN": {
      "term": "Golgi tendon organ",
      "definition": "A receptor near the muscle–tendon junction whose Ib afferent responds to tension, particularly during contraction."
    },
    "KZ": {
      "term": "Гольджидің сіңір мүшесі",
      "definition": "Бұлшықет пен сіңір түйіскен маңдағы рецептор; оның Ib афференті керілуге, әсіресе жиырылу кезінде, жауап береді."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Первичный афферент Ia",
      "definition": "Быстро проводящее волокно мышечного веретена, сигнализирующее о длине мышцы и особенно о скорости её изменения."
    },
    "EN": {
      "term": "Group Ia primary afferent",
      "definition": "A fast-conducting muscle-spindle fibre that signals muscle length and is particularly sensitive to its rate of change."
    },
    "KZ": {
      "term": "Ia тобының бастапқы афференті",
      "definition": "Бұлшықет ұзындығын және әсіресе оның өзгеру жылдамдығын білдіретін бұлшықет ұршығының жылдам өткізгіш талшығы."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Терморецепция",
      "definition": "Кодирование температуры и её изменений термочувствительными окончаниями. Крайние температуры могут также активировать ноцицепторы."
    },
    "EN": {
      "term": "Thermoreception",
      "definition": "Encoding temperature and temperature changes by thermosensitive endings. Extreme temperatures may also activate nociceptors."
    },
    "KZ": {
      "term": "Терморецепция",
      "definition": "Температура мен оның өзгерісін температураға сезімтал жүйке ұштарының кодтауы. Шектен тыс температура ноцицепторларды да белсендіре алады."
    }
  },
  {
    "anchor": "receptors",
    "RU": {
      "term": "Канал TRPM8",
      "definition": "Температурно-чувствительный катионный канал, который активируется охлаждением и ментолом и участвует в восприятии прохлады."
    },
    "EN": {
      "term": "TRPM8 channel",
      "definition": "A temperature-sensitive cation channel activated by cooling and menthol that contributes to cool sensation."
    },
    "KZ": {
      "term": "TRPM8 арнасы",
      "definition": "Салқындау мен ментол әсерінен ашылып, салқынды сезуге қатысатын температураға сезімтал катион арнасы."
    }
  },
  {
    "anchor": "nociception",
    "RU": {
      "term": "Канал TRPV1",
      "definition": "Катионный канал некоторых ноцицепторов, активируемый капсаицином, вредным нагреванием и при достаточном закислении."
    },
    "EN": {
      "term": "TRPV1 channel",
      "definition": "A cation channel in some nociceptors activated by capsaicin, noxious heat and sufficiently acidic conditions."
    },
    "KZ": {
      "term": "TRPV1 арнасы",
      "definition": "Капсаицин, тінге зиянды қызу және жеткілікті қышқыл орта белсендіретін кейбір ноцицепторлардағы катион арнасы."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Спинномозговой узел",
      "definition": "Скопление тел первичных чувствительных нейронов спинномозгового нерва, в том числе нейронов кожной и мышечной чувствительности."
    },
    "EN": {
      "term": "Dorsal root ganglion",
      "definition": "A cluster of primary sensory neuron cell bodies of a spinal nerve, including neurons serving skin and muscle sensation."
    },
    "KZ": {
      "term": "Артқы түбір түйіні",
      "definition": "Тері мен бұлшықет сезімталдығына қатысатын нейрондарды қоса алғанда, жұлын жүйкесінің бастапқы сезімтал нейрондары денелерінің шоғыры."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Задний рог спинного мозга",
      "definition": "Участок серого вещества, где многие первичные афференты передают сигналы интернейронам и восходящим проекционным нейронам."
    },
    "EN": {
      "term": "Spinal dorsal horn",
      "definition": "Grey matter where many primary afferents relay signals to local interneurons and ascending projection neurons."
    },
    "KZ": {
      "term": "Жұлынның артқы мүйізі",
      "definition": "Көптеген бастапқы афференттер сигналды жергілікті аралық және жоғары өрлейтін проекциялық нейрондарға жеткізетін сұр зат бөлігі."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Тонкий пучок",
      "definition": "Медиальная часть заднего столба, несущая сигналы преимущественно от нижней половины тела к тонкому ядру своей стороны."
    },
    "EN": {
      "term": "Fasciculus gracilis",
      "definition": "The medial dorsal-column subdivision carrying signals mainly from the lower body to the ipsilateral gracile nucleus."
    },
    "KZ": {
      "term": "Жіңішке буда",
      "definition": "Дененің төменгі бөлігінен сигналдарды негізінен сол жақтағы не оң жақтағы сәйкес жіңішке ядроға жеткізетін артқы бағанның медиалдық бөлігі."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Клиновидный пучок",
      "definition": "Латеральная часть заднего столба верхних сегментов, несущая сигналы от руки и верхней части туловища к клиновидному ядру своей стороны."
    },
    "EN": {
      "term": "Fasciculus cuneatus",
      "definition": "The lateral dorsal-column subdivision at upper spinal levels carrying upper-limb and upper-trunk input to the ipsilateral cuneate nucleus."
    },
    "KZ": {
      "term": "Сына тәрізді буда",
      "definition": "Қол мен тұлғаның жоғарғы бөлігінен сигналды сол тараптағы сына тәрізді ядроға жеткізетін жұлынның жоғарғы деңгейлеріндегі артқы бағанның латералды бөлігі."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Ядра задних столбов",
      "definition": "Тонкое и клиновидное ядра продолговатого мозга, где первичные афференты этой системы контактируют с нейронами второго порядка."
    },
    "EN": {
      "term": "Dorsal column nuclei",
      "definition": "The gracile and cuneate nuclei of the medulla, where primary afferents of this system synapse on second-order neurons."
    },
    "KZ": {
      "term": "Артқы баған ядролары",
      "definition": "Бастапқы афференттер екінші реттік нейрондармен түйісетін сопақша мидағы жіңішке және сына тәрізді ядролар."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Внутренние дугообразные волокна",
      "definition": "Аксоны нейронов ядер задних столбов, которые пересекают среднюю линию в продолговатом мозге и образуют медиальную петлю."
    },
    "EN": {
      "term": "Internal arcuate fibres",
      "definition": "Axons of dorsal column nucleus neurons that cross the midline in the medulla and form the medial lemniscus."
    },
    "KZ": {
      "term": "Ішкі доға тәрізді талшықтар",
      "definition": "Сопақша мида ортаңғы сызықты қиып өтіп, медиалдық ілмекті түзетін артқы баған ядролары нейрондарының аксондары."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Медиальная петля",
      "definition": "Восходящий стволовой тракт, передающий уже перекрещённые сигналы тонкого осязания, вибрации и сознательной проприоцепции от тела к таламусу."
    },
    "EN": {
      "term": "Medial lemniscus",
      "definition": "An ascending brainstem tract carrying already crossed fine-touch, vibration and conscious proprioceptive signals from the body to the thalamus."
    },
    "KZ": {
      "term": "Медиалдық ілмек",
      "definition": "Дененің айқасқан нәзік жанасу, діріл және саналы проприоцепция сигналдарын таламусқа жеткізетін ми бағанының жоғары өрлейтін жолы."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Вентральное заднелатеральное ядро таламуса",
      "definition": "Таламическое реле, передающее значительную часть соматосенсорных сигналов от туловища и конечностей к коре."
    },
    "EN": {
      "term": "Ventral posterolateral thalamic nucleus",
      "definition": "A thalamic relay sending much of the somatosensory input from the trunk and limbs to the cortex."
    },
    "KZ": {
      "term": "Таламустың вентралды артқы-латералдық ядросы",
      "definition": "Тұлға мен аяқ-қолдан келетін соматосенсорлық сигналдардың едәуір бөлігін ми қыртысына жеткізетін таламустық түйін."
    }
  },
  {
    "anchor": "somatosensory-pathways",
    "RU": {
      "term": "Передняя белая спайка",
      "definition": "Область пересечения средней линии спинного мозга для многих аксонов второго порядка, несущих сигналы боли и температуры."
    },
    "EN": {
      "term": "Anterior white commissure",
      "definition": "A spinal midline crossing for many second-order axons relaying nociceptive and thermal signals."
    },
    "KZ": {
      "term": "Алдыңғы ақ дәнекер",
      "definition": "Ауырсыну мен температура сигналдарын тасымалдайтын көптеген екінші реттік аксондар жұлынның ортаңғы сызығын кесіп өтетін аймақ."
    }
  },
  {
    "anchor": "pathways",
    "RU": {
      "term": "Переднебоковая система",
      "definition": "Группа восходящих путей, включающая спиноталамический тракт и передающая, в частности, ноцицептивные и температурные сигналы."
    },
    "EN": {
      "term": "Anterolateral system",
      "definition": "A group of ascending pathways, including the spinothalamic tract, carrying nociceptive and thermal signals among other inputs."
    },
    "KZ": {
      "term": "Алдыңғы-бүйірлік жүйе",
      "definition": "Спиноталамустық жолды қамтитын, өзге сигналдармен бірге ноцицептивтік және температуралық сигналдарды жеткізетін жоғары өрлейтін жолдар тобы."
    }
  },
  {
    "anchor": "pathways",
    "RU": {
      "term": "Спиноталамический тракт",
      "definition": "Компонент переднебоковой системы от спинного мозга к таламусу, проводящий, в частности, информацию о вредном воздействии и температуре."
    },
    "EN": {
      "term": "Spinothalamic tract",
      "definition": "A component of the anterolateral system from spinal cord to thalamus that relays information about noxious stimuli and temperature."
    },
    "KZ": {
      "term": "Спиноталамустық жол",
      "definition": "Жұлыннан таламусқа баратын алдыңғы-бүйірлік жүйенің бөлігі; тінге зиянды әсер мен температура туралы ақпарат тасымалдайды."
    }
  },
  {
    "anchor": "somatosensory-cortex",
    "RU": {
      "term": "Первичная соматосенсорная кора",
      "definition": "Область вокруг постцентральной извилины, где обрабатываются телесные сигналы; включает поля Бродмана 3a, 3b, 1 и 2."
    },
    "EN": {
      "term": "Primary somatosensory cortex",
      "definition": "A region around the postcentral gyrus that processes bodily sensory input and includes Brodmann areas 3a, 3b, 1 and 2."
    },
    "KZ": {
      "term": "Бастапқы соматосенсорлық қыртыс",
      "definition": "Денеден келетін сезімтал сигналдарды өңдейтін, орталықтан кейінгі қатпар маңындағы аймақ; Бродманның 3a, 3b, 1 және 2 өрістерін қамтиды."
    }
  },
  {
    "anchor": "somatosensory-cortex",
    "RU": {
      "term": "Вторичная соматосенсорная кора",
      "definition": "Область теменной покрышки, участвующая в дальнейшей обработке и объединении тактильных признаков."
    },
    "EN": {
      "term": "Secondary somatosensory cortex",
      "definition": "A region of the parietal operculum involved in further processing and integration of tactile features."
    },
    "KZ": {
      "term": "Екіншілік соматосенсорлық қыртыс",
      "definition": "Жанасу белгілерін әрі қарай өңдеп, біріктіруге қатысатын төбе қақпақшасындағы аймақ."
    }
  },
  {
    "anchor": "somatosensory-cortex",
    "RU": {
      "term": "Соматотопия",
      "definition": "Упорядоченное расположение нейронных представительств частей тела, при котором соседние участки тела часто представлены рядом."
    },
    "EN": {
      "term": "Somatotopy",
      "definition": "An orderly arrangement of neural body representations in which nearby body parts are often represented near each other."
    },
    "KZ": {
      "term": "Соматотопия",
      "definition": "Дене бөліктерінің жүйкелік өкілдіктерінің реттелген орналасуы; дененің көрші бөліктері көбіне бір-біріне жақын бейнеленеді."
    }
  },
  {
    "anchor": "cortex",
    "RU": {
      "term": "Корковое увеличение",
      "definition": "Непропорционально большая площадь коры, отведённая телесной области с плотной иннервацией и высокой сенсорной значимостью."
    },
    "EN": {
      "term": "Cortical magnification",
      "definition": "The disproportionately large cortical area devoted to a body region with dense innervation and high sensory importance."
    },
    "KZ": {
      "term": "Қыртыстық ұлғаю",
      "definition": "Жүйкеленуі тығыз әрі сезімталдық маңызы жоғары дене бөлігіне қыртыстың салыстырмалы үлкен аумағының бөлінуі."
    }
  },
  {
    "anchor": "cortex",
    "RU": {
      "term": "Двухточечная дискриминация",
      "definition": "Способность различать два одновременных прикосновения; зависит не только от числа рецепторов, но и от центральной обработки и методики."
    },
    "EN": {
      "term": "Two-point discrimination",
      "definition": "The ability to distinguish two simultaneous touches, depending on central processing and test method as well as receptor distribution."
    },
    "KZ": {
      "term": "Екі нүктені ажырату",
      "definition": "Бір мезгілде тиген екі жанасуды ажырату қабілеті; рецепторлардың таралуымен қатар орталық өңдеу мен тексеру тәсіліне тәуелді."
    }
  },
  {
    "anchor": "somatosensory-cortex",
    "RU": {
      "term": "Стереогноз",
      "definition": "Узнавание предмета на ощупь без зрительного контроля при достаточной первичной чувствительности и возможности исследовать предмет рукой."
    },
    "EN": {
      "term": "Stereognosis",
      "definition": "Recognising an object by touch without vision, given adequate primary sensation and the ability to explore it by hand."
    },
    "KZ": {
      "term": "Стереогноз",
      "definition": "Бастапқы сезімталдық жеткілікті болып, затты қолмен зерттеу мүмкін болса, оны көрмей сипап тану қабілеті."
    }
  },
  {
    "anchor": "nociception",
    "RU": {
      "term": "Ноцицептор",
      "definition": "Первичное чувствительное окончание, реагирующее на потенциально повреждающие стимулы и передающее информацию о них."
    },
    "EN": {
      "term": "Nociceptor",
      "definition": "A primary sensory ending that responds to potentially damaging stimuli and relays information about them."
    },
    "KZ": {
      "term": "Ноцицептор",
      "definition": "Тінге зақым келтіруі мүмкін әсерге жауап беріп, ол туралы ақпарат жіберетін бастапқы сезімтал жүйке ұшы."
    }
  },
  {
    "anchor": "nociception",
    "RU": {
      "term": "Ноцицептивное волокно Aδ",
      "definition": "Тонкое миелинизированное волокно; ноцицептивные афференты этого типа часто участвуют в раннем резком ощущении после краткого повреждающего стимула."
    },
    "EN": {
      "term": "Nociceptive Aδ fibre",
      "definition": "A thin myelinated fibre; nociceptive afferents of this class often contribute to the early sharp sensation after a brief noxious stimulus."
    },
    "KZ": {
      "term": "Ноцицептивтік Aδ талшығы",
      "definition": "Жіңішке миелинді талшық; осы топтың ноцицептивтік афференттері қысқа зиянды әсерден кейінгі ерте, өткір сезімге жиі қатысады."
    }
  },
  {
    "anchor": "nociception",
    "RU": {
      "term": "Ноцицептивное волокно C",
      "definition": "Немиелинизированное медленно проводящее волокно; его ноцицептивные разновидности часто вносят вклад в более позднюю жгучую или ноющую боль."
    },
    "EN": {
      "term": "Nociceptive C fibre",
      "definition": "A slowly conducting unmyelinated fibre; nociceptive members of this class often contribute to later burning or aching pain."
    },
    "KZ": {
      "term": "Ноцицептивтік C талшығы",
      "definition": "Баяу өткізетін миелинсіз талшық; осы топтың ноцицептивтік түрлері кешірек сезілетін күйдіріп не сыздап ауырсынуға жиі үлес қосады."
    }
  },
  {
    "anchor": "nociception",
    "RU": {
      "term": "Боль",
      "definition": "Неприятное сенсорное и эмоциональное переживание, связанное с действительным или возможным повреждением тканей либо напоминающее такое переживание."
    },
    "EN": {
      "term": "Pain",
      "definition": "An unpleasant sensory and emotional experience linked to, or resembling that linked to, actual or possible tissue damage."
    },
    "KZ": {
      "term": "Ауырсыну",
      "definition": "Тіннің нақты не ықтимал зақымдануына байланысты немесе сондай сезімге ұқсайтын жағымсыз сезімдік және эмоциялық күй."
    }
  },
  {
    "anchor": "modulation",
    "RU": {
      "term": "Нисходящая модуляция",
      "definition": "Изменение передачи ноцицептивных сигналов под влиянием команд из головного мозга; эффект может быть тормозным или облегчающим."
    },
    "EN": {
      "term": "Descending modulation",
      "definition": "Changes in nociceptive transmission driven by pathways from the brain; the net effect can be inhibitory or facilitatory."
    },
    "KZ": {
      "term": "Төмен бағытталған модуляция",
      "definition": "Бас миынан келетін жолдар әсерінен ноцицептивтік берілістің өзгеруі; бұл әсер тежегіш немесе күшейткіш болуы мүмкін."
    }
  },
  {
    "anchor": "modulation",
    "RU": {
      "term": "Периакведуктальное серое вещество",
      "definition": "Серое вещество вокруг водопровода среднего мозга, влияющее на ноцицептивную передачу, в том числе через проекции к продолговатому мозгу."
    },
    "EN": {
      "term": "Periaqueductal grey",
      "definition": "Grey matter surrounding the midbrain aqueduct that influences nociceptive transmission, partly via projections to the medulla."
    },
    "KZ": {
      "term": "Су құбыры маңындағы сұр зат",
      "definition": "Ортаңғы ми су құбырын қоршап, соның ішінде сопақша миға баратын проекциялар арқылы ноцицептивтік беріліске ықпал ететін сұр зат."
    }
  },
  {
    "anchor": "modulation",
    "RU": {
      "term": "Ростровентромедиальная область продолговатого мозга",
      "definition": "Стволовая релейная область, из которой нисходящие сигналы могут как подавлять, так и усиливать ноцицептивные ответы."
    },
    "EN": {
      "term": "Rostral ventromedial medulla",
      "definition": "A brainstem relay region whose descending output can either inhibit or facilitate nociceptive responses."
    },
    "KZ": {
      "term": "Сопақша мидың ростровентромедиалдық аймағы",
      "definition": "Төмен бағытталған сигналдары ноцицептивтік жауаптарды тежей де, күшейте де алатын ми бағанының аралық аймағы."
    }
  },
  {
    "anchor": "modulation",
    "RU": {
      "term": "Эндогенные опиоиды",
      "definition": "Пептиды организма, которые активируют опиоидные рецепторы и могут уменьшать ноцицептивную передачу в ряде участков нервной системы."
    },
    "EN": {
      "term": "Endogenous opioids",
      "definition": "Peptides produced by the body that activate opioid receptors and can reduce nociceptive transmission at several sites in the nervous system."
    },
    "KZ": {
      "term": "Эндогендік опиоидтар",
      "definition": "Опиоидтық рецепторларды белсендіретін және жүйке жүйесінің бірқатар аймағында ноцицептивтік берілісті әлсірете алатын ағза пептидтері."
    }
  },
  {
    "anchor": "clinical",
    "RU": {
      "term": "Аллодиния",
      "definition": "Боль в ответ на стимул, который в норме не вызывает боли; сама по себе не определяет причину."
    },
    "EN": {
      "term": "Allodynia",
      "definition": "Pain in response to a stimulus that does not normally hurt; this finding alone does not identify the cause."
    },
    "KZ": {
      "term": "Аллодиния",
      "definition": "Әдетте ауыртпайтын әсерден ауырсыну; бұл белгі өздігінен оның себебін анықтамайды."
    }
  },
  {
    "anchor": "clinical",
    "RU": {
      "term": "Гипералгезия",
      "definition": "Усиленная боль в ответ на стимул, который обычно уже болезнен; это не превращение безболезненного стимула в болезненный."
    },
    "EN": {
      "term": "Hyperalgesia",
      "definition": "Increased pain from a stimulus that normally already hurts; it is not pain from a normally innocuous stimulus."
    },
    "KZ": {
      "term": "Гипералгезия",
      "definition": "Қалыпты жағдайда да ауыртатын әсерден ауырсынудың күшеюі; бұл әдетте ауыртпайтын әсерге ауырсынумен жауап беру емес."
    }
  },
  {
    "anchor": "clinical",
    "RU": {
      "term": "Нейропатическая боль",
      "definition": "Боль вследствие повреждения или заболевания соматосенсорной нервной системы; одно описание жалобы не доказывает такую причину."
    },
    "EN": {
      "term": "Neuropathic pain",
      "definition": "Pain caused by damage or disease of the somatosensory nervous system; symptoms alone do not establish that cause."
    },
    "KZ": {
      "term": "Нейропатиялық ауырсыну",
      "definition": "Соматосенсорлық жүйке жүйесінің зақымдануынан немесе ауруынан туатын ауырсыну; шағымның сипаттамасы ғана оның себебін дәлелдемейді."
    }
  },
  {
    "anchor": "clinical",
    "RU": {
      "term": "Диссоциация чувствительности",
      "definition": "Неодинаковая сохранность разных модальностей: например, боль и температура нарушены, а вибрация сохранена, если затронуты разные пути."
    },
    "EN": {
      "term": "Dissociated sensory loss",
      "definition": "Unequal preservation of sensory modalities, for example loss of pain and temperature with preserved vibration if pathways are differently affected."
    },
    "KZ": {
      "term": "Сезімталдықтың диссоциациясы",
      "definition": "Сезімталдық түрлерінің әркелкі сақталуы: мысалы, жүйке жолдары әртүрлі зақымданса, ауырсыну мен температура сезімі бұзылып, діріл сезімі сақталуы мүмкін."
    }
  }
] as const;

export function applyR14SomatosensoryGlossary(moduleId: number, language: Language, lesson: SectionLesson | undefined): SectionLesson | undefined {
  if (moduleId !== 19 || lesson?.kind !== "glossary") return lesson;
  if (lesson.terms.length !== 2) throw new Error("R14 glossary baseline differs");
  const normalized = (t: string) => t.normalize("NFKC").trim().toLocaleLowerCase();
  const existing = new Set(lesson.terms.map(item => normalized(item.term)));
  const append = m19Terms.map(({anchor, ...translations}, i) => {
    const item = translations[language];
    const key = normalized(item.term);
    if (existing.has(key)) throw new Error("Duplicate R14 term: " + item.term);
    existing.add(key);
    return {id: "r14-m19-term-" + (i + 1), ...item, target: {section: "theory" as const, anchor}};
  });
  return {...lesson, terms: [...lesson.terms, ...append]};
}
