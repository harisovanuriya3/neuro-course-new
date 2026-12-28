const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = relative => fs.readFileSync(path.join(root, relative), "utf8");
const fail = message => {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
};
const pass = message => console.log(`PASS: ${message}`);

const course = read("content/course.ts");
const sections = read("content/sections.ts");
const foundation = read("content/course-foundation/index.ts");
const assessment = read("content/course-foundation/assessment.ts");
const patients = read("content/virtual-patients.ts");
const exam = read("components/ExamCenter.tsx") + read("lib/examVersion.ts") + read("lib/examResult.ts");
const examBank = read("content/exam-bank.ts");
const moduleOnePractice = ["ru", "en", "kz"].map(language => [
  language.toUpperCase(),
  read(`content/modules/1/practice/${language}.ts`),
]);
const moduleOneStudy = read("content/modules/1/study.ts");
const studyRenderer = read("components/StudyContent.tsx");

const englishModules = course.match(/EN:\s*\[([\s\S]*?)\n\s*\],/m)?.[1]
  .match(/^\s*".+",?$/gm) ?? [];
englishModules.length === 25
  ? pass("course keeps exactly 25 modules")
  : fail(`expected 25 modules, found ${englishModules.length}`);

const sectionSlugs = [...sections.matchAll(/slug:\s*"([^"]+)"/g)].map(match => match[1]);
new Set(sectionSlugs).size === sectionSlugs.length
  ? pass(`${sectionSlugs.length} section routes are unique`)
  : fail("duplicate section slugs found");

for (const language of ["RU", "EN", "KZ"]) {
  course.includes(`${language}: [`)
    ? pass(`${language} module titles are registered`)
    : fail(`${language} module titles are missing`);
}

const topicIds = [...read("content/course-foundation/topics.ts").matchAll(/\{\s*id:\s*(\d+)/g)]
  .map(match => Number(match[1]));
const expectedFoundationIds = Array.from({ length: 24 }, (_, index) => index + 2);
topicIds.length === expectedFoundationIds.length && expectedFoundationIds.every(id => topicIds.includes(id))
  ? pass("foundation topic map covers modules 2–25 exactly once")
  : fail(`foundation topic ids are ${topicIds.join(", ")}`);

const patientDecisionIds = [...patients.matchAll(/^\s{2}(\d+): decisions\(/gm)]
  .map(match => Number(match[1]));
patientDecisionIds.length === 25 && new Set(patientDecisionIds).size === 25
  ? pass("25 virtual patients have authored decision sets")
  : fail(`expected 25 virtual-patient decision sets, found ${patientDecisionIds.length}`);

patients.includes("authoredDecisions.length !== 6")
  ? pass("virtual patients enforce six stages")
  : fail("virtual patients do not enforce six stages");
const {load}=require("./check-tests.cjs");
const {getVirtualPatientScenario,listVirtualPatientCases}=load("content/virtual-patients.ts");
let patientStages=0, leakChecks=0;
const cases=Array.from({length:25},(_,i)=>i+1).flatMap(id=>listVirtualPatientCases(id,"RU").map(c=>[id,c.id]));
const expectedCases=Array.from({length:25},(_,i)=>[i+1,"original"]);
expectedCases.push([3,"two-water-compartments-r2"],[4,"cool-segment-conduction-r2"],[5,"chloride-shunt-r2"],[7,"two-waves-one-muscle-r2"],[8,"two-peaks-r2"],[9,"sacral-signal-r2"],[10,"crossed-signs-r1"],[20,"missing-corner-r2"],[22,"sweat-reflex-r2"]);
expectedCases.push([6,"feedforward-time-window"],[13,"cerebellar-network-published"],[14,"parallel-sensory-routes-simulation"],[21,"published-auditory-dissociation"],[21,"flavor-without-aroma-r1"],[21,"vestibular-caloric-conversion-published"],[23,"remember-to-press-simulation-r1"],[24,"daytime-tone-published-r1"]);
expectedCases.push([11,"reaching-without-hand-vision"],[15,"evaporation-bottleneck-batch"],[17,"fear-two-inputs-published-r1"],[20,"blindsight-route-published"]);
expectedCases.push([2,"wrist-emg-motion-check"],[12,"caudate-hemichorea-published"],[18,"face-identity-published-r1"],[25,"cursor-aftereffect-batch"]);
expectedCases.push([5,"quantal-output-or-response"],[16,"vmfrontal-knowledge-action-published"],[19,"touch-temperature-published-r1"],[23,"paired-cue-interference-r19"]);
expectedCases.push([1,"median-pattern-cortical-published"]);
expectedCases.push([3,"potassium-return-to-baseline"],[7,"adie-separate-reflex-arcs-published"],[8,"crossed-cervical-published-r1"],[24,"two-sleep-pressures-r21"]);
expectedCases.push([4,"sodium-reversal-not-rest"],[9,"posterior-sensory-infarct-r22"],[13,"reach-braking-dysmetria-r22"],[22,"afferent-pressure-coupling-published"]);
expectedCases.push([6, "same-inputs-different-branches"],[10, "brainstem-output-after-trauma-r23"],[14, "thalamic-facial-sensory-published"],[25, "sequence-transfer-r23"]);
expectedCases.push([2, "averages-and-event-timing"],[11, "walk-tone-priority-r24"],[12, "gaze-neck-coupling-published"],[18, "letter-word-dissociation-r24"]);
expectedCases.push([15, "same-reading-different-tonicity"],[16, "effort-points-choice-r25"],[17, "emotional-memory-delay-published"],[19, "pain-response-dissociation-r25"]);
expectedCases.push([1, "before-and-after-muscle-onset"],[5, "same-input-receptor-r26"],[7, "startle-emg-sequence-r26"],[20, "visual-motion-selectivity-published"]);
expectedCases.push([2, "sampling-frequency-fold"],[3, "same-myelin-different-energy"],[4, "same-pulse-different-recovery"],[6, "brake-on-brake-r27"],[9, "afferent-gate-r27"],[10, "gaze-versus-convergence-r27"],[14, "thalamic-semantic-selection-published"],[22, "upright-pulse-wave-r27"],[23, "medial-temporal-new-events-published"],[24, "sleepiness-and-vigilance"]);
expectedCases.push([1, "two-force-readouts"],[2, "two-frequencies-one-window"],[3, "which-contacts-remain"],[4, "ramp-threshold-r28"],[5, "rectifying-junction-r28"],[6, "noise-and-detection-r28"],[7, "blink-timing-r28"],[8, "face-body-same-side-r28"],[9, "load-hip-rhythm-r28"],[10, "state-breathing-drive-r28"],[11, "gaze-throw-recalibration-r28"],[12, "cue-start-freeze-model-r28"],[13, "vestibular-gain-memory"],[14, "thalamic-spindle-loop"],[15, "circadian-phase-marker"],[16, "probabilistic-reversal"],[17, "eye-sampling"],[18, "auditory-change-control"],[19, "two-taps-hand-position-r28"],[25, "speed-accuracy-curve-r28"]);
expectedCases.push([1, "same-distance-different-targets"],[2, "two-channels-shared-source"],[3, "cargo-on-two-tracks"],[4, "same-height-different-width"],[5, "residual-calcium-r29"],[8, "touch-without-vision-r29"],[11, "two-hands-one-task-r29"],[12, "hand-task-contrast-r29"],[13, "pause-interval-timing-r29"],[15, "stalk-axis-pairs-r29"],[16, "specific-reward-revaluation-r29"],[17, "context-renewal-model-r29"],[18, "object-width-two-actions-r29"],[19, "tactile-extinction-pair-r29"],[20, "two-temporal-fields"],[21, "spoken-written-dissociation"],[22, "pupil-two-timescales"],[23, "verbal-span-dissociation"],[24, "rem-tone-timing"],[25, "practice-order"]);
expectedCases.push([1, "matched-background-reflex-r30"],[6, "sustained-input-spike-adaptation-r30"],[7, "elbow-signal-r30"],[8, "opposed-axon-fronts"],[9, "recurrent-motor-brake-r30"],[10, "tongue-medulla-contrast-r30"],[14, "thalamic-upright-balance-r30"],[20, "retinal-border-contrast"],[21, "sound-pressure-window"],[22, "respiratory-spectrum"]);
expectedCases.push([1, "two-signals-one-response"],[2, "same-wave-different-background"],[3, "three-sites-one-spike"],[4, "between-two-fast-peaks"],[5, "two-transmitter-windows-r31"],[6, "edge-with-neighbors-r31"],[7, "same-input-new-site-r31"],[8, "shoulder-sensory-map-r31"],[9, "hands-without-sensory-loss-r31"],[11, "grip-force-timing-r31"],[12, "task-dependent-gait-r31"],[13, "eye-trace-position-r31"],[15, "thirst-and-avp-r31"],[16, "scene-binding"],[17, "social-rating-input"],[18, "handwriting-output"],[19, "forearm-sensory-profile"],[23, "life-facts-and-episodes"],[24, "local-slow-wave"],[25, "size-weight-recalibration"]);
expectedCases.push([10, "paired-rhythmic-findings-r32"],[11, "posture-before-arm"],[12, "mirror-movement-selection-r32"],[13, "split-belt-reactive-predictive-r32"],[14, "thalamic-memory-formats-r32"],[15, "hypothalamic-energy-balance-r32"],[16, "social-distance-preference-r32"],[20, "chromatic-edge"],[21, "regional-taste-map"],[22, "spinal-pressure-pulse-r32"]);
expectedCases.push([1, "before-the-dot"],[2, "four-quiet-intervals"],[3, "sections-from-two-fibres"],[4, "a-bend-in-the-line"],[5, "two-sites-after-one-release-r33"],[6, "scale-three-inputs-r33"],[7, "response-after-repetition-r33"],[8, "two-small-sensory-areas-r33"],[9, "brief-shoulder-jerks-r33"],[10, "rightward-standing-r33"],[11, "grasp-without-transport-r33"],[12, "reward-expectation-trace-r33"],[13, "speech-timing-isolated-r33"],[14, "thalamic-wake-episodes-r33"],[17, "second-word-window"],[18, "two-hands-praxis"],[19, "brush-surround-response"],[23, "word-ink-conflict"],[24, "rem-coded-reply"],[25, "directional-stiffness"]);
expectedCases.push([15, "spontaneous-temperature-episodes-r34"],[16, "recent-event-tract"],[17, "odor-taste-learning"],[18, "spoken-signal-access-r34"],[19, "texture-speed-code-r34"],[20, "hemifield-size-distortion"],[21, "elevation-cue-relearning"],[22, "gustatory-skin-output-r34"],[23, "landmark-and-heading-r34"],[24, "first-night-network-asymmetry-r34"]);
expectedCases.push([8, "side-of-weakness-r35"],[10, "facial-motion-in-context-r35"],[12, "handwriting-scale-speed-r35"],[14, "auditory-stages-r35"],[17, "cue-similarity-gradient"],[18, "exact-and-approximate-number"],[19, "weight-and-feedback-r35"],[20, "crowded-letter"],[21, "auditory-stream-order"],[25, "same-keys-new-order"]);
expectedCases.push([1, "two-hands-one-zip"],[2, "a-note-in-the-eeg"],[3, "the-toe-on-the-step"],[4, "the-bag-handle"],[5, "eyelid-through-the-day-r36"],[6, "arm-stops-moving-r36"],[7, "knee-gives-way-r36"],[12, "daily-initiative-r36"],[17, "listening-and-feeling-r36"],[19, "shape-and-object-r36"],[20, "face-presentation-r36"],[21, "odor-quality-change"],[23, "words-and-meaning-course"],[24, "night-arousal-record"],[25, "reaching-with-trunk"]);
expectedCases.push([17, "knowing-without-conditioning"],[19, "itch-with-sensory-loss"],[21, "gaze-stability-moving-head-r37"],[24, "awake-before-moving"],[25, "phantom-motion-feedback-r37"]);
expectedCases.push([17, "laugh-without-joy-r38"]);
expectedCases.push([1, "the-unmoved-sleeve"],[2, "the-repeating-mark"],[3, "both-boots"],[4, "warm-feet-burning-r39"],[5, "weakness-and-dry-mouth-r39"],[6, "stiffness-and-sudden-spasms-r39"],[7, "jaw-and-blink-r39"],[8, "the-faded-red-sign"],[9, "reflexes-across-days-r39"],[10, "mouth-and-jaw-change-r39"],[11, "gesture-command-copy-r39"],[12, "tremor-with-position-r39"],[13, "axial-limb-exam"],[14, "thalamic-formed-images"],[15, "cortisol-signal-pair"],[16, "oral-exploration-after-illness"],[22, "one-sided-heat-response"],[23, "numbers-across-codes"],[24, "rem-breathing-effort"],[25, "braille-cortical-recruitment-r39"]);
expectedCases.push([1, "objects-on-the-desk"],[2, "two-spells-one-chart"],[3, "burning-through-the-socks"],[4, "weakness-in-episodes-r40"],[5, "weakness-since-childhood-r40"],[6, "left-leg-jerks-r40"],[7, "ankle-rhythm-record-r40"],[9, "breathing-output-cervical-r40"],[11, "hand-when-addressed-r40"],[13, "gait-between-spells"],[15, "cycle-and-central-signals"],[16, "memory-around-a-spell"],[17, "tone-expression-gap"],[18, "scene-integration-posterior-r40"],[19, "exertional-throat-sensation-r40"],[20, "monocular-static-retinal-r40"],[21, "pitch-between-ears-r40"],[22, "meal-pressure-fall"],[23, "kanji-kana-reading"],[24, "cycling-insomnia-phase"]);
expectedCases.push([25, "reach-history-two-biases-r41"]);
expectedCases.push([1, "mirror-finger-records"],[2, "cool-fingers-nerve-test"],[3, "better-then-worse-ods"],[4, "vp42plus-m04-01"],[5, "dry-skin-normal-sample"],[6, "fingers-on-the-pen"],[7, "two-movements-of-the-foot"],[8, "foot-drop-without-clonus"],[9, "when-walking-shortens"],[10, "vp42plus-m10-01"],[11, "first-step-floor-mark"],[12, "standing-spell-fang"],[13, "eyes-open-stance"],[14, "fingertips-and-mouth"],[15, "weight-curve-after-operation"],[16, "sudden-silence-with-paraparesis"],[17, "after-the-angry-face"],[18, "voice-pitch-and-words"],[19, "vp42plus-m19-01"],[20, "seeing-after-lights-dim"]);
expectedCases.push([1, "speech-effort-writing-spared"],[2, "before-the-jerk"],[3, "many-sites-after-fever"],[4, "vp42plus-m04-02"],[5, "speech-and-mouth-movements"],[6, "paused-at-the-screen"],[7, "the-return-of-the-heel"],[9, "balance-with-eyes-closed"],[10, "vp42plus-m10-02"],[11, "the-pen-hand-spasms"],[12, "upward-gaze-after-med-change"],[13, "past-the-next-word"],[14, "missed-one-side"],[15, "normal-tsh-low-thyroxine"],[16, "her-face-without-familiarity"],[21, "muffled-school-day"],[22, "bladder-pressure-and-sacral-roots"],[23, "the-dog-and-the-boy"],[24, "vp42plus-m24-01"],[25, "vp42plus-m25-01"]);
expectedCases.push([1, "breathless-after-shoulder-pain"],[2, "two-bright-mri-spots"],[3, "hiccups-with-a-medullary-lesion"],[4, "vp42plus-m04-03"],[5, "startled-by-a-small-noise"],[6, "drifting-bright-edge"],[7, "which-eye-receives-light"],[9, "one-shoulder-sensory-map"],[17, "the-expression-and-the-noise"],[19, "vp42plus-m19-02"],[22, "dry-feet-in-a-warm-room"],[23, "paper-and-keyboard"],[24, "vp42plus-m24-02"],[25, "vp42plus-m25-02"]);
expectedCases.push([1, "sound-before-the-cortex"],[2, "signal-along-three-levels"],[3, "mood-and-white-matter-course"],[4, "vp42plus-m04-04"],[5, "tremor-after-med-change"],[6, "foot-flexors-overlap"],[7, "cough-on-cue"],[9, "early-normal-spine-image"],[11, "the-other-thumb-follows"],[13, "following-the-moving-dot"],[14, "cold-cloth-after-stroke"],[15, "no-thirst-with-water-loss"],[16, "when-a-familiar-sign-triggers-urge"],[17, "face-beside-a-house"],[22, "several-autonomic-systems-at-once"],[23, "the-word-for-a-pear"],[24, "vp42plus-m24-03"],[25, "vp42plus-m25-03"]);
expectedCases.push([1, "unsteady-after-gastrectomy"],[2, "sharp-print-late-response"],[3, "falls-and-swallowing-in-one-family"],[4, "vp42plus-m04-05"],[5, "repeated-questions-and-temporal-signal"],[6, "urge-before-the-movement"],[7, "eye-and-neck-responses"],[11, "starts-well-cannot-hold"],[13, "aim-before-and-after"],[15, "sleep-breathing-and-weight"],[16, "many-projects-after-one-invitation"],[17, "fear-in-a-posture"],[24, "vp42plus-m24-04"],[25, "vp42plus-m25-04"]);
expectedCases.push([2, "one-tone-different"],[3, "field-loss-changes-sides"],[4, "vp42plus-m04-06"],[5, "not-sleepy-after-late-coffee"],[6, "dropped-cup-at-breakfast"],[15, "water-kept-after-surgery"],[16, "new-details-old-gaps"],[17, "fear-on-the-recording"],[25, "vp42plus-m25-05"]);
expectedCases.push([2, "the-two-hand-maps"],[4, "vp42plus-m04-07"],[5, "new-unplanned-purchases"],[6, "speech-and-face-changed"],[16, "enjoys-the-song-when-it-starts"],[17, "gaze-and-recognition"],[25, "vp42plus-m25-06"]);
expectedCases.push([6, "exercise-paired-times-control"],[22, "exercise-test-movement-artifact"]);
expectedCases.push([20, "exercise-display-contrast-calibration"],[24, "exercise-sleep-log-clock-and-motion"]);
const caseKey=([id,caseId])=>id+"/"+caseId;
if(cases.length!==expectedCases.length||new Set(cases.map(caseKey)).size!==cases.length||
    !expectedCases.every(entry=>cases.some(actual=>caseKey(actual)===caseKey(entry)))) {
  fail("case registry count or IDs differ from the expected manifest");
}
for(const [id,caseId] of cases)for(const language of ["RU","EN","KZ"]){
  const scenario=getVirtualPatientScenario(id,language,caseId);
  const reference=getVirtualPatientScenario(id,"RU",caseId);
  if(!listVirtualPatientCases(id,language).some(c=>c.id===caseId)) fail("missing listed case: "+id+"/"+language+"/"+caseId);
  if(JSON.stringify(scenario?.stages.map(s=>[s.id,s.correctOption,s.options.map(o=>o.id)]))!==JSON.stringify(reference?.stages.map(s=>[s.id,s.correctOption,s.options.map(o=>o.id)]))) fail("localized case changed decision identity: "+id+"/"+language+"/"+caseId);
  if(scenario?.stages.length!==6){fail("6 stages missing: "+id+"/"+language);continue;}
  for(const stage of scenario.stages){
    patientStages++;
    if(stage.options.length!==3||new Set(stage.options.map(o=>o.text)).size!==3||!stage.options[stage.correctOption])fail("invalid stage decisions: "+id+"/"+language+"/"+stage.id);
    if(id>1 || caseId!=="original"){
      leakChecks++;
      if(stage.options.some(option=>stage.task.includes(option.text)))fail("stage prompt repeats keyed alternatives: "+id+"/"+language+"/"+stage.id);
    }
  }
}
patientStages===expectedCases.length*18&&leakChecks===(expectedCases.length-1)*18
  ? pass(`${patientStages} localized stages have three choices; ${leakChecks} active unified patient prompts do not repeat the options`)
  : fail("wrong localized patient-stage count");

// Both new M21 cases must retain independent branches and scientific provenance.
for (const [caseId,kind,source] of [
  ["flavor-without-aroma-r1", "simulation", "https://pubmed.ncbi.nlm.nih.gov/16102541/"],
  ["vestibular-caloric-conversion-published", "published-case", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4960214/"],
]) for (const language of ["RU","EN","KZ"]) {
  const scenario=getVirtualPatientScenario(21,language,caseId);
  const provenance=scenario?.provenance;
  if (provenance?.kind!==kind || !provenance.citations.some(item=>item.href===source) ||
      (kind==="published-case" ? provenance.documented.length<6 : provenance.documented.length!==0)) {
    fail("M21 provenance incomplete: "+caseId+"/"+language);
  }
  const mechanisms=scenario?.stages.map(step=>step.mechanism) ?? [];
  if (new Set(mechanisms).size!==6 || mechanisms.some(x=>x.length<40) ||
      scenario?.stages.some(step=>["response","feedback"].some(field=>
        new Set(step.options.map(option=>option[field])).size!==3 ||
        step.options.some(option=>!option[field]?.trim())))) {
    fail("M21 case needs distinct evidence, corrections and mechanisms: "+caseId+"/"+language);
  }
}

const {batchPatientMedia}=load("content/virtual-patient-batch-media.ts");
for (const [caseId,asset] of Object.entries(batchPatientMedia)) {
  for (const [language,code] of [["RU","ru"],["EN","en"],["KZ","kk"]]) {
    const data=getVirtualPatientScenario(asset.moduleId,language,caseId);
    const expectedKind=asset.expectedKind ?? ([1,7,8,9,10,12,14,16,17,18,19,20,22].includes(asset.moduleId) ? "published-case" : "simulation");
    if (!data?.stages.some(s=>s.id===asset.stageId) || data?.provenance?.kind!==expectedKind ||
         !(data?.provenance?.citations.length>0) ||
         data?.stages.some(step=>["response","feedback"].some(field=>
          new Set(step.options.map(option=>option[field])).size!==3))) {
      fail("invalid batch patient/branch/provenance mapping: "+caseId+"/"+language);
    }
    const stem="public/media/patients/"+asset.file+"-"+code;
    if (asset.intro) {
      const intro="public/media/patients/"+asset.file+"-intro-"+code;
      const captionText=fs.existsSync(path.join(root,intro+".vtt")) ? read(intro+".vtt") : "";
      const openingText=asset.intro[language] || "";
      const cues=captionText.split(/\r?\n\r?\n/).slice(1).map(block=>block.split(/\r?\n/).slice(1).join(" ").trim());
      const turns=openingText.split("\n");
      const validCaptions=asset.burnedCaptions
        ? captionText.startsWith("WEBVTT") && turns.length===4 && cues.length===4 && turns.every((turn,index)=>turn===cues[index])
        : Boolean(openingText) && captionText.includes(openingText.slice(0,25));
      if (!fs.existsSync(path.join(root,"public/media/patients/"+asset.file+"-intro-poster.webp")) || !fs.existsSync(path.join(root,intro+".mp4")) || !validCaptions) {
        fail("missing localized neutral opening clip: "+caseId+"/"+language);
      }
    }

    if (!fs.existsSync(path.join(root,stem+".mp4")) || fs.statSync(path.join(root,stem+".mp4")).size<1000 ||
         !fs.existsSync(path.join(root,stem+".vtt")) || !read(stem+".vtt").startsWith("WEBVTT") ||
         !fs.existsSync(path.join(root,"public/media/patients/"+asset.file+"-excerpt-"+code+".mp4")) ||
         !fs.existsSync(path.join(root,"public/media/patients/"+asset.file+"-excerpt-"+code+".vtt")) ||
         (asset.values && (!asset.max || asset.copy[language].rows.length!==asset.values.length || asset.values.some(x=>x<0||x>asset.max)))) {
      fail("batch patient media missing or invalid: "+caseId+"/"+language);
    }
  }
}

const examSignals = [
  ["shuffled(q.options)", "Exam Center shuffles answer positions"],
  ["Math.min(100", "Exam Center caps and reports a 0–100 result"],
  ["if(finished) return", "final submission switches to a locked result view"],
  ["analysis.map", "result analysis is rendered"],
];
for (const [signal, message] of examSignals) {
  exam.includes(signal) ? pass(message) : fail(message);
}

assessment.includes("const offset=(topic.id+optionSetIndex++)%options.length")
  ? pass("module tests vary the visual position of the correct answer deterministically")
  : fail("module tests still expose a fixed correct-answer position");

for (const [language, source] of moduleOnePractice) {
  const numberedActivities = [...source.matchAll(/title:\s*"(\d+)\./g)].map(match => Number(match[1]));
  const expected = Array.from({ length: 13 }, (_, index) => index + 1);
  JSON.stringify(numberedActivities) === JSON.stringify(expected)
    ? pass(`Module 1 Practice ${language} has the same 13-step progression`)
    : fail(`Module 1 Practice ${language} activity numbers are ${numberedActivities.join(", ")}`);
  source.includes('type: "visual-materials"')
    ? pass(`Module 1 Practice ${language} provides a drawing tool for synthesis`)
    : fail(`Module 1 Practice ${language} asks for synthesis without visual materials`);
}

const repeatedPathwayActions = [
  "Построить цепочку «рецептор → афферентный путь",
  "Construct the receptor → afferent pathway",
  "«Рецептор → афференттік жол",
];
repeatedPathwayActions.every(copy => !moduleOneStudy.includes(copy))
  ? pass("Module 1 Objectives use prediction rather than repeating the Practice sequence task")
  : fail("Module 1 Objectives still repeat the Practice sequence task");
moduleOneStudy.includes('outcomes: goals.map') && foundation.includes('outcomes: outcomeTitles.map')
  ? pass("all Objectives use learning outcomes rather than exercise cards")
  : fail("an Objectives source still uses the old exercise-card model");
studyRenderer.includes('<nav className={styles.objectiveNavigation}') && studyRenderer.includes('lesson.navigation.links.map')
  ? pass("Objectives render one shared navigation block after the outcomes")
  : fail("Objectives shared navigation block is missing");
studyRenderer.includes('className={styles.pathwayArrow} aria-hidden="true"') && studyRenderer.includes("lesson.navigation.pathwayLabel")
  ? pass("Objectives pathway uses localized labels and non-interactive decorative arrows")
  : fail("Objectives recommended pathway or decorative arrows are missing");
!studyRenderer.slice(studyRenderer.indexOf("function Objectives"), studyRenderer.indexOf("function Pretest")).includes("outcome.links")
  ? pass("individual learning outcomes do not render repeated navigation links")
  : fail("individual learning outcomes still render navigation links");

const testFunction = assessment.slice(assessment.indexOf("export function createFoundationTest"));
!testFunction.includes("clinicalVignettes[topic.id]")
  ? pass("foundation Tests use a transfer perturbation rather than the Cases vignette")
  : fail("foundation Tests still repeat the Cases vignette");
foundation.includes("define each and give an example")
  ? pass("foundation Practice comparison differs from the Review Question recall prompt")
  : fail("foundation Practice still repeats the Review Question prompt");
const createExamBank = examBank.slice(examBank.indexOf("export function createExamBank"));
const examPromptBlock = createExamBank.slice(createExamBank.indexOf("const prompts=["), createExamBank.indexOf("const conciseMechanism"));
const copiedSectionPrompts = [
  "topic.question[lang]",
  "clinicalVignettes[topic.id]",
  "topic.task[lang]",
  "topic.interpretation[lang]\n  ];",
];
copiedSectionPrompts.every(signal => !examPromptBlock.includes(signal))
  ? pass("Exam Center does not reuse Theory, Practice, Cases, or Review prompts")
  : fail("Exam Center still reuses a section prompt");

// Exact long-copy repeats are useful regression candidates. Repeated interface
// labels and deliberate remediation instructions are reported, not failed.
const educationalSources = [
  ["foundation", foundation],
  ["assessment", assessment],
  ["virtual-patients", patients],
  ["exam-bank", read("content/exam-bank.ts")],
];
const occurrences = new Map();
for (const [name, source] of educationalSources) {
  for (const match of source.matchAll(/(["'`])([^\r\n]{40,}?)\1/g)) {
    const value = match[2].replace(/\\[nrt]/g, " ").replace(/\s+/g, " ").trim();
    if (!occurrences.has(value)) occurrences.set(value, []);
    occurrences.get(value).push(name);
  }
}
const duplicateGroups = [...occurrences.entries()].filter(([,items]) => items.length > 1);
console.log(`INFO: ${duplicateGroups.length} exact long-copy duplicate groups (including deliberate feedback/remediation copy)`);
for (const [copy, sources] of duplicateGroups) {
  console.log(`INFO: duplicate in ${sources.join(", ")}: ${copy.slice(0, 140)}`);
}
const crossSourceDuplicates=duplicateGroups.filter(([,sources])=>new Set(sources).size>1);
crossSourceDuplicates.length===0
  ? pass("no exact long-copy task is duplicated across educational source groups")
  : fail(`${crossSourceDuplicates.length} exact long-copy groups cross educational source boundaries`);

if (!process.exitCode) console.log("Course audit completed successfully.");
