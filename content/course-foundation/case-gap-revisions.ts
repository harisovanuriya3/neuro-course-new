import type { Language } from "../course";
import type { CaseExercise, CasesLesson } from "../cases";
import { casesM1M8 } from "./case-gap-m1-m8";
import { casesM9M11 } from "./case-gap-m9-m11";
import { casesM12M13 } from "./case-gap-m12-m13";
import { casesM14M15 } from "./case-gap-m14-m15";

const supplemental: Partial<Record<number, Record<Language, CaseExercise[]>>> = { ...casesM1M8, ...casesM9M11, ...casesM12M13, ...casesM14M15 };

export function fillSituationalCases(lesson: CasesLesson, moduleId: number, language: Language): CasesLesson {
  const added = supplemental[moduleId]?.[language];
  if (!added?.length) return lesson;
  // Append only. Existing positions, link anchors and browser completion keys stay unchanged.
  return { ...lesson, cases: [...lesson.cases, ...added] };
}
