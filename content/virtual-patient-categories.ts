export const virtualPatientCategories = {
  RU: { all:"Все материалы", clinical:"Виртуальные пациенты", simulation:"Учебные упражнения", description:"Истории пациентов с жалобами, анамнезом и данными обследования отделены от заданий на чтение графиков и разбор моделей.", browse:"Разделы каталога", fictional:"Вымышленный клинический случай", extra:"Дополнительное упражнение" },
  EN: { all:"All materials", clinical:"Virtual patients", simulation:"Teaching exercises", description:"Patient histories with symptoms, history and examination findings are separate from graph-reading and physiology exercises.", browse:"Catalogue sections", fictional:"Fictional clinical case", extra:"Supplementary exercise" },
  KZ: { all:"Барлық материал", clinical:"Виртуалды пациенттер", simulation:"Оқу жаттығулары", description:"Шағымы, анамнезі мен тексеру нәтижелері бар пациент оқиғалары график оқу және модель талдау жаттығуларынан бөлек берілген.", browse:"Каталог бөлімдері", fictional:"Ойдан шығарылған клиникалық жағдай", extra:"Қосымша жаттығу" },
} as const;

export type VirtualPatientCategory = "all" | "clinical" | "simulation";

export const supplementalPatientExercises = [
  {
    "moduleId": 1,
    "caseId": "before-the-dot"
  },
  {
    "moduleId": 2,
    "caseId": "four-quiet-intervals"
  },
  {
    "moduleId": 3,
    "caseId": "sections-from-two-fibres"
  },
  {
    "moduleId": 4,
    "caseId": "a-bend-in-the-line"
  },
  {
    "moduleId": 5,
    "caseId": "two-sites-after-one-release-r33"
  },
  {
    "moduleId": 6,
    "caseId": "scale-three-inputs-r33"
  },
  {
    "moduleId": 7,
    "caseId": "response-after-repetition-r33"
  },
  {
    "moduleId": 12,
    "caseId": "reward-expectation-trace-r33"
  },
  {
    "moduleId": 17,
    "caseId": "second-word-window"
  },
  {
    "moduleId": 19,
    "caseId": "brush-surround-response"
  },
  {
    "moduleId": 23,
    "caseId": "word-ink-conflict"
  },
  {
    "moduleId": 24,
    "caseId": "rem-coded-reply"
  },
  {
    "moduleId": 25,
    "caseId": "directional-stiffness"
  },
  {
    "moduleId": 17,
    "caseId": "odor-taste-learning"
  },
  {
    "moduleId": 19,
    "caseId": "texture-speed-code-r34"
  },
  {
    "moduleId": 21,
    "caseId": "elevation-cue-relearning"
  },
  {
    "moduleId": 24,
    "caseId": "first-night-network-asymmetry-r34"
  },
  {
    "moduleId": 17,
    "caseId": "cue-similarity-gradient"
  },
  {
    "moduleId": 20,
    "caseId": "crowded-letter"
  },
  {
    "moduleId": 21,
    "caseId": "auditory-stream-order"
  },
  {
    "moduleId": 25,
    "caseId": "same-keys-new-order"
  }
] as const;
export const clinicalSimulationIds = ["1/objects-on-the-desk", "1/original", "1/the-unmoved-sleeve", "1/two-hands-one-zip", "10/crossed-signs-r1", "11/original", "11/reaching-without-hand-vision", "12/original", "13/original", "15/cycle-and-central-signals", "18/original", "2/a-note-in-the-eeg", "2/the-repeating-mark", "2/two-spells-one-chart", "20/missing-corner-r2", "20/original", "21/flavor-without-aroma-r1", "21/odor-quality-change", "21/original", "21/pitch-between-ears-r40", "22/sweat-reflex-r2", "24/awake-before-moving", "24/original", "25/braille-cortical-recruitment-r39", "25/reach-history-two-biases-r41", "25/reaching-with-trunk", "3/both-boots", "3/burning-through-the-socks", "3/the-toe-on-the-step", "3/two-water-compartments-r2", "4/the-bag-handle", "7/ankle-rhythm-record-r40", "8/original", "8/the-faded-red-sign", "8/two-peaks-r2", "9/reflexes-across-days-r39", "9/sacral-signal-r2"] as const;
export const publishedExerciseIds = ["16/social-distance-preference-r32", "17/emotional-memory-delay-published", "17/fear-two-inputs-published-r1", "24/rem-coded-reply"] as const;

const extra = new Set<string>(supplementalPatientExercises.map(item => item.caseId));
const fictionalClinic = new Set<string>(clinicalSimulationIds);
const publishedExercise = new Set<string>(publishedExerciseIds);

export function isSupplementalPatientExercise(caseId: string) {
  return extra.has(caseId);
}

export function patientMaterialKind(caseId: string, origin: string | undefined, moduleId: number) {
  const key = moduleId + "/" + caseId;
  if (extra.has(caseId) || publishedExercise.has(key)) return "simulation";
  return origin === "published-case" || fictionalClinic.has(key) ? "clinical" : "simulation";
}
