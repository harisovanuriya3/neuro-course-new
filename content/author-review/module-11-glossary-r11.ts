import type { Language, SectionLesson } from "../types";
const entries = [
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Первичная моторная кора (M1)",
      "definition": "Область преимущественно в прецентральной извилине; её нисходящие сигналы участвуют в выполнении движений."
    },
    "EN": {
      "term": "Primary motor cortex (M1)",
      "definition": "A region mainly in the precentral gyrus whose descending output contributes to movement execution."
    },
    "KZ": {
      "term": "Бастапқы қозғалтқыш қыртыс (M1)",
      "definition": "Негізінен прецентралды иірімдегі, төмендеуші сигналдары қимыл орындауға қатысатын аймақ."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Премоторная кора",
      "definition": "Области кпереди от M1, участвующие в подготовке движений, в том числе по внешним сигналам."
    },
    "EN": {
      "term": "Premotor cortex",
      "definition": "Areas anterior to M1 involved in preparing movements, including those guided by external cues."
    },
    "KZ": {
      "term": "Премоторлық қыртыс",
      "definition": "M1-дің алдындағы, соның ішінде сыртқы белгілер бойынша қимылды дайындайтын аймақтар."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Дополнительная моторная область",
      "definition": "Медиальная лобная область, участвующая в построении последовательностей и координации обеих рук."
    },
    "EN": {
      "term": "Supplementary motor area",
      "definition": "A medial frontal area contributing to movement sequences and coordination of both hands."
    },
    "KZ": {
      "term": "Қосымша қозғалтқыш аймақ",
      "definition": "Қимыл ретін құруға және екі қолды үйлестіруге қатысатын маңдай қыртысының медиалды аймағы."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Моторная соматотопия",
      "definition": "Упорядоченное, но частично перекрывающееся представительство частей тела в моторных областях."
    },
    "EN": {
      "term": "Motor somatotopy",
      "definition": "The ordered yet overlapping representation of body parts in motor cortical areas."
    },
    "KZ": {
      "term": "Қозғалтқыш соматотопия",
      "definition": "Дене бөліктерінің моторлық қыртыста ретпен әрі ішінара қабаттаса бейнеленуі."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Клетка Беца",
      "definition": "Крупный пирамидный нейрон V слоя M1; только одна из групп кортикоспинальных нейронов."
    },
    "EN": {
      "term": "Betz cell",
      "definition": "A giant layer V pyramidal neuron in M1, representing only one subset of corticospinal neurons."
    },
    "KZ": {
      "term": "Бец жасушасы",
      "definition": "M1-дің V қабатындағы ірі пирамидалы нейрон; кортикоспиналдық нейрондардың бір бөлігін ғана құрайды."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Кортикоспинальный тракт",
      "definition": "Нисходящий путь от коры к спинному мозгу, особенно важный для точных произвольных движений пальцев."
    },
    "EN": {
      "term": "Corticospinal tract",
      "definition": "A descending cortical pathway to the spinal cord, particularly important for skilled voluntary finger movements."
    },
    "KZ": {
      "term": "Кортикоспиналдық жол",
      "definition": "Қыртыстан жұлынға түсетін, әсіресе саусақтың дәл ерікті қимылдарына маңызды жол."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Пирамидный перекрёст",
      "definition": "Переход большинства кортикоспинальных волокон на другую сторону в каудальной части продолговатого мозга."
    },
    "EN": {
      "term": "Pyramidal decussation",
      "definition": "The crossing of most corticospinal fibers in the caudal medulla."
    },
    "KZ": {
      "term": "Пирамидалар айқасуы",
      "definition": "Кортикоспиналдық талшықтардың көбі сопақша мидың төменгі бөлігінде қарсы жаққа өтетін айқас."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Латеральный кортикоспинальный тракт",
      "definition": "Пучок волокон, перекрестившихся в пирамидах, спускающийся в боковом канатике."
    },
    "EN": {
      "term": "Lateral corticospinal tract",
      "definition": "A bundle of fibers crossing at the pyramids and descending in the lateral funiculus."
    },
    "KZ": {
      "term": "Латералды кортикоспиналдық жол",
      "definition": "Пирамидаларда айқасқан, жұлынның бүйір бағанымен түсетін талшықтар будасы."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Передний кортикоспинальный тракт",
      "definition": "Пучок волокон, не перекрестившихся в пирамидах; многие из них пересекаются на спинальном уровне."
    },
    "EN": {
      "term": "Anterior corticospinal tract",
      "definition": "A bundle that does not cross at the pyramids; many of its fibers cross at spinal levels."
    },
    "KZ": {
      "term": "Алдыңғы кортикоспиналдық жол",
      "definition": "Пирамидаларда айқаспаған талшықтар будасы; олардың көбі жұлын деңгейінде айқасады."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Кортикоядерный путь",
      "definition": "Нисходящая проекция коры к двигательным ядрам черепных нервов; многие из этих ядер получают вход от обоих полушарий."
    },
    "EN": {
      "term": "Corticobulbar tract",
      "definition": "A descending cortical projection to cranial motor nuclei, many of which receive bilateral input."
    },
    "KZ": {
      "term": "Кортикоядролық жол",
      "definition": "Қыртыстан бассүйек жүйкелерінің қозғалтқыш ядроларына түсетін жол; көптеген ядро екі ми сыңарынан да сигнал алады."
    }
  },
  {
    "anchor": "motor-cortex-organization",
    "RU": {
      "term": "Изолированное движение пальца",
      "definition": "Движение одного пальца при ограниченном движении остальных, частично зависящее от кортикоспинального контроля."
    },
    "EN": {
      "term": "Finger individuation",
      "definition": "Movement of one finger with limited movement of others, depending in part on corticospinal control."
    },
    "KZ": {
      "term": "Саусақтың дара қимылы",
      "definition": "Басқа саусақтарды көп қозғалтпай бір саусақты қимылдату; ішінара кортикоспиналдық басқаруға тәуелді."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Альфа-мотонейрон",
      "definition": "Мотонейрон спинного мозга или ствола, иннервирующий экстрафузальные волокна скелетной мышцы."
    },
    "EN": {
      "term": "Alpha motor neuron",
      "definition": "A spinal or brainstem motor neuron innervating extrafusal skeletal muscle fibers."
    },
    "KZ": {
      "term": "Альфа-мотонейрон",
      "definition": "Қаңқа бұлшықетінің экстрафузалдық талшықтарын жүйкелендіретін жұлынның не ми сабауының мотонейроны."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Двигательная единица",
      "definition": "Один альфа-мотонейрон и все иннервируемые им экстрафузальные волокна."
    },
    "EN": {
      "term": "Motor unit",
      "definition": "One alpha motor neuron and all the extrafusal fibers it innervates."
    },
    "KZ": {
      "term": "Қозғалтқыш бірлік",
      "definition": "Бір альфа-мотонейрон мен ол жүйкелендіретін барлық экстрафузалдық талшықтар."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Пул мотонейронов",
      "definition": "Все мотонейроны одной мышцы, чья совместная активность влияет на силу её сокращения."
    },
    "EN": {
      "term": "Motor neuron pool",
      "definition": "The motor neurons of one muscle, whose combined activity influences the force produced."
    },
    "KZ": {
      "term": "Мотонейрондар пулы",
      "definition": "Бір бұлшықетті жүйкелендіретін мотонейрондар, олардың бірлескен белсенділігі жиырылу күшіне әсер етеді."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Рекрутирование двигательных единиц",
      "definition": "Включение дополнительных двигательных единиц при изменении требований к силе или движению."
    },
    "EN": {
      "term": "Motor unit recruitment",
      "definition": "Activation of additional motor units as force or movement requirements change."
    },
    "KZ": {
      "term": "Қозғалтқыш бірліктерді іске қосу",
      "definition": "Күш не қимыл талабы өзгергенде қосымша қозғалтқыш бірліктердің белсенуі."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Принцип размера Хеннемана",
      "definition": "Во многих движениях при усилении общего входа малые низкопороговые мотонейроны включаются раньше крупных."
    },
    "EN": {
      "term": "Henneman size principle",
      "definition": "In many movements, increasing common input recruits small low-threshold motor neurons before larger ones."
    },
    "KZ": {
      "term": "Хеннеманның өлшем қағидасы",
      "definition": "Көптеген қимылда ортақ кіріс күшейгенде табалдырығы төмен кіші мотонейрондар ірілерінен бұрын белсенеді."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Порог рекрутирования",
      "definition": "Уровень усилия или входного воздействия, при котором ранее молчавшая двигательная единица начинает разряжаться в заданных условиях."
    },
    "EN": {
      "term": "Recruitment threshold",
      "definition": "The force or input level at which a previously silent motor unit starts firing under specified conditions."
    },
    "KZ": {
      "term": "Іске қосылу табалдырығы",
      "definition": "Берілген жағдайда бұрын белсенді болмаған қозғалтқыш бірлік разряд бере бастайтын күш не кіріс деңгейі."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Частотное кодирование силы",
      "definition": "Изменение силы через частоту разрядов уже активных двигательных единиц, а не только через их число."
    },
    "EN": {
      "term": "Motor unit rate coding",
      "definition": "Adjustment of force through firing rates of active motor units rather than their number alone."
    },
    "KZ": {
      "term": "Күшті жиілікпен кодтау",
      "definition": "Күштің белсенді бірліктердің саны арқылы ғана емес, олардың разряд жиілігі арқылы реттелуі."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Временная суммация сокращений",
      "definition": "Наложение механических ответов, когда повторное возбуждение возникает до полного расслабления."
    },
    "EN": {
      "term": "Temporal summation of twitches",
      "definition": "Overlap of mechanical responses when excitation recurs before complete relaxation."
    },
    "KZ": {
      "term": "Жиырылулардың уақыттық қосылуы",
      "definition": "Толық босаңсуға дейін қайта қозу туғанда механикалық жауаптардың қабаттасуы."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Коэффициент иннервации",
      "definition": "Число мышечных волокон, получающих иннервацию от одного мотонейрона."
    },
    "EN": {
      "term": "Innervation ratio",
      "definition": "The number of muscle fibers innervated by one motor neuron."
    },
    "KZ": {
      "term": "Жүйкелену коэффициенті",
      "definition": "Бір мотонейрон жүйкелендіретін бұлшықет талшықтарының саны."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Поверхностная электромиография (ЭМГ)",
      "definition": "Регистрация электрической активности мышечных волокон электродами с кожи; не прямое измерение силы."
    },
    "EN": {
      "term": "Surface electromyography (sEMG)",
      "definition": "Recording muscle fiber electrical activity with skin electrodes; not a direct force measurement."
    },
    "KZ": {
      "term": "Беткей электромиография (ЭМГ)",
      "definition": "Тері электродтарымен бұлшықет талшықтарының электрлік белсенділігін тіркеу; күшті тікелей өлшемейді."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Потенциал двигательной единицы",
      "definition": "Суммарный сигнал активированных волокон одной единицы в области регистрации электрода."
    },
    "EN": {
      "term": "Motor unit action potential",
      "definition": "The combined signal of activated fibers of one motor unit in the electrode's recording field."
    },
    "KZ": {
      "term": "Қозғалтқыш бірліктің әрекет потенциалы",
      "definition": "Электрод тіркейтін аймақтағы бір қозғалтқыш бірліктің белсенді талшықтарының жиынтық сигналы."
    }
  },
  {
    "anchor": "motor-unit-recruitment",
    "RU": {
      "term": "Нервно-мышечный синапс",
      "definition": "Место контакта моторного аксона со скелетным волокном, в котором ацетилхолин передаёт сигнал мышце."
    },
    "EN": {
      "term": "Neuromuscular junction",
      "definition": "The site where a motor axon signals to a skeletal muscle fiber via acetylcholine."
    },
    "KZ": {
      "term": "Жүйке-бұлшықет синапсы",
      "definition": "Мотонейрон аксоны ацетилхолин арқылы қаңқа бұлшықеті талшығына сигнал беретін түйіспе."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Верхний мотонейрон",
      "definition": "Центральный нейрон, влияющий по нисходящим путям на двигательные цепи ствола или спинного мозга."
    },
    "EN": {
      "term": "Upper motor neuron",
      "definition": "A central neuron whose descending output influences brainstem or spinal motor circuits."
    },
    "KZ": {
      "term": "Жоғарғы мотонейрон",
      "definition": "Төмендеуші сигналдары ми сабауының не жұлынның қозғалтқыш тізбектеріне әсер ететін орталық нейрон."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Нижний мотонейрон",
      "definition": "Нейрон переднего рога или двигательного ядра ствола, чей аксон непосредственно иннервирует мышцу."
    },
    "EN": {
      "term": "Lower motor neuron",
      "definition": "A ventral horn or brainstem motor neuron whose axon directly innervates skeletal muscle."
    },
    "KZ": {
      "term": "Төменгі мотонейрон",
      "definition": "Аксоны қаңқа бұлшықетін тікелей жүйкелендіретін алдыңғы мүйіз не ми сабауы қозғалтқыш ядросының нейроны."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Парез",
      "definition": "Частичное снижение произвольной мышечной силы, в отличие от полной её утраты."
    },
    "EN": {
      "term": "Paresis",
      "definition": "Partial reduction in voluntary muscle strength rather than total loss."
    },
    "KZ": {
      "term": "Парез",
      "definition": "Ерікті бұлшықет күшінің толық жоғалуы емес, ішінара төмендеуі."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Мышечный тонус",
      "definition": "Сопротивление расслабленной конечности пассивному движению, зависящее от нервных и механических факторов."
    },
    "EN": {
      "term": "Muscle tone",
      "definition": "Resistance of a relaxed limb to passive movement, reflecting neural and mechanical factors."
    },
    "KZ": {
      "term": "Бұлшықет тонусы",
      "definition": "Босаңсыған аяқ-қолдың пассивті қимылға қарсылығы; жүйкелік және механикалық факторларға тәуелді."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Спастичность",
      "definition": "Скоростезависимое усиление сопротивления пассивному растяжению, включающее рефлекторный компонент."
    },
    "EN": {
      "term": "Spasticity",
      "definition": "A velocity-dependent increase in resistance to passive stretch with a reflex component."
    },
    "KZ": {
      "term": "Спастикалылық",
      "definition": "Пассивті созу жылдамдығы артқанда күшейетін, рефлекстік құраушысы бар қарсылық."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Гипотония",
      "definition": "Пониженное сопротивление пассивному движению, возможное при периферических и некоторых центральных поражениях."
    },
    "EN": {
      "term": "Hypotonia",
      "definition": "Low resistance to passive movement, possible with peripheral and certain central lesions."
    },
    "KZ": {
      "term": "Гипотония",
      "definition": "Шеткі және кейбір орталық зақымдарда мүмкін болатын пассивті қимылға қарсылықтың төмендеуі."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Гиперрефлексия",
      "definition": "Усиление сухожильных рефлексов, например после изменения нисходящей регуляции."
    },
    "EN": {
      "term": "Hyperreflexia",
      "definition": "Exaggerated deep tendon reflexes, for example after altered descending regulation."
    },
    "KZ": {
      "term": "Гиперрефлексия",
      "definition": "Мысалы, төмендеуші реттелу өзгергеннен кейін терең сіңір рефлекстерінің күшеюі."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Гипорефлексия",
      "definition": "Ослабление сухожильных рефлексов, возможное при нарушении афферентного или эфферентного звена."
    },
    "EN": {
      "term": "Hyporeflexia",
      "definition": "Reduced tendon reflexes, which can arise from disruption of the afferent or efferent limb."
    },
    "KZ": {
      "term": "Гипорефлексия",
      "definition": "Афференттік не эфференттік буын бұзылғанда болуы мүмкін сіңір рефлекстерінің әлсіреуі."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Разгибательный подошвенный ответ (симптом Бабинского)",
      "definition": "Разгибание большого пальца при штриховом раздражении подошвы; у взрослого может указывать на дисфункцию кортикоспинальной системы."
    },
    "EN": {
      "term": "Extensor plantar response (Babinski sign)",
      "definition": "Extension of the great toe after stroking the sole; in an adult it can suggest corticospinal dysfunction."
    },
    "KZ": {
      "term": "Табанның жазылу жауабы (Бабинский белгісі)",
      "definition": "Табанды сызып тітіркендіргенде бас бармақ жазылады; ересекте кортикоспиналдық жүйе бұзылысын көрсетуі мүмкін."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Клонус",
      "definition": "Серия ритмичных непроизвольных сокращений после быстрого растяжения мышцы при его удержании."
    },
    "EN": {
      "term": "Clonus",
      "definition": "Rhythmic involuntary contractions after a rapid stretch that is maintained."
    },
    "KZ": {
      "term": "Клонус",
      "definition": "Бұлшықетті жылдам созып, сол қалыпта ұстағанда пайда болатын ырғақты еріксіз жиырылулар."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Фасцикуляция",
      "definition": "Непроизвольный разряд одной двигательной единицы, который может выглядеть как локальное подёргивание и сам по себе не определяет диагноз."
    },
    "EN": {
      "term": "Fasciculation",
      "definition": "An involuntary motor unit discharge that may appear as a brief local twitch and is not diagnostic alone."
    },
    "KZ": {
      "term": "Фасцикуляция",
      "definition": "Жергілікті қысқа бұлшықет тартылуы түрінде көрінуі мүмкін еріксіз бірлік разряды; жалғыз өзі диагноз қойғызбайды."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Денервационная атрофия",
      "definition": "Уменьшение объёма мышцы после потери двигательной иннервации, отличное от атрофии вследствие бездействия."
    },
    "EN": {
      "term": "Denervation atrophy",
      "definition": "Loss of muscle bulk after loss of motor innervation, distinct from disuse atrophy."
    },
    "KZ": {
      "term": "Денервациялық атрофия",
      "definition": "Қозғалтқыш жүйкелену жоғалғаннан кейін бұлшықет көлемінің кішіреюі; қимылсыздық атрофиясынан бөлек."
    }
  },
  {
    "anchor": "motor-system-localization",
    "RU": {
      "term": "Проба с пронаторным дрейфом",
      "definition": "При вытянутых руках ладонями вверх пронация и опускание одной руки могут выявить небольшую центральную слабость."
    },
    "EN": {
      "term": "Pronator drift test",
      "definition": "With arms outstretched palms up, involuntary pronation and lowering of one arm can reveal subtle central weakness."
    },
    "KZ": {
      "term": "Пронаторлық дрейф сынамасы",
      "definition": "Алға созылған қолдардың алақаны жоғары қарағанда бір қолдың ішке бұрылып төмен түсуі жеңіл орталық әлсіздікті көрсетуі мүмкін."
    }
  },
  {
    "anchor": "mechanism",
    "RU": {
      "term": "Двигательная цель",
      "definition": "Требуемый результат действия, которого можно достичь разными командами."
    },
    "EN": {
      "term": "Motor goal",
      "definition": "The desired outcome of an action, which can be achieved through different commands."
    },
    "KZ": {
      "term": "Қимыл мақсаты",
      "definition": "Әртүрлі пәрмен арқылы қол жеткізуге болатын әрекеттің қажетті нәтижесі."
    }
  },
  {
    "anchor": "mechanism",
    "RU": {
      "term": "Двигательный план",
      "definition": "Предварительная организация предстоящих движений, их порядка и времени."
    },
    "EN": {
      "term": "Motor plan",
      "definition": "The prepared organization of future movements, their sequence and timing."
    },
    "KZ": {
      "term": "Қимыл жоспары",
      "definition": "Алдағы қимылдардың, олардың реті мен уақытының алдын ала ұйымдастырылуы."
    }
  },
  {
    "anchor": "mechanism",
    "RU": {
      "term": "Двигательная команда",
      "definition": "Нервный сигнал, который через моторные цепи меняет активацию мышц для действия."
    },
    "EN": {
      "term": "Motor command",
      "definition": "A neural signal changing muscle activation through motor circuits to carry out an action."
    },
    "KZ": {
      "term": "Қозғалтқыш команда",
      "definition": "Әрекет үшін моторлық тізбектер арқылы бұлшықет белсенділігін өзгертетін жүйкелік сигнал."
    }
  },
  {
    "anchor": "mechanism",
    "RU": {
      "term": "Спинальный интернейрон",
      "definition": "Нейрон спинного мозга, объединяющий местные, сенсорные и нисходящие входы и влияющий на двигательный выход."
    },
    "EN": {
      "term": "Spinal interneuron",
      "definition": "A spinal neuron integrating local, sensory and descending signals that influence motor output."
    },
    "KZ": {
      "term": "Жұлын интернейроны",
      "definition": "Қозғалтқыш шығысқа әсер ететін жергілікті, сезімдік және төмендеуші сигналдарды біріктіретін жұлын нейроны."
    }
  },
  {
    "anchor": "mechanism",
    "RU": {
      "term": "Центральный генератор двигательного паттерна",
      "definition": "Сеть, способная создавать базовый двигательный ритм без ритмического входа; реальное движение уточняет обратная связь."
    },
    "EN": {
      "term": "Central pattern generator",
      "definition": "A network capable of producing a basic motor rhythm without rhythmic input; feedback refines actual movement."
    },
    "KZ": {
      "term": "Орталық қимыл ырғағының генераторы",
      "definition": "Ырғақты кіріссіз негізгі қимыл ырғағын жасайтын жүйке желісі; нақты қимылды кері байланыс реттейді."
    }
  },
  {
    "anchor": "mechanism",
    "RU": {
      "term": "Проприоцепция",
      "definition": "Ощущение положения и движения частей тела; проприоцептивные сигналы используются для коррекции движения."
    },
    "EN": {
      "term": "Proprioception",
      "definition": "The sense of body-part position and movement; its signals help correct motion."
    },
    "KZ": {
      "term": "Проприоцепция",
      "definition": "Дене бөліктерінің қалпы мен қозғалысын сезу; бұл сигналдар қимылды түзетуге көмектеседі."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Ошибка движения",
      "definition": "Разница между требуемым и фактическим движением или результатом, помогающая выполнить коррекцию."
    },
    "EN": {
      "term": "Movement error",
      "definition": "The difference between desired and actual movement or outcome, which can guide correction."
    },
    "KZ": {
      "term": "Қимыл қатесі",
      "definition": "Қажетті және нақты қимылдың не оның нәтижесінің айырмасы; ол түзетуге негіз болады."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Предвосхищающая постуральная коррекция",
      "definition": "Изменение активности мышц до движения или ожидаемого возмущения, помогающее сохранить устойчивость."
    },
    "EN": {
      "term": "Anticipatory postural adjustment",
      "definition": "A change in postural activity before movement or expected perturbation to help preserve stability."
    },
    "KZ": {
      "term": "Дене қалпын алдын ала түзету",
      "definition": "Тұрақтылықты сақтауға көмектесетін, қимылдың не күтілетін әсердің алдындағы бұлшықет белсенділігінің өзгеруі."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Реактивная постуральная коррекция",
      "definition": "Ответ после нарушения равновесия, основанный на сенсорной информации о смещении тела или опоры."
    },
    "EN": {
      "term": "Reactive postural adjustment",
      "definition": "A response after a balance disturbance, guided by sensory information about body or support displacement."
    },
    "KZ": {
      "term": "Дене қалпын реактивті түзету",
      "definition": "Тепе-теңдік бұзылған соң дене не тірек ығысуы туралы сезімдік ақпаратпен реттелетін жауап."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Постуральное возмущение",
      "definition": "Изменение условий, например сдвиг опоры, которое нарушает устойчивость и может потребовать компенсации."
    },
    "EN": {
      "term": "Postural perturbation",
      "definition": "A change such as support displacement that disrupts stability and may call for compensation."
    },
    "KZ": {
      "term": "Дене қалпын бұзатын әсер",
      "definition": "Тіректің ығысуы сияқты, тұрақтылықты бұзатын және өтемді қажет етуі мүмкін жағдай өзгерісі."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Сенсорное перевзвешивание",
      "definition": "Изменение вклада зрения, вестибулярных и соматосенсорных сигналов по мере изменения их надёжности."
    },
    "EN": {
      "term": "Sensory reweighting",
      "definition": "A shift in reliance on visual, vestibular and somatosensory signals as their reliability changes."
    },
    "KZ": {
      "term": "Сезімдік сигналдардың салмағын қайта бөлу",
      "definition": "Көру, вестибулярлық және соматосенсорлық сигналдардың сенімділігі өзгергенде олардың үлесінің өзгеруі."
    }
  },
  {
    "anchor": "interpretation",
    "RU": {
      "term": "Компенсаторный шаг",
      "definition": "Шаг, который расширяет или перемещает площадь опоры после потери устойчивости."
    },
    "EN": {
      "term": "Compensatory step",
      "definition": "A step that enlarges or shifts the base of support after instability."
    },
    "KZ": {
      "term": "Өтемдеуші қадам",
      "definition": "Тұрақтылық жоғалғанда тірек ауданын кеңейтетін немесе ығыстыратын қадам."
    }
  }
] as const;
export function applyR11MotorControlGlossary(moduleId:number, language:Language, lesson:SectionLesson|undefined):SectionLesson|undefined {
  if(moduleId !== 11 || lesson?.kind !== "glossary") return lesson;
  if(lesson.terms.length !== 2) throw new Error("R11 M11 baseline");
  const targets:Record<string,string> = {"module-11-term-2": "interpretation"};
  const old = lesson.terms.map(x=>targets[x.id]?{...x,target:{section:"theory" as const,anchor:targets[x.id]}}:x);
  const next = entries.map(({anchor,...value},i)=>(
    {id:"r11-m11-term-"+(i+1),...value[language],target:{section:"theory" as const,anchor}}
  ));
  return {...lesson,terms:[...old,...next]};
}
