"use client";

import { useState } from "react";
import type { Language } from "../content/course";
import M21SupplementalVideo from "./M21SupplementalVideo";
import styles from "./UnifiedVirtualPatient.module.css";

const copy = {
  RU: { label: "Смотреть короткое видео", note: "Без подсказок и ответов", title: "К началу случая" },
  EN: { label: "Watch the short preview", note: "No hints or answers", title: "Before the case" },
  KZ: { label: "Қысқа бейнені көру", note: "Ишаралар мен жауаптар жоқ", title: "Жағдай басталмас бұрын" },
} as const;

export default function VirtualPatientPreview({ caseId, language, published = false }: {
  caseId: string;
  language: Language;
  published?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const c = copy[language];
  return <details data-testid="vp-case-preview" className={styles.casePreview}
    onToggle={(event) => setOpen(event.currentTarget.open)}>
    <summary>
      <span className={styles.previewPlay} aria-hidden="true">▶</span>
      <span className={styles.previewCopy}>
        <strong>{c.label}</strong>
        <small>{c.note}</small>
      </span>
      <span className={styles.previewChevron} aria-hidden="true">⌄</span>
    </summary>
    {open && <M21SupplementalVideo caseId={caseId} language={language} title={c.title}
      summary="" previewIntro previewPublished={published} />}
  </details>;
}
