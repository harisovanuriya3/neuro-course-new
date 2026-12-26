import type { Language } from "../content/course";
import { batchPatientMedia } from "../content/virtual-patient-batch-media";
import M21SupplementalVideo from "./M21SupplementalVideo";
import styles from "./UnifiedVirtualPatient.module.css";

export function PatientBatchFigure({ caseId,stageId,language }: {caseId:string;stageId:string;language:Language}) {
 const media=batchPatientMedia[caseId];
 if(!media||media.stageId!==stageId) return null;
 const c=media.copy[language];
 const vals=media.values;
 const units=media.unit==="cm"?(language==="EN"?"cm":"см"):(language==="EN"?"g/min":"г/мин");
 return <><figure data-testid="vp-batch-figure" data-kind={media.kind} className={styles.m21Figure}>
   <figcaption><strong>{c.label}</strong></figcaption>
   {media.kind==="comparison" && vals && media.max ? <ul className={styles.vpBatchBars}>{c.rows.map((line,i)=>
     <li key={line}><span>{line}</span><strong>{vals[i]} {units}</strong>
       <span className={styles.m21Track} aria-hidden="true"><span style={{width:(100*vals[i]/media.max!)+"%"}} /></span>
     </li>)}</ul> : <ol className={styles.vpBatchCompare}>{c.rows.map((text,i)=>
      <li key={text}><span className={styles.m21Node} aria-hidden="true">{i+1}</span>{text}</li>)}</ol>}
   <p>{c.note}</p>
 </figure><M21SupplementalVideo key={language} stageExcerpt caseId={caseId} language={language} title={c.label} summary={c.note} /></>;
}
