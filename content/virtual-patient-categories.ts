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
export const clinicalSimulationIds = ["1/objects-on-the-desk", "1/original", "1/the-unmoved-sleeve", "1/two-hands-one-zip", "10/crossed-signs-r1", "11/original", "11/reaching-without-hand-vision", "12/original", "13/original", "15/cycle-and-central-signals", "18/original", "2/a-note-in-the-eeg", "2/the-repeating-mark", "2/two-spells-one-chart", "20/missing-corner-r2", "20/original", "21/flavor-without-aroma-r1", "21/odor-quality-change", "21/original", "21/pitch-between-ears-r40", "22/sweat-reflex-r2", "24/awake-before-moving", "24/original", "25/braille-cortical-recruitment-r39", "25/reach-history-two-biases-r41", "25/reaching-with-trunk", "3/both-boots", "3/burning-through-the-socks", "3/the-toe-on-the-step", "3/two-water-compartments-r2", "4/the-bag-handle", "7/ankle-rhythm-record-r40", "8/original", "8/the-faded-red-sign", "8/two-peaks-r2", "9/reflexes-across-days-r39", "9/sacral-signal-r2", "2/cool-fingers-nerve-test", "13/eyes-open-stance", "17/after-the-angry-face", "21/muffled-school-day", "23/the-dog-and-the-boy", "2/before-the-jerk", "13/past-the-next-word", "17/the-expression-and-the-noise", "2/two-bright-mri-spots", "19/vp42plus-m19-01", "24/vp42plus-m24-01", "25/vp42plus-m25-01", "4/vp42plus-m04-02", "10/vp42plus-m10-02", "19/vp42plus-m19-02", "24/vp42plus-m24-02", "25/vp42plus-m25-02", "5/speech-and-mouth-movements", "15/normal-tsh-low-thyroxine", "5/startled-by-a-small-noise", "6/fingers-on-the-pen", "7/two-movements-of-the-foot", "6/paused-at-the-screen", "7/the-return-of-the-heel", "14/missed-one-side", "6/drifting-bright-edge", "7/which-eye-receives-light", "3/better-then-worse-ods", "11/first-step-floor-mark", "22/bladder-pressure-and-sacral-roots", "3/many-sites-after-fever", "11/the-pen-hand-spasms", "16/her-face-without-familiarity", "22/dry-feet-in-a-warm-room", "3/hiccups-with-a-medullary-lesion"] as const;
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
