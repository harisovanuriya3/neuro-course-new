import type { TheoryBlock, Language } from "../types";

type Text = Record<Language, string>;
type Block =
  | { type: "paragraph" | "subheading"; text: Text }
  | { type: "list"; items: Text[] }
  | { type: "callout"; title: Text; text: Text };
const t = (RU: string, EN: string, KZ: string): Text => ({ RU, EN, KZ });

// The teaching text is original. Mechanisms were checked against the linked source
// chapters; local and Russian curricular material was used for scope and terminology.
const sections: { id: string; title: Text; blocks: Block[] }[] = [
  {
    id: "neural-centres",
    title: t("Нервные центры: что это и где они находятся", "Neural centres: what and where they are", "Жүйке орталықтары: анықтамасы және орналасуы"),
    blocks: [
      { type: "paragraph", text: t(
        "Нервный центр — функционально связанная группа нейронов центральной нервной системы, которая объединяет входные сигналы и участвует в формировании определённого ответа. В названии «центр» главное — общая функция, а не строго очерченная точка: работа одной цепи может охватывать несколько сегментов или уровней ЦНС. Один нейрон может участвовать в разных реакциях в зависимости от того, какие входы активны.",
        "A neural centre is a functionally connected population of central nervous system neurons that integrates inputs and helps produce a particular response. The term denotes a shared function, not necessarily a sharply bounded location: one circuit can span several CNS segments or levels. A neuron can participate in more than one response, depending on the active inputs.",
        "Жүйке орталығы — кіріс сигналдарын біріктіріп, белгілі бір жауапты қалыптастыруға қатысатын орталық жүйке жүйесіндегі өзара байланысқан нейрондар тобы. Мұндағы басты белгі — ортақ қызмет. Орталықтың шекарасы айқын бір нүктемен шектелмеуі мүмкін: бір тізбек ОЖЖ-нің бірнеше сегментін немесе деңгейін қамтиды. Қай кірістердің белсенді болуына қарай бір нейрон әртүрлі жауаптарға қатыса алады.") },
      { type: "list", items: [
        t("Ядро — анатомически различимое скопление тел нейронов в ЦНС. Ядро может входить в один или несколько функциональных контуров. Ганглий (нервный узел) обычно расположен в периферической нервной системе; исторический термин «базальные ганглии» обозначает ядра ЦНС.", "A nucleus is an anatomically identifiable group of neuronal cell bodies in the CNS. One nucleus may contribute to several functional circuits. A ganglion usually lies in the peripheral nervous system; the historical term “basal ganglia” refers to CNS nuclei.", "Ядро — ОЖЖ-де анатомиялық тұрғыдан ажыратылатын нейрон денелерінің жиынтығы. Бір ядро бірнеше қызметтік тізбекке қатыса алады. Ганглий, яғни жүйке түйіні, әдетте шеткі жүйке жүйесінде орналасады; тарихи «базальды ганглийлер» атауы ОЖЖ ядроларын білдіреді."),
        t("На спинальном уровне передние рога содержат соматические мотонейроны, а локальные интернейроны связывают сенсорный вход с мышечным ответом. Нисходящие сигналы меняют возбудимость этих сетей: спинальный рефлекс не изолирован от головного мозга.", "At spinal level, ventral horns contain somatic motor neurons and local interneurons help link sensory input to muscle output. Descending signals alter circuit excitability: a spinal reflex is not isolated from the brain.", "Жұлын деңгейінде алдыңғы мүйіздерде соматикалық мотонейрондар орналасады. Жергілікті интернейрондар сезімдік кіріс пен бұлшықет жауабын байланыстыруға қатысады. Төмендеуші сигналдар бұл желілердің қозғыштығын өзгертеді: жұлын рефлексі мидан оқшауланбайды."),
        t("На уровне ствола мозга вестибулярные ядра участвуют в стабилизации взгляда и позы. Движение глазами и мышцами тела обеспечивают разные выходы сети; сами вестибулярные ядра не являются мотонейронами этих мышц.", "In the brainstem, vestibular nuclei help stabilize gaze and posture. Different circuit outputs act on eye and body muscles; neurons in the vestibular nuclei are not the motor neurons of those muscles.", "Ми бағанында вестибулярлық ядролар көзқарас пен дене қалпын тұрақтандыруға қатысады. Көз бен дене бұлшықеттеріне желінің әртүрлі шығыстары әсер етеді; вестибулярлық ядро нейрондары бұл бұлшықеттерді тікелей басқаратын мотонейрондар емес."),
        t("На уровне коры и подкорковых контуров выбор и исполнение движения распределены между несколькими структурами. Например, моторная кора влияет на спинальные цепи, а базальные ядра участвуют в регуляции моторных программ через петли с таламусом и корой.", "At cortical and subcortical levels, movement selection and execution are distributed across several structures. For example, motor cortex influences spinal circuits, while basal nuclei help regulate motor programmes in loops with thalamus and cortex.", "Қыртыс пен қыртысасты тізбектерінде қимылды таңдау мен орындау бірнеше құрылымға бөлінген. Мысалы, қозғалтқыш қыртыс жұлын тізбектеріне әсер етеді, ал базальды ядролар таламус пен қыртыс қатысатын тұйық тізбектер арқылы қозғалыс бағдарламаларын реттеуге қатысады."),
      ] },
    ],
  },
  {
    id: "neural-centres-integration",
    title: t("Как центр отбирает и объединяет сигналы", "How a centre selects and integrates signals", "Орталық сигналдарды қалай іріктеп, біріктіреді"),
    blocks: [
      { type: "paragraph", text: t(
        "При конвергенции несколько входов действуют на один нейрон. При дивергенции одна нервная клетка передаёт сигнал нескольким мишеням. В контуре растяжения ветвление Ia-афферента позволяет сохранить прямой возбуждающий путь к мотонейрону растянутой мышцы и одновременно запустить отдельную тормозную цепь к мотонейронам антагониста.",
        "In convergence, several inputs act on one neuron. In divergence, one neuron sends signals to several targets. In the stretch circuit, branching of the Ia afferent allows direct excitation of the stretched muscle’s motor neurons while recruiting a separate inhibitory pathway to the antagonist’s motor neurons.",
        "Конвергенция кезінде бірнеше кіріс бір нейронға әсер етеді. Дивергенция кезінде бір нейрон сигналды бірнеше нысанаға жібереді. Созылу тізбегінде Ia-афференттің тармақталуы созылған бұлшықет мотонейрондарын тікелей қоздыруға және антагонист мотонейрондарын тежейтін бөлек тізбекті қатар іске қосуға мүмкіндік береді.") },
      { type: "list", items: [
        t("Пространственная суммация: перекрываются во времени постсинаптические потенциалы от разных входов. Временная суммация: последующий ответ того же входа возникает до затухания предыдущего.", "Spatial summation combines overlapping postsynaptic potentials from different inputs. Temporal summation occurs when a later response from the same input begins before the previous response has decayed.", "Кеңістіктік суммацияда әртүрлі кірістерден келетін постсинапстық потенциалдар уақыт бойынша қабаттасады. Уақыттық суммацияда бір кірістің келесі жауабы алдыңғы жауап басылмай тұрып басталады."),
        t("Возбуждающие и тормозные входы действуют совместно. Торможение не обязано вызывать выраженную гиперполяризацию: повышение проводимости мембраны может ослаблять действие возбуждающего входа (шунтирующее торможение).", "Excitatory and inhibitory inputs act together. Inhibition need not produce appreciable hyperpolarization: an increase in membrane conductance can weaken excitation (shunting inhibition).", "Қоздырғыш және тежегіш кірістер бірге әсер етеді. Тежелу міндетті түрде айқын гиперполяризация туғызбайды: мембрана өткізгіштігінің артуы қоздырғыш кірістің әсерін әлсіретуі мүмкін (шунттаушы тежелу)."),
        t("Направленность относится прежде всего к химическому синапсу: медиатор выделяется пресинаптическим окончанием и действует на постсинаптическую клетку. Это не общий запрет на обратные связи: отдельная ветвь цепи может возвращать сигнал, а электрические синапсы нередко проводят в обоих направлениях.", "Directionality applies mainly to the chemical synapse: the presynaptic ending releases transmitter and the postsynaptic cell responds. This does not preclude feedback through a separate circuit branch; electrical synapses can often transmit in both directions.", "Бағыттылық ең алдымен химиялық синапсқа тән: пресинапстық ұш медиатор бөледі, ал постсинапстық жасуша жауап береді. Бұл кері байланысты жоққа шығармайды: тізбектің бөлек тармағы сигналды кері жеткізе алады, ал электрлік синапстар көбіне екі бағытта өткізеді."),
      ] },
      { type: "callout", title: t("Проверьте прогноз", "Check your prediction", "Болжамды тексеріңіз"), text: t(
        "Два возбуждающих входа по отдельности не достигают порога. При почти одновременной активации нейрон может дать импульс. Если добавить тормозный вход, импульс может исчезнуть, хотя оба сенсорных входа остаются активны. Изменился итог интеграции, а не сам сенсорный стимул.",
        "Two excitatory inputs are individually subthreshold. Near-simultaneous activation can trigger a spike. Adding inhibition can suppress the spike even though both sensory inputs remain active. The result of integration changed, not the sensory stimulus.",
        "Екі қоздырғыш кірістің әрқайсысы жеке алғанда табалдырыққа жеткізбейді. Олар бір мезетке жуық белсенсе, нейрон импульс тудыруы мүмкін. Тежегіш кіріс қосылғанда, екі сезімдік кіріс те белсенді қалса да, импульс жоғалуы мүмкін. Сезімдік стимул емес, сигналдарды біріктіру нәтижесі өзгерді.") },
    ],
  },
  {
    id: "neural-centres-dynamics",
    title: t("Задержка, тонус и обратная связь", "Delay, tone and feedback", "Кідіріс, тонус және кері байланыс"),
    blocks: [
      { type: "paragraph", text: t(
        "Латентность рефлекса складывается из преобразования стимула, проведения по афферентному и эфферентному аксонам, центральной передачи, нервно-мышечной передачи и времени до выбранного признака ответа. При прочих равных дополнительный химический синапс увеличивает центральную задержку. Но по одной латентности нельзя посчитать все синапсы или определить место нарушения.",
        "Reflex latency includes transduction, afferent and efferent conduction, central and neuromuscular transmission, and the interval before the chosen response marker. With other factors equal, an extra chemical synapse adds central delay. One latency value cannot reveal the total number of synapses or the location of a disturbance.",
        "Рефлекстің латенттік кезеңіне стимулдың түрленуі, афференттік және эфференттік аксондармен өткізу, орталық және жүйке-бұлшықеттік берілу, сондай-ақ жауаптың таңдалған белгісіне дейінгі уақыт кіреді. Өзге жағдайлар бірдей болса, қосымша химиялық синапс орталық кідірісті арттырады. Бір ғана латенттік мән барлық синапс санын немесе бұзылыс орнын анықтамайды.") },
      { type: "paragraph", text: t(
        "Тоническая активность — длительный базовый выход сети, а ритмическая — повторяющийся во времени рисунок активности. Частота и очередность выходных импульсов не обязаны повторять частоту входа: их меняют порог, торможение и свойства сети. Ответ иногда сохраняется после стимула (последействие); при повторении ответ может как ослабевать, так и усиливаться. По одному уменьшению ответа нельзя отличить адаптацию рецептора, изменение синаптической передачи и изменение состояния мышцы.",
        "Tonic activity is sustained baseline output; rhythmic activity is a repeating pattern. Output timing and rate need not match input frequency: threshold, inhibition and circuit properties reshape them. A response can sometimes outlast the stimulus (afterdischarge), and repetition can weaken or strengthen it. A smaller response alone cannot distinguish receptor adaptation, altered synaptic transmission or a change in muscle state.",
        "Тонустық белсенділік — желінің ұзақ сақталатын негізгі шығысы, ал ырғақтық белсенділік — уақыт бойынша қайталанатын үлгі. Шығыс импульстерінің жиілігі мен реті кіріс жиілігін дәл қайталауға міндетті емес: оларды табалдырық, тежелу және желі қасиеттері өзгертеді. Жауап кейде стимул аяқталған соң да жалғасады; қайталау оны әлсіретуі де, күшейтуі де мүмкін. Жауаптың кішіреюі рецептор бейімделуін, берілу өзгерісін және бұлшықет күйінің өзгерісін өздігінен ажыратпайды.") },
      { type: "paragraph", text: t(
        "Рефлекторная дуга показывает путь от рецептора к эффектору. В замкнутом контуре результат мышечного действия меняет длину или нагрузку, а рецепторы снова сообщают о состоянии системы. Одни спинальные сети могут формировать базовый ритм локомоции в экспериментальных моделях даже без ритмического сенсорного входа; реальная ходьба использует и сенсорную обратную связь, и нисходящие команды.",
        "The reflex arc traces the route from receptor to effector. In a closed loop, muscle action changes length or load, and receptors report the resulting state. In experimental models, some spinal circuits can generate a basic locomotor rhythm without rhythmic sensory input; actual walking also relies on sensory feedback and descending commands.",
        "Рефлекс доғасы рецептордан эффекторға дейінгі жолды көрсетеді. Тұйық контурда бұлшықет әрекеті ұзындықты немесе жүктемені өзгертеді, ал рецепторлар жүйенің жаңа күйін қайта хабарлайды. Тәжірибелік үлгілерде жұлынның кейбір тізбектері ырғақты сезімдік кіріссіз негізгі қозғалыс ырғағын құра алады; нақты жүру сезімдік кері байланыс пен төмендеуші пәрмендерге де сүйенеді.") },
    ],
  },
  {
    id: "neural-centres-interpretation",
    title: t("От механизма к наблюдению: слабый коленный рефлекс", "From mechanism to observation: a weak knee jerk", "Тетіктен бақылауға: әлсіз тізе рефлексі"),
    blocks: [
      { type: "paragraph", text: t(
        "Одинаково слабый ответ возможен при недостаточном растяжении, нарушении входа от веретена, изменении возбудимости мотонейронов, нарушении двигательного выхода или снижении способности мышцы сокращаться. Начинайте с воспроизводимости наблюдения: одинаковая техника, сравнение сторон и учёт расслабления. Затем сопоставьте рефлекс с силой, чувствительностью и соседними рефлексами.",
        "A similarly weak response can follow insufficient stretch, impaired spindle input, altered motoneuron excitability, impaired motor output, or reduced ability of the muscle to contract. Start with reproducibility: use consistent technique, compare sides and account for relaxation. Then interpret the finding with strength, sensation and nearby reflexes.",
        "Жауаптың бірдей әлсіреуіне жеткіліксіз созылу, ұршықтан келетін кірістің бұзылуы, мотонейрон қозғыштығының өзгеруі, қозғалтқыш шығыстың бұзылуы немесе бұлшықеттің жиырылу қабілетінің төмендеуі себеп болуы мүмкін. Әуелі бақылаудың қайталануын тексеріңіз: бірдей әдіс қолданыңыз, екі жақты салыстырып, босаңсуды ескеріңіз. Содан кейін рефлексті күш, сезімталдық және көршілес рефлекстермен бірге түсіндіріңіз.") },
      { type: "callout", title: t("Граница вывода", "Limit of inference", "Қорытынды шегі"), text: t(
        "В учебной модели стимуляция двигательного аксона обходит рецептор и афферент. Сокращение при такой стимуляции подтверждает работу звеньев после места стимуляции в условиях этой пробы, но не доказывает сохранность входа и центрального контура. На реальном осмотре один рефлекс не устанавливает диагноз.",
        "In the teaching model, stimulating the motor axon bypasses the receptor and afferent. A contraction supports the function of links downstream of the stimulation site under that test condition, but says nothing conclusive about the afferent or central circuit. In an actual examination, one reflex does not establish a diagnosis.",
        "Оқу үлгісінде қозғалтқыш аксонды қоздыру рецептор мен афферентті айналып өтеді. Жиырылу осы сынама жағдайында қоздыру орнынан кейінгі буындардың қызметін растайды, бірақ афферент пен орталық тізбектің сақталғанын дәлелдемейді. Нақты тексеруде бір рефлекс диагноз қоюға жеткіліксіз.") },
    ],
  },
];

export function moduleSevenNeuralCentres(language: Language): { id: string; title: string; blocks: TheoryBlock[] }[] {
  return sections.map(({ id, title, blocks }) => ({
    id,
    title: title[language],
    blocks: blocks.map(block => {
      if (block.type === "list") return { type: "list", items: block.items.map(item => item[language]) };
      if (block.type === "callout") return { type: "callout", title: block.title[language], text: block.text[language] };
      return { type: block.type, text: block.text[language] };
    }),
  }));
}
