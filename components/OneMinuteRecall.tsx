"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Language } from "../content/course";
import VoiceTextarea from "./VoiceTextarea";

const copy = {
  RU: { heading:"Одна минута: вспомните главное", instruction:"Своими словами опишите механизм: что меняется, почему и к чему это приводит. Затем сравните с конспектом.", label:"Мой ответ", reveal:"Открыть конспект для сверки", retry:"Скрыть конспект и дополнить ответ", answer:"Конспект для сверки", saved:"Ответ хранится только в этом браузере." },
  EN: { heading:"One minute: recall the essentials", instruction:"Explain the mechanism in your own words: what changes, why, and with what effect. Then compare your answer with the summary.", label:"My answer", reveal:"Open the summary to compare", retry:"Hide the summary and revise my answer", answer:"Summary for comparison", saved:"Your answer is stored only in this browser." },
  KZ: { heading:"Бір минут: негізгісін еске түсіріңіз", instruction:"Механизмді өз сөзіңізбен түсіндіріңіз: не өзгереді, неліктен және ол неге әкеледі? Содан кейін жауабыңызды қысқаша мазмұнмен салыстырыңыз.", label:"Менің жауабым", reveal:"Салыстыру үшін қысқаша мазмұнды ашу", retry:"Мазмұнды жасырып, жауапты толықтыру", answer:"Салыстыруға арналған қысқаша мазмұн", saved:"Жауап осы браузерде ғана сақталады." },
} as const;

export default function OneMinuteRecall({ language, moduleId, topic, children }: { language: Language; moduleId: number; topic: string; children: ReactNode }) {
  const [draft, setDraft] = useState("");
  const [shown, setShown] = useState(false);
  const [ready, setReady] = useState(false);
  const t = copy[language];
  const key = `neuro-course:one-minute:${moduleId}:${language}:v1`;
  useEffect(() => {
    try { setDraft((localStorage.getItem(key) ?? "").slice(0,3000)); } catch { /* Reading remains available. */ }
    setReady(true);
  }, [key]);
  return <div data-testid="one-minute-recall">
    <section aria-label={t.heading} style={{ padding:16, border:"1px solid #bed5e4", borderRadius:12, background:"#f4faff", marginBottom:16 }}>
      <h2>{t.heading}</h2>
      <p><strong>{topic}</strong></p><p>{t.instruction}</p>
      <VoiceTextarea language={language} label={t.label} rows={4} maxLength={3000} value={draft} disabled={!ready || shown} onValue={value => {
        setDraft(value);
        try { localStorage.setItem(key,value); } catch { /* Keep the current draft in memory. */ }
      }} />
      <p>{t.saved}</p>
      <button type="button" data-testid="recall-toggle" aria-expanded={shown} disabled={!ready || (draft.trim().length<12 && !shown)} onClick={() => setShown(!shown)}>{shown ? t.retry : t.reveal}</button>
    </section>
    {shown && <section data-testid="recall-summary" aria-label={t.answer}>{children}</section>}
  </div>;
}
