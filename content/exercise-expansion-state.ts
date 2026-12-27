export type LabAttempt = { step: number; choices: (number | null)[]; checked: boolean[] };
export function emptyLabAttempt():LabAttempt {return {step:0,choices:[null,null],checked:[false,false]};}
function option(index:unknown):index is number {return index===0||index===1||index===2;}
export function restoreLabAttempt(raw:string|null):LabAttempt {
 if(!raw) return emptyLabAttempt();
 let v:Partial<LabAttempt>;
 try{v=JSON.parse(raw) as Partial<LabAttempt>;}catch{return emptyLabAttempt();}
 if(!v||!Array.isArray(v.choices)||!Array.isArray(v.checked)) return emptyLabAttempt();
 const inputChoices=v.choices, inputChecked=v.checked;
 const choices=[0,1].map(i=>option(inputChoices[i])?inputChoices[i]:null);
 const first=choices[0]!==null && inputChecked[0]===true;
 const second=first && choices[1]!==null && inputChecked[1]===true;
 return {step:v.step===1&&first?1:0,choices:[choices[0],first?choices[1]:null],checked:[first,second]};
}
export function selectLabChoice(v:LabAttempt,index:number):LabAttempt {
 if(!option(index)||v.checked[v.step])return v;
 return {...v,choices:v.choices.map((item,j)=>j===v.step?index:item)};
}
export function submitLabChoice(v:LabAttempt):LabAttempt {
 if(v.checked[v.step]||!option(v.choices[v.step]))return v;
 return {...v,checked:v.checked.map((item,j)=>j===v.step?true:item)};
}
export function gotoLabStage(v:LabAttempt, step:number):LabAttempt {
 if(step!==0&&(step!==1||!v.checked[0]))return v;
 return {...v,step};
}
export function labDisclosure(v:LabAttempt) {
 const selected=v.choices[v.step];
 return {feedback:v.checked[v.step]&&option(selected),summary:v.step===1&&v.checked.every(Boolean)};
}
