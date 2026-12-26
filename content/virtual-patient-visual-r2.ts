// Fictional M20 case. Evidence for reasoning, not borrowed patient data:
// https://pubmed.ncbi.nlm.nih.gov/16567710/ (clinical–anatomic correlation and its limits)
// https://pubmed.ncbi.nlm.nih.gov/1884174/ (different occipital sites can cause quadrant defects)
// https://pubmed.ncbi.nlm.nih.gov/10825363/ (testing visual extinction with competing stimuli)
import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const visualCaseId = "missing-corner-r2";

export function visualCase(language: Language): VirtualPatientScenario {
  const L = (ru: string, en: string, kz: string) => language === "RU" ? ru : language === "EN" ? en : kz;
  type Option = [meaningfulId: string, text: string, response: string, feedback: string];
  function stage(
    key: string, title: string, situation: string, newData: string, task: string,
    mentorPrompt: string, mechanism: string, correctOption: number, options: [Option, Option, Option],
  ): VirtualPatientStage {
    const id = `vp-20-${visualCaseId}-${key}`;
    return {
      id, title, situation, newData, task, mentorPrompt, mechanism, correctOption,
      options: options.map(([optionId, text, response, feedback]) => ({
        id: `${id}-${optionId}`, text, response, feedback,
      })) as VirtualPatientStage["options"],
    };
  }
  const opening = L(
    "Когда смотрю в середину панели, иногда не замечаю значок в её нижнем углу. Если перевожу взгляд на значок, могу его прочитать.",
    "When I look at the middle of a display, I sometimes miss an icon in a lower corner. If I look straight at it, I can read it.",
    "Экранның ортасына қарағанда, төменгі бұрыштағы белгішені кейде байқамаймын. Көзімді белгішеге бұрсам, оны оқи аламын.",
  );
  const maps = L(
    "На двух повторных картах с надёжной фиксацией взора каждый глаз отдельно пропускает мишени в одном и том же секторе: ниже и правее точки фиксации. В правом верхнем секторе мишени видны.",
    "On two repeat maps with reliable fixation, each eye tested on its own misses targets in the same sector: below and to the right of fixation. Targets in the upper right sector are detected.",
    "Көзқарас тұрақты бекітілген екі қайталама картада әр көз жеке тексерілгенде бір сектордағы нысаналарды байқамайды: қарау нүктесінен төмен және оң жақта. Жоғарғы оң сектордағы нысаналар көрінеді.",
  );
  const single = L(
    "Одиночная мишень справа внизу пропускается и без конкурирующей мишени; одиночные мишени в контрольных секторах замечены.",
    "A single target in the lower right is missed even without a competing target; single targets in control sectors are detected.",
    "Төменгі оң жақтағы жалғыз нысана бәсекелес нысанасыз да байқалмайды. Бақылау секторларындағы жалғыз нысаналар көрінеді.",
  );
  return {
    id: visualCaseId, moduleId: 20, visualProfile: null,
    title: L("Пропавший угол", "The missing corner", "Көрінбей қалған бұрыш"),
    patient: L("Пациент учебной симуляции", "Simulation patient", "Оқу симуляциясындағы пациент"),
    profile: L("Вымышленный взрослый", "Fictional adult", "Ойдан шығарылған ересек адам"),
    opening,
    syntheticNote: L("Учебная симуляция. Жалобы и результаты проверки вымышлены.", "Teaching simulation. Symptoms and findings are fictional.", "Оқу симуляциясы. Шағымдар мен тексеру нәтижелері ойдан шығарылған."),
    mechanismSummary: L(
      "Воспроизводимое выпадение справа внизу в поле зрения каждого глаза, в том числе для одиночных мишеней, указывает на левый ретрохиазмальный зрительный путь. Дорсальная зрительная лучистость и верхняя затылочная репрезентация нижнего поля — возможные уровни. Карты не определяют точный очаг и его причину, а проба с одиночными стимулами не исключает сопутствующего нарушения внимания.",
      "A reproducible lower-right defect in the field of each eye, including for single targets, points to the left retrochiasmal visual pathway. The dorsal optic radiation and the superior occipital representation of the lower field are plausible levels. Field maps do not identify the exact lesion site or cause, and a single-target test does not rule out a coexisting attention deficit.",
      "Әр көздің көру өрісінің төменгі оң бөлігінде, соның ішінде жалғыз нысаналарда да қайталанатын ақау хиазмадан кейінгі сол жақ көру жолын меңзейді. Көру сәулеленуінің дорсалды бөлігі және төменгі өрісті бейнелейтін жоғарғы шүйде аймағы — ықтимал деңгейлер. Көру өрісінің карталары ошақтың нақты орнын немесе себебін анықтамайды; жалғыз нысанамен жүргізілген сынама зейіннің қосымша бұзылуын жоққа шығармайды.",
    ),
    comparisonLink: {
      href: `/modules/20/cases?lang=${language}`,
      title: L("Клинические задачи модуля 20", "Module 20 clinical cases", "20-модульдің клиникалық есептері"),
    },
    stages: [
      stage("measure", L("Первое измерение", "First measurement", "Бастапқы өлшеу"), opening,
        L("Учебная карта ещё не содержит измерений по каждому глазу.", "The teaching chart has no separate measurements for either eye yet.", "Оқу картасында әр көзге қатысты жеке өлшемдер әлі жоқ."),
        L("Как проверить, зависит ли пропуск значка от его положения и от того, каким глазом смотрят?", "How would you test whether the missed icon depends on its position and on which eye is viewing?", "Белгішені байқамау оның орнына және қай көзбен қарағанға байланысты екенін қалай тексерер едіңіз?"),
        L("Уточните, что измеряет каждый метод.", "Identify what each method measures.", "Әр әдістің нені өлшейтінін анықтаңыз."),
        L("Острота оценивает различение центральных деталей; периметрия картирует чувствительность по отношению к точке фиксации.", "Acuity tests central detail; perimetry maps sensitivity relative to fixation.", "Көру өткірлігі орталық ұсақ бөлшектерді ажыратуды бағалайды; периметрия қарау нүктесіне қатысты сезімталдық картасын жасайды."), 1, [
          ["acuity", L("Измерить только центральную остроту каждого глаза.", "Measure central acuity in each eye only.", "Әр көздің орталық көру өткірлігін ғана өлшеу."),
            L("Мелкие знаки в центре различимы каждым глазом. Точки вне центра не проверяли.", "Small central symbols are legible with each eye. Off-center positions were not tested.", "Ортадағы ұсақ белгілер әр көзбен оқылады. Орталықтан тыс нүктелер тексерілген жоқ."),
            L("Этот результат не отвечает на вопрос, где пропадают мишени.", "This does not establish where targets are missed.", "Бұл нәтиже нысаналар қай тұста байқалмайтынын көрсетпейді.")],
          ["monocular-maps", L("Картировать поле каждого глаза при фиксации центральной точки.", "Map each eye’s field while the patient fixates a central point.", "Орталық нүктеге тұрақты қарап тұрып, әр көздің көру өрісін жеке картаға түсіру."),
            L("В обоих глазах первые карты показывают сходную зону пропусков. Один запуск отмечен флагом нестабильной фиксации.", "Initial maps from both eyes show a similar area of missed targets. One run is flagged for unstable fixation.", "Екі көздің бастапқы карталарында нысаналар ұқсас аймақта байқалмаған. Бір өлшеуде көзқарас тұрақсыз бекітілгені белгіленді."),
            L("Это даёт карты для сравнения, но качество записи нужно проверить.", "The maps can be compared, but recording quality needs checking.", "Карталарды салыстыруға болады, бірақ жазбаның сапасын тексеру қажет.")],
          ["binocular", L("Предъявить значки в разных местах, оставив оба глаза открытыми.", "Present icons at different locations with both eyes open.", "Екі көзді де ашық қалдырып, белгішелерді әртүрлі орындарда көрсету."),
            L("При совместном зрении несколько нижних значков не замечены. Отдельных карт для глаз нет.", "Several lower icons are missed with both eyes viewing. There are no separate maps for the eyes.", "Екі көзбен қарағанда төменгі бірнеше белгіше байқалмады. Көздердің жеке карталары жоқ."),
            L("Пропуски обнаружены, но нельзя сравнить вклад каждого глаза.", "Missed targets were found, but the two eyes cannot be compared.", "Нысаналардың байқалмағаны анықталды, бірақ екі көзді салыстыру мүмкін емес.")],
        ]),
      stage("control", L("Проверка воспроизводимости", "Check reproducibility", "Нәтиженің қайталануын тексеру"),
        L("Наставник показывает первичную периметрию, чтобы этот этап был доступен после любого решения.", "The mentor supplies the initial perimetry so this step is available after any decision.", "Бұл кезең алдыңғы кез келген таңдаудан кейін қолжетімді болуы үшін тәлімгер бастапқы периметрияны ұсынады."),
        L("На одном из первых измерений зарегистрирована нестабильная фиксация взора.", "One of the initial field runs recorded unstable fixation.", "Көру өрісін бастапқы өлшеулердің бірінде көзқарастың тұрақсыз бекітілуі тіркелді."),
        L("Как отличить устойчивый дефект от смещения карты из-за движения глаз?", "How can you distinguish a stable defect from map displacement caused by gaze shifts?", "Тұрақты ақауды көз қозғалысынан картаның ығысуынан қалай ажыратуға болады?"),
        L("Что должно оставаться неизменным между измерениями?", "What needs to remain stable between measurements?", "Өлшеулер арасында не тұрақты болуы керек?"),
        L("Периметрия отсчитывает координаты от точки фиксации. Движение глаза меняет положение стимула относительно сетчатки; повтор с контролем фиксации проверяет воспроизводимость.", "Perimetry measures locations relative to fixation. Eye movement changes the stimulus position relative to the retina; repeating with fixation monitoring tests reproducibility.", "Периметрия нүктелердің орнын қарау нүктесіне қатысты өлшейді. Көз қозғалысы тітіркендіргіштің торқабыққа қатысты орнын өзгертеді; көзқарасты бақылап қайталау нәтижені тексереді."), 2, [
          ["average", L("Усреднить первые карты, не учитывая флаг фиксации.", "Average the first maps without considering the fixation flag.", "Көзқарас туралы ескертуді ескермей, алғашқы карталардың орташа мәнін алу."),
            L("Граница зоны выглядит более размытой; новой записи нет.", "The area's edge looks blurrier; there is no new recording.", "Аймақтың шеті көмескіленді, жаңа жазба жоқ."),
            L("Усреднение не исправляет систематическое смещение при неверной фиксации.", "Averaging does not correct systematic displacement from poor fixation.", "Орташалау көзқарас дұрыс бекітілмегендегі жүйелі ығысуды түзетпейді.")],
          ["reading", L("Повторить чтение мелкой строки в центре.", "Repeat reading a small line at the center.", "Ортадағы ұсақ жолды қайта оқыту."),
            L("Центральная строка прочитана как и раньше. Данные о периферических точках не изменились.", "The central line is read as before. No peripheral data were added.", "Ортадағы жол бұрынғыдай оқылды. Шеткі нүктелер туралы жаңа дерек жоқ."),
            L("Стабильная острота не устраняет ошибку координат карты.", "Stable acuity does not resolve a coordinate error on the map.", "Көру өткірлігінің тұрақты болуы карта координаттарындағы қатені түзетпейді.")],
          ["repeat", L("Переснять поля по одному глазу с контролем фиксации взора.", "Remap one eye at a time while monitoring fixation.", "Көзқарастың бекітілуін бақылап, әр көздің өрісін қайта өлшеу."),
            maps,
            L("Пропуски повторились после контроля качества записи; карты можно сравнивать.", "Missed targets recur on quality-controlled maps, so the patterns can be compared.", "Жазбаның сапасы бақыланғанда да нысаналар байқалмады; карталарды салыстыруға болады.")],
        ]),
      stage("competition", L("Проба на конкуренцию", "Test for competition", "Бәсекелес нысаналар сынамасы"),
        L("Теперь всем доступны повторные карты. Наставник предлагает проверить, объясняется ли пропуск только одновременным предъявлением двух мишеней.", "Everyone now has the repeat maps. The mentor asks whether missing a target can be explained solely by two targets appearing together.", "Қайталама карталар енді барлығына қолжетімді. Тәлімгер нысананың байқалмауы тек екі нысананың қатар көрсетілуінен бола ма деп тексеруді ұсынады."),
        maps,
        L("Какая проба поможет отличить пропуск одиночной мишени от её выпадения только при конкуренции?", "Which test distinguishes a miss of a single target from a miss only under competition?", "Жалғыз нысананы өткізіп алуды тек бәсекелестік кезінде байқамаудан қай сынама ажыратады?"),
        L("Сопоставьте условия предъявления.", "Compare the presentation conditions.", "Нысаналарды көрсету жағдайларын салыстырыңыз."),
        L("Для зрительного угасания при двусторонней одновременной стимуляции характерно, что одиночную мишень в том же месте замечают, а в паре пропускают. Если одиночная мишень тоже пропускается, этим эффектом одним наблюдение не объяснить.", "Visual extinction in bilateral simultaneous stimulation is exemplified by detection of a single target but missing a target at the same location when paired. If the single target is also missed, extinction alone does not explain the finding.", "Екі жаққа бір мезгілде көрсеткендегі көру сөнуінде сол орындағы жалғыз нысана көрінеді, ал жұппен берілсе байқалмайды. Жалғыз нысана да байқалмаса, нәтижені тек осы әсермен түсіндіруге болмайды."), 0, [
          ["single-pair", L("Сравнить одиночные мишени и пары в симметричных местах по обе стороны фиксации.", "Compare single targets and pairs at matched locations on opposite sides of fixation.", "Қарау нүктесінің екі жағындағы симметриялы орындарда жалғыз және жұп нысаналарды салыстыру."),
            single,
            L("Пропуск не требует второго стимула. Результат не исключает дополнительного нарушения внимания.", "A second stimulus is not required for the miss. An additional attention deficit is not excluded.", "Нысананың байқалмауы үшін екінші стимул қажет емес. Зейіннің қосымша бұзылуы жоққа шығарылмайды.")],
          ["pairs-only", L("Показывать только пары мишеней одновременно.", "Show only simultaneous pairs of targets.", "Тек бір мезгілдегі жұп нысаналарды көрсету."),
            L("В паре нижняя правая мишень пропущена. Одиночную мишень в этой точке не предъявляли.", "The lower-right target in a pair is missed. No single target was presented at that location.", "Жұптағы төменгі оң нысана байқалмады. Бұл нүктеде жалғыз нысана көрсетілген жоқ."),
            L("По одному условию нельзя узнать, была ли конкуренция необходима.", "A single condition does not show whether competition was necessary.", "Бір жағдай арқылы бәсекелестіктің қажет болғанын анықтау мүмкін емес.")],
          ["contrast-only", L("Сравнить только контраст двух центральных знаков.", "Compare contrast of two central symbols only.", "Ортадағы екі белгінің контрастын ғана салыстыру."),
            L("Разница контраста в центре различима. Нижний сектор не проверен.", "The contrast difference at the center is detected. The lower sector is not tested.", "Ортадағы контраст айырмасы ажыратылады. Төменгі сектор тексерілген жоқ."),
            L("Эта проба не проверяет зависимость пропусков от второго стимула.", "This does not test whether misses depend on a second stimulus.", "Бұл сынама нысананың байқалмауы екінші стимулға байланысты ма екенін тексермейді.")],
        ]),
      stage("side", L("Сторона и уровень", "Side and level", "Жағы мен деңгейі"),
        L("В итоговой карте объединены все результаты, независимо от выбранных проб.", "The completed chart supplies all results regardless of your earlier choices.", "Қорытынды картада бұрын таңдалған сынамаларға қарамастан барлық нәтиже берілген."),
        maps + " " + single,
        L("Где искать общий участок зрительного пути для этого дефекта?", "Where would you look for a shared segment of the visual pathway to explain this defect?", "Бұл ақауды түсіндіретін ортақ көру жолын қай жерден іздер едіңіз?"),
        L("Не путайте правую часть пространства и правый глаз.", "Distinguish the right side of space from the right eye.", "Кеңістіктің оң жағын оң көзбен шатастырмаңыз."),
        L("Информация из правой половины пространства от обоих глаз объединяется в левом зрительном пути за хиазмой: волокна от носовой половины сетчатки правого глаза пересекаются, от височной половины сетчатки левого глаза — нет.", "Information from the right half of space in both eyes converges in the left visual pathway after the chiasm: nasal retinal fibers from the right eye cross, while temporal retinal fibers from the left eye do not.", "Екі көзден кеңістіктің оң жартысы туралы ақпарат хиазмадан кейінгі сол жақ көру жолында бірігеді: оң көздің торқабығының мұрын жақ талшықтары айқасады, ал сол көздің самай жақ талшықтары айқаспайды."), 1, [
          ["right-path", L("В правом зрительном пути после хиазмы.", "In the right postchiasmal visual pathway.", "Хиазмадан кейінгі оң жақ көру жолында."),
            L("Ваш вариант предсказывает пропуски слева от фиксации.", "Your hypothesis predicts misses to the left of fixation.", "Бұл болжам бойынша нысаналар қарау нүктесінің сол жағында байқалмас еді."),
            L("Сторону поля нужно соотнести с противоположным полушарием.", "Match the field side to the opposite hemisphere.", "Көру өрісінің жағын қарама-қарсы ми сыңарымен сәйкестендіріңіз.")],
          ["left-path", L("В левом зрительном пути после хиазмы.", "In the left postchiasmal visual pathway.", "Хиазмадан кейінгі сол жақ көру жолында."),
            L("Один участок может объяснить общую зону пропусков на двух картах.", "A single segment can account for the overlapping missed area on the two maps.", "Бір аймақ екі картадағы бірдей секторда нысаналардың байқалмауын түсіндіре алады."),
            L("Оба глаза передают сведения о правой части пространства в левый ретрохиазмальный путь.", "Both eyes send right-field information to the left retrochiasmal pathway.", "Екі көз оң жақ көру өрісі туралы ақпаратты хиазмадан кейінгі сол жақ жолға жібереді.")],
          ["right-nerve", L("В правом зрительном нерве до хиазмы.", "In the right optic nerve before the chiasm.", "Хиазмаға дейінгі оң жақ көру жүйкесінде."),
            L("Этот вариант не объясняет карту левого глаза.", "This hypothesis does not account for the left-eye map.", "Бұл болжам сол көздің картасын түсіндірмейді."),
            L("Зрительный нерв до перекрёста переносит информацию только от своего глаза.", "Before the chiasm, an optic nerve carries information from its own eye only.", "Хиазмаға дейін көру жүйкесі тек өз көзінен келетін ақпаратты өткізеді.")],
        ]),
      stage("retinotopy", L("Верх и низ карты", "Upper and lower field map", "Өрістің жоғарғы және төменгі бөліктері"),
        L("Вы сузили гипотезу до участка после хиазмы. Теперь сравните верхние и нижние точки справа от фиксации.", "You have narrowed the hypothesis to a postchiasmal site. Now compare upper and lower points to the right of fixation.", "Болжам хиазмадан кейінгі аймаққа дейін нақтыланды. Енді қарау нүктесінің оң жағындағы жоғарғы және төменгі нүктелерді салыстырыңыз."),
        L("Нижние правые точки пропускаются; при сопоставимом расстоянии от центра верхние правые точки замечены.", "Lower-right targets are missed; upper-right targets at a comparable distance from fixation are detected.", "Ортадан шамалас қашықтықтағы төменгі оң нысаналар байқалмайды, ал жоғарғы оң нысаналар көрінеді."),
        L("Какие уровни слева согласуются с таким ограничением дефекта?", "Which left-sided levels are compatible with this field restriction?", "Сол жақтағы қай деңгейлер ақаудың осылай шектелуіне сәйкес келеді?"),
        L("Проследите представительство нижнего поля на нескольких уровнях.", "Trace the lower-field representation across more than one level.", "Төменгі көру өрісінің бірнеше деңгейде қалай бейнеленетінін қарастырыңыз."),
        L("Нижнее поле проецируется на верхнюю часть сетчатки. После латерального коленчатого тела нижнее поле представлено преимущественно в дорсальной зрительной лучистости и верхних отделах зрительной коры (в V1 — над шпорной бороздой). Сходные дефекты возможны на разных участках.", "The lower field projects onto the superior retina. Beyond the lateral geniculate nucleus, it is represented mainly in the dorsal optic radiation and superior visual cortex (in V1, above the calcarine sulcus). Similar defects can arise at different sites.", "Төменгі көру өрісі торқабықтың жоғарғы бөлігіне проекцияланады. Латералды тізелі денеден кейін ол көбіне көру сәулеленуінің дорсалды бөлігінде және көру қыртысының жоғарғы бөлімдерінде (V1-де — тепкі жүлгесінің үстінде) бейнеленеді. Ұқсас ақаулар әртүрлі аймақта туындауы мүмкін."), 2, [
          ["ventral-upper", L("Вентральная зрительная лучистость или нижний берег шпорной борозды.", "The ventral optic radiation or the lower bank of the calcarine sulcus.", "Көру сәулеленуінің вентралды бөлігі немесе тепкі жүлгесінің төменгі жиегі."),
            L("Оба предложенных участка связаны преимущественно с верхним полем.", "Both proposed sites mainly relate to the upper field.", "Ұсынылған екі аймақ та негізінен жоғарғы көру өрісімен байланысты."),
            L("Наблюдаемый дефицит ограничен снизу, а не сверху.", "The observed deficit is inferior, not superior.", "Байқалған ақау өрістің жоғарғы емес, төменгі бөлігінде.")],
          ["complete-left-tract", L("Полное прерывание всех волокон зрительного тракта слева.", "Complete interruption of all fibers in the left optic tract.", "Сол жақ көру трактының барлық талшығының толық үзілуі."),
            L("Из этого варианта следовало бы выпадение и верхнего правого сектора.", "This hypothesis would also predict loss in the upper-right sector.", "Бұл болжам бойынша жоғарғы оң сектор да көрінбеуі керек еді."),
            L("Обширное прерывание не объясняет сохранённый правый верхний сектор.", "A complete interruption does not explain the spared upper-right sector.", "Толық үзілу жоғарғы оң сектордың сақталуын түсіндірмейді.")],
          ["dorsal-lower", L("Дорсальная зрительная лучистость или верхняя затылочная репрезентация нижнего поля.", "The dorsal optic radiation or the superior occipital representation of the lower field.", "Көру сәулеленуінің дорсалды бөлігі немесе төменгі өрісті бейнелейтін жоғарғы шүйде аймағы."),
            L("Оба предложенных уровня согласуются с преимущественно нижним дефектом.", "Both proposed levels fit a mainly lower-field defect.", "Ұсынылған екі деңгей де негізінен төменгі өрістегі ақауға сәйкес келеді."),
            L("Карта позволяет сузить поиск, но не выбрать единственный из этих уровней.", "The field map narrows the search but does not distinguish these levels by itself.", "Карта іздеу ауқымын тарылтады, бірақ осы деңгейлердің бірін жеке анықтамайды.")],
        ]),
      stage("report", L("Вывод с оговоркой", "A qualified conclusion", "Шектеуі көрсетілген қорытынды"),
        L("Подготовьте одну фразу для учебного разбора. Не добавляйте обследований, которых в карте нет.", "Write a one-sentence teaching conclusion. Do not add tests not in the chart.", "Оқу талдауына бір сөйлемдік қорытынды жазыңыз. Картада жоқ зерттеулерді қоспаңыз."),
        L("Доступны повторные поля и результаты проб. Данных визуализации нет.", "Repeat field maps and test results are available. No imaging is supplied.", "Көру өрісінің қайталама карталары мен сынама нәтижелері бар. Бейнелеу деректері берілмеген."),
        L("Какой вывод отделяет данные от гипотезы?", "Which conclusion separates observations from hypothesis?", "Қай қорытынды деректерді болжамнан ажыратады?"),
        L("Укажите, что известно, что вероятно и чего пока нельзя определить.", "State what is known, what is likely, and what remains undetermined.", "Не белгілі, не ықтимал және нені әлі анықтау мүмкін емес екенін көрсетіңіз."),
        L("Проекции поля помогают определить сторону и вероятный уровень, но для уточнения места и причины нужны другие независимые данные.", "Field projections support a side and likely level, but exact site and cause require other independent evidence.", "Көру өрісінің проекциялары зақымның жағы мен ықтимал деңгейін көрсетеді, бірақ нақты орны мен себебін анықтауға басқа тәуелсіз деректер қажет."), 0, [
          ["qualified", L("Воспроизводимый правый нижний гомонимный дефект указывает на левый ретрохиазмальный путь; точный очаг и причина не установлены.", "A reproducible right inferior homonymous defect points to the left retrochiasmal pathway; exact site and cause are not established.", "Қайталанатын оң жақ төменгі гомонимді ақау хиазмадан кейінгі сол жақ жолды меңзейді; ошақтың нақты орны мен себебі анықталмаған."),
            L("Запись содержит проверяемый признак и обозначает предел вывода.", "The report states a verifiable finding and the limit of inference.", "Жазба тексерілетін белгіні және қорытындының шегін көрсетеді."),
            L("Данные поддерживают локализацию, но не подтверждают конкретный анатомический очаг или этиологию.", "The evidence supports a localization but does not confirm a specific anatomical site or etiology.", "Деректер орналасу болжамын қолдайды, бірақ нақты анатомиялық ошақты не этиологияны растамайды.")],
          ["pinpoint", L("По форме карты доказан очаг в одной извилине и установлена его причина.", "The shape of the map proves a lesion in one gyrus and identifies its cause.", "Карта пішіні бір иірімдегі ошақты дәлелдейді әрі себебін анықтайды."),
            L("В карте нет независимого подтверждения места или причины.", "The chart has no independent evidence for site or cause.", "Картада орын не себеп туралы тәуелсіз растау жоқ."),
            L("Одинаковая форма поля возможна при разных очагах и причинах.", "Different sites and causes can produce the same field pattern.", "Әртүрлі ошақтар мен себептер көру өрісінде бірдей ақау туғызуы мүмкін.")],
          ["dismiss", L("Без визуализации поля зрения вообще не помогают локализации.", "Without imaging, field maps contribute nothing to localization.", "Бейнелеусіз көру өрісінің карталары зақым орнын анықтауға мүлдем көмектеспейді."),
            L("Повторные записи уже показывают согласованный дефект справа внизу на каждом глазу.", "Repeat recordings already show a matching lower-right defect in each eye.", "Қайталама жазбалар әр көзде сәйкес келетін төменгі оң жақ ақауды көрсетіп тұр."),
            L("Нельзя назвать точный очаг, но обоснованную гипотезу выдвинуть можно.", "An exact site cannot be named, but a reasoned hypothesis is possible.", "Нақты ошақты атау мүмкін емес, бірақ негізделген болжам ұсынуға болады.")],
        ]),
    ],
  };
}
