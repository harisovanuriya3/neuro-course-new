import type { CourseProgressData } from "./courseProgress";
type Outcome = CourseProgressData["outcomes"][string];

// The patient registry determines which stored attempts actually assess
// clinical reasoning. This read-only view does not migrate or reset records.
export function clinicalPatientEvidence(moduleId:number, outcomes:CourseProgressData["outcomes"], clinicalCaseIds:readonly string[]):Outcome[] {
 const result:Outcome[]=[];
 for(const id of new Set(clinicalCaseIds)){
  const direct=outcomes[`${moduleId}:patient-case:${id}`];
  const legacy=id==="original" ? (outcomes[`${moduleId}:virtual-patient`] ?? outcomes[`${moduleId}:criterion:clinical:virtual-patient`]) : undefined;
  const x=direct ?? legacy;
  if(x)result.push(x);
 }
 return result;
}
