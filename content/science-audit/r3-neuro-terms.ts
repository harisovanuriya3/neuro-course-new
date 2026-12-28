import type { Language, SectionLesson } from "../types";
import type { GlossaryLesson } from "../study";

type Localized = Record<Language, string>;
type Fix = { id: string; definition: Localized; term?: Localized; anchor?: string };
const l = (RU:string, EN:string, KZ:string): Localized => ({RU, EN, KZ});
const f = (module:number, number:number, definition:Localized, term?:Localized, anchor?:string): Fix =>
  ({id:`module-${module}-term-${number}`,definition,term,anchor});

// Source-to-claim mapping and previous localized copy are recorded in docs/neuro-r3.
// No existing authored text or stable glossary ID is deleted from the stored source.
export const r3NeuroFixes: Partial<Record<number, readonly Fix[]>> = {
  5:[
    f(5,1,l("Рецептор, который сам образует ионный канал. Связывание медиатора меняет вероятность открытия канала и непосредственно изменяет ионный ток.","A receptor that forms an ion channel. Binding of transmitter changes the channel’s open probability and directly alters ionic current.","Өзі иондық арна түзетін рецептор. Медиатордың байланысуы арнаның ашылу ықтималдығын өзгертіп, иондық токқа тікелей әсер етеді."),undefined,"receptors"),
    f(5,2,l("Изменение возбудимости нейронов или эффективности передачи, которое меняет ответ сети на входной сигнал; эффект нередко длится дольше отдельного синаптического ответа.","A change in neuronal excitability or transmission efficacy that alters how a circuit responds to input; the effect often outlasts an individual synaptic response.","Нейрон қозғыштығының немесе синапстық берілу тиімділігінің өзгеруі жүйенің кіріс сигналға жауабын түрлендіреді. Әсер көбіне бір синапстық жауаптан ұзаққа созылады."),undefined,"integration-modulation"),
  ],
  6:[
    f(6,1,l("Сочетание постсинаптических влияний от близких по времени сигналов одного входа или от разных входов. Итог может усиливать или ослаблять вероятность импульса.","Combination of postsynaptic effects from closely spaced signals at one input or from different inputs. The result can increase or decrease the chance of a spike.","Бір кірістегі уақыт жағынан жақын сигналдардың немесе әртүрлі кірістердің постсинапстық әсерлерінің қосылуы. Нәтижесінде импульс ықтималдығы артуы да, кемуі де мүмкін."),undefined,"summation"),
    f(6,2,l("Ослабление деполяризации за счёт роста мембранной проводимости. Например, открытие ГАМК-A-каналов может уменьшить возбуждающий ответ без выраженной гиперполяризации.","Attenuation of depolarization through increased membrane conductance. For example, opening GABA-A channels can weaken an excitatory response without substantial hyperpolarization.","Мембрана өткізгіштігі өскенде деполяризацияның әлсіреуі. Мысалы, ГАМҚ-A арналары ашылса, айқын гиперполяризациясыз-ақ қоздырушы жауап әлсіреуі мүмкін."),undefined,"postsynaptic-currents"),
  ],
  7:[
    f(7,1,l("Нервный путь, обеспечивающий рефлекс: рецептор, афферентное звено, центральное соединение, эфферентное звено и эффектор.","The neural pathway that mediates a reflex: receptor, afferent limb, central connection, efferent limb, and effector.","Рефлексті іске асыратын жол: рецептор, афференттік буын, орталық байланыс, эфференттік буын және эффектор."),undefined,"reflex-arc-physiology"),
    f(7,2,l("При рефлексе растяжения Ia-афферент возбуждает мотонейроны растянутой мышцы и через тормозный интернейрон снижает активность мотонейронов мышцы-антагониста.","In a stretch reflex a Ia afferent excites motor neurons to the stretched muscle and reduces antagonist motor-neuron activity through an inhibitory interneuron.","Созылу рефлексінде Ia афференті созылған бұлшықеттің мотонейрондарын қоздырады, ал тежегіш интернейрон арқылы антагонист бұлшықет мотонейрондарының белсенділігін төмендетеді."),undefined,"reflex-arc-physiology"),
  ],
  9:[
    f(9,2,l("Временное угнетение спинальных рефлексов ниже уровня острого повреждения спинного мозга; рефлексы затем восстанавливаются неодновременно. Это не то же, что нейрогенный шок кровообращения.","Transient depression of spinal reflexes below an acute spinal cord injury; reflexes then recover at different rates. This is distinct from circulatory neurogenic shock.","Жұлын жедел зақымданған деңгейден төмен рефлекстердің уақытша бәсеңдеуі; олар әртүрлі уақытта қалпына келеді. Бұл қанайналымдық нейрогендік шокпен бірдей емес.")),
  ],
  10:[
    f(10,2,l("Физиологическое состояние вне сна, в котором возможны восприятие и реакция на окружающее. Уровень активации и способность ответить могут меняться и не являются синонимами бодрствования.","The physiological state of being awake rather than asleep, in which perception and responsiveness are possible. Activation level and the ability to respond can vary and are not synonyms for wakefulness.","Ұйқыдан тыс физиологиялық күй; бұл жағдайда қоршаған ортаны қабылдау және оған жауап беру мүмкін. Белсенділік пен жауап беру қабілетінің деңгейі өзгеріп отырады және сергектіктің синонимдері емес.")),
  ],
  11:[
    f(11,1,l("Заранее сформированная двигательная команда, основанная на цели и прогнозе условий; коррекция по фактическому результату относится к обратной связи.","A motor command prepared from the goal and predicted conditions without waiting for the movement outcome; correction based on actual outcome is feedback.","Қимыл нәтижесін күтпей, мақсат пен болжанған жағдайларға сүйеніп алдын ала дайындалатын команда. Нақты нәтиже бойынша түзету кері байланысқа жатады.")),
  ],
  12:[
    f(12,1,l("Крупная входная структура базальных ганглиев; в дорсальном отделе включает хвостатое ядро и скорлупу и получает, в частности, сигналы коры.","A major input structure of the basal ganglia. Its dorsal part includes the caudate nucleus and putamen and receives, among other inputs, cortical signals.","Базальды ганглийлердің негізгі кіріс құрылымдарының бірі. Дорсалдық бөлігі құйрықты ядро мен путаменді қамтиды және басқа кірістермен қатар қыртыстан сигнал алады.")),
    f(12,2,l("Парная структура базальных ганглиев: наружный сегмент (GPe) участвует во внутренних связях сети, внутренний (GPi) служит одним из её главных выходных тормозных ядер.","A paired basal-ganglia structure: the external segment (GPe) participates in internal circuit connections; the internal segment (GPi) is a major inhibitory output nucleus.","Базальды ганглийлердің жұп құрылымы. Сыртқы сегменті (GPe) желі ішіндегі байланыстарға қатысады, ал ішкі сегменті (GPi) негізгі тежегіш шығыс ядроларының бірі.")),
  ],
  13:[
    f(13,1,l("Ошибка масштаба движения: конечность переразмахивает или не достигает заданной цели. Это часто наблюдают при мозжечковой дисфункции, но одного признака для локализации недостаточно.","Incorrect movement scaling: the limb overshoots or undershoots a target. It is common in cerebellar dysfunction but does not establish lesion location on its own.","Қимыл ауқымының қатесі: аяқ-қол нысанадан асып кетеді немесе оған жетпейді. Мишық қызметі бұзылғанда жиі байқалады, бірақ жалғыз белгі зақым орнын анықтамайды.")),
    f(13,2,l("Относительно устойчивое изменение способности выполнять движение благодаря практике или опыту. Устойчивость оценивают по сохранению навыка, а не только по удаче в одной пробе.","A relatively lasting improvement or change in movement capability through practice or experience. Retention, not success on a single trial, helps distinguish learning from temporary performance.","Жаттығу немесе тәжірибе арқылы қимылды орындау қабілетінің салыстырмалы тұрақты өзгеруі. Үйренуді бір сынақтағы табыс емес, дағдының сақталуы ажыратуға көмектеседі.")),
  ],
  14:[
    f(14,1,l("Группа нейронов внутри таламуса с характерными связями; разные ядра передают и преобразуют разные сенсорные, двигательные или ассоциативные сигналы.","A group of neurons within the thalamus with characteristic connections. Different nuclei relay and transform different sensory, motor, or associative signals.","Таламус ішіндегі өзіне тән байланыстары бар нейрондар тобы. Әртүрлі ядролар сенсорлық, қозғалыстық не ассоциациялық сигналдарды әртүрлі өңдеп, өткізе алады.")),
    f(14,2,l("Контур двусторонних связей: таламические нейроны передают сигналы в кору, а корковые нейроны посылают обратные сигналы в таламус и модулируют передачу.","A reciprocal circuit: thalamic neurons send signals to cortex, and cortical neurons project back to the thalamus and modulate transmission.","Екіжақты тізбек: таламус нейрондары сигналды қыртысқа жібереді, ал қыртыс нейрондары таламусқа кері сигнал жіберіп, берілуді реттейді.")),
  ],
  15:[
    f(15,1,l("Динамическое поддержание регулируемых параметров внутренней среды в функциональном диапазоне при изменении условий, а не их полная неизменность.","Dynamic maintenance of regulated internal variables within a functional range as conditions change, not complete constancy.","Жағдайлар өзгергенде ішкі ортаның реттелетін көрсеткіштерін қызметтік аралықта динамикалық сақтау; бұл олардың мүлдем өзгермеуі емес.")),
    f(15,2,l("Поддержание осмоляльности жидкостей организма. При повышении осмоляльности плазмы осмочувствительные пути могут усиливать жажду и выделение вазопрессина, способствуя сохранению воды.","Regulation of body-fluid osmolality. A rise in plasma osmolality can activate osmosensory pathways that increase thirst and vasopressin release, helping conserve water.","Ағза сұйықтықтарының осмоляльдігін реттеу. Плазма осмоляльдігі жоғарыласа, осмосезімтал жолдар шөлдеу мен вазопрессин бөлінуін күшейтіп, судың сақталуына көмектеседі.")),
  ],
  16:[
    f(16,1,l("Структура медиальной височной доли, участвующая в формировании новых декларативных воспоминаний и обработке пространственного контекста. Она не равнозначна всей лимбической системе.","A medial temporal structure involved in forming new declarative memories and representing spatial context. It is not the entire limbic system.","Жаңа декларативтік естеліктерді қалыптастыруға және кеңістіктік контексті өңдеуге қатысатын медиалдық самай құрылымы. Ол бүкіл лимбиялық жүйемен бірдей емес.")),
  ],
  17:[
    f(17,2,l("Приобретение или изменение эмоциональной значимости сигнала, ситуации или действия благодаря опыту. Павловское обусловливание — один из способов, а не определение всего процесса.","Acquisition or change of the emotional significance of a cue, situation, or action through experience. Pavlovian conditioning is one mechanism, not the definition of the entire process.","Тәжірибе арқылы сигналдың, жағдайдың немесе әрекеттің эмоциялық маңызының қалыптасуы не өзгеруі. Павловтық шарттану — осы үдерістің бір жолы ғана.")),
  ],
  18:[
    f(18,2,l("Неравный вклад правого и левого полушарий в конкретную функцию. Например, языковые функции у многих людей сильнее представлены слева, но степень и сторона доминирования варьируют.","An unequal contribution of the two hemispheres to a particular function. Language is more strongly left-lateralized in many people, but degree and side vary.","Белгілі бір қызметке оң және сол ми сыңарларының үлесі бірдей болмауы. Мысалы, көп адамда тіл қызметі сол жақта басым, бірақ басымдық дәрежесі мен жағы әртүрлі болуы мүмкін.")),
  ],
  20:[
    f(20,1,l("Преобразование света в электрический ответ фоторецептора. В палочках и колбочках свет снижает концентрацию цГМФ, закрывает часть катионных каналов и вызывает гиперполяризацию.","Conversion of light into a photoreceptor response. In rods and cones, light lowers cGMP, closes some cation channels, and hyperpolarizes the cell.","Жарықтың фоторецептордың электрлік жауабына айналуы. Таяқшалар мен сауытшаларда жарық цГМФ мөлшерін азайтып, катион арналарының бір бөлігін жабады және гиперполяризация туғызады.")),
    f(20,2,l("Область пространства, которую глаз видит при фиксированном направлении взгляда. Это пространственная характеристика, а не изменение чувствительности при адаптации к свету.","The region of space a given eye can see while gaze is held on a fixed point. It is a spatial property, not the sensitivity change of light adaptation.","Көз белгіленген нүктеге қарап тұрғанда көре алатын кеңістік аймағы. Бұл кеңістіктік сипаттама, жарыққа бейімделгендегі сезімталдық өзгерісі емес.")),
  ],
  21:[
    f(21,1,l("Преобразование механического воздействия в электрический ответ рецептора. Например, отклонение пучка стереоцилий меняет ток в волосковой клетке.","Conversion of a mechanical stimulus into an electrical receptor response. Deflection of a stereociliary bundle, for example, changes current in a hair cell.","Механикалық әсердің рецептордың электрлік жауабына айналуы. Мысалы, стереоцилия шоғының иілуі түкті жасушадағы токты өзгертеді.")),
    f(21,2,l("Обнаружение химических веществ чувствительными рецепторами и преобразование их действия в клеточный сигнал, например при вкусе и обонянии.","Detection of chemicals by sensory receptors and conversion of their effects into cellular signals, for example in taste and smell.","Химиялық заттарды сезімтал рецепторлардың анықтап, олардың әсерін жасушалық сигналға айналдыруы. Мысалы, дәм мен иісті сезуде.")),
  ],
  22:[
    f(22,1,l("Скопление тел нейронов вне ЦНС, где, в типичной симпатической или парасимпатической эфферентной цепи, преганглионарные волокна передают сигнал постганглионарным нейронам.","A cluster of neuronal cell bodies outside the CNS where, in a typical sympathetic or parasympathetic efferent chain, preganglionic fibers signal to postganglionic neurons.","ОЖЖ-ден тыс нейрон денелерінің шоғыры. Әдеттегі симпатикалық не парасимпатикалық эфференттік тізбекте мұнда ганглийге дейінгі талшықтар кейінгі нейрондарға сигнал береді."),undefined,"autonomic-circuit-organization"),
    f(22,2,l("Орган или ткань, на чьи клетки действует вегетативный сигнал, например миокард, гладкая мышца или железа. Ответ зависит от рецепторов и состояния ткани.","An organ or tissue whose cells receive autonomic signals, for example myocardium, smooth muscle, or a gland. The response depends on receptors and tissue state.","Жасушалары вегетативтік сигнал қабылдайтын мүше немесе тін, мысалы миокард, бірыңғай салалы бұлшықет не без. Жауап рецепторлар мен тін күйіне тәуелді."),undefined,"autonomic-circuit-organization"),
  ],
  23:[
    f(23,1,l("В классическом обусловливании — приобретённая реакция на сигнал, который после обучения предсказывает значимое событие. Она не обязана полностью повторять врождённую реакцию.","In classical conditioning, a learned response to a cue that predicts a significant event after training. It need not exactly match the unconditioned response.","Классикалық шарттануда — үйренгеннен кейін маңызды оқиғаны болжайтын сигналға қалыптасқан жауап. Ол шартсыз реакцияны толық қайталауға міндетті емес.")),
    f(23,2,l("Ослабление ранее сформированной условной реакции при повторном предъявлении сигнала без ожидаемого события. Первоначальная связь не обязательно стирается.","Decline of a previously conditioned response when the cue is repeatedly presented without the expected event. The original association is not necessarily erased.","Сигнал бірнеше рет күтілген оқиғасыз берілгенде бұрын қалыптасқан шартты реакцияның әлсіреуі. Бастапқы байланыс міндетті түрде өшпейді.")),
  ],
  25:[
    f(25,2,l("Возвращение характерных до повреждения компонентов и организации движения. Улучшение результата само по себе не доказывает такое восстановление.","Return of movement components and organization characteristic of performance before injury. Improved task success alone does not establish restitution.","Зақымға дейінгі қимыл құрамдастары мен ұйымдасуының қайта оралуы. Тапсырма нәтижесінің жақсаруы мұны өздігінен дәлелдемейді."),l("Восстановление исходного движения","Movement restitution","Бастапқы қимылдың қалпына келуі"),"recovery"),
    {id:"module-25-extra-term-3",term:l("Двигательная компенсация","Motor compensation","Қимылдық өтем"),definition:l("Улучшение выполнения задачи за счёт другой стратегии движения или сохранившихся возможностей, без обязательного возврата исходного движения.","Improved task performance through a different movement strategy or spared capacities, without necessarily restoring the original movement.","Бастапқы қимыл міндетті түрде қалпына келмей-ақ, басқа қимыл тәсілі немесе сақталған мүмкіндіктер арқылы тапсырманы жақсырақ орындау."),anchor:"recovery"},
  ],
};

const recoveryExample = l(
 "Различайте достижение цели и способ выполнения. Если человек снова тянется к предмету прежним движением плеча и локтя, это поддерживает вывод о восстановлении движения. Если он достигает предмета главным образом наклоном туловища, это пример компенсации. Сравните траекторию суставов и туловища, а не только время выполнения. Ни один показатель сам по себе не подтверждает восстановление определённой мозговой сети.",
 "Separate reaching the goal from the way it is achieved. A return to the participant’s previous shoulder and elbow movement pattern supports movement restitution; reaching the same object mainly by leaning the trunk is compensation. Compare joint movements and trunk displacement, not just completion time. No single measure establishes restoration of a particular brain network.",
 "Нысанаға жетуді және оған қалай жеткенін ажыратыңыз. Адам затқа бұрынғыдай иық пен шынтақты қозғалтып қол созса, бұл қимылдың қалпына келуін қолдайды. Затқа негізінен денені алға еңкейтіп жетсе, бұл өтемдік тәсіл. Тек орындау уақытын емес, буындардың қозғалысы мен дененің ығысуын салыстырыңыз. Бір өлшемнің өзі белгілі ми желісінің қалпына келгенін дәлелдемейді."
);

function reviseTerm(term: GlossaryLesson["terms"][number], fix:Fix, lang:Language): GlossaryLesson["terms"][number] {
  return {...term, term:fix.term?.[lang] ?? term.term, definition:fix.definition[lang], target:{section:"theory",anchor:fix.anchor ?? "key-concepts"}};
}

export function applyR3NeuroTerms(moduleId:number, language:Language, lesson:SectionLesson|undefined, originalGlossary?:GlossaryLesson): SectionLesson|undefined {
 const fixes=r3NeuroFixes[moduleId];
 if(!fixes || !lesson || !originalGlossary) return lesson;
 const byId=new Map(fixes.map(fix=>[fix.id,fix]));
 if(lesson.kind==="glossary") return {...lesson, terms:lesson.terms.map(term=>{const fix=byId.get(term.id);return fix?reviseTerm(term,fix,language):term;})};
 if(lesson.kind==="questions" && moduleId===25) return {...lesson,questions:lesson.questions.map(q=>q.id==="module-25-review-concept"?{...q,explanation:recoveryExample[language],target:{section:"theory",anchor:"recovery"}}:q)};
 if(lesson.kind!=="theory") return lesson;
 const pairs=originalGlossary.terms.flatMap(term=>{
   const fix=byId.get(term.id);
   return fix ? [{before:term,after:reviseTerm(term,fix,language)}] : [];
 });
 const replaceExactLine=(line:string)=>{
   const pair=pairs.find(p=>line===`${p.before.term} — ${p.before.definition}`);
   return pair?`${pair.after.term} — ${pair.after.definition}`:line;
 };
 // Former duplicate M25 name has a single source slot in the theory terms list.
 const changeTitle=(term:string)=>{
   const pair=pairs.find(p=>p.before.term===term && p.before.id.endsWith("-term-2"));
   return pair?.after.term ?? term;
 };
 return {...lesson, terms:{...lesson.terms,items:lesson.terms.items.map(changeTitle)},
   sections:lesson.sections.map(s=>{
     if(s.id==="key-concepts") return {...s,blocks:s.blocks.map(b=>b.type==="list"?{...b,items:b.items.map(replaceExactLine)}:b)};
     if(moduleId===25 && s.id==="recovery") return {...s,blocks:[...s.blocks,{type:"paragraph",text:recoveryExample[language]}]};
     return s;
   })};
}
