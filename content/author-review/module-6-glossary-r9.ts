import type { Language, SectionLesson } from "../types";

const m6Terms = [
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Возбуждающий постсинаптический потенциал (ВПСП)",
      "definition": "Градуированное изменение напряжения после синаптического входа, которое повышает вероятность генерации импульса."
    },
    "EN": {
      "term": "Excitatory postsynaptic potential (EPSP)",
      "definition": "A graded voltage response to synaptic input that increases the probability of a spike."
    },
    "KZ": {
      "term": "Қоздырушы постсинапстық потенциал (ҚПСП)",
      "definition": "Синапстық кірістен кейінгі, импульс туындау ықтималдығын арттыратын градуалды кернеу өзгерісі."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Тормозный постсинаптический потенциал (ТПСП)",
      "definition": "Постсинаптический ответ, снижающий вероятность импульса. Торможение не обязательно сопровождается заметной гиперполяризацией."
    },
    "EN": {
      "term": "Inhibitory postsynaptic potential (IPSP)",
      "definition": "A postsynaptic voltage response associated with reduced firing probability; inhibition need not visibly hyperpolarize the cell."
    },
    "KZ": {
      "term": "Тежеуші постсинапстық потенциал (ТПСП)",
      "definition": "Импульс туындау ықтималдығын төмендететін постсинапстық кернеу жауабы. Тежелу айқын гиперполяризациясыз да жүруі мүмкін."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Постсинаптический ток",
      "definition": "Перенос электрического заряда через постсинаптическую мембрану, вызванный синаптической активацией. Ток и вызванное им напряжение измеряют раздельно."
    },
    "EN": {
      "term": "Postsynaptic current",
      "definition": "Charge flow through a postsynaptic membrane caused by synaptic activation. It is distinct from the resulting voltage change."
    },
    "KZ": {
      "term": "Постсинапстық ток",
      "definition": "Синапс белсенгенде постсинапстық мембрана арқылы электр зарядының өтуі. Бұл токты оның әсерінен туған кернеу өзгерісінен ажыратады."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Реверсивный потенциал",
      "definition": "Напряжение, при котором суммарный ток через рассматриваемые открытые каналы равен нулю и меняет знак по разные стороны этой точки."
    },
    "EN": {
      "term": "Reversal potential",
      "definition": "The voltage at which the net current through the channels of interest is zero and changes sign across that voltage."
    },
    "KZ": {
      "term": "Токтың кері айналу потенциалы",
      "definition": "Қарастырылған ашық арналар арқылы өтетін қорытқы ток нөлге тең болып, осы кернеудің екі жағында бағытын өзгертетін мән."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Движущая сила ионного тока",
      "definition": "Разность мембранного напряжения и потенциала реверсии. При заданной проводимости она определяет знак и величину тока."
    },
    "EN": {
      "term": "Ionic driving force",
      "definition": "The difference between membrane voltage and reversal potential. At fixed conductance it determines the polarity and magnitude of current."
    },
    "KZ": {
      "term": "Иондық токтың қозғаушы күші",
      "definition": "Мембрана кернеуі мен токтың кері айналу потенциалының айырмасы. Өткізгіштік тұрақты болса, токтың бағыты мен шамасын анықтайды."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Синаптическая проводимость",
      "definition": "Мера того, насколько легко заряд проходит через активированные синаптические каналы. При фиксированном напряжении больший её прирост даёт больший ток, если движущая сила ненулевая."
    },
    "EN": {
      "term": "Synaptic conductance",
      "definition": "A measure of how readily charge crosses activated synaptic channels. At fixed voltage and nonzero driving force, increasing it increases current magnitude."
    },
    "KZ": {
      "term": "Синапстық өткізгіштік",
      "definition": "Зарядтың белсенген синапстық арналардан қаншалықты оңай өтетінін сипаттайтын шама. Кернеу тұрақты және қозғаушы күш нөл емес болса, өткізгіштік өскенде ток шамасы артады."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Входное сопротивление",
      "definition": "Отношение малого изменения установившегося напряжения к вызвавшему его малому току. При меньшем сопротивлении такой же ток вызывает меньший сдвиг напряжения."
    },
    "EN": {
      "term": "Input resistance",
      "definition": "A small steady voltage change divided by the small test current that produced it. Lower resistance gives a smaller response to the same current."
    },
    "KZ": {
      "term": "Кіріс кедергісі",
      "definition": "Орныққан кернеудің шағын өзгерісінің оны тудырған шағын токқа қатынасы. Кедергі төмен болса, бірдей ток кернеуді азырақ өзгертеді."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Гиперполяризующее торможение",
      "definition": "Ингибирующее влияние, сопровождаемое смещением мембранного напряжения в более отрицательную сторону и обычно дальше от порога."
    },
    "EN": {
      "term": "Hyperpolarizing inhibition",
      "definition": "Inhibition accompanied by a shift of membrane voltage to a more negative level, usually farther from spike threshold."
    },
    "KZ": {
      "term": "Гиперполяризациялық тежелу",
      "definition": "Мембрана кернеуі теріс жаққа ығысып, әдетте импульс табалдырығынан алыстайтын тежеуші әсер."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Деполяризующее торможение",
      "definition": "Синаптическое влияние, при котором напряжение становится менее отрицательным, но вероятность импульса падает, например из-за шунтирования."
    },
    "EN": {
      "term": "Depolarizing inhibition",
      "definition": "A synaptic influence that makes voltage less negative yet reduces spiking, for example by shunting coincident excitation."
    },
    "KZ": {
      "term": "Деполяризациялық тежелу",
      "definition": "Кернеу азырақ теріс болғанымен, импульс ықтималдығы төмендейтін синапстық әсер; мысалы, қатар келген қозу шунтталуы мүмкін."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Рецептор ГАМК-A",
      "definition": "Ионотропный рецептор ГАМК; открывает анионный канал. Знак и функция ответа зависят от градиентов и мембранного напряжения."
    },
    "EN": {
      "term": "GABA-A receptor",
      "definition": "An ionotropic GABA receptor that opens an anion channel. The polarity and function of its response depend on ionic gradients and membrane voltage."
    },
    "KZ": {
      "term": "ГАМҚ-A рецепторы",
      "definition": "Анион арнасын ашатын ГАМҚ-ның ионотропты рецепторы. Жауап бағыты мен қызметі ион градиенттеріне және мембрана кернеуіне тәуелді."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Рецептор ГАМК-B",
      "definition": "Метаботропный рецептор ГАМК, действующий через G-белки; его эффекты развиваются медленнее и могут менять K⁺-проводимость или вход Ca²⁺."
    },
    "EN": {
      "term": "GABA-B receptor",
      "definition": "A metabotropic GABA receptor acting via G proteins. Its slower effects can alter K⁺ conductance or Ca²⁺ entry."
    },
    "KZ": {
      "term": "ГАМҚ-B рецепторы",
      "definition": "G-ақуыздары арқылы әсер ететін ГАМҚ-ның метаботропты рецепторы. Оның баяуырақ әсері K⁺ өткізгіштігін немесе Ca²⁺ кірісін өзгерте алады."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Глициновый рецептор",
      "definition": "Управляемый глицином анионный канал, участвующий в быстрой синаптической передаче, особенно в спинном мозге и стволе."
    },
    "EN": {
      "term": "Glycine receptor",
      "definition": "A glycine-gated anion channel involved in fast synaptic signaling, particularly in the spinal cord and brainstem."
    },
    "KZ": {
      "term": "Глицин рецепторы",
      "definition": "Глицин әсерінен ашылатын анион арнасы; әсіресе жұлын мен ми бағанындағы жылдам синапстық берілуге қатысады."
    }
  },
  {
    "anchor": "postsynaptic-currents",
    "RU": {
      "term": "Хлоридный градиент",
      "definition": "Различие концентраций Cl⁻ по сторонам мембраны. Вместе с напряжением оно задаёт направление хлоридного тока."
    },
    "EN": {
      "term": "Chloride gradient",
      "definition": "The difference in Cl⁻ concentration across the membrane. Together with voltage it sets the direction of chloride current."
    },
    "KZ": {
      "term": "Хлорид градиенті",
      "definition": "Мембрананың екі жағындағы Cl⁻ концентрациясының айырмасы. Ол кернеумен бірге хлорид тогының бағытын анықтайды."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Временная суммация",
      "definition": "Наложение ответов одного входа, когда новый ответ возникает до затухания предыдущего."
    },
    "EN": {
      "term": "Temporal summation",
      "definition": "Overlap of responses at one input when a new response begins before the previous one decays."
    },
    "KZ": {
      "term": "Уақыттық суммация",
      "definition": "Бір кірістегі алдыңғы жауап бәсеңдеп үлгермей, жаңа жауаптың басталуынан туындайтын қабаттасу."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Пространственная суммация",
      "definition": "Совместное влияние одновременно или почти одновременно активных синапсов, расположенных в разных участках клетки."
    },
    "EN": {
      "term": "Spatial summation",
      "definition": "The combined influence of concurrently or nearly concurrently active synapses at different locations on a cell."
    },
    "KZ": {
      "term": "Кеңістіктік суммация",
      "definition": "Жасушаның әртүрлі аймақтарындағы бір мезгілде немесе уақыт жағынан жақын белсенген синапстардың бірлескен әсері."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Мембранная постоянная времени",
      "definition": "В простой пассивной модели произведение сопротивления и ёмкости, задающее масштаб нарастания и затухания напряжения."
    },
    "EN": {
      "term": "Membrane time constant",
      "definition": "In a simple passive model, resistance times capacitance; it sets the timescale of voltage rise and decay."
    },
    "KZ": {
      "term": "Мембрананың уақыт тұрақтысы",
      "definition": "Қарапайым пассивті модельде кернеудің өсуі мен бәсеңдеуінің уақыт ауқымын анықтайтын кедергі мен сыйымдылық көбейтіндісі."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Межимпульсный интервал",
      "definition": "Время между последовательными потенциалами действия. Если интервал мал относительно затухания ответа, наложение вероятнее."
    },
    "EN": {
      "term": "Interspike interval",
      "definition": "The time between consecutive spikes. Overlap is more likely when the interval is short relative to response decay."
    },
    "KZ": {
      "term": "Импульстер аралығы",
      "definition": "Кезекті әрекет потенциалдарының арасындағы уақыт. Бұл аралық жауаптың бәсеңдеу уақытына қарағанда қысқа болса, жауаптар оңай қабаттасады."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Мембранная ёмкость",
      "definition": "Способность мембраны накапливать заряд при изменении напряжения. При одинаковом токе ёмкость замедляет изменение напряжения."
    },
    "EN": {
      "term": "Membrane capacitance",
      "definition": "The membrane's capacity to store charge as voltage changes. Greater capacitance slows a voltage change for the same current."
    },
    "KZ": {
      "term": "Мембраналық сыйымдылық",
      "definition": "Кернеу өзгергенде мембрананың заряд жинау қабілеті. Бірдей ток кезінде сыйымдылық үлкен болса, кернеу баяу өзгереді."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Дендритное затухание",
      "definition": "Уменьшение пассивно распространяющегося напряжения по мере удаления от места входа. Активные каналы могут изменить эту закономерность."
    },
    "EN": {
      "term": "Dendritic attenuation",
      "definition": "The decline in a passively spreading voltage with distance from its input site. Active channels can modify this pattern."
    },
    "KZ": {
      "term": "Дендрит бойымен бәсеңдеу",
      "definition": "Кіріс орнынан алыстаған сайын пассивті таралатын кернеудің азаюы. Белсенді арналар бұл заңдылықты өзгерте алады."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Дистальный синаптический вход",
      "definition": "Вход вдали от сомы и зоны генерации импульса. Его вклад зависит от затухания, местных каналов и совместной активности."
    },
    "EN": {
      "term": "Distal synaptic input",
      "definition": "An input far from the soma and spike-initiation zone. Its impact depends on attenuation, local channels and co-active inputs."
    },
    "KZ": {
      "term": "Алыс синапстық кіріс",
      "definition": "Жасуша денесі мен импульс түзілу аймағынан алыстағы кіріс. Әсері бәсеңдеуге, жергілікті арналарға және қатар белсенген кірістерге тәуелді."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Проксимальный синаптический вход",
      "definition": "Вход на соме или относительно близком дендрите. Короткий путь часто уменьшает пассивное затухание, но не задаёт эффект сам по себе."
    },
    "EN": {
      "term": "Proximal synaptic input",
      "definition": "Input at or near the soma. A shorter path often limits passive attenuation but does not determine the effect by itself."
    },
    "KZ": {
      "term": "Жақын синапстық кіріс",
      "definition": "Жасуша денесінде не оған жақын дендритте орналасқан кіріс. Қысқа жол пассивті бәсеңдеуді жиі азайтады, бірақ әсерді жалғыз өзі анықтамайды."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Активный дендрит",
      "definition": "Дендрит, в котором управляемые напряжением каналы могут усилить, ослабить или изменить форму входного сигнала."
    },
    "EN": {
      "term": "Active dendrite",
      "definition": "A dendrite in which voltage-sensitive channels can amplify, attenuate or reshape an input signal."
    },
    "KZ": {
      "term": "Белсенді дендрит",
      "definition": "Кернеуге сезімтал арналары кіріс сигналын күшейте, әлсірете немесе пішінін өзгерте алатын дендрит."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Нелинейная интеграция",
      "definition": "Случай, когда совместный ответ не равен сумме ответов, измеренных по отдельности, например из-за шунта или открытия активных каналов."
    },
    "EN": {
      "term": "Nonlinear integration",
      "definition": "A joint response that differs from the sum of responses measured separately, for example because of shunting or active channels."
    },
    "KZ": {
      "term": "Сызықтық емес біріктіру",
      "definition": "Бірлескен жауап жеке өлшенген жауаптардың қосындысына тең болмайтын жағдай; мысалы, шунтталу немесе белсенді арналардың ашылуы салдарынан."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Синхронность входов",
      "definition": "Степень совпадения входных событий во времени. Синхронные и разнесённые во времени входы могут давать разный результат при одинаковом среднем числе событий."
    },
    "EN": {
      "term": "Input synchrony",
      "definition": "The degree of temporal coincidence among inputs. Synchronous and dispersed inputs may produce different output at the same mean event count."
    },
    "KZ": {
      "term": "Кірістер синхрондылығы",
      "definition": "Кіріс оқиғаларының уақыт бойынша сәйкес келу дәрежесі. Оқиғалардың орташа саны бірдей болса да, синхронды және уақытқа шашыраған кірістердің әсері өзгеше болуы мүмкін."
    }
  },
  {
    "anchor": "learning-goals",
    "RU": {
      "term": "Начальный сегмент аксона",
      "definition": "Специализированный участок аксона около сомы, часто служащий основным местом запуска потенциала действия."
    },
    "EN": {
      "term": "Axon initial segment",
      "definition": "A specialized axonal region near the soma that is often the principal site of action-potential initiation."
    },
    "KZ": {
      "term": "Аксонның бастапқы сегменті",
      "definition": "Жасуша денесіне жақын маманданған аксон аймағы; әрекет потенциалы көбіне осы жерде басталады."
    }
  },
  {
    "anchor": "learning-goals",
    "RU": {
      "term": "Порог генерации импульса",
      "definition": "Условие запуска регенеративного потенциала действия. Порог зависит от доступности каналов и предшествующей активности."
    },
    "EN": {
      "term": "Spike threshold",
      "definition": "The condition for initiating a regenerative action potential. Threshold depends on channel availability and prior activity."
    },
    "KZ": {
      "term": "Импульс табалдырығы",
      "definition": "Өздігінен күшейетін әрекет потенциалының басталу шарты. Табалдырық арналардың қолжетімділігіне және алдыңғы белсенділікке тәуелді."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Частота импульсации",
      "definition": "Число потенциалов действия за единицу времени, обычно выражаемое в герцах."
    },
    "EN": {
      "term": "Firing rate",
      "definition": "The number of action potentials per unit time, usually expressed in hertz."
    },
    "KZ": {
      "term": "Импульс жиілігі",
      "definition": "Уақыт бірлігі ішіндегі әрекет потенциалдарының саны; әдетте герцпен өлшенеді."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Рефрактерность",
      "definition": "Временное снижение способности генерировать новый импульс после предыдущего; ограничивает плотность серии."
    },
    "EN": {
      "term": "Refractoriness",
      "definition": "A temporary reduction in the ability to fire after a spike, limiting how closely spikes can occur."
    },
    "KZ": {
      "term": "Рефрактерлік",
      "definition": "Алдыңғы импульстен кейін жаңасын туғызу қабілетінің уақытша төмендеуі; импульстердің тым жақын пайда болуын шектейді."
    }
  },
  {
    "anchor": "summation",
    "RU": {
      "term": "Адаптация импульсации",
      "definition": "Постепенное изменение, часто снижение частоты импульсов во время продолжающегося входного воздействия."
    },
    "EN": {
      "term": "Spike-frequency adaptation",
      "definition": "A gradual change, often a decline, in firing rate during sustained input."
    },
    "KZ": {
      "term": "Импульс жиілігінің бейімделуі",
      "definition": "Кіріс әсері жалғасқанда импульс жиілігінің біртіндеп өзгеруі, көбіне төмендеуі."
    }
  },
  {
    "anchor": "network-motifs",
    "RU": {
      "term": "Конвергенция",
      "definition": "Схождение входов от нескольких нейронов на одну клетку или один сетевой узел."
    },
    "EN": {
      "term": "Convergence",
      "definition": "The routing of inputs from multiple neurons onto one cell or network node."
    },
    "KZ": {
      "term": "Конвергенция",
      "definition": "Бірнеше нейроннан келген кірістердің бір жасушаға не желі түйініне тоғысуы."
    }
  },
  {
    "anchor": "network-motifs",
    "RU": {
      "term": "Дивергенция",
      "definition": "Распределение сигнала одного нейрона по нескольким клеткам-мишеням."
    },
    "EN": {
      "term": "Divergence",
      "definition": "Distribution of one neuron's output to several target cells."
    },
    "KZ": {
      "term": "Дивергенция",
      "definition": "Бір нейрон шығысының бірнеше нысана жасушаға таралуы."
    }
  },
  {
    "anchor": "network-motifs",
    "RU": {
      "term": "Торможение прямого хода",
      "definition": "Общий вход активирует клетку-мишень и тормозный интернейрон, ограничивающий её ответ."
    },
    "EN": {
      "term": "Feedforward inhibition",
      "definition": "A shared input activates a target and an inhibitory interneuron that limits the target's response."
    },
    "KZ": {
      "term": "Алға бағытталған тежелу",
      "definition": "Ортақ кіріс нысана жасушаны және оның жауабын шектейтін тежеуші аралық нейронды белсендіреді."
    }
  },
  {
    "anchor": "network-motifs",
    "RU": {
      "term": "Возвратное торможение",
      "definition": "Активировавшийся нейрон или контур привлекает тормозный интернейрон, уменьшающий дальнейшую активность исходной цепи."
    },
    "EN": {
      "term": "Recurrent inhibition",
      "definition": "An active neuron or circuit recruits an inhibitory interneuron that curbs further activity in the originating circuit."
    },
    "KZ": {
      "term": "Қайтымды тежелу",
      "definition": "Белсенген нейрон не тізбек тежеуші аралық нейронды іске қосады; ол бастапқы тізбектің одан арғы белсенділігін азайтады."
    }
  },
  {
    "anchor": "network-motifs",
    "RU": {
      "term": "Латеральное торможение",
      "definition": "Активный путь подавляет соседние или конкурирующие пути через местные связи, что может увеличить контраст."
    },
    "EN": {
      "term": "Lateral inhibition",
      "definition": "An active pathway suppresses neighboring or competing pathways through local connections, potentially increasing contrast."
    },
    "KZ": {
      "term": "Латералды тежелу",
      "definition": "Белсенді жол жергілікті байланыстар арқылы көрші не бәсекелес жолдарды басады; сол арқылы айырмашылық айқынырақ болуы мүмкін."
    }
  },
  {
    "anchor": "network-motifs",
    "RU": {
      "term": "Тормозный интернейрон",
      "definition": "Местный нейрон, который через свои мишени ограничивает вероятность возбуждения или меняет время ответа цепи."
    },
    "EN": {
      "term": "Inhibitory interneuron",
      "definition": "A local neuron whose output limits excitability or changes the timing of responses through its targets."
    },
    "KZ": {
      "term": "Тежеуші аралық нейрон",
      "definition": "Нысаналары арқылы қозу ықтималдығын шектейтін немесе тізбек жауабының уақытын өзгертетін жергілікті нейрон."
    }
  },
  {
    "anchor": "feedback-control",
    "RU": {
      "term": "Отрицательная обратная связь",
      "definition": "Возврат сигнала, противодействующий исходному изменению. Стабилизация зависит от силы и задержки контура."
    },
    "EN": {
      "term": "Negative feedback",
      "definition": "A returning influence that opposes the initial change. Stabilization depends on the strength and delay of the loop."
    },
    "KZ": {
      "term": "Теріс кері байланыс",
      "definition": "Бастапқы өзгеріске қарсы әсер ететін қайтарым сигнал. Тұрақтану контурдың күші мен кідірісіне тәуелді."
    }
  },
  {
    "anchor": "feedback-control",
    "RU": {
      "term": "Положительная обратная связь",
      "definition": "Возврат сигнала, усиливающий исходное изменение. Может быстро переключать состояние, если не преобладают ограничивающие процессы."
    },
    "EN": {
      "term": "Positive feedback",
      "definition": "A returning influence that reinforces the initial change. It can rapidly switch states unless limiting processes dominate."
    },
    "KZ": {
      "term": "Оң кері байланыс",
      "definition": "Бастапқы өзгерісті күшейтетін қайтарым сигнал. Шектеуші үдерістер басым болмаса, жүйе күйін тез өзгерте алады."
    }
  },
  {
    "anchor": "feedback-control",
    "RU": {
      "term": "Задержка петли обратной связи",
      "definition": "Время между изменением выхода и его обратным влиянием на контур. Слишком поздняя коррекция может ухудшить устойчивость."
    },
    "EN": {
      "term": "Feedback loop delay",
      "definition": "The time between a change in output and its returning influence on the circuit. Late correction can impair stability."
    },
    "KZ": {
      "term": "Кері байланыс контурының кідірісі",
      "definition": "Шығыс өзгергеннен бастап оның контурға кері әсеріне дейінгі уақыт. Түзету тым кеш болса, тұрақтылық нашарлауы мүмкін."
    }
  },
  {
    "anchor": "network-motifs",
    "RU": {
      "term": "Баланс возбуждения и торможения",
      "definition": "Динамическое соотношение возбуждающих и тормозных влияний, зависящее от клетки, времени и места; это не одно фиксированное число."
    },
    "EN": {
      "term": "Excitation–inhibition balance",
      "definition": "The dynamic relationship between excitatory and inhibitory influences across cell types, times and sites, not one fixed number."
    },
    "KZ": {
      "term": "Қозу мен тежелу теңгерімі",
      "definition": "Жасушаға, уақытқа және орынға тәуелді қоздырушы әрі тежеуші әсерлер арақатынасы; бір тұрақты сан емес."
    }
  },
  {
    "anchor": "network-motifs",
    "RU": {
      "term": "Нейромодуляция",
      "definition": "Изменение возбудимости, синаптической эффективности или режима сети под действием регулирующего сигнала."
    },
    "EN": {
      "term": "Neuromodulation",
      "definition": "A regulatory change in excitability, synaptic efficacy or the operating state of a network."
    },
    "KZ": {
      "term": "Нейромодуляция",
      "definition": "Реттеуші сигнал әсерінен қозғыштықтың, синапстық тиімділіктің немесе желі күйінің өзгеруі."
    }
  },
  {
    "anchor": "feedback-control",
    "RU": {
      "term": "Усиление вход–выход",
      "definition": "Чувствительность выходного ответа к изменению входа, измеренная в заданном диапазоне и состоянии сети."
    },
    "EN": {
      "term": "Input–output gain",
      "definition": "The sensitivity of output to changes in input, measured over a specified range and network state."
    },
    "KZ": {
      "term": "Кіріс–шығыс күшейтуі",
      "definition": "Белгілі ауқым мен желі күйінде өлшенетін шығыс жауабының кіріс өзгерісіне сезімталдығы."
    }
  },
  {
    "anchor": "methods",
    "RU": {
      "term": "Фиксация тока",
      "definition": "Режим записи, в котором задают вводимый ток и измеряют мембранное напряжение и возникающие импульсы."
    },
    "EN": {
      "term": "Current clamp",
      "definition": "A recording mode that controls injected current and measures membrane voltage and spikes."
    },
    "KZ": {
      "term": "Токты бекіту",
      "definition": "Енгізілетін ток беріліп, мембрана кернеуі мен пайда болатын импульстер өлшенетін жазу режимі."
    }
  },
  {
    "anchor": "methods",
    "RU": {
      "term": "Фиксация напряжения",
      "definition": "Режим, в котором поддерживают заданное напряжение и измеряют ток, необходимый для этой компенсации."
    },
    "EN": {
      "term": "Voltage clamp",
      "definition": "A recording mode that holds a command voltage and measures the current needed to maintain it."
    },
    "KZ": {
      "term": "Кернеуді бекіту",
      "definition": "Берілген кернеу ұсталып, оны сақтау үшін қажет ток өлшенетін жазу режимі."
    }
  },
  {
    "anchor": "methods",
    "RU": {
      "term": "Пэтч-кламп",
      "definition": "Регистрация тока или напряжения с помощью пипетки, герметично контактирующей с мембраной; измерение зависит от конфигурации."
    },
    "EN": {
      "term": "Patch clamp",
      "definition": "Current or voltage recording with a pipette tightly sealed to the membrane; what is measured depends on configuration."
    },
    "KZ": {
      "term": "Патч-кламп",
      "definition": "Мембранаға тығыз жанасқан тамшуыр арқылы токты не кернеуді тіркеу; өлшенетін шама әдіс конфигурациясына тәуелді."
    }
  },
  {
    "anchor": "methods",
    "RU": {
      "term": "Парная запись",
      "definition": "Одновременная запись от двух клеток, позволяющая сопоставить активность одной с ответом другой."
    },
    "EN": {
      "term": "Paired recording",
      "definition": "Simultaneous recording from two cells to relate activity in one to the response of the other."
    },
    "KZ": {
      "term": "Жұптық тіркеу",
      "definition": "Бір жасушаның белсенділігін екіншісінің жауабымен салыстыру үшін екі жасушадан бір мезгілде жазу."
    }
  },
  {
    "anchor": "methods",
    "RU": {
      "term": "Латентность ответа",
      "definition": "Интервал от выбранного начала стимула до начала измеряемой реакции. Нужно указывать обе временные метки."
    },
    "EN": {
      "term": "Response latency",
      "definition": "Elapsed time from a specified stimulus onset to the onset of a measured response. Both time landmarks should be stated."
    },
    "KZ": {
      "term": "Жауап кідірісі",
      "definition": "Тітіркендіргіштің белгіленген басталуынан өлшенетін жауап басталғанға дейінгі уақыт. Екі уақыт белгісі де көрсетілуі тиіс."
    }
  },
  {
    "anchor": "methods",
    "RU": {
      "term": "Амплитуда ответа",
      "definition": "Размер изменения относительно исходного уровня, например в мВ для напряжения или пА для тока."
    },
    "EN": {
      "term": "Response amplitude",
      "definition": "The size of a change from baseline, for example in mV for voltage or pA for current."
    },
    "KZ": {
      "term": "Жауап амплитудасы",
      "definition": "Бастапқы деңгейден өзгеру шамасы; мысалы, кернеу үшін мВ, ток үшін пА бірлігімен өлшенеді."
    }
  },
  {
    "anchor": "clinical-pitfalls",
    "RU": {
      "term": "Избыточная синхронизация сети",
      "definition": "Чрезмерное временное совпадение активности многих элементов сети. Оно может участвовать в патологических состояниях, но само по себе не устанавливает диагноз."
    },
    "EN": {
      "term": "Excessive network synchrony",
      "definition": "Excessive temporal alignment of activity across network elements. It may contribute to pathological states but does not establish a diagnosis by itself."
    },
    "KZ": {
      "term": "Желінің шамадан тыс синхрондалуы",
      "definition": "Желі элементтері белсенділігінің уақыт бойынша шектен тыс сәйкес келуі. Патологиялық күйге ықпал етуі мүмкін, бірақ жеке өзі диагноз қойғызбайды."
    }
  }
] as const;

export function applyR9IntegrationGlossary(moduleId: number, language: Language, lesson: SectionLesson | undefined): SectionLesson | undefined {
  if (moduleId !== 6 || lesson?.kind !== "glossary") return lesson;
  if (lesson.terms.length !== 2) throw new Error("R9 glossary baseline differs");
  const normalized = (t: string) => t.normalize("NFKC").trim().toLocaleLowerCase();
  const existing = new Set(lesson.terms.map(item => normalized(item.term)));
  const append = m6Terms.map(({anchor, ...translations}, i) => {
    const item = translations[language];
    const key = normalized(item.term);
    if (existing.has(key)) throw new Error("Duplicate R9 term: " + item.term);
    existing.add(key);
    return {id: "r9-m6-term-" + (i + 1), ...item, target: {section: "theory" as const, anchor}};
  });
  return {...lesson, terms: [...lesson.terms, ...append]};
}
