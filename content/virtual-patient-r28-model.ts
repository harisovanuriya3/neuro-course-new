import type {Language} from "./course";
import type {VirtualPatientScenario, VirtualPatientStage} from "./virtual-patients";

export type T=[string,string,string];
type Choice=[key:string,text:T,feedback:T];
export type Step=[key:string,title:T,data:T,question:T,mechanism:T,correct:0|1|2,choices:[Choice,Choice,Choice]];
type Model={id:string,moduleId:number,title:T,opening:T,summary:T,source:{title:string;href:string},steps:Step[]};

export const r28Model=(language:Language, model:Model):VirtualPatientScenario=>{
 const L=(x:T)=>x[language==="RU"?0:language==="EN"?1:2];
 const label:T=["Учебная симуляция: участник, результаты и рисунки вымышлены.","Teaching simulation: the participant, results, and illustrations are invented.","Оқу симуляциясы: қатысушы, нәтижелер мен суреттер ойдан шығарылған."];
 return {id:model.id,moduleId:model.moduleId,title:L(model.title),opening:L(model.opening),visualProfile:null,
   patient:L(["Виртуальный участник","Virtual participant","Виртуалды қатысушы"]),
   profile:L(["Модель учебной лаборатории","Teaching laboratory model","Оқу зертханасының моделі"]),
   syntheticNote:L(label),mechanismSummary:L(model.summary),
   provenance:{kind:"simulation",documented:[],citations:[model.source],adaptationNote:L(label)},
   stages:model.steps.map(([key,title,data,question,mechanism,correctOption,choices],i):VirtualPatientStage=>{
     const id="vp-"+model.moduleId+"-"+model.id+"-"+key;
     return {id,title:L(title),situation:L(i?model.steps[i-1][2]:model.opening),newData:L(data),task:L(question),mechanism:L(mechanism),
       mentorPrompt:L(["Объясните выбор по данным текущего этапа.","Justify your choice using the evidence in this step.","Таңдауыңызды осы кезеңдегі дерекпен негіздеңіз."]),correctOption,
       options:choices.map(([slug,text,reason])=>({id:id+"-"+slug,text:L(text),
         response:L(["Проверяем вывод: ","Inference being tested: ","Тексерілетін қорытынды: "])+L(text)+" "+L(data),
         feedback:L(reason)})) as VirtualPatientStage["options"]};
   })};
};
