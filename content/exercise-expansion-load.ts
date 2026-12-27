import type { LabExercise } from "./exercise-expansion";
const parts: Record<number, () => Promise<{default:unknown}>> = {
  1: () => import("./exercise-expansion/m01-05.json"),
  2: () => import("./exercise-expansion/m06-10.json"),
  3: () => import("./exercise-expansion/m11-15.json"),
  4: () => import("./exercise-expansion/m16-20.json"),
  5: () => import("./exercise-expansion/m21-25.json"),
};
export async function loadLabExercise(moduleId:number,id:string):Promise<LabExercise|null> {
  const load=parts[Math.ceil(moduleId / 5)];
  if (!load) return null;
  const data=(await load()).default as LabExercise[];
  return data.find(row => row.moduleId === moduleId && row.id === id) ?? null;
}
