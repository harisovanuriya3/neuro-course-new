import { patientAnswerTextStatus } from "./patientAnswerText";

export type UnifiedPatientState = { current: number; unlocked: number; selected: (number | null)[]; notes: string[]; committed: boolean[] };
const stageCount = 6;
export function emptyUnifiedPatient(): UnifiedPatientState {
  return { current: 0, unlocked: 0, selected: Array(stageCount).fill(null), notes: Array(stageCount).fill(""), committed: Array(stageCount).fill(false) };
}
export function restoreUnifiedPatient(raw: string | null): UnifiedPatientState {
  try {
    const parsed = JSON.parse(raw ?? "null");
    if (!parsed || !Array.isArray(parsed.selected) || !Array.isArray(parsed.notes)) return emptyUnifiedPatient();
    const selected = Array.from({ length: stageCount }, (_, index) => Number.isInteger(parsed.selected[index]) && parsed.selected[index] >= 0 && parsed.selected[index] <= 2 ? parsed.selected[index] as number : null);
    const notes = Array.from({ length: stageCount }, (_, index) => typeof parsed.notes[index] === "string" ? parsed.notes[index].slice(0, 5000) as string : "");
    const explicit = Array.isArray(parsed.committed);
    const committed = Array.from({ length: stageCount }, (_, index) => selected[index] !== null && (explicit ? (parsed.committed[index] === true && Boolean(notes[index].trim())) : notes[index].trim().length >= 12));
    const firstIncomplete = committed.indexOf(false);
    const available = firstIncomplete < 0 ? stageCount - 1 : firstIncomplete;
    for(let i=available+1;i<stageCount;i++){selected[i]=null;notes[i]="";committed[i]=false;}
    const unlocked = Math.min(available, Number.isInteger(parsed.unlocked) ? Math.max(0, parsed.unlocked) : 0);
    const current = Math.min(unlocked, Number.isInteger(parsed.current) ? Math.max(0, parsed.current) : 0);
    return { current, unlocked, selected, notes, committed };
  } catch { return emptyUnifiedPatient(); }
}
export function commitUnifiedStage(state: UnifiedPatientState): UnifiedPatientState {
  const stage = state.current;
  if (state.committed[stage] || state.selected[stage] === null || patientAnswerTextStatus(state.notes[stage]) !== "ready") return state;
  return {...state, committed: state.committed.map((item,index) => index === stage || item)};
}
export function advanceUnifiedStage(state: UnifiedPatientState): UnifiedPatientState {
  if (!state.committed[state.current] || state.current >= stageCount - 1) return state;
  const current = state.current + 1;
  return {...state, current, unlocked: Math.max(state.unlocked,current)};
}
export function retryUnifiedStage(state: UnifiedPatientState): UnifiedPatientState {
  if (!state.committed[state.current]) return state;
  return {...state, unlocked: state.current,
    selected: state.selected.map((item,index) => index < state.current ? item : null),
    notes: state.notes.map((item,index) => index < state.current ? item : ""),
    committed: state.committed.map((item,index) => index < state.current && item),
  };
}
