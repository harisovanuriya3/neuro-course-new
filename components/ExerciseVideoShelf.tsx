import Link from "next/link";
import AccessibleVideoFrame from "./AccessibleVideoFrame";
import type { Language } from "../content/course";
import { listVirtualPatientCases } from "../content/virtual-patients";
import { batchPatientMedia } from "../content/virtual-patient-batch-media";
import { patientMaterialKind } from "../content/virtual-patient-categories";

const showcase = [
  [20, "exercise-display-contrast-calibration"],
  [24, "exercise-sleep-log-clock-and-motion"],

  [2, "two-channels-shared-source"],
  [22, "respiratory-spectrum"],
  [11, "walk-tone-priority-r24"],
  [6, "exercise-paired-times-control"],
  [22, "exercise-test-movement-artifact"],
] as const;
const label = {
  RU: { heading:"Видео к упражнениям", intro:"Графики и модели в этих видео помогают с заданиями. Это не клинические истории. Здесь можно посмотреть вступление; разбор откроется в упражнении.",link:"Открыть упражнение",cc:"Русские субтитры" },
  EN: { heading:"Exercise videos", intro:"The graphs and models in these videos support the exercises; they are not clinical histories. Watch the introduction here; the exercise unlocks the review.",link:"Open the exercise",cc:"English captions" },
  KZ: { heading:"Жаттығулар бейнесі", intro:"Бейнедегі графиктер мен модельдер тапсырманы орындауға көмектеседі; олар клиникалық оқиғалар емес. Кіріспені осында көре аласыз, ал талдау жаттығуда ашылады.",link:"Жаттығуды ашу",cc:"Қазақша субтитрлер" },
} as const;
const tag={RU:"ru",EN:"en",KZ:"kk"} as const;

export default function ExerciseVideoShelf({language}:{language:Language}){
  const t=label[language],code=tag[language];
  const cards=showcase.flatMap(([moduleId,id])=>{
    const c=listVirtualPatientCases(moduleId,language).find(x=>x.id===id), media=batchPatientMedia[id];
    if(!c||!media||(!media.intro&&![2,11,22].includes(moduleId))||patientMaterialKind(id,c.origin,moduleId)!=="simulation")return [];
    return [{moduleId,id,title:c.title,stem:media.file}];
  });
  if(!cards.length)return null;
  return <section data-testid="exercise-video-shelf" aria-labelledby="exercise-video-heading" style={{padding:"1.15rem",marginTop:"1.15rem",border:"1px solid #aad0c3",borderRadius:15,background:"#f4fbf7"}}>
    <h2 id="exercise-video-heading" style={{marginTop:0}}>{t.heading}</h2>
    <p>{t.intro}</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,230px),1fr))",gap:14}}>
      {cards.map(c=><article key={c.id} style={{padding:10,background:"white",borderRadius:10,border:"1px solid #c8ddd5"}}>
        <h3 style={{marginTop:0}}>{c.title}</h3>
        <AccessibleVideoFrame language={language} sourceKey={c.stem+"-"+code}><video aria-label={c.title} controls playsInline preload="none" poster={`/media/patients/${c.stem}-intro-poster.webp`} style={{width:"100%",aspectRatio:"16/9",display:"block",background:"#193c4a"}}>
          <source src={`/media/patients/${c.stem}-intro-${code}.mp4`} type="video/mp4"/>
          <track kind="captions" srcLang={code} label={t.cc} src={`/media/patients/${c.stem}-intro-${code}.vtt`} />
        </video></AccessibleVideoFrame>
        <p><Link href={`/modules/${c.moduleId}/virtual-patient?lang=${language}&case=${c.id}`}>{t.link}</Link></p>
      </article>)}
    </div>
  </section>;
}
