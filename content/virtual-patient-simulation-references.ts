import type { Language } from "./course";
import type { VirtualPatientProvenance, VirtualPatientScenario } from "./virtual-patients";

const links: Record<string, [title:string,href:string][]> = {
  "two-water-compartments-r2":[["Moseley et al. · Diffusion-sensitive MRI in early ischemia", "https://pubmed.ncbi.nlm.nih.gov/2345513/"],["Simard et al. · Brain oedema in focal ischemia", "https://pubmed.ncbi.nlm.nih.gov/17303532/"]],
  "cool-segment-conduction-r2":[["Bolton et al. · Temperature and nerve action potentials", "https://pubmed.ncbi.nlm.nih.gov/7264687/"],["McDonald & Sears · Conduction in demyelinated fibers", "https://pubmed.ncbi.nlm.nih.gov/5511135/"]],
  "chloride-shunt-r2":[["Staley & Mody · Shunting of excitatory input by a depolarizing GABA response", "https://doi.org/10.1152/jn.1992.68.1.197"]],
  "two-waves-one-muscle-r2":[["Burke · Clinical uses of H reflexes", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6123946/"],["Hultborn et al. · Post-activation depression of the H-reflex", "https://pubmed.ncbi.nlm.nih.gov/8801125/"]],
  "two-peaks-r2":[["Central conduction times in posterior tibial somatosensory evoked potentials", "https://pubmed.ncbi.nlm.nih.gov/11293506/"]],
  "sacral-signal-r2":[["International Standards for Neurological Classification of Spinal Cord Injury", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8152171/"],["Sacral reflex physiology", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5798690/"]],
  "crossed-signs-r1":[["StatPearls · Millard-Gubler Syndrome", "https://www.ncbi.nlm.nih.gov/books/NBK532907/"]],
  "missing-corner-r2":[["Homonymous hemianopia · Clinical–anatomic correlations", "https://pubmed.ncbi.nlm.nih.gov/16567710/"],["Visual extinction with competing stimuli", "https://pubmed.ncbi.nlm.nih.gov/10825363/"]],
  "sweat-reflex-r2":[["Low et al. · Quantitative sudomotor axon reflex responses", "https://pubmed.ncbi.nlm.nih.gov/6316835/"]],
};

const note: Record<Language,string> = {
  RU:"Источники обосновывают физиологический механизм. Жалобы, наблюдения и числа в этой симуляции придуманы для учебной задачи, а не взяты из медицинской карты.",
  EN:"These references support the underlying physiology. Symptoms, observations and numbers in this simulation were created for teaching and were not taken from a medical record.",
  KZ:"Дереккөздер физиологиялық механизмді негіздейді. Симуляциядағы шағымдар, бақылаулар мен сандар оқу үшін құрастырылған, медициналық картадан алынбаған.",
};

export function withSimulationReferences(scenario:VirtualPatientScenario,language:Language):VirtualPatientScenario {
  const reference=links[scenario.id];
  if(!reference || scenario.provenance)return scenario;
  const provenance:VirtualPatientProvenance={
    kind:"simulation", citations:reference.map(([title,href])=>({title,href})), documented:[], adaptationNote:note[language],
  };
  return {...scenario,provenance};
}
