import Link from "next/link";
import DocumentLanguage from "../../components/DocumentLanguage";
import { modules } from "../../content/course";
import { isSection, sections } from "../../content/sections";
import { normalizeLanguage } from "../../lib/interface";
import styles from "./sections.module.css";

const labels={
 RU:{title:"Учебные материалы по разделам",home:"К оглавлению по модулям",choose:"Выберите раздел, затем модуль",module:"Модуль",media:"Общая медиатека",labs:"Все лаборатории",patients:"Все виртуальные пациенты",practice:"Самопроверка и учебные тесты"},
 EN:{title:"Browse by section",home:"Back to contents by module",choose:"Choose a section, then a module",module:"Module",media:"Media library",labs:"All laboratories",patients:"All virtual patients",practice:"Self-checks and practice tests"},
 KZ:{title:"Оқу материалдары бөлімдер бойынша",home:"Модульдер мазмұнына оралу",choose:"Алдымен бөлімді, содан кейін модульді таңдаңыз",module:"Модуль",media:"Жалпы медиатека",labs:"Барлық зертханалар",patients:"Барлық виртуалды пациенттер",practice:"Өзін-өзі тексеру және оқу тесттері"},
} as const;
const pick=(v?:string|string[])=>Array.isArray(v)?v[0]:v;
export default async function SectionsPage({searchParams}:{searchParams:Promise<{lang?:string|string[],kind?:string|string[]}>}){
 const query=await searchParams, lang=normalizeLanguage(pick(query.lang)), q=pick(query.kind), kind=q&&isSection(q)?q:"theory", t=labels[lang];
 const current=sections.find(section=>section.slug===kind)!;
 const href=(slug:string,language:string=lang)=>`/sections?lang=${language}&kind=${slug}#section-modules`;
 return <main className={styles.page}><DocumentLanguage language={lang}/>
  <header className={styles.hero}>
   <div className={styles.top}><Link href={`/?lang=${lang}#course`}>{t.home}</Link>
    <nav aria-label="RU / KZ / EN" className={styles.top}>{(["RU","KZ","EN"] as const).map(l=><Link key={l} href={href(kind,l)} aria-current={l===lang?"page":undefined}>{l}</Link>)}</nav></div>
   <h1>{t.title}</h1><p>{t.choose}</p>
  </header>
  <nav className={styles.tabs} aria-label={t.title}>
   {sections.map(s=><Link key={s.slug} href={href(s.slug)} aria-current={s.slug===kind?"page":undefined}><span aria-hidden="true">{s.icon} </span>{s.title[lang]}</Link>)}
  </nav>
  <section id="section-modules" aria-labelledby="section-title" className={styles.area}>
   <h2 id="section-title">{kind==="tests"?t.practice:current.title[lang]}</h2><p>{current.description[lang]}</p>
   <p className={styles.top}>
    {kind==="media"&&<Link href={`/resources?lang=${lang}#module-resources`}>{t.media}</Link>}
    {kind==="interactive"&&<Link href={`/resources?lang=${lang}#laboratories`}>{t.labs}</Link>}
    {kind==="virtual-patient"&&<Link href={`/modules/virtual-patient?lang=${lang}`}>{t.patients}</Link>}
   </p>
   <ol className={styles.grid}>{modules[lang].map((title,i)=><li key={i}><Link href={`/modules/${i+1}/${kind}?lang=${lang}`} data-section-module={i+1}><small>{t.module} {i+1}</small>{title}</Link></li>)}</ol>
  </section>
 </main>;
}
