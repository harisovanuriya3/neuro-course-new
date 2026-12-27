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
export function applyAuditedSpinalQuestions(test:BranchingTest, moduleId:number, language:Language): BranchingTest {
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
