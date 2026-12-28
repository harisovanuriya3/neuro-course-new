"use client";

import { useState } from "react";
import { getEarlyClinicalMedia, getPatientMedia } from "../content/virtual-patient-batch-media";
import type { Language } from "../content/course";
import openings from "../content/patient-preview-openings.json";
import AccessibleVideoFrame from "./AccessibleVideoFrame";
import styles from "./UnifiedVirtualPatient.module.css";

const copy = {
 RU: {previewTranscript:"Прочитать вступление без видео", previewFailed:"Не удалось воспроизвести видео. Текст вступления доступен ниже.", intro:"Предпросмотр", title:"Видеоразбор", clip:"Фрагмент этапа", narration:"Озвучка и субтитры · Три языка", audio:"Язык видео", transcript:"Краткий разбор без видео", failed:"Не удалось воспроизвести видео. Краткий разбор доступен ниже.", caption:"Русские субтитры"},
 EN: {previewTranscript:"Read the introduction without video", previewFailed:"The video could not be played. The introduction is available below.", intro:"Preview", title:"Video review", clip:"Stage video excerpt", narration:"Narration and captions · Three languages", audio:"Video language", transcript:"Read the summary without video", failed:"The video could not be played. The summary is available below.", caption:"English subtitles"},
 KZ: {previewTranscript:"Кіріспені бейнесіз оқу", previewFailed:"Бейне ойнатылмады. Кіріспе мәтіні төменде берілген.", intro:"Алдын ала көру", title:"Бейнеталдау", clip:"Кезеңнің бейнеүзіндісі", narration:"Дыбыстау және субтитрлер · Үш тіл", audio:"Бейне тілі", transcript:"Қысқаша талдауды бейнесіз оқу", failed:"Бейне ойнатылмады. Төменде қысқаша талдауды оқуға болады.", caption:"Қазақша субтитрлер"},
} as const;

const files: Record<string,string> = {
 "flavor-without-aroma-r1": "m21-flavor-review",
 "vestibular-caloric-conversion-published": "m21-vestibular-review",
};

const languageName = { RU:"Русский", EN:"English", KZ:"Қазақша" } as const;

export default function M21SupplementalVideo({ moduleId, caseId, language, title, summary, summaryByLanguage, stageExcerpt = false, previewIntro = false, previewPublished = false }: {moduleId?:number; caseId:string; language:Language; title:string; summary:string; summaryByLanguage?:Record<Language,string>; stageExcerpt?:boolean; previewIntro?:boolean; previewPublished?:boolean}) {
 const [audioLanguage,setAudioLanguage] = useState<Language>(language);
 const [failed,setFailed] = useState(false);
 const [started,setStarted] = useState(false);
 const early=getEarlyClinicalMedia(moduleId,caseId);
 const batch=getPatientMedia(moduleId,caseId);
 const opening = previewPublished ? openings.published : openings.simulation;
 const name=previewIntro ? (batch?.intro ? batch.file : opening.media) : stageExcerpt ? batch?.file : (early?.file ?? files[caseId] ?? batch?.file);
 if (!name) return null;
 const c=copy[language];
 const label=(previewIntro ? c.intro : stageExcerpt ? c.clip : c.title)+": "+title;
 const code=audioLanguage==="KZ"?"kk":audioLanguage.toLowerCase();
 const transcript=previewIntro ? (batch?.intro?.[audioLanguage] ?? opening.intro[code as keyof typeof opening.intro][1]) : (summaryByLanguage?.[audioLanguage] ?? summary);
 const path="/media/patients/"+name+(previewIntro?"-intro":stageExcerpt?"-excerpt":"")+"-"+code;
 const player = <video key={code} className={styles.m21WideVideo} aria-label={label} controls playsInline poster={previewIntro ? "/media/patients/"+name+"-intro-poster.webp" : undefined} preload="none" width={960} height={540} onError={()=>setFailed(true)} onPlay={previewIntro ? ()=>setStarted(true) : undefined}>
     <source src={path+".mp4"} type="video/mp4" onError={()=>setFailed(true)} />
     {!batch?.burnedCaptions && <track kind="captions" srcLang={code} label={copy[audioLanguage].caption} src={path+".vtt"} default />}
   </video>;
 return <section data-testid={previewIntro ? "vp-preview-player" : stageExcerpt ? "vp-case-clip" : "vp-case-video"} aria-label={label} className={styles.caseVideo}>
   <h4>{label}</h4><p>{c.narration}</p>
   <label className={styles.m21AudioLanguage}>{c.audio}
     <select value={audioLanguage} onChange={event=>{
       const next=event.currentTarget.value;
       if (next==="RU"||next==="EN"||next==="KZ") {setFailed(false);setStarted(false);setAudioLanguage(next);}
     }}>
       {(["RU","EN","KZ"] as const).map(lang=><option key={lang} value={lang}>{languageName[lang]}</option>)}
     </select>
   </label>
   <AccessibleVideoFrame language={language} sourceKey={path} burnedCaptions={batch?.burnedCaptions}>
   {previewIntro ? <div className={styles.previewFrame}>
     {!started && !failed && <span className={styles.previewCoverTitle} aria-hidden="true">{c.intro}</span>}
     {player}
   </div> : player}
   </AccessibleVideoFrame>
   {failed&&<p role="status">{previewIntro ? c.previewFailed : c.failed}</p>}
   <details><summary>{previewIntro ? c.previewTranscript : c.transcript}</summary><p lang={previewIntro ? code : undefined} style={batch?.burnedCaptions ? {whiteSpace:"pre-line"} : undefined}>{transcript}</p></details>
 </section>;
}
