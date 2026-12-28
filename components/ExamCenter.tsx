"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {buildVersion} from "../lib/examVersion";
import { objectiveExamResult } from "../lib/examResult";
import type { Language } from "../content/course";
import styles from "./ExamCenter.module.css";

export type ExamQuestion = {
  id: string;
  moduleId: number;
  moduleTitle: string;
  prompt: string;
  options: { id: string; text: string }[];
  correctAnswer: string;
  explanation: string;
  responseType?: "mcq" | "written" | "sequence";
  writtenPrompt?: string;
  sequenceItems?: { id: string; text: string }[];
  correctOrder?: string[];
  taskType?: "standard" | "situation" | "sequence";
};

const ui: Record<Language, Record<string,string>> = {
 RU:{all:"Все 25 блоков",choose:"Выберите блок",start:"Начать",restart:"Новый вариант",submit:"Завершить попытку",jump:"К первому пропущенному",resume:"Незавершённая попытка восстановлена. Продолжайте с первого пропущенного задания.",locked:"Попытка завершена. Ответы больше нельзя менять; для новой попытки создайте новый вариант.",question:"Вопрос",of:"из",module:"Блок",answered:"Отвечено",finishWarn:"Есть пропущенные задания. Возвращаю к первому из них.",result:"Результат",correct:"Правильных ответов",review:"Разбор ответов",your:"Ваш ответ",right:"Правильный ответ",unanswered:"Нет ответа",pass:"Попытка завершена. Ниже можно спокойно разобрать ошибки.",bank:"В банке",items:"заданий",format:"Выберите быстрый вариант на 10 заданий или полный на 25. Вариант обязательно включает ситуационные задачи, а также тесты и письменное объяснение. Сборка последовательности включается, если она есть в выбранном блоке. Письменные ответы проверяет преподаватель; они не входят в автоматический результат.",sequence:"Соберите последовательность",undo:"Отменить",reset:"Сначала",size:"Объём экзамена",quick:"Быстрый — до 10 заданий",full:"Полный — до 25 заданий",situation:"Ситуационная задача"},
 KZ:{all:"Барлық 25 блок",choose:"Блокты таңдаңыз",start:"Бастау",restart:"Жаңа нұсқа",submit:"Талпынысты аяқтау",jump:"Бірінші өткізіп алған сұраққа",resume:"Аяқталмаған талпыныс қалпына келтірілді. Бірінші жауап берілмеген тапсырмадан жалғастырыңыз.",locked:"Талпыныс бекітілді. Жауаптарды енді өзгертуге болмайды; жаңа талпыныс үшін жаңа нұсқа жасаңыз.",question:"Сұрақ",of:"ішінен",module:"Блок",answered:"Жауап берілді",finishWarn:"Жауап берілмеген сұрақтар бар. Бірінші өткізіп алған сұраққа қайтарамын.",result:"Нәтиже",correct:"Дұрыс жауап",review:"Жауаптарды талдау",your:"Сіздің жауабыңыз",right:"Дұрыс жауап",unanswered:"Жауап жоқ",pass:"Емтихан аяқталды. Төменде талдау берілген.",bank:"Банкте",items:"емтихан тапсырмасы",format:"10 тапсырмалық жылдам немесе 25 тапсырмалық толық нұсқаны таңдаңыз. Нұсқа міндетті түрде жағдаяттық есептерді, тесттерді және жазбаша түсіндіруді қамтиды. Тізбек құрастыру таңдалған блокта бар болса қосылады. Жазбаша жауаптарды оқытушы тексереді; олар автоматты нәтижеге кірмейді.",sequence:"Тізбекті құрастырыңыз",undo:"Болдырмау",reset:"Басынан",size:"Емтихан көлемі",quick:"Жылдам — 10 тапсырмаға дейін",full:"Толық — 25 тапсырмаға дейін",situation:"Жағдаяттық есеп"},
 EN:{all:"All 25 blocks",choose:"Choose a block",start:"Start",restart:"New version",submit:"Finish attempt",jump:"Go to first unanswered",resume:"Your unfinished attempt was restored. Continue from the first unanswered item.",locked:"This attempt is finalized. Answers can no longer be changed; start a new version for another attempt.",question:"Question",of:"of",module:"Block",answered:"Answered",finishWarn:"Some questions are unanswered. Returning to the first unanswered question.",result:"Result",correct:"Correct answers",review:"Answer review",your:"Your answer",right:"Correct answer",unanswered:"No answer",pass:"Exam completed. Review is available below.",bank:"Question bank",items:"exam items",format:"Choose a quick 10-item version or a full 25-item version. Each version includes situational tasks plus answer selection and written explanation. Sequence building is included when available for the chosen block. Written answers require teacher review and are not included in the automatically checked result.",sequence:"Build the sequence",undo:"Undo",reset:"Reset",size:"Exam length",quick:"Quick — up to 10 items",full:"Full — up to 25 items",situation:"Situational task"}
};

export default function ExamCenter({lang,bank}:{lang:Language;bank:ExamQuestion[]}){
 const t=ui[lang];
 const [version,setVersion]=useState<ExamQuestion[]|null>(null);
 const [selectedModule,setSelectedModule]=useState<number>(0);
 const [examSize,setExamSize]=useState<10|25>(10);
 const [answers,setAnswers]=useState<Record<string,string>>({});
 const [written,setWritten]=useState<Record<string,string>>({});
 const [sequences,setSequences]=useState<Record<string,string[]>>({});
 const [finished,setFinished]=useState(false);
 const [warning,setWarning]=useState("");
 const [hydrated,setHydrated]=useState(false);
 const [restored,setRestored]=useState(false);
 const focusOnStart=useRef(false);
 const statusCopy={RU:{loading:"Подготавливаю задания…",none:"Для выбранного блока нет заданий."},EN:{loading:"Getting the questions ready…",none:"No questions are available for this block."},KZ:{loading:"Тапсырмалар дайындалып жатыр…",none:"Таңдалған блокта тапсырма жоқ."}}[lang];
 const count=bank.filter(q=>selectedModule===0||q.moduleId===selectedModule).length;
 const storageKey=`neuro-course:exam:${lang}:v4`;
 const {objective,correct,percent,pending,blocks:analysis}=useMemo(()=>objectiveExamResult(version??[],answers,written,sequences),[version,answers,written,sequences]);
 const resultCopy={
  RU:{objective:"Результат по тестовым заданиям и последовательностям",pending:"Предварительный итог: письменные ответы сохранены в этом браузере, но не отправлены преподавателю.",excluded:"Эти ответы не входят в автоматический результат.",noObjective:"Нет заданий с автоматической проверкой.",analysis:"Разбор автоматически проверенных заданий по блокам",model:"Модельный ответ для сравнения",review:"Требует проверки преподавателем"},
  EN:{objective:"Result for multiple-choice and sequence items",pending:"Provisional result: written answers are saved in this browser but have not been sent to a teacher.",excluded:"Written answers are not included in the automatically checked result.",noObjective:"There are no automatically checked items.",analysis:"Automatically checked items by block",model:"Model answer for comparison",review:"Requires teacher review"},
  KZ:{objective:"Нұсқа таңдау және реттілік тапсырмаларының нәтижесі",pending:"Алдын ала қорытынды: жазбаша жауаптар осы браузерде сақталды, бірақ оқытушыға жіберілген жоқ.",excluded:"Жазбаша жауаптар автоматты нәтижеге кірмейді.",noObjective:"Автоматты тексерілетін тапсырмалар жоқ.",analysis:"Автоматты тексерілген тапсырмаларды блоктар бойынша талдау",model:"Салыстыруға арналған үлгі жауап",review:"Оқытушының тексеруі қажет"},
 }[lang];
 useEffect(()=>{
   try{
     const raw=JSON.parse(localStorage.getItem(storageKey)||"null");
     if(raw&&typeof raw==="object"&&Array.isArray(raw.version)){
       setVersion(raw.version);
       setSelectedModule(Number.isInteger(raw.selectedModule)?raw.selectedModule:0);
       setExamSize(raw.examSize===25?25:10);
       setAnswers(raw.answers&&typeof raw.answers==="object"?raw.answers:{});
       setWritten(raw.written&&typeof raw.written==="object"?raw.written:{});
       setSequences(raw.sequences&&typeof raw.sequences==="object"?raw.sequences:{});
       setFinished(raw.finished===true);
       setRestored(true);
     }
   }catch{/* Optional local storage */}
   setHydrated(true);
 },[storageKey]);
 useEffect(()=>{
   if(!hydrated)return;
   try{
     if(!version)localStorage.removeItem(storageKey);
     else localStorage.setItem(storageKey,JSON.stringify({version,selectedModule,examSize,answers,written,sequences,finished}));
   }catch{/* Optional local storage */}
 },[hydrated,storageKey,version,selectedModule,examSize,answers,written,sequences,finished]);
 function focusQuestion(id:string){
   const card=document.getElementById(`exam-${id}`);
   if(card instanceof HTMLElement){card.focus({preventScroll:true});card.scrollIntoView({block:"center"});}
 }
 useEffect(()=>{
   if(!focusOnStart.current||!version?.length)return;
   focusOnStart.current=false;
   const frame=requestAnimationFrame(()=>focusQuestion(version[0].id));
   return ()=>cancelAnimationFrame(frame);
 },[version]);
 const firstMissing=version?.find(q=>q.responseType==="written"?!written[q.id]?.trim():q.responseType==="sequence"?(sequences[q.id]?.length??0)!==(q.sequenceItems?.length??0):!answers[q.id]);
 const saveAttempt=()=>{
   if(!version)return;
   try{
     const key="neuro-course:exam-history:v1";
     const old=JSON.parse(localStorage.getItem(key)||"[]");
     const item={id:Date.now(),date:new Date().toISOString(),language:lang,size:version.length,module:selectedModule,percent,level:resultCopy.objective,scoreBasis:"objective-only-v1",objective,correct,writtenPending:pending,blocks:analysis.map(x=>({id:x.id,title:x.title,percent:x.pct}))};
     localStorage.setItem(key,JSON.stringify([item,...(Array.isArray(old)?old:[])].slice(0,30)));
   }catch{/* optional history */}
 };
 const finishAttempt=()=>{
   const missing=version?.find(q=>q.responseType==="written"?!written[q.id]?.trim():q.responseType==="sequence"?(sequences[q.id]?.length??0)!==(q.sequenceItems?.length??0):!answers[q.id]);
   if(missing){setWarning(t.finishWarn);focusQuestion(missing.id);return;}
   setFinished(true);saveAttempt();window.scrollTo({top:0,behavior:"smooth"});
 };
 const begin=()=>{
   if(!hydrated||!count)return;
   const pool=selectedModule===0?bank:bank.filter(q=>q.moduleId===selectedModule);
   const next=buildVersion(pool,Math.min(examSize,pool.length));
   if(!next.length){setWarning(statusCopy.none);return;}
   focusOnStart.current=true;
   setVersion(next);setAnswers({});setWritten({});setSequences({});setFinished(false);setWarning("");setRestored(false);
 };

 if(!version) return <section id="exam-setup" className={styles.panel} style={{marginTop:24,border:"2px solid #86aac4",borderRadius:16,padding:22}}>
   <p><strong>{t.bank}: {bank.length} {t.items}.</strong></p><p>{lang==="RU"?"Доступно для выбранного блока:":lang==="EN"?"Available for the selected block:":"Таңдалған блок үшін қолжетімді:"} {count}</p><p>{t.format}</p>
   <label style={{display:"block",fontWeight:700,margin:"18px 0 8px"}}>{t.size}</label>
   <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:14}}>
    <button type="button" disabled={!hydrated} aria-pressed={examSize===10} onClick={()=>setExamSize(10)} style={{padding:"9px 12px",borderRadius:9}}>{t.quick}</button>
    <button type="button" disabled={!hydrated} aria-pressed={examSize===25} onClick={()=>setExamSize(25)} style={{padding:"9px 12px",borderRadius:9}}>{t.full}</button>
   </div>
   <label htmlFor="exam-module" style={{display:"block",fontWeight:700,margin:"18px 0 8px"}}>{t.choose}</label>
   <select id="exam-module" disabled={!hydrated} value={selectedModule} onChange={e=>setSelectedModule(Number(e.target.value))} style={{width:"100%",maxWidth:760,padding:"12px",borderRadius:10,marginBottom:16}}>
    <option value={0}>{t.all}</option>
    {[...new Map(bank.map(q=>[q.moduleId,q.moduleTitle])).entries()].sort((a,b)=>a[0]-b[0]).map(([id,title])=><option key={id} value={id}>{id}. {title}</option>)}
   </select><br/>
   <button type="button" className={styles.primary} data-testid="exam-start" onClick={begin} disabled={!hydrated||!count} style={{padding:"12px 18px",borderRadius:10}}>{t.start}</button>
   {(!hydrated||(!count)||warning)&&<p role="status">{!hydrated?statusCopy.loading:warning||statusCopy.none}</p>}
 </section>;
 if(finished) return <section id="exam-setup" className={styles.panel} style={{marginTop:24}}>
   <div style={{border:"2px solid #86aac4",borderRadius:16,padding:22}}>
    <h2>{t.result}</h2>
    <p data-testid="exam-objective-result"><strong>{resultCopy.objective}:</strong> {percent===null?resultCopy.noObjective:`${correct}/${objective} (${percent}%)`}</p>
    {pending>0&&<p data-testid="exam-written-pending" role="status"><strong>{resultCopy.pending}</strong> {resultCopy.review}: {pending}. {resultCopy.excluded}</p>}
    {analysis.length>0&&<><h3>{resultCopy.analysis}</h3>
      {analysis.map(x=><p key={x.id}><strong>{x.id}. {x.title}</strong>: {x.correct}/{x.total} ({x.pct}%)</p>)}
    </>}
    <p>{t.pass}</p><p><strong>{t.locked}</strong></p>
    <button onClick={begin} style={{padding:"10px 16px",borderRadius:10,cursor:"pointer"}}>{t.restart}</button>
   </div>
   <h2 style={{marginTop:30}}>{t.review}</h2>
   {version.map((q,i)=>{const a=answers[q.id]; const ok=a===q.correctAnswer; const find=(id:string)=>q.options.find(o=>o.id===id)?.text;
    return <article id={`exam-${q.id}`} tabIndex={-1} key={q.id} style={{border:"1px solid #ccd9e3",borderRadius:14,padding:18,margin:"14px 0",overflowWrap:"anywhere",minWidth:0}}>
      <div style={{fontSize:14,opacity:.75}}>{t.question} {i+1} · {t.module} {q.moduleId}: {q.moduleTitle}{q.taskType==="situation"?` · ${t.situation}`:""}</div>
      <h3>{q.prompt}</h3>
      {q.responseType==="written"?<>
        <p><strong>{t.your}:</strong> {written[q.id]||t.unanswered}</p>
        <p><strong>{resultCopy.model}:</strong> {q.options.find(o=>o.id===q.correctAnswer)?.text}</p>
        <p>{q.explanation}</p>
        <p><strong>{resultCopy.review}.</strong></p>
      </>:q.responseType==="sequence"?(()=>{
        const aseq=sequences[q.id]??[];
        const seqOk=q.correctOrder?.length===aseq.length&&q.correctOrder.every((id,idx)=>aseq[idx]===id);
        const label=(id:string)=>q.sequenceItems?.find(x=>x.id===id)?.text??id;
        return <div>
          <p><strong>{t.your}:</strong> <span style={{color:seqOk?"green":"crimson",fontWeight:800}}>{seqOk?"✓":"✗"} {aseq.map((id,idx)=>`${idx+1}. ${label(id)}`).join(" → ")||t.unanswered}</span></p>
          {!seqOk&&<p><strong>{t.right}:</strong> <span style={{color:"green",fontWeight:800}}>✓ {(q.correctOrder??[]).map((id,idx)=>`${idx+1}. ${label(id)}`).join(" → ")}</span></p>}
          <p>{q.explanation}</p>
        </div>
      })():<>
        <p><strong>{t.your}:</strong> <span style={{color:ok?"green":"crimson",fontWeight:800}}>{ok?"✓":"✗"} {a?find(a):t.unanswered}</span></p>
        {!ok&&<p><strong>{t.right}:</strong> <span style={{color:"green",fontWeight:800}}>✓ {find(q.correctAnswer)}</span></p>}
        <p>{q.explanation}</p>
      </>}
    </article>})}
 </section>;
 return <section id="exam-setup" className={styles.panel} style={{marginTop:24}}>
   {hydrated&&restored&&<p role="status" style={{fontWeight:700,color:"#49697c"}}>{t.resume}</p>}
   <div className={styles.progress}>
    <strong>{t.answered}: {version.filter(q=>q.responseType==="written"?Boolean(written[q.id]?.trim()):q.responseType==="sequence"?(sequences[q.id]?.length??0)===(q.sequenceItems?.length??0):Boolean(answers[q.id])).length}/{version.length}</strong>
    {firstMissing&&<button type="button" onClick={()=>focusQuestion(firstMissing.id)} style={{marginLeft:12,padding:"7px 10px",borderRadius:8,cursor:"pointer"}}>{t.jump}</button>}
   </div>
   {version.map((q,i)=><article id={`exam-${q.id}`} tabIndex={-1} key={q.id} style={{border:"1px solid #ccd9e3",borderRadius:14,padding:18,margin:"14px 0"}}>
    <div style={{fontSize:14,opacity:.75}}>{t.question} {i+1} {t.of} {version.length} · {t.module} {q.moduleId}: {q.moduleTitle}{q.taskType==="situation"?` · ${t.situation}`:""}</div>
    <h3>{q.prompt}</h3>
    {q.responseType==="written"?<><p><strong>{lang==="RU"?"Письменный ответ: напишите простыми шагами — что изменилось, почему и что получилось.":lang==="EN"?"Written answer: explain in simple steps — what changed, why, and what happened.":"Жазбаша жауап: қарапайым қадамдармен жазыңыз — не өзгерді, неліктен және не болды."}</strong></p><textarea aria-label={lang==="RU"?`Письменный ответ на вопрос ${i+1}`:lang==="EN"?`Written answer to question ${i+1}`:`${i+1}-сұраққа жазбаша жауап`} rows={7} value={written[q.id]??""} onChange={e=>setWritten(v=>({...v,[q.id]:e.target.value}))} style={{width:"100%",maxWidth:"100%",boxSizing:"border-box",padding:12,borderRadius:10,resize:"vertical"}} /></>:q.responseType==="sequence"?<div>
      <p><strong>{t.sequence}</strong></p>
      <div style={{minHeight:54,padding:10,border:"1px dashed #9fb7c5",borderRadius:10,display:"flex",gap:8,flexWrap:"wrap"}}>
        {(sequences[q.id]??[]).map((id,idx)=>{const item=q.sequenceItems?.find(x=>x.id===id);return <span key={id} style={{padding:"7px 9px",background:"#eef6fa",borderRadius:9}}>{idx+1}. {item?.text}</span>})}
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}>
        {(q.sequenceItems??[]).filter(x=>!(sequences[q.id]??[]).includes(x.id)).map(item=><button key={item.id} type="button" onClick={()=>setSequences(v=>({...v,[q.id]:[...(v[q.id]??[]),item.id]}))}>{item.text}</button>)}
      </div>
      <div style={{display:"flex",gap:8,marginTop:10}}>
        <button type="button" disabled={!(sequences[q.id]?.length)} onClick={()=>setSequences(v=>({...v,[q.id]:(v[q.id]??[]).slice(0,-1)}))}>{t.undo}</button>
        <button type="button" disabled={!(sequences[q.id]?.length)} onClick={()=>setSequences(v=>({...v,[q.id]:[]}))}>{t.reset}</button>
      </div>
    </div>:q.options.map(o=><label key={o.id} style={{display:"block",padding:"9px 0",cursor:"pointer"}}>
      <input type="radio" name={q.id} checked={answers[q.id]===o.id} onChange={()=>setAnswers(v=>({...v,[q.id]:o.id}))}/> <span style={{marginLeft:8}}>{o.text}</span>
    </label>)}
   </article>)}
   {warning&&<p role="alert" style={{fontWeight:700}}>{warning}</p>}
   <button onClick={finishAttempt} style={{padding:"12px 18px",borderRadius:10,cursor:"pointer",fontWeight:700}}>{t.submit}</button>
 </section>;
}
