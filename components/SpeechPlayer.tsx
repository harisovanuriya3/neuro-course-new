"use client";

import VoiceIcon from "./VoiceIcon";

import { useEffect, useId, useRef, useState } from "react";
import type { Language } from "../content/course";
import { languageVoices, speechChunks, speechLocales } from "../lib/speech";
import styles from "./PageVoiceTools.module.css";

const copy = {
  RU: { play: "Слушать страницу", pause: "Пауза", resume: "Продолжить", stop: "Стоп", settings: "Голос и громкость", voice: "Голос", volume: "Громкость", maxVolume: "100% громкость", rate: "Скорость", reload: "Проверить голоса", checking: "Проверяю доступные голоса…", unavailable: "В этом браузере озвучка недоступна.", missing: "Голос этого языка в браузере не найден. Текст доступен. Если добавите голос этого языка в настройках устройства, нажмите «Проверить голоса».", failed: "Не удалось запустить озвучку. Выберите другой голос и попробуйте снова.", empty: "На странице пока нет доступного текста для чтения.", playing: "Читаю страницу", paused: "Озвучка на паузе", finished: "Чтение завершено", stopped: "Озвучка остановлена", hint: "Можно выбрать другой голос. На 100% громкость озвучивания максимальна; общая громкость регулируется на компьютере." },
  EN: { play: "Listen to page", pause: "Pause", resume: "Resume", stop: "Stop", settings: "Voice and volume", voice: "Voice", volume: "Volume", maxVolume: "100% volume", rate: "Speed", reload: "Check voices", checking: "Checking available voices…", unavailable: "Speech playback is unavailable in this browser.", missing: "No voice for this language was found in the browser. You can still read the text. If you add a voice for this language in your device settings, select “Check voices”.", failed: "Speech playback failed. Choose another voice and try again.", empty: "No readable page text is available yet.", playing: "Reading page", paused: "Playback paused", finished: "Reading complete", stopped: "Playback stopped", hint: "You can choose another voice. 100% is the maximum speech volume; your computer controls the overall volume." },
  KZ: { play: "Бетті тыңдау", pause: "Үзіліс", resume: "Жалғастыру", stop: "Тоқтату", settings: "Дауыс және дыбыс деңгейі", voice: "Дауыс", volume: "Дыбыс деңгейі", maxVolume: "100% дыбыс", rate: "Жылдамдық", reload: "Дауыстарды тексеру", checking: "Қолжетімді дауыстар тексерілуде…", unavailable: "Бұл браузерде дауыстап оқу қолжетімсіз.", missing: "Браузерде осы тілдегі дауыс табылмады. Мәтінді оқи аласыз. Құрылғы баптауларында осы тілдің дауысын қоссаңыз, «Дауыстарды тексеру» түймесін басыңыз.", failed: "Дауыстап оқу іске қосылмады. Басқа дауысты таңдап, қайта көріңіз.", empty: "Әзірге оқуға қолжетімді мәтін жоқ.", playing: "Бет оқылып жатыр", paused: "Оқу үзілісте", finished: "Оқу аяқталды", stopped: "Оқу тоқтатылды", hint: "Басқа дауысты таңдауға болады. 100% — оқудың ең жоғары дыбыс деңгейі; жалпы дыбыс компьютерде реттеледі." },
} as const;
type Status = "stopped" | "playing" | "paused" | "finished" | "failed" | "empty";
const tuning = {
  RU: { pitch:"Высота голоса", low:"Ниже", normal:"Обычный", high:"Выше", sample:"Послушать образец", sampleText:"Здравствуйте! Это голос интерактивного учебника по нейрофизиологии.", samplePlaying:"Воспроизводится образец голоса", note:"Выберите голос из доступных на устройстве. Если голос один, попробуйте три варианта высоты. Настройки действуют со следующего запуска озвучки." },
  EN: { pitch:"Voice pitch", low:"Lower", normal:"Normal", high:"Higher", sample:"Preview voice", sampleText:"Hello! This is the voice of the interactive neurophysiology textbook.", samplePlaying:"Playing voice sample", note:"Choose a voice available on your device. If only one is installed, try the three pitch presets. Settings apply the next time you start narration." },
  KZ: { pitch:"Дауыс биіктігі", low:"Төменірек", normal:"Қалыпты", high:"Жоғарырақ", sample:"Дауыс үлгісін тыңдау", sampleText:"Сәлеметсіз бе! Бұл нейрофизиология бойынша интерактивті оқулықтың дауысы.", samplePlaying:"Дауыс үлгісі ойнатылуда", note:"Құрылғыда қолжетімді дауысты таңдаңыз. Бір ғана дауыс болса, дыбыс биіктігінің үш нұсқасын байқап көріңіз. Баптаулар келесі оқуды іске қосқанда қолданылады." },
} as const;
type Preferences = { voiceURI: string; volume: number; rate: number; pitch: number };
const preferencesKey = "neuro-course:speech-settings:v1";
export default function SpeechPlayer({ language, getText, playLabel, showSettings = false }: { language: Language; getText: () => string[]; playLabel?: string; showSettings?: boolean }) {
  const id = useId();
  const c = copy[language], t = tuning[language];
  const [supported, setSupported] = useState<boolean | null>(null);
  const [voicesReady, setVoicesReady] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceURI, setVoiceURI] = useState("");
  const [volume, setVolume] = useState(1);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [sample, setSample] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [status, setStatus] = useState<Status>("stopped");
  const run = useRef(0);
  const active = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(() => {
    setStatus("stopped"); setVoicesReady(false); setVoiceURI(""); setRate(1); setVolume(1); setPitch(1); setSample(false);
    try {
      const saved = JSON.parse(localStorage.getItem(preferencesKey) || "{}")[language];
      if (saved) {
        if (typeof saved.voiceURI === "string") setVoiceURI(saved.voiceURI);
        if (typeof saved.rate === "number" && saved.rate >= .6 && saved.rate <= 1.6) setRate(saved.rate);
        if (typeof saved.pitch === "number" && saved.pitch >= .7 && saved.pitch <= 1.35) setPitch(saved.pitch);
        if (typeof saved.volume === "number" && saved.volume >= 0 && saved.volume <= 1) setVolume(saved.volume);
      }
    } catch { /* Use defaults if settings are unavailable. */ }
    const available = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    setSupported(available);
    if (!available) return;
    const synth = window.speechSynthesis;
    const load = (final = false) => { const list = synth.getVoices(); setVoices(list); if (list.length || final) setVoicesReady(true); };
    const changed = () => load();
    const cancel = () => { run.current++; synth.cancel(); active.current = null; setStatus("stopped"); setSample(false); };
    const settingsChanged = (event: Event) => {
      const detail = (event as CustomEvent<{ language: Language; next: Preferences }>).detail;
      if (detail?.language === language) { setVoiceURI(detail.next.voiceURI); setRate(detail.next.rate); setVolume(detail.next.volume); setPitch(detail.next.pitch ?? 1); }
    };
    load();
    const timers = [250, 1000, 2500].map(ms => window.setTimeout(() => load(ms === 2500), ms));
    synth.addEventListener("voiceschanged", changed);
    window.addEventListener("neuro-speech-stop", cancel);
    window.addEventListener("neuro-speech-settings", settingsChanged);
    return () => { run.current++; synth.cancel(); active.current = null; timers.forEach(window.clearTimeout); synth.removeEventListener("voiceschanged", changed); window.removeEventListener("neuro-speech-stop", cancel); window.removeEventListener("neuro-speech-settings", settingsChanged); };
  }, [language]);
  const options = Array.from(new Map(languageVoices(voices, language).map(voice => [voice.voiceURI, voice])).values());
  const selected = options.find(voice => voice.voiceURI === voiceURI) ?? options[0];
  const canPlay = Boolean(supported && voicesReady && selected);
  function save(next: Preferences) {
    try { const saved = JSON.parse(localStorage.getItem(preferencesKey) || "{}"); localStorage.setItem(preferencesKey, JSON.stringify({ ...saved, [language]: next })); } catch { /* Playback does not require storage. */ }
    window.dispatchEvent(new CustomEvent("neuro-speech-settings", { detail: { language, next } }));
  }
  function stop() { run.current++; if (supported) window.speechSynthesis.cancel(); active.current = null; setStatus("stopped"); setSample(false); }
  function play(isSample = false) {
    if (!voiceOn || !canPlay || !selected || volume === 0) return;
    if (!isSample && status === "paused") { window.speechSynthesis.resume(); setStatus("playing"); return; }
    window.dispatchEvent(new Event("neuro-dictation-stop"));
    window.dispatchEvent(new Event("neuro-video-stop"));
    window.dispatchEvent(new Event("neuro-speech-stop"));
    stop();
    const token = run.current;
    const chunks = speechChunks(isSample ? [t.sampleText] : getText());
    if (!chunks.length) { setStatus("empty"); return; }
    let index = 0;
    const next = () => {
      if (token !== run.current) return;
      if (index >= chunks.length) { active.current = null; setStatus("finished"); return; }
      const utterance = new SpeechSynthesisUtterance(chunks[index++]);
      active.current = utterance;
      utterance.voice = selected;
      utterance.lang = selected.lang.replace(/_/g, "-") || speechLocales[language]; utterance.volume = volume; utterance.rate = rate; utterance.pitch = pitch;
      utterance.onend = next;
      utterance.onerror = () => { if (token === run.current) { active.current = null; setStatus("failed"); } };
      window.speechSynthesis.speak(utterance);
    };
    save({ voiceURI: selected.voiceURI, volume, rate, pitch });
    setSample(isSample); setStatus("playing"); next();
  }
  return <div className={styles.player} data-no-narration>
    <div className={styles.actions}>
      <button type="button" aria-pressed={voiceOn} onClick={() => { const next=!voiceOn; setVoiceOn(next); if(!next) stop(); }}>{voiceOn ? (language==="RU"?"Голос включён":language==="KZ"?"Дауыс қосулы":"Voice on") : (language==="RU"?"Голос выключен":language==="KZ"?"Дауыс өшірулі":"Voice off")}</button>
      <button type="button" disabled={!voiceOn || !canPlay || volume === 0} onClick={() => play()}><VoiceIcon kind="speaker" />{status === "paused" ? c.resume : playLabel ?? c.play}</button>
      <button type="button" disabled={status !== "playing"} onClick={() => { window.speechSynthesis.pause(); setStatus("paused"); }}>{c.pause}</button>
      <button type="button" disabled={status !== "playing" && status !== "paused"} onClick={stop}>{c.stop}</button>
    </div>
    <p role="status" aria-live="polite">{supported === null || supported && !voicesReady ? c.checking : !supported ? c.unavailable : !selected ? c.missing : status === "stopped" ? "" : status === "playing" && sample ? t.samplePlaying : c[status]}</p>
    <details className={styles.settings} open={showSettings || undefined}>
      <summary>{c.settings}</summary>
      <label htmlFor={`${id}-voice`}>{c.voice}</label>
      <select id={`${id}-voice`} disabled={!options.length} value={selected?.voiceURI ?? ""} onChange={event => { stop(); setVoiceURI(event.target.value); save({ voiceURI: event.target.value, volume, rate, pitch }); }}>
        {!options.length && <option value="">—</option>}
        {options.map(voice => <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name} ({voice.lang})</option>)}
      </select>
      <button type="button" disabled={!supported} onClick={() => { const list = window.speechSynthesis.getVoices(); setVoices(list); setVoicesReady(true); }}>{c.reload}</button>
      <label htmlFor={`${id}-volume`}>{c.volume}: {Math.round(volume * 100)}%</label>
      <input id={`${id}-volume`} type="range" min="0" max="1" step=".05" value={volume} onChange={event => { stop(); const next = Number(event.target.value); setVolume(next); save({ voiceURI: selected?.voiceURI ?? "", volume: next, rate, pitch }); }} />
      <button type="button" onClick={() => { stop(); setVolume(1); save({ voiceURI: selected?.voiceURI ?? "", volume: 1, rate, pitch }); }}>{c.maxVolume}</button>
      <label htmlFor={`${id}-rate`}>{c.rate}: {rate.toFixed(1)}×</label>
      <input id={`${id}-rate`} type="range" min=".6" max="1.6" step=".1" value={rate} onChange={event => { stop(); const next = Number(event.target.value); setRate(next); save({ voiceURI: selected?.voiceURI ?? "", volume, rate: next, pitch }); }} />
      <label htmlFor={`${id}-pitch`}>{t.pitch}: {pitch.toFixed(2)}×</label>
      <input id={`${id}-pitch`} type="range" min=".7" max="1.35" step=".05" value={pitch} onChange={event => { stop(); const next = Number(event.target.value); setPitch(next); save({ voiceURI: selected?.voiceURI ?? "", volume, rate, pitch: next }); }} />
      <div className={styles.actions}>
        {([[.8,t.low],[1,t.normal],[1.2,t.high]] as const).map(([value,label]) => <button type="button" key={value} aria-pressed={pitch===value} onClick={() => { stop(); setPitch(value); save({ voiceURI: selected?.voiceURI ?? "", volume, rate, pitch: value }); }}>{label}</button>)}
        <button type="button" disabled={!voiceOn || !canPlay || volume === 0} onClick={() => play(true)}>{t.sample}</button>
      </div>
      <p>{t.note}</p>
      <p>{c.hint}</p>
    </details>
  </div>;
}
