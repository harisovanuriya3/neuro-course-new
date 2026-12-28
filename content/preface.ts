import type { Language } from "./course";

type Localized = Record<Language, string>;
type ModuleOutcome = { readonly id: number; readonly summary: Localized };

const item = (id: number, RU: string, EN: string, KZ: string): ModuleOutcome =>
  ({ id, summary: { RU, EN, KZ } });

export const moduleOutcomes: readonly ModuleOutcome[] = [
  item(1, "Свяжете электрический сигнал нейрона с работой рефлекторной цепи и объясните, что изучает нейрофизиология.", "Connect a neuron's electrical signal to a reflex circuit and explain what neurophysiology studies.", "Нейронның электрлік сигналын рефлекс тізбегімен байланыстырып, нейрофизиология нені зерттейтінін түсіндіресіз."),
  item(2, "Сравните ЭЭГ и вызванные потенциалы и объясните, как усреднение помогает выделить ответ, связанный со стимулом.", "Compare EEG with evoked potentials and explain how averaging helps reveal a stimulus-linked response.", "ЭЭГ мен шақырылған потенциалдарды салыстырып, орташалау тітіркендіргішке байланысты жауапты қалай айқындайтынын түсіндіресіз."),
  item(3, "Различите роли нейронов и глии и объясните, как миелин влияет на проведение импульса.", "Distinguish the roles of neurons and glia and explain how myelin affects impulse conduction.", "Нейрондар мен глияның қызметтерін ажыратып, миелиннің импульстің өтуіне қалай әсер ететінін түсіндіресіз."),
  item(4, "Свяжете ионные градиенты и проницаемость мембраны с потенциалом покоя, а открытие каналов — с фазами потенциала действия.", "Relate ion gradients and membrane permeability to the resting potential, and channel opening to the phases of an action potential.", "Иондық градиенттер мен мембрана өткізгіштігін тыныштық потенциалымен, ал арналардың ашылуын әрекет потенциалының кезеңдерімен байланыстырасыз."),
  item(5, "Проследите путь от входа кальция в пресинаптическое окончание до изменения ответа постсинаптической клетки.", "Trace the sequence from calcium entry into a presynaptic terminal to a change in the postsynaptic response.", "Пресинапстық ұшқа кальцийдің енуінен постсинапстық жасуша жауабының өзгеруіне дейінгі үдерісті қадағалайсыз."),
  item(6, "Предскажете, как пространственная и временная суммация возбуждающих и тормозных сигналов влияют на достижение порога.", "Predict how spatial and temporal summation of excitatory and inhibitory signals affects reaching threshold.", "Қоздырушы және тежеуші сигналдардың кеңістіктік және уақыттық суммациясы табалдырыққа жетуге қалай әсер ететінін болжайсыз."),
  item(7, "Разберёте звенья рефлекторной дуги и объясните, как торможение изменяет рефлекторный ответ.", "Identify the parts of a reflex arc and explain how inhibition alters the reflex response.", "Рефлекс доғасының буындарын ажыратып, тежелу рефлекстік жауапты қалай өзгертетінін түсіндіресіз."),
  item(8, "Сопоставите ход восходящих и нисходящих путей и объясните, почему сторона нарушения зависит от уровня перекрёста.", "Compare ascending and descending pathways and explain why the side of a deficit depends on where a pathway crosses.", "Жоғарылайтын және төмендейтін жолдарды салыстырып, бұзылыс жағы жолдың айқасу деңгейіне неге байланысты екенін түсіндіресіз."),
  item(9, "Свяжете входы спинного мозга с выходом мотонейронов и объясните роль сегментарных рефлексов в регуляции тонуса.", "Connect spinal inputs to motor neuron output and explain the role of segmental reflexes in regulating muscle tone.", "Жұлынға келетін сигналдарды мотонейрондардың шығысымен байланыстырып, сегменттік рефлекстердің бұлшықет тонусын реттеудегі рөлін түсіндіресіз."),
  item(10, "Различите функции отделов ствола мозга и объясните роль ретикулярной формации в поддержании бодрствования.", "Distinguish the functions of brainstem regions and explain how the reticular formation supports wakefulness.", "Ми сабауы бөлімдерінің қызметтерін ажыратып, ретикулярлық формацияның сергектікті сақтаудағы рөлін түсіндіресіз."),
  item(11, "Проследите движение от планирования до мышечного ответа и объясните, как сенсорная обратная связь уточняет действие.", "Trace movement from planning to muscle response and explain how sensory feedback refines the action.", "Қимылдың жоспарлануынан бұлшықет жауабына дейінгі жолды қадағалап, сенсорлық кері байланыс әрекетті қалай нақтылайтынын түсіндіресіз."),
  item(12, "Объясните, как контуры базальных ганглиев участвуют в выборе действий и подавлении конкурирующих движений.", "Explain how basal ganglia circuits help select actions and suppress competing movements.", "Базальды ганглий тізбектері әрекетті таңдауға және бәсекелес қимылдарды тежеуге қалай қатысатынын түсіндіресіз."),
  item(13, "Свяжете расхождение между запланированным и фактическим движением с коррекцией, в которой участвует мозжечок.", "Relate a mismatch between intended and actual movement to cerebellar error correction.", "Жоспарланған және нақты қимыл арасындағы айырманы мишық қатысатын түзетумен байланыстырасыз."),
  item(14, "Объясните, как таламус передаёт и регулирует сигналы в двусторонних связях с корой.", "Explain how the thalamus relays and regulates signals through reciprocal connections with the cortex.", "Таламустың қыртыспен екіжақты байланыстар арқылы сигналдарды қалай жеткізіп, реттейтінін түсіндіресіз."),
  item(15, "На примере температуры тела объясните, как гипоталамус запускает ответы, возвращающие регулируемый показатель к нормальному диапазону.", "Using body temperature as an example, explain how the hypothalamus coordinates responses that return a regulated variable toward its normal range.", "Дене температурасын мысалға алып, гипоталамус реттелетін көрсеткішті қалыпты аралыққа қайтаратын жауаптарды қалай үйлестіретінін түсіндіресіз."),
  item(16, "Объясните, как взаимодействие лимбических структур связывает эмоциональную значимость опыта с мотивацией и поведением.", "Explain how interacting limbic structures link the emotional significance of experience to motivation and behavior.", "Лимбиялық құрылымдар тәжірибенің эмоциялық маңызын уәжбен және мінез-құлықпен қалай байланыстыратынын түсіндіресіз."),
  item(17, "Объясните, как миндалина участвует в усвоении эмоциональной значимости стимула и взаимодействует с другими системами памяти.", "Explain how the amygdala helps assign learned emotional significance to a stimulus and interacts with other memory systems.", "Амигдала тітіркендіргіштің эмоциялық маңызын үйренуге қалай қатысатынын және жадтың басқа жүйелерімен қалай әрекеттесетінін түсіндіресіз."),
  item(18, "Свяжете карты первичной коры с работой ассоциативных областей и объясните, почему сложная функция зависит от сети.", "Connect maps in primary cortex with association areas and explain why a complex function depends on a network.", "Бастапқы қыртыс карталарын ассоциациялық аймақтармен байланыстырып, күрделі қызметтің нейрондық желіге неге тәуелді екенін түсіндіресіз."),
  item(19, "Сопоставите проведение осязания и болевых сигналов и объясните, почему ощущение боли не сводится к активности ноцицепторов.", "Compare touch and nociceptive pathways and explain why pain is not reducible to nociceptor activity.", "Жанасу және ноцицептивтік жолдарды салыстырып, ауырсыну сезімі неліктен ноцицепторлардың белсенділігімен ғана шектелмейтінін түсіндіресіз."),
  item(20, "Проследите передачу зрительного сигнала от сетчатки до коры и свяжете характер выпадения поля зрения с ходом пути.", "Trace visual signals from retina to cortex and connect a pattern of visual field loss with the course of the pathway.", "Көру сигналының тор қабықтан қыртысқа дейінгі жолын қадағалап, көру өрісінің қай бөлігі жоғалатынын өткізгіш жолдың орналасуымен байланыстырасыз."),
  item(21, "Сравните, как рецепторы слуха и равновесия преобразуют механическое воздействие, а рецепторы вкуса и обоняния — химические сигналы.", "Compare how auditory and vestibular receptors transduce mechanical inputs while taste and smell receptors respond to chemical signals.", "Есту мен тепе-теңдік рецепторларының механикалық әсерді, ал дәм мен иіс сезу рецепторларының химиялық сигналдарды қалай түрлендіретінін салыстырасыз."),
  item(22, "Сравните симпатические и парасимпатические цепи и объясните, почему эффект на орган зависит от его рецепторов.", "Compare sympathetic and parasympathetic circuits and explain why an organ’s response depends on its receptors.", "Симпатикалық және парасимпатикалық тізбектерді салыстырып, мүше жауабының оның рецепторларына неге байланысты екенін түсіндіресіз."),
  item(23, "Различите ключевые процессы обучения, памяти и речи и объясните, как опыт изменяет обработку информации и поведение.", "Distinguish key processes of learning, memory, and language, and explain how experience changes information processing and behavior.", "Үйрену, жад және сөйлеудің негізгі үдерістерін ажыратып, тәжірибе ақпарат өңдеу мен мінез-құлықты қалай өзгертетінін түсіндіресіз."),
  item(24, "Различите стадии сна и объясните совместное влияние циркадных ритмов и накопленной потребности во сне.", "Distinguish sleep stages and explain how circadian timing and accumulated sleep pressure interact.", "Ұйқы кезеңдерін ажыратып, тәуліктік ырғақтар мен ұйқыға жиналған қажеттіліктің өзара әсерін түсіндіресіз."),
  item(25, "Объясните, как изменения синаптической передачи и перестройка сетей влияют на адаптацию и восстановление нервной системы.", "Explain how changes in synaptic transmission and network reorganization contribute to nervous system adaptation and recovery.", "Синапстық берілу өзгерістері мен желілердің қайта құрылуы жүйке жүйесінің бейімделуі мен қалпына келуіне қалай әсер ететінін түсіндіресіз."),
];

type PrefaceCopy = {
  eyebrow: string; heading: string; paragraphs: readonly [string, string];
  speaker: string; voiceNote: string; listen: string; contents: string; contentsHint: string;
};

export const preface: Record<Language, PrefaceCopy> = {
  RU: {
    eyebrow: "Предисловие", heading: "От нервного сигнала к клиническому случаю",
    paragraphs: [
      "В этом учебнике вы проследите, как нервная система воспринимает сигналы, объединяет их и управляет движением, ощущениями и поведением. Начните с темы, которая вам нужна, или откройте первый модуль.",
      "Сначала разберите механизм, затем проверьте его в лаборатории или на примере виртуального пациента. В тренировочных задачах дайте свой ответ до просмотра объяснения.",
    ],
    speaker: "Иллюстрация виртуального наставника", voiceNote: "Предисловие доступно на русском, казахском и английском. Это синтетическая озвучка, не запись голоса автора.", listen: "Прослушать предисловие",
    contents: "25 основных модулей", contentsHint: "Внутри каждого модуля сохранены 17 вспомогательных учебных разделов. Выберите тему, чтобы увидеть их.",
  },
  EN: {
    eyebrow: "Preface", heading: "From neural signals to clinical cases",
    paragraphs: [
      "In this textbook, you’ll trace how the nervous system detects and integrates signals and controls movement, sensation, and behavior. Start with the topic you need, or open Module 1.",
      "Study the mechanism first, then test it in a lab or explore it with a virtual patient. In practice cases, try your own answer before opening the explanation.",
    ],
    speaker: "Illustration of the virtual mentor", voiceNote: "The preface is available in Russian, Kazakh and English. The narration is synthesized, not a recording of the author.", listen: "Listen to the preface",
    contents: "25 core modules", contentsHint: "Each module keeps its 17 supporting learning sections. Choose a topic to explore them.",
  },
  KZ: {
    eyebrow: "Алғы сөз", heading: "Жүйке сигналынан клиникалық жағдайға дейін",
    paragraphs: [
      "Бұл оқулықта жүйке жүйесінің сигналдарды қабылдап, біріктіріп, қозғалысты, сезінуді және мінез-құлықты қалай басқаратынын қарастырасыз. Қажетті тақырыпты таңдаңыз немесе бірінші модульден бастаңыз.",
      "Алдымен механизмді түсініп алыңыз, содан кейін оны зертханада тексеріңіз немесе виртуалды пациент мысалында қарастырыңыз. Жаттығу тапсырмасында түсіндірмені ашпас бұрын өз жауабыңызды беріп көріңіз.",
    ],
    speaker: "Виртуалды тәлімгердің иллюстрациясы", voiceNote: "Алғы сөз қазақша, орысша және ағылшынша қолжетімді. Бұл автордың дауыс жазбасы емес, синтезделген дауыс.", listen: "Алғы сөзді тыңдау",
    contents: "25 негізгі модуль", contentsHint: "Әр модульдегі 17 қосымша оқу бөлімі сақталған. Оларды ашу үшін тақырыпты таңдаңыз.",
  },
};
