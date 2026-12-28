"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import type { Language } from "../content/types";
import styles from "./FigureZoom.module.css";

const scales = [100, 125, 150, 200, 250, 300];
const labels = {
  RU: { tools:"Масштаб рисунка", view:"Область просмотра рисунка", more:"Увеличить рисунок", less:"Уменьшить рисунок", reset:"Сброс", help:"Нажмите + или −. Увеличенный рисунок можно прокручивать пальцем или клавишами со стрелками.", level:"Масштаб" },
  EN: { tools:"Figure zoom", view:"Figure viewing area", more:"Zoom in on figure", less:"Zoom out of figure", reset:"Reset", help:"Use + or −. Scroll the enlarged figure by touch or with the arrow keys.", level:"Zoom" },
  KZ: { tools:"Сурет масштабы", view:"Суретті көру аймағы", more:"Суретті үлкейту", less:"Суретті кішірейту", reset:"Қалпына келтіру", help:"+ немесе − түймесін басыңыз. Үлкейтілген суретті саусақпен не бағыттауыш пернелермен жылжытыңыз.", level:"Масштаб" },
} as const;

/** Wrap a still image or a diagram, never its caption, links, or interactive controls. */
export function FigureZoom({ language, children, clickToZoom = false }:{language:Language; children:ReactNode; clickToZoom?:boolean}) {
  const t = labels[language];
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const view = useRef<HTMLDivElement>(null);
  const isEnlarged = step > 0;
  const zoomIn = () => setStep(s => Math.min(s+1, scales.length-1));
  const zoomOut = () => setStep(s => Math.max(s-1, 0));
  function reset() {
    setStep(0);
    if (view.current) view.current.scrollTo(0, 0);
  }
  function keyboard(e:KeyboardEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomIn(); }
    else if (e.key === "-" || e.key === "−") { e.preventDefault(); zoomOut(); }
    else if (e.key === "0" && isEnlarged) { e.preventDefault(); reset(); }
  }
  return <div className={styles.wrapper}>
    <div role="group" aria-label={t.tools} className={styles.controls}>
      <button type="button" aria-label={t.less} title={t.less} onClick={zoomOut} disabled={!ready || !isEnlarged}>−</button>
      <output aria-label={t.level} aria-live="polite">{scales[step]}%</output>
      <button type="button" aria-label={t.more} title={t.more} onClick={zoomIn} disabled={!ready || step===scales.length-1}>+</button>
      <button type="button" onClick={reset} disabled={!ready || !isEnlarged}>{t.reset}</button>
    </div>
    <div ref={view} className={styles.viewport} data-enlarged={isEnlarged} role="region" aria-label={t.view} tabIndex={0} onKeyDown={keyboard}>
      <div className={styles.canvas} style={{"--figure-width":`${scales[step]}%`} as CSSProperties}>
        {children}
        {clickToZoom && !isEnlarged && <button type="button" className={styles.tap} disabled={!ready} aria-label={t.more} title={t.more} onClick={() => { zoomIn(); view.current?.focus({preventScroll:true}); }} />}
      </div>
    </div>
    <small className={styles.help}>{t.help}</small>
  </div>;
}
