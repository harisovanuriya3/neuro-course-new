"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Language } from "../content/course";
import { visiblePageText } from "../lib/speech";
import AccessibleVideoFrame from "./AccessibleVideoFrame";
import SpeechPlayer from "./SpeechPlayer";
import { narrationTag, languageName, supportedNarrationLanguages } from "./narration-language";
import styles from "./LecturerVideo.module.css";

const labels = {
  RU: {
    title: "Аватар автора и озвучка", name: "Харисова Нурия Мансуровна",
    language: "Язык озвучки", currentText: "Открыть текст на выбранном языке",
    intro: "Предисловие к учебнику по нейрофизиологии",
    note: "На экране портрет автора. Текст предисловия читает синтетический диктор, а не автор.",
    theoryNote: "На экране портрет автора. Текст раздела читает голос браузера. Озвучка соответствует языку открытого текста.",
    unavailable: "Видео недоступно. Можно прослушать предисловие отдельно.", listen: "К озвучке предисловия",
    captions: "Русские субтитры",
  },
  EN: {
    title: "Author avatar and narration", name: "Nuriya Mansurovna Kharissova",
    language: "Narration language", currentText: "Open the text in the selected language",
    intro: "Preface to the neurophysiology textbook",
    note: "The picture is the author's portrait. A synthetic narrator, not the author, reads the preface.",
    theoryNote: "This is the author's portrait. Your browser reads the section aloud in the language of the displayed text.",
    unavailable: "Video is unavailable. You can still listen to the separate preface recording.", listen: "Listen to the preface",
    captions: "English captions",
  },
  KZ: {
    title: "Автордың аватары және дыбыстау", name: "Харисова Нурия Мансуровна",
    language: "Дыбыстау тілі", currentText: "Мәтінді таңдалған тілде ашу",
    intro: "Нейрофизиология оқулығының алғы сөзі",
    note: "Экранда автордың портреті. Алғы сөзді автор емес, синтетикалық диктор оқиды.",
    theoryNote: "Бұл автордың портреті. Бөлімді браузер экрандағы мәтін тілінде оқиды.",
    unavailable: "Бейне қолжетімсіз. Алғы сөздің бөлек жазбасын тыңдауға болады.", listen: "Алғы сөзді тыңдауға өту",
    captions: "Қазақша субтитрлер",
  },
} as const;

export default function LecturerVideo({ language = "RU", full = false }: { language?: Language; full?: boolean }) {
  const t = labels[language];
  const [voice, setVoice] = useState<Language>(language);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => { setVoice(language); setFailed(false); setReady(true); }, [language]);
  useEffect(() => {
    const pause = () => video.current?.pause();
    window.addEventListener("neuro-video-stop", pause);
    return () => window.removeEventListener("neuro-video-stop", pause);
  }, []);
  const code = narrationTag[voice];

  return <details open={full || undefined} id={full ? undefined : "author-avatar"} data-lecturer-video-panel data-no-narration
      className={styles.panel} onToggle={event => { if (!event.currentTarget.open) video.current?.pause(); }}>
    <summary className={styles.summary}>{t.title}</summary>
    <div className={styles.body}>
      <strong>{t.name}</strong>
      <p>{full ? t.note : t.theoryNote}</p>
      {full ? <>
        <label className={styles.language}>{t.language}
          <select aria-label={t.language} disabled={!ready} value={voice} onChange={event => {
            const next = event.currentTarget.value;
            if (next === "RU" || next === "EN" || next === "KZ") { video.current?.pause(); setVoice(next); setFailed(false); }
          }}>{supportedNarrationLanguages.map(lang => <option key={lang} value={lang} lang={narrationTag[lang]}>{languageName[lang]}</option>)}</select>
        </label>
        <AccessibleVideoFrame language={language} sourceKey={code} initialSize="normal" playbackControls>
          <video ref={video} key={code} aria-label={labels[voice].intro} lang={code} controls playsInline preload="none" width={720} height={480}
            poster="/assets/lecturer/kharissova-video-theory-r69.webp" className={styles.video}
            onPlay={() => {
              window.dispatchEvent(new Event("neuro-speech-stop"));
              window.dispatchEvent(new Event("neuro-preface-audio-stop"));
              window.dispatchEvent(new Event("neuro-dictation-stop"));
            }}
            onError={() => setFailed(true)}>
            <source src={`/assets/narration/avatar-preface-${code}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
            {supportedNarrationLanguages.map(lang => <track key={lang} srcLang={narrationTag[lang]}
              kind={lang === voice ? "captions" : "subtitles"} label={labels[lang].captions}
              src={`/assets/narration/avatar-preface-${code}-${narrationTag[lang]}.vtt`} default={lang === voice} />)}
          </video>
        </AccessibleVideoFrame>
        {failed && <p role="status">{t.unavailable}</p>}
        <a href="#preface-narration">{t.listen}</a>
      </> : <>
        <img src="/assets/lecturer/kharissova-video-theory-r69.webp" alt="" width={360} height={480} className={styles.portrait} />
        <nav aria-label={t.currentText} className={styles.language}>
          {supportedNarrationLanguages.map(lang => <Link key={lang} href={`?lang=${lang}`} aria-current={language === lang ? "page" : undefined} hrefLang={narrationTag[lang]}>
            <span lang={narrationTag[lang]}>{languageName[lang]}</span>
          </Link>)}
        </nav>
        <SpeechPlayer language={language} getText={() => {
          const content = document.getElementById("module1-page-content");
          return content ? visiblePageText(content) : [];
        }} />
      </>}
    </div>
  </details>;
}
