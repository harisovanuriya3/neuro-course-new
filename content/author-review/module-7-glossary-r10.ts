import type { Language, SectionLesson } from "../types";

const m7Terms = [
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Рефлекторный ответ",
      "definition": "Закономерная реакция, которую запускает определённый сенсорный вход через нервную цепь; её величина зависит от состояния цепи."
    },
    "EN": {
      "term": "Reflex response",
      "definition": "A reproducible response initiated by a sensory input through a neural circuit; its magnitude depends on circuit state."
    },
    "KZ": {
      "term": "Рефлекстік жауап",
      "definition": "Сезімдік кіріс жүйкелік тізбек арқылы туғызатын заңды жауап; оның шамасы тізбектің күйіне тәуелді."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Рефлексогенная зона",
      "definition": "Область, раздражение которой при подходящих условиях вызывает данный рефлекс, поскольку она содержит соответствующие чувствительные окончания."
    },
    "EN": {
      "term": "Reflexogenic zone",
      "definition": "A region whose stimulation can elicit a particular reflex because it contains the relevant sensory endings."
    },
    "KZ": {
      "term": "Рефлексогендік аймақ",
      "definition": "Тиісті сезімтал ұштар орналасқан, тітіркенгенде белгілі бір рефлексті туғыза алатын аймақ."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Сенсорная трансдукция",
      "definition": "Преобразование энергии стимула, например растяжения, в электрическое изменение рецептора."
    },
    "EN": {
      "term": "Sensory transduction",
      "definition": "Conversion of stimulus energy, such as stretch, into an electrical change in a receptor."
    },
    "KZ": {
      "term": "Сезімдік трансдукция",
      "definition": "Созылу сияқты тітіркендіргіш энергиясының рецептордағы электрлік өзгеріске айналуы."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Рецепторный потенциал",
      "definition": "Градуированное изменение напряжения чувствительного окончания или рецепторной клетки, вызванное стимулом."
    },
    "EN": {
      "term": "Receptor potential",
      "definition": "A graded voltage change evoked by a stimulus in a sensory ending or receptor cell."
    },
    "KZ": {
      "term": "Рецепторлық потенциал",
      "definition": "Тітіркендіргіш әсерінен сезімтал ұшта немесе рецептор жасушасында пайда болатын градуалды кернеу өзгерісі."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Афферентное звено",
      "definition": "Чувствительный участок дуги, передающий информацию к месту центрального переключения."
    },
    "EN": {
      "term": "Afferent limb",
      "definition": "The sensory part of an arc that conveys information toward its central relay."
    },
    "KZ": {
      "term": "Афференттік буын",
      "definition": "Ақпаратты орталық ауысу орнына жеткізетін рефлекс доғасының сезімдік бөлігі."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Центральное звено",
      "definition": "Один или несколько контактов в ЦНС, через которые сенсорный вход влияет на выходной нейрон."
    },
    "EN": {
      "term": "Central relay",
      "definition": "One or more CNS connections through which sensory input influences an output neuron."
    },
    "KZ": {
      "term": "Орталық буын",
      "definition": "Сезімдік кіріс шығыс нейронына әсер ететін ОЖЖ-дегі бір немесе бірнеше байланыс."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Эфферентное звено",
      "definition": "Путь, проводящий выходную команду от центральной цепи к эффектору; в вегетативной системе он часто включает периферический ганглий."
    },
    "EN": {
      "term": "Efferent limb",
      "definition": "The path carrying the output command from a central circuit to an effector; in autonomic pathways it often includes a peripheral ganglion."
    },
    "KZ": {
      "term": "Эфференттік буын",
      "definition": "Орталық тізбектің шығыс пәрменін эффекторға жеткізетін жол; вегетативтік жүйеде ол көбіне шеткі ганглий арқылы өтеді."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Эффектор",
      "definition": "Мышца, железа или другая ткань, которая выполняет ответ на эфферентный сигнал."
    },
    "EN": {
      "term": "Effector",
      "definition": "A muscle, gland or other tissue that carries out the response to an efferent signal."
    },
    "KZ": {
      "term": "Эффектор",
      "definition": "Эфференттік сигналға жауап беретін бұлшықет, без немесе басқа тін."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Соматический рефлекс",
      "definition": "Рефлекс, выходное звено которого управляет скелетной мышцей."
    },
    "EN": {
      "term": "Somatic reflex",
      "definition": "A reflex whose output controls skeletal muscle."
    },
    "KZ": {
      "term": "Соматикалық рефлекс",
      "definition": "Шығыс буыны қаңқа бұлшықетін басқаратын рефлекс."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Вегетативный рефлекс",
      "definition": "Рефлекс, регулирующий внутреннюю функцию через вегетативный выход, например работу сердца, гладких мышц или желёз."
    },
    "EN": {
      "term": "Autonomic reflex",
      "definition": "A reflex regulating an internal function through autonomic output to the heart, smooth muscle or glands, for example."
    },
    "KZ": {
      "term": "Вегетативтік рефлекс",
      "definition": "Жүрек, бірыңғай салалы бұлшықет немесе без сияқты ішкі ағзалардың қызметін вегетативтік шығыс арқылы реттейтін рефлекс."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Моносинаптическая связь",
      "definition": "Центральное соединение с одним синапсом между афферентом и эфферентным нейроном; другие ветви того же рефлекса могут включать интернейроны."
    },
    "EN": {
      "term": "Monosynaptic connection",
      "definition": "A central connection with one synapse between an afferent and an output neuron; other branches of the same reflex may involve interneurons."
    },
    "KZ": {
      "term": "Моносинапстық байланыс",
      "definition": "Афферент пен эфференттік нейрон арасында бір синапсы бар орталық байланыс; сол рефлекстің басқа тармақтары аралық нейрондарды қамтуы мүмкін."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Полисинаптическая цепь",
      "definition": "Центральный участок рефлекса с несколькими последовательными синапсами, обычно с участием одного или нескольких интернейронов."
    },
    "EN": {
      "term": "Polysynaptic circuit",
      "definition": "A reflex pathway with several central synapses in series, usually involving one or more interneurons."
    },
    "KZ": {
      "term": "Полисинапстық тізбек",
      "definition": "Орталық бөлігінде бірнеше тізбекті синапс бар, әдетте бір не бірнеше аралық нейрон қатысатын рефлекс жолы."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Спинальный интернейрон",
      "definition": "Нейрон в спинном мозге, который переключает или изменяет сигналы между афферентами, мотонейронами и другими нейронами сети."
    },
    "EN": {
      "term": "Spinal interneuron",
      "definition": "A spinal neuron that relays or modifies signals among afferents, motor neurons and other network cells."
    },
    "KZ": {
      "term": "Жұлынның аралық нейроны",
      "definition": "Афференттер, мотонейрондар және желінің басқа жасушалары арасында сигналды беретін немесе өзгертетін жұлын нейроны."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Рефлекс растяжения",
      "definition": "Ответ, при котором растяжение активирует мышечные веретёна и при подходящем состоянии цепи усиливает сокращение растянутой мышцы."
    },
    "EN": {
      "term": "Stretch reflex",
      "definition": "A response in which stretch activates muscle spindles and, when the circuit permits, increases contraction of the stretched muscle."
    },
    "KZ": {
      "term": "Созылу рефлексі",
      "definition": "Созылу бұлшықет ұршықтарын белсендіріп, тізбек күйі мүмкіндік берсе, созылған бұлшықеттің жиырылуын күшейтетін жауап."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Коленный рефлекс",
      "definition": "Краткое сокращение четырёхглавой мышцы после удара по сухожилию надколенника. Пусковой сигнал возникает в мышечных веретёнах, а не в зоне удара как таковой."
    },
    "EN": {
      "term": "Patellar reflex",
      "definition": "Brief quadriceps contraction after a patellar tendon tap. The trigger is stretch of muscle spindles rather than the impact site itself."
    },
    "KZ": {
      "term": "Тізе рефлексі",
      "definition": "Тізе тобығының сіңірін соққылағаннан кейін төртбасты бұлшықеттің қысқа жиырылуы. Бастапқы сигнал соққы орнынан емес, созылған бұлшықет ұршықтарынан келеді."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Альфа-мотонейрон",
      "definition": "Мотонейрон, который активирует экстрафузальные мышечные волокна и непосредственно влияет на развиваемую мышцей силу."
    },
    "EN": {
      "term": "Alpha motor neuron",
      "definition": "A motor neuron that activates extrafusal muscle fibers and directly influences muscle force."
    },
    "KZ": {
      "term": "Альфа-мотонейрон",
      "definition": "Экстрафузалды бұлшықет талшықтарын белсендіріп, бұлшықет өндіретін күшке тікелей әсер ететін мотонейрон."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Мышца-синергист",
      "definition": "Мышца, которая помогает выполнить нужное действие. Её роль определяется задачей и может меняться между движениями."
    },
    "EN": {
      "term": "Synergist muscle",
      "definition": "A muscle that assists a particular action. Its role depends on the task and may change between movements."
    },
    "KZ": {
      "term": "Синергист бұлшықет",
      "definition": "Белгілі бір қимылды орындауға көмектесетін бұлшықет. Оның рөлі тапсырмаға тәуелді және қимылға қарай өзгеруі мүмкін."
    }
  },
  {
    "anchor": "reflex-arc-physiology",
    "RU": {
      "term": "Мышца-антагонист",
      "definition": "Мышца, действие которой противоположно рассматриваемому движению. При рефлексе её активность может снижаться через интернейрон."
    },
    "EN": {
      "term": "Antagonist muscle",
      "definition": "A muscle whose action opposes the movement in question. An interneuron can reduce its activity during a reflex."
    },
    "KZ": {
      "term": "Антагонист бұлшықет",
      "definition": "Қарастырылған қимылға қарсы әрекет ететін бұлшықет. Рефлекс кезінде оның белсенділігі аралық нейрон арқылы азаюы мүмкін."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Латентность рефлекса",
      "definition": "Время от начала стимула до начала измеренного ответа; включает преобразование стимула, проведение, синапсы и измеряемый выход."
    },
    "EN": {
      "term": "Reflex latency",
      "definition": "Time from stimulus onset to the start of the measured response, including transduction, conduction, synaptic and output delays."
    },
    "KZ": {
      "term": "Рефлекс кідірісі",
      "definition": "Тітіркендіргіш басталғаннан өлшенген жауап басталғанға дейінгі уақыт; оған трансдукция, өткізу, синапстық және шығыс кідірістері кіреді."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Нисходящая модуляция",
      "definition": "Влияние команд из вышележащих отделов на возбудимость рефлекторной цепи, не обязательно меняющее её анатомический путь."
    },
    "EN": {
      "term": "Descending modulation",
      "definition": "An influence from higher centers that changes reflex circuit excitability without necessarily changing its anatomical path."
    },
    "KZ": {
      "term": "Төмендейтін модуляция",
      "definition": "Жоғары бөлімдерден келетін, рефлекс тізбегінің қозғыштығын өзгертетін, бірақ анатомиялық жолын міндетті түрде өзгертпейтін әсер."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Рефлекторная возбудимость",
      "definition": "Готовность цепи отвечать на стимул в данных условиях; величина ответа зависит не только от рецептора, но и от состояния центра и эффектора."
    },
    "EN": {
      "term": "Reflex excitability",
      "definition": "A circuit's readiness to respond to a stimulus under given conditions; response size reflects central and effector states as well as the receptor."
    },
    "KZ": {
      "term": "Рефлекстік қозғыштық",
      "definition": "Белгілі жағдайда тізбектің тітіркендіргішке жауап беруге дайындығы; жауап шамасына рецептордан бөлек орталық пен эффектор күйі ықпал етеді."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Арефлексия",
      "definition": "Отсутствие исследуемого рефлекса при выполнении адекватной пробы. Одна такая находка не показывает, какое звено нарушено."
    },
    "EN": {
      "term": "Areflexia",
      "definition": "Absence of a tested reflex with an adequate stimulus and technique. The finding alone does not locate the affected part of the arc."
    },
    "KZ": {
      "term": "Арефлексия",
      "definition": "Тітіркендіргіш пен тексеру әдісі жеткілікті болғанда зерттелген рефлекстің болмауы. Бұл белгі жалғыз өзі доғаның зақымданған бөлігін көрсетпейді."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Проприоцепция",
      "definition": "Сенсорная информация о положении, движении и механической нагрузке частей тела; формируется несколькими классами рецепторов."
    },
    "EN": {
      "term": "Proprioception",
      "definition": "Sensory information about body position, movement and mechanical load, arising from several receptor classes."
    },
    "KZ": {
      "term": "Проприоцепция",
      "definition": "Дене бөліктерінің қалпы, қозғалысы мен механикалық жүктемесі туралы бірнеше рецептор түрінен келетін сезімдік ақпарат."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Мышечное веретено",
      "definition": "Рецептор в скелетной мышце, чувствительный к её длине и изменению длины. Его чувствительность регулируется двигательным выходом."
    },
    "EN": {
      "term": "Muscle spindle",
      "definition": "A receptor in skeletal muscle sensitive to length and changes in length. Motor output can regulate its sensitivity."
    },
    "KZ": {
      "term": "Бұлшықет ұршығы",
      "definition": "Қаңқа бұлшықетінің ұзындығы мен ұзындық өзгерісіне сезімтал рецептор. Оның сезімталдығы қозғалтқыш шығыс арқылы реттеледі."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Интрафузальное волокно",
      "definition": "Специализированное мышечное волокно внутри веретена. Сокращение его полюсов меняет натяжение чувствительной области."
    },
    "EN": {
      "term": "Intrafusal fiber",
      "definition": "A specialized muscle fiber inside a spindle. Contraction at its ends alters tension around the sensory region."
    },
    "KZ": {
      "term": "Интрафузалды талшық",
      "definition": "Ұршықтың ішіндегі маманданған бұлшықет талшығы. Оның ұштары жиырылғанда сезімтал аймақтың керілуі өзгереді."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Экстрафузальное волокно",
      "definition": "Скелетное мышечное волокно вне веретена, формирующее основную силу мышцы и получающее иннервацию от альфа-мотонейронов."
    },
    "EN": {
      "term": "Extrafusal fiber",
      "definition": "A skeletal muscle fiber outside the spindle that generates most muscle force and is innervated by alpha motor neurons."
    },
    "KZ": {
      "term": "Экстрафузалды талшық",
      "definition": "Ұршықтан тыс орналасып, бұлшықеттің негізгі күшін өндіретін және альфа-мотонейрондармен жүйкеленетін қаңқа бұлшықет талшығы."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Афферент группы Ia",
      "definition": "Первичное чувствительное волокно мышечного веретена, особенно реагирующее на изменение длины и скорость растяжения."
    },
    "EN": {
      "term": "Group Ia afferent",
      "definition": "A primary spindle sensory fiber especially responsive to changes in length and stretch velocity."
    },
    "KZ": {
      "term": "Ia тобындағы афферент",
      "definition": "Ұзындық өзгерісіне және созылу жылдамдығына ерекше сезімтал бұлшықет ұршығының алғашқы сезімдік талшығы."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Афферент группы II",
      "definition": "Вторичное чувствительное волокно веретена, особенно полезное для передачи информации об удерживаемой длине мышцы."
    },
    "EN": {
      "term": "Group II afferent",
      "definition": "A secondary spindle sensory fiber particularly useful in signaling maintained muscle length."
    },
    "KZ": {
      "term": "II топтағы афферент",
      "definition": "Бұлшықеттің сақталып тұрған ұзындығы туралы ақпаратты жеткізетін ұршықтың екіншілік сезімдік талшығы."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Гамма-мотонейрон",
      "definition": "Мотонейрон, изменяющий натяжение интрафузальных волокон и тем самым настраивающий чувствительность веретена."
    },
    "EN": {
      "term": "Gamma motor neuron",
      "definition": "A motor neuron that adjusts intrafusal tension and thereby tunes spindle sensitivity."
    },
    "KZ": {
      "term": "Гамма-мотонейрон",
      "definition": "Интрафузалды талшықтардың керілуін өзгертіп, ұршықтың сезімталдығын реттейтін мотонейрон."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Альфа-гамма коактивация",
      "definition": "Согласованное включение альфа- и гамма-мотонейронов, позволяющее веретену оставаться чувствительным при укорочении мышцы."
    },
    "EN": {
      "term": "Alpha–gamma coactivation",
      "definition": "Coordinated activation of alpha and gamma motor neurons that helps the spindle retain sensitivity as the muscle shortens."
    },
    "KZ": {
      "term": "Альфа-гамма бірлескен белсенуі",
      "definition": "Бұлшықет қысқарғанда ұршық сезімталдығын сақтауға көмектесетін альфа- және гамма-мотонейрондардың үйлесімді белсенуі."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Сухожильный орган Гольджи",
      "definition": "Рецептор в области мышечно-сухожильного соединения, передающий информацию о натяжении через афференты Ib."
    },
    "EN": {
      "term": "Golgi tendon organ",
      "definition": "A receptor near the musculotendinous junction that conveys information about tension via Ib afferents."
    },
    "KZ": {
      "term": "Гольджи сіңір мүшесі",
      "definition": "Бұлшықет пен сіңір түйіскен аймақта орналасқан, керілу туралы ақпаратты Ib афференттері арқылы жеткізетін рецептор."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Афферент группы Ib",
      "definition": "Чувствительное волокно сухожильного органа Гольджи. Результат его активации зависит от задачи и состояния сети."
    },
    "EN": {
      "term": "Group Ib afferent",
      "definition": "The sensory fiber of a Golgi tendon organ. Its motor effect depends on the task and the state of the circuit."
    },
    "KZ": {
      "term": "Ib тобындағы афферент",
      "definition": "Гольджи сіңір мүшесінің сезімдік талшығы. Белсенуінің қимылға әсері тапсырмаға және тізбектің күйіне тәуелді."
    }
  },
  {
    "anchor": "stretch-and-golgi",
    "RU": {
      "term": "Кодирование натяжения",
      "definition": "Представление силовой нагрузки в импульсации афферента, например Ib при действии нагрузки на сухожильный орган."
    },
    "EN": {
      "term": "Tension coding",
      "definition": "Representation of mechanical tension in an afferent's firing, such as Ib firing when its tendon organ is loaded."
    },
    "KZ": {
      "term": "Керілу туралы кодтау",
      "definition": "Механикалық керілудің афферент импульстарымен берілуі; мысалы, сіңір мүшесіне күш түскендегі Ib импульстары."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Нейтральный стимул",
      "definition": "Сигнал, который до обучения не вызывает изучаемой реакции. Он может вызывать другие реакции, не относящиеся к данной пробе."
    },
    "EN": {
      "term": "Neutral stimulus",
      "definition": "A cue that does not initially elicit the response under study. It can still produce other responses outside the assay."
    },
    "KZ": {
      "term": "Бейтарап тітіркендіргіш",
      "definition": "Үйретуге дейін зерттеліп отырған жауапты тудырмайтын белгі. Ол сынаққа қатысы жоқ басқа жауаптар туғызуы мүмкін."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Безусловный стимул",
      "definition": "Стимул, который вызывает исходную реакцию без специального обучения данной ассоциации."
    },
    "EN": {
      "term": "Unconditioned stimulus",
      "definition": "A stimulus that elicits the original response without training for that association."
    },
    "KZ": {
      "term": "Шартсыз тітіркендіргіш",
      "definition": "Осы байланысқа арнайы үйретусіз бастапқы жауапты туғызатын тітіркендіргіш."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Условный стимул",
      "definition": "Ранее нейтральный сигнал, который после обучения предсказывает другое событие и способен вызвать условную реакцию."
    },
    "EN": {
      "term": "Conditioned stimulus",
      "definition": "A formerly neutral cue that predicts another event after training and can elicit a conditioned response."
    },
    "KZ": {
      "term": "Шартты тітіркендіргіш",
      "definition": "Үйретуден соң басқа оқиғаны алдын ала білдіріп, шартты жауап туғыза алатын бұрынғы бейтарап белгі."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Безусловная реакция",
      "definition": "Реакция на безусловный стимул, не требующая предварительного усвоения связи между двумя сигналами."
    },
    "EN": {
      "term": "Unconditioned response",
      "definition": "A response to the unconditioned stimulus that does not require prior learning of the cue–event association."
    },
    "KZ": {
      "term": "Шартсыз жауап",
      "definition": "Екі сигнал арасындағы байланысты алдын ала үйренбей-ақ шартсыз тітіркендіргішке пайда болатын жауап."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Условная реакция",
      "definition": "Реакция на приобретённый предсказывающий сигнал, оцениваемая без предъявления безусловного стимула в самой пробе."
    },
    "EN": {
      "term": "Conditioned response",
      "definition": "A response to a learned predictive cue, measured in a test trial without presenting the unconditioned stimulus."
    },
    "KZ": {
      "term": "Шартты жауап",
      "definition": "Үйренген болжамдық белгіге берілетін жауап; сынақ кезінде шартсыз тітіркендіргішті ұсынбай өлшенеді."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Ассоциативное обучение",
      "definition": "Изменение поведения вследствие усвоения связи между событиями; в классическом опыте сигнал начинает предсказывать другое событие."
    },
    "EN": {
      "term": "Associative learning",
      "definition": "Behavioral change after learning a relationship between events; in classical conditioning a cue comes to predict another event."
    },
    "KZ": {
      "term": "Ассоциациялық үйрену",
      "definition": "Оқиғалар байланысын меңгеру нәтижесінде мінез-құлықтың өзгеруі; классикалық тәжірибеде белгі басқа оқиғаны алдын ала білдіре бастайды."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Приобретение условной реакции",
      "definition": "Этап, на котором при обучении ответ на предсказывающий сигнал становится вероятнее или выраженнее."
    },
    "EN": {
      "term": "Acquisition of a conditioned response",
      "definition": "The training phase in which a response to a predictive cue becomes more likely or pronounced."
    },
    "KZ": {
      "term": "Шартты жауаптың қалыптасуы",
      "definition": "Үйрету барысында болжамдық белгіге жауап беру ықтималдығы немесе жауап айқындығы артатын кезең."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Контроль без спаривания",
      "definition": "Сравнительное условие, в котором оба стимула предъявляют, но их не связывают предсказуемой последовательностью; помогает отличить ассоциацию от общего возбуждения."
    },
    "EN": {
      "term": "Unpaired control",
      "definition": "A comparison condition exposing subjects to both stimuli without a predictive pairing, helping distinguish associative learning from general arousal."
    },
    "KZ": {
      "term": "Жұптастырылмаған бақылау",
      "definition": "Екі тітіркендіргіш те берілетін, бірақ болжамды реттілікпен байланыстырылмайтын салыстыру шарты; ассоциацияны жалпы қозудан ажыратуға көмектеседі."
    }
  },
  {
    "anchor": "conditioned-reflexes",
    "RU": {
      "term": "Различение стимулов",
      "definition": "Обучение отвечать сильнее на сигнал, предсказывающий событие, чем на похожий сигнал, который его не предсказывает."
    },
    "EN": {
      "term": "Stimulus discrimination",
      "definition": "Learning to respond more strongly to a cue that predicts an event than to a similar cue that does not."
    },
    "KZ": {
      "term": "Тітіркендіргіштерді ажырату",
      "definition": "Оқиғаны алдын ала білдіретін белгіге, оны білдірмейтін ұқсас белгіге қарағанда, күштірек жауап беруді үйрену."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Привыкание",
      "definition": "Неассоциативное уменьшение ответа на повторяющийся стимул, не объясняемое одним лишь утомлением мышцы или рецептора."
    },
    "EN": {
      "term": "Habituation",
      "definition": "A nonassociative decline in response to repeated stimulation that is not accounted for solely by muscle or receptor fatigue."
    },
    "KZ": {
      "term": "Дағдылану",
      "definition": "Қайталанатын тітіркендіргішке жауаптың ассоциациясыз төмендеуі; оны бұлшықет не рецептор шаршауымен ғана түсіндіруге болмайды."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Сенситизация",
      "definition": "Неассоциативное усиление ответа после воздействия, например после сильного стимула, без необходимости обучать связи двух событий."
    },
    "EN": {
      "term": "Sensitization",
      "definition": "A nonassociative increase in responsiveness after stimulation, for example after a strong stimulus, without learning a cue–event pairing."
    },
    "KZ": {
      "term": "Сенситизация",
      "definition": "Мысалы, күшті тітіркендіргіштен кейін жауаптың ассоциациясыз артуы; екі оқиғаны байланыстыра үйрету қажет емес."
    }
  },
  {
    "anchor": "conditioned-learning",
    "RU": {
      "term": "Возобновление после угасания",
      "definition": "Повторное появление условной реакции при смене контекста после угасания; показывает, что уменьшение ответа не обязательно стирает исходное научение."
    },
    "EN": {
      "term": "Renewal after extinction",
      "definition": "Return of a conditioned response after extinction when the context changes, showing that reduced responding need not erase original learning."
    },
    "KZ": {
      "term": "Өшуден кейін жауаптың қайта пайда болуы",
      "definition": "Өшуден кейін орта өзгергенде шартты жауаптың қайта көрінуі; жауаптың азаюы бастапқы үйренуді міндетті түрде жоймайтынын көрсетеді."
    }
  }
] as const;

export function applyR10ReflexGlossary(moduleId: number, language: Language, lesson: SectionLesson | undefined): SectionLesson | undefined {
  if (moduleId !== 7 || lesson?.kind !== "glossary") return lesson;
  if (lesson.terms.length !== 5) throw new Error("R10 glossary baseline differs");
  const normalized = (t: string) => t.normalize("NFKC").trim().toLocaleLowerCase();
  const existing = new Set(lesson.terms.map(item => normalized(item.term)));
  const append = m7Terms.map(({anchor, ...translations}, i) => {
    const item = translations[language];
    const key = normalized(item.term);
    if (existing.has(key)) throw new Error("Duplicate R10 term: " + item.term);
    existing.add(key);
    return {id: "r10-m7-term-" + (i + 1), ...item, target: {section: "theory" as const, anchor}};
  });
  const anchors: Record<string,string> = {
    "module-7-extra-term-1": "conditioned-reflexes",
    "module-7-extra-term-2": "conditioned-reflexes",
    "module-7-extra-term-3": "conditioned-learning",
  };
  const original = lesson.terms.map(x => anchors[x.id] ? {...x, target:{section:"theory" as const, anchor:anchors[x.id]}} : x);
  return {...lesson, terms: [...original, ...append]};
}
