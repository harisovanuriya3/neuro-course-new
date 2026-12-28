import type { Language } from "../course";
import type { CaseExercise } from "../cases";

type Copy = [title: string, situation: string, first: [title: string, data: string, question: string], second: [title: string, data: string, question: string], explanation: [string, string]];
const bank: Partial<Record<number, Record<Language, CaseExercise[]>>> = {};
function add(module: 1 | 7 | 8, key: string, copies: Record<Language, Copy>) {
  const moduleCases = bank[module] ?? (bank[module] = { RU: [], EN: [], KZ: [] });
  for (const lang of ["RU", "EN", "KZ"] as const) {
    const [title, situation, first, second, explanation] = copies[lang];
    moduleCases[lang].push({
      id: `fill-m${module}-${key}`,
      title, situation, explanation,
      stages: [first, second].map(([stageTitle, data, question]) => ({ title: stageTitle, data, questions: [question] })),
    });
  }
}

// All observations are invented teaching data. M1: principles and sensorimotor-feedback.
// Physiology: anticipatory adjustments, Bouisset and Zattara, https://pubmed.ncbi.nlm.nih.gov/3654672/
add(1, "anticipatory-posture", {
  RU: [
    "Что сработало раньше: подготовка или коррекция?",
    "В учебном эксперименте участник стоя быстро поднимает руку. Синхронно регистрируют ЭМГ мышц туловища и начало движения руки.",
    ["Подъём по сигналу", "Начало движения руки принято за 0 мс. При повторных подъёмах мышечная активность в туловище менялась примерно за 70 мс до этого момента.", "Может ли это раннее изменение быть обратной связью от уже начавшегося движения руки? Предложите механизм, согласующийся со временем."],
    ["Неожиданное смещение", "В отдельном блоке опорная платформа смещается в непредсказуемый момент. ЭМГ меняется после начала смещения, а до него устойчивого изменения нет.", "Почему во втором блоке возможна коррекция по обратной связи? Что нужно знать помимо времени, чтобы определить её точный путь?"],
    ["Раннее изменение совместимо с упреждающей постуральной настройкой: при подготовке произвольного движения нервная система заранее меняет активность мышц туловища и тем самым уменьшает ожидаемое нарушение равновесия. Обратная связь от самого подъёма руки не может предшествовать его началу.",
     "При неожиданном смещении изменение опоры может активировать соматосенсорные, а при движении головы и вестибулярные входы; центральные сети используют их для коррекции. Последовательность событий совместима с обратной связью, но одна ЭМГ не позволяет установить, какие рецепторы и пути внесли вклад."],
  ],
  EN: [
    "What came first: preparation or correction?",
    "In a teaching experiment, a standing participant rapidly raises an arm. The onset of arm movement and trunk-muscle EMG are recorded on a shared time base.",
    ["A cued arm raise", "Arm movement starts at time 0 ms. On repeated raises, trunk EMG begins to change about 70 ms earlier.", "Could feedback from an arm movement already in progress explain this early EMG change? Propose a mechanism consistent with the timing."],
    ["An unexpected displacement", "In a separate set of trials, the support platform moves at an unpredictable time. Trunk EMG changes after the displacement begins, with no consistent change beforehand.", "Why could feedback drive the correction in this block? What would you need to know besides timing to identify its exact route?"],
    ["The early change is consistent with an anticipatory postural adjustment: as the voluntary movement is prepared, the nervous system adjusts trunk activity to lessen the expected disturbance to balance. Feedback from the arm raise itself cannot precede movement onset.",
     "An unexpected change in support can engage somatosensory input, and head movement can add vestibular input. Central networks can use those signals to correct posture. The timing is consistent with feedback, but EMG alone does not identify the contributing receptors or pathways."],
  ],
  KZ: [
    "Қайсысы ерте басталды: алдын ала бейімделу ме, түзету ме?",
    "Оқу тәжірибесінде тік тұрған қатысушы қолын жылдам көтереді. Тұлға бұлшықеттерінің электромиограммасы (ЭМГ) мен қол қозғалысының басталуы бір уақыт шкаласына жазылады.",
    ["Белгі бойынша қол көтеру", "Қол қозғалысының басталуы 0 мс деп алынды. Қол бірнеше рет көтерілгенде тұлға бұлшықеттерінің ЭМГ-сі осы мезеттен шамамен 70 мс бұрын өзгере бастады.", "Бұл ерте өзгеріс қолдың басталып кеткен қозғалысынан келетін кері байланыспен түсіндіріле ме? Уақыт дерегіне сай механизмді ұсыныңыз."],
    ["Тіректің күтпеген ығысуы", "Бөлек сынақтарда тірек платформасы күтпеген мезетте ығысады. ЭМГ ығысу басталғаннан кейін өзгереді, ал оған дейін тұрақты өзгеріс байқалмайды.", "Бұл жағдайда дене қалпы неліктен кері байланыс арқылы түзетілуі мүмкін? Нақты жолын анықтау үшін уақыт ретінен басқа не білу керек?"],
    ["Ерте өзгеріс дене қалпының алдын ала реттелуіне сай: ерікті қимылға дайындалған жүйке жүйесі тұлға бұлшықеттерінің белсенділігін алдын ала өзгертіп, тепе-теңдіктің күтілетін бұзылуын азайтады. Қолдың көтерілуінен туатын кері байланыс оның қозғалысынан бұрын пайда бола алмайды.",
     "Тіректің күтпеген ығысуы соматосенсорлық сигнал туғызуы мүмкін, ал бас қозғалған жағдайда вестибулярлық сигнал да қосылады. Орталық жүйке жүйесінің желілері осы ақпаратты дене қалпын түзетуге пайдалана алады. Уақыт реті кері байланысқа сай, бірақ ЭМГ дерегінің өзі қай рецепторлар мен жолдар қатысқанын анықтамайды."],
  ],
});

// M7: stretch-and-golgi. Dynamic sensitivity: https://doi.org/10.1152/jn.00071.2018
add(7, "stretch-speed", {
  RU: [
    "Два растяжения на одну длину",
    "В учебной модели расслабленную мышцу пассивно удлиняют на 3 мм и удерживают на новой длине. В обоих опытах регистрируют одно и то же первичное (Ia) волокно мышечного веретена.",
    ["Сравните фазу растяжения", "Длина увеличивается за 0,1 с в опыте А и за 0,5 с в опыте Б. Частота разрядов в конце растяжения составляет соответственно 74 и 42 имп/с.", "Какая переменная объясняет большую частоту в опыте А, если начальная и конечная длина совпадают?"],
    ["Сравните фазу удержания", "Через 2 с после перехода к удержанию частота в опытах А и Б составляет 24 и 23 имп/с соответственно.", "Почему различие почти исчезло? Зачем было измерять обе фазы, а не только разряд на удержании?"],
    ["В опыте А скорость удлинения выше (30 против 6 мм/с), хотя прирост длины одинаков. Первичное окончание мышечного веретена чувствительно как к длине мышцы, так и к скорости её изменения, поэтому при быстром растяжении сильнее его динамический ответ.",
     "При удержании скорость удлинения равна нулю в обоих опытах; на одинаковой длине остаются близкие устойчивые частоты. Измерение только в этой фазе скрыло бы динамическую чувствительность. Приведённые частоты относятся к одному учебному примеру, а не задают норму."],
  ],
  EN: [
    "Two stretches to the same length",
    "In a teaching model, a relaxed muscle is passively lengthened by 3 mm and held at its new length. Both trials record the same primary (Ia) muscle-spindle afferent.",
    ["Compare the stretch phase", "Length increases over 0.1 s in trial A and 0.5 s in trial B. At the end of the stretch phase, firing rates are 74 and 42 spikes/s, respectively.", "Which variable explains the stronger response in trial A when starting and final lengths are matched?"],
    ["Compare the hold phase", "Two seconds into the hold, firing rates in A and B are 24 and 23 spikes/s, respectively.", "Why does the difference largely disappear? What would you miss by recording only during the hold?"],
    ["Length changes faster in A (30 versus 6 mm/s) even though total length change is equal. A primary spindle ending responds to both muscle length and how fast it changes, yielding a stronger dynamic response to the faster stretch.",
     "During the hold, stretch velocity is zero in both trials. The identical held length leaves similar sustained firing. Measuring only during the hold would miss the dynamic sensitivity. These firing rates illustrate the mechanism; they are not reference values."],
  ],
  KZ: [
    "Бірдей ұзындыққа екі түрлі жылдамдықпен созу",
    "Оқу моделінде босаңсыған бұлшықет пассивті түрде 3 мм-ге созылып, сол ұзындықта ұсталады. Екі сынақта да бұлшықет ұршығының бір бастапқы (Ia) афференттік талшығы тіркеледі.",
    ["Созылу кезеңін салыстырыңыз", "А сынағында ұзындық 0,1 с-та, Б сынағында 0,5 с-та артады. Созылу соңында импульс жиілігі тиісінше 74 және 42 импульс/с болды.", "Бастапқы әрі соңғы ұзындықтар бірдей болса, А сынағындағы жоғары жиілікті қай айнымалы түсіндіреді?"],
    ["Ұзындық тұрақты кезеңді салыстырыңыз", "Жаңа ұзындықта 2 с ұстағаннан кейін А және Б сынақтарында жиілік тиісінше 24 және 23 импульс/с болды.", "Айырма неліктен азайды? Тек ұзындық тұрақты кезеңді тіркесеңіз, қандай қасиет байқалмай қалар еді?"],
    ["Ұзындықтың жалпы өсімі бірдей, бірақ А сынағында созылу жылдамдығы жоғары (30 және 6 мм/с). Бұлшықет ұршығының бастапқы ұшы бұлшықет ұзындығына да, оның өзгеру жылдамдығына да сезімтал. Сондықтан жылдам созғанда динамикалық жауабы күштірек.",
     "Ұстап тұру кезінде екі сынақта да созылу жылдамдығы нөлге тең. Ұзындық бірдей болғанда тұрақты импульс жиіліктері жақындайды. Тек осы кезеңді өлшеу динамикалық сезімталдықты көрсетпейді. Көрсетілген жиіліктер механизмді түсіндіретін мысал, қалыпты көрсеткіштер емес."],
  ],
});

// M7: stretch-and-golgi. Context-dependent Ib effects: https://pubmed.ncbi.nlm.nih.gov/8229157/
add(7, "ib-context", {
  RU: [
    "Одинаковый вход Ib, разные ответы разгибателя",
    "В модели спинальной сети экспериментатор подаёт одну и ту же серию импульсов на афферентный вход Ib от сухожильного органа Гольджи. Сравнивают выход пула мотонейронов разгибателя в двух режимах.",
    ["Два состояния сети", "В режиме покоя активность пула на фоне сигнала Ib уменьшается на 18% относительно своего контроля. В опорной фазе моделируемого шага она возрастает на 15% относительно контроля в той же фазе.", "Какая переменная различается в опытах? Почему смену знака нельзя объяснить изменением входного сигнала Ib?"],
    ["Проверьте участие спинальной сети", "При выборочном выключении возбуждающей ветви интернейронов прирост активности в опорной фазе исчезает. Вход Ib и исходная активность пула в этой фазе остаются прежними.", "Какой механизм поддерживает это наблюдение? Почему нельзя заключить, что сигнал Ib всегда тормозит или всегда возбуждает разгибатель?"],
    ["Состояние сети меняет передачу одного и того же афферентного сигнала. В покое в модели преобладает тормозное влияние; при опоре эффективнее становится возбуждающая ветвь. Ib передаёт информацию о натяжении, а не фиксированную команду мотонейрону.",
     "Избирательное выключение поддерживает вклад возбуждающей интернейронной ветви в этом режиме. Оно не превращает сам вход Ib в возбуждающую или тормозную команду во всех условиях. Знак ответа зависит от задачи и активных связей сети."],
  ],
  EN: [
    "Identical Ib input, opposite extensor responses",
    "In a spinal-network model, the investigator delivers the same pulse train to a Golgi tendon organ's Ib afferent input in two network states. The output of the extensor motor-neuron pool is recorded.",
    ["Compare the two network states", "At rest, Ib input reduces pool activity by 18% relative to its own control. In the stance phase of a simulated step, it increases pool activity by 15% relative to the control in that phase.", "Which experimental variable differs? Why cannot a change in the Ib signal itself explain the sign reversal?"],
    ["Test a spinal relay", "Selective removal of an excitatory interneuron branch eliminates the increase in stance without changing Ib input or baseline pool activity in that phase.", "Which mechanism does this result support? Why is neither “Ib always inhibits” nor “Ib always excites” justified?"],
    ["Network state changes how identical afferent input reaches the extensor motor pool. In the resting model inhibitory influence dominates; during stance an excitatory branch has more influence. Ib conveys tendon tension, not a fixed command to motor neurons.",
     "Selective removal supports a contribution from the excitatory interneuron branch in stance. It does not make Ib input invariably inhibitory or excitatory. The sign of the motor effect depends on the task and the active network connections."],
  ],
  KZ: [
    "Ib кірісі бірдей, жазғыш бұлшықеттің жауабы қарама-қарсы",
    "Жұлын желісінің моделінде Гольджидің сіңір мүшесінен келетін Ib афференттік кірісіне бірдей импульстер тізбегі беріледі. Жазғыш бұлшықет мотонейрондары тобының шығыс белсенділігі желінің екі күйінде жазылады.",
    ["Желінің екі күйін салыстырыңыз", "Тыныштықта Ib сигналы мотонейрондар тобының белсенділігін сол күйдегі бақылаумен салыстырғанда 18%-ға төмендетті. Модельдегі адымның тірек фазасында белсенділік сол фазаның бақылауымен салыстырғанда 15%-ға артты.", "Тәжірибелерде қандай айнымалы өзгереді? Жауап бағытының ауысуын Ib сигналының өзімен неге түсіндіре алмаймыз?"],
    ["Жұлын желісінің рөлін тексеріңіз", "Қоздырушы аралық нейрондар тармағын таңдап ажыратқанда тірек фазасындағы белсенділік өсімі жоғалды. Бұл фазадағы Ib кірісі мен мотонейрондардың бастапқы белсенділігі өзгерген жоқ.", "Бұл нәтиже қандай механизмді қолдайды? Неліктен «Ib үнемі тежейді» немесе «Ib үнемі қоздырады» деуге болмайды?"],
    ["Желінің күйі бірдей афференттік кірістің жазғыш бұлшықет мотонейрондарына әсерін өзгертеді. Модельде тыныштықта тежеуші әсер басым, тірек фазасында қоздырушы тармақтың ықпалы күштірек. Ib сигналы сіңір керілісін жеткізеді, мотонейрондарға өзгермейтін бұйрық бермейді.",
     "Тармақты таңдап ажырату тірек фазасында қоздырушы аралық нейрондардың үлесі бар екенін қолдайды. Бұл Ib кірісі барлық жағдайда тежейді не қоздырады дегенді білдірмейді. Қозғалтқыш жауаптың бағыты міндетке және желідегі белсенді байланыстарға тәуелді."],
  ],
});

// M7: reflex-arc-physiology. Two weak, independent cutaneous inputs converge.
add(7, "spatial-convergence", {
  RU: [
    "Два слабых сигнала достигают порога вместе",
    "В модели спинального рефлекса одинаковыми слабыми импульсами стимулируют два раздельных кожных афферентных входа A и Б и регистрируют напряжение одного интернейрона.",
    ["Раздельно или одновременно", "Отдельный вход A даёт пик деполяризации 2 мВ, вход Б — 3 мВ; до порога от исходного уровня не хватает 4 мВ. При одновременной подаче A и Б возникает потенциал действия.", "Какой вид суммации показан? Почему данные не требуют увеличения амплитуды потенциала действия во входных волокнах?"],
    ["Измените только интервал", "Сначала активируют A, затем ждут, пока напряжение вернётся к исходному уровню, и активируют Б. Интернейрон не разряжается.", "Почему выход исчез, хотя оба входа сохранились? В каком случае вместо пространственной суммации можно было бы показать временную?"],
    ["Сигналы от разных входов сходятся на одной клетке. Перекрывающиеся возбуждающие постсинаптические потенциалы дают пространственную суммацию, и совместная деполяризация достигает порога. Нарастание амплитуды отдельного входящего потенциала действия не нужно.",
     "Когда первая деполяризация затухла, второй слабый ответ уже не складывается с ней и остаётся подпороговым. Временную суммацию можно показать частой повторной активацией одного и того же входа: очередной постсинаптический потенциал приходит до затухания предыдущего."],
  ],
  EN: [
    "Two weak inputs reach threshold together",
    "In a spinal reflex model, brief weak stimuli activate two separate cutaneous afferent inputs, A and B. The membrane potential of one interneuron is recorded.",
    ["Separate or simultaneous inputs", "A alone produces 2 mV peak depolarization; B alone produces 3 mV. Threshold is 4 mV above baseline. Delivering A and B simultaneously triggers a spike.", "Which kind of summation is illustrated? Why do the data not require larger action potentials in the incoming fibers?"],
    ["Change only the interval", "A is activated first. Once voltage is back at baseline, B is activated. The interneuron does not fire.", "Why is the output lost even though both inputs are still present? How could you demonstrate temporal rather than spatial summation?"],
    ["Signals from different inputs converge on one neuron. Overlapping excitatory postsynaptic potentials sum spatially, allowing the combined depolarization to reach threshold. Individual afferent action potentials do not need to grow in amplitude.",
     "Once the first depolarization has decayed, the second response cannot add to it and stays below threshold. To demonstrate temporal summation, activate one input repeatedly at a short interval so the next postsynaptic potential arrives before the previous one decays."],
  ],
  KZ: [
    "Екі әлсіз кіріс бірге табалдырыққа жетеді",
    "Жұлын рефлексі моделінде А және Б деп белгіленген екі бөлек терілік афференттік кіріске қысқа, әлсіз импульстер беріледі. Бір аралық нейронның мембраналық потенциалы тіркеледі.",
    ["Кірістерді бөлек не қатар қоздыру", "А кірісі жеке қозғанда деполяризация шыңы 2 мВ, Б кірісінде 3 мВ. Табалдырық бастапқы деңгейден 4 мВ жоғары. А мен Б бір мезгілде қозғанда әрекет потенциалы пайда болады.", "Бұл қандай қосылу түрі? Неліктен деректер кіретін талшықтардағы әрекет потенциалы амплитудасының өсуін қажет етпейді?"],
    ["Тек аралық уақытты өзгертіңіз", "Алдымен А кірісі қозады. Мембраналық потенциал бастапқы мәніне оралғанда Б кірісі қозады. Аралық нейронда әрекет потенциалы пайда болмайды.", "Екі кіріс те сақталса да, шығыс жауабы неліктен жоғалды? Кеңістіктік емес, уақыттық қосылуды қалай көрсетуге болады?"],
    ["Әртүрлі кірістерден келген сигналдар бір нейронға жинақталады. Қабаттасқан қоздырушы постсинапстық потенциалдар кеңістікте қосылып, жиынтық деполяризация табалдырыққа жетеді. Әр афференттік әрекет потенциалының амплитудасы артуы қажет емес.",
     "Бірінші деполяризация басылғаннан кейін екінші әлсіз жауап оған қосылмайды да, табалдырықтан аспайды. Уақыттық қосылуды көрсету үшін бір кірісті қысқа аралықпен қайталап қоздыруға болады: жаңа постсинапстық потенциал алдыңғысы басылмай тұрып пайда болады."],
  ],
});

// M7: conditioned-learning. Habituation criteria: https://pmc.ncbi.nlm.nih.gov/articles/PMC2754195/
add(7, "habituation-controls", {
  RU: [
    "Стимул тот же, а рефлекс слабее",
    "В модели короткого защитного рефлекса стимул А подают на один участок кожи. Записывают входящий афферентный сигнал и ответ мышцы, участвующей в отдёргивании.",
    ["Где ослабевает ответ?", "В первом испытании мышечный ответ равен 100% исходной величины, в двадцатом — 28%. Число импульсов в регистрируемом афферентном ответе на А в обоих испытаниях одинаково.", "Поддерживают ли данные объяснение, что измеряемый рецепторный вход стал слабее? Какой участок цепи следует проверить дальше?"],
    ["Новый вход, тот же выход", "Сразу после двадцатого испытания другой участок кожи стимулируют одиночным стимулом Б, который в контрольной серии активировал ту же мышцу. Первое предъявление Б вызывает 94% его обычного ответа.", "Что показывает почти сохранный ответ той же мышцы на Б? Какой вид обучения вероятнее всего объясняет ослабление реакции на А без подкрепления и без второго сигнала в серии А?"],
    ["Регистрируемый афферентный сигнал на А не уменьшился, поэтому ослабление именно этого входа не объясняет результат. Следует рассмотреть передачу в центральных звеньях рефлекса и проверить сохранность выходного звена.",
     "Та же мышца почти нормально отвечает на Б, что не поддерживает общее утомление эффектора. Специфическое ослабление реакции после повторных предъявлений А согласуется с привыканием, формой неассоциативного обучения. Данные не указывают конкретную центральную синаптическую связь."],
  ],
  EN: [
    "The stimulus stays the same, but the reflex weakens",
    "In a brief protective-reflex model, stimulus A is delivered to one patch of skin. The incoming afferent signal and the response of a withdrawal muscle are recorded.",
    ["Where does the response weaken?", "The muscle response is 100% of its starting value on trial 1 and 28% on trial 20. The number of spikes in the recorded afferent response to A is the same on both trials.", "Do the data support a decline in the measured sensory input? Which part of the circuit would you test next?"],
    ["New input, same output", "Immediately after trial 20, a different patch of skin receives one stimulus B, which activated the same muscle in control trials. The first B presentation evokes 94% of its usual response.", "What does the nearly preserved response of the same muscle to B show? What type of learning best explains the reduced response to A, which was repeated without reinforcement or another cue?"],
    ["The recorded input to A did not decline, so a weaker signal in that afferent recording does not explain the result. Examine central reflex transmission and check whether the motor output remains available.",
     "The same muscle responds nearly normally to B, arguing against generalized effector fatigue. A selective decline after repeated A presentations is consistent with habituation, a form of nonassociative learning. The observations do not pinpoint a particular central synapse."],
  ],
  KZ: [
    "Тітіркендіргіш бірдей, рефлекс әлсіреді",
    "Қысқа қорғаныш рефлексінің моделінде А тітіркендіргіші терінің бір аймағына беріледі. Кіретін афференттік сигнал мен аяқ-қолды тартып алуға қатысатын бұлшықеттің жауабы жазылады.",
    ["Жауап қай буында әлсірейді?", "Бірінші сынақта бұлшықет жауабы бастапқы шаманың 100%-ына, жиырмасыншы сынақта 28%-ына тең. А тітіркендіргішіне тіркелген афференттік жауаптағы импульс саны екі сынақта да бірдей.", "Деректер өлшенген рецепторлық кірістің әлсірегенін қолдай ма? Рефлекс тізбегінің қай бөлігін келесіде тексерген жөн?"],
    ["Кіріс жаңа, шығыс сол күйінде", "Жиырмасыншы сынақтан кейін бірден терінің басқа аймағына бір рет Б тітіркендіргіші беріледі. Бақылау сынақтарында Б сол бұлшықетті белсендірген. Алғашқы Б әсерінен оның әдеттегі жауабының 94%-ы тіркелді.", "Сол бұлшықеттің Б тітіркендіргішіне жауабының дерлік сақталуы нені білдіреді? А сигналы бекітусіз және басқа белгімен жұпталмай қайталанса, жауаптың әлсіреуін оқудың қай түрі жақсы түсіндіреді?"],
    ["А-ға тіркелген афференттік сигнал азайған жоқ. Демек, өлшенген кірістің әлсіреуі нәтижені түсіндірмейді. Рефлекстің орталық буындарындағы сигнал берілуін және қозғалтқыш шығыс буынының сақталғанын тексеру керек.",
     "Сол бұлшықеттің Б тітіркендіргішіне қалыптыға жуық жауабы эффектордың жалпы қажуын қолдамайды. А бірнеше рет берілгенде жауаптың таңдамалы әлсіреуі ассоциациясыз үйренудің бір түрі — дағдылануға сай. Деректер нақты орталық синапсты анықтамайды."],
  ],
});

// M7: conditioned-learning. Appetitive renewal: https://doi.org/10.3758/BF03207634
add(7, "extinction-renewal", {
  RU: [
    "Угасшая реакция возвращается в другом контексте",
    "В модели пищевого обусловливания в обстановке А звук регулярно предшествует пище; измеряют долю проб, в которых после звука животное подходит к кормушке ещё до появления пищи.",
    ["Разберите угасание", "После обучения подход регистрируют в 80% проб. В новой обстановке Б при первых предъявлениях одного звука подход отмечают в 75% проб, к концу серии без пищи — в 10% проб.", "Как называется снижение ответа в обстановке Б? Что говорит высокий ответ в первых пробах Б о роли смены обстановки самой по себе?"],
    ["Проверьте исходную связь", "После угасания двум сопоставимым группам дают первую проверочную пробу без пищи. Подход на звук отмечен у 65% животных в А и у 12% в Б. Перед звуком обе группы одинаково редко подходят к кормушке.", "Поддерживает ли это полное стирание первоначальной связи? Назовите механизм, совместимый с результатом, и объясните значение контроля до звука."],
    ["Падение реакции после многократной подачи звука без пищи — угасание условного ответа. Сама смена обстановки не объясняет падение: в первых пробах Б реакция оставалась выраженной.",
     "Возврат ответа при первом звуке в А без нового подкрепления совместим с сохранением исходной ассоциации и контекстной зависимостью угасания. Одинаково редкие подходы до звука не поддерживают простое объяснение, что животные в А чаще подходят к кормушке независимо от звука."],
  ],
  EN: [
    "An extinguished response returns in another context",
    "In a food-conditioning model, a tone reliably precedes food in setting A. The outcome is the proportion of trials on which the animal approaches the food port after the tone but before food arrives.",
    ["Interpret extinction", "After training, approaches occur in 80% of trials. Early in setting B, the tone alone prompts an approach in 75% of trials; by the end of the no-food series this is down to 10%.", "What is the decline in B called? What does the strong response in the first B trials tell you about a simple change-of-setting explanation?"],
    ["Probe the original association", "After extinction, two matched groups receive a first probe tone without food. Approach occurs in 65% of animals tested in A and 12% tested in B. Approaches before the tone are equally rare in both groups.", "Does this support complete erasure of the original association? Name a mechanism consistent with the result and explain the purpose of measuring approaches before the tone."],
    ["A decline after repeated tone presentations without food is extinction of the conditioned response. A change of setting alone does not explain it: responding was still strong on the first B trials.",
     "The first tone in A restores responding without new reinforcement, consistent with survival of the original association and context-dependent expression of extinction. Equally low pre-tone approach rates argue against a simple increase in food-port approaches in A regardless of the tone."],
  ],
  KZ: [
    "Сөнген жауап басқа ортада қайта пайда болды",
    "Тағамдық шарттану моделінде А ортасында дыбыстан кейін үнемі азық беріледі. Жануардың дыбыстан соң, бірақ азық берілмей тұрып, жемдікке жақындаған сынақтарының үлесі өлшенеді.",
    ["Өшуді түсіндіріңіз", "Үйретуден кейін жануар сынақтардың 80%-ында жемдікке жақындайды. Жаңа Б ортасында дыбыс азықсыз алғаш берілгенде жақындау 75% сынақта байқалды. Азықсыз серияның соңында бұл үлес 10%-ға түсті.", "Б ортасында жауаптың төмендеуі қалай аталады? Б ортасындағы алғашқы жауаптың күштілігі ортаның жай ауысуы туралы қандай қорытынды жасауға мүмкіндік береді?"],
    ["Бастапқы байланысты тексеріңіз", "Өшуден кейін салыстырмалы екі топқа алғашқы бақылау сигналы азықсыз берілді. А ортасында дыбыстан кейін жануарлардың 65%-ы, Б ортасында 12%-ы жемдікке жақындады. Дыбысқа дейін екі топ та бірдей сирек жақындады.", "Бұл бастапқы байланыстың толық жойылғанын қолдай ма? Нәтижеге сай механизмді түсіндіріңіз. Неліктен дыбысқа дейінгі жақындауларды санау қажет болды?"],
    ["Дыбыс азықсыз қайта-қайта берілгенде реакцияның төмендеуі — шартты жауаптың өшуі. Ортаның ауысуының өзі төмендеуді түсіндірмейді: Б ортасындағы алғашқы сынақтарда жауап әлі күшті болды.",
     "А ортасында алғашқы дыбыстан кейін жаңа бекітусіз жауаптың қайта пайда болуы бастапқы байланыстың сақталуына және өшудің ортаға тәуелділігіне сай. Дыбысқа дейін екі топтың да жемдікке бірдей сирек жақындауы А ортасында дыбысқа қарамастан жиірек жақындайды деген түсіндірмені қолдамайды."],
  ],
});

// M8: dorsal-column-pathway. Tract topography: https://www.ncbi.nlm.nih.gov/books/NBK11142/
add(8, "dorsal-column-topography", {
  RU: [
    "Один задний столб, две карты тела",
    "В учебной модели сравнивают два изолированных очага на уровне C3. Оба находятся справа в заднем столбе, но А занимает только медиальный, а Б только более латеральный пучок. Сегменты входа афферентов от кисти и стопы лежат ниже C3.",
    ["Сопоставьте очаг А с пробами", "В очаге А правильность определения направления пассивного движения пальца стопы справа составляет 3 из 10, слева — 9 из 10; на пальцах кистей результат 9 из 10 с обеих сторон. Условная проба на боль сохранена.", "Какой пучок и какую группу восходящих сигналов затронул очаг А? Почему кисть справа сохранена, хотя находится на той же стороне?"],
    ["Перенесите очаг латеральнее", "В модели Б очаг ограничен соседним более латеральным пучком справа. Все остальные пути оставлены интактными; применяются те же пробы.", "В какой конечности теперь ожидаете выраженное ухудшение распознавания пассивного движения: в правой кисти или правой стопе? Объясните, почему сторона дефицита не меняется."],
    ["Медиальный тонкий пучок (Голля) проводит информацию от нижней конечности и нижней части туловища. Афферентные сигналы от правой кисти идут по более латеральному клиновидному пучку (Бурдаха), поэтому малый медиальный очаг их не прерывает.",
     "При поражении правого клиновидного пучка сильнее пострадает чувство движения пальца правой кисти. Оба пучка восходят до ядер продолговатого мозга по стороне входа; перекрещиваются аксоны следующего нейрона. В модели сохранность боли объясняется сохранностью других путей, а не наличием двух карт боли в заднем столбе."],
  ],
  EN: [
    "One dorsal column, two body maps",
    "Compare two isolated right dorsal-column lesions at C3 in a teaching model. A affects only the medial bundle; B affects only the adjacent, more lateral bundle. Afferents from the hand and foot enter the spinal cord below C3.",
    ["Match lesion A to the observations", "With lesion A, passive toe movement direction is identified correctly in 3 of 10 trials on the right and 9 of 10 on the left. The score for finger movement is 9 of 10 on both sides. The model's pain test is preserved.", "Which bundle and group of ascending signals does A interrupt? Why is the right hand spared despite being on the same side?"],
    ["Move the lesion laterally", "In model B, the lesion is confined to the neighboring, more lateral bundle on the right. All other pathways stay intact and the same tests are applied.", "Would passive-movement discrimination now be worse in the right hand or right foot? Explain why the affected side stays the same."],
    ["The medial gracile fasciculus carries signals from the lower limb and lower trunk. Right hand signals travel in the more lateral cuneate fasciculus, so a small medial lesion spares them.",
     "A lesion of the right cuneate fasciculus preferentially impairs perception of movement in the right finger. Both bundles ascend on the side of entry to the medullary nuclei; axons of the next neurons cross. Pain is preserved because other pathways are intact in the model, not because the dorsal column contains two separate maps for pain."],
  ],
  KZ: [
    "Бір артқы бағанда дене аймақтары бөлек орналасады",
    "Оқу моделінде жұлынның С3 сегменті деңгейіндегі оң артқы бағанның екі оқшауланған зақымы салыстырылады. А зақымы тек медиалды буданы, Б зақымы оған іргелес латералды буданы қамтиды. Қол басы мен аяқ басынан келетін афференттер жұлынға С3-тен төмен енеді.",
    ["А зақымын бақылау нәтижелерімен сәйкестендіріңіз", "А зақымында аяқ башпайының пассивті қозғалыс бағыты оң жақта 10 сынақтың 3-інде, сол жақта 9-ында дұрыс анықталды. Қол саусағы бойынша екі жақта да 10 сынақтың 9-ы дұрыс. Модельдегі ауырсыну сезімталдығы сақталған.", "А зақымы қай буданы және қандай аймақтардан жоғары көтерілетін сигналдарды үзеді? Зақыммен бір жақта орналасқан оң қол басының сезімталдығы неге сақталған?"],
    ["Зақымды латералды бағытта жылжытыңыз", "Б моделінде зақым оң жақтағы іргелес латералды будамен шектеледі. Басқа жолдар бүтін; дәл сол сынақтар қолданылады.", "Пассивті қимыл бағытын ажырату енді оң қол басында ма, әлде оң аяқ басында ма нашарлайды? Бұзылыс жағы неге өзгермейді?"],
    ["Медиалды жіңішке буда (Голль будасы) төменгі аяқ-қол мен тұлғаның төменгі бөлігінен сигнал өткізеді. Оң қол басынан келген сигнал латералдырақ сына тәрізді будамен (Бурдах будасымен) өтеді, сондықтан шағын медиалды зақым бұл сигналды үзбейді.",
     "Оң сына тәрізді буда зақымданғанда оң қол саусағының қозғалысын сезу көбірек төмендейді. Екі буда да сопақша ми ядроларына дейін жұлынға кірген жағымен көтеріледі; келесі нейрондардың аксондары айқасады. Модельде ауырсыну сезімінің сақталуы өзге жолдардың бүтін болуымен түсіндіріледі, артқы бағанда ауырсынудың екі бөлек картасы бар дегенді білдірмейді."],
  ],
});

export const casesM1M8 = bank;
