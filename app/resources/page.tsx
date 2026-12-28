import EEGSignalPath from "../../components/EEGSignalPath";
import EvokedPotentialInfographic from "../../components/EvokedPotentialInfographic";
import ReflexArcFigure from "../../components/ReflexArcFigure";
import StretchReflexFigure from "../../components/StretchReflexFigure";
import Link from "next/link";
import ResourceLab from "../../components/ResourceLab";
import DocumentLanguage from "../../components/DocumentLanguage";
import OrganizationAnimation from "../../components/OrganizationAnimation";
import FoundationMediaAnimation from "../../components/FoundationMediaAnimation";
import AnatomyReference from "../../components/AnatomyReference";
import AdvancedAnatomyReference from "../../components/AdvancedAnatomyReference";
import UnifiedVirtualPatient from "../../components/UnifiedVirtualPatient";
import VisualPathwayLocalizer from "../../components/VisualPathwayLocalizer";
import FoundationVisual from "../../components/FoundationVisual";
import SechenovExperiment from "../../components/SechenovExperiment";
import { modules, type Language } from "../../content/course";
import styles from "./resources.module.css";

type PageProps = {
  searchParams: Promise<{ lang?: string | string[]; lab?: string | string[] }>;
};

const copy = {
  RU: {
    title: "Библиотека интерактивных ресурсов",
    intro: "Все анимации, анатомические материалы, виртуальные лаборатории и виртуальные пациенты собраны по модулям. Те же материалы остаются внутри соответствующих модулей.",
    back: "← К содержанию курса",
    module: "Модуль",
    openModule: "Открыть модуль",
    media: "Медиаматериалы и анимации",
    theory: "Теория и иллюстрации", practice: "Практика и иллюстрации", walkthrough: "Пошаговый разбор (не видеоанимация)",
    lab: "Виртуальная лаборатория",
    patient: "Виртуальный пациент",
    patientPreview: "Открыть виртуального пациента прямо в медиатеке",
    anatomy: "Анатомическая опора",
    expand: "Открыть изображения, анимации и лаборатории",
    note: "Нажмите на название модуля, чтобы открыть его изображения и интерактивные материалы. Первый модуль уже раскрыт.",
  },
  KZ: {
    title: "Интерактивті ресурстар кітапханасы",
    intro: "Барлық анимациялар, анатомиялық материалдар, виртуалды зертханалар және виртуалды пациенттер модульдер бойынша жинақталған. Сол материалдар тиісті модульдердің ішінде де сақталады.",
    back: "← Курс мазмұнына",
    module: "Модуль",
    openModule: "Модульді ашу",
    media: "Медиа және анимациялар",
    theory: "Теория және иллюстрациялар", practice: "Практика және иллюстрациялар", walkthrough: "Кезеңдік түсіндіру (бейнеанимация емес)",
    lab: "Виртуалды зертхана",
    patient: "Виртуалды пациент",
    patientPreview: "Виртуалды пациентті медиатекада ашу",
    anatomy: "Анатомиялық тірек",
    expand: "Суреттерді, анимациялар мен зертханаларды ашу",
    note: "Суреттер мен интерактивті материалдарды көру үшін модульді ашыңыз. Бірінші модуль ашық.",
  },
  EN: {
    title: "Interactive Resource Library",
    intro: "Animations, anatomical references, virtual laboratories, and virtual patients are organized by module. The same resources remain available inside their corresponding modules.",
    back: "← Back to course contents",
    module: "Module",
    openModule: "Open module",
    media: "Media and animations",
    theory: "Theory and illustrations", practice: "Practice and illustrations", walkthrough: "Step-by-step walkthrough (not video animation)",
    lab: "Virtual laboratory",
    patient: "Virtual patient",
    patientPreview: "Open the virtual patient within the media library",
    anatomy: "Anatomical reference",
    expand: "Open images, animations and laboratories",
    note: "Open a module to see its images and interactive resources. The first module is expanded.",
  },
} satisfies Record<Language, Record<string, string>>;

const hubCopy = {
  RU:{title:"Пациенты, лаборатории и медиа", patients:"Все виртуальные пациенты", labs:"Все лаборатории", media:"Медиаматериалы по модулям", lab:"Открыть лабораторию здесь", interactive:"Интерактивная схема модуля 1", openModuleLab:"Открыть в модуле", hide:"К списку лабораторий", choose:"Лаборатории по модулям"},
  EN:{title:"Patients, laboratories and media", patients:"All virtual patients", labs:"All laboratories", media:"Media by module", lab:"Open the lab here", interactive:"Module 1 interactive diagram", openModuleLab:"Open in the module", hide:"Back to laboratory list", choose:"Laboratories by module"},
  KZ:{title:"Пациенттер, зертханалар және медиа", patients:"Барлық виртуалды пациенттер", labs:"Барлық зертханалар", media:"Модульдер бойынша медиа", lab:"Зертхананы осында ашу", interactive:"1-модульдің интерактивті сызбасы", openModuleLab:"Модульде ашу", hide:"Зертханалар тізіміне оралу", choose:"Модульдер бойынша зертханалар"},
} as const;

export default async function ResourcesPage({ searchParams }: PageProps) {
  const { lang: requested, lab } = await searchParams;
  const raw = Array.isArray(requested) ? requested[0] : requested;
  const lang: Language = raw === "KZ" || raw === "EN" ? raw : "RU";
  const t = copy[lang];
  const h = hubCopy[lang];
  const rawLab=Array.isArray(lab) ? lab[0] : lab;
  const selectedLab=rawLab && /^(?:[1-9]|1[0-9]|2[0-5])$/.test(rawLab) ? Number(rawLab) : null;

  return (
    <main className={styles.page}>
      <DocumentLanguage language={lang} />
      <p style={{padding:"12px 20px"}}><Link href={`/exam?lang=${lang}`}>{lang === "RU" ? "Перейти в экзаменационный центр" : lang === "EN" ? "Open final exam center" : "Емтихан орталығына өту"}</Link></p>
      <header className={styles.hero}>
        <div className={styles.topline}>
          <Link href={`/?lang=${lang}#course`}>{t.back}</Link>
          <nav aria-label="Language" className={styles.languages}>
            {(["RU", "KZ", "EN"] as const).map(code => (
              <Link key={code} href={`/resources?lang=${code}${selectedLab ? "&lab="+selectedLab+"#resource-lab" : ""}`} aria-current={lang === code ? "page" : undefined}>{code}</Link>
            ))}
          </nav>
        </div>
        <p className={styles.kicker}>25 × {t.module}</p>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <p className={styles.reviewNote}>{t.note}</p>
      </header>

      <section className={styles.card} id="resource-types">
        <h2>{h.title}</h2>
        <nav className={styles.actions} aria-label={h.title}>
          <Link href={`/modules/virtual-patient?lang=${lang}`}>{h.patients}</Link>
          <a href="#laboratories">{h.labs}</a>
          <a href="#module-resources">{h.media}</a>
        </nav>
      </section>
      <section className={styles.card} id="laboratories">
        <h2>{h.choose}</h2>
        <nav className={styles.jump} aria-label={h.choose}>
          {modules[lang].map((title,index) => <Link key={title} aria-label={`${t.module} ${index+1}: ${title}`} href={`/resources?lang=${lang}&lab=${index+1}#resource-lab`}>{index+1}</Link>)}
        </nav>
        {selectedLab && <section id="resource-lab" data-testid="resource-lab-view">
          <h3>{selectedLab===1?h.interactive:modules[lang][selectedLab-1]}</h3>
          <div className={styles.actions}>
            <Link href={`/modules/${selectedLab}/interactive?lang=${lang}`}>{h.openModuleLab}</Link>
            <Link href={`/resources?lang=${lang}#laboratories`}>{h.hide}</Link>
            <a href={`#module-${selectedLab}`}>{t.patient} · {t.media}</a>
          </div>
          <ResourceLab moduleId={selectedLab} language={lang} />
        </section>}
      </section>

      <nav id="module-resources" className={styles.jump} aria-label={t.title}>
        {modules[lang].map((_, index) => <a key={index} href={`#module-${index + 1}`}>{index + 1}</a>)}
      </nav>

      <div className={styles.grid}>
        {modules[lang].map((title, index) => {
          const moduleId = index + 1;
          return (
            <article className={styles.card} id={`module-${moduleId}`} key={moduleId}>
              <div className={styles.cardHeader}>
                <div>
                  <span>{t.module} {moduleId}</span>
                  <h2>{title}</h2>
                </div>
                <Link className={styles.moduleLink} href={`/modules/${moduleId}?lang=${lang}`}>{t.openModule}</Link>
              </div>

              <div className={styles.actions}>
                <Link href={`/modules/${moduleId}/theory?lang=${lang}`}>{t.theory}</Link>
                <Link href={`/modules/${moduleId}/practice?lang=${lang}`}>{t.practice}</Link>
                <Link href={`/modules/${moduleId}/media?lang=${lang}`}>{t.media}</Link>
                <Link href={`/modules/${moduleId}/interactive?lang=${lang}`}>{t.lab}</Link>
                <Link href={`/resources?lang=${lang}&lab=${moduleId}#resource-lab`}>{moduleId===1?h.interactive:h.lab}</Link>
                <Link href={`/modules/${moduleId}/virtual-patient?lang=${lang}`}>{t.patient}</Link>
              </div>

              {moduleId === 2 && <><EEGSignalPath language={lang} media/><EvokedPotentialInfographic language={lang} library/></>}
              {moduleId === 7 && <ReflexArcFigure language={lang} library />}
              {moduleId === 9 && <StretchReflexFigure language={lang} library />}
              <section className={styles.anatomyPanel} aria-label={t.anatomy}>
                <AnatomyReference moduleId={moduleId} language={lang} />
                <AdvancedAnatomyReference moduleId={moduleId} language={lang} />
              </section>
              <details className={styles.preview} open={moduleId === 1}>
                <summary>{t.expand}</summary>
                <div className={styles.previewBody}>
                  {moduleId === 1
                    ? <OrganizationAnimation language={lang} />
                    : <section aria-label={t.walkthrough}><p style={{fontWeight:700}}>{t.walkthrough}</p><FoundationMediaAnimation moduleId={moduleId} language={lang} /></section>}
                  {moduleId > 1 && <section className={styles.labPanel} aria-label={t.lab}>
                    <FoundationVisual moduleId={moduleId} language={lang} />
                    {moduleId === 7 && <SechenovExperiment language={lang} />}
                  </section>}
                  {moduleId === 20 && (
                    <section aria-label={lang === "RU" ? "Зрительные пути и локализация поражений" : lang === "EN" ? "Visual pathways and lesion localization" : "Көру жолдары және зақымды анықтау"}>
                      <VisualPathwayLocalizer language={lang} />
                    </section>
                  )}
                  <details className={styles.preview}>
                    <summary>{t.patientPreview}</summary>
                    <UnifiedVirtualPatient moduleId={moduleId} language={lang} />
                  </details>
                </div>
              </details>
            </article>
          );
        })}
      </div>
    </main>
  );
}
