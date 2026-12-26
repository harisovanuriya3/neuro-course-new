import type { ExamQuestion } from "../components/ExamCenter";

export function objectiveExamResult(
  version: ExamQuestion[],
  answers: Record<string,string>,
  written: Record<string,string>,
  sequences: Record<string,string[]>,
) {
  let objective=0,correct=0,pending=0;
  const grouped=new Map<number,{id:number;title:string;correct:number;total:number}>();
  for(const question of version){
    if(question.responseType==="written"){
      if(written[question.id]?.trim())pending++;
      continue;
    }
    const order=question.correctOrder;
    const submitted=sequences[question.id]??[];
    const isCorrect=question.responseType==="sequence"
      ? Boolean(order?.length&&order.length===submitted.length&&order.every((id,i)=>submitted[i]===id))
      : Boolean(question.correctAnswer&&answers[question.id]===question.correctAnswer);
    objective++;
    if(isCorrect)correct++;
    const row=grouped.get(question.moduleId)??{id:question.moduleId,title:question.moduleTitle,correct:0,total:0};
    row.total++;
    if(isCorrect)row.correct++;
    grouped.set(question.moduleId,row);
  }
  const pct=(right:number,total:number)=>Math.min(100,Math.round(100*right/total));
  return {objective,correct,percent:objective?pct(correct,objective):null,pending,blocks:[...grouped.values()].map(row=>({...row,pct:pct(row.correct,row.total)})).sort((a,b)=>a.pct-b.pct||a.id-b.id)};
}
