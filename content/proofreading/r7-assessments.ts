import type { Language, SectionLesson } from "../types";
import type { QuestionCopy } from "../tests";

type T = [ru: string, en: string, kz: string];
type Item = [anchor: string, prompt: T, correct: T, incorrect1: T, incorrect2: T, incorrect3: T, why: T];

// Every item has its own physiological mechanism and maps to a live theory anchor.
const prompts6: Item[] = [
 ["postsynaptic-currents",
  ["При неизменной исходной разности потенциалов открыли тормозные каналы и повторили тот же возбуждающий ток. Какое наблюдение поддерживает шунтирование?","In a model with unchanged baseline voltage, inhibitory channels open and the same excitatory current is applied. What supports shunting?","Бастапқы кернеу өзгермеген модельде тежегіш арналар ашылып, сол қоздырғыш ток қайта берілді. Қай нәтиже шунттауға сәйкес келеді?"],
  ["Входное сопротивление снизилось, возбуждающая деполяризация уменьшилась.","Input resistance fell and the excitatory depolarization became smaller.","Кіріс кедергісі төмендеп, қоздырғыш деполяризация азайды."],
  ["Входное сопротивление выросло, деполяризация увеличилась.","Input resistance rose and depolarization increased.","Кіріс кедергісі артып, деполяризация күшейді."],
  ["Входное сопротивление не изменилось, ответ вырос.","Input resistance was unchanged and the response grew.","Кіріс кедергісі өзгермей, жауап күшейді."],
  ["Деполяризация не изменилась, суммация усилилась.","Depolarization was unchanged and summation increased.","Деполяризация өзгермей, қосылу күшейді."],
  ["Открытые каналы повышают проводимость. При потенциале реверсии вблизи исходного уровня тот же ток даёт меньший сдвиг напряжения без выраженной гиперполяризации.","Open channels increase conductance. With a reversal potential near baseline, the same current causes a smaller voltage shift without marked hyperpolarization.","Ашық арналар өткізгіштікті арттырады. Реверсия потенциалы бастапқы деңгейге жақын болса, сол ток айқын гиперполяризациясыз кернеуді азырақ өзгертеді."]],
 ["summation",
  ["Два одинаковых подпороговых импульса подают на один синапс. Когда их деполяризации сильнее складываются?","Two identical subthreshold pulses reach the same synapse. When do their depolarizations sum more strongly?","Бір синапсқа табалдырықтан төмен екі бірдей импульс келеді. Олардың деполяризациялары қай кезде күштірек қосылады?"],
  ["Второй импульс пришёл до затухания первого ответа.","The second pulse arrives before the first response decays.","Екінші импульс бірінші жауап бәсеңдемей тұрып келеді."],
  ["Второй импульс пришёл после полного восстановления исходного потенциала.","The second pulse arrives after voltage has fully returned to baseline.","Екінші импульс кернеу бастапқы деңгейге толық оралған соң келеді."],
  ["Интервал увеличили, сохранив неизменную форму обоих ответов.","The interval is increased with both individual response shapes unchanged.","Екі жауаптың жеке пішіні өзгермей, аралық ұзартылады."],
  ["Перед вторым импульсом первый исключили.","The first pulse is omitted before delivering the second.","Екінші импульске дейін бірінші импульс берілмейді."],
  ["Остаточная деполяризация складывается с очередным ответом. Это временная, а не пространственная суммация.","Residual depolarization overlaps with the next response. This is temporal, not spatial, summation.","Қалған деполяризация келесі жауапқа қосылады. Бұл кеңістіктік емес, уақыттық қосылу."]],
 ["network-motifs",
  ["В схеме один афферент возбуждает и выходной нейрон, и тормозный интернейрон. Торможение приходит позже прямого возбуждения. Как оно влияет на ответ?","One afferent excites an output neuron and an inhibitory interneuron. Inhibition arrives after direct excitation. How does it affect the response?","Бір афферент шығыс нейронын да, тежегіш интернейронды да қоздырады. Тежелу тікелей қозудан кеш келеді. Ол жауапқа қалай әсер етеді?"],
  ["Ограничивает временное окно возбуждения выходного нейрона.","It narrows the output neuron's window for firing.","Шығыс нейронының қозу уақытын шектейді."],
  ["Запускает возбуждение до прихода афферентного сигнала.","It starts excitation before the afferent signal arrives.","Афференттік сигнал келгенге дейін қозуды бастайды."],
  ["Обязательно повышает частоту импульсов выходного нейрона.","It necessarily raises output firing rate.","Шығыс нейронының импульс жиілігін міндетті түрде арттырады."],
  ["Исключает возможность прямого возбуждающего контакта.","It rules out a direct excitatory connection.","Тікелей қоздырғыш байланыстың болуын жоққа шығарады."],
  ["При опережающем торможении афферент включает обе ветви; задержка тормозной ветви после прямого возбуждения может сократить ответ.","In feedforward inhibition the afferent activates both branches; inhibition delayed relative to direct excitation can shorten the response.","Алға бағытталған тежелуде афферент екі тармақты да белсендіреді; тікелей қозудан кеш келетін тежелу жауапты қысқарта алады."]],
];

const prompts7: Item[] = [
 ["reflex-arc-physiology",
  ["После модельного разрыва чувствительной ветви сухожильный рефлекс исчез, но прямая стимуляция двигательного нерва по-прежнему сокращает мышцу. Что это показывает?","After a modeled interruption of the sensory limb, the tendon reflex is absent but direct motor-nerve stimulation still contracts the muscle. What does this show?","Модельде сезгіш тармақ үзілген соң сіңір рефлексі жоғалды, бірақ қозғалтқыш жүйкені тікелей тітіркендіргенде бұлшықет әлі жиырылады. Бұл нені көрсетеді?"],
  ["Афферентный вход необходим рефлексу; способность мышцы сокращаться сохранена.","The afferent input is necessary for the reflex, while the muscle can still contract.","Рефлекске афференттік кіріс қажет, ал бұлшықеттің жиырылу қабілеті сақталған."],
  ["Мышца утратила способность сокращаться.","The muscle has lost its ability to contract.","Бұлшықет жиырылу қабілетін жоғалтқан."],
  ["Мотонейрон не может передать сигнал мышце даже при прямой стимуляции нерва.","Motor output cannot activate the muscle even with direct nerve stimulation.","Қозғалтқыш жүйкені тікелей тітіркендірсе де, бұлшықетке сигнал жетпейді."],
  ["Афферентный вход в рефлексе не участвует.","Afferent input is not involved in the reflex.","Рефлекске афференттік кіріс қатыспайды."],
  ["Прямая стимуляция двигательного нерва обходит рецептор, афферент и центральные звенья. Вне контролируемой модели эта проба не доказывает сама по себе, где находится повреждение.","Direct motor-nerve stimulation bypasses the receptor, afferent, and central links. Outside the controlled model this comparison alone does not locate the lesion.","Қозғалтқыш жүйкені тікелей тітіркендіру рецепторды, афферентті және орталық буындарды айналып өтеді. Бақыланатын модельден тыс бұл салыстыру зақым орнын өздігінен анықтамайды."]],
 ["stretch-and-golgi",
  ["После короткого растяжения мышцы какой рецептор запускает быстрый рефлекторный ответ?","Which receptor initiates the rapid reflex response after a brief muscle stretch?","Бұлшықетті қысқа созғаннан кейін жылдам рефлекстік жауапты қай рецептор бастайды?"],
  ["Мышечное веретено.","Muscle spindle.","Бұлшықет ұршығы."],
  ["Сухожильный орган Гольджи.","Golgi tendon organ.","Гольджидің сіңірлік мүшесі."],
  ["Кожный болевой рецептор.","Cutaneous nociceptor.","Терідегі ауырсыну рецепторы."],
  ["Вестибулярная волосковая клетка.","Vestibular hair cell.","Вестибулалық түкті жасуша."],
  ["Веретено чувствительно к длине мышцы и скорости её изменения. Его Ia-афференты возбуждают мотонейроны растянутой мышцы. Орган Гольджи преимущественно сообщает о натяжении через Ib-афференты.","The spindle senses muscle length and its rate of change. Its Ia afferents excite motor neurons of the stretched muscle. The Golgi tendon organ chiefly signals tension via Ib afferents.","Бұлшықет ұршығы ұзындық пен оның өзгеру жылдамдығын сезеді. Ia афференттері созылған бұлшықеттің мотонейрондарын қоздырады. Гольджи мүшесі негізінен керілу күшін Ib афференттері арқылы жеткізеді."]],
 ["reflex-arc-physiology",
  ["При растяжении разгибателя сгибатель расслабляется. Какое звено объясняет снижение его активности?","When an extensor is stretched, its antagonist flexor relaxes. Which link explains reduced flexor activity?","Жазғыш бұлшықет созылғанда оған қарсы бүгуші босаңсиды. Бүгуші белсенділігінің төмендеуін қай буын түсіндіреді?"],
  ["Ia-афферент через тормозный интернейрон снижает активность мотонейронов сгибателя.","An Ia afferent recruits an inhibitory interneuron that reduces flexor motor-neuron activity.","Ia афференті тежегіш интернейрон арқылы бүгуші мотонейрондарының белсенділігін төмендетеді."],
  ["Ia-афферент непосредственно возбуждает мотонейроны сгибателя.","An Ia afferent directly excites flexor motor neurons.","Ia афференті бүгуші мотонейрондарын тікелей қоздырады."],
  ["Мотонейроны разгибателя активируют рецепторы боли сгибателя.","Extensor motor neurons activate flexor pain receptors.","Жазғыш мотонейрондары бүгушінің ауырсыну рецепторларын белсендіреді."],
  ["Сигнал обязательно проходит через кору прежде, чем попасть к сгибателю.","The signal must pass through cortex before reaching the flexor.","Сигнал бүгушіге жетпес бұрын міндетті түрде ми қыртысынан өтеді."],
  ["Это реципрокное торможение: растянутая мышца возбуждается, а мотонейроны антагониста тормозятся через спинальный интернейрон.","This is reciprocal inhibition: the stretched muscle is excited, and its antagonist's motor neurons are inhibited via a spinal interneuron.","Бұл өзара тежелу: созылған бұлшықет қозады, ал антагонистің мотонейрондары жұлындағы интернейрон арқылы тежеледі."]],
];
const prompts8: Item[] = [
 ["dorsal-column-pathway",
  ["Где перекрещиваются волокна второго порядка заднестолбового пути?","Where do second-order fibers of the dorsal-column pathway cross?","Артқы баған жолының екінші реттік талшықтары қай жерде айқасады?"],
  ["В продолговатом мозге, после переключения в тонком и клиновидном ядрах.","In the medulla after synapsing in the gracile and cuneate nuclei.","Сопақша мида, жіңішке және сына тәрізді ядроларда синапс түзгеннен кейін."],
  ["В передней белой спайке рядом с местом входа в спинной мозг.","In the anterior white commissure near the spinal entry level.","Жұлынға кірген деңгейге жақын алдыңғы ақ дәнекерде."],
  ["В пирамидном перекрёсте вместе с двигательными волокнами.","At the pyramidal decussation with motor fibers.","Қозғалтқыш талшықтармен бірге пирамидалар айқасында."],
  ["В первичной соматосенсорной коре.","In primary somatosensory cortex.","Бастапқы соматосенсорлық қыртыста."],
  ["В спинном мозге первичные волокна поднимаются на своей стороне. Аксоны нейронов тонкого и клиновидного ядер пересекают среднюю линию как внутренние дугообразные волокна.","Primary fibers ascend on the same side in the cord. Axons from the gracile and cuneate nuclei cross the midline as internal arcuate fibers.","Бірінші реттік талшықтар жұлында өз жағымен жоғары көтеріледі. Жіңішке және сына тәрізді ядролар нейрондарының аксондары ортаңғы сызықты ішкі доға тәрізді талшықтар ретінде кесіп өтеді."]],
 ["anterolateral-pathway",
  ["Почему при изолированном поражении переднебокового пути граница снижения болевой чувствительности может быть ниже очага?","Why can the upper border of reduced pain sensation lie below an isolated anterolateral tract lesion?","Алдыңғы-бүйір жол оқшау зақымданғанда ауырсыну сезімталдығы төмендеген аймақтың жоғарғы шекарасы неліктен ошақтан төмен болуы мүмкін?"],
  ["Первичные афференты могут пройти несколько сегментов перед переключением и перекрёстом волокон второго порядка.","Primary afferents may travel across nearby segments before relaying to second-order neurons whose fibers cross.","Бірінші реттік афференттер екінші реттік нейрондарға ауысқанға және олардың талшықтары айқасқанға дейін жақын сегменттерден өтуі мүмкін."],
  ["Все болевые волокна перекрещиваются только в таламусе.","All pain fibers cross only in the thalamus.","Ауырсыну талшықтарының бәрі тек таламуста айқасады."],
  ["Задние столбы пересекают среднюю линию на уровне каждого корешка.","The dorsal columns cross at every root entry level.","Артқы бағандар әр түбір кірген деңгейде айқасады."],
  ["Уровень всегда точно совпадает с очагом; смещение невозможно.","The sensory level must always match the lesion exactly.","Сезімталдық шекарасы әрдайым зақым деңгейімен дәл сәйкеседі."],
  ["Короткое распространение первичных волокон в тракте Лиссауэра и перекрытие сегментарных входов могут смещать границу. По одному признаку нельзя назвать точный сегмент.","Short travel of primary fibers in Lissauer's tract and overlapping segmental inputs can shift the border. This finding alone does not identify the exact segment.","Бірінші реттік талшықтардың Лиссауэр жолымен қысқа таралуы және сегменттік кірістердің қабаттасуы шекараны ығыстыра алады. Бір ғана белгі зақымдалған сегментті дәл анықтамайды."]],
 ["corticospinal-pathway",
  ["Сравните два учебных очага справа: во внутренней капсуле и в боковом кортикоспинальном тракте грудного спинного мозга. Какой стороне соответствует нарушение произвольных движений в каждом случае?","Compare two right-sided teaching lesions, one in the internal capsule and one in the thoracic lateral corticospinal tract. Which body side is predominantly affected in each?","Оң жақтағы екі оқу ошағын салыстырыңыз: ішкі капсулада және кеуде жұлынның бүйірлік кортикоспиналдық жолында. Әр жағдайда ерікті қимыл негізінен дененің қай жағында бұзылады?"],
  ["При поражении капсулы — слева; грудного тракта — справа ниже очага.","Capsule: left. Thoracic tract: right below the lesion.","Ішкі капсула зақымданса — сол жақта; кеуде жолы зақымданса — ошақтан төмен оң жақта."],
  ["При поражении капсулы — справа; грудного тракта — слева ниже очага.","Capsule: right. Thoracic tract: left below the lesion.","Ішкі капсула зақымданса — оң жақта; кеуде жолы зақымданса — ошақтан төмен сол жақта."],
  ["В обоих случаях — преимущественно слева.","Predominantly left in both cases.","Екі жағдайда да негізінен сол жақта."],
  ["В обоих случаях — преимущественно справа.","Predominantly right in both cases.","Екі жағдайда да негізінен оң жақта."],
  ["Большинство волокон бокового кортикоспинального тракта пересекает среднюю линию в каудальном продолговатом мозге. Внутренняя капсула находится выше, а грудной спинной мозг ниже перекрёста.","Most lateral corticospinal fibers cross in the caudal medulla. The internal capsule is above, and the thoracic cord below, the crossing.","Бүйірлік кортикоспиналдық талшықтардың көбі сопақша мидың төменгі бөлігінде айқасады. Ішкі капсула айқастан жоғары, ал кеуде жұлыны одан төмен орналасады."]],
];

const concept6: Item = ["postsynaptic-currents",
 ["Как отличить суммацию от шунтирующего торможения?","How do summation and shunting inhibition differ?","Қосылу мен шунттаушы тежелудің айырмасы қандай?"],
 ["Суммация объединяет потенциалы разных входов или отдельных событий. При шунтировании рост проводимости уменьшает ответ на возбуждающий ток.","Summation combines potentials across sites or events. In shunting, increased conductance attenuates the voltage response to excitatory current.","Қосылу әр жерден не әр сәтте келген потенциалдарды біріктіреді. Шунттауда өткізгіштік артып, қоздырғыш токқа кернеу жауабы кішірейеді."],
 ["Суммация — это одиночный возбуждающий потенциал; шунтирование всегда требует выраженной гиперполяризации.","Summation is a single excitatory potential; shunting always requires marked hyperpolarization.","Қосылу — бір қоздырғыш потенциал; шунттау үшін әрдайым айқын гиперполяризация қажет."],
 ["Суммация возможна только при срабатывании потенциала действия; шунтирование повышает входное сопротивление.","Summation requires an action potential; shunting raises input resistance.","Қосылу үшін әрекет потенциалы қажет; шунттау кіріс кедергісін арттырады."],
 ["Суммация объединяет только синхронные разные входы; шунтирование не меняет амплитуду ответа.","Summation combines only synchronous inputs from different sites; shunting leaves response amplitude unchanged.","Қосылу тек әр жерден бір мезгілде келетін кірістерді біріктіреді; шунттау жауап амплитудасын өзгертпейді."],
 ["Суммация бывает временной и пространственной. При росте тормозной проводимости и подходящем потенциале реверсии входное сопротивление снижается, поэтому тот же возбуждающий ток слабее меняет напряжение.","Summation can be temporal or spatial. With increased inhibitory conductance and a suitable reversal potential, input resistance falls and the same excitatory current changes voltage less.","Қосылу уақыттық не кеңістіктік болады. Тежегіш өткізгіштік артып, реверсия потенциалы қолайлы болса, кіріс кедергісі төмендеп, сол қоздырғыш ток кернеуді азырақ өзгертеді."]];

const concept7: Item = ["reflex-arc-physiology",
 ["Как отличить рефлекторную дугу от реципрокного торможения?","How does a reflex arc differ from reciprocal inhibition?","Рефлекс доғасы мен өзара тежелудің айырмасы қандай?"],
 ["Дуга — путь от рецептора к эффектору. Реципрокное торможение снижает активность мотонейронов антагониста через интернейрон.","An arc is the route from receptor to effector. Reciprocal inhibition reduces antagonist motor-neuron activity through an interneuron.","Доға — рецептордан эффекторға дейінгі жол. Өзара тежелу интернейрон арқылы антагонистің мотонейрондар белсенділігін төмендетеді."],
 ["Дуга — только мышечное сокращение, а реципрокное торможение — прямое возбуждение антагониста.","An arc is only muscle contraction, and reciprocal inhibition directly excites the antagonist.","Доға — тек бұлшықеттің жиырылуы, ал өзара тежелу антагонисті тікелей қоздырады."],
 ["Дуга начинается в мотонейроне, а реципрокное торможение запускает гиперрефлексию во всех мышцах.","An arc begins in a motor neuron, and reciprocal inhibition causes hyperreflexia in all muscles.","Доға мотонейроннан басталады, ал өзара тежелу барлық бұлшықетте гиперрефлексия туғызады."],
 ["Дуга не включает центрального звена, а реципрокное торможение обязательно идёт через кору.","An arc has no central link, and reciprocal inhibition necessarily involves the cortex.","Доғада орталық буын болмайды, ал өзара тежелу міндетті түрде ми қыртысы арқылы өтеді."],
 ["Дуга включает рецептор, афферентное волокно, центральное звено, эфферентный путь и эффектор. Реципрокное торможение — один из способов координации мышц-антагонистов в этой системе.","An arc includes a receptor, an afferent fiber, a central link, an efferent pathway and an effector. Reciprocal inhibition is one way this system coordinates antagonistic muscles.","Доға рецепторды, афферентті талшықты, орталық буынды, эфферентті жолды және эффекторды қамтиды. Өзара тежелу — осы жүйеде антагонист бұлшықеттердің қызметін үйлестіретін тетіктердің бірі."]];

const diagnostic: Record<number, Item[]> = {6: prompts6, 7: prompts7, 8: prompts8};
const reviewIds = ["concept", "mechanism", "application", "transfer", "justification"];
const diagnosticIds = (m: number) => [`module-${m}-pretest`, `module-${m}-pretest-transfer`, `module-${m}-pretest-3`];
const rotate = <T>(values: readonly T[], start: number) => [...values.slice(start), ...values.slice(0, start)];
function answerPositions(moduleId: number, count: number) {
  const positions = Array.from({length: count}, (_, i) => i % 4);
  let seed = (0x41c64e6d ^ moduleId) >>> 0;
  for (let i = count - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [positions[i], positions[j]] = [positions[j], positions[i]];
  }
  return positions;
}

function payload(item: Item, languageIndex: number, original: QuestionCopy): QuestionCopy {
  const [, prompt, correct, wrongA, wrongB, wrongC, why] = item;
  const answerTexts = [correct, wrongA, wrongB, wrongC];
  const ids = [original.correctAnswer, ...original.options.map(o => o.id).filter(id => id !== original.correctAnswer).sort()];
  return {
    prompt: prompt[languageIndex],
    options: original.options.map(o => ({...o, text: answerTexts[ids.indexOf(o.id)][languageIndex]})),
    correctAnswer: original.correctAnswer,
    explanation: why[languageIndex],
  };
}

export function applyR7Assessments(moduleId: number, language: Language, lesson: SectionLesson | undefined): SectionLesson | undefined {
  if (!diagnostic[moduleId] || !lesson) return lesson;
  const li = language === "RU" ? 0 : language === "EN" ? 1 : 2;
  const source = diagnostic[moduleId];
  if (lesson.kind === "pretest") {
    const positions = answerPositions(moduleId, lesson.questions.length);
    return {...lesson, questions: lesson.questions.map((q, i) => {
      const n = diagnosticIds(moduleId).indexOf(q.id);
      const edit = source[n];
      const fixed = edit ? {...q,...payload(edit, li, q),target:{...q.target, anchor: edit[0]}} : q;
      // Diagnostic options render in source order, unlike the separately shuffled branching test.
      // Keep IDs stable for stored selections; distribute positions independently of locale.
      const answerIndex = fixed.options.findIndex(o => o.id === fixed.correctAnswer);
      const desiredPosition = positions[i] % fixed.options.length;
      const start = (answerIndex - desiredPosition + fixed.options.length) % fixed.options.length;
      return {...fixed, options: rotate(fixed.options, start)};
    })};
  }
  if (lesson.kind !== "tests") return lesson;
  const concept = moduleId === 6 ? concept6 : concept7;
  const reviewMap = moduleId === 6
    ? ["postsynaptic-currents", "postsynaptic-currents", "postsynaptic-currents", "summation", "methods"]
    : moduleId === 7
      ? ["reflex-arc-physiology", "reflex-arc-physiology", "reflex-arc-physiology", "stretch-and-golgi", "reflex-arc-physiology"]
      : ["dorsal-column-pathway","anterolateral-pathway","corticospinal-pathway","dorsal-column-pathway","anterolateral-pathway"];
  const targetFor = (k: string, current: string) => reviewMap[reviewIds.indexOf(k)] ?? (moduleId === 6 ? "methods" : current);
  return {...lesson,
    competencies: Object.fromEntries(Object.entries(lesson.competencies).map(([k,v])=>[k,{...v,theoryTarget:{...v.theoryTarget,anchor:targetFor(k,v.theoryTarget.anchor)}}])),
    nodes: Object.fromEntries(Object.entries(lesson.nodes).map(([k,v])=>{
      if(v.type==="remediation") return [k,{...v,theoryTarget:{...v.theoryTarget,anchor:targetFor(v.competency,v.theoryTarget.anchor)}}];
      if(v.competency==="concept" && moduleId!==8) {
        const value=payload(concept,li,v);
        const lead=v.level==="main"?"":v.level==="corrective"?["Повторная проверка. ","Second attempt. ","Қайталап тексеру. "][li]:["Основное различие. ","Core distinction. ","Негізгі айырмашылық. "][li];
        return [k,{...v,...value,prompt:lead+value.prompt}];
      }
      // Specific data and plausible distractors replace two inherited "identify what changed" proxies.
      if(moduleId!==8 && (k==="application:main"||k==="transfer:main")) {
        const item=source[k==="application:main"?0:1];
        const original=payload(item,li,v);
        const context=["Адаптивное задание. ","Adaptive exercise. ","Бейімделетін тапсырма. "][li];
        return [k,{...v,...original,prompt:context+original.prompt}];
      }
      return [k,v];
    })),
  };
}
