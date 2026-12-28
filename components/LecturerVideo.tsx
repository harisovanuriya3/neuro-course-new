"use client";

import { useEffect, useRef, useState } from "react";

type Props = { language?: "RU" | "EN" | "KZ"; full?: boolean };
// Measured intersample peaks of both unmodified clips are -7.5 dBTP.
// At maximum volume this gain leaves approximately 2 dB of true-peak headroom.
const MAX_GAIN = 10 ** (5.5 / 20);
const RATES = [0.75, 1, 1.25, 1.5] as const;
type AudioGraph = { context: AudioContext; source: MediaElementAudioSourceNode; gain: GainNode };
type CompatiblePlayer = HTMLVideoElement & { webkitPreservesPitch?: boolean; mozPreservesPitch?: boolean };
const labels = {
  RU: {
    title: "Видеоаватар автора", name: "Харисова Нурия Мансуровна",
    note: "10-секундное видео автора с оригинальной дорожкой. Это не озвучка предисловия или темы: язык дорожки не меняется вместе с языком учебника.",
    unmute: "Включить оригинальный звук", mute: "Выключить звук видео",
    volume: "Громкость оригинала", speed: "Скорость видео", playManually: "Нажмите ▶ на видео, чтобы начать воспроизведение.",
    unavailable: "Видео не загрузилось. Текст и озвучка страницы доступны отдельно.",
  },
  EN: {
    title: "Author’s video avatar", name: "Nuriya Mansurovna Kharissova",
    note: "A 10-second author video with its original soundtrack. It does not narrate the preface or lesson and its audio language does not change with the course language.",
    unmute: "Turn on original audio", mute: "Mute the video",
    volume: "Original audio volume", speed: "Video speed", playManually: "Press ▶ on the video to start playback.",
    unavailable: "The video did not load. Page text and narration are separate.",
  },
  KZ: {
    title: "Автордың бейнеаватары", name: "Харисова Нурия Мансуровна",
    note: "Автордың түпнұсқа дыбысы бар 10 секундтық бейнесі. Бұл алғы сөзді не тақырыпты дауыстап оқу емес: оқулық тілімен бірге бейне дыбысының тілі өзгермейді.",
    unmute: "Түпнұсқа дыбысты қосу", mute: "Бейне дыбысын өшіру",
    volume: "Түпнұсқа дыбыстың деңгейі", speed: "Бейне жылдамдығы", playManually: "Ойнатуды бастау үшін бейнедегі ▶ түймесін басыңыз.",
    unavailable: "Бейне жүктелмеді. Бет мәтіні мен дауыстап оқу бөлек берілген.",
  },
} as const;

export default function LecturerVideo({ language = "RU", full = false }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const context = useRef<AudioContext | null>(null);
  const graph = useRef<AudioGraph | null>(null);
  const level = useRef(1);
  const nativeOnly = useRef(false);
  const [mediaRevision, setMediaRevision] = useState(0);
  const [volume, setVolume] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [boosted, setBoosted] = useState(false);
  const [playFailed, setPlayFailed] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  const t = labels[language];
  const kind = full ? "full" : "theory";
  const prefix = "/assets/lecturer/kharissova-video-" + kind + "-r69";

  useEffect(() => {
    const pause = () => video.current?.pause();
    window.addEventListener("neuro-video-stop", pause);
    return () => {
      window.removeEventListener("neuro-video-stop", pause);
      graph.current?.source.disconnect();
      graph.current?.gain.disconnect();
      graph.current = null;
      const active = context.current;
      context.current = null;
      if (active && active.state !== "closed") void active.close().catch(() => {});
    };
  }, []);

  function stopOtherAudio() {
    window.dispatchEvent(new Event("neuro-speech-stop"));
    window.dispatchEvent(new Event("neuro-dictation-stop"));
  }

  function enableBoost(player: HTMLVideoElement) {
    if (nativeOnly.current) return;
    if (graph.current) {
      const active = graph.current.context;
      if (active.state !== "running") void active.resume().catch(() => {});
      return;
    }
    if (context.current) return;
    const AudioContextClass = window.AudioContext
      ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    let audio: AudioContext;
    try {
      audio = new AudioContextClass();
      context.current = audio;
    } catch { return; }
    const discard = () => {
      if (context.current === audio) context.current = null;
      if (audio.state !== "closed") void audio.close().catch(() => {});
    };
    // Attach the element only once a running graph is available. Unsupported or
    // rejected Web Audio initialization leaves the native audio route intact.
    void audio.resume().then(() => {
      if (context.current !== audio || video.current !== player || audio.state !== "running") {
        discard();
        return;
      }
      let source: MediaElementAudioSourceNode | undefined;
      try {
        const gain = audio.createGain();
        gain.gain.value = player.muted ? 0 : MAX_GAIN * level.current;
        gain.connect(audio.destination);
        source = audio.createMediaElementSource(player);
        source.connect(gain);
        graph.current = { context: audio, source, gain };
        // In graph mode our slider controls gain even on devices with fixed native volume.
        try { player.volume = 1; } catch { /* the system may own device volume */ }
        setBoosted(true);
      } catch {
        // A routed element cannot be restored to native audio. Replace it only
        // after this exceptional partial attach, so it starts muted and paused.
        if (source) {
          source.disconnect();
          player.pause();
          nativeOnly.current = true;
          setMuted(true);
          setMediaRevision(value => value + 1);
          setPlayFailed(true);
        }
        discard();
      }
    }).catch(discard);
  }

  function setLevel(value: number, player: HTMLVideoElement) {
    const chosen = Math.max(0, Math.min(1, value));
    level.current = chosen;
    setVolume(chosen);
    if (graph.current) syncGain(player);
    else try { player.volume = chosen; } catch { /* system-owned native volume */ }
  }

  function syncGain(player: HTMLVideoElement) {
    const active = graph.current;
    if (!active) return;
    const now = active.context.currentTime;
    const gain = active.gain.gain;
    gain.cancelScheduledValues(now);
    // Zero immediately; never depend on native element mute or leave a fade tail.
    if (player.muted) gain.setValueAtTime(0, now);
    else gain.setTargetAtTime(MAX_GAIN * level.current, now, 0.015);
  }

  function changeSpeed(value: number, player: CompatiblePlayer) {
    if ("preservesPitch" in player) player.preservesPitch = true;
    if ("webkitPreservesPitch" in player) player.webkitPreservesPitch = true;
    if ("mozPreservesPitch" in player) player.mozPreservesPitch = true;
    player.playbackRate = value;
    setSpeed(value);
  }

  function toggleOriginalSound() {
    const player = video.current;
    if (!player) return;
    if (!player.muted) {
      player.muted = true;
      syncGain(player);
      setMuted(true);
      return;
    }
    stopOtherAudio();
    setPlayFailed(false);
    player.muted = false;
    syncGain(player);
    setMuted(false);
    enableBoost(player);
    // Request playback in the original gesture, not after awaiting AudioContext.
    void player.play().catch(() => setPlayFailed(true));
  }

  return <details open={full || undefined} data-lecturer-video-panel data-no-narration
      style={{ margin:"12px 0", padding:12, border:"1px solid #c6d9d3", background:"#f5faf7", borderRadius:12, minWidth:0, maxWidth:"100%", boxSizing:"border-box" }}
      onToggle={event => { if (!event.currentTarget.open) video.current?.pause(); }}>
    <summary style={{ cursor:"pointer", fontWeight:700, color:"#20594e" }}>{t.title}</summary>
    <div style={{ display:"flex", flexWrap:"wrap", alignItems:"flex-start", gap:12, marginTop:12 }}>
      <video key={mediaRevision} ref={video} controls playsInline muted={muted} preload="none" aria-label={t.title}
        poster={prefix + ".webp"} width={360} height={full ? 640 : 480}
        style={{ display:"block", width:full ? "min(150px,100%)" : "min(170px,100%)", height:"auto", maxHeight:full ? 267 : 227, objectFit:"contain", borderRadius:8, background:"#eef4f1", flexShrink:0 }}
        onPlay={() => {
          stopOtherAudio();
          setPlayFailed(false);
          const active = graph.current?.context;
          if (active && active.state !== "running") void active.resume().catch(() => {});
        }} onError={() => setFailed(true)}
        onRateChange={event => setSpeed(event.currentTarget.playbackRate)}
        onVolumeChange={event => {
          const player = event.currentTarget;
          setMuted(player.muted);
          if (graph.current) syncGain(player);
          else {
            level.current = player.volume;
            setVolume(player.volume);
          }
        }}>
        <source src={prefix + ".mp4"} type="video/mp4" onError={() => setFailed(true)} />
      </video>
      <div style={{ flex:"1 1 150px", minWidth:0, overflowWrap:"anywhere", fontSize:"0.86rem", lineHeight:1.5, color:"#365a50" }}>
        <strong>{t.name}</strong><p style={{ margin:"6px 0" }}>{t.note}</p>
        {!failed && <div data-original-audio-boost={boosted ? "active" : "native"} style={{display:"grid", gap:8, justifyItems:"start"}}>
          <button type="button" onClick={toggleOriginalSound}>{muted ? t.unmute : t.mute}</button>
          <label style={{display:"flex", flexWrap:"wrap", alignItems:"center", gap:"4px 8px", maxWidth:"100%"}}>
            <span>{t.volume}: {Math.round(volume * 100)}%</span>
            <input aria-label={t.volume} type="range" min={0} max={100} step={1}
              value={Math.round(volume * 100)}
              onChange={event => { if (video.current) setLevel(Number(event.currentTarget.value) / 100, video.current); }}
              style={{maxWidth:"100%"}} />
          </label>
          <label style={{display:"flex", flexWrap:"wrap", alignItems:"center", gap:"4px 8px"}}>
            {t.speed}
            <select value={speed} onChange={event => { if (video.current) changeSpeed(Number(event.currentTarget.value), video.current); }}>
              {!RATES.some(rate => rate === speed) && <option value={speed}>{speed}×</option>}
              {RATES.map(rate => <option value={rate} key={rate}>{rate}×</option>)}
            </select>
          </label>
          {playFailed && <p role="status" style={{margin:0}}>{t.playManually}</p>}
        </div>}
        {failed && <p role="status">{t.unavailable}</p>}
      </div>
    </div>
  </details>;
}
