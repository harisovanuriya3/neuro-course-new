import type { Language } from "../course";
import type { BranchingTest, QuestionNode } from "../tests";

// Spinal circuit, https://www.ncbi.nlm.nih.gov/books/NBK10809/
const copy = {
  "RU": [
    [
      "В модели рефлекса растяжения Ia-вход и его прямая связь с мотонейронами растянутой мышцы сохранены. Тормозный интернейрон к антагонисту выключен. Что изменится при том же растяжении?",
      "Возбуждение агониста сохраняется, торможение антагониста ослабевает",
      "Возбуждение агониста исчезает, торможение антагониста сохраняется",
      "Оба ответа исчезают",
      "Оба ответа усиливаются",
      "Ia-афферент непосредственно возбуждает мотонейроны растянутой мышцы, а торможение антагониста передаётся через отдельный интернейрон."
    ],
    [
      "В модели отдельно прерывают проведение по Ia-афференту, а прямое раздражение двигательного аксона по-прежнему вызывает сокращение. Что произойдёт с ответом мышцы на растяжение в этой цепи?",
      "Исчезнет, хотя при прямой стимуляции двигательного аксона сокращение сохранится",
      "Сохранится только при растяжении, но не при прямой стимуляции",
      "Сохранится в обоих условиях без изменений",
      "Исчезнет в обоих условиях",
      "При растяжении сигнал должен пройти по Ia-афференту. Стимуляция двигательного аксона обходит это звено, поэтому сокращение само по себе не подтверждает сохранность рефлекторной дуги."
    ],
    [
      "Два ответа на один и тот же Ia-импульс регистрируют при одинаковом времени проведения до участков регистрации: возбуждение мотонейрона агониста и торможение мотонейрона антагониста. Какой центральный ответ ожидается позднее в этой модели?",
      "Торможение антагониста",
      "Возбуждение агониста",
      "Оба начинаются одновременно",
      "Задержка зависит только от длины мышцы",
      "Тормозный путь содержит дополнительный синапс через интернейрон. При равном времени проведения по аксонам он добавляет центральную задержку."
    ]
  ],
  "EN": [
    [
      "In a stretch-reflex model, Ia input and its direct connection to motoneurons of the stretched muscle remain intact. The inhibitory interneuron to the antagonist is silenced. What changes when the same stretch is applied?",
      "Agonist excitation remains; antagonist inhibition decreases",
      "Agonist excitation disappears; antagonist inhibition remains",
      "Both responses disappear",
      "Both responses increase",
      "Ia input directly excites motoneurons of the stretched muscle; inhibition of the antagonist is relayed through a separate interneuron."
    ],
    [
      "In the model, conduction along the Ia afferent is interrupted, but direct stimulation of the motor axon still elicits contraction. What happens to the response to stretch in this circuit?",
      "It disappears, while direct motor axon stimulation still elicits contraction",
      "It persists only with stretch, not with direct stimulation",
      "It is unchanged under both conditions",
      "It disappears under both conditions",
      "Stretch must signal through the Ia afferent. Stimulating the motor axon bypasses that step, so the resulting contraction does not establish that the reflex arc is intact."
    ],
    [
      "Two responses to the same Ia impulse are recorded with equal axonal conduction times to the recording sites: excitation of the agonist motoneuron and inhibition of the antagonist motoneuron. Which central response starts later in this model?",
      "Inhibition of the antagonist",
      "Excitation of the agonist",
      "Both start simultaneously",
      "Delay depends only on muscle length",
      "The inhibitory pathway includes an extra synapse through the interneuron. With equal axonal conduction times, it adds a central delay."
    ]
  ],
  "KZ": [
    [
      "Созылу рефлексінің моделінде Ia кірісі және оның созылған бұлшықет мотонейрондарымен тікелей байланысы сақталған. Антагонисті тежейтін аралық нейрон өшірілді. Бірдей созылуға жауап қалай өзгереді?",
      "Агонистің қозуы сақталады, антагонистің тежелуі әлсірейді",
      "Агонистің қозуы жоғалады, антагонистің тежелуі сақталады",
      "Екі жауап та жоғалады",
      "Екі жауап та күшейеді",
      "Ia афференті созылған бұлшықет мотонейрондарын тікелей қоздырады, ал антагонистің тежелуін бөлек аралық нейрон қамтамасыз етеді."
    ],
    [
      "Модельде Ia афференті бойымен импульстің өтуі үзілген, бірақ қозғалтқыш аксонды тікелей қоздырғанда бұлшықет әлі де жиырылады. Осы тізбекте созылуға жауап қалай өзгереді?",
      "Созылу жауабы жоғалады, ал қозғалтқыш аксонды тікелей қоздырғанда жиырылу сақталады",
      "Жауап тек созылуға сақталады, тікелей қоздыруда жоғалады",
      "Екі жағдайда да жауап өзгермейді",
      "Екі жағдайда да жауап жоғалады",
      "Созылу сигналы Ia афферентімен өтеді. Қозғалтқыш аксонды тікелей қоздыру бұл буынды айналып өтеді, сондықтан жиырылу рефлекс доғасының тұтастығын дәлелдемейді."
    ],
    [
      "Бір Ia импульсіне екі жауап тіркеледі: агонист мотонейронының қозуы және антагонист мотонейронының тежелуі. Тіркеу орындарына дейінгі аксондық өткізу уақыты бірдей. Модельде қай орталық жауап кеш басталады?",
      "Антагонистің тежелуі",
      "Агонистің қозуы",
      "Екеуі бір мезгілде басталады",
      "Кідіріс тек бұлшықет ұзындығына тәуелді",
      "Тежегіш жолда аралық нейрон арқылы өтетін қосымша синапс бар. Аксондық өткізу уақыты тең болса, осы синапс орталық кідірісті ұлғайтады."
    ]
  ]
} as const;
const ids = ["evidence:control:main","evidence:direction:main","evidence:timing:main"] as const;
function applyFirstSpinalRevision(test:BranchingTest, moduleId:number, language:Language): BranchingTest {
 if(moduleId!==9 || !ids.every(id=>test.nodes[id]?.type==="question" && test.mainIds.includes(id))) return test;
 const current="r63-spinal-physiology";
 const previous=test.revisions?.current??"browser-legacy";
 const {revisions, ...previousBank}=test;
 const nodes={...test.nodes};
 const competencies={...test.competencies};
 const titles={
  RU:["Реципрокное торможение","Афферентное звено рефлекса","Центральная задержка"],
  EN:["Reciprocal inhibition","Afferent limb of the reflex","Central delay"],
  KZ:["Реципрокты тежелу","Рефлекстің афференттік буыны","Орталық кідіріс"],
 } as const;
 ids.forEach((id,i)=>{
  const old=nodes[id] as QuestionNode;
  const [prompt,answer,b,c,d,explanation]=copy[language][i];
  competencies[old.competency]={...competencies[old.competency],title:titles[language][i]};
  nodes[id]={...old,prompt,options:[answer,b,c,d].map((text,j)=>({id:["a","b","c","d"][j],text})),correctAnswer:"a",explanation};
 });
 return {...test,nodes,competencies,revisions:{current,archived:{...revisions?.archived,[previous]:previousBank}}};
}

const secondCopy = {
  "RU": [
    [
      "В упрощённой модели мотонейрон уже активен. Растяжение мышцы-антагониста включает только сохранный путь реципрокного торможения к этому мотонейрону. Что произойдёт с его частотой разрядов во время действия этого входа?",
      "Снизится",
      "Повысится",
      "Не изменится",
      "Снизится только после окончания воздействия",
      "Тормозный интернейрон снижает вероятность новых разрядов в мотонейроне, пока тормозный вход действует."
    ],
    [
      "В модели отдёргивания левая стопа получает ноцицептивный стимул, правая нога несёт вес. Какое сочетание соответствует рефлексу отдёргивания с перекрёстным разгибанием?",
      "Сгибание слева, разгибание справа",
      "Разгибание слева, сгибание справа",
      "Разгибание обеих ног",
      "Сгибание обеих ног",
      "На стороне стимула активируются сгибатели для отдёргивания, а перекрёстная цепь активирует разгибатели противоположной ноги для опоры."
    ],
    [
      "В учебной истории в первые часы после острого повреждения спинного мозга сухожильные рефлексы ниже очага резко снижены. Спустя недели те же рефлексы усилились. Какая интерпретация лучше всего согласуется с динамикой?",
      "Ранний спинальный шок может смениться гиперрефлексией",
      "Рефлекторные дуги были полностью разрушены, поэтому позднее усиление ожидаемо",
      "Нисходящие пути полностью восстановились, что доказано гиперрефлексией",
      "Усиление доказывает, что очаг переместился ниже проверяемых сегментов",
      "После острой травмы спинальный шок временно подавляет рефлексы. Позднее возбудимость сегментарных цепей может вырасти; усиление рефлекса не доказывает восстановление нисходящих путей."
    ]
  ],
  "EN": [
    [
      "In a simplified model, a motoneuron is already firing. Stretching the antagonist activates only the intact reciprocal inhibitory pathway to this motoneuron. What happens to its firing rate while that input is active?",
      "It decreases",
      "It increases",
      "It is unchanged",
      "It decreases only after the input ends",
      "The inhibitory interneuron reduces the probability of new spikes while the inhibitory input is active."
    ],
    [
      "In a withdrawal-reflex model, a noxious stimulus reaches the left foot while the right leg bears weight. Which pair describes withdrawal with crossed extension?",
      "Left flexion, right extension",
      "Left extension, right flexion",
      "Extension of both legs",
      "Flexion of both legs",
      "Flexors on the stimulated side withdraw the limb; a crossed pathway activates contralateral extensors to support weight."
    ],
    [
      "In a teaching case, tendon reflexes below an acute spinal cord injury are markedly depressed in the first hours. Weeks later those reflexes are exaggerated. Which interpretation best fits this time course?",
      "Early spinal shock can be followed by hyperreflexia",
      "Total destruction of the reflex arcs makes later exaggeration expected",
      "Hyperreflexia proves that descending pathways fully recovered",
      "Exaggeration proves the lesion moved below the tested segments",
      "Spinal shock temporarily suppresses reflexes after acute injury. Segmental excitability can later increase; hyperreflexia does not establish recovery of descending pathways."
    ]
  ],
  "KZ": [
    [
      "Жеңілдетілген модельде мотонейрон импульс шығарып тұр. Антагонисті созғанда осы мотонейронға баратын сақталған реципрокты тежегіш жол ғана белсенділенеді. Бұл кіріс әсер етіп тұрғанда мотонейронның импульс жиілігі қалай өзгереді?",
      "Төмендейді",
      "Жоғарылайды",
      "Өзгермейді",
      "Әсер аяқталғаннан кейін ғана төмендейді",
      "Тежегіш кіріс әсер етіп тұрғанда аралық нейрон мотонейронда жаңа импульстердің пайда болу ықтималдығын азайтады."
    ],
    [
      "Аяқты тартып алу рефлексінің моделінде сол табанға ноцицепциялық тітіркендіргіш әсер етеді, ал оң аяқ тірек болып тұр. Қай жұп айқас жазылумен қатар жүретін тартып алу рефлексін сипаттайды?",
      "Сол аяқ бүгіледі, оң аяқ жазылады",
      "Сол аяқ жазылады, оң аяқ бүгіледі",
      "Екі аяқ та жазылады",
      "Екі аяқ та бүгіледі",
      "Тітіркенген жақтағы бүккіш бұлшықеттер аяқты тартып алады, ал айқас тізбек тірек үшін қарсы жақтағы жазғыштарды белсендіреді."
    ],
    [
      "Оқу жағдайында жұлынның жедел зақымынан кейінгі алғашқы сағаттарда ошақтан төмен сіңір рефлекстері айқын әлсіреген. Бірнеше аптадан соң сол рефлекстер күшейді. Бұл динамиканы қай түсініктеме жақсы сипаттайды?",
      "Ерте жұлындық шоктан кейін гиперрефлексия дамуы мүмкін",
      "Рефлекс доғалары толық бұзылғандықтан, рефлекстердің кейін күшеюі күтіледі",
      "Гиперрефлексия төмендеуші жолдардың толық қалпына келгенін дәлелдейді",
      "Рефлекстердің күшеюі ошақтың тексерілген сегменттерден төмен жылжығанын дәлелдейді",
      "Жедел жарақаттан кейін жұлындық шок рефлекстерді уақытша бәсеңдетеді. Кейін сегменттік тізбектердің қозғыштығы артуы мүмкін; гиперрефлексия төмендеуші жолдардың қалпына келгенін дәлелдемейді."
    ]
  ]
} as const;
const nextIds = ["evidence:dose:main","evidence:compensation:main","evidence:baseline:main"] as const;
const nextTitles={
 RU:["Действие тормозного входа","Перекрёстное разгибание","Динамика спинальных рефлексов"],
 EN:["Effect of inhibitory input","Crossed extension","Spinal reflex time course"],
 KZ:["Тежегіш кірістің әсері","Айқас жазылу","Жұлын рефлекстерінің динамикасы"],
} as const;
export function applyAuditedSpinalQuestions(test:BranchingTest,moduleId:number,language:Language):BranchingTest{
 const first=applyFirstSpinalRevision(test,moduleId,language);
 const {revisions,...archive}=first;
 if(moduleId!==9||revisions?.current!=="r63-spinal-physiology"||!nextIds.every(id=>first.mainIds.includes(id)&&first.nodes[id]?.type==="question"))return first;
 const nodes={...first.nodes},competencies={...first.competencies};
 nextIds.forEach((id,i)=>{
  const old=nodes[id] as QuestionNode;
  const [prompt,answer,b,c,d,explanation]=secondCopy[language][i];
  nodes[id]={...old,prompt,options:[answer,b,c,d].map((text,j)=>({id:["a","b","c","d"][j],text})),correctAnswer:"a",explanation};
  competencies[old.competency]={title:nextTitles[language][i],theoryTarget:{moduleId,anchor:"spinal-reflex-circuits"}};
 });
 return {...first,nodes,competencies,revisions:{current:"r64-spinal-physiology",archived:{...revisions.archived,[revisions.current]:archive}}};
}
