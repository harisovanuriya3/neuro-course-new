"use client";

import { useState } from "react";
import type { Language } from "../content/course";
import AccessibleVideoFrame from "./AccessibleVideoFrame";
import styles from "./UnifiedVirtualPatient.module.css";

const clip = "/media/patients/m21-auditory-review-ru.mp4";

const copy = {
  RU: {
    title: "Видеоразбор: «Слышу, но не различаю слова»",
    language: "1 мин 16 с · Озвучка на русском",
    captions: "Русские субтитры",
    text: "Краткий разбор без видео",
    takeaway: "В описанном случае было небольшое снижение слуха справа, а разборчивость речи составила 40%. Отоакустическая эмиссия регистрировалась, но синхронный стволовой ответ справа не был зарегистрирован. Эти тесты измеряют разные функции; сами по себе результаты не определяют точное место или причину нарушения.",
    error: "Не удалось воспроизвести видео. Краткий разбор доступен ниже.",
  },
  EN: {
    title: "Video review: Hearing sounds but struggling to make out words",
    language: "1 min 16 sec · Russian narration",
    captions: "English subtitles",
    text: "Read the summary without video",
    takeaway: "The report describes mild right-sided hearing loss and a speech discrimination score of 40%. Otoacoustic emissions were present, but a synchronized right-sided auditory brainstem response was not recorded. The tests probe different functions; these findings alone do not establish the exact site or cause.",
    error: "The video could not be played. The summary is available below.",
  },
  KZ: {
    title: "Бейнеталдау: «Дыбысты естимін, бірақ сөздерді ажырата алмаймын»",
    language: "1 мин 16 с · Орысша дыбысталған",
    captions: "Қазақша субтитрлер",
    text: "Қысқаша талдауды бейнесіз оқу",
    takeaway: "Мақалада оң жақтағы естудің жеңіл төмендеуі және сөздерді ажырату көрсеткішінің 40% болғаны сипатталған. Отоакустикалық эмиссия тіркелген, бірақ оң жақтағы синхронды есту-ми бағаны жауабы тіркелмеген. Бұл сынақтар әртүрлі функцияларды бағалайды; олардың нәтижелері бұзылыстың нақты орнын немесе себебін өздігінен анықтамайды.",
    error: "Бейне ойнатылмады. Төменде қысқаша талдауды оқуға болады.",
  },
} as const;

export default function AuditoryCaseVideo({ language }: { language: Language }) {
  const [failed, setFailed] = useState(false);
  const c = copy[language];
  return <section data-testid="vp-case-video" aria-label={c.title} className={styles.caseVideo}>
    <h4>{c.title}</h4>
    <p>{c.language}</p>
    <AccessibleVideoFrame language={language} sourceKey={clip}><video aria-label={c.title} controls playsInline preload="none" width={720} height={1280} onError={() => setFailed(true)}>
      <source src={clip} type="video/mp4" onError={() => setFailed(true)} />
      {(["RU", "EN", "KZ"] as const).map((lang) => {
        const code = lang === "KZ" ? "kk" : lang.toLowerCase();
        return <track key={lang} kind={lang === "RU" ? "captions" : "subtitles"} srcLang={code}
          label={copy[lang].captions} src={`/media/patients/m21-auditory-review-${code}.vtt`} default={language === lang} />;
      })}
    </video></AccessibleVideoFrame>
    {failed && <p role="status">{c.error}</p>}
    <details><summary>{c.text}</summary><p>{c.takeaway}</p></details>
  </section>;
}
