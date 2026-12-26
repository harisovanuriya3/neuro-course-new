// Fictional teaching simulation: timings are illustrative, not clinical cutoffs.
// Posterior tibial SEPs and component intervals: https://pubmed.ncbi.nlm.nih.gov/11293506/
import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m8CaseId = "two-peaks-r2";

export function m8Case(language: Language): VirtualPatientScenario {
  const L = (ru: string, en: string, kz: string) => language === "RU" ? ru : language === "EN" ? en : kz;
  type Option = [key: string, text: string, response: string, feedback: string];
  function stage(
    key: string, title: string, situation: string, newData: string, task: string,
    mentorPrompt: string, mechanism: string, correctOption: number, options: [Option, Option, Option],
  ): VirtualPatientStage {
    const id = `vp-8-${m8CaseId}-${key}`;
    return {
      id, title, situation, newData, task, mentorPrompt, mechanism, correctOption,
      options: options.map(([optionId, text, response, feedback]) => ({
        id: `${id}-${optionId}`, text, response, feedback,
      })) as VirtualPatientStage["options"],
    };
  }
  const opening = L(
    "Не всегда могу сказать, куда чуть повернулась левая стопа, если не смотрю на неё.",
    "I cannot always tell which way my left foot has moved a little unless I look at it.",
    "Сол аяғыма қарамасам, оның қай бағытқа сәл қозғалғанын кейде айта алмаймын.",
  );
  const timing = L(
    "В двух независимых усреднениях при стимуляции каждого большеберцового нерва (поясничный / корковый пик): справа 22 / 40 мс, слева 22 / 49 мс. Пики размечены одинаковым способом; это числа модели, не нормы.",
    "Two independent averages agree for each tibial nerve (lumbar / cortical peak): right 22 / 40 ms, left 22 / 49 ms. Peaks were marked the same way. These are model values, not normative cutoffs.",
    "Әр асықты жілік жүйкесін қоздырғанда екі тәуелсіз орташалау бірдей нәтиже берді (белдік / қыртыстық шың): оң жақта 22 / 40 мс, сол жақта 22 / 49 мс. Шыңдар бірдей тәсілмен белгіленді. Бұл сандар норма емес, оқу үлгісінің мәндері.",
  );
  return {
    id: m8CaseId, moduleId: 8, visualProfile: null,
    title: L("Два пика и одна задержка", "Two peaks and one delay", "Екі шың және бір кідіріс"),
    patient: L("Пациент учебной симуляции", "Simulation patient", "Оқу симуляциясындағы пациент"),
    profile: L("Вымышленный взрослый", "Fictional adult", "Ойдан шығарылған ересек адам"),
    opening,
    syntheticNote: L("Учебная симуляция. Жалобы и записи вымышлены; числовые значения не являются диагностическими порогами.", "Teaching simulation. Symptoms and recordings are fictional; values are not diagnostic thresholds.", "Оқу симуляциясы. Шағымдар мен жазбалар ойдан шығарылған; сандар диагностикалық шектер емес."),
    mechanismSummary: L(
      "В этой модели после стимуляции слева интервал между зарегистрированным поясничным и корковым пиками длиннее на 9 мс. Это поддерживает задержку в проведении запротоколированного соматосенсорного ответа между этими уровнями, а не простое запаздывание входа, одинаково сдвигающее оба пика. Соматосенсорные вызванные потенциалы преимущественно оценивают крупноволоконный вход и связанные центральные пути; запись не определяет точный уровень или причину нарушения и не проверяет боль и температуру напрямую.",
      "In this model, left stimulation produces a lumbar-to-cortical peak interval 9 ms longer than right stimulation. This supports delayed transmission of the recorded somatosensory response between those recording levels rather than a simple input delay shifting both peaks equally. Somatosensory evoked potentials mainly assess large-fiber input and associated central pathways. The recording does not establish exact lesion level or cause, nor does it directly test pain and temperature.",
      "Бұл үлгіде сол жақты қоздырғанда белдік және қыртыстық шыңдар арасындағы аралық оң жақтан 9 мс ұзақ. Бұл екі шыңды бірдей ығыстыратын бастапқы сигнал кідірісінен гөрі, тіркелген соматосенсорлық жауаптың екі тіркеу деңгейі арасында кідіргенін қолдайды. Соматосенсорлық шақырылған потенциалдар негізінен ірі талшықтардан келетін сигналды және онымен байланысты орталық жолдарды бағалайды. Жазба зақымның нақты деңгейін не себебін анықтамайды, ауырсыну мен температура сезімін тікелей тексермейді.",
    ),
    comparisonLink: {href: `/modules/8/cases?lang=${language}`, title: L("Клинические задачи модуля 8", "Module 8 clinical cases", "8-модульдің клиникалық есептері")},
    stages: [
      stage("modality", L("Что именно ощущается?", "What is being sensed?", "Қандай сезім тексеріледі?"),
        opening,
        L("В карте нет результатов осмотра. Доступны три учебные пробы, дающие разные сведения.", "No examination findings are in the chart yet. Three tests can provide different information.", "Картада тексеру нәтижелері әлі жоқ. Үш оқу сынамасы әртүрлі ақпарат береді."),
        L("Какая проба непосредственно отделяет распознавание направления движения от выполнения самого движения?", "Which test directly separates sensing the direction of movement from producing the movement?", "Қай сынама қозғалыс бағытын сезуді қозғалыстың өзін орындаудан тікелей ажыратады?"),
        L("Кто совершает движение и что сообщает пациент?", "Who produces the movement, and what does the patient report?", "Қозғалысты кім жасайды, пациент нені айтады?"),
        L("При пассивном смещении сустав двигает исследователь, а пациент определяет направление без зрительной подсказки. Активное движение проверяет другую задачу.", "With passive displacement, the examiner moves the joint and the patient reports direction without vision. Active movement answers a different question.", "Пассивті қозғалыста буынды тексеруші қозғалтады, ал пациент бағытты көрмей анықтайды. Белсенді қозғалыс басқа қызметті тексереді."), 1, [
          ["active", L("Сравнить скорость активных движений стоп.", "Compare the speed of active foot movements.", "Аяқ басын белсенді қозғалту жылдамдығын салыстыру."),
            L("Активные движения обеих стоп сходны по скорости. Направление пассивного движения не спрашивали.", "Both feet move at a similar speed. No one asked about passive movement direction.", "Екі аяқ басының белсенді қозғалу жылдамдығы ұқсас. Пассивті қозғалыстың бағыты сұралған жоқ."),
            L("Нормальное выполнение движения не показывает, чувствует ли пациент небольшое внешнее смещение.", "Producing a movement normally does not show whether a small external displacement can be sensed.", "Қозғалысты қалыпты орындау сырттан жасалған шағын ығысуды пациенттің сезетінін көрсетпейді.")],
          ["passive", L("При закрытых глазах сравнить определение направления небольших пассивных движений обеих стоп.", "With eyes closed, compare direction judgments for small passive movements of both feet.", "Көз жұмулы кезде екі аяқ басының шағын пассивті қозғалыстарының бағытын анықтауды салыстыру."),
            L("Направление малых движений слева несколько раз названо неверно; при тех же условиях справа ответы точнее.", "Direction is reported incorrectly several times on the left, while judgments on the right are more accurate under the same conditions.", "Сол жақтағы шағын қозғалыстардың бағыты бірнеше рет қате айтылды; дәл сол шартта оң жақтағы жауаптар дәлірек."),
            L("Проба выявила различие в распознавании направления, но сама не устанавливает причину.", "The test found a difference in sensing direction but does not establish its cause.", "Сынама бағытты сезудегі айырманы көрсетті, бірақ себебін анықтамайды.")],
          ["touch", L("Сравнить обнаружение лёгкого прикосновения к коже обеих стоп.", "Compare detection of light touch on the skin of both feet.", "Екі аяқ басының терісіне жеңіл жанасуды байқауды салыстыру."),
            L("Лёгкое прикосновение определяется с обеих сторон. Движения суставов не предъявлялись.", "Light touch is detected on both sides. No joint movements were tested.", "Екі жақта да жеңіл жанасу сезіледі. Буын қозғалыстары тексерілген жоқ."),
            L("Обнаружение касания не измеряет распознавание направления движения сустава.", "Detecting a touch does not measure perception of joint movement direction.", "Жанасуды байқау буын қозғалысының бағытын сезуді өлшемейді.")],
        ]),
      stage("replicate", L("Пик или помеха?", "Peak or artifact?", "Шың ба, әлде кедергі ме?"),
        L("Наставник добавляет общий результат: направление пассивного движения слева распознаётся хуже. Для учебного разбора доступны записи после стимуляции большеберцового нерва справа и слева.", "The mentor adds the common finding: passive direction judgments are poorer on the left. Recordings after left and right tibial nerve stimulation are available for review.", "Тәлімгер ортақ нәтижені қосады: сол жақтағы пассивті қозғалыстың бағыты нашар ажыратылады. Талдауға оң және сол асықты жілік жүйкелері қоздырылғаннан кейінгі жазбалар берілді."),
        L("На первой корковой записи слева видны две близкие волны на фоне помехи. Поясничный ответ размечен.", "The first left-stimulation cortical recording has two nearby deflections against background noise. The lumbar response has been marked.", "Сол жақты қоздырғандағы алғашқы қыртыстық жазбада кедергі аясында екі жақын толқын бар. Белдік жауап белгіленген."),
        L("Как проверить, какую волну можно надёжно использовать для сравнения?", "How can you check which deflection can be used reliably for comparison?", "Салыстыру үшін қай толқынды сенімді пайдалануға болатынын қалай тексеруге болады?"),
        L("Сравнивайте ответы, полученные независимо при одинаковых условиях.", "Compare independently obtained responses under the same conditions.", "Бірдей жағдайда тәуелсіз алынған жауаптарды салыстырыңыз."),
        L("Привязанный ко стимулу компонент повторяется с близкой латентностью в независимых усреднениях. Случайная помеха не обязана повторять его форму и время.", "A stimulus-locked component recurs at a similar latency in independent averages. Random noise need not reproduce its timing and shape.", "Стимулмен уақыт бойынша байланысқан компонент тәуелсіз орташалауларда шамалас латенттілікпен қайталанады. Кездейсоқ кедергі оның уақытын және пішінін міндетті түрде қайталамайды."), 2, [
          ["largest", L("Разметить самую высокую волну на первой записи.", "Mark the tallest deflection on the first trace.", "Алғашқы жазбадағы ең биік толқынды белгілеу."),
            L("Выбран высокий одиночный всплеск; независимой записи для него нет.", "A tall isolated deflection is marked, with no independent replicate.", "Биік жеке ауытқу белгіленді, бірақ тәуелсіз қайталама жазба жоқ."),
            L("Большая амплитуда сама по себе не отличает помеху от ответа.", "Large amplitude alone does not distinguish an artifact from a response.", "Үлкен амплитуда кедергіні жауаптан өздігінен ажыратпайды.")],
          ["lumbar-only", L("Повторить только поясничную запись.", "Repeat the lumbar recording only.", "Тек бел деңгейіндегі жазбаны қайталау."),
            L("Поясничный пик повторяется на 22 мс. Новых данных о двух корковых волнах нет.", "The lumbar peak repeats at 22 ms. No new evidence distinguishes the two cortical deflections.", "Белдік шың 22 мс-та қайталанды. Екі қыртыстық толқынды ажырататын жаңа дерек жоқ."),
            L("Это проверяет один отсчёт, но оставляет второй неоднозначным.", "This validates one time marker but leaves the other ambiguous.", "Бұл бір уақыт белгісін тексереді, бірақ екіншісі әлі анық емес.")],
          ["independent", L("Сравнить независимые усреднения при неизменных условиях регистрации.", "Compare independent averages recorded under unchanged conditions.", "Бірдей тіркеу жағдайында алынған тәуелсіз орташалауларды салыстыру."),
            L("На корковых записях после стимуляции слева повторяется пик около 49 мс; более ранний всплеск не повторился.", "The cortical peak after left stimulation recurs near 49 ms; the earlier deflection does not recur.", "Сол жақты қоздырғаннан кейінгі қыртыстық жазбаларда шың шамамен 49 мс-та қайталанды; ертеректегі ауытқу қайталанбады."),
            L("Теперь одно и то же временное событие можно проследить в двух записях.", "The same time-locked event can now be followed in both recordings.", "Енді уақыт бойынша сәйкес келетін бір оқиғаны екі жазбада да анықтауға болады.")],
        ]),
      stage("interval", L("Две точки отсчёта", "Two time markers", "Екі уақыт белгісі"),
        L("Независимо от выбранной пробы теперь доступны сопоставимые усреднения.", "Comparable averages are now provided regardless of the earlier choice.", "Алдыңғы таңдауға қарамастан енді салыстыруға болатын орташалаулар берілді."),
        timing,
        L("Как различаются интервалы между поясничным и корковым пиками?", "How do the lumbar-to-cortical peak intervals differ?", "Белдік және қыртыстық шыңдар арасындағы аралықтар қалай ерекшеленеді?"),
        L("Сначала найдите интервал отдельно для каждой стороны.", "Compute the interval separately for each side first.", "Алдымен әр жақтың аралығын бөлек есептеңіз."),
        L("Из времени коркового пика вычтите время поясничного пика для той же стороны: справа 40 − 22 = 18 мс, слева 49 − 22 = 27 мс. Разница — 9 мс в этой модели.", "Subtract lumbar latency from cortical latency for the same side: right 40 − 22 = 18 ms, left 49 − 22 = 27 ms. The difference is 9 ms in this model.", "Әр жақ үшін қыртыстық шың уақытынан белдік шың уақытын азайтыңыз: оң жақта 40 − 22 = 18 мс, сол жақта 49 − 22 = 27 мс. Бұл үлгідегі айырма — 9 мс."), 0, [
          ["longer-left", L("Слева 27 мс и справа 18 мс: слева на 9 мс дольше.", "Left 27 ms and right 18 ms: 9 ms longer on the left.", "Сол жақта 27 мс, оң жақта 18 мс: сол жақта 9 мс ұзақ."),
            L("Разница между сторонами сохраняется после вычитания раннего времени.", "The side difference remains after subtracting the earlier latency.", "Ерте уақытты азайтқаннан кейін жақтар арасындағы айырма сақталады."),
            L("Вы сравнили одинаковый участок между двумя измеренными событиями.", "You compared the same interval between two measured events.", "Екі өлшенген оқиға арасындағы бірдей аралықты салыстырдыңыз.")],
          ["equal", L("Интервалы одинаковы, так как поясничные пики совпадают.", "The intervals are equal because the lumbar peaks match.", "Белдік шыңдар бірдей, сондықтан аралықтар тең."),
            L("Совпадает ранний отсчёт, а поздний — нет.", "The early time marker matches, but the late one does not.", "Ерте уақыт белгісі бірдей, ал кеш белгі бірдей емес."),
            L("Для сравнения интервалов нужны обе точки на каждой стороне.", "Both time markers on each side are needed to compare intervals.", "Аралықтарды салыстыру үшін әр жақтағы екі уақыт белгісі де қажет.")],
          ["total", L("Интервалы равны 49 мс слева и 40 мс справа.", "The intervals are 49 ms on the left and 40 ms on the right.", "Аралықтар сол жақта 49 мс, оң жақта 40 мс."),
            L("Эти числа отсчитаны от стимула, не от поясничного ответа.", "These values are timed from the stimulus, not the lumbar response.", "Бұл мәндер белдік жауаптан емес, стимулдан бастап өлшенген."),
            L("Совпадение величины разницы здесь не делает общую латентность межпиковым интервалом.", "The size of the difference happens to match here, but total latency is not an interpeak interval.", "Бұл жерде айырма шамасы сәйкес болғанымен, толық латенттілік шыңдар арасындағы аралыққа тең емес.")],
        ]),
      stage("counterfactual", L("Контрольный сценарий", "Counterfactual tracing", "Тек салыстыруға арналған жазба"),
        L("Не меняя карту пациента, наставник показывает отдельную модель для проверки вашего объяснения.", "Without changing the patient’s chart, the mentor shows a separate model to test your explanation.", "Тәлімгер пациент картасын өзгертпей, түсіндірмеңізді тексеруге арналған бөлек үлгіні ұсынады."),
        L("Только в контрольной модели: справа 22 / 40 мс, слева 31 / 49 мс (поясничный / корковый пик).", "In the counterfactual model only: right 22 / 40 ms, left 31 / 49 ms (lumbar / cortical peak).", "Тек салыстыруға арналған үлгіде: оң жақта 22 / 40 мс, сол жақта 31 / 49 мс (белдік / қыртыстық шың)."),
        L("Что объяснило бы такой сдвиг без увеличения времени между двумя пиками?", "What would explain this shift without adding time between the two peaks?", "Екі шыңның арасындағы уақытты ұзартпай, мұндай ығысуды не түсіндіре алады?"),
        L("Отделяйте общий сдвиг от дополнительной задержки позднего пика.", "Separate a shared shift from additional delay of the late peak.", "Ортақ ығысуды кеш шыңның қосымша кідірісінен ажыратыңыз."),
        L("В контрольном примере 40 − 22 = 49 − 31 = 18 мс. Общая задержка до регистрации раннего ответа совместима с этими числами; её конкретный источник так не определяется.", "In the counterfactual, 40 − 22 = 49 − 31 = 18 ms. A shared delay before the early response is compatible with these values; the specific source of that delay is not identified.", "Салыстыру үлгісінде 40 − 22 = 49 − 31 = 18 мс. Бұл мәндер ерте жауап тіркелгенге дейінгі ортақ кідіріске сәйкес келеді, бірақ оның нақты көзін көрсетпейді."), 1, [
          ["added-central", L("Замедление только между поясничным и корковым пиками.", "Slowing only between the lumbar and cortical peaks.", "Тек белдік және қыртыстық шыңдар арасындағы баяулау."),
            L("Оба пика слева сдвинулись на одинаковую величину.", "Both left-stimulation peaks are shifted by the same amount.", "Сол жақты қоздырғандағы екі шың да бірдей шамаға ығысқан."),
            L("Дополнительная задержка только позднего звена удлинила бы межпиковый интервал.", "A delay added only in the later segment would lengthen the interpeak interval.", "Тек кейінгі бөліктегі қосымша кідіріс шыңдар арасындағы аралықты ұзартады.")],
          ["common-shift", L("Общая задержка, уже присутствующая к моменту раннего ответа.", "A shared delay already present by the time of the early response.", "Ерте жауап берілгенге дейін пайда болған, екі шыңға ортақ кідіріс."),
            L("Ранний и поздний пики позже на 9 мс, но между ними остаётся 18 мс.", "Early and late peaks are both 9 ms later, but the interval remains 18 ms.", "Ерте және кеш шыңның екеуі де 9 мс кеш, алайда олардың арасы 18 мс болып қалады."),
            L("Такой рисунок не указывает на дополнительное замедление именно между двумя метками.", "This pattern does not indicate additional slowing specifically between the two markers.", "Бұл көрініс екі белгі арасындағы қосымша баяулауды көрсетпейді.")],
          ["no-shift", L("Обе записи совпадают по абсолютным временам.", "The two recordings match in their absolute latencies.", "Екі жазбаның абсолютті латенттіліктері бірдей."),
            L("Ни одна одноимённая пара пиков между сторонами не совпадает.", "Neither corresponding peak matches in absolute latency between sides.", "Екі жақта да аттас шыңдардың абсолютті латенттіліктері сәйкес келмейді."),
            L("Равенство интервалов не означает равенства абсолютных латентностей.", "Equal intervals do not imply equal absolute latencies.", "Аралықтардың тең болуы абсолютті латенттіліктердің теңдігін білдірмейді.")],
        ]),
      stage("pathway", L("Что представляет запись?", "What does the trace represent?", "Жазба нені көрсетеді?"),
        L("Вернитесь к основной записи пациента. Коллега хочет сделать вывод о болевой и температурной чувствительности только по этим пикам.", "Return to the patient’s actual trace. A colleague wants to infer pain and temperature sensation from these peaks alone.", "Пациенттің негізгі жазбасына оралыңыз. Әріптес ауырсыну мен температура сезімі туралы тек осы шыңдарға сүйеніп қорытынды жасағысы келеді."),
        timing,
        L("Какую часть соматосенсорной передачи эта запись оценивает преимущественно?", "Which part of somatosensory transmission does this recording mainly assess?", "Бұл жазба соматосенсорлық өткізудің қай бөлігін негізінен бағалайды?"),
        L("Не обобщайте результат одной методики на все чувствительные системы.", "Do not generalize one test to every sensory system.", "Бір әдістің нәтижесін барлық сезімталдық жүйесіне қолданбаңыз."),
        L("При обычной стимуляции смешанного периферического нерва регистрируемые ответы преимущественно связаны с быстрыми крупными миелинизированными афферентами и заднестолбово-медиальнопетлевой системой. Боль и температура требуют отдельных данных.", "With conventional mixed peripheral nerve stimulation, recorded responses primarily reflect fast, large myelinated afferents and the dorsal column–medial lemniscus system. Pain and temperature require separate evidence.", "Аралас шеткі жүйкені әдеттегі әдіспен қоздырғанда тіркелетін жауаптар негізінен жылдам ірі миелинді афференттерге және артқы баған–медиалдық ілмек жүйесіне байланысты. Ауырсыну мен температураны бағалау үшін бөлек дерек қажет."), 2, [
          ["pain", L("Преимущественно пути боли и температуры.", "Mainly pain and temperature pathways.", "Негізінен ауырсыну мен температура жолдары."),
            L("В протоколе нет отдельного ответа на болевой или температурный стимул.", "The protocol contains no separate response to a painful or thermal stimulus.", "Хаттамада ауырсыну немесе температура стимулына бөлек жауап жоқ."),
            L("Из обычных потенциалов смешанного нерва нельзя вывести состояние этих модальностей.", "Conventional mixed-nerve responses cannot identify the status of these modalities.", "Аралас жүйкенің әдеттегі жауаптары бұл сезімталдық түрлерінің жай-күйін анықтамайды.")],
          ["motor", L("Преимущественно нисходящий корково-спинномозговой путь.", "Mainly the descending corticospinal tract.", "Негізінен төмендейтін кортикоспиналдық жол."),
            L("Стимул подали на периферии, а поздний ответ записали над корой.", "Stimulation was peripheral and the late response was recorded over the cortex.", "Стимул шеткі жүйкеге беріліп, кеш жауап қыртыс үстінен тіркелді."),
            L("Протокол измеряет восходящий чувствительный ответ, а не нисходящую двигательную команду.", "The protocol measures an ascending sensory response, not a descending motor command.", "Хаттама төмендейтін қозғалыс пәрменін емес, жоғары көтерілетін сезімталдық жауабын өлшейді.")],
          ["large-fiber", L("Преимущественно быстрые крупноволоконные афференты и связанные восходящие пути.", "Mainly fast large-fiber afferents and associated ascending pathways.", "Негізінен жылдам ірі талшықты афференттер мен олармен байланысты жоғары көтерілетін жолдар."),
            L("Ответ оценивает определённую восходящую систему, но не заменяет исследование других модальностей.", "The recording assesses a particular ascending system but does not replace testing other modalities.", "Жазба белгілі бір жоғары көтерілетін жүйені бағалайды, бірақ басқа сезімталдық түрлерін тексеруді алмастырмайды."),
            L("Это согласуется с характером теста, а не доказывает сохранность или утрату боли и температуры.", "That fits the test mechanism without establishing whether pain and temperature are preserved or lost.", "Бұл сынаманың механизміне сәйкес келеді, бірақ ауырсыну мен температура сезімінің сақталғанын не жоғалғанын дәлелдемейді.")],
        ]),
      stage("report", L("От наблюдения к выводу", "From observation to inference", "Бақылаудан қорытындыға"),
        L("Запишите итог основного случая, не подставляя числа из контрольной модели.", "Report the actual case without substituting the counterfactual numbers.", "Салыстыру үлгісіндегі мәндерді қолданбай, негізгі жағдайдың қорытындысын жазыңыз."),
        L("В основной записи после стимуляции слева межпиковый интервал длиннее; данных, которые выделяют один сегмент или одну причину, нет.", "In the actual recording, the interpeak interval is longer with left stimulation; no evidence isolates a single segment or cause.", "Негізгі жазбада сол жақты қоздырғанда шыңдар арасындағы аралық ұзағырақ; бір сегментті немесе бір себепті бөліп көрсететін дерек жоқ."),
        L("Какая формулировка сохраняет и результат, и его ограничение?", "Which statement preserves both the result and its limitation?", "Қай тұжырым нәтижені де, оның шектеуін де көрсетеді?"),
        L("Различайте сторону стимуляции и сторону предполагаемого очага.", "Do not confuse stimulation side with lesion side.", "Стимул берілген жақты болжамды ошақ жағымен шатастырмаңыз."),
        L("Межпиковый интервал суммирует передачу между уровнями регистрации. Более длинный интервал при стимуляции слева не определяет сторону очага после перекрёстов, уровень сегмента или этиологию.", "The interpeak interval summarizes transmission between recording levels. A longer interval after left stimulation does not establish lesion laterality across crossings, a specific segment, or etiology.", "Шыңдар арасындағы аралық тіркеу деңгейлері арасындағы өткізуді жинақтап көрсетеді. Сол жақты қоздырғанда ұзағырақ аралық болуы айқасулардан кейінгі ошақ жағын, нақты сегментті не этиологияны анықтамайды."), 0, [
          ["qualified", L("В этой модели после стимуляции слева задержка добавляется между пиками; точный уровень и причина не установлены.", "In this model, left stimulation shows additional delay between the peaks; exact level and cause are undetermined.", "Бұл үлгіде сол жақты қоздырғанда шыңдар арасында қосымша кідіріс байқалады; нақты деңгейі мен себебі белгісіз."),
            L("Вы указали измеряемый интервал и не присвоили записи недоказанный диагноз.", "You stated the measured interval without assigning an unproven diagnosis.", "Өлшенген аралықты көрсеттіңіз және дәлелсіз диагноз қойған жоқсыз."),
            L("Запись поддерживает вывод о задержке между уровнями регистрации, а не об одном очаге.", "The trace supports an interval delay, not a single pinpointed lesion.", "Жазба нақты бір ошақты емес, тіркеу деңгейлері арасындағы кідірісті қолдайды.")],
          ["one-segment", L("Интервал доказывает один конкретный сегмент поражения спинного мозга слева.", "The interval proves damage at a specific left spinal cord segment.", "Аралық жұлынның сол жағындағы нақты бір сегменттің зақымын дәлелдейді."),
            L("Между точками регистрации несколько возможных мест задержки.", "Several sites between the recording levels could contribute to delay.", "Тіркеу деңгейлерінің арасында кідіріс болуы мүмкін бірнеше аймақ бар."),
            L("Суммарный интервал не локализует один сегмент.", "An aggregate interval does not localize one segment.", "Жиынтық аралық бір сегментті анықтамайды.")],
          ["peripheral-only", L("Совпадение поясничных пиков доказывает, что задержка целиком возникла до поясничного ответа.", "The matching lumbar peaks prove all the delay occurred before the lumbar response.", "Белдік шыңдардың сәйкестігі бүкіл кідірістің белдік жауапқа дейін болғанын дәлелдейді."),
            L("Сдвиг видно только в корковом ответе, а не в зарегистрированном поясничном.", "The shift appears in the cortical response, not in the recorded lumbar response.", "Ығысу тіркелген белдік жауапта емес, қыртыстық жауапта көрінеді."),
            L("Общая входная задержка в модели сдвинула бы обе метки, а не только позднюю.", "A shared input delay in the model would shift both markers, not only the late one.", "Бұл үлгідегі ортақ кіріс кідірісі тек кеш белгіні емес, екі белгіні де ығыстырар еді.")],
        ]),
    ],
  };
}
