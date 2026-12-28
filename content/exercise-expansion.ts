import type { Language } from "./course";
import catalog from "./exercise-expansion/catalog.json";

export type LabText = [string, string, string];
export type LabOption = { text: LabText; feedback: LabText };
export type LabStage = {
  key: string; title: LabText; data: LabText; task: LabText; mechanism: LabText;
  correct: number; options: LabOption[];
};
export type LabExercise = {
  id: string; moduleId: number; title: LabText; opening: LabText; summary: LabText; stages: LabStage[];
  visual: { stage: number; columns: LabText[]; rows: (LabText | number | string)[][] };
};
export const labText = (value: LabText, language: Language) => value[language === "RU" ? 0 : language === "EN" ? 1 : 2];
const entries = catalog as {id:string; moduleId:number; title:LabText}[];
export function listLabExercises(moduleId:number, language:Language) {
  return entries.filter(row => row.moduleId === moduleId).map(row => ({id:row.id, title:labText(row.title,language), origin:"simulation" as const}));
}
export function isLabExercise(moduleId:number,id:string) {
  return entries.some(row => row.moduleId === moduleId && row.id === id);
}
