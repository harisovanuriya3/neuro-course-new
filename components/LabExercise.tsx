"use client";

import { useEffect, useId, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { Language } from "../content/course";
import { labText, type LabExercise } from "../content/exercise-expansion";
import { emptyLabAttempt, restoreLabAttempt, selectLabChoice, submitLabChoice, gotoLabStage, labDisclosure, type LabAttempt } from "../content/exercise-expansion-state";
import { loadLabExercise } from "../content/exercise-expansion-load";
import styles from "./LabExercise.module.css";

const copy = {
 RU: { label:"Учебное упражнение", simulated:"Все данные смоделированы. Это не история пациента.", stage:"Этап", of:"из", data:"Данные модели", choose:"Выберите ответ", check:"Проверить ответ", prev:"Назад", next:"К следующему этапу", mechanism:"Объяснение механизма", correct:"Верно", review:"Сравните с данными", expected:"Обоснованный ответ", summary:"Итог упражнения", restart:"Начать заново", loading:"Загружаю упражнение…", error:"Упражнение не загрузилось.", retry:"Повторить загрузку" },
 EN: { label:"Teaching exercise", simulated:"All data are simulated. This is not a patient history.", stage:"Stage", of:"of", data:"Model data", choose:"Choose an answer", check:"Check answer", prev:"Back", next:"Next stage", mechanism:"Mechanism explained", correct:"Correct", review:"Compare with the data", expected:"Supported answer", summary:"Exercise summary", restart:"Start over", loading:"Loading exercise…", error:"The exercise did not load.", retry:"Retry loading" },
 KZ: { label:"Оқу жаттығуы", simulated:"Барлық дерек модельденген. Бұл пациент тарихы емес.", stage:"Кезең", of:"/", data:"Модель деректері", choose:"Жауапты таңдаңыз", check:"Жауапты тексеру", prev:"Артқа", next:"Келесі кезеңге өту", mechanism:"Механизмнің түсіндірмесі", correct:"Дұрыс", review:"Деректермен салыстырыңыз", expected:"Негізделген жауап", summary:"Жаттығу қорытындысы", restart:"Қайта бастау", loading:"Жаттығу жүктелуде…", error:"Жаттығу жүктелмеді.", retry:"Қайта жүктеу" },
} as const;

export default function LabExerciseView({moduleId,caseId,language}:{moduleId:number;caseId:string;language:Language}) {
 const [exercise,setExercise]=useState<LabExercise|null>(null);
 const [failed,setFailed]=useState(false);
 const [retry,setRetry]=useState(0);
 const c=copy[language];
 useEffect(()=>{
   let active=true;
   setFailed(false);
   loadLabExercise(moduleId,caseId).then(value=>{if(!active)return; if(value)setExercise(value);else setFailed(true);},()=>{if(active)setFailed(true);});
   return ()=>{active=false;};
 },[moduleId,caseId,retry]);
 if(exercise?.id !== caseId) return <section className={styles.lab} data-testid="lab-loading">
   <p role="status">{failed?c.error:c.loading}</p>
   {failed&&<div className={styles.controls}><button onClick={()=>setRetry(x=>x+1)}>{c.retry}</button></div>}
 </section>;
 return <Attempt exercise={exercise} language={language}/>;
}

function Attempt({exercise,language}:{exercise:LabExercise;language:Language}) {
 const [state,setState]=useState<LabAttempt>(emptyLabAttempt);
 const [loaded,setLoaded]=useState(false);
 const key="neuro-course:r62-lab:"+exercise.moduleId+":"+exercise.id+":v1";
 useEffect(()=>{try{setState(restoreLabAttempt(localStorage.getItem(key)));}catch{setState(emptyLabAttempt());} setLoaded(true);},[key]);
 useEffect(()=>{if(loaded)try{localStorage.setItem(key,JSON.stringify(state));}catch{}},[loaded,key,state]);
 return <LabExercisePanel exercise={exercise} language={language} state={state} loaded={loaded} setState={setState}/>;
}

export function LabExercisePanel({exercise,language,state,loaded,setState}:{
 exercise:LabExercise;language:Language;state:LabAttempt;loaded:boolean;setState:Dispatch<SetStateAction<LabAttempt>>;
}) {
 const heading=useRef<HTMLHeadingElement>(null);
 const id=useId();
 const c=copy[language];
 const L=(v:Parameters<typeof labText>[0])=>labText(v,language);
 const {step}=state;
 const s=exercise.stages[step];
 const selected=state.choices[step];
 const disclosure=labDisclosure(state);
 const submitted=disclosure.feedback&&selected!==null;
 const progress=state.checked.filter(Boolean).length;
 const visual=exercise.visual;
 const cell=(v:(typeof visual.rows)[number][number]) => Array.isArray(v) ? L(v) : typeof v === "number" ? new Intl.NumberFormat(language==="RU" ? "ru" : language==="KZ" ? "kk" : "en",{maximumFractionDigits:8}).format(v) : v;
 const focusStage=()=>requestAnimationFrame(()=>heading.current?.focus());
 return <article className={styles.lab} data-testid="r62-lab" aria-labelledby={id+"-title"}>
   <p className={styles.tag}>{c.label}</p><h2 id={id+"-title"}>{L(exercise.title)}</h2>
   <p>{L(exercise.opening)}</p><p>{c.simulated}</p>
   <progress value={progress} max={exercise.stages.length} aria-label={`${c.stage} ${step+1} ${c.of} ${exercise.stages.length}`} />
   <p data-testid="r62-stage-number">{c.stage} {step+1} {c.of} {exercise.stages.length}</p>
   <h3 ref={heading} tabIndex={-1}>{L(s.title)}</h3>
   <p>{L(s.data)}</p>
   {visual.stage===step&&<div className={styles.tableWrap} role="region" aria-label={c.data} tabIndex={0}>
    <table data-testid="r62-model-data"><caption>{c.data}</caption><thead><tr>{visual.columns.map((col,i)=><th scope="col" key={i}>{L(col)}</th>)}</tr></thead>
    <tbody>{visual.rows.map((row,i)=><tr key={i}>{row.map((value,j)=>j===0?<th scope="row" key={j}>{cell(value)}</th>:<td key={j}>{cell(value)}</td>)}</tr>)}</tbody></table>
   </div>}
   <p id={id+"-task"}><strong>{L(s.task)}</strong></p>
   <fieldset disabled={!loaded || submitted} aria-describedby={id+"-task"}><legend>{c.choose}</legend>
    {s.options.map((option,i)=><label className={styles.choice} key={i}><input type="radio" name={id+"-"+step} checked={selected===i} onChange={()=>setState(v=>selectLabChoice(v,i))}/>{L(option.text)}</label>)}
   </fieldset>
   <div aria-live="polite" aria-atomic="true">{submitted&&<section className={styles.feedback} data-testid="r62-feedback">
    <h4>{selected===s.correct?c.correct:c.review}</h4><p>{L(s.options[selected].feedback)}</p>
    {selected!==s.correct&&<p><strong>{c.expected}: </strong>{L(s.options[s.correct].text)}</p>}
    <h4>{c.mechanism}</h4><p>{L(s.mechanism)}</p>
   </section>}</div>
   <div className={styles.controls}>
    {step>0&&<button type="button" className={styles.secondary} onClick={()=>{setState(v=>gotoLabStage(v,0));focusStage();}}>{c.prev}</button>}
    {!submitted&&<button type="button" data-testid="r62-check" disabled={!loaded || selected===null} onClick={()=>setState(submitLabChoice)}>{c.check}</button>}
    {submitted&&step===0&&<button type="button" data-testid="r62-next" onClick={()=>{setState(v=>gotoLabStage(v,1));focusStage();}}>{c.next}</button>}
   </div>
   {disclosure.summary&&<section className={styles.summary} data-testid="r62-summary">
    <h4>{c.summary}</h4><p>{L(exercise.summary)}</p><p>{state.choices.filter((choice,i)=>choice===exercise.stages[i].correct).length}/{exercise.stages.length}</p>
    <div className={styles.controls}><button className={styles.secondary} type="button" onClick={()=>{setState(emptyLabAttempt());focusStage();}}>{c.restart}</button></div>
   </section>}
 </article>;
}
