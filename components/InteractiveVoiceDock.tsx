"use client";

import {useEffect,useRef,useState} from "react";
import type {Language} from "../content/course";
import VoiceIcon from "./VoiceIcon";
import styles from "./InteractiveVoiceDock.module.css";

type Editable=HTMLTextAreaElement|HTMLInputElement;
type Result={isFinal:boolean;[index:number]:{transcript:string}};
type Recognition={lang:string;continuous:boolean;interimResults:boolean;onstart:(()=>void)|null;onresult:((event:{resultIndex:number;results:ArrayLike<Result>})=>void)|null;onerror:((event:{error:string})=>void)|null;onend:(()=>void)|null;start():void;stop():void;abort():void};
type RecognitionWindow=Window&{SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};
type Status="idle"|"listening"|"recognising"|"done"|"drafted"|"error"|"denied"|"unsupported";

const copy={
 RU:{title:"Голосовой ответ",target:"Поле ответа",draft:"Черновик голосового ответа",hint:"Сначала установите курсор в поле прогноза или объяснения. Если поле не выбрано, текст останется в редактируемом черновике. Браузер может передавать звук своему сервису распознавания.",drafted:"Текст в черновике. Его можно исправить или скопировать.",start:"Включить микрофон",stop:"Завершить диктовку",idle:"Готово к вводу",listening:"Слушает…",recognising:"Распознаёт…",done:"Готово — проверьте и исправьте текст.",error:"Ошибка распознавания. Проверьте микрофон, соединение и язык.",denied:"Нет доступа к микрофону. Разрешите его в браузере или введите текст вручную.",unsupported:"SpeechRecognition недоступен. Поля остаются доступными для ручного ввода.",none:"черновик"},
 EN:{title:"Voice answer",target:"Answer field",draft:"Voice-answer draft",hint:"Place the cursor in a prediction or explanation field first. Without a selected field, text stays in the editable draft. Your browser may send audio to its speech recognition service.",drafted:"Text is in the draft. You can edit or copy it.",start:"Turn microphone on",stop:"Finish dictation",idle:"Ready for input",listening:"Listening…",recognising:"Recognising…",done:"Done — review and correct the text.",error:"Recognition error. Check the microphone, connection, and language.",denied:"Microphone access is unavailable. Allow it in the browser or type manually.",unsupported:"SpeechRecognition is unavailable. All fields remain available for manual input.",none:"draft"},
 KZ:{title:"Дауыстық жауап",target:"Жауап өрісі",draft:"Дауыстық жауаптың нобайы",hint:"Алдымен болжам немесе түсіндіру өрісіне курсорды қойыңыз. Өріс таңдалмаса, мәтін түзетілетін нобайда қалады. Браузер дыбысты сөйлеуді тану қызметіне жіберуі мүмкін.",drafted:"Мәтін нобайда. Оны түзетуге немесе көшіруге болады.",start:"Микрофонды қосу",stop:"Диктантты аяқтау",idle:"Енгізуге дайын",listening:"Тыңдап тұр…",recognising:"Танып жатыр…",done:"Дайын — мәтінді тексеріп, түзетіңіз.",error:"Тану қатесі. Микрофонды, байланысты және тілді тексеріңіз.",denied:"Микрофонға рұқсат жоқ. Браузерде рұқсат беріңіз немесе қолмен жазыңыз.",unsupported:"SpeechRecognition қолжетімсіз. Өрістерге қолмен мәтін енгізуге болады.",none:"нобай"}
} as const;

function fieldName(field:Editable,fallback:string){
 const labelled=field.getAttribute("aria-label")?.trim();
 if(labelled)return labelled;
 const references=field.getAttribute("aria-labelledby")?.trim().split(/\s+/)
   .map(id=>document.getElementById(id)?.textContent?.trim()).filter(Boolean).join(" ");
 if(references)return references;
 return Array.from(field.labels??[]).map(label=>label.textContent?.trim()).filter(Boolean).join(" ").slice(0,100)||fallback;
}
function isEditable(value:unknown):value is Editable{
 return (value instanceof HTMLTextAreaElement||(value instanceof HTMLInputElement&&["text","search"].includes(value.type)))
  && !value.matches(":disabled,[readonly]") && !value.closest("[hidden],[inert]");
}
function updatedText(existing:string,text:string){return [existing.trimEnd(),text].filter(Boolean).join(" ")}
function updateField(field:Editable,value:string){
 const prototype=field instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
 Object.getOwnPropertyDescriptor(prototype,"value")?.set?.call(field,value);
 field.dispatchEvent(new Event("input",{bubbles:true}));
}
function abort(instance:Recognition|null){try{instance?.abort()}catch{/* browser already ended the session */}}

export default function InteractiveVoiceDock({language,contentId}:{language:Language;contentId:string}){
 const c=copy[language],recognition=useRef<Recognition|null>(null),target=useRef<Editable|null>(null);
 const [targetLabel,setTargetLabel]=useState<string>(c.none),[draft,setDraft]=useState(""),[status,setStatus]=useState<Status>("idle"),[supported,setSupported]=useState<boolean|null>(null);
 useEffect(()=>{
   const browser=window as RecognitionWindow;
   setSupported(Boolean(browser.SpeechRecognition||browser.webkitSpeechRecognition));
   setTargetLabel(c.none);setStatus("idle");
   const root=document.getElementById(contentId);
   const focus=(event:FocusEvent)=>{
     if(!isEditable(event.target))return;
     target.current=event.target;
     if(!recognition.current)setTargetLabel(fieldName(event.target,c.none));
   };
   const cancel=()=>{
     const active=recognition.current;
     if(!active)return;
     recognition.current=null;
     abort(active);
     setStatus("idle");
     setTargetLabel(target.current&&isEditable(target.current)?fieldName(target.current,c.none):c.none);
   };
   root?.addEventListener("focusin",focus);
   window.addEventListener("neuro-dictation-stop",cancel);
   return()=>{
     root?.removeEventListener("focusin",focus);
     window.removeEventListener("neuro-dictation-stop",cancel);
     const active=recognition.current;
     recognition.current=null;
     target.current=null;
     abort(active);
   };
 },[contentId,c.none,language]);
 function toggle(){
   if(recognition.current){
     try{setStatus("recognising");recognition.current.stop()}catch{/* waiting for end */}
     return;
   }
   const browser=window as RecognitionWindow,Constructor=browser.SpeechRecognition||browser.webkitSpeechRecognition;
   if(!Constructor){setStatus("unsupported");return}
   const root=document.getElementById(contentId);
   const chosen=target.current;
   const field=isEditable(chosen)&&root?.contains(chosen)?chosen:null;
   const label=field?fieldName(field,""):"";
   setTargetLabel(label||c.none);
   window.dispatchEvent(new Event("neuro-speech-stop"));
   window.dispatchEvent(new Event("neuro-dictation-stop"));
   let instance:Recognition;
   try{instance=new Constructor()}catch{setStatus("error");return}
   recognition.current=instance;
   instance.lang={RU:"ru-RU",KZ:"kk-KZ",EN:"en-US"}[language];
   instance.continuous=false;
   instance.interimResults=true;
   const finals=new Map<number,string>();
   let failed=false;
   instance.onstart=()=>{if(recognition.current===instance&&!failed)setStatus("listening")};
   instance.onresult=event=>{
     if(recognition.current!==instance||failed)return;
     setStatus("recognising");
     for(let i=event.resultIndex;i<event.results.length;i++){
       if(event.results[i].isFinal)finals.set(i,event.results[i][0].transcript.trim());
     }
   };
   instance.onerror=event=>{
     if(recognition.current!==instance)return;
     failed=true;
     setStatus(event.error==="aborted"?"idle":event.error==="not-allowed"||event.error==="service-not-allowed"?"denied":"error");
   };
   instance.onend=()=>{
     if(recognition.current!==instance)return;
     recognition.current=null;
     if(failed)return;
     const text=[...finals].sort(([a],[b])=>a-b).map(([,t])=>t).filter(Boolean).join(" ");
     if(!text){setStatus("idle");return}
     if(field&&label&&isEditable(field)&&field.isConnected&&root?.contains(field)&&fieldName(field,"")===label){
       const next=updatedText(field.value,text);
       if(field.maxLength<0||next.length<=field.maxLength){
         updateField(field,next);setStatus("done");return;
       }
     }
     setTargetLabel(c.none);
     setDraft(value=>updatedText(value,text));
     setStatus("drafted");
   };
   try{setStatus("listening");instance.start()}catch{recognition.current=null;abort(instance);setStatus("error")}
 }
 const active=status==="listening"||status==="recognising";
 return <section className={styles.dock} aria-label={c.title} data-testid="interactive-voice-dock" data-no-narration><div className={styles.heading}><strong>{c.title}</strong><span>{c.target}: {targetLabel}</span></div><p>{c.hint}</p><textarea aria-label={c.draft} rows={2} value={draft} onFocus={()=>{target.current=null;if(!recognition.current)setTargetLabel(c.none)}} onChange={event=>setDraft(event.target.value)}/><button type="button" aria-pressed={active} disabled={supported!==true} onClick={toggle}><VoiceIcon kind="microphone"/>{active?c.stop:c.start}</button><p role="status" aria-live="polite">{supported===false?c.unsupported:c[status]}</p></section>
}
