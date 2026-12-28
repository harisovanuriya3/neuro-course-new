"use client";

import VoiceIcon from "./VoiceIcon";
import Link from "next/link";

import { useEffect, useId, useRef, useState } from "react";
import type { Language } from "../content/course";
import type { Section } from "../content/sections";
import { readModuleNotes, saveModuleNotes } from "../lib/moduleNotes";
import { visiblePageText } from "../lib/speech";
import SpeechPlayer from "./SpeechPlayer";
import VoiceTextarea from "./VoiceTextarea";
import InteractiveVoiceDock from "./InteractiveVoiceDock";
import styles from "./PageVoiceTools.module.css";

const copy = {
  RU: { title: "Голосовые инструменты", input: "Ввод голосом", label: "Мой ответ или заметка к странице", hint: "Этот текст сохраняется как заметка. Для ответа на оцениваемое задание используйте поле самого задания ниже.", saved: "Заметка сохранена в этом браузере.", failed: "Сохранить заметку не удалось; скопируйте текст перед закрытием страницы." },
  EN: { title: "Voice tools", input: "Voice input", label: "My answer or page note", hint: "This text is saved as a note. Use the activity's own field below to answer a graded task.", saved: "Note saved in this browser.", failed: "The note could not be saved; copy it before closing the page." },
  KZ: { title: "Дауыстық құралдар", input: "Дауыспен енгізу", label: "Менің жауабым немесе бетке жазбам", hint: "Бұл мәтін жазба ретінде сақталады. Бағаланатын тапсырмаға жауап беру үшін төмендегі тапсырманың өз өрісін пайдаланыңыз.", saved: "Жазба осы браузерде сақталды.", failed: "Жазбаны сақтау мүмкін болмады; бетті жабудан бұрын мәтінді көшіріңіз." },
} as const;
const titleNoteKey = "neuro-course:module-1:title-note:v1";

export default function PageVoiceTools({ language, contentId, section, moduleId = 1 }: { language: Language; contentId: string; section?: Section; moduleId?: number }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(true);
  const c = copy[language];
  const panel = useRef<HTMLDivElement>(null);
  const noteKey = moduleId === 1 ? titleNoteKey : `neuro-course:module-${moduleId}:page-note:${section ?? 'title'}:v1`;
  useEffect(() => {
    setReady(false);
    if (section) setNote(readModuleNotes(moduleId).notes[section] ?? "");
    else { try { setNote(localStorage.getItem(noteKey) ?? ""); } catch { setNote(""); } }
    setReady(true);
  }, [section, moduleId, noteKey]);
  useEffect(() => {
    const root = document.getElementById(contentId);
    if (!root) return;
    const stopForInteraction = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.closest('[data-testid="page-voice-tools"]')) return;
      if (event.type !== "click" || target.closest("button,input,select,a,summary")) window.dispatchEvent(new Event("neuro-speech-stop"));
    };
    root.addEventListener("input", stopForInteraction, true);
    root.addEventListener("change", stopForInteraction, true);
    root.addEventListener("click", stopForInteraction, true);
    return () => { root.removeEventListener("input", stopForInteraction, true); root.removeEventListener("change", stopForInteraction, true); root.removeEventListener("click", stopForInteraction, true); };
  }, [contentId, language]);
  function update(text: string) {
    setNote(text);
    if (section) { const current = readModuleNotes(moduleId); setSaved(saveModuleNotes(moduleId,{ ...current, notes: { ...current.notes, [section]: text } })); }
    else { try { localStorage.setItem(noteKey, text); setSaved(true); } catch { setSaved(false); } }
  }
  const spokenCopy={RU:{label:"Язык текста и озвучки",device:"Озвучка раздела использует голоса, установленные в браузере."},EN:{label:"Text and narration language",device:"Section narration uses the voices installed in your browser."},KZ:{label:"Мәтін мен дыбыстау тілі",device:"Бөлімді дыбыстау браузерде орнатылған дауыстарды пайдаланады."}}[language];
  return <section className={styles.tools} aria-label={c.title} data-no-narration data-testid="page-voice-tools">
    <nav aria-label={spokenCopy.label} style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",width:"100%"}}>
      <span>{spokenCopy.label}:</span>
      {(["RU","KZ","EN"] as const).map(l=><Link key={l} lang={l==="KZ"?"kk":l.toLowerCase()} aria-current={l===language?"page":undefined}
        style={{padding:"6px 9px",borderRadius:8,background:l===language?"#075681":"#fff",color:l===language?"white":"#075681",fontWeight:700}}
        href={`/modules/${moduleId}${section?"/"+section:""}?lang=${l}`}>{l}</Link>)}
    </nav>
    <small style={{flexBasis:"100%"}}>{spokenCopy.device}</small>
    <SpeechPlayer language={language} getText={() => { const root = document.getElementById(contentId); return root ? visiblePageText(root) : []; }} />
    {section === "interactive" && moduleId !== 3 && <InteractiveVoiceDock language={language} contentId={contentId} />}
    <button className={styles.inputToggle} type="button" aria-expanded={open} aria-controls={`${id}-note`} onClick={() => {
      setOpen(value => !value);
      if (!open) requestAnimationFrame(() => panel.current?.querySelector('textarea')?.focus());
    }}><VoiceIcon kind="microphone" />{c.input}</button>
    <div id={`${id}-note`} hidden={!open} ref={panel}>
      {open && <>
        <p>{c.hint}</p>
        <VoiceTextarea language={language} label={c.label} disabled={!ready} maxLength={5000} rows={3} value={note} onValue={update} />
        <p role="status">{saved ? c.saved : c.failed}</p>
      </>}
    </div>
  </section>;
}
