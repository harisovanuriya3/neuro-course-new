"use client";

import {useEffect,useId,useState} from "react";
import type {Language} from "../content/course";
import ExperimentReflection from "./ExperimentReflection";
import {recordOutcome} from "../lib/courseProgress";
import AnatomyReference from "./AnatomyReference";
import {evaluateVisionTrial, visionDirections, visionParameters, type VisionDirection, type VisionInputs, type VisionParameter, type VisionPrediction} from "../lib/visionModel";

const C={
 RU:{title:"Зрительная адаптация",luminance:"Условная яркость",contrast:"Условный контраст",index:"Условный индекс зрительного ответа",start:"1. Настройте исходные параметры, выберите один параметр для изменения и зафиксируйте прогноз.",run:"2. Измените только выбранный параметр. Запишите опыт, чтобы увидеть результат.",parameter:"Изменяемый параметр",direction:"Прогноз изменения индекса",lock:"Зафиксировать прогноз",baseline:"Исходные параметры",trial:"Параметры опыта",waiting:"Измените выбранный параметр, чтобы записать опыт.",save:"Записать опыт",next:"Новый опыт",cancel:"Изменить прогноз",history:"Записанные опыты",input:"Значения параметров",comparison:"Индекс до и после",actual:"Результат модели",match:"Прогноз совпал.",miss:"Прогноз не совпал.",note:"Физиологическое объяснение (без автоматической оценки)",hidden:"Индекс будет виден после записи опыта.",up:"Увеличился",down:"Уменьшился",same:"Не изменился",pUp:"Увеличится",pDown:"Уменьшится",pSame:"Не изменится",limit:"Сравниваются округлённые значения модельного индекса. Малый сдвиг или достижение потолка 100 могут не менять итог. Индекс безразмерный: это не мембранный потенциал фоторецептора, не острота зрения и не клиническое измерение. Реальные фоторецепторы гиперполяризуются на свет; сетчаточные цепи также кодируют контраст."},
 EN:{title:"Visual adaptation",luminance:"Model luminance",contrast:"Model contrast",index:"Model visual-response index",start:"1. Set the starting values, choose one parameter to change, and lock your prediction.",run:"2. Adjust only the selected parameter. Record the trial to see the result.",parameter:"Parameter to change",direction:"Predicted change in the index",lock:"Lock prediction",baseline:"Starting settings",trial:"Trial settings",waiting:"Change the selected parameter to record a trial.",save:"Record trial",next:"New trial",cancel:"Change prediction",history:"Recorded trials",input:"Input settings",comparison:"Index before and after",actual:"Model result",match:"Prediction matched.",miss:"Prediction did not match.",note:"Physiological explanation (not automatically graded)",hidden:"The index is hidden until you record the trial.",up:"Increased",down:"Decreased",same:"Did not change",pUp:"Increase",pDown:"Decrease",pSame:"No change",limit:"The comparison uses rounded model values. A small change or the ceiling of 100 can leave the index unchanged. The index is dimensionless, not photoreceptor membrane voltage, visual acuity or a clinical measurement. Real photoreceptors hyperpolarize in light; retinal circuits also encode contrast."},
 KZ:{title:"Көру бейімделуі",luminance:"Модельдік жарықтылық",contrast:"Модельдік контраст",index:"Көру жауабының модельдік индексі",start:"1. Бастапқы мәндерді қойып, өзгертетін бір параметрді таңдаңыз да, болжамды бекітіңіз.",run:"2. Тек таңдалған параметрді өзгертіңіз. Нәтижені көру үшін тәжірибені жазыңыз.",parameter:"Өзгертілетін параметр",direction:"Индекс өзгерісінің болжамы",lock:"Болжамды бекіту",baseline:"Бастапқы параметрлер",trial:"Тәжірибе параметрлері",waiting:"Тәжірибені жазу үшін таңдалған параметрді өзгертіңіз.",save:"Тәжірибені жазу",next:"Жаңа тәжірибе",cancel:"Болжамды өзгерту",history:"Жазылған тәжірибелер",input:"Параметр мәндері",comparison:"Индекстің бастапқы және соңғы мәні",actual:"Модель нәтижесі",match:"Болжам сәйкес келді.",miss:"Болжам сәйкес келмеді.",note:"Физиологиялық түсіндірме (автоматты бағаланбайды)",hidden:"Индекс тәжірибені жазғаннан кейін көрінеді.",up:"Артты",down:"Төмендеді",same:"Өзгермеді",pUp:"Артады",pDown:"Төмендейді",pSame:"Өзгермейді",limit:"Модельдің дөңгелектелген мәндері салыстырылады. Аз өзгеріс немесе 100 шегіне жету индексті өзгертпеуі мүмкін. Бұл өлшемсіз индекс фоторецептордың мембраналық потенциалы, көру өткірлігі немесе клиникалық өлшем емес. Нақты фоторецепторлар жарықта гиперполяризацияланады; торқабық тізбектері контрастты да кодтайды."},
} as const;

type Result=NonNullable<ReturnType<typeof evaluateVisionTrial>>;
type Row={id:number; result:Result; note:string};
const storageKey="neuro-course:vision-trials:verified:v1";
const initial={luminance:60,contrast:50};
function restore(raw:string|null):Row[]{
 try {
   const parsed=JSON.parse(raw||"[]");
   if(!Array.isArray(parsed))return [];
   return parsed.slice(-30).flatMap(row=>{
     if(!Number.isSafeInteger(row?.id)||!row.result||!visionParameters.includes(row.result.target)||!visionDirections.includes(row.result.expected))return [];
     const result=evaluateVisionTrial(row.result,row.result.trial);
     return result?[{id:row.id,result,note:typeof row.note==="string"?row.note.slice(0,2000):""}]:[];
   });
 } catch {return []}
}

export default function VisionLab({language}:{language:Language}){
 const t=C[language],uid=useId();
 const [baseline,setBaseline]=useState<VisionInputs>(initial),[trial,setTrial]=useState<VisionInputs>(initial);
 const [param,setParam]=useState<VisionParameter|null>(null),[direction,setDirection]=useState<VisionDirection|null>(null);
 const [prediction,setPrediction]=useState<VisionPrediction|null>(null),[recorded,setRecorded]=useState<Result|null>(null);
 const [rows,setRows]=useState<Row[]>([]),[loaded,setLoaded]=useState(false);
 useEffect(()=>{try {setRows(restore(localStorage.getItem(storageKey)))} catch {} setLoaded(true)},[]);
 useEffect(()=>{if(loaded){try {localStorage.setItem(storageKey,JSON.stringify(rows))}catch{}}},[loaded,rows]);
 const canRecord=!!prediction && !recorded && trial[prediction.target]!==prediction.baseline[prediction.target];
 const forecast=(value:VisionDirection)=>value==="up"?t.pUp:value==="down"?t.pDown:t.pSame;
 const settings=(v:VisionInputs)=>`${t.luminance}: ${v.luminance}; ${t.contrast}: ${v.contrast}`;
 function reset(continueFromTrial:boolean){
   if(continueFromTrial)setBaseline({...trial});
   setPrediction(null);setRecorded(null);setDirection(null);setParam(null);
 }
 function record(){
   if(!prediction||recorded||!loaded)return;
   const result=evaluateVisionTrial(prediction,trial);
   if(!result)return;
   setRecorded(result);
   setRows(previous=>[...previous,{id:(previous.at(-1)?.id??0)+1,result,note:""}].slice(-30));
   recordOutcome(20,"interactive",1,1);
   recordOutcome(20,"criterion:application:lab",1,1);
   // Keep the latest prospectively verified answer separate from legacy completion and from dashboard mastery.
   recordOutcome(20,"vision:prediction-verified-v1",result.matched?1:0,1);
 }
 return <section data-testid="vision-verified-lab" style={{margin:"28px 0",padding:20,border:"1px solid #cfe0ea",borderRadius:16}}>
   <h2>{t.title}</h2><AnatomyReference moduleId={20} language={language}/>
   <p>{prediction?t.run:t.start}</p>
   <fieldset disabled={!!prediction} data-testid="vision-baseline" style={{minWidth:0}}><legend>{t.baseline}</legend>
     {visionParameters.map(key=><label key={key} style={{display:"block"}}>{t[key]}: {baseline[key]}/100
       <input data-parameter={key} type="range" min={0} max={100} value={baseline[key]} onChange={e=>setBaseline({...baseline,[key]:+e.target.value})} style={{width:"100%"}} />
     </label>)}
   </fieldset>
   <fieldset disabled={!!prediction} style={{minWidth:0}}><legend>{t.parameter}</legend>
     {visionParameters.map(key=><label key={key} style={{display:"inline-block",marginRight:10}}><input type="radio" name={uid+"-parameter"} data-parameter-choice={key} checked={param===key} onChange={()=>setParam(key)}/>{t[key]}</label>)}
   </fieldset>
   <fieldset disabled={!!prediction} style={{minWidth:0}}><legend>{t.direction}</legend>
     {visionDirections.map(key=><label key={key} style={{display:"inline-block",marginRight:10}}><input type="radio" name={uid+"-direction"} data-direction={key} checked={direction===key} onChange={()=>setDirection(key)}/>{forecast(key)}</label>)}
   </fieldset>
   {!prediction&&<button type="button" data-testid="vision-lock" disabled={!loaded||!param||!direction} onClick={()=>{
     if(!param||!direction)return;
     setTrial({...baseline});setPrediction({baseline:{...baseline},target:param,expected:direction});
   }}>{t.lock}</button>}
   {prediction&&<>
     <fieldset data-testid="vision-trial" disabled={!!recorded} style={{minWidth:0}}><legend>{t.trial}</legend>
       {visionParameters.map(key=><label key={key} style={{display:"block"}}>{t[key]}: {trial[key]}/100
         <input data-parameter={key} type="range" min={0} max={100} disabled={prediction.target!==key} value={trial[key]}
           onChange={e=>{if(!recorded&&prediction.target===key)setTrial({...trial,[key]:+e.target.value})}} style={{width:"100%"}} />
       </label>)}
     </fieldset>
     {!recorded&&<>
       <p>{t.hidden}</p>{!canRecord&&<p>{t.waiting}</p>}
       <button type="button" data-testid="vision-record" disabled={!canRecord} onClick={record}>{t.save}</button>
       <button type="button" onClick={()=>reset(false)}>{t.cancel}</button>
     </>}
   </>}
   <div role="status" aria-live="polite" aria-atomic="true">
     {recorded&&<p data-testid="vision-debrief" data-matched={recorded.matched}>
       <strong>{recorded.matched?t.match:t.miss}</strong> {t.direction}: {forecast(recorded.expected)}. {t.actual}: {t[recorded.actual]}.
       {" "}{t.index}: {recorded.from} → {recorded.to}.
     </p>}
   </div>
   {recorded&&<>
     <svg data-testid="vision-result-graphic" viewBox="0 0 680 115" style={{width:"100%",background:"#fff",margin:"14px 0"}} role="img" aria-label={`${t.index}: ${recorded.from} → ${recorded.to}`}>
       <circle cx="95" cy="55" r={12+recorded.from/7} fill="none" stroke="currentColor" strokeWidth="3"/><text x="110" y="103">{recorded.from}</text>
       <path d="M135 55 H520" stroke="currentColor" strokeWidth="2"/><circle cx="560" cy="55" r={12+recorded.to/7} fill="none" stroke="currentColor" strokeWidth="3"/><text x="575" y="103">{recorded.to}</text>
     </svg>
     <button type="button" data-testid="vision-new" onClick={()=>reset(true)}>{t.next}</button>
   </>}
   {!!rows.length&&<div style={{overflowX:"auto"}}><table data-testid="vision-history"><caption>{t.history}</caption>
     <thead><tr><th scope="col">{t.input}</th><th scope="col">{t.comparison}</th><th scope="col">{t.direction}</th><th scope="col">{t.note}</th></tr></thead>
     <tbody>{rows.map(({id,result,note})=><tr key={id}>
       <td>{settings(result.baseline)} → {settings(result.trial)}</td><td>{result.from} → {result.to}</td><td>{forecast(result.expected)}. {result.matched?t.match:t.miss}</td>
       <td><input aria-label={`${t.note}: ${id}`} type="text" maxLength={2000} value={note}
         onChange={e=>{const value=e.target.value;setRows(previous=>previous.map(row=>row.id===id?{...row,note:value}:row))}} /></td>
     </tr>)}</tbody></table></div>}
   <p><small>{t.limit}</small></p><ExperimentReflection language={language} theoryHref={`/modules/20/theory?lang=${language}`}/>
 </section>;
}
