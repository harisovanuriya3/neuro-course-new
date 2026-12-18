"use client";
import {useRef} from "react";
type Props={language?:"RU"|"EN"|"KZ"; full?:boolean};
const labels={
 RU:{title:"Видеоаватар автора",name:"Харисова Нурия Мансуровна",note:"Демонстрационный ролик автора, 10 секунд. Оригинальная звуковая дорожка; это не объяснение данной темы и не синхронизация с текстом учебника."},
 EN:{title:"Author’s video avatar",name:"Nuriya Mansurovna Kharissova",note:"Author-supplied 10-second demonstration. Original recorded sound; not a topic-specific explanation or synchronized textbook narration."},
 KZ:{title:"Автордың бейнеаватары",name:"Харисова Нурия Мансуровна",note:"Автор ұсынған 10 секундтық көрсетілім бейнесі. Түпнұсқа дыбыс; бұл тақырыптық түсіндіру емес және оқулық мәтінімен синхрондалмаған."}
};
export default function LecturerVideo({language="RU",full=false}:Props){
 const video=useRef<HTMLVideoElement>(null), t=labels[language],kind=full?"full":"theory",prefix="/assets/lecturer/kharissova-video-"+kind+"-r69";
 return <details data-lecturer-video-panel style={{margin:"16px 0",padding:12,border:"1px solid #c6d9d3",background:"#f5faf7",borderRadius:12,minWidth:0,maxWidth:"100%",boxSizing:"border-box"}} onToggle={e=>{if(!e.currentTarget.open)video.current?.pause()}}>
  <summary style={{cursor:"pointer",fontWeight:700,color:"#20594e"}}>{t.title}</summary>
  <div style={{display:"flex",flexWrap:"wrap",alignItems:"flex-start",gap:12,marginTop:12}}>
   <video ref={video} controls playsInline muted preload="none" aria-label={t.title} poster={prefix+".webp"} width={360} height={full?640:480} style={{display:"block",width:full?"min(150px,100%)":"min(170px,100%)",height:"auto",maxHeight:full?267:227,objectFit:"contain",borderRadius:8,background:"#eef4f1",flexShrink:0}} onPlay={()=>{if(typeof window!=="undefined" && window.speechSynthesis?.speaking)window.speechSynthesis.cancel()}}>
    <source src={prefix+".mp4"} type="video/mp4"/>
   </video>
   <div style={{flex:"1 1 160px",minWidth:0,overflowWrap:"anywhere",fontSize:"0.86rem",lineHeight:1.5,color:"#365a50"}}><strong>{t.name}</strong><p style={{margin:"6px 0"}}>{t.note}</p></div>
  </div>
 </details>
}
