"use client";

import { useEffect, useRef, useState } from "react";
import type { Language } from "../content/course";
import SpeechPlayer from "./SpeechPlayer";
import { narrationTag, languageName, supportedNarrationLanguages } from "./narration-language";
import styles from "./LecturerVideo.module.css";

const copy = {
  RU: { select:"Язык предисловия", voice:"Голос устройства (дополнительно)", failed:"Запись недоступна. Текст предисловия можно прочитать или озвучить голосом устройства." },
  EN: { select:"Preface language", voice:"Device voice (optional)", failed:"The recording is unavailable. Read the preface or try your device’s voice." },
  KZ: { select:"Алғы сөздің тілі", voice:"Құрылғының дауысы (қосымша)", failed:"Жазба қолжетімсіз. Алғы сөзді оқыңыз немесе құрылғының дауысын қолданыңыз." },
} as const;

export default function PrefaceNarration({ language, lines, label }: {
  language: Language; lines: readonly string[]; label: string;
}) {
  const [voice, setVoice] = useState(language);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const isStarting = useRef(false);
  const t = copy[language];
  useEffect(() => { setVoice(language); setFailed(false); setReady(true); }, [language]);
  useEffect(() => {
    const pause = () => { if (!isStarting.current) audio.current?.pause(); };
    window.addEventListener("neuro-preface-audio-stop", pause);
    window.addEventListener("neuro-video-stop", pause);
    window.addEventListener("neuro-speech-stop", pause);
    window.addEventListener("neuro-dictation-stop", pause);
    return () => ["neuro-preface-audio-stop", "neuro-video-stop", "neuro-speech-stop", "neuro-dictation-stop"].forEach(name => window.removeEventListener(name,pause));
  }, []);
  const code = narrationTag[voice];
  return <section id="preface-narration" aria-label={label} data-testid="preface-narration" data-no-narration>
    <label className={styles.language}>{t.select}
      <select aria-label={t.select} disabled={!ready} value={voice} onChange={event => {
        const next = event.currentTarget.value;
        if (next === "RU" || next === "EN" || next === "KZ") { audio.current?.pause(); setVoice(next); setFailed(false); }
      }}>{supportedNarrationLanguages.map(lang => <option key={lang} value={lang} lang={narrationTag[lang]}>{languageName[lang]}</option>)}</select>
    </label>
    <audio ref={audio} key={code} data-preface-language={code} controls preload="none"
      src={`/assets/narration/preface-${code}.mp3`} aria-label={label + " · " + languageName[voice]}
      style={{ width:"100%", maxWidth:"32rem" }} onPlay={() => {
        // Defer neither event dispatch nor the media play gesture.
        isStarting.current = true;
        try {
          window.dispatchEvent(new Event("neuro-video-stop"));
          window.dispatchEvent(new Event("neuro-speech-stop"));
          window.dispatchEvent(new Event("neuro-dictation-stop"));
        } finally { isStarting.current = false; }
      }} onError={() => setFailed(true)} />
    {failed && <p role="status">{t.failed}</p>}
    <details><summary>{t.voice}</summary>
      <SpeechPlayer language={language} getText={() => [...lines]} playLabel={label} />
    </details>
  </section>;
}
