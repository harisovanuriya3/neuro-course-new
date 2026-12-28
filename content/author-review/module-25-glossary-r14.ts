import type { Language, SectionLesson } from "../types";

const m25Terms = [
  {
    "anchor": "synaptic-plasticity",
    "RU": {
      "term": "Долговременная потенциация",
      "definition": "Устойчивое усиление синаптической передачи после определённого паттерна активности."
    },
    "EN": {
      "term": "Long-term potentiation",
      "definition": "Persistent enhancement of synaptic transmission after a particular activity pattern."
    },
    "KZ": {
      "term": "Ұзақ мерзімді потенциация",
      "definition": "Белгілі белсенділік үлгісінен кейін синапстық берілістің ұзақ күшеюі."
    }
  },
  {
    "anchor": "synaptic-plasticity",
    "RU": {
      "term": "Долговременная депрессия",
      "definition": "Продолжительное ослабление синаптической передачи; не обозначает расстройство настроения."
    },
    "EN": {
      "term": "Long-term depression",
      "definition": "Persistent weakening of synaptic transmission; not a mood disorder."
    },
    "KZ": {
      "term": "Ұзақ мерзімді депрессия",
      "definition": "Синапстық берілістің ұзақ әлсіреуі; көңіл күй бұзылысы емес."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Синаптическое масштабирование",
      "definition": "Согласованная перестройка силы входов, способствующая стабилизации активности нейрона."
    },
    "EN": {
      "term": "Synaptic scaling",
      "definition": "Coordinated adjustment of input strengths that helps stabilize neuronal activity."
    },
    "KZ": {
      "term": "Синапстық масштабтау",
      "definition": "Нейрон белсенділігін тұрақтандыруға көмектесетін кірістер күшінің үйлесімді өзгеруі."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Гомеостатическая пластичность",
      "definition": "Изменения, противодействующие длительному отклонению активности сети."
    },
    "EN": {
      "term": "Homeostatic plasticity",
      "definition": "Changes counteracting prolonged deviations in network activity."
    },
    "KZ": {
      "term": "Гомеостаздық пластикалылық",
      "definition": "Желі белсенділігінің ұзақ ауытқуына қарсы бағытталған өзгерістер."
    }
  },
  {
    "anchor": "synaptic-plasticity",
    "RU": {
      "term": "Хеббовская пластичность",
      "definition": "Изменение связей в зависимости от совместной активности связанных нейронов."
    },
    "EN": {
      "term": "Hebbian plasticity",
      "definition": "Connection changes depending on joint activity of connected neurons."
    },
    "KZ": {
      "term": "Хеббтік пластикалылық",
      "definition": "Байланысқан нейрондардың бірлескен белсенділігіне тәуелді байланыс өзгерістері."
    }
  },
  {
    "anchor": "synaptic-plasticity",
    "RU": {
      "term": "Метапластичность",
      "definition": "Изменение способности синапса к последующей пластической перестройке."
    },
    "EN": {
      "term": "Metaplasticity",
      "definition": "A change in a synapse’s capacity for subsequent plastic change."
    },
    "KZ": {
      "term": "Метапластикалылық",
      "definition": "Синапстың кейінгі пластикалық өзгеріске қабілетінің өзгеруі."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Структурная пластичность",
      "definition": "Изменение строения нейронных отростков или контактов."
    },
    "EN": {
      "term": "Structural plasticity",
      "definition": "Changes in the structure of neuronal processes or contacts."
    },
    "KZ": {
      "term": "Құрылымдық пластикалылық",
      "definition": "Нейрон өсінділері немесе түйіспелері құрылысының өзгеруі."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Дендритный шипик",
      "definition": "Небольшой выступ дендрита, часто несущий возбуждающий синапс."
    },
    "EN": {
      "term": "Dendritic spine",
      "definition": "A small dendritic protrusion often bearing an excitatory synapse."
    },
    "KZ": {
      "term": "Дендриттік тікенек",
      "definition": "Көбіне қоздырушы синапсы бар шағын дендрит өсіндісі."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Стабилизация шипиков",
      "definition": "Сохранение части образовавшихся шипиков во времени."
    },
    "EN": {
      "term": "Spine stabilization",
      "definition": "Persistence of a subset of newly formed spines over time."
    },
    "KZ": {
      "term": "Тікенектердің тұрақтануы",
      "definition": "Жаңадан түзілген тікенектердің бір бөлігінің уақыт өте сақталуы."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Элиминация синапсов",
      "definition": "Удаление отдельных контактов при перестройке сети; не обязательно гибель нейронов."
    },
    "EN": {
      "term": "Synapse elimination",
      "definition": "Removal of individual contacts during network remodeling, not necessarily neuronal death."
    },
    "KZ": {
      "term": "Синапстардың жойылуы",
      "definition": "Желі қайта құрылғанда жеке түйіспелердің жойылуы; нейрон өлімі міндетті емес."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Синаптогенез",
      "definition": "Образование новых синаптических контактов."
    },
    "EN": {
      "term": "Synaptogenesis",
      "definition": "Formation of new synaptic contacts."
    },
    "KZ": {
      "term": "Синапс түзілуі",
      "definition": "Жаңа синапстық түйіспелердің түзілуі."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Аксональный спраутинг",
      "definition": "Образование новых ответвлений аксона; полезность зависит от их связей."
    },
    "EN": {
      "term": "Axonal sprouting",
      "definition": "Formation of new axonal branches; usefulness depends on their connections."
    },
    "KZ": {
      "term": "Аксонның бүршіктенуі",
      "definition": "Аксонның жаңа тармақтарының түзілуі; пайдасы олардың байланыстарына тәуелді."
    }
  },
  {
    "anchor": "injury",
    "RU": {
      "term": "Деафферентация",
      "definition": "Утрата или уменьшение входящих нервных сигналов к структуре."
    },
    "EN": {
      "term": "Deafferentation",
      "definition": "Loss or reduction of neural inputs to a structure."
    },
    "KZ": {
      "term": "Деафферентация",
      "definition": "Құрылымға келетін жүйкелік сигналдардың жоғалуы немесе азаюы."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Реиннервация",
      "definition": "Восстановление нервных связей с ранее денервированной мишенью."
    },
    "EN": {
      "term": "Reinnervation",
      "definition": "Restoration of neural connections to a previously denervated target."
    },
    "KZ": {
      "term": "Қайта жүйкелену",
      "definition": "Бұрын жүйкеленуінен айырылған нысанамен жүйкелік байланыстардың қалпына келуі."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Корковая реорганизация",
      "definition": "Изменение распределения функций или ответов в корковых сетях."
    },
    "EN": {
      "term": "Cortical reorganization",
      "definition": "Changes in the distribution of functions or responses across cortical networks."
    },
    "KZ": {
      "term": "Қыртыстың қайта ұйымдасуы",
      "definition": "Қыртыстық желілердегі қызметтер не жауаптар таралуының өзгеруі."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Снятие функционального маскирования",
      "definition": "Проявление ранее слабых связей без обязательного образования новых аксонов."
    },
    "EN": {
      "term": "Unmasking",
      "definition": "Expression of previously weak connections without necessarily forming new axons."
    },
    "KZ": {
      "term": "Функциялық бүркемеленудің жойылуы",
      "definition": "Жаңа аксондар міндетті түрде түзілмей, бұрын әлсіз байланыстардың көрінуі."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Внутренняя возбудимость",
      "definition": "Способность нейрона генерировать импульсы, обусловленная его мембранными свойствами."
    },
    "EN": {
      "term": "Intrinsic excitability",
      "definition": "A neuron’s propensity to fire determined by its membrane properties."
    },
    "KZ": {
      "term": "Ішкі қозғыштық",
      "definition": "Мембрана қасиеттеріне байланысты нейронның импульс тудыру бейімділігі."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Баланс возбуждения и торможения",
      "definition": "Функциональное соотношение возбуждающих и тормозных влияний, а не фиксированное число."
    },
    "EN": {
      "term": "Excitation–inhibition balance",
      "definition": "The functional relation between excitatory and inhibitory influences, not a fixed number."
    },
    "KZ": {
      "term": "Қозу мен тежелу теңгерімі",
      "definition": "Қоздырушы және тежеуші әсерлердің функциялық арақатынасы; тұрақты сан емес."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Растормаживание",
      "definition": "Уменьшение тормозного влияния на нейрон или сеть."
    },
    "EN": {
      "term": "Disinhibition",
      "definition": "Reduction of inhibitory influence on a neuron or network."
    },
    "KZ": {
      "term": "Тежелуден босау",
      "definition": "Нейронға не желіге тежеуші әсердің азаюы."
    }
  },
  {
    "anchor": "cerebral-homeostasis",
    "RU": {
      "term": "Церебральное перфузионное давление",
      "definition": "Разность, приближённо равная среднему артериальному минус внутричерепное давление при обычных условиях венозного оттока; это градиент, а не измерение кровотока."
    },
    "EN": {
      "term": "Cerebral perfusion pressure",
      "definition": "A pressure gradient approximated by mean arterial pressure minus intracranial pressure under usual venous drainage conditions; it is not a blood-flow measurement."
    },
    "KZ": {
      "term": "Мидың перфузиялық қысымы",
      "definition": "Веналық қанның ағуы қалыпты жағдайда орташа артериялық қысымнан бассүйекішілік қысымды шегеру арқылы жуықталатын градиент; ол қан ағынының өлшемі емес."
    }
  },
  {
    "anchor": "injury",
    "RU": {
      "term": "Диашиз",
      "definition": "Снижение функции удалённой связанной области после очагового повреждения."
    },
    "EN": {
      "term": "Diaschisis",
      "definition": "Reduced function in a connected remote region after a focal lesion."
    },
    "KZ": {
      "term": "Диашиз",
      "definition": "Ошақтық зақымнан кейін байланысқан қашық аймақ қызметінің төмендеуі."
    }
  },
  {
    "anchor": "injury",
    "RU": {
      "term": "Эксайтотоксичность",
      "definition": "Повреждение клеток при чрезмерной активации возбуждающих механизмов."
    },
    "EN": {
      "term": "Excitotoxicity",
      "definition": "Cell injury associated with excessive activation of excitatory mechanisms."
    },
    "KZ": {
      "term": "Эксайтоуыттылық",
      "definition": "Қоздырушы механизмдердің шамадан тыс белсенуіне байланысты жасуша зақымы."
    }
  },
  {
    "anchor": "demyelination",
    "RU": {
      "term": "Демиелинизация",
      "definition": "Утрата миелина, способная замедлить или блокировать проведение."
    },
    "EN": {
      "term": "Demyelination",
      "definition": "Myelin loss that can slow or block conduction."
    },
    "KZ": {
      "term": "Демиелиндену",
      "definition": "Өткізуді баяулатуы не бөгеуі мүмкін миелиннің жоғалуы."
    }
  },
  {
    "anchor": "demyelination",
    "RU": {
      "term": "Ремиелинизация",
      "definition": "Образование новых миелиновых оболочек вокруг сохранившихся аксонов."
    },
    "EN": {
      "term": "Remyelination",
      "definition": "Formation of new myelin sheaths around surviving axons."
    },
    "KZ": {
      "term": "Қайта миелиндену",
      "definition": "Сақталған аксондар айналасында жаңа миелин қабықтарының түзілуі."
    }
  },
  {
    "anchor": "demyelination",
    "RU": {
      "term": "Блок проведения",
      "definition": "Неспособность импульса пройти участок нервного волокна."
    },
    "EN": {
      "term": "Conduction block",
      "definition": "Failure of an impulse to traverse a segment of a nerve fiber."
    },
    "KZ": {
      "term": "Өткізу бөгелісі",
      "definition": "Импульстің жүйке талшығының бір бөлігінен өте алмауы."
    }
  },
  {
    "anchor": "injury",
    "RU": {
      "term": "Валлеровская дегенерация",
      "definition": "Распад дистальной части аксона после отделения от тела нейрона."
    },
    "EN": {
      "term": "Wallerian degeneration",
      "definition": "Degeneration of the distal axon after separation from the cell body."
    },
    "KZ": {
      "term": "Валлерлік дегенерация",
      "definition": "Жасуша денесінен ажырағаннан кейін аксонның дисталдық бөлігінің ыдырауы."
    }
  },
  {
    "anchor": "injury",
    "RU": {
      "term": "Реактивный астроглиоз",
      "definition": "Изменение состояния астроцитов при повреждении, с контекстно-зависимыми последствиями."
    },
    "EN": {
      "term": "Reactive astrogliosis",
      "definition": "Changes in astrocyte state after injury, with context-dependent consequences."
    },
    "KZ": {
      "term": "Реактивті астроглиоз",
      "definition": "Зақымнан кейін астроцит күйінің өзгеруі; салдары жағдайға тәуелді."
    }
  },
  {
    "anchor": "injury",
    "RU": {
      "term": "Нейровоспаление",
      "definition": "Иммунные реакции в нервной ткани, способные защищать или повреждать её."
    },
    "EN": {
      "term": "Neuroinflammation",
      "definition": "Immune responses in neural tissue that may protect or damage it."
    },
    "KZ": {
      "term": "Нейроқабыну",
      "definition": "Жүйке тінін қорғауы да, зақымдауы да мүмкін иммундық жауаптар."
    }
  },
  {
    "anchor": "homeostatic-plasticity",
    "RU": {
      "term": "Нейрогенез",
      "definition": "Образование новых нейронов; не синоним любого обучения или восстановления."
    },
    "EN": {
      "term": "Neurogenesis",
      "definition": "Formation of new neurons, not a synonym for all learning or recovery."
    },
    "KZ": {
      "term": "Нейрогенез",
      "definition": "Жаңа нейрондардың түзілуі; кез келген үйрену не қалпына келудің баламасы емес."
    }
  },
  {
    "anchor": "cerebral-homeostasis",
    "RU": {
      "term": "Нейроваскулярное сопряжение",
      "definition": "Локальная перестройка кровотока в ответ на активность нейронных сетей при участии клеток нейроваскулярной единицы."
    },
    "EN": {
      "term": "Neurovascular coupling",
      "definition": "Local adjustment of blood flow in response to neural activity, mediated by cells of the neurovascular unit."
    },
    "KZ": {
      "term": "Нейроваскулярлық байланысу",
      "definition": "Нейроваскулярлық бірлік жасушаларының қатысуымен нейрондық желі белсенділігіне жауап ретінде жергілікті қан ағынының өзгеруі."
    }
  },
  {
    "anchor": "clinical-limits",
    "RU": {
      "term": "Дезадаптивная пластичность",
      "definition": "Перестройка нервной системы, ухудшающая функцию в данном контексте."
    },
    "EN": {
      "term": "Maladaptive plasticity",
      "definition": "Neural remodeling that worsens function in a given context."
    },
    "KZ": {
      "term": "Бейімделуге қолайсыз пластикалылық",
      "definition": "Белгілі жағдайда қызметті нашарлататын жүйкелік қайта құрылу."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Зависимая от использования перестройка",
      "definition": "Изменение сети в связи с повторным её вовлечением в деятельность."
    },
    "EN": {
      "term": "Use-dependent remodeling",
      "definition": "Network change associated with its repeated recruitment during activity."
    },
    "KZ": {
      "term": "Қолдануға тәуелді қайта құрылу",
      "definition": "Желінің әрекетке қайта-қайта қатысуына байланысты өзгеруі."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Моторное обучение",
      "definition": "Приобретение относительно устойчивых изменений способности выполнять двигательное задание."
    },
    "EN": {
      "term": "Motor learning",
      "definition": "Acquisition of relatively lasting changes in the capacity to perform a motor task."
    },
    "KZ": {
      "term": "Қимылдық үйрену",
      "definition": "Қимыл тапсырмасын орындау қабілетінде салыстырмалы тұрақты өзгерістердің қалыптасуы."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Удержание навыка",
      "definition": "Сохранение приобретённого улучшения после перерыва в тренировке."
    },
    "EN": {
      "term": "Skill retention",
      "definition": "Persistence of acquired improvement after a break in practice."
    },
    "KZ": {
      "term": "Дағдының сақталуы",
      "definition": "Жаттығу үзілісінен кейін игерілген жақсарудың сақталуы."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Перенос навыка",
      "definition": "Изменение выполнения нового задания вследствие обучения другому."
    },
    "EN": {
      "term": "Skill transfer",
      "definition": "Change in performance on a new task following learning of another task."
    },
    "KZ": {
      "term": "Дағдының тасымалдануы",
      "definition": "Басқа тапсырманы үйренгеннен кейін жаңа тапсырманың орындалуының өзгеруі."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Консолидация навыка",
      "definition": "Стабилизация приобретённого навыка после практики."
    },
    "EN": {
      "term": "Skill consolidation",
      "definition": "Stabilization of an acquired skill after practice."
    },
    "KZ": {
      "term": "Дағдының бекінуі",
      "definition": "Жаттығудан кейін игерілген дағдының тұрақтануы."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Интерференция обучения",
      "definition": "Влияние одного обучения, мешающее приобретению или сохранению другого."
    },
    "EN": {
      "term": "Learning interference",
      "definition": "One learning experience disrupting acquisition or retention of another."
    },
    "KZ": {
      "term": "Үйрену интерференциясы",
      "definition": "Бір үйрену тәжірибесінің басқа дағдыны игеруге не сақтауға кедергі келтіруі."
    }
  },
  {
    "anchor": "cerebral-homeostasis",
    "RU": {
      "term": "Гематоэнцефалический барьер",
      "definition": "Селективная граница между кровью и тканью мозга, которую формируют эндотелиальные клетки с плотными контактами при участии окружающих клеток."
    },
    "EN": {
      "term": "Blood–brain barrier",
      "definition": "A selective boundary between the blood and brain tissue formed by tightly joined endothelial cells with support from surrounding cells."
    },
    "KZ": {
      "term": "Гематоэнцефалдық бөгет",
      "definition": "Тығыз түйіскен эндотелий жасушалары айналасындағы жасушалардың қолдауымен түзетін қан мен ми тіні арасындағы таңдамалы бөгет."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Компромисс скорости и точности",
      "definition": "Изменение точности при изменении скорости выполнения, требующее совместной оценки."
    },
    "EN": {
      "term": "Speed–accuracy trade-off",
      "definition": "Accuracy changes with execution speed, requiring both to be assessed together."
    },
    "KZ": {
      "term": "Жылдамдық пен дәлдік арақатынасы",
      "definition": "Орындау жылдамдығымен бірге дәлдіктің өзгеруі; екеуін қатар бағалау қажет."
    }
  },
  {
    "anchor": "cerebral-homeostasis",
    "RU": {
      "term": "Спинномозговая жидкость",
      "definition": "Жидкость желудочков и субарахноидального пространства, преимущественно секретируемая сосудистыми сплетениями; обеспечивает, среди прочего, механическую защиту мозга."
    },
    "EN": {
      "term": "Cerebrospinal fluid",
      "definition": "Fluid of the ventricles and subarachnoid space, predominantly secreted by the choroid plexuses; among its roles is mechanical protection of the brain."
    },
    "KZ": {
      "term": "Ми-жұлын сұйықтығы",
      "definition": "Көбіне тамырлы өрімдер бөлетін, қарыншалар мен торлы қабық асты кеңістігіндегі сұйықтық; қызметінің бірі — миды механикалық қорғау."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Эффект повторного тестирования",
      "definition": "Изменение результата из-за знакомства с тестом, а не обязательно восстановления."
    },
    "EN": {
      "term": "Retest effect",
      "definition": "A result change due to familiarity with the test, not necessarily recovery."
    },
    "KZ": {
      "term": "Қайта тестілеу әсері",
      "definition": "Тестке таныстықтан нәтиженің өзгеруі; қалпына келу міндетті емес."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Спонтанное восстановление",
      "definition": "Улучшение со временем, не позволяющее само по себе приписать эффект тренировке."
    },
    "EN": {
      "term": "Spontaneous recovery",
      "definition": "Improvement over time that alone cannot be attributed to training."
    },
    "KZ": {
      "term": "Өздігінен қалпына келу",
      "definition": "Уақыт өте жақсару; оны өздігінен жаттығу әсеріне жатқызуға болмайды."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Кинематическая оценка",
      "definition": "Измерение траектории, скорости или координации движения для анализа способа выполнения."
    },
    "EN": {
      "term": "Kinematic assessment",
      "definition": "Measurement of trajectory, speed, or coordination to analyze how movement is performed."
    },
    "KZ": {
      "term": "Кинематикалық бағалау",
      "definition": "Қимылдың қалай орындалатынын талдау үшін траекториясын, жылдамдығын не үйлесімін өлшеу."
    }
  },
  {
    "anchor": "cerebral-homeostasis",
    "RU": {
      "term": "Принцип Монро–Келли",
      "definition": "В закрытом черепе прирост объёма одного компонента при ограниченной компенсации другими повышает внутричерепное давление."
    },
    "EN": {
      "term": "Monro–Kellie principle",
      "definition": "Within an intact closed skull, expansion of one component raises intracranial pressure when other components cannot compensate sufficiently."
    },
    "KZ": {
      "term": "Монро–Келли қағидасы",
      "definition": "Тұйық бассүйекте бір құрамдастың көлемі артқанда өзгелері оны жеткілікті өтей алмаса, бассүйекішілік қысым жоғарылайды."
    }
  },
  {
    "anchor": "recovery",
    "RU": {
      "term": "Обратная связь о результате",
      "definition": "Информация об успешности задания, отличная от информации о способе движения."
    },
    "EN": {
      "term": "Knowledge of results",
      "definition": "Information about task success, distinct from information about movement execution."
    },
    "KZ": {
      "term": "Нәтиже туралы кері байланыс",
      "definition": "Қимыл тәсілі туралы ақпараттан бөлек, тапсырма жетістігі туралы ақпарат."
    }
  }
] as const;

export function applyR14InjuryRecoveryGlossary(moduleId: number, language: Language, lesson: SectionLesson | undefined): SectionLesson | undefined {
  if (moduleId !== 25 || lesson?.kind !== "glossary") return lesson;
  if (lesson.terms.length !== 5) throw new Error("R14 glossary baseline differs");
  const normalized = (t: string) => t.normalize("NFKC").trim().toLocaleLowerCase();
  const existing = new Set(lesson.terms.map(item => normalized(item.term)));
  const append = m25Terms.map(({anchor, ...translations}, i) => {
    const item = translations[language];
    const key = normalized(item.term);
    if (existing.has(key)) throw new Error("Duplicate R14 term: " + item.term);
    existing.add(key);
    return {id: "r14-m25-term-" + (i + 1), ...item, target: {section: "theory" as const, anchor}};
  });
  return {...lesson, terms: [...lesson.terms, ...append]};
}
