"use client";

import { useEffect, useRef, useState } from "react";

type Props = { language?: "RU" | "EN" | "KZ"; full?: boolean };
const labels = {
  RU: {
    title: "Видеоаватар автора", name: "Харисова Нурия Мансуровна",
    note: "10-секундное видео автора с оригинальной дорожкой. Это не озвучка предисловия или темы: язык дорожки не меняется вместе с языком учебника.",
    unmute: "Включить оригинальный звук", mute: "Выключить звук видео",
    unavailable: "Видео не загрузилось. Текст и озвучка страницы доступны отдельно.",
  },
  EN: {
    title: "Author’s video avatar", name: "Nuriya Mansurovna Kharissova",
    note: "A 10-second author video with its original soundtrack. It does not narrate the preface or lesson and its audio language does not change with the course language.",
    unmute: "Turn on original audio", mute: "Mute the video",
    unavailable: "The video did not load. Page text and narration are separate.",
  },
  KZ: {
    title: "Автордың бейнеаватары", name: "Харисова Нурия Мансуровна",
    note: "Автордың түпнұсқа дыбысы бар 10 секундтық бейнесі. Бұл алғы сөзді не тақырыпты дауыстап оқу емес: оқулық тілімен бірге бейне дыбысының тілі өзгермейді.",
    unmute: "Түпнұсқа дыбысты қосу", mute: "Бейне дыбысын өшіру",
    unavailable: "Бейне жүктелмеді. Бет мәтіні мен дауыстап оқу бөлек берілген.",
  },
} as const;

export default function LecturerVideo({ language = "RU", full = false }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const t = labels[language];
  const kind = full ? "full" : "theory";
  const prefix = "/assets/lecturer/kharissova-video-" + kind + "-r69";

  useEffect(() => {
    const pause = () => video.current?.pause();
    window.addEventListener("neuro-video-stop", pause);
    return () => window.removeEventListener("neuro-video-stop", pause);
  }, []);

  function stopOtherAudio() {
    window.dispatchEvent(new Event("neuro-speech-stop"));
    window.dispatchEvent(new Event("neuro-dictation-stop"));
  }

  return <details open={full || undefined} data-lecturer-video-panel data-no-narration
      style={{ margin:"12px 0", padding:12, border:"1px solid #c6d9d3", background:"#f5faf7", borderRadius:12, minWidth:0, maxWidth:"100%", boxSizing:"border-box" }}
      onToggle={event => { if (!event.currentTarget.open) video.current?.pause(); }}>
    <summary style={{ cursor:"pointer", fontWeight:700, color:"#20594e" }}>{t.title}</summary>
    <div style={{ display:"flex", flexWrap:"wrap", alignItems:"flex-start", gap:12, marginTop:12 }}>
      <video ref={video} controls playsInline muted={muted} preload="none" aria-label={t.title}
        poster={prefix + ".webp"} width={360} height={full ? 640 : 480}
        style={{ display:"block", width:full ? "min(150px,100%)" : "min(170px,100%)", height:"auto", maxHeight:full ? 267 : 227, objectFit:"contain", borderRadius:8, background:"#eef4f1", flexShrink:0 }}
        onPlay={stopOtherAudio} onError={() => setFailed(true)}
        onVolumeChange={event => setMuted(event.currentTarget.muted)}>
        <source src={prefix + ".mp4"} type="video/mp4" onError={() => setFailed(true)} />
      </video>
      <div style={{ flex:"1 1 150px", minWidth:0, overflowWrap:"anywhere", fontSize:"0.86rem", lineHeight:1.5, color:"#365a50" }}>
        <strong>{t.name}</strong><p style={{ margin:"6px 0" }}>{t.note}</p>
        {!failed && <button type="button" onClick={() => {
          const player = video.current;
          if (!player) return;
          if (player.muted && !player.paused) stopOtherAudio();
          player.muted = !player.muted;
          setMuted(player.muted);
        }}>{muted ? t.unmute : t.mute}</button>}
        {failed && <p role="status">{t.unavailable}</p>}
      </div>
    </div>
  </details>;
}
