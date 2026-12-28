"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import type { Language } from "../content/course";
import { readCourseProgress } from "../lib/courseProgress";
import { sections } from "../content/sections";
const copy={
 RU:{title:"Панель выполнения заданий",map:"Карта 17 разделов",visited:"открыто разделов",note:"Просмотр разделов и результаты заданий учитываются отдельно."},
 EN:{title:"Task progress",map:"17-section learning map",visited:"sections opened",note:"Section visits and task results are tracked separately."},
 KZ:{title:"Тапсырмалардың орындалуы",map:"17 бөлімнің оқу картасы",visited:"бөлім ашылды",note:"Бөлімдерді қарау мен тапсырма нәтижелері бөлек есептеледі."},
} as const;
export default function TaskProgressLink({moduleId,language}:{moduleId:number;language:Language}){
 const [opened,setOpened]=useState<number|null>(null), t=copy[language];
 useEffect(()=>{const read=()=>setOpened(readCourseProgress().visitedSections[String(moduleId)]?.length??0);
 read();window.addEventListener("focus",read);window.addEventListener("pageshow",read);
 return()=>{window.removeEventListener("focus",read);window.removeEventListener("pageshow",read)}},[moduleId]);
 return <div data-testid="task-progress-panel" style={{display:"flex",alignItems:"baseline",flexWrap:"wrap",gap:"6px 12px",margin:"0 0 12px",padding:"10px 13px",border:"1px solid #c9deeb",borderRadius:10,background:"#f1f8fc",color:"#234a62"}}>
  <Link href={`/modules/${moduleId}/progress?lang=${language}`} style={{fontWeight:750,color:"#064f74"}}>{t.title}</Link>
  <Link href={`/modules/${moduleId}?lang=${language}#learning-map`} style={{color:"#064f74"}}>{t.map}</Link>
  {opened!==null&&<span>{opened}/{sections.length} · {t.visited}</span>}
  <small style={{flexBasis:"100%"}}>{t.note}</small>
 </div>;
}
