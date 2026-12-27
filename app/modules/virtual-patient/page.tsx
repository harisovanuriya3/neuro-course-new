import Link from "next/link";
import DocumentLanguage from "../../../components/DocumentLanguage";
import ExerciseVideoShelf from "../../../components/ExerciseVideoShelf";
import { modules, type Language } from "../../../content/course";
import { listVirtualPatientCases } from "../../../content/virtual-patients";
import { isSupplementalPatientExercise, patientMaterialKind, virtualPatientCategories, type VirtualPatientCategory } from "../../../content/virtual-patient-categories";
import styles from "./patient-index.module.css";

const copy = {
  RU: { title:"Каталог учебника", note:"Выберите подраздел и модуль. Вступительное видео можно пропустить; разбор открывается после прохождения этапов.", count:"Всего материалов", core:"В основном наборе", module:"Модуль", course:"К содержанию учебника", published:"По публикации", simulation:"Симуляция", jump:"Перейти к модулю", languages:"Язык", resources:"Пациенты, лаборатории и медиа", added:"Дополнительные упражнения не входят в основной набор:" },
  EN: { title:"Course catalogue", note:"Choose a section and module. The opening video is optional; the review unlocks after the stages are complete.", count:"Total materials", core:"In the main set", module:"Module", course:"Course contents", published:"Published case", simulation:"Simulation", jump:"Jump to a module", languages:"Language", resources:"Patients, labs and media", added:"Supplementary exercises are not counted in the main set:" },
  KZ: { title:"Оқулық каталогы", note:"Бөлім мен модульді таңдаңыз. Кіріспе бейнені өткізіп жіберуге болады; талдау кезеңдер аяқталған соң ашылады.", count:"Материалдардың жалпы саны", core:"Негізгі жинақта", module:"Модуль", course:"Оқулық мазмұны", published:"Жарияланған жағдай", simulation:"Симуляция", jump:"Модульге өту", languages:"Тіл", resources:"Пациенттер, зертханалар және медиа", added:"Қосымша жаттығулар негізгі жинаққа кірмейді:" },
} as const;

export default async function VirtualPatientIndex({ searchParams }: {
  searchParams: Promise<{lang?: string | string[]; type?: string | string[]}>;
}) {
  const {lang: requested, type: requestedType} = await searchParams;
  const raw = Array.isArray(requested) ? requested[0] : requested;
  const lang: Language = raw === "EN" || raw === "KZ" ? raw : "RU";
  const t = copy[lang];
  const labels = virtualPatientCategories[lang];
  const view: VirtualPatientCategory = requestedType === "all" || requestedType === "simulation" ? requestedType : "clinical";
  const href = (language: Language, kind: VirtualPatientCategory) => `/modules/virtual-patient?lang=${language}${kind === "clinical" ? "" : "&type=" + kind}`;
  const kinds = (view === "all" ? ["clinical", "simulation"] : [view]) as ("clinical" | "simulation")[];
  const sections = modules[lang].map((title,index) => ({
    id:index+1,title,cases:listVirtualPatientCases(index+1,lang),
  }));
  const flat = sections.flatMap(m => m.cases.map(c => ({ ...c, moduleId: m.id })));
  const count = flat.length;
  const extra = flat.filter(c => isSupplementalPatientExercise(c.id)).length;
  const clinical = flat.filter(c => patientMaterialKind(c.id, c.origin, c.moduleId) === "clinical").length;
  const counts = { all: count, clinical, simulation: count - clinical };
  const filtered = sections.map(m => ({ ...m, groups: kinds.map(kind => ({
    kind,
    cases: m.cases.filter(item => patientMaterialKind(item.id, item.origin, m.id) === kind),
  })).filter(group => group.cases.length) })).filter(m => m.groups.length);
  return <main className={styles.page}>
    <DocumentLanguage language={lang} />
    <header className={styles.hero}>
      <div className={styles.links}>
        <Link href={`/?lang=${lang}#course`}>← {t.course}</Link>
        <Link href={`/resources?lang=${lang}#resource-types`}>{t.resources}</Link>
        <nav className={styles.language} aria-label={t.languages}>
          {(["RU","KZ","EN"] as const).map(code => <Link key={code} aria-current={lang===code?"page":undefined} href={href(code,view)}>{code}</Link>)}
        </nav>
      </div>
      <h1>{t.title}</h1>
      <p>{t.note}</p>
      <p>{labels.description}</p>
      <strong data-testid="vp-index-count">{view === "all" ? t.count : labels[view]}: {counts[view]}</strong>
      {view === "all" && extra > 0 && <div className={styles.countDetails}>
        <span data-testid="vp-index-main-count">{t.core}: {count - extra}</span>
        <span data-testid="vp-index-extra-count">{t.added} {extra}</span>
      </div>}
      <nav className={styles.categories} aria-label={labels.browse}>
        {(["all","clinical","simulation"] as const).map(kind => <Link key={kind} href={href(lang,kind)}
          aria-current={view === kind ? "page" : undefined} data-patient-category={kind}>
          {labels[kind]} <span>{counts[kind]}</span>
        </Link>)}
      </nav>
    </header>
    {view === "simulation" && <ExerciseVideoShelf language={lang} />}
    <nav aria-label={t.jump} className={styles.jump}>
      {filtered.map(m => <a key={m.id} href={`#module-${m.id}`} aria-label={`${t.module} ${m.id}`}>{m.id}</a>)}
    </nav>
    <div className={styles.grid}>
      {filtered.map(m => <section key={m.id} id={`module-${m.id}`} className={styles.card}>
        <h2>{m.id}. {m.title}</h2>
        {m.groups.map(group => <section key={group.kind} className={styles.caseGroup} data-patient-group={group.kind}>
          <h3>{labels[group.kind]}</h3>
          <ul>{group.cases.map(item => <li key={item.id}>
            <Link data-testid="vp-index-case" href={`/modules/${m.id}/virtual-patient?lang=${lang}&case=${encodeURIComponent(item.id)}`}>
              <span>{item.title}</span>
              <small>{isSupplementalPatientExercise(item.id) ? labels.extra : item.origin === "published-case" ? t.published : group.kind === "clinical" ? labels.fictional : t.simulation}</small>
            </Link>
          </li>)}</ul>
        </section>)}
      </section>)}
    </div>
  </main>;
}
