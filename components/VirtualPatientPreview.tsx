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

const stageGuide = {
  RU: "Выполните задание этапа, прочитайте пояснение и нажмите «Дальше». Неверный ответ не останавливает прохождение.",
  EN: "Complete the stage task, read the feedback, then select Continue. A wrong answer does not stop you from progressing.",
  KZ: "Кезең тапсырмасын орындап, түсіндірмені оқыңыз да, «Әрі қарай» түймесін басыңыз. Қате жауап келесі кезеңге өтуге кедергі болмайды.",
} as const;

export function focusPatientTask(heading: HTMLHeadingElement | null) {
  if (!heading) return;
  requestAnimationFrame(() => {
    if (!heading.isConnected) return;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start" });
  });
}

export function VirtualPatientStagesHeading({ language, id }: { language: Language; id: string }) {
  return <>
    <h2 id={id} tabIndex={-1} className={styles.patientStagesHeading} data-testid="vp-stages-heading">
      {copy[language].stages}
    </h2>
    <p className={styles.stageFlowGuide} data-testid="vp-stage-flow-guide">{stageGuide[language]}</p>
  </>;
}

export default function VirtualPatientPreview({ moduleId, caseId, language, taskHeadingRef, published = false }: {
  moduleId: number;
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
    focusPatientTask(heading);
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
      <M21SupplementalVideo moduleId={moduleId} caseId={caseId} language={language} title={c.title}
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
