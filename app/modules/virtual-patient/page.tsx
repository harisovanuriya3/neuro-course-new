import Link from "next/link";
import DocumentLanguage from "../../../components/DocumentLanguage";
import { modules, type Language } from "../../../content/course";
import { listVirtualPatientCases } from "../../../content/virtual-patients";
import styles from "./patient-index.module.css";

const copy = {
  RU: { title:"Все виртуальные пациенты", note:"Выберите модуль и откройте нужный случай. В каждом случае шесть этапов, вступительное видео можно пропустить.", count:"Всего случаев", module:"Модуль", course:"К содержанию учебника", clinical:"По публикации", simulation:"Симуляция", jump:"Перейти к модулю", languages:"Язык", resources:"Пациенты, лаборатории и медиа" },
  EN: { title:"All virtual patients", note:"Choose a module and open a case. Each case has six stages, and the opening video is optional.", count:"Total cases", module:"Module", course:"Course contents", clinical:"Published case", simulation:"Simulation", jump:"Jump to a module", languages:"Language", resources:"Patients, labs and media" },
  KZ: { title:"Барлық виртуалды пациенттер", note:"Модульді таңдап, қажетті жағдайды ашыңыз. Әр жағдайда алты кезең бар, кіріспе бейнені өткізіп жіберуге болады.", count:"Жағдайлардың жалпы саны", module:"Модуль", course:"Оқулық мазмұны", clinical:"Жарияланған жағдай", simulation:"Симуляция", jump:"Модульге өту", languages:"Тіл", resources:"Пациенттер, зертханалар және медиа" },
} as const;

export default async function VirtualPatientIndex({ searchParams }: {
  searchParams: Promise<{lang?: string | string[]}>;
}) {
  const {lang: requested} = await searchParams;
  const raw = Array.isArray(requested) ? requested[0] : requested;
  const lang: Language = raw === "EN" || raw === "KZ" ? raw : "RU";
  const t = copy[lang];
  const sections = modules[lang].map((title,index) => ({
    id:index+1,title,cases:listVirtualPatientCases(index+1,lang),
  }));
  const count = sections.reduce((n, section) => n + section.cases.length, 0);
  return <main className={styles.page}>
    <DocumentLanguage language={lang} />
    <header className={styles.hero}>
      <div className={styles.links}>
        <Link href={`/?lang=${lang}#course`}>← {t.course}</Link>
        <Link href={`/resources?lang=${lang}#resource-types`}>{t.resources}</Link>
        <nav className={styles.language} aria-label={t.languages}>
          {(["RU","KZ","EN"] as const).map(code => <Link key={code} aria-current={lang===code?"page":undefined} href={`/modules/virtual-patient?lang=${code}`}>{code}</Link>)}
        </nav>
      </div>
      <h1>{t.title}</h1>
      <p>{t.note}</p>
      <strong data-testid="vp-index-count">{t.count}: {count}</strong>
    </header>
    <nav aria-label={t.jump} className={styles.jump}>
      {sections.map(m => <a key={m.id} href={`#module-${m.id}`} aria-label={`${t.module} ${m.id}`}>{m.id}</a>)}
    </nav>
    <div className={styles.grid}>
      {sections.map(m => <section key={m.id} id={`module-${m.id}`} className={styles.card}>
        <h2>{m.id}. {m.title}</h2>
        <ul>{m.cases.map(item => <li key={item.id}>
          <Link data-testid="vp-index-case" href={`/modules/${m.id}/virtual-patient?lang=${lang}&case=${encodeURIComponent(item.id)}`}>
            <span>{item.title}</span>
            <small>{item.origin === "published-case" ? t.clinical : t.simulation}</small>
          </Link>
        </li>)}</ul>
      </section>)}
    </div>
  </main>;
}
