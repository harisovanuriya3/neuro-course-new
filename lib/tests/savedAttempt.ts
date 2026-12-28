import type { BranchingTest } from "../../content/tests";
import type { Attempt, TestState } from "./engine";
export const browserLegacyRevision="browser-legacy";

export function testRevisionStorage(moduleId:number,language:string,revision:string) {
 return revision===browserLegacyRevision ? `neuro-course:test:${moduleId}:${language}:${moduleId===1?"v1":"v2"}` : `neuro-course:test:${moduleId}:${language}:bank:${revision}`;
}
function matchesAttempt(value:unknown,bank:BranchingTest):value is Attempt {
 if(!value||typeof value!=="object")return false;
 const a=value as Attempt,n=Object.hasOwn(bank.nodes,a.nodeId)?bank.nodes[a.nodeId]:null;
 return !!n&&n.type==="question"&&a.competency===n.competency&&a.level===n.level&&typeof a.correct==="boolean"&&n.options.some(o=>o.id===a.answer);
}
export function readTestAttempt(bank:BranchingTest,raw:string|null):TestState|null{
 try{
  const s=JSON.parse(raw||"null") as TestState|null;
  if(!s||typeof s!=="object")return null;
  if(!Array.isArray(s.attempts)||!Array.isArray(s.history)||!Array.isArray(s.retryAttempts))return null;
  if(!s.attempts.every(a=>matchesAttempt(a,bank))||!s.retryAttempts.every(a=>matchesAttempt(a,bank)))return null;
  if(!s.history.every(event=>event&&(event.type==="answer"?matchesAttempt(event.attempt,bank):event.type==="review"&&Object.hasOwn(bank.competencies,event.competency)&&Object.hasOwn(bank.nodes,event.nodeId))))return null;
  if(s.retryIds!==null&&(!Array.isArray(s.retryIds)||!s.retryIds.every(id=>Object.hasOwn(bank.nodes,id)&&bank.nodes[id].type==="question")))return null;
  if(s.phase==="results")return s.current==="end"?s:null;
  if(!Object.hasOwn(bank.nodes,s.current))return null;
  const n=bank.nodes[s.current];
  if(s.phase==="remediation")return n.type==="remediation"?s:null;
  if(n.type!=="question"||(s.phase!=="question"&&s.phase!=="feedback"))return null;
  const attempts=s.retryIds===null?s.attempts:s.retryAttempts;
  if(s.phase==="feedback"&&attempts.at(-1)?.nodeId!==s.current)return null;
  return {...s,selected:n.options.some(o=>o.id===s.selected)?s.selected:null};
 }catch{return null;}
}
export function historicalMainTotal(state:TestState,bank?:BranchingTest) {
 if(state.phase!=="results"&&state.retryIds===null)return null;
 // If the available exact graph recognizes the terminal edge, its original
 // denominator applies even if a historical branch ended prematurely.
 const tail=state.history.at(-1);
 if(bank&&tail){
   const node=bank.nodes[tail.type==="answer"?tail.attempt.nodeId:tail.nodeId];
   const target=node?.type==="remediation"?node.next:node?.type==="question"&&tail.type==="answer"?(tail.attempt.correct?node.onCorrect:node.onIncorrect):null;
   if(target==="end")return bank.mainIds.length;
 }
 const seen=new Set(state.attempts.filter(a=>a.level==="main").map(a=>a.nodeId));
 return seen.size||null;
}
export function isMeaningfulTestAttempt(state:TestState|null) {
 return !!state&&(state.attempts.length>0||state.selected!==null||state.phase==="results"||state.history.length>0);
}
