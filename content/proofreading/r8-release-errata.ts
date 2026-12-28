import type { Language, SectionLesson } from "../types";
import type { GlossaryLesson } from "../study";
import type { BranchingTest } from "../tests";

const conceptModules = new Set([5,9,10,11,12,13,14,15,16,17,18,20,21,22,23,25]);
const terminologyTargets: Partial<Record<number,string>> = {
  5:"receptors",9:"spinal-lesion-localization",10:"brainstem-organization",11:"motor-cortex-organization",
  12:"basal-ganglia-circuits",13:"cerebellar-control-learning",14:"thalamic-nuclei",15:"water-balance",
  16:"hippocampus",17:"amygdala-learning",18:"language-centers",20:"retinal-layers",21:"integration",
  22:"autonomic-circuit-organization",23:"learning",25:"recovery",
};

const membraneMechanisms = [
 "ionic-gradients","action-potential","extracellular-potassium-experiment","membrane-cable-properties",
 "membrane-cable-properties","membrane-cable-properties","paired-pulse-refractoriness",
 "paired-pulse-refractoriness","measurement","measurement","graded-potentials","ionic-gradients",
 "propagation","propagation","regulation-clinic","ionic-gradients","graded-potentials",
 "measurement","measurement","membrane-cable-properties",
];
const synapseMechanisms = [
 "quantal-release-paired-pulse","quantal-release-paired-pulse","chemical-transmission","quantal-release-paired-pulse",
 "receptors","synapse-types","synapse-types","receptors","signal-termination","integration-modulation",
 "receptors","receptors","receptors","integration-modulation","chemical-transmission","integration-modulation",
 "quantal-release-paired-pulse","quantal-release-paired-pulse","signal-termination","integration-modulation",
];
const membraneCore:Record<string,string> = {
 concept:"action-potential",mechanism:"ionic-gradients",application:"measurement",transfer:"extracellular-potassium-experiment",
 justification:"regulation-clinic","evidence:direction":"ionic-gradients","evidence:timing":"paired-pulse-refractoriness",
 "evidence:dose":"extracellular-potassium-experiment","evidence:threshold":"graded-potentials",
 "evidence:reversibility":"extracellular-potassium-experiment","evidence:adaptation":"regulation-clinic",
};
const synapseCore:Record<string,string> = {
 concept:"receptors",mechanism:"chemical-transmission",application:"methods-clinic",transfer:"integration-modulation",
 justification:"methods-clinic","evidence:direction":"quantal-release-paired-pulse","evidence:timing":"quantal-release-paired-pulse",
 "evidence:dose":"quantal-release-paired-pulse","evidence:threshold":"integration-modulation",
 "evidence:reversibility":"signal-termination","evidence:adaptation":"receptors",
};
const tractAnchors: Record<string,string> = {
 "dorsal-column-medial-lemniscus":"dorsal-column-pathway",
 "anterolateral-system":"anterolateral-pathway",
 "corticospinal-tract":"corticospinal-pathway",
};
const comparisonTitle: Record<Language,string> = {
 RU:"Сравнение путей на примере половинного поражения спинного мозга",
 EN:"Comparing pathways in a teaching model of a spinal hemicord lesion",
 KZ:"Жұлынның жартысы зақымданатын оқу моделінде өткізгіш жолдарды салыстыру",
};
const comparisonText: Record<Language,string> = {
 RU:"В упрощённой модели правостороннего грудного поражения правые задние столбы и боковой кортикоспинальный тракт объясняют снижение вибрационной и суставно-мышечной чувствительности и нарушение произвольных движений справа ниже очага. Повреждение правого переднебокового пути объясняет снижение болевой и температурной чувствительности преимущественно слева, иногда начиная ниже уровня повреждения. Реальные неполные поражения не всегда дают все признаки синдрома Броун—Секара. По одному симптому нельзя установить уровень или причину.",
 EN:"In a simplified model of a right thoracic hemicord lesion, damage to the right dorsal columns and lateral corticospinal tract accounts for reduced vibration and joint-position sense and impaired voluntary movement on the right below the lesion. Damage to the right anterolateral pathway accounts for reduced pain and temperature sensation predominantly on the left, sometimes beginning below the lesion level. Incomplete injuries do not always produce every feature of the Brown–Séquard pattern. A single sign does not establish lesion level or cause.",
 KZ:"Жұлынның кеуде бөлігінің оң жартысы зақымданатын қарапайым модельде оң артқы бағандар мен бүйірлік кортикоспиналдық жолдың зақымдануы ошақтан төмен оң жақта дірілді, буын қалпын сезудің және ерікті қозғалыстың бұзылуын түсіндіреді. Оң алдыңғы-бүйір жолдың зақымдануы ауырсыну мен температураны сезудің негізінен сол жақта, кейде ошақ деңгейінен төменірек бәсеңдеуін түсіндіреді. Толық емес зақымдануларда Броун–Секар үлгісінің барлық белгілері бірдей байқала бермейді. Бір белгі бойынша зақымның деңгейі мен себебін анықтауға болмайды.",
};

function revisionTarget(m:number, competency:string, current:string) {
  if (m===4 || m===5) {
    const n=Number(competency.match(/^mechanism-(\d+)$/)?.[1]);
    const specialized=m===4?membraneMechanisms:synapseMechanisms;
    if (Number.isInteger(n) && n>0 && n<=specialized.length) return specialized[n-1];
    return (m===4?membraneCore:synapseCore)[competency] ?? (m===4?"measurement":"methods-clinic");
  }
  if (competency==="concept") return terminologyTargets[m] ?? current;
  return current;
}

function applyTestErrata(m:number, l:Language, lesson:BranchingTest, glossary:GlossaryLesson|undefined): BranchingTest {
  const pair = conceptModules.has(m) ? [
    glossary?.terms.find(t=>t.id===`module-${m}-term-1`),
    glossary?.terms.find(t=>t.id===(m===25?"module-25-extra-term-3":`module-${m}-term-2`)),
  ] as const : undefined;
  if (pair && (!pair[0] || !pair[1])) throw new Error("Audited term pair is missing for module "+m);
  const title:Record<Language,string>={RU:"Сопоставление понятий",EN:"Distinguishing concepts",KZ:"Ұғымдарды ажырату"};
  return {...lesson,competencies:Object.fromEntries(Object.entries(lesson.competencies).map(([k,v])=>[
    k,{...v,title:k==="concept"&&pair?title[l]:v.title,theoryTarget:{...v.theoryTarget,anchor:revisionTarget(m,k,v.theoryTarget.anchor)}},
  ])),nodes:Object.fromEntries(Object.entries(lesson.nodes).map(([k,v])=>{
    if(v.type==="remediation") return [k,{...v,theoryTarget:{...v.theoryTarget,anchor:revisionTarget(m,v.competency,v.theoryTarget.anchor)}}];
    if(!pair || v.competency!=="concept" || !pair[0] || !pair[1]) return [k,v];
    const [a,b]=pair;
    const prompts:Record<Language,string[]> = {
      RU:[`Какое сопоставление верно для понятий «${a.term}» и «${b.term}»?`,`После пояснения выберите, какое определение соответствует каждому понятию: «${a.term}» и «${b.term}».`,`Проверьте основное различие между понятиями «${a.term}» и «${b.term}».`],
      EN:[`Which pairing correctly distinguishes “${a.term}” from “${b.term}”?`,`After reviewing the explanation, match “${a.term}” and “${b.term}” to their definitions.`,`Check the core distinction between “${a.term}” and “${b.term}”.`],
      KZ:[`«${a.term}» және «${b.term}» ұғымдарына қай сәйкестік дұрыс?`,`Түсіндірмені қарап, «${a.term}» және «${b.term}» ұғымдарын анықтамаларымен сәйкестендіріңіз.`,`«${a.term}» және «${b.term}» ұғымдарының негізгі айырмасын анықтаңыз.`],
    };
    const position=v.level==="main"?0:v.level==="corrective"?1:2;
    const optionIds=[v.correctAnswer,...v.options.filter(o=>o.id!==v.correctAnswer).map(o=>o.id).sort()];
    const optionText=[
      `${a.term}: ${a.definition} ${b.term}: ${b.definition}`,
      `${a.term}: ${b.definition} ${b.term}: ${a.definition}`,
      `${a.term}: ${a.definition} ${b.term}: ${a.definition}`,
      `${a.term}: ${b.definition} ${b.term}: ${b.definition}`,
    ];
    const explanation:Record<Language,string> = {
      RU:`Это разные понятия. ${a.term}: ${a.definition} ${b.term}: ${b.definition}`,
      EN:`These concepts are distinct. ${a.term}: ${a.definition} ${b.term}: ${b.definition}`,
      KZ:`Бұл ұғымдар бірдей емес. ${a.term}: ${a.definition} ${b.term}: ${b.definition}`,
    };
    return [k,{...v,prompt:prompts[l][position],options:v.options.map(o=>({...o,text:optionText[optionIds.indexOf(o.id)]})),explanation:explanation[l]}];
  }))};
}

export function needsR8Glossary(m:number) {return conceptModules.has(m);}

export function applyR8ReleaseErrata(m:number,l:Language,lesson:SectionLesson|undefined,glossary?:GlossaryLesson):SectionLesson|undefined {
  if(lesson?.kind==="tests" && (m===4 || conceptModules.has(m)))return applyTestErrata(m,l,lesson,glossary);
  if (lesson?.kind==="media" && (m===4 || m===5 || m===6)) {
    const anchor = m===4 ? "action-potential" : m===5 ? "chemical-transmission" : "postsynaptic-currents";
    return {...lesson,blocks:lesson.blocks.map(block=>block.theoryAnchor==="mechanism"?{...block,theoryAnchor:anchor}:block)};
  }
  if(m===8 && lesson?.kind==="glossary")return {...lesson,terms:lesson.terms.map(t=>{
    const anchor=t.target.section==="theory"?t.target.anchor:undefined;
    return anchor && tractAnchors[anchor]?{...t,target:{...t.target,anchor:tractAnchors[anchor]}}:t;
  })};
  if(m===8 && lesson?.kind==="theory")return {...lesson,sections:[...lesson.sections,{
    id:"localization-comparison",title:comparisonTitle[l],blocks:[{type:"paragraph",text:comparisonText[l]}],
  }]};
  if(m===14 && lesson?.kind==="theory"){
    const seen=new Set<string>();
    const duplicateIds:Record<string,string>={"thalamic-nuclei":"thalamic-nuclei-functional-organization","thalamic-clinical":"thalamic-lesion-localization"};
    return {...lesson,sections:lesson.sections.map(s=>{
      if(!s.id)return s;
      if(seen.has(s.id)&&duplicateIds[s.id])return {...s,id:duplicateIds[s.id]};
      seen.add(s.id);return s;
    })};
  }
  return lesson;
}
