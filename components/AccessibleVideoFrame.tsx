"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Language } from "../content/course";
import styles from "./AccessibleVideoFrame.module.css";

type Size = "compact" | "normal";
const playbackRates = [0.75, 1, 1.25, 1.5] as const;
const labels = {
  RU: { controls: "Настройки просмотра", speed:"Скорость", volume:"Громкость", compact: "Компактно", normal: "Обычный размер", fullscreen: "На весь экран", captions: "Субтитры", off: "Выключить", burned: "Субтитры встроены в кадр; язык меняется вместе с дорожкой.", failed: "Полноэкранный режим недоступен в этом браузере." },
  EN: { controls: "Viewing controls", speed:"Speed", volume:"Volume", compact: "Compact", normal: "Normal size", fullscreen: "Full screen", captions: "Captions", off: "Off", burned: "Captions are embedded in the picture and follow the selected video language.", failed: "Full screen is unavailable in this browser." },
  KZ: { controls: "Көру параметрлері", speed:"Жылдамдық", volume:"Дыбыс деңгейі", compact: "Ықшам", normal: "Қалыпты өлшем", fullscreen: "Толық экран", captions: "Субтитрлер", off: "Өшіру", burned: "Субтитрлер бейнеге кіріктірілген; тілі бейне тілімен бірге ауысады.", failed: "Бұл браузерде толық экран режимі қолжетімсіз." },
} as const;

type CaptionOption = { index: number; label: string };
type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

export default function AccessibleVideoFrame({ language, children, initialSize = "normal", sourceKey, burnedCaptions = false, playbackControls = false, className }: {
  language: Language; children: ReactNode; initialSize?: Size; sourceKey?: string; burnedCaptions?: boolean; playbackControls?: boolean; className?: string;
}) {
  const t = labels[language];
  const frame = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>(initialSize);
  const [captionOptions, setCaptionOptions] = useState<CaptionOption[]>([]);
  const [selected, setSelected] = useState("off");
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const getVideo = useCallback(() => frame.current?.querySelector<HTMLVideoElement>("video") ?? null, []);
  useEffect(() => {
    const video = getVideo();
    const tracks = video?.textTracks;
    if (!video || !tracks) { setCaptionOptions([]); setSelected("off"); return; }
    const update = () => {
      const available = Array.from(tracks, (track, index) => ({ track, index }))
        .filter(({ track }) => track.kind === "captions" || track.kind === "subtitles");
      setCaptionOptions(available.map(({ track, index }) => ({ index, label: track.label || track.language })));
      const current = available.find(({ track }) => track.mode === "showing");
      setSelected(current ? String(current.index) : "off");
    };
    update();
    const events = ["addtrack", "removetrack", "change"] as const;
    events.forEach(name => tracks.addEventListener(name, update));
    return () => events.forEach(name => tracks.removeEventListener(name, update));
  }, [getVideo, sourceKey]);

  useEffect(() => {
    if (!playbackControls) return;
    const video = getVideo();
    if (!video) return;
    setSpeed(video.playbackRate);
    setVolume(video.volume);
    const rateChange = () => setSpeed(video.playbackRate);
    const volumeChange = () => setVolume(video.volume);
    video.addEventListener("ratechange", rateChange);
    video.addEventListener("volumechange", volumeChange);
    return () => { video.removeEventListener("ratechange", rateChange); video.removeEventListener("volumechange", volumeChange); };
  }, [getVideo, playbackControls, sourceKey]);

  async function fullscreen() {
    const video = getVideo() as FullscreenVideo | null;
    const player = video ?? frame.current?.querySelector<HTMLElement>("iframe");
    if (!player) return;
    setFailed(false);
    try { if (player.requestFullscreen) { await player.requestFullscreen(); return; } } catch { /* iOS can require native video fullscreen. */ }
    try { if (video?.webkitEnterFullscreen) { video.webkitEnterFullscreen(); return; } } catch { /* Fall through to a useful status. */ }
    setFailed(true);
  }

  return <div ref={frame} className={[styles.frame, className].filter(Boolean).join(" ")} data-video-size={size}>
    <div className={styles.bar} role="group" aria-label={t.controls} data-no-narration>
      <button type="button" disabled={!ready} aria-pressed={size === "compact"} onClick={() => setSize("compact")}>{t.compact}</button>
      <button type="button" disabled={!ready} aria-pressed={size === "normal"} onClick={() => setSize("normal")}>{t.normal}</button>
      <button type="button" disabled={!ready} onClick={() => void fullscreen()}>{t.fullscreen}</button>
      {playbackControls && <>
        <label>{t.speed}{" "}<select value={speed} onChange={event => {
          const player = getVideo();
          const next = Number(event.currentTarget.value);
          if (player) { player.playbackRate = next; setSpeed(next); }
        }}>
          {!playbackRates.some(rate => rate === speed) && <option value={speed}>{speed}×</option>}
          {playbackRates.map(rate => <option key={rate} value={rate}>{rate}×</option>)}
        </select></label>
        <label>{t.volume}{" "}<input aria-label={t.volume} type="range" min="0" max="1" step=".05" value={volume}
          onChange={event => {
            const player = getVideo();
            if (player) { try { player.volume = Number(event.currentTarget.value); } catch { /* Device controls own volume on some platforms. */ } setVolume(player.volume); }
          }} /></label>
      </>}
      {!!captionOptions.length && <label>{t.captions}{" "}<select value={selected} onChange={event => {
        const next = event.currentTarget.value;
        const tracks = getVideo()?.textTracks;
        if (tracks) captionOptions.forEach(({ index }) => { tracks[index].mode = next === String(index) ? "showing" : "disabled"; });
        setSelected(next);
      }}><option value="off">{t.off}</option>{captionOptions.map(({ index, label }) => <option key={index} value={index}>{label}</option>)}</select></label>}
    </div>
    <div className={styles.picture}>{children}</div>
    {burnedCaptions && <p className={styles.note}>{t.burned}</p>}
    {failed && <p className={styles.note} role="status">{t.failed}</p>}
  </div>;
}
