import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m23SimulationId = "remember-to-press-simulation-r1";

export function m23Simulation(language: Language): VirtualPatientScenario {
  const L = (ru: string, en: string, kz: string) => language === "RU" ? ru : language === "EN" ? en : kz;
  type Option = [key: string, text: string, response: string, feedback: string];
  function stage(
    key: string, title: string, situation: string, newData: string, task: string,
    mentorPrompt: string, mechanism: string, correctOption: number, options: [Option, Option, Option],
  ): VirtualPatientStage {
    const id = `vp-23-${m23SimulationId}-${key}`;
    return {
      id, title, situation, newData, task, mentorPrompt, mechanism, correctOption,
      options: options.map(([optionId, text, response, feedback]) => ({
        id: `${id}-${optionId}`, text, response, feedback,
      })) as VirtualPatientStage["options"],
    };
  }
  const opening = L(
    "Правило я помню. Но пока решаю основную задачу, иногда пропускаю момент, когда нужно нажать дополнительную клавишу.",
    "I remember the rule. But while doing the main task, I sometimes miss the moment when I need to press the extra key.",
    "Ереже есімде. Бірақ негізгі тапсырманы орындап отырып, қосымша пернені басу керек сәтті кейде өткізіп аламын.",
  );
  const setup = L(
    "Основная задача: определить, означает ли слово животное. В одном блоке сигнал — конкретное слово (например, «лиса»), в другом — начало слова (например, «ко-»). В обоих случаях по сигналу нужно вовремя нажать отдельную клавишу.",
    "The ongoing task is to decide whether a word names an animal. In one block, the cue is a particular whole word (such as “fox”); in another, it is a word beginning (such as “co-”). The same separate key must be pressed promptly when the cue occurs.",
    "Негізгі тапсырма — сөздің жануарды білдіретінін анықтау. Бір блокта белгі — тұтас сөз (мысалы, «түлкі»), екіншісінде — сөздің басы (мысалы, «қо-»). Екі жағдайда да белгі көрінгенде бір қосымша пернені дер кезінде басу қажет.",
  );
  const results = L(
    "Сводка вымышленных блоков: без намерения — 520 мс; с сигналом-словом — 530 мс, 8/10 своевременных нажатий; с сигналом-началом слова — 606 мс, 5/10. Точность основной задачи во всех трёх условиях — 94–95%. Время — медиана правильных ответов на нецелевых пробах.",
    "Fictional block summary: no intention, 520 ms; whole-word cue, 530 ms and 8/10 timely keypresses; word-beginning cue, 606 ms and 5/10. Ongoing-task accuracy is 94–95% in all three conditions. Timing is the median for correct non-target trials.",
    "Ойдан құрастырылған блоктардың нәтижелері: ниетсіз блок — 520 мс; тұтас сөз белгісі — 530 мс, 10 реттен 8 уақтылы басу; сөз басындағы белгі — 606 мс, 10 реттен 5. Негізгі тапсырманың дәлдігі үш жағдайда да 94–95%. Көрсетілген уақыт — нысана емес сынамалардағы дұрыс жауаптардың медианасы.",
  );
  const scenario: VirtualPatientScenario & {
    provenance: {
      kind: "simulation"; citations: {title: string; href: string}[];
      documented: []; adaptationNote: string;
    };
  } = {
    id: m23SimulationId, moduleId: 23, visualProfile: null,
    title: L("Помнить правило, заметить момент", "Know the rule, catch the moment", "Ережені есте сақтап, сәтті байқау"),
    patient: L("Участник учебной симуляции", "Teaching simulation participant", "Оқу симуляциясының қатысушысы"),
    profile: L("Вымышленный участник задания на память", "Fictional participant in a memory task", "Жад тапсырмасындағы ойдан шығарылған қатысушы"),
    opening,
    syntheticNote: L("Учебная симуляция. Участник, слова, протокол и числа вымышлены.", "Teaching simulation. The participant, words, protocol, and values are fictional.", "Оқу симуляциясы. Қатысушы, сөздер, хаттама және сандар ойдан шығарылған."),
    provenance: {
      kind: "simulation",
      citations: [
        { title: "Einstein et al. (2005). Multiple processes in prospective memory retrieval: factors determining monitoring versus spontaneous retrieval.", href: "https://pubmed.ncbi.nlm.nih.gov/16131267/" },
        { title: "Scullin et al. (2010). Focal/nonfocal cue effects in prospective memory: monitoring difficulty or different retrieval processes?", href: "https://pubmed.ncbi.nlm.nih.gov/20438269/" },
      ],
      documented: [],
      adaptationNote: L(
        "Источники обосновывают различие между сигналами, связанными и не связанными с обработкой в основной задаче, и использование замедления как косвенного показателя мониторинга. Ни участник, ни наблюдения или числа не взяты из статей; это не воспроизведение их экспериментов.",
        "The sources inform the distinction between cues that do and do not overlap ongoing-task processing and the use of slowing as an indirect measure of monitoring. No participant, observation, or value comes from the articles; this is not a replication of their experiments.",
        "Дереккөздер негізгі тапсырмада өңделетін және өңделмейтін белгілердің айырмасын, сондай-ақ баяулауды бақылаудың жанама көрсеткіші ретінде қолдануды негіздейді. Қатысушы, бақылаулар мен сандар мақалалардан алынған жоқ; бұл олардың тәжірибесін қайталау емес.",
      ),
    },
    mechanismSummary: L(
      "Слова и намерение можно вспомнить по запросу, но не выполнить действие в нужный момент: это разграничивает ретроспективный компонент и выполнение проспективного намерения. В этой модели поиск начала слова сильнее замедляет основную задачу, чем сигнал-слово при смысловой классификации. Рисунок совместим с дополнительным мониторингом, но сам по себе не показывает механизм каждого ответа и не устанавливает клиническое нарушение.",
      "A person can recall the rule when asked yet fail to act at the intended moment, distinguishing the retrospective component from prospective enactment. In this simulation, searching for a word beginning slows the semantic task more than the whole-word cue does. This is consistent with additional monitoring but does not identify the mechanism of each response or establish a clinical impairment.",
      "Адам сұрағанда ережені еске түсіре алады, бірақ дәл керек кезде әрекет етпеуі мүмкін: бұл өткен ақпаратты еске түсіруді болашаққа жоспарланған әрекетті орындаудан ажыратады. Бұл үлгіде сөздің басын іздеу мағыналық тапсырманы тұтас сөз белгісіне қарағанда көбірек баяулатады. Көрініс қосымша бақылауға сәйкес келеді, бірақ әр жауаптың механизмін анықтамайды және клиникалық бұзылысты дәлелдемейді.",
    ),
    comparisonLink: { href: `/modules/23/cases?lang=${language}`, title: L("Клинические задачи модуля 23", "Module 23 clinical cases", "23-модульдің клиникалық есептері") },
    stages: [
      stage("intention", L("Знать или вовремя сделать?", "Knowing versus doing on time", "Білу ме, әлде дер кезінде орындау ма?"),
        opening,
        L("Программа отметила пропущенное нажатие. Понимал ли участник правило, ещё не проверено.", "The program logged a missed keypress. Rule knowledge has not yet been checked.", "Бағдарлама перненің басылмай қалғанын тіркеді. Қатысушы ережені түсінді ме, ол әлі тексерілген жоқ."),
        L("Что лучше проверит, сохранилось ли знание о сигнале и действии, несмотря на пропуск?", "What would best test whether cue and action knowledge survived the missed response?", "Әрекет орындалмай қалса да, белгі мен әрекет туралы білімнің сақталғанын не жақсырақ тексереді?"),
        L("Нужно отдельно проверить содержание намерения и момент его выполнения.", "Probe the content of the intention separately from its timely execution.", "Ниеттің мазмұны мен оның дер кезінде орындалуын бөлек тексеріңіз."),
        L("Воспроизведение инструкции по запросу проверяет, что надо было сделать. Своевременное действие без подсказки отражает, было ли это намерение реализовано в нужный момент.", "Reporting the instruction when asked tests what was to be done. Acting on time without a reminder shows whether that intention was enacted at the required moment.", "Нұсқауды сұрағанда еске түсіру не істеу керегін тексереді. Еске салусыз дер кезінде әрекет ету ниеттің керек сәтте орындалғанын көрсетеді."), 1, [
          ["score", L("Пересчитать только точность решений о значении слов.", "Recount only the accuracy of word-category decisions.", "Тек сөз мағынасына қатысты шешімдердің дәлдігін қайта санау."),
            L("Категории в большинстве проб определены верно. Ответа о правиле дополнительной клавиши нет.", "Category judgments are correct on most trials. Extra-key rule knowledge remains untested.", "Сөз санаттары көп сынамада дұрыс анықталды. Қосымша перне ережесін білу әлі тексерілген жоқ."),
            L("Точность основной задачи не показывает, помнит ли участник отдельное намерение.", "Ongoing-task accuracy does not show whether the separate intention is retained.", "Негізгі тапсырманың дәлдігі бөлек ниеттің есте сақталғанын көрсетпейді.")],
          ["describe", L("После блока попросить назвать сигнал и нужное действие, не подсказывая варианты.", "After the block, ask for the cue and intended action without giving options.", "Блоктан кейін нұсқаларын айтпай, белгі мен жасалуы тиіс әрекетті атауды сұрау."),
            L("Участник называет и нужное слово, и отдельную клавишу; журнал всё равно содержит пропуск.", "The participant reports both the target word and the extra key; the log still shows a miss.", "Қатысушы нысана сөзді де, қосымша пернені де атады; журналда әрекеттің орындалмай қалғаны сақталды."),
            L("Есть различие между проверкой содержания правила после блока и его исполнением во время блока.", "Knowing the rule after the block is distinct from executing it during the block.", "Блоктан кейін ережені білу мен оны блок барысында орындау — екі бөлек нәрсе.")],
          ["motor", L("Сразу попросить нажать названную экспериментатором клавишу.", "Ask for an immediate press of a key named by the examiner.", "Тексеруші атаған пернені бірден басуды сұрау."),
            L("Участник быстро нажимает указанную клавишу. Самостоятельно правило для неё не называет.", "The named key is pressed promptly. The participant is not asked to state the original rule.", "Қатысушы аталған пернені жылдам басты. Бастапқы ережені өздігінен атауы сұралған жоқ."),
            L("Ответ на прямую команду подтверждает выполнение команды, а не воспроизведение исходного правила.", "Following a direct command does not demonstrate recall of the original rule.", "Тікелей бұйрықты орындау бастапқы ереженің есте қалғанын дәлелдемейді.")],
        ]),
      stage("controls", L("Сопоставимые блоки", "Comparable blocks", "Салыстыруға болатын блоктар"),
        L("Всем доступна проверка правила после первого блока: участник правильно назвал сигнал и действие. Теперь сравниваются два типа сигналов.", "The rule check is now available to everyone: the cue and action were reported correctly after the first block. Two cue types are now compared.", "Алғашқы блоктан кейінгі тексеру нәтижесі бәріне берілді: қатысушы белгі мен әрекетті дұрыс атады. Енді белгінің екі түрі салыстырылады."),
        setup,
        L("Какой план лучше отделит тип сигнала от порядка блоков и различий в основной задаче?", "Which plan best separates cue type from block order and differences in the ongoing task?", "Қай жоспар белгі түрін блоктардың реті мен негізгі тапсырмадағы айырмалардан жақсырақ ажыратады?"),
        L("Проверьте, что ещё могло бы меняться вместе с сигналом.", "Check what else could vary with cue type.", "Белгі түрімен бірге тағы не өзгеруі мүмкін екенін тексеріңіз."),
        L("Сравнение при одной смысловой задаче, одинаковой частоте сигналов и уравновешенном порядке уменьшает альтернативы, связанные с тренировкой, усталостью или частотой. Оно не гарантирует одинаковую заметность сигналов.", "Using the same semantic task and cue frequency with counterbalanced block order reduces alternatives involving practice, fatigue, or cue frequency. It does not guarantee equal cue salience.", "Бірдей мағыналық тапсырма мен белгі жиілігін сақтап, блоктар ретін теңестіру жаттығу, шаршау немесе жиілік әсерін азайтады. Бұл белгілердің байқалуын бірдей етеді деген сөз емес."), 2, [
          ["fixed-order", L("Всегда предъявлять сигнал-слово первым, а начало слова последним.", "Always present the whole-word cue first and the word beginning last.", "Тұтас сөз белгісін үнемі бірінші, ал сөз басындағы белгіні соңғы беру."),
            L("В пробном проходе замедление больше в последнем блоке, где участник также сообщает об усталости.", "In a practice run there is more slowing in the final block, when the participant also reports fatigue.", "Сынақ өтуінде соңғы блоктағы баяулау көбірек; қатысушы дәл сол блокта шаршағанын айтты."),
            L("Порядок совпадает с типом сигнала, поэтому усталость — правдоподобная альтернатива.", "Order is tied to cue type, so fatigue is a plausible alternative.", "Блок реті белгі түрімен бірге өзгерді, сондықтан шаршау да ықтимал түсіндірме.")],
          ["different-task", L("Для слова оставить смысловую задачу, а для начала слова просить считать буквы.", "Keep semantic judgments for the whole word but count letters for the word beginning.", "Тұтас сөзге мағыналық тапсырманы қалдырып, сөз басындағы белгіге әріптерді санату."),
            L("При подсчёте букв время основной реакции меняется уже в блоке без дополнительной клавиши.", "Counting letters changes ongoing-task time even in a block with no extra key.", "Әріп санағанда қосымша пернесіз блоктың өзінде негізгі жауап уақыты өзгерді."),
            L("Так меняется и обработка слов, и базовая нагрузка: чистого сравнения нет.", "This changes both word processing and baseline load, obscuring the comparison.", "Сөз өңдеу де, бастапқы жүктеме де өзгереді, сондықтан тікелей салыстыру мүмкін емес.")],
          ["counterbalance", L("Сохранить смысловую задачу и частоту сигналов, менять порядок блоков между повторениями и добавить базовый блок без намерения.", "Keep the semantic task and cue frequency fixed, counterbalance block order across repetitions, and add a no-intention baseline.", "Мағыналық тапсырма мен белгі жиілігін өзгертпей, қайталауларда блоктардың ретін теңестіру және ниетсіз бастапқы блок қосу."),
            L("В записях есть оба порядка; частота сигналов одинакова. Доступно базовое время смысловой классификации.", "Both orders are in the records, cue frequency is matched, and baseline semantic classification time is available.", "Жазбада екі реттілік те бар; белгілердің жиілігі бірдей. Бастапқы мағыналық жіктеу уақыты тіркелген."),
            L("Теперь можно сравнить замедление относительно общей задачи, учитывая порядок.", "You can now compare slowing relative to the same task while controlling order.", "Енді блоктар ретін ескере отырып, бірдей тапсырмаға қатысты баяулауды салыстыруға болады.")],
        ]),
      stage("focal", L("Что обрабатывает основная задача?", "What does the ongoing task process?", "Негізгі тапсырмада не өңделеді?"),
        L("Далее используется план с сопоставимыми блоками, независимо от предыдущего выбора.", "The matched-block plan is used from here, regardless of the earlier choice.", "Алдыңғы таңдауға қарамастан әрі қарай салыстырмалы блоктар жоспары қолданылады."),
        setup,
        L("Какой сигнал более непосредственно связан с обычной обработкой в этой смысловой задаче?", "Which cue overlaps more directly with normal processing in this semantic task?", "Бұл мағыналық тапсырмадағы әдеттегі өңдеумен қай белгі тікелейірек байланысты?"),
        L("Чтобы понять, животное ли это, требуется ли отдельно искать заданное начало?", "Does deciding whether a word names an animal require actively searching for particular initial letters?", "Сөздің жануарды білдіретінін анықтағанда оның берілген басын арнайы іздеу қажет пе?"),
        L("В этой конструкции идентичность целого слова обрабатывается при смысловой классификации; целенаправленный поиск конкретного начала слова не является требованием основной задачи. Фокальность относится к отношению сигнал–задача, а не к слову самому по себе.", "In this setup, the whole word's identity is processed during semantic classification; deliberately scanning for a particular word beginning is not required. Focality describes the cue–task relation, not an intrinsic property of the word.", "Бұл тапсырмада тұтас сөзді тану мағыналық жіктеуге кіреді, ал сөздің белгілі бір басын әдейі іздеу негізгі тапсырмаға қажет емес. Фокалдылық сөздің жеке қасиеті емес, белгі мен тапсырманың арақатынасы."), 0, [
          ["word", L("Конкретное слово: его идентичность уже используется для смыслового решения.", "The particular whole word, because its identity is already processed for the semantic decision.", "Нақты тұтас сөз: мағыналық шешім қабылдағанда ол онсыз да танылады."),
            L("Смена предписанного сигнала не меняет основной вопрос «животное или нет?».", "Changing the prospective cue does not change the ongoing “animal or not?” judgment.", "Жоспарланған әрекет белгісін ауыстыру «жануар ма, жоқ па?» деген негізгі сұрақты өзгертпейді."),
            L("Сигнал-слово более фокален именно при выбранной смысловой задаче.", "The whole-word cue is more focal specifically in this semantic task.", "Дәл осы мағыналық тапсырмада тұтас сөз белгісінің фокалдылығы жоғарырақ.")],
          ["prefix", L("Начало слова: краткость делает его более фокальным независимо от задачи.", "The word beginning, because brevity makes it more focal regardless of the task.", "Сөздің басы: қысқа болғандықтан кез келген тапсырмада фокалдырақ."),
            L("Краткость сигнала здесь не меняет того, что от участника требуется смысловой ответ.", "Cue length does not change the requirement for a semantic judgment here.", "Белгінің қысқалығы қатысушыдан мағыналық жауап талап етілетінін өзгертпейді."),
            L("При буквенной задаче соотношение могло бы измениться; короткий сигнал не автоматически фокальный.", "The relationship could change in a letter task; being short does not make a cue focal.", "Әріптік тапсырмада қатынас өзгеруі мүмкін; қысқалық белгіні өздігінен фокалды етпейді.")],
          ["same-screen", L("Оба одинаково фокальны, так как предъявляются на одном экране.", "They are equally focal because they appear on the same screen.", "Екеуі бір экранда берілгендіктен фокалдылығы бірдей."),
            L("Место показа одинаково, но критерии распознавания различаются.", "Display location matches, but the criteria for recognizing the cues differ.", "Көрсетілу орны бірдей, бірақ белгілерді тану шарттары әртүрлі."),
            L("Совместное предъявление не означает одинаковую обработку признака в основной задаче.", "Sharing a display does not mean the same feature is processed by the ongoing task.", "Бір экранда көрсетілу негізгі тапсырмада белгінің бірдей өңделетінін білдірмейді.")],
        ]),
      stage("cost", L("Цена дополнительной задачи", "Cost to the ongoing task", "Қосымша тапсырманың негізгі жұмысқа әсері"),
        L("Время рассчитано на правильных нецелевых пробах. Из базового блока также исключены соответствующие позиции целевых проб; время дополнительного нажатия не учитывается.", "Timing uses correct non-target trials. Equivalent target positions are excluded from baseline as well; the extra keypress is not timed here.", "Уақыт нысана емес сынамалардағы дұрыс жауаптардан есептелді. Бастапқы блокта да нысана сынамаларына сәйкес орындар алынып тасталды; қосымша пернені басу уақыты есепке алынбады."),
        results,
        L("Как сравнить замедление основной задачи относительно блока без намерения?", "How do you compare slowing of the ongoing task against the no-intention baseline?", "Негізгі тапсырманың баяулауын ниетсіз бастапқы блокпен қалай салыстырасыз?"),
        L("Отдельно рассчитайте разности времени и сверьте точность.", "Calculate timing differences separately and check accuracy.", "Уақыт айырмасын бөлек есептеп, дәлдікті салыстырыңыз."),
        L("530 − 520 = 10 мс; 606 − 520 = 86 мс. При сходной наблюдаемой точности более выраженное замедление совместимо с дополнительной нагрузкой на контроль, но это описательные данные, без проверки значимости.", "530 − 520 = 10 ms; 606 − 520 = 86 ms. With similar observed accuracy, greater slowing is consistent with additional control demands, but these are descriptive values, not significance tests.", "530 − 520 = 10 мс; 606 − 520 = 86 мс. Байқалған дәлдік ұқсас болғанда көбірек баяулау қосымша бақылау жүктемесіне сай келеді, бірақ бұл тек сипаттамалық деректер, статистикалық мәнділігі тексерілмеген."), 1, [
          ["targets-as-cost", L("Сравнить 8/10 и 5/10 и принять разницу за замедление.", "Compare 8/10 with 5/10 and treat that gap as slowing.", "8/10 мен 5/10 нәтижелерін салыстырып, айырмасын баяулау деп алу."),
            L("Эта разница касается своевременных нажатий, а не времени смысловых решений.", "That difference concerns timely keypresses, not semantic decision time.", "Бұл айырма мағыналық шешім уақытына емес, пернені дер кезінде басуға қатысты."),
            L("Разделяйте успешность намерения и его цену для основной задачи.", "Distinguish successful enactment from cost to the ongoing task.", "Ниеттің орындалуын және оның негізгі тапсырмаға әсерін ажыратыңыз.")],
          ["subtract-baseline", L("Вычесть 520 мс из каждого времени: 10 мс для слова, 86 мс для начала слова.", "Subtract 520 ms from each time: 10 ms for the whole word and 86 ms for the word beginning.", "Әр уақыттан 520 мс-ты азайту: тұтас сөзге 10 мс, сөздің басына 86 мс."),
            L("Разница больше для начала слова, хотя наблюдаемая точность основной задачи почти не изменилась.", "The word-beginning condition has the larger slowing despite similar observed ongoing-task accuracy.", "Негізгі тапсырма дәлдігінің шамасы ұқсас болса да, сөз басындағы белгіде баяулау көбірек."),
            L("Числа описывают наблюдение, но не доказывают статистический эффект.", "The values describe the observation but do not establish statistical significance.", "Сандар бақылауды сипаттайды, бірақ статистикалық мәнді әсерді дәлелдемейді.")],
          ["between-only", L("Из 606 вычесть 530 и назвать 76 мс расходом каждого из условий.", "Subtract 530 from 606 and call 76 ms the cost of each cue condition.", "606-дан 530-ды азайтып, 76 мс-ты әр жағдайдың әсері деп атау."),
            L("76 мс — разница двух условий с намерением. Время без намерения не использовано.", "76 ms is the difference between the two intention conditions; the baseline was not used.", "76 мс — ниеті бар екі жағдайдың айырмасы; бастапқы уақыт қолданылған жоқ."),
            L("Разница между условиями не равна их отдельному сравнению с базой.", "The between-condition difference is not either condition’s comparison to baseline.", "Жағдайлар арасындағы айырма олардың әрқайсын бастапқы мәнмен салыстыруға тең емес.")],
        ]),
      stage("alternative", L("Чего не видно в среднем?", "What the average cannot show", "Жиынтық көрсеткіш нені ашпайды?"),
        L("Коллега считает малое замедление при сигнале-слове доказательством того, что участник никогда не искал сигнал намеренно.", "A colleague takes the small whole-word cost as proof that the participant never searched for the cue deliberately.", "Әріптес тұтас сөз белгісіндегі шағын баяулауды қатысушының белгіні ешқашан әдейі іздемегенінің дәлелі деп санайды."),
        L("Доступна медиана по блоку. Внутриблочная динамика и стратегия не измерялись отдельно.", "Only the block median is available. Within-block timing and strategy were not measured separately.", "Тек блок медианасы бар. Блок ішіндегі уақыт өзгерісі мен стратегия бөлек өлшенген жоқ."),
        L("Как проверить, мог ли небольшой итоговый сдвиг скрыть кратковременный мониторинг?", "How could you test whether the small overall shift hides intermittent monitoring?", "Жалпы шағын ығысу қысқа мерзімді бақылауды жасыруы мүмкін екенін қалай тексерер едіңіз?"),
        L("Проверяйте поведение в разные моменты блока, не только одним числом.", "Look at behavior across the block, not only one number.", "Блок барысындағы мінез-құлықты бір ғана санмен емес, әртүрлі сәттерде тексеріңіз."),
        L("Редкий или короткий поиск может почти не менять медиану. Сопоставление заранее заданных временных окон с такими же окнами базового блока позволяет искать неравномерный расход, но само по себе всё равно не идентифицирует мыслительный процесс.", "Sporadic or brief search may barely move a median. Comparing prespecified time windows with equivalent baseline windows can test for uneven costs, but still does not identify a mental process by itself.", "Сирек немесе қысқа іздеу медиананы аз өзгертуі мүмкін. Алдын ала белгіленген уақыт аралықтарын бастапқы блоктағы сондай аралықтармен салыстыру әсердің біркелкі болмауын тексереді, бірақ ойлау үдерісін өздігінен анықтамайды."), 2, [
          ["automatic-proof", L("Принять малую разницу за строгий признак отсутствия мониторинга.", "Treat a small difference as definitive evidence of no monitoring.", "Шағын айырманы бақылау болмағанының нақты дәлелі деп қабылдау."),
            L("Для коротких эпизодов поиска новых измерений не появилось.", "No new measurements address short episodes of search.", "Қысқа іздеу кезеңдері туралы жаңа өлшем алынған жоқ."),
            L("Один агрегат не различает полное отсутствие и редкое появление процесса.", "One aggregate does not distinguish absence from occasional occurrence.", "Бір жиынтық көрсеткіш үдерістің мүлде болмауын оның сирек кездесуінен ажыратпайды.")],
          ["recite-again", L("Ещё раз спросить, какого слова ждали.", "Ask again which word the participant was waiting for.", "Қатысушы қай сөзді күткенін қайта сұрау."),
            L("Участник ещё раз назвал сигнал, но внутренняя динамика блока осталась неизвестной.", "The cue was reported again, but timing within the block remains unknown.", "Қатысушы белгіні қайта атады, бірақ блок ішіндегі уақыт өзгерісі белгісіз қалды."),
            L("Так проверяется содержание правила, а не когда его отслеживали.", "This probes the rule’s content, not when it was monitored.", "Бұл бақылау уақытын емес, ереженің мазмұнын тексереді.")],
          ["windows", L("В новом повторении заранее задать окна и сравнить нецелевые реакции с такими же окнами базового блока.", "In a new run, prespecify time windows and compare non-target responses with matched baseline windows.", "Жаңа қайталауда уақыт аралықтарын алдын ала белгілеп, нысана емес жауаптарды бастапқы блоктағы сәйкес аралықтармен салыстыру."),
            L("Для запланированной проверки можно записать задержки по отдельным пробам; нового результата ещё нет.", "Trial-level latencies can be collected for the planned test; there is no new result yet.", "Жоспарланған тексеру үшін жеке сынамалардағы кідірістерді тіркеуге болады; жаңа нәтиже әлі жоқ."),
            L("Это проверяемый план, а не выдуманное подтверждение нужного механизма.", "This is a testable plan, not a fabricated confirmation of the mechanism.", "Бұл механизмді ойдан растайтын нәтиже емес, тексерілетін жоспар.")],
        ]),
      stage("conclude", L("Итог учебного сравнения", "Teaching conclusion", "Оқу салыстыруының қорытындысы"),
        L("Подведите итог по выполненным блокам. Новый контроль только запланирован.", "Summarize the completed blocks. The new control is only planned.", "Аяқталған блоктар бойынша қорытындылаңыз. Жаңа бақылау әлі тек жоспарланған."),
        L("Правило воспроизведено после блока; часть целевых действий пропущена. При сигнале-начале слова наблюдалось большее замедление основной задачи.", "The rule was recalled after the block, but some target actions were missed. Greater ongoing-task slowing occurred for the word-beginning cue.", "Блоктан кейін ереже еске түсірілді, бірақ кейбір нысаналық әрекеттер орындалмады. Сөздің басы белгі болғанда негізгі тапсырма көбірек баяулады."),
        L("Какой вывод не выходит за пределы наблюдений?", "Which conclusion stays within the evidence?", "Қай қорытынды бақылаулардың шегінен шықпайды?"),
        L("Отделите поведение, возможный механизм и то, чего протокол не измерял.", "Separate behavior, a possible mechanism, and what the protocol did not measure.", "Мінез-құлықты, ықтимал механизмді және хаттамада өлшенбегенді ажыратыңыз."),
        L("Воспроизведение правила и его своевременное выполнение — разные показатели. Цена для основной задачи даёт косвенную информацию о возможном мониторинге, но не определяет механизм каждого нажатия.", "Rule recall and timely execution are distinct outcomes. Ongoing-task cost offers indirect evidence about possible monitoring, but does not determine the mechanism of every response.", "Ережені еске түсіру мен оны дер кезінде орындау — бөлек көрсеткіштер. Негізгі тапсырмаға әсер ықтимал бақылау туралы жанама дерек береді, бірақ әр жауаптың механизмін анықтамайды."), 0, [
          ["qualified", L("Знание правила сохранилось на проверке; различия между блоками совместимы с разной нагрузкой мониторинга, но не доказывают стратегию каждой пробы.", "Rule knowledge was retained at the check; block differences fit differing monitoring demands but do not prove the strategy used on every trial.", "Тексеруде ереже есте қалған; блок айырмалары бақылау жүктемесінің әртүрлі болуына сәйкес, бірақ әр сынамадағы стратегияны дәлелдемейді."),
            L("Вы разделили измеренные результаты и возможное объяснение.", "You separated measured outcomes from a plausible explanation.", "Өлшенген нәтижені ықтимал түсіндірмеден ажыраттыңыз."),
            L("Это вывод о данном протоколе, не о клиническом расстройстве или универсальном механизме.", "This is an inference about the protocol, not a clinical impairment or a universal mechanism.", "Бұл — осы хаттамаға қатысты қорытынды, клиникалық бұзылыс немесе әмбебап механизм туралы тұжырым емес.")],
          ["lost-rule", L("Любой пропуск доказывает, что правило забылось.", "Any missed response proves that the rule was forgotten.", "Әрекеттің бір рет орындалмауы ереженің ұмытылғанын дәлелдейді."),
            L("После блока правило названо без вариантов.", "The rule was reported after the block without answer choices.", "Блоктан кейін ереже нұсқаларсыз аталды."),
            L("Невыполненное намерение совместимо и с сохранённым знанием правила.", "A missed intention is also compatible with retained knowledge of the rule.", "Ниеттің орындалмауы ереженің есте сақталуымен де үйлеседі.")],
          ["only-mechanism", L("Разница во времени доказывает единственный механизм извлечения во всех пробах.", "The timing difference proves a single retrieval mechanism on all trials.", "Уақыт айырмасы барлық сынамада еске түсірудің бір ғана механизмі болғанын дәлелдейді."),
            L("Доступны группировки по блокам, а не прямые измерения механизма в каждой пробе.", "Only block summaries, not direct trial-level mechanism measurements, are available.", "Әр сынама механизмінің тікелей өлшемі емес, блоктар бойынша жиынтық нәтижелер ғана бар."),
            L("Разная нагрузка — возможное объяснение, а не исчерпывающее доказательство.", "Different demands are a possible explanation, not conclusive evidence.", "Жүктеменің әртүрлі болуы — ықтимал түсіндірме, түпкілікті дәлел емес.")],
        ]),
    ],
  };
  return scenario;
}
