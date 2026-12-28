import Link from "next/link";
import Image from "next/image";
import LecturerVideo from "../components/LecturerVideo";
import PrefaceNarration from "../components/PrefaceNarration";
import { moduleOutcomes, preface } from "../content/preface";
import DocumentLanguage from "../components/DocumentLanguage";
import { interfaceText, htmlLanguage } from "../lib/interface";
import styles from "./CourseLayout.module.css";
import { loginHref } from "../lib/accountNavigation";

import { modules, type Language as Lang } from "../content/course";

const ui: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    module: string;
    open: string;
    exam: string;
    examDescription: string;
    login: string;
    dashboard: string;
  }
> = {
  RU: {
    title: "Нейрофизиология: 25 модулей",
    subtitle: "Выберите тему. В каждом модуле есть короткое объяснение, практика, задачи, лаборатория и самопроверка.",
    module: "Модуль",
    open: "Начать модуль →",
    exam: "Экзаменационный центр",
    examDescription: "Когда будете готовы, проверьте себя без подсказок. Разбор появится после завершения.",
    login: "Войти", dashboard: "Личный кабинет",
  },

  KZ: {
    title: "Нейрофизиология: 25 модуль",
    subtitle: "Тақырыпты таңдаңыз. Әр модульде қысқа түсіндіру, практика, есептер, зертхана және өзін-өзі тексеру бар.",
    module: "Модуль",
    open: "Модульді бастау →",
    exam: "Емтихан орталығы",
    examDescription: "Дайын болғанда кеңессіз өзіңізді тексеріңіз. Талдау аяқталғаннан кейін ашылады.",
    login: "Кіру", dashboard: "Жеке кабинет",
  },

  EN: {
    title: "Neurophysiology: 25 modules",
    subtitle: "Choose a topic. Each module includes a short explanation, practice, cases, a lab, and self-checks.",
    module: "Module",
    open: "Start module →",
    exam: "Exam Center",
    examDescription: "When you are ready, check yourself without hints. Review appears after you finish.",
    login: "Sign in", dashboard: "Dashboard",
  },
};

type PageProps = {
  searchParams: Promise<{
    lang?: string | string[];
  }>;
};

export default async function HomePage({
  searchParams,
}: PageProps) {
  const { lang: requestedLang } = await searchParams;

  const rawLang = Array.isArray(requestedLang)
    ? requestedLang[0]
    : requestedLang;

  const lang: Lang =
    rawLang === "KZ" || rawLang === "EN"
      ? rawLang
      : "RU";

  const t = ui[lang];
  const intro = preface[lang];

  return (
    <main
      className={`${styles.page} ${styles.cover}`}
      lang={htmlLanguage[lang]}
      style={{
        minHeight: "100vh",
        padding: "48px 36px 70px",
        backgroundColor: "#f2f7fb",
        color: "#003f73",
      }}
    >
      <DocumentLanguage language={lang} />
      <section
        style={{
          maxWidth: "1500px",
          margin: "0 auto",
        }}
      >
        <nav aria-label={lang === "RU" ? "Быстрый доступ" : lang === "EN" ? "Quick access" : "Жылдам өту"} style={{display:"flex",justifyContent:"center",gap:12,flexWrap:"wrap",marginBottom:24}}>
          <Link href={`/calendar?lang=${lang}`} style={{padding:"12px 18px",background:"#fff",border:"1px solid #9fbdd1",borderRadius:12,fontWeight:700,color:"#064c78"}}>{lang === "RU" ? "📅 Учебный календарь" : lang === "EN" ? "📅 Study calendar" : "📅 Оқу күнтізбесі"}</Link>
          <a href="#course" style={{padding:"12px 18px",background:"#fff",border:"1px solid #9fbdd1",borderRadius:12,color:"#064c78"}}>{lang === "RU" ? "Все 25 модулей" : lang === "EN" ? "All 25 modules" : "Барлық 25 модуль"}</a>
        </nav>
        {/* Языки */}
        <nav
          aria-label={interfaceText[lang].language}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "18px",
            marginBottom: "28px",
          }}
        >
          {(["RU", "KZ", "EN"] as const).map((code) => (
            <Link
              key={code}
              href={`/?lang=${code}#preface`}
              aria-current={lang === code ? "page" : undefined}
              style={{
                color: "#005b9f",
                fontWeight: lang === code ? 700 : 500,
              }}
            >
              {code}
            </Link>
          ))}
        </nav>


        {/* Заголовок */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "36px",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "34px",
              lineHeight: 1.2,
              color: "#004b87",
            }}
          >
            {t.title}
          </h1>

          <p
            style={{
              marginTop: "14px",
              fontSize: "18px",
              color: "#60758a",
            }}
          >
            {t.subtitle}
          </p>
          <p>{interfaceText[lang].author}: {interfaceText[lang].authorName}</p>
          <div className={styles.entryCards} data-testid="course-entries">
            <Link href={`/modules/1/objectives?lang=${lang}`} data-testid="guest-entry">
              <strong>{lang==="RU"?"Гостевой вход":lang==="KZ"?"Қонақ ретінде кіру":"Guest access"}</strong>
              <span>{lang==="RU"?"Открыть учебник без регистрации":lang==="KZ"?"Оқулықты тіркелмей ашу":"Open the textbook without signing in"}</span>
            </Link>
            <Link href={loginHref(lang)} data-testid="student-entry">
              <strong>{lang==="RU"?"Вход для студентов":lang==="KZ"?"Студенттерге кіру":"Student sign-in"}</strong>
              <span>{lang==="RU"?"Войти в личный кабинет":lang==="KZ"?"Жеке кабинетке кіру":"Sign in to your dashboard"}</span>
            </Link>
          </div>
        </div>

        <section id="preface" className={styles.preface} aria-labelledby="preface-heading" data-testid="course-preface">
          <div className={styles.prefaceBody}>
            <p className={styles.prefaceEyebrow}>{intro.eyebrow}</p>
            <h2 id="preface-heading">{intro.heading}</h2>
            {intro.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <p className={styles.prefaceVoiceNote}>{intro.voiceNote}{" "}
              <a href="#author-avatar">{lang==="RU"?"К видеоаватару автора":lang==="KZ"?"Автордың бейнеаватарына өту":"Go to the author’s video avatar"}</a>
            </p>
            <PrefaceNarration language={lang} lines={[intro.heading, ...intro.paragraphs]} label={intro.listen} />
          </div>
          <div id="author-avatar" className={styles.prefaceFigure}>
            <LecturerVideo key={lang} language={lang} full />
            <figure style={{margin:0}}>
            <Image src="/images/module1/virtual-mentor-clinic.png" alt="" width={1448} height={1086}
              sizes="(max-width: 780px) 100vw, 315px" />
            <figcaption>{intro.speaker}</figcaption>
            </figure>
          </div>
        </section>

        <nav aria-label={lang === "RU" ? "Ресурсы учебных модулей" : lang === "KZ" ? "Оқу модульдерінің ресурстары" : "Module learning resources"} style={{display:"flex",justifyContent:"center",margin:"0 auto 24px",maxWidth:480}}>
          <Link href={`/resources?lang=${lang}`} style={{padding:"14px 22px",minWidth:220,textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"clamp(12px, 2.8vw, 17px)",lineHeight:1.25,borderRadius:"10px",background:"#eaf7fb",color:"#005b96",border:"1px solid #8fc2d7",fontWeight:800,textDecoration:"none"}}>{lang === "RU" ? "Медиатека" : lang === "KZ" ? "Медиатека" : "Media library"}</Link>
        </nav>

        <nav className={styles.modeLinks} aria-label={lang==="RU"?"Способ навигации":lang==="KZ"?"Навигация тәсілі":"Ways to browse"}>
          <a href="#course">{lang==="RU"?"По модулям":lang==="KZ"?"Модульдер бойынша":"By module"}</a>
          <Link href={`/sections?lang=${lang}`} data-testid="sections-entry">{lang==="RU"?"По разделам: теория, практика, задачи…":lang==="KZ"?"Бөлімдер бойынша: теория, практика, есептер…":"By section: theory, practice, cases…"}</Link>
          <Link href={`/modules/1/progress?lang=${lang}`} data-testid="course-progress-entry">{lang==="RU"?"Панель выполнения заданий":lang==="KZ"?"Тапсырмалардың орындалуы":"Task progress"}</Link>
        </nav>
        <section id="course" aria-labelledby="course-contents">
        <header className={styles.prefaceContents}>
          <h2 id="course-contents">{intro.contents}</h2>
          <p>{intro.contentsHint}</p>
        </header>
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 270px), 1fr))",
            gap: "18px",
          }}
        >
          {modules[lang].map((title, index) => {
            const moduleNumber = index + 1;

            return (
              <article
                key={moduleNumber}
                style={{
                  background: "#ffffff",
                  border: "1px solid #d5e1eb",
                  borderRadius: "16px",
                  padding: "26px 20px",
                  minHeight: "170px",
                  boxShadow:
                    "0 4px 12px rgba(0, 60, 100, 0.06)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "#7890a6",
                    marginBottom: "10px",
                  }}
                >
                  {t.module} {moduleNumber}
                </div>

                <h3
                  style={{
                    margin: 0,
                    fontSize: "19px",
                    lineHeight: 1.35,
                    color: "#003f73",
                  }}
                >
                  {moduleNumber}. {title}
                </h3>
                <p className={styles.outcome} data-testid="module-outcome">
                  {moduleOutcomes[index]?.summary[lang]}
                </p>

                <Link
                  href={`/modules/${moduleNumber}?lang=${lang}`}
                  aria-label={`${t.open} ${moduleNumber}. ${title}`}
                  data-module-entry={moduleNumber}
                  style={{
                    display: "inline-block",
                    marginTop: "auto",
                    paddingTop: "16px",
                    color: "#0067ad",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  {t.open}
                </Link>
              </article>
            );
          })}
        </div>
        </section>
        <section style={{ marginTop: "32px", background: "#ffffff", border: "2px solid #b9d3e6", borderRadius: "18px", padding: "26px" }}>
          <h2 style={{ marginTop: 0 }}>{t.exam}</h2>
          <p style={{ color: "#60758a" }}>{t.examDescription}</p>
          <Link href={`/exam?lang=${lang}`} style={{ color: "#0067ad", fontWeight: 700, textDecoration: "none" }}>
            {t.exam} →
          </Link>
        </section>
      </section>
    </main>
  );
}
