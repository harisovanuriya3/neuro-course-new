// Fictional teaching recording. Mechanism references, not the source of numerical data:
// Burke, H reflex recruitment and collision: https://pmc.ncbi.nlm.nih.gov/articles/PMC6123946/
// Hultborn et al., post-activation depression: https://pubmed.ncbi.nlm.nih.gov/8801125/
// Repeated-stimulus interval comparison: https://pmc.ncbi.nlm.nih.gov/articles/PMC2652189/
import type { Language } from "./course";
import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

export const m7CaseId = "two-waves-one-muscle-r2";

export function m7Case(language: Language): VirtualPatientScenario {
  const L = (ru: string, en: string, kz: string) => language === "RU" ? ru : language === "EN" ? en : kz;
  type Option = [string, string, string, string];
  function S(
    key: string, title: string, situation: string, newData: string, task: string, mentorPrompt: string,
    mechanism: string, correctOption: number, options: [Option, Option, Option],
  ): VirtualPatientStage {
    const id = `vp-7-${m7CaseId}-${key}`;
    const option = ([key, text, response, feedback]: Option) => ({ id: `${id}-${key}`, text, response, feedback });
    return { id, title, situation, newData, task, mentorPrompt, mechanism, correctOption,
      options: [option(options[0]), option(options[1]), option(options[2])] };
  }

  const opening = L(
    "В симуляторе я чувствую только один короткий толчок в икре. Почему на записи могут быть две волны?",
    "In the simulation I feel only one brief twitch in my calf. Why might the trace show two waves?",
    "Симуляцияда балтыр бұлшықетім бір-ақ рет қысқа жиырылғандай сезіледі. Неліктен жазбада екі толқын болуы мүмкін?",
  );
  const timings = L(
    "На повторных ЭМГ камбаловидной мышцы отклонения начинаются через 6 и 31 мс после метки одиночного стимула большеберцового нерва.",
    "Repeat soleus EMG traces show deflections beginning 6 and 31 ms after a single tibial-nerve stimulus marker.",
    "Асықты жілік жүйкесіне берілген бір тітіркендіргіш белгісінен кейін камбала тәрізді бұлшықеттің қайталама ЭМГ жазбасында 6 және 31 мс-та екі ауытқу басталады.",
  );

  return {
    id: m7CaseId, moduleId: 7, visualProfile: null,
    title: L("Две волны одной мышцы", "Two waves in one muscle", "Бір бұлшықеттегі екі толқын"),
    patient: L("Пациент учебной симуляции", "Simulation patient", "Оқу симуляциясындағы пациент"),
    profile: L("Вымышленный взрослый; анализ готовых записей", "Fictional adult; analysis of existing traces", "Ойдан шығарылған ересек адам; дайын жазбаларды талдау"),
    opening,
    syntheticNote: L("Учебная симуляция: персонаж и все значения вымышлены. Никаких процедур выполнять не нужно.", "Teaching simulation: the person and all values are fictional. No procedures are to be performed.", "Оқу симуляциясы: кейіпкер мен барлық мәндер ойдан шығарылған. Ешқандай шараны орындау қажет емес."),
    mechanismSummary: L(
      "Ранняя M-волна возникает при прямом возбуждении двигательных аксонов, а поздний H-ответ проходит через спинальную цепь с участием афферентов Ia. Большой стимул может уменьшить H-ответ из-за столкновения встречных импульсов в двигательных аксонах; недавняя активация рефлекторного пути тоже может временно уменьшить ответ. Записи показывают зависимость от условий, а не заболевание или точный очаг.",
      "The early M wave comes from direct motor-axon activation; the later H response uses a spinal pathway with Ia afferent input. Strong stimuli can shrink H through collision of opposing impulses in motor axons; recent activation of the reflex pathway can also temporarily depress H. These traces show dependence on recording conditions, not a disease or a lesion site.",
      "Ерте M толқыны қозғалтқыш аксондар тікелей қозғанда пайда болады; кеш H жауабы Ia афференттері қатысатын жұлын жолымен өтеді. Күштірек әсер кезінде қозғалтқыш аксондардағы қарама-қарсы импульстер соқтығысып, H жауабы азаюы мүмкін. Рефлекс жолының алдында белсенуі де H жауабын уақытша әлсірете алады. Жазбалар жауаптың өлшеу шарттарына тәуелділігін көрсетеді, ауруды немесе ошақтың орнын анықтамайды.",
    ),
    comparisonLink: {
      href: `/modules/7/cases?lang=${language}`,
      title: L("Ситуационные задачи модуля 7", "Module 7 situational cases", "7-модульдің жағдаяттық тапсырмалары"),
    },
    stages: [
      S("readout", L("Что на самом деле измерено?", "What was actually measured?", "Нақты не өлшенді?"), opening,
        L("В карте есть видео стопы, оценка ощущения пациента и ЭМГ, синхронизированная с меткой стимула.", "The chart offers foot video, the patient's sensation report, and EMG synchronized to the stimulus marker.", "Картада аяқ басының видеосы, пациенттің сезгені туралы жауабы және тітіркендіргіш белгісімен синхрондалған ЭМГ бар."),
        L("Как убедиться, что две электрические волны регулярно следуют за одним стимулом?", "How would you establish that two electrical waves consistently follow one stimulus?", "Бір тітіркендіргіштен кейін екі электрлік толқын үнемі тіркелетінін қалай анықтайсыз?"),
        L("Различите электрическую активность, движение и ощущение.", "Separate electrical activity, motion, and sensation.", "Электрлік белсенділікті, қимылды және сезінуді ажыратыңыз."),
        L("ЭМГ измеряет электрическую активность мышцы. Общая метка стимула позволяет сравнить время двух ответов независимо от того, сколько движений видно или ощущается.", "EMG measures muscle electrical activity. A shared stimulus marker allows the timing of both responses to be compared even if the twitch looks or feels single.", "ЭМГ бұлшықеттің электрлік белсенділігін өлшейді. Ортақ уақыт белгісі жиырылудың біреу ғана болып көрінуіне не сезілуіне қарамастан, екі жауаптың уақытын салыстыруға мүмкіндік береді."), 2, [
          ["video", L("Сравнить кадры движения стопы.", "Compare frames showing foot movement.", "Аяқ басы қозғалған кадрларды салыстыру."),
            L("На видео видно одно короткое отклонение стопы. Электрических отметок на видеодорожке нет.", "The video shows a single brief foot deflection. It has no electrical trace.", "Видеода аяқ басының бір қысқа қимылы көрінеді. Электрлік жазба видеода жоқ."),
            L("Механический ответ не разрешает по времени отдельные компоненты ЭМГ.", "Motion alone does not resolve separate EMG components in time.", "Қимылдың өзі ЭМГ бөліктерін уақыт бойынша ажыратпайды.")],
          ["report", L("Попросить пациента посчитать ощущения.", "Ask the patient to count perceived twitches.", "Пациенттен сезілген жиырылу санын сұрау."),
            L("Пациент сообщает об одном толчке в четырёх пробах из четырёх.", "The patient reports one twitch in all four trials.", "Пациент төрт сынақтың бәрінде бір ғана жиырылуды сезгенін айтады."),
            L("Ощущение не показывает число электрических компонентов.", "Perception does not count electrical components.", "Сезіну электрлік бөліктердің санын көрсетпейді.")],
          ["aligned-emg", L("Совместить повторные ЭМГ по метке стимула.", "Align repeat EMG traces at the stimulus marker.", "Қайталама ЭМГ жазбаларын тітіркендіргіш белгісі бойынша сәйкестендіру."),
            timings, L("Две воспроизводимые латентности можно сопоставить с длиной и устройством разных путей.", "The two reproducible latencies can be related to paths of different length and organization.", "Екі қайталанатын латенттілікті әр жолдың ұзындығы мен құрылымына қатысты қарастыруға болады.")],
        ]),
      S("path", L("Короткий и длинный пути", "Short and long paths", "Қысқа және ұзын жолдар"),
        L("Наставник предоставляет ЭМГ всем учащимся, независимо от первого выбора.", "The mentor makes the EMG available after any first decision.", "Алғашқы таңдауға қарамастан, тәлімгер ЭМГ жазбасын ұсынады."),
        L("При слабом стимуле регистрируется ответ около 31 мс, но волна 6 мс ещё неразличима. При большем стимуле видны обе волны.", "A weak stimulus produces a response near 31 ms with no detectable 6-ms wave. A stronger stimulus shows both waves.", "Әлсіз әсерден кейін шамамен 31 мс-та жауап байқалады, бірақ 6 мс-тағы толқын әлі ажыратылмайды. Күштірек әсерде екі толқын да көрінеді."),
        L("Какая схема лучше объясняет появление поздней волны раньше по мере увеличения силы стимула?", "Which circuit best explains why the late wave becomes detectable before the early wave as stimulus strength rises?", "Әсер күші біртіндеп артқанда кеш толқынның ерте толқыннан бұрын байқалуын қай тізбек жақсы түсіндіреді?"),
        L("Порог возбуждения и время проведения — разные величины.", "Activation threshold and transmission latency are not the same.", "Қозу табалдырығы мен сигналдың өту уақыты — екі бөлек шама."),
        L("Функционально различают раннюю M-волну от прямого возбуждения двигательных аксонов и H-ответ, для которого афферентный импульс сначала доходит до спинного мозга, а выход возвращается к мышце. В этой записи афферентный путь доступен при меньшей силе стимула.", "The early M wave follows direct motor-axon activation. The H response first travels on afferents to the spinal cord and then returns via motor output to the muscle. Here the afferent route is recruited at a lower stimulus strength.", "Ерте M толқыны қозғалтқыш аксондар тікелей қозғанда пайда болады. H жауабы үшін афференттік сигнал алдымен жұлынға жетеді, содан кейін қозғалтқыш сигнал бұлшықетке қайтады. Бұл жазбада афференттік жол әлсіздеу әсер кезінде-ақ іске қосылған."), 1, [
          ["m-first", L("Ранняя волна запускает позднюю: сначала M, затем повторный ответ мышцы.", "The early wave triggers the later wave: M first, then a muscle rebound.", "Ерте толқын кеш толқынды туғызады: алдымен M, содан соң бұлшықет қайта жауап береді."),
            L("При слабом стимуле на пяти трассах сохраняется поздняя волна без обнаружимой ранней.", "At the weak setting, five repeat traces retain the late wave without a detectable early one.", "Әлсіз әсермен қайталанған бес жазбада ерте толқын анықталмаса да, кеш толқын сақталған."),
            L("Поздний ответ не требует обнаружимой ранней M-волны.", "The late response does not require a detectable early M wave.", "Кеш жауаптың пайда болуы үшін ерте M толқынының тіркелуі міндетті емес.")],
          ["parallel", L("Ранняя волна идёт напрямую, поздняя возвращается через спинной мозг.", "The early wave is direct; the later one returns via the spinal cord.", "Ерте толқын тікелей келеді, кеш толқын жұлын арқылы қайтады."),
            L("На учебной схеме слабый стимул достигает порога афферентов Ia до порога регистрируемой прямой реакции мышцы.", "The model marks Ia recruitment at a stimulus strength below that required for a detectable direct muscle response.", "Оқу сызбасында Ia талшықтары бұлшықеттің анық тіркелетін тікелей жауабына қажет күштен төмен әсер кезінде қозады."),
            L("Разные цепи могут иметь и разные пороги, и разные времена проведения.", "Two routes can differ both in activation threshold and in delay.", "Екі жолдың қозу табалдырығы да, өту уақыты да әртүрлі болуы мүмкін.")],
          ["cortical", L("Ранняя волна спинальная, а поздняя — произвольное движение после оценки стимула.", "The early wave is spinal; the late one is voluntary movement after interpreting the stimulus.", "Ерте толқын жұлыннан, ал кеш толқын әсерді саналы бағалаудан кейінгі ерікті қимылдан келеді."),
            L("При непредсказуемом времени стимула поздняя волна повторяется около 31 мс без команды двигать стопой.", "With unpredictable stimulus timing, the late wave repeats at about 31 ms without a cue to move.", "Әсер мезеті күтпегенде де, аяқ басын қимылдату нұсқауынсыз кеш толқын шамамен 31 мс-та қайталанады."),
            L("Такой короткий, привязанный к стимулу ответ согласуется со спинальной дугой, а не произвольной реакцией.", "This short stimulus-locked response fits a spinal arc rather than a voluntary reaction.", "Әсерге дәл ілесетін мұндай қысқа жауап ерікті қимылға емес, жұлын рефлексінің доғасына сай.")],
        ]),
      S("recruitment", L("Больший стимул — не всегда больший рефлекс", "A stronger stimulus need not give a larger reflex", "Күштірек әсер рефлексті үнемі үлкейтпейді"),
        L("Теперь на трёх записях нужно отдельно оценить M- и H-волны.", "Compare the M and H waves separately across three saved traces.", "Үш дайын жазбадағы M және H толқындарын бөлек салыстырыңыз."),
        L("От слабой серии к средней и сильной: M — 0,0; 1,2; 6,8 мВ, H — 1,1; 3,0; 0,2 мВ. Значение 0,0 означает, что M ниже разрешения записи.", "Across weak, medium and strong settings: M = 0.0, 1.2 and 6.8 mV; H = 1.1, 3.0 and 0.2 mV. A reading of 0.0 means M is below recording resolution.", "Әлсіз, орташа және күшті әсерлерде M: 0,0; 1,2; 6,8 мВ, H: 1,1; 3,0; 0,2 мВ. 0,0 көрсеткіші M толқыны жазбаның ажырату шегінен төмен екенін білдіреді."),
        L("Как описать изменение двух компонентов при переходе от среднего к сильному стимулу?", "How do the two components change from the medium to the strong setting?", "Орташа әсерден күшті әсерге ауысқанда екі бөлік қалай өзгереді?"),
        L("Сравнивайте каждую волну с её предыдущим значением.", "Compare each wave with its own previous value.", "Әр толқынды өзінің алдыңғы мәнімен салыстырыңыз."),
        L("Растущая M-волна отражает усиление прямого вовлечения двигательных единиц, но H-волна не обязана меняться в том же направлении: её появление зависит от рефлекторной цепи и распространения импульсов по двигательным аксонам.", "A growing M wave reflects greater direct motor-unit recruitment. The H wave need not change in the same direction: it depends on the reflex circuit and on propagation along motor axons.", "M толқынының ұлғаюы қозғалтқыш бірліктердің тікелей көбірек қосылғанын көрсетеді. H толқыны сол бағытта міндетті түрде өзгермейді: ол рефлекс тізбегіне және импульстердің қозғалтқыш аксондармен таралуына тәуелді."), 0, [
          ["diverge", L("M растёт, а H почти исчезает.", "M grows while H nearly disappears.", "M ұлғаяды, ал H дерлік жоғалады."),
            L("При повторе сильного стимула вновь видна крупная ранняя волна и малая поздняя.", "Repeating the strong setting again produces a large early wave and a small late one.", "Күшті әсер қайталанғанда үлкен ерте толқын мен кіші кеш толқын қайта тіркелді."),
            L("Данные показывают разные зависимости двух ответов.", "The observations show different recruitment patterns for the two responses.", "Деректер екі жауаптың әсер күшіне әртүрлі тәуелді екенін көрсетеді.")],
          ["both-increase", L("Обе волны растут.", "Both waves grow.", "Екі толқын да ұлғаяды."),
            L("Курсор на поздней волне показывает 0,2 мВ вместо 3,0 мВ.", "The late-wave cursor reads 0.2 mV rather than 3.0 mV.", "Кеш толқындағы өлшеу курсоры 3,0 мВ орнына 0,2 мВ көрсетті."),
            L("Рост ранней волны не означает роста поздней.", "Growth of the early wave does not imply growth of the late wave.", "Ерте толқынның өсуі кеш толқынның да өскенін білдірмейді.")],
          ["total-loss", L("Оба ответа исчезают из-за потери контакта электрода.", "Both responses disappear because electrode contact was lost.", "Электродпен жанасу жоғалып, екі жауап та жоғалады."),
            L("При сильном стимуле ранняя волна остаётся чёткой и возрастает до 6,8 мВ.", "At the strong setting the early wave is clear and rises to 6.8 mV.", "Күшті әсер кезінде ерте толқын анық көрініп, 6,8 мВ-қа жетеді."),
            L("Одновременной потери обоих сигналов нет, хотя контроль электродов всегда полезен.", "There is no joint loss of both signals, though electrode checks remain useful.", "Екі сигнал қатар жоғалған жоқ, бірақ электродтарды тексеру пайдалы.")],
        ]),
      S("collision", L("Два встречных импульса", "Two impulses travel toward each other", "Қарама-қарсы таралған екі импульс"),
        L("При сильном стимуле прямая M-волна велика, а H мала. Учебная схема показывает один двигательный аксон, вовлечённый и прямым стимулом, и спинальным ответом.", "At the strong setting M is large and H is small. The model highlights one motor axon recruited by both direct stimulation and the spinal response.", "Күшті әсерде M толқыны үлкен, H толқыны кіші. Сызбада тікелей әсер де, жұлын жауабы да қоздырған бір қозғалтқыш аксон көрсетілген."),
        L("Из точки стимуляции возбуждение идёт к мышце и в противоположную сторону, к спинному мозгу.", "Excitation from the stimulus site travels toward the muscle and in the opposite direction, toward the spinal cord.", "Тітіркенген нүктеден қозу бұлшықетке қарай және қарама-қарсы бағытта, жұлынға қарай таралады."),
        L("Что может помешать рефлекторному импульсу дойти до мышцы в этом же аксоне?", "What can stop the reflex impulse reaching the muscle in this same axon?", "Осы аксондағы рефлекс импульсінің бұлшықетке жетуіне не кедергі болуы мүмкін?"),
        L("Проследите движение обоих фронтов и участок пути, общий для них.", "Track both wavefronts and the segment they share.", "Екі қозу толқынының бағытын және екеуіне ортақ бөлік жолын қадағалаңыз."),
        L("Антидромный импульс от места стимуляции идёт к спинному мозгу. В том же двигательном аксоне он может столкнуться с рефлекторным импульсом, идущим от спинного мозга к мышце. За каждым фронтом остаётся рефрактерный участок; встречные импульсы не проходят друг сквозь друга.", "An antidromic impulse travels from the stimulus site toward the cord. In the same motor axon it can collide with the reflex impulse coming from the cord toward the muscle. Each leaves a refractory region behind it, so the impulses cannot pass through each other.", "Антидромдық импульс әсер берілген жерден жұлынға қарай жүреді. Сол қозғалтқыш аксонда ол жұлыннан бұлшықетке қарай келе жатқан рефлекс импульсімен соқтығысуы мүмкін. Әр толқынның артында рефрактерлік аймақ қалып, импульстер бір-бірінен өтіп кете алмайды."), 2, [
          ["ia-collision", L("Импульс Ia сталкивается с двигательным импульсом, хотя они идут в разных аксонах.", "The Ia impulse collides with the motor impulse although they travel in different axons.", "Ia импульсі қозғалтқыш импульспен соқтығысады, бірақ екеуі бөлек аксондарда өтеді."),
            L("На схеме Ia и двигательное волокно разделены.", "The model shows separate Ia and motor fibers.", "Сызбада Ia және қозғалтқыш талшықтар бөлек көрсетілген."),
            L("Для этого механизма нужен один общий аксон.", "This collision mechanism requires a shared axon.", "Бұл соқтығысу механизмі үшін ортақ бір аксон керек.")],
          ["muscle-force", L("Две силы мышцы взаимно уничтожают электрическую запись.", "Two muscle forces cancel the electrical trace.", "Бұлшықеттің екі күші бірін-бірі жойып, электрлік жазбаны өшіреді."),
            L("На схеме ЭМГ и механическое усилие показаны разными величинами.", "The model displays EMG and mechanical force as separate variables.", "Сызбада ЭМГ мен механикалық күш бөлек шамалар ретінде көрсетілген."),
            L("Механическое сложение не объясняет проведение через общий аксон.", "Mechanical summation does not explain propagation through a shared axon.", "Күштердің механикалық қосылуы ортақ аксондағы импульс таралуын түсіндірмейді.")],
          ["motor-collision", L("В общем двигательном аксоне импульсы идут навстречу и сталкиваются.", "Impulses travel in opposite directions in one motor axon and collide.", "Бір қозғалтқыш аксонда импульстер қарама-қарсы бағытта жүріп, соқтығысады."),
            L("Условная запись с аксона показывает встречу фронтов проксимальнее места стимула; поздний импульс дальше не идёт.", "The model axon trace shows wavefronts meeting proximal to the stimulus site; the late impulse does not continue.", "Аксонның модельдік жазбасында толқындар әсер берген жерден жұлынға жақынырақ тұста кездеседі; кеш импульс әрі қарай өтпейді."),
            L("Так M может сохраниться, поскольку её ранний импульс уже идёт от стимула к мышце.", "The M wave can remain because its early impulse is already traveling from the stimulus to the muscle.", "M толқыны сақтала алады: оның ерте импульсі әсер нүктесінен бұлшықетке қарай әлдеқашан таралып барады.")],
        ]),
      S("interval", L("Частота повторов меняет результат", "Repeat timing changes the result", "Қайталау аралығы нәтижені өзгертеді"),
        L("На архивных записях симулятора сравниваются серии при одинаковом среднем стимуле, одинаковом положении стопы и расслабленной мышце.", "Archived simulator traces compare runs with the same medium stimulus strength, foot position and relaxed muscle.", "Симулятордың мұрағаттық жазбалары орташа әсер күші, аяқ басының қалпы және бұлшықеттің босаңсуы бірдей серияларды салыстырады."),
        L("При интервале 1 с H в повторных пробах равна примерно 1,6 мВ; при интервале 10 с — 2,8 мВ. В обоих случаях M остаётся около 1,2 мВ.", "At 1-s intervals, repeat H responses are around 1.6 mV; at 10-s intervals they are around 2.8 mV. M remains about 1.2 mV in both.", "Аралық 1 с болғанда қайталама H жауаптары шамамен 1,6 мВ, ал 10 с болғанда 2,8 мВ. Екі жағдайда да M шамамен 1,2 мВ."),
        L("Какой фактор нужно уравнять между сериями, прежде чем считать меньшую H особенностью пациента?", "Which factor should be matched across runs before attributing the smaller H to the patient?", "Кішірек H жауабын пациенттің ерекшелігіне телімей тұрып, сериялардың қай параметрін теңестіру керек?"),
        L("Здесь меняется история активации, а не сила отдельного стимула.", "Activation history changes here, not individual stimulus strength.", "Мұнда бір реттік әсер күші емес, алдыңғы белсену тарихы өзгереді."),
        L("После недавней активации передача по рефлекторному пути может быть временно ослаблена. Такая зависимость от интервала совместима с постактивационной депрессией, которую во многом связывают с уменьшением выделения медиатора из ранее активированных Ia-окончаний. Эти две серии не измеряют синапс напрямую.", "Reflex transmission can be temporarily depressed after recent activation. This interval dependence is consistent with post-activation depression, largely linked to reduced transmitter release from previously activated Ia terminals. The two runs do not measure the synapse directly.", "Жаңа ғана іске қосылған рефлекс жолымен берілу уақытша әлсіреуі мүмкін. Аралыққа мұндай тәуелділік белсенуден кейінгі бәсеңдеуге сай; оны көбіне бұрын қозған Ia ұштарынан медиатордың азырақ бөлінуімен байланыстырады. Екі серия синапсты тікелей өлшемейді."), 1, [
          ["strength", L("Увеличить силу для короткого интервала до совпадения H.", "Increase stimulus strength at the short interval until H matches.", "Қысқа аралықта H теңескенше әсер күшін арттыру."),
            L("На дополнительной трассе одновременно меняется M-волна.", "The extra trace also changes the M wave.", "Қосымша жазбада M толқыны да өзгерді."),
            L("Изменение силы добавляет к сравнению второй переменный фактор.", "Changing strength adds another variable to the comparison.", "Әсер күшін өзгерту салыстыруға екінші айнымалыны қосады.")],
          ["match-interval", L("Сопоставлять пробы при одинаковом интервале между стимулами.", "Compare responses at the same interstimulus interval.", "Жауаптарды тітіркендіргіштер арасындағы бірдей аралықта салыстыру."),
            L("При повторе двух серий с одинаковым 10-секундным интервалом их H-волны близки.", "Two repeat runs using the same 10-s interval yield similar H waves.", "Аралығы бірдей 10 с болатын екі қайталама серияның H толқындары шамалас."),
            L("Теперь различие интервалов не мешает сравнению. Стабильная M служит дополнительным контролем прямого ответа.", "Interval no longer confounds this comparison. Stable M is an additional check on the direct response.", "Енді аралық айырмасы салыстыруға кедергі емес. Тұрақты M тікелей жауаптың қосымша бақылауы болады.")],
          ["average", L("Объединить обе серии в одно среднее независимо от интервала.", "Pool both sets into one mean regardless of interval.", "Аралыққа қарамастан екі серияның орташа мәнін бірге есептеу."),
            L("Общее среднее лежит между двумя значениями и скрывает отличие условий.", "The pooled mean falls between the values and hides the condition difference.", "Біріккен орташа екі мәннің арасында қалып, шарттардың айырмасын жасырады."),
            L("Усреднение не заменяет контроль предшествующей активации.", "Averaging cannot substitute for controlling prior activation.", "Орташа алу алдыңғы белсенуді бақылаудың орнын баспайды.")],
        ]),
      S("conclusion", L("Что можно сообщить по этим записям?", "What can the traces support?", "Бұл жазбалардан қандай қорытынды шығады?"),
        L("Пациент видит высокоинтенсивную запись с малой H и спрашивает, означает ли она повреждение нерва.", "The patient sees the high-strength trace with small H and asks whether it means nerve damage.", "Пациент күшті әсер кезіндегі кіші H толқынын көріп, бұл жүйке зақымын білдіре ме деп сұрайды."),
        L("H воспроизводимо меняется при изменении силы или интервала. Карту неврологического обследования симулятор не предоставляет.", "H changes reproducibly with stimulus strength or interval. The simulator provides no neurological examination chart.", "Әсер күші немесе аралық өзгергенде H қайталанып өзгереді. Симулятор неврологиялық тексеру картасын бермейді."),
        L("Какой вывод обоснован, а какой потребовал бы независимых данных?", "Which conclusion is supported, and what would require independent evidence?", "Қандай қорытындыға негіз бар, ал қай тұжырымға тәуелсіз дерек керек?"),
        L("Не подменяйте изменение измеряемого рефлекса диагнозом.", "Do not turn a change in a recorded reflex into a diagnosis.", "Тіркелген рефлекс өзгерісін диагнозбен алмастырмаңыз."),
        L("M и H проверяют частично разные звенья. Изменение H при контроле условий оценивают как изменение рефлекторного ответа. Одна серия не позволяет определить заболевание, локализовать очаг или подтвердить сохранность всех звеньев.", "M and H probe partly different routes. A change in H under specified conditions is a change in reflex output. One series cannot establish a disease, localize a lesion, or prove that every component is intact.", "M мен H ішінара бөлек жолдарды бағалайды. Белгіленген шарттарда H өзгеруі рефлекс жауабының өзгергенін көрсетеді. Бір ғана серия ауруды анықтамайды, ошақ орнын көрсетпейді және барлық буынның бүтіндігін дәлелдемейді."), 0, [
          ["bounded", L("Записи показывают зависимость H от условий; повреждение по ним не установлено.", "The traces show that H depends on the settings; they do not establish damage.", "Жазбалар H жауабының шарттарға тәуелділігін көрсетеді; зақым анықталған жоқ."),
            L("В карте можно указать конкретные условия и отдельно ранний и поздний ответы.", "The report can state the conditions and describe the early and late responses separately.", "Картада өлшеу шарттарын және ерте мен кеш жауаптарды бөлек көрсетуге болады."),
            L("Это проверяемый вывод, не превышающий объём данных.", "This is a checkable conclusion that stays within the evidence.", "Бұл деректер шегінен аспайтын, тексеруге болатын қорытынды.")],
          ["lesion", L("Малая H при сильном стимуле доказывает разрыв афферентного пути.", "A small H at strong stimulation proves the afferent path is severed.", "Күшті әсер кезіндегі кіші H афференттік жолдың үзілгенін дәлелдейді."),
            L("При умеренном стимуле на записи этого же пациента есть H до 3,0 мВ.", "The same patient's medium-setting trace shows H reaching 3.0 mV.", "Сол пациенттің орташа әсер кезіндегі жазбасында H жауабы 3,0 мВ-қа жетеді."),
            L("Полный разрыв не объясняет восстановление записываемого рефлекторного ответа при другом условии.", "A complete interruption does not account for a recorded reflex response returning under another condition.", "Толық үзілу басқа шартта рефлекс жауабының қайта тіркелуін түсіндірмейді.")],
          ["all-intact", L("Большая M при сильном стимуле доказывает сохранность всех звеньев рефлекса.", "A large M at strong stimulation proves all components of the reflex are intact.", "Күшті әсердегі үлкен M рефлекстің барлық буыны бүтін екенін дәлелдейді."),
            L("На схеме прямая M-волна обходит афферентный вход и центральное переключение.", "In the model, the direct M wave bypasses afferent input and the central relay.", "Модельде тікелей M толқыны афференттік кіріс пен орталық синапстық берілу буынына тәуелсіз пайда болады."),
            L("M подтверждает наличие прямого ответа, а не сохранность всей рефлекторной дуги.", "M confirms a direct response, not the integrity of the whole reflex arc.", "M тікелей жауаптың барын растайды, бірақ бүкіл рефлекс доғасының бүтіндігін растамайды.")],
        ]),
    ],
  };
}
