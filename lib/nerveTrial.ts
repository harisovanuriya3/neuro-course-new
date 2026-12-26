// Existing illustrative model, not a measurement or a model of complete conduction block.
export type ConductionInput = Readonly<{ distance:number; temperature:number; diameter:number; myelin:number }>;
export type LatencyPrediction="shorter"|"longer"|"same";
const variables=["distance","temperature","diameter","myelin"] as const;
type FiberModel=Readonly<{velocity:number;myelinated:boolean}>;
export function modelConduction(fiber:FiberModel,input:ConductionInput){
 const factor=Math.max(.45,1-(37-input.temperature)*.025)*Math.sqrt(input.diameter/100)*(fiber.myelinated?input.myelin:1);
 const velocity=fiber.velocity*factor;
 return {velocity,time:input.distance/velocity*1000};
}
function valid(x:ConductionInput){
 return variables.every(k=>Number.isFinite(x[k]))&&x.distance>0&&x.diameter>0&&x.myelin>0;
}
export function compareConduction(fiber:FiberModel,baseline:ConductionInput,trial:ConductionInput,prediction:LatencyPrediction){
 if(!valid(baseline)||!valid(trial))return null;
 const changed=variables.filter(k=>baseline[k]!==trial[k]);
 if(changed.length!==1||(!fiber.myelinated&&changed[0]==="myelin"))return null;
 const from=modelConduction(fiber,baseline), to=modelConduction(fiber,trial);
 const delta=Math.round(to.time)-Math.round(from.time);
 const actual:LatencyPrediction=delta<0?"shorter":delta>0?"longer":"same";
 return {baseline:{...baseline},trial:{...trial},prediction,actual,matched:actual===prediction,from,to,changed:changed[0]} as const;
}
