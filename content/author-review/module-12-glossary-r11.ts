import type { Language, SectionLesson } from "../types";
const entries = [
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Базальные ганглии",
      "definition": "Взаимосвязанные подкорковые ядра, участвующие через связи с корой, таламусом и стволом мозга в выборе, настройке и обучении действиям."
    },
    "EN": {
      "term": "Basal ganglia",
      "definition": "Interconnected subcortical nuclei that help select, scale and learn actions through connections with cortex, thalamus and brainstem."
    },
    "KZ": {
      "term": "Базальды ганглийлер",
      "definition": "Қыртыс, таламус және ми бағанымен байланыс арқылы әрекетті таңдауға, реттеуге және үйренуге қатысатын өзара байланысқан қыртысасты ядролар."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Хвостатое ядро",
      "definition": "Часть дорсального стриатума, особенно связанная с ассоциативными и глазодвигательными контурами."
    },
    "EN": {
      "term": "Caudate nucleus",
      "definition": "A part of dorsal striatum strongly connected with associative and oculomotor circuits."
    },
    "KZ": {
      "term": "Құйрықты ядро",
      "definition": "Ассоциациялық және көз қимылын реттейтін тізбектермен тығыз байланысты дорсалдық стриатум бөлігі."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Скорлупа",
      "definition": "Часть дорсального стриатума, выраженно связанная с сенсомоторными контурами."
    },
    "EN": {
      "term": "Putamen",
      "definition": "A part of dorsal striatum strongly linked to sensorimotor circuits."
    },
    "KZ": {
      "term": "Қабықша (путамен)",
      "definition": "Сенсомоторлық тізбектермен тығыз байланысты дорсалдық стриатум бөлігі."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Вентральный стриатум",
      "definition": "Стриарная область, включающая прилежащее ядро и участвующая в связи мотивации с выбором действий."
    },
    "EN": {
      "term": "Ventral striatum",
      "definition": "A striatal region including the nucleus accumbens that helps couple motivation to action selection."
    },
    "KZ": {
      "term": "Вентралдық стриатум",
      "definition": "Мотивацияны әрекет таңдаумен байланыстыратын, құрамына іргелес ядро кіретін стриатум аймағы."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Наружный сегмент бледного шара (GPe)",
      "definition": "Звено сети, отправляющее преимущественно тормозные сигналы, в том числе к субталамическому ядру."
    },
    "EN": {
      "term": "External globus pallidus (GPe)",
      "definition": "An internal relay sending predominantly inhibitory signals, including to the subthalamic nucleus."
    },
    "KZ": {
      "term": "Бозғылт шардың сыртқы сегменті (GPe)",
      "definition": "Субталамустық ядроға да көбіне тежегіш сигналдар жіберетін желінің аралық буыны."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Внутренний сегмент бледного шара (GPi)",
      "definition": "Одно из основных выходных ядер базальных ганглиев, преимущественно тормозящее таламические и стволовые мишени."
    },
    "EN": {
      "term": "Internal globus pallidus (GPi)",
      "definition": "A major basal ganglia output nucleus that predominantly inhibits thalamic and brainstem targets."
    },
    "KZ": {
      "term": "Бозғылт шардың ішкі сегменті (GPi)",
      "definition": "Таламус пен ми бағанындағы нысаналарды көбіне тежейтін базальды ганглийлердің негізгі шығыс ядроларының бірі."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Субталамическое ядро (STN)",
      "definition": "Преимущественно глутаматергическое ядро, возбуждающее паллидарные и нигральные структуры, включая выходные ядра."
    },
    "EN": {
      "term": "Subthalamic nucleus (STN)",
      "definition": "A predominantly glutamatergic nucleus exciting pallidal and nigral structures, including output nuclei."
    },
    "KZ": {
      "term": "Субталамустық ядро (STN)",
      "definition": "Паллидум мен қара субстанция құрылымдарын, соның ішінде шығыс ядроларын, қоздыратын негізінен глутаматтық ядро."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Ретикулярная часть чёрной субстанции (SNr)",
      "definition": "Выходная структура, посылающая тормозные сигналы к мишеням, в том числе к таламусу и верхнему холмику."
    },
    "EN": {
      "term": "Substantia nigra pars reticulata (SNr)",
      "definition": "An output structure sending inhibitory signals to targets including the thalamus and superior colliculus."
    },
    "KZ": {
      "term": "Қара субстанцияның торлы бөлігі (SNr)",
      "definition": "Таламус пен жоғарғы төмпешік сияқты нысаналарға тежегіш сигналдар жіберетін шығыс құрылым."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Стриарный проекционный нейрон (SPN)",
      "definition": "ГАМКергический нейрон стриатума, чей аксон передаёт сигнал к паллидарным или нигральным структурам."
    },
    "EN": {
      "term": "Striatal projection neuron (SPN)",
      "definition": "A GABAergic striatal neuron whose axon conveys signals to pallidal or nigral structures."
    },
    "KZ": {
      "term": "Стриатумның проекциялық нейроны (SPN)",
      "definition": "Аксоны сигналды паллидумға немесе қара субстанцияға жеткізетін ГАМҚ-ергиялық стриатум нейроны."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Кортико-стриарный вход",
      "definition": "Преимущественно возбуждающая проекция коры к стриатуму, несущая сенсорный, моторный или поведенческий контекст."
    },
    "EN": {
      "term": "Corticostriatal input",
      "definition": "Predominantly excitatory cortical projections to the striatum conveying sensory, motor or behavioural context."
    },
    "KZ": {
      "term": "Қыртыс–стриатум кірісі",
      "definition": "Сезімдік, қозғалыстық немесе мінез-құлық контекстін жеткізетін қыртыстың негізінен қоздырғыш проекциясы."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Таламо-стриарный вход",
      "definition": "Возбуждающие проекции некоторых таламических ядер, дополняющие корковые сигналы к стриатуму."
    },
    "EN": {
      "term": "Thalamostriatal input",
      "definition": "Excitatory projections from selected thalamic nuclei complementing cortical input to the striatum."
    },
    "KZ": {
      "term": "Таламус–стриатум кірісі",
      "definition": "Стриатумға баратын қыртыс сигналдарын толықтыратын кейбір таламус ядроларының қоздырғыш проекциялары."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Тоническое торможение",
      "definition": "Фоновое тормозное влияние, поддерживаемое длительной активностью нейронов, например выходных клеток GPi и SNr."
    },
    "EN": {
      "term": "Tonic inhibition",
      "definition": "Sustained background inhibition maintained by ongoing firing, for example of GPi and SNr output neurons."
    },
    "KZ": {
      "term": "Тонустық тежелу",
      "definition": "Мысалы GPi мен SNr шығыс нейрондарының тұрақты белсенділігі қолдайтын фондық тежелу."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Дезингибиция",
      "definition": "Ослабление торможения мишени за счёт подавления тормозящих её клеток; не равно прямому возбуждению."
    },
    "EN": {
      "term": "Disinhibition",
      "definition": "Release of a target from inhibition by suppressing the cells inhibiting it; not direct excitation."
    },
    "KZ": {
      "term": "Тежелуден босату",
      "definition": "Нысананы тежейтін жасушалар бәсеңдегенде оған тежегіш ықпалдың азаюы; бұл тікелей қоздыру емес."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Прямой путь",
      "definition": "В канонической схеме стриарные нейроны тормозят GPi и SNr, ослабляя тормозный выход этих структур."
    },
    "EN": {
      "term": "Direct pathway",
      "definition": "In the canonical model, striatal neurons inhibit GPi and SNr, reducing inhibitory output from these structures."
    },
    "KZ": {
      "term": "Тікелей жол",
      "definition": "Канондық үлгіде стриатум нейрондары GPi мен SNr-ды тежеп, олардың тежегіш шығысын азайтады."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Непрямой путь",
      "definition": "В канонической схеме торможение GPe ослабляет торможение STN, что может усилить тормозной выход GPi и SNr."
    },
    "EN": {
      "term": "Indirect pathway",
      "definition": "In the canonical model, inhibition of GPe releases STN from inhibition, which can increase inhibitory GPi and SNr output."
    },
    "KZ": {
      "term": "Жанама жол",
      "definition": "Канондық үлгіде GPe тежелгенде STN-ның тежелуі азайып, GPi мен SNr-дың тежегіш шығысы күшеюі мүмкін."
    }
  },
  {
    "anchor": "basal-ganglia-circuits",
    "RU": {
      "term": "Гиперпрямой путь",
      "definition": "Возбуждающая связь коры с STN, обходящая стриатум и быстро меняющая активность выходных ядер."
    },
    "EN": {
      "term": "Hyperdirect pathway",
      "definition": "An excitatory cortical projection to STN that bypasses the striatum and rapidly modulates output nuclei."
    },
    "KZ": {
      "term": "Гипертікелей жол",
      "definition": "Стриатумды айналып өтіп, шығыс ядроларының белсенділігін тез өзгертетін қыртыстан STN-ға баратын қоздырғыш проекция."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Компактная часть чёрной субстанции (SNc)",
      "definition": "Область с дофаминергическими нейронами, многие из которых проецируются в дорсальный стриатум."
    },
    "EN": {
      "term": "Substantia nigra pars compacta (SNc)",
      "definition": "A region with dopamine neurons, many projecting to the dorsal striatum."
    },
    "KZ": {
      "term": "Қара субстанцияның тығыз бөлігі (SNc)",
      "definition": "Көптеген дофаминдік нейрондары дорсалдық стриатумға бағытталатын аймақ."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Нигростриарный путь",
      "definition": "Дофаминергическая проекция от SNc к стриатуму, модулирующая возбудимость и пластичность."
    },
    "EN": {
      "term": "Nigrostriatal pathway",
      "definition": "The dopaminergic projection from SNc to the striatum that modulates excitability and plasticity."
    },
    "KZ": {
      "term": "Нигростриатумдық жол",
      "definition": "Қозғыштық пен икемділікті модуляциялайтын SNc-ден стриатумға бағытталған дофаминдік проекция."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Дофаминергическая модуляция",
      "definition": "Изменение свойств нейронов и синапсов через рецепторы дофамина; результат зависит от рецептора и состояния клетки."
    },
    "EN": {
      "term": "Dopaminergic modulation",
      "definition": "Changes in neuronal and synaptic function mediated by dopamine receptors; the effect depends on receptor and cell state."
    },
    "KZ": {
      "term": "Дофаминдік модуляция",
      "definition": "Дофамин рецепторлары арқылы нейрон мен синапс қызметінің өзгеруі; әсер рецепторға және жасуша күйіне тәуелді."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Рецептор дофамина D1",
      "definition": "Рецептор, обычно усиливающий передачу сигнала через цАМФ и характерный для многих стриарных нейронов прямого пути."
    },
    "EN": {
      "term": "Dopamine D1 receptor",
      "definition": "A receptor that generally enhances cAMP signalling and is common in direct-pathway striatal neurons."
    },
    "KZ": {
      "term": "D1 дофамин рецепторы",
      "definition": "Әдетте цАМФ арқылы сигнал беруді күшейтетін, тікелей жолдың көптеген стриатум нейрондарына тән рецептор."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Рецептор дофамина D2",
      "definition": "Рецептор, обычно уменьшающий передачу сигнала через цАМФ и характерный для многих стриарных нейронов непрямого пути."
    },
    "EN": {
      "term": "Dopamine D2 receptor",
      "definition": "A receptor that generally reduces cAMP signalling and is common in indirect-pathway striatal neurons."
    },
    "KZ": {
      "term": "D2 дофамин рецепторы",
      "definition": "Әдетте цАМФ арқылы сигнал беруді бәсеңдететін, жанама жолдың көптеген стриатум нейрондарына тән рецептор."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Фазический дофаминовый сигнал",
      "definition": "Краткое изменение активности дофаминовых нейронов или высвобождения дофамина рядом со значимым событием."
    },
    "EN": {
      "term": "Phasic dopamine signal",
      "definition": "A brief change in dopamine neuron firing or dopamine release around a salient event."
    },
    "KZ": {
      "term": "Фазалық дофамин сигналы",
      "definition": "Маңызды оқиға шамасында дофамин нейрондары белсенділігінің не дофамин бөлінуінің қысқа өзгерісі."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Тонический уровень дофамина",
      "definition": "Фоновый внеклеточный уровень дофамина, рассматриваемый на более длительном интервале, чем быстрые фазические изменения."
    },
    "EN": {
      "term": "Tonic dopamine level",
      "definition": "Background extracellular dopamine on a longer timescale than rapid phasic events."
    },
    "KZ": {
      "term": "Дофаминнің тонустық деңгейі",
      "definition": "Жылдам фазалық оқиғаларға қарағанда ұзағырақ уақытта қарастырылатын жасушадан тыс дофаминнің фондық деңгейі."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Ошибка предсказания вознаграждения",
      "definition": "Разница между полученным и ожидаемым вознаграждением в простой модели, не равнозначная переживанию удовольствия."
    },
    "EN": {
      "term": "Reward prediction error",
      "definition": "The difference between received and expected reward in a simple model, not the experience of pleasure."
    },
    "KZ": {
      "term": "Марапат болжамының қатесі",
      "definition": "Қарапайым модельде алынған және күтілген марапат айырмасы; бұл ләззат сезіміне тең емес."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Положительная ошибка предсказания",
      "definition": "Исход лучше ожидания; часть дофаминовых нейронов может кратко повысить частоту импульсов."
    },
    "EN": {
      "term": "Positive prediction error",
      "definition": "An outcome better than expected; some dopamine neurons may briefly increase firing."
    },
    "KZ": {
      "term": "Болжамның оң қатесі",
      "definition": "Нәтиже күтілгеннен жақсы; кейбір дофамин нейрондары импульс жиілігін қысқа уақытқа арттыруы мүмкін."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Отрицательная ошибка предсказания",
      "definition": "Исход хуже ожидания, например награда не наступила; у части дофаминовых нейронов частота импульсов может снизиться."
    },
    "EN": {
      "term": "Negative prediction error",
      "definition": "An outcome worse than expected, such as an omitted reward; some dopamine neurons may reduce firing."
    },
    "KZ": {
      "term": "Болжамның теріс қатесі",
      "definition": "Нәтиже күтілгеннен нашар, мысалы марапат берілмеді; кейбір дофамин нейрондарының импульс жиілігі төмендеуі мүмкін."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Подкрепление",
      "definition": "Повышение вероятности повторения действия вследствие его последствий; субъективное удовольствие не является обязательным."
    },
    "EN": {
      "term": "Reinforcement",
      "definition": "Increased likelihood of repeating an action because of its consequences; it need not involve subjective pleasure."
    },
    "KZ": {
      "term": "Бекіту",
      "definition": "Әрекет салдарынан оны қайталау ықтималдығының артуы; субъективті ләззат міндетті емес."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Кортико-стриарная пластичность",
      "definition": "Изменение эффективности связей коры со стриатумом в зависимости от предшествующей активности и модуляции."
    },
    "EN": {
      "term": "Corticostriatal plasticity",
      "definition": "A change in cortical synaptic efficacy in the striatum depending on prior activity and modulation."
    },
    "KZ": {
      "term": "Қыртыс–стриатум икемділігі",
      "definition": "Алдыңғы белсенділік пен модуляцияға қарай қыртыс–стриатум синапстары тиімділігінің өзгеруі."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Обучение привычке",
      "definition": "Формирование устойчивой связи контекста и действия, которое может стать менее чувствительным к текущей ценности результата."
    },
    "EN": {
      "term": "Habit learning",
      "definition": "Learning a context–action link that can become less sensitive to the current value of the outcome."
    },
    "KZ": {
      "term": "Әдетті қалыптастыру",
      "definition": "Нәтиженің қазіргі құнына аз сезімтал болуы мүмкін контекст пен әрекет байланысын меңгеру."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Целенаправленное действие",
      "definition": "Действие, которое выбирают с учётом ожидаемого последствия и его текущей ценности."
    },
    "EN": {
      "term": "Goal-directed action",
      "definition": "An action selected according to its anticipated outcome and current outcome value."
    },
    "KZ": {
      "term": "Мақсатқа бағытталған әрекет",
      "definition": "Күтілетін салдары мен сол салдардың қазіргі құны ескеріліп таңдалатын әрекет."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Контур мотивации и действия",
      "definition": "Корковые, стриарные и паллидарно-таламические связи, через которые мотивация меняет выбор или интенсивность действия."
    },
    "EN": {
      "term": "Motivation–action circuit",
      "definition": "Cortical, striatal and pallidothalamic connections through which motivation influences action choice or vigour."
    },
    "KZ": {
      "term": "Мотивация мен әрекет тізбегі",
      "definition": "Мотивация әрекет таңдауға не қарқынына ықпал ететін қыртыс, стриатум және паллидум–таламус байланыстары."
    }
  },
  {
    "anchor": "dopamine-basal-ganglia",
    "RU": {
      "term": "Интенсивность действия",
      "definition": "Скорость, амплитуда или усилие в конкретной задаче; не то же самое, что максимальная сила мышцы."
    },
    "EN": {
      "term": "Action vigour",
      "definition": "The speed, amplitude or effort invested in a task; it is not maximal muscle strength."
    },
    "KZ": {
      "term": "Әрекет қарқыны",
      "definition": "Нақты тапсырмада байқалатын жылдамдық, амплитуда не күш салу; бұлшықеттің ең жоғары күшіне тең емес."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Брадикинезия",
      "definition": "Замедление произвольного движения; при оценке паркинсонизма учитывают уменьшение амплитуды или скорости при повторении."
    },
    "EN": {
      "term": "Bradykinesia",
      "definition": "Slowness of voluntary movement; assessment of parkinsonism also considers declining speed or amplitude with repetition."
    },
    "KZ": {
      "term": "Брадикинезия",
      "definition": "Ерікті қимылдың баяулауы; паркинсонизмді бағалауда қайталау кезіндегі жылдамдықтың не амплитуданың азаюы ескеріледі."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Гипокинезия",
      "definition": "Снижение амплитуды или общего объёма движений, отличное от замедления или слабости."
    },
    "EN": {
      "term": "Hypokinesia",
      "definition": "Reduced movement amplitude or amount, distinct from slowness or weakness."
    },
    "KZ": {
      "term": "Гипокинезия",
      "definition": "Қимыл амплитудасының не жалпы көлемінің азаюы; баяулаудан және әлсіздіктен бөлек."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Акинезия",
      "definition": "Выраженная трудность запуска движения либо отсутствие ожидаемого движения, не обязательно из-за слабости."
    },
    "EN": {
      "term": "Akinesia",
      "definition": "Marked difficulty initiating movement or lack of expected movement, not necessarily from weakness."
    },
    "KZ": {
      "term": "Акинезия",
      "definition": "Қимылды бастау айқын қиындайды немесе күтілген қимыл болмайды; бұл міндетті түрде әлсіздіктен емес."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Амплитудный декремент",
      "definition": "Уменьшение размаха движений по мере повторения, оцениваемое вместе со скоростью и условиями выполнения."
    },
    "EN": {
      "term": "Amplitude decrement",
      "definition": "Progressive reduction in movement excursion during repetition, interpreted with speed and testing conditions."
    },
    "KZ": {
      "term": "Амплитудалық декремент",
      "definition": "Қайталау барысында қимыл ауқымының кемуі; жылдамдықпен және орындау жағдайымен бірге бағаланады."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Ригидность",
      "definition": "Повышенное сопротивление пассивному движению, заметное при разных скоростях; отличается от скоростезависимой спастичности."
    },
    "EN": {
      "term": "Rigidity",
      "definition": "Increased resistance to passive movement apparent across speeds, distinct from velocity-dependent spasticity."
    },
    "KZ": {
      "term": "Ригидтілік",
      "definition": "Әртүрлі жылдамдықта байқалатын пассивті қимылға кедергінің артуы; жылдамдыққа тәуелді спастикалылықтан бөлек."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Тремор",
      "definition": "Непроизвольное ритмичное колебание части тела, описываемое в том числе по условиям появления."
    },
    "EN": {
      "term": "Tremor",
      "definition": "An involuntary rhythmic oscillation of a body part, described in part by its activation conditions."
    },
    "KZ": {
      "term": "Тремор",
      "definition": "Дене бөлігінің еріксіз ырғақты тербелісі; пайда болу жағдайымен де сипатталады."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Тремор покоя",
      "definition": "Тремор части тела без произвольной активации, когда она имеет опору и не должна удерживать положение."
    },
    "EN": {
      "term": "Rest tremor",
      "definition": "Tremor of a supported body part that is not voluntarily activated or required to maintain posture."
    },
    "KZ": {
      "term": "Тыныштық треморы",
      "definition": "Өз қалпын ұстап тұруы қажет емес, тірекке сүйенген және ерікті белсенбеген дене бөлігінің треморы."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Акционный тремор",
      "definition": "Тремор при произвольном сокращении мышц, например при движении или удержании позы."
    },
    "EN": {
      "term": "Action tremor",
      "definition": "Tremor during voluntary contraction, such as when moving or holding a pose."
    },
    "KZ": {
      "term": "Әрекет треморы",
      "definition": "Қимылдағанда не дене қалпын ұстағанда, яғни ерікті жиырылу кезінде пайда болатын тремор."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Хорея",
      "definition": "Краткие неритмичные непроизвольные движения, меняющиеся по направлению и распределению."
    },
    "EN": {
      "term": "Chorea",
      "definition": "Brief irregular involuntary movements varying in direction and body distribution."
    },
    "KZ": {
      "term": "Хорея",
      "definition": "Бағыты мен денеде таралуы өзгеріп отыратын қысқа, ретсіз, еріксіз қимылдар."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Дистония",
      "definition": "Длительные или прерывистые сокращения мышц, приводящие к аномальным, нередко повторяющимся, движениям или позам."
    },
    "EN": {
      "term": "Dystonia",
      "definition": "Sustained or intermittent muscle contractions producing abnormal, often repetitive movements or postures."
    },
    "KZ": {
      "term": "Дистония",
      "definition": "Қалыптан тыс, жиі қайталанатын қимыл не дене қалпын туғызатын бұлшықеттің ұзақ не үзік жиырылуы."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Балли́зм",
      "definition": "Гиперкинез с размашистыми бросковыми движениями, часто в проксимальных отделах конечностей."
    },
    "EN": {
      "term": "Ballism",
      "definition": "Hyperkinesia with large flinging movements, often involving proximal limbs."
    },
    "KZ": {
      "term": "Балли́зм",
      "definition": "Көбіне аяқ-қолдың проксималдық бөлігіндегі айқын сермейтін еріксіз қимылдар."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Гиперкинез",
      "definition": "Избыточное непроизвольное движение; этот признак сам по себе не устанавливает причину."
    },
    "EN": {
      "term": "Hyperkinesia",
      "definition": "Excessive involuntary movement; this sign alone does not determine the cause."
    },
    "KZ": {
      "term": "Гиперкинез",
      "definition": "Шамадан тыс еріксіз қимыл; бұл белгі жеке өзі оның себебін анықтамайды."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Дискинезия, связанная с леводопой",
      "definition": "Непроизвольные движения, появление которых у некоторых пациентов соотносится с фазой действия леводопы."
    },
    "EN": {
      "term": "Levodopa-related dyskinesia",
      "definition": "Involuntary movements that in some patients track the timing of levodopa's effects."
    },
    "KZ": {
      "term": "Леводопамен байланысты дискинезия",
      "definition": "Кейбір науқастарда леводопаның әсер ету фазасына байланысты байқалатын еріксіз қимылдар."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Замирание походки",
      "definition": "Краткое прекращение или резкое уменьшение продвижения ног при намерении идти, например на повороте."
    },
    "EN": {
      "term": "Freezing of gait",
      "definition": "Brief absence or marked reduction of foot progression despite intention to walk, for example during a turn."
    },
    "KZ": {
      "term": "Жүрістің тұтығуы",
      "definition": "Жүру ниеті сақталса да, мысалы бұрылғанда, аяқтың алға жылжуының қысқа тоқтауы не күрт азаюы."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Паркинсонизм",
      "definition": "Двигательный синдром: по критериям MDS брадикинезия сочетается с ригидностью или тремором покоя. Причины синдрома различны."
    },
    "EN": {
      "term": "Parkinsonism",
      "definition": "A motor syndrome: under MDS criteria, bradykinesia accompanies rigidity or rest tremor. The syndrome has multiple possible causes."
    },
    "KZ": {
      "term": "Паркинсонизм",
      "definition": "MDS критерийлері бойынша брадикинезия ригидтілікпен немесе тыныштық треморымен қатар жүреді; қозғалыстық синдромның бірнеше себебі болуы мүмкін."
    }
  },
  {
    "anchor": "movement-disorder-localization",
    "RU": {
      "term": "Фенотип движения",
      "definition": "Наблюдаемое сочетание особенностей движения, например скорости, амплитуды и условий появления, не равнозначное диагнозу."
    },
    "EN": {
      "term": "Movement phenotype",
      "definition": "A combination of observed movement features, such as speed, amplitude and circumstances of onset; not synonymous with a diagnosis."
    },
    "KZ": {
      "term": "Қозғалыс фенотипі",
      "definition": "Жылдамдық, амплитуда және байқалу жағдайы сияқты қимыл белгілерінің жиынтығы; диагнозға тең емес."
    }
  }
] as const;
export function applyR11BasalGangliaGlossary(moduleId:number, language:Language, lesson:SectionLesson|undefined):SectionLesson|undefined {
  if(moduleId !== 12 || lesson?.kind !== "glossary") return lesson;
  if(lesson.terms.length !== 2) throw new Error("R11 M12 baseline");
  const targets:Record<string,string> = {};
  const old = lesson.terms.map(x=>targets[x.id]?{...x,target:{section:"theory" as const,anchor:targets[x.id]}}:x);
  const next = entries.map(({anchor,...value},i)=>(
    {id:"r11-m12-term-"+(i+1),...value[language],target:{section:"theory" as const,anchor}}
  ));
  return {...lesson,terms:[...old,...next]};
}
