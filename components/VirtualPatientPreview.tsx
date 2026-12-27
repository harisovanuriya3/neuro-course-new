"use client";

import { useRef, useState, type RefObject } from "react";
import type { Language } from "../content/course";
import M21SupplementalVideo from "./M21SupplementalVideo";
import styles from "./UnifiedVirtualPatient.module.css";

const copy = {
  RU: { label: "Смотреть короткое видео", note: "Без подсказок и ответов", title: "К началу случая", stages: "Этапы работы с пациентом", skip: "Сразу к заданию", go: "К заданию" },
  EN: { label: "Watch the short preview", note: "No hints or answers", title: "Before the case", stages: "Patient case steps", skip: "Skip to the task", go: "Go to the task" },
  KZ: { label: "Қысқа бейнені көру", note: "Ишаралар мен жауаптар жоқ", title: "Жағдай басталмас бұрын", stages: "Пациентпен жұмыс кезеңдері", skip: "Бірден тапсырмаға өту", go: "Тапсырмаға өту" },
} as const;

export function VirtualPatientStagesHeading({ language, id }: { language: Language; id: string }) {
  return <h2 id={id} tabIndex={-1} className={styles.patientStagesHeading} data-testid="vp-stages-heading">
    {copy[language].stages}
  </h2>;
}

export default function VirtualPatientPreview({ caseId, language, taskHeadingRef, published = false }: {
  caseId: string;
  language: Language;
  taskHeadingRef: RefObject<HTMLHeadingElement | null>;
  published?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const disclosure = useRef<HTMLDetailsElement>(null);
  const c = copy[language];
  const goToTask = () => {
    const heading = taskHeadingRef.current;
    if (!heading) return;
    if (disclosure.current) disclosure.current.open = false;
    setOpen(false);
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start" });
  };
  return <div className={styles.previewChoices} data-testid="vp-entry-options">
    <details ref={disclosure} data-testid="vp-case-preview" className={styles.casePreview}
    onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary>
      <span className={styles.previewPlay} aria-hidden="true">▶</span>
      <span className={styles.previewCopy}>
        <strong>{c.label}</strong>
        <small>{c.note}</small>
      </span>
      <span className={styles.previewChevron} aria-hidden="true">⌄</span>
    </summary>
    {open && <>
      <M21SupplementalVideo caseId={caseId} language={language} title={c.title}
        summary="" previewIntro previewPublished={published} />
      <div className={styles.previewAction}>
        <button type="button" data-testid="vp-preview-to-stages" onClick={goToTask}>{c.go} <span aria-hidden="true">↓</span></button>
      </div>
    </>}
    </details>
    <button type="button" data-testid="vp-skip-preview" className={styles.previewSkip} onClick={goToTask}>
      {c.skip} <span aria-hidden="true">↓</span>
    </button>
  </div>;
}
