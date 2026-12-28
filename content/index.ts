import { applyModuleOneCentresPrimer } from "./course-foundation/module-one-centres-primer";
import { revisedReadingSources } from "./course-foundation/revised-reading-sources";
import { applyAuditedSpinalQuestions } from "./course-foundation/audited-spinal";
import { fillSituationalCases } from "./course-foundation/case-gap-revisions";
import { repairExplainedRoutes } from "./course-foundation/repair-explained-routes";
import { addExplainedRevision,hasExplainedRevision } from "./course-foundation/explained-m1-m2";
import { applyVisualExplainedRevision } from "./course-foundation/module-twenty-explained-revision";
import { applyR14InjuryRecoveryGlossary } from "./author-review/module-25-glossary-r14";
import { applyR14SleepGlossary } from "./author-review/module-24-glossary-r14";
import { applyR14LearningMemoryGlossary } from "./author-review/module-23-glossary-r14";
import { applyR14AutonomicGlossary } from "./author-review/module-22-glossary-r14";
import { applyR14SomatosensoryGlossary } from "./author-review/module-19-glossary-r14";
import { applyR14VisionGlossary } from "./author-review/module-20-glossary-r14";
import { applyR14SpecialSensesGlossary } from "./author-review/module-21-glossary-r14";
import { applyR13LimbicGlossary } from "./author-review/module-16-glossary-r13";
import { applyR13AmygdalaGlossary } from "./author-review/module-17-glossary-r13";
import { applyR13CortexGlossary } from "./author-review/module-18-glossary-r13";
import { applyR12OsmoticUnits } from "./author-review/m15-osmotic-units-r12";
import { applyR12HypothalamusGlossary } from "./author-review/module-15-glossary-r12";
import { applyR12CerebellumGlossary } from "./author-review/module-13-glossary-r12";
import { applyR12ThalamusGlossary } from "./author-review/module-14-glossary-r12";
import { applyR11SpinalGlossary } from "./author-review/module-9-glossary-r11";
import { applyR11BrainstemGlossary } from "./author-review/module-10-glossary-r11";
import { applyR11MotorControlGlossary } from "./author-review/module-11-glossary-r11";
import { applyR11BasalGangliaGlossary } from "./author-review/module-12-glossary-r11";
import { applyR10PathwaysGlossary } from "./author-review/module-8-glossary-r10";
import { applyR10ReflexGlossary } from "./author-review/module-7-glossary-r10";
import { applyR9IntegrationGlossary } from "./author-review/module-6-glossary-r9";
import { extendAuthorContent } from "./author-review";
import { applyR3NeuroTerms } from "./science-audit/r3-neuro-terms";
import { applyR5Language } from "./proofreading/r5-language";
import { applyR6Theory } from "./proofreading/r6-theory";
import { applyR7Assessments } from "./proofreading/r7-assessments";
import { applyR8ReleaseErrata, needsR8Glossary } from "./proofreading/r8-release-errata";
import type { Language, LocalizedLesson, Section } from "./types";
import RU from "./modules/1/theory/ru";
import KZ from "./modules/1/theory/kz";
import EN from "./modules/1/theory/en";
import membraneTheoryRU from "./modules/4/theory/ru";
import membraneTheoryKZ from "./modules/4/theory/kz";
import membraneTheoryEN from "./modules/4/theory/en";
import synapseTheoryRU from "./modules/5/theory/ru";
import synapseTheoryKZ from "./modules/5/theory/kz";
import synapseTheoryEN from "./modules/5/theory/en";
import integrationTheoryRU from "./modules/6/theory/ru";
import integrationTheoryKZ from "./modules/6/theory/kz";
import integrationTheoryEN from "./modules/6/theory/en";
import practiceRU from "./modules/1/practice/ru";
import practiceKZ from "./modules/1/practice/kz";
import practiceEN from "./modules/1/practice/en";
import casesRU from "./modules/1/cases/ru";
import casesKZ from "./modules/1/cases/kz";
import casesEN from "./modules/1/cases/en";
import testsRUBase from "./modules/1/tests/ru";
import testsKZBase from "./modules/1/tests/kz";
import testsENBase from "./modules/1/tests/en";
import { validateTest } from "../lib/tests/engine";
import { extendModule1Test } from "./modules/1/tests/extend";
import { createStudyLessons } from "./modules/1/study";
import { createInteractiveLesson } from "./modules/1/interactive";
import { createMediaLesson } from "./modules/1/media";
import { foundationLessons } from "./course-foundation";

const testsRU = extendModule1Test(testsRUBase, "RU");
const testsKZ = extendModule1Test(testsKZBase, "KZ");
const testsEN = extendModule1Test(testsENBase, "EN");

const studyRU = createStudyLessons("RU");
const studyKZ = createStudyLessons("KZ");
const studyEN = createStudyLessons("EN");
const studyLessons = Object.fromEntries(
  (Object.keys(studyRU) as (keyof typeof studyRU)[]).map(section => [section, {
    RU: studyRU[section], KZ: studyKZ[section], EN: studyEN[section],
  }])
);

[testsRU, testsKZ, testsEN].forEach(validateTest);

// Register each new module/section here; routes and rendering stay unchanged.
const lessons: Partial<Record<number, Partial<Record<Section, LocalizedLesson>>>> = {
  ...foundationLessons,
  1: {
    ...studyLessons,
    media: { RU: createMediaLesson("RU"), EN: createMediaLesson("EN"), KZ: createMediaLesson("KZ") },
    interactive: { RU: createInteractiveLesson("RU"), EN: createInteractiveLesson("EN"), KZ: createInteractiveLesson("KZ") },
    theory: {
      RU: { ...RU, kind: "theory" },
      KZ: { ...KZ, kind: "theory" },
      EN: { ...EN, kind: "theory" },
    },
    practice: { RU: practiceRU, KZ: practiceKZ, EN: practiceEN },
    cases: { RU: casesRU, KZ: casesKZ, EN: casesEN },
    tests: { RU: testsRU, KZ: testsKZ, EN: testsEN },
  },
  4: {
    ...foundationLessons[4],
    theory: {
      RU: { ...membraneTheoryRU, kind: "theory" },
      KZ: { ...membraneTheoryKZ, kind: "theory" },
      EN: { ...membraneTheoryEN, kind: "theory" },
    },
  },
  5: {
    ...foundationLessons[5],
    theory: {
      RU: { ...synapseTheoryRU, kind: "theory" },
      KZ: { ...synapseTheoryKZ, kind: "theory" },
      EN: { ...synapseTheoryEN, kind: "theory" },
    },
  },
  6: {
    ...foundationLessons[6],
    theory: {
      RU: { ...integrationTheoryRU, kind: "theory" },
      KZ: { ...integrationTheoryKZ, kind: "theory" },
      EN: { ...integrationTheoryEN, kind: "theory" },
    },
  },
};

export function getLessonBeforeR3(moduleId: number, section: Section, language: Language) {
  return extendAuthorContent(moduleId, language, lessons[moduleId]?.[section]?.[language]);
}

export function getLessonBeforeR5(moduleId: number, section: Section, language: Language) {
  const lesson = getLessonBeforeR3(moduleId, section, language);
  if (section !== "theory" && section !== "glossary" && !(moduleId === 25 && section === "questions")) return lesson;
  const originalGlossary = section === "glossary" ? lesson : getLessonBeforeR3(moduleId, "glossary", language);
  return applyR3NeuroTerms(moduleId, language, lesson, originalGlossary?.kind === "glossary" ? originalGlossary : undefined);
}

export function getLessonBeforeR6(moduleId: number, section: Section, language: Language) {
  const lesson = getLessonBeforeR5(moduleId, section, language);
  const russianM4 = moduleId === 4 && section === "tests" && language !== "EN"
    ? getLessonBeforeR5(4, "tests", "KZ") : undefined;
  return applyR5Language(moduleId, section, language, lesson, russianM4?.kind === "tests" ? russianM4 : undefined);
}

export function getLessonBeforeR7(moduleId: number, section: Section, language: Language) {
  return applyR6Theory(moduleId, language, getLessonBeforeR6(moduleId, section, language));
}

export function getLessonBeforeR8(moduleId: number, section: Section, language: Language) {
  return applyR7Assessments(moduleId, language, getLessonBeforeR7(moduleId, section, language));
}

export function getLessonBeforeR9(moduleId: number, section: Section, language: Language) {
  const glossary = section === "tests" && needsR8Glossary(moduleId) ? getLessonBeforeR8(moduleId,"glossary",language) : undefined;
  return applyR8ReleaseErrata(moduleId,language,getLessonBeforeR8(moduleId,section,language),glossary?.kind === "glossary" ? glossary : undefined);
}

export function getLessonBeforeR10(moduleId: number, section: Section, language: Language) {
  return applyR9IntegrationGlossary(moduleId, language, getLessonBeforeR9(moduleId, section, language));
}

export function getLessonBeforeR11(moduleId: number, section: Section, language: Language) {
  const reflex = applyR10ReflexGlossary(moduleId, language, getLessonBeforeR10(moduleId, section, language));
  return applyR10PathwaysGlossary(moduleId, language, reflex);
}

export function getLessonBeforeR12(moduleId: number, section: Section, language: Language) {
  const lesson = getLessonBeforeR11(moduleId, section, language);
  switch(moduleId) {
  case 9: return applyR11SpinalGlossary(moduleId,language,lesson);
  case 10: return applyR11BrainstemGlossary(moduleId,language,lesson);
  case 11: return applyR11MotorControlGlossary(moduleId,language,lesson);
  case 12: return applyR11BasalGangliaGlossary(moduleId,language,lesson);
  default: return lesson;
  }
}

export function getLessonBeforeR13(moduleId: number, section: Section, language: Language) {
  const orig = getLessonBeforeR12(moduleId, section, language);
  switch (moduleId) {
  case 13: return applyR12CerebellumGlossary(moduleId,language,orig);
  case 14: return applyR12ThalamusGlossary(moduleId,language,orig);
  case 15: return applyR12OsmoticUnits(moduleId,language,applyR12HypothalamusGlossary(moduleId,language,orig));
  default: return orig;
  }
}

export function getLessonBeforeR14(moduleId: number, section: Section, language: Language) {
  const orig=getLessonBeforeR13(moduleId, section, language);
  if(moduleId===16)return applyR13LimbicGlossary(moduleId,language,orig);
  if(moduleId===17){
    const amy=applyR13AmygdalaGlossary(moduleId,language,orig);
    if(amy?.kind!=="glossary")return amy;
    return {...amy,terms:amy.terms.map(x=>x.id==="module-17-term-1"&&!x.target.anchor ? {...x,target:{section:"theory" as const,anchor:"amygdala-nuclei"}} : x)};
  }
  return applyR13CortexGlossary(moduleId,language,orig);
}

export function getLesson(moduleId: number, section: Section, language: Language) {
  const original = getLessonBeforeR14(moduleId, section, language);
  if (section === "references" && original?.kind === "references") return revisedReadingSources(original, moduleId, language);
  if (moduleId === 1 && section === "theory" && original?.kind === "theory") return applyModuleOneCentresPrimer(original, language);
  if(section==="cases"&&original?.kind==="cases")return fillSituationalCases(original,moduleId,language);
  if(section==="tests"&&original?.kind==="tests"){
    const active=hasExplainedRevision(moduleId)
      ? addExplainedRevision(original,language,moduleId)
      : moduleId===20 ? applyVisualExplainedRevision(original,language) : original;
    return applyAuditedSpinalQuestions(repairExplainedRoutes(active,moduleId),moduleId,language);
  }
  switch(moduleId) {
    case 19: {
      const glossary = applyR14SomatosensoryGlossary(moduleId, language, original);
      if (glossary?.kind !== "glossary") return glossary;
      const legacy: Record<string,string> = {"module-19-term-1":"cortex","module-19-term-2":"nociception"};
      return {...glossary, terms: glossary.terms.map(x=>legacy[x.id]&&!x.target.anchor ? {...x,target:{section:"theory" as const,anchor:legacy[x.id]}} : x)};
    }
    case 20: return applyR14VisionGlossary(moduleId, language, original);
    case 21: return applyR14SpecialSensesGlossary(moduleId, language, original);
    case 22: return applyR14AutonomicGlossary(moduleId, language, original);
    case 23: return applyR14LearningMemoryGlossary(moduleId, language, original);
    case 24: return assignR14LegacyAnchors(applyR14SleepGlossary(moduleId, language, original), {
      "module-24-term-1":"circadian","module-24-term-2":"homeostatic",
      "module-24-extra-term-1":"circadian","module-24-extra-term-2":"sleep-stages","module-24-extra-term-3":"rem-mechanisms",
    });
    case 25: return assignR14LegacyAnchors(applyR14InjuryRecoveryGlossary(moduleId, language, original), {
      "module-25-term-1":"homeostatic-plasticity","module-25-extra-term-1":"cerebral-homeostasis","module-25-extra-term-2":"cerebral-homeostasis",
    });
    default: return original;
  }
}

function assignR14LegacyAnchors(lesson: ReturnType<typeof getLessonBeforeR14>, anchors: Record<string, string>) {
  if (lesson?.kind !== "glossary") return lesson;
  return {...lesson, terms:lesson.terms.map(term=>anchors[term.id]&&!term.target.anchor
    ? {...term,target:{section:"theory" as const,anchor:anchors[term.id]}} : term)};
}
