"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Language } from "../content/course";
import { defaultVirtualPatientId, getVirtualPatientScenario, listVirtualPatientCases } from "../content/virtual-patients";
import { isLabExercise, listLabExercises } from "../content/exercise-expansion";
import LabExerciseView from "./LabExercise";
import AuditoryCaseVideo from "./AuditoryCaseVideo";
import M21SupplementalVideo from "./M21SupplementalVideo";
import { M21PatientVisual } from "./M21PatientVisual";
import { PatientBatchFigure } from "./PatientBatchFigure";
import { ExerciseEvidenceGraph } from "./ExerciseEvidenceGraph";
import {batchPatientMedia, getEarlyClinicalMedia} from "../content/virtual-patient-batch-media";
import VoiceTextarea from "./VoiceTextarea";
import VirtualPatient from "./VirtualPatient";
import VirtualPatientPreview, { VirtualPatientStagesHeading, focusPatientTask } from "./VirtualPatientPreview";
import VirtualPatientVisual from "./VirtualPatientVisual";
import PatientGraphGuide from "./PatientGraphGuide";
import { isSupplementalPatientExercise, patientMaterialKind, virtualPatientCategories } from "../content/virtual-patient-categories";
import styles from "./UnifiedVirtualPatient.module.css";
import { missingBrowserVoice, prepareCourseSpeech } from "../lib/speech";
import { recordOutcome } from "../lib/courseProgress";
import { patientAnswerTextStatus, patientAnswerTextCopy } from "../lib/patientAnswerText";

const interfaceCopy = {
  RU: { stage: "Этап", case: "Пациент / учебный случай", situation: "Что происходит", newData: "Что стало известно", task: "Что нужно решить", why: "Почему так происходит", answer: "Почему вы выбрали этот вариант?", placeholder: "Напишите коротко своими словами…", patient: "Что получилось", mentor: "Наставник", feedback: "Разбор решения", next: "Дальше", previous: "Назад", reset: "Пройти случай заново", listen: "Слушать", stop: "Остановить", restartAudio: "Сначала", choose: "Выберите решение", correct: "Да, этот выбор подходит к ситуации.", revise: "Этот вариант стоит пересмотреть. Сравните его с данными случая.", locked: "Сначала закончите предыдущий этап.", final: "Итог по случаю", saved: "Ответы сохраняются при переходе между этапами.", history: "Что произошло после прошлого решения", completed: "Случай завершён: все 6 этапов пройдены.", reasoningRequired: "Коротко напишите, почему вы выбрали этот вариант.", stagesLocked: "Этапы открываются по порядку. Закончите текущий, чтобы перейти дальше." },
  EN: { stage: "Stage", case: "Patient / teaching case", situation: "What is happening", newData: "What we now know", task: "What you need to decide", why: "Why this happens", answer: "Why did you choose this option?", placeholder: "Write a short explanation in your own words…", patient: "What happened", mentor: "Mentor", feedback: "Decision feedback", next: "Continue", previous: "Back", reset: "Restart case", listen: "Listen", stop: "Stop", restartAudio: "Restart", choose: "Choose a decision", correct: "Yes, this choice fits the situation.", revise: "This choice needs another look. Compare it with the case data.", locked: "Finish the previous stage first.", final: "Case summary", saved: "Answers are retained while moving between stages.", history: "What happened after the previous decision", completed: "Case complete: all 6 stages are finished.", reasoningRequired: "Briefly explain why you chose this option.", stagesLocked: "Stages open in order. Finish the current one to continue." },
  KZ: { stage: "Кезең", case: "Пациент / оқу жағдайы", situation: "Не болып жатыр", newData: "Не белгілі болды", task: "Нені шешу керек", why: "Неліктен бұлай болады", answer: "Неліктен осы нұсқаны таңдадыңыз?", placeholder: "Қысқаша өз сөзіңізбен жазыңыз…", patient: "Не болды", mentor: "Тәлімгер", feedback: "Шешімді талдау", next: "Әрі қарай", previous: "Артқа", reset: "Жағдайды қайта өту", listen: "Тыңдау", stop: "Тоқтату", restartAudio: "Басынан", choose: "Шешімді таңдаңыз", correct: "Иә, бұл таңдау жағдайға сәйкес келеді.", revise: "Бұл нұсқаны қайта қараңыз. Оны жағдай деректерімен салыстырыңыз.", locked: "Алдымен алдыңғы кезеңді аяқтаңыз.", final: "Жағдай бойынша қорытынды", saved: "Кезеңдер арасында өткенде жауаптар сақталады.", history: "Алдыңғы шешімнен кейін не болды", completed: "Жағдай аяқталды: 6 кезеңнің бәрі орындалды.", reasoningRequired: "Неліктен осы нұсқаны таңдағаныңызды қысқаша жазыңыз.", stagesLocked: "Кезеңдер ретімен ашылады. Әрі қарай өту үшін ағымдағы кезеңді аяқтаңыз." },
} as const;

const decisionCopy = {
  RU: { profile:"Профиль решений", correct:"Согласованных решений", strong:"Большинство решений в этом случае верны", forming:"Клиническое мышление формируется", review:"Нужно повторить механизм", next:"Рекомендация", strongNext:"Переходите к следующему модулю или итоговому контролю.", formingNext:"Повторите этапы с ошибками и ещё раз объясните механизм.", reviewNext:"Вернитесь к теории и клиническому мосту, затем пройдите пациента повторно.", errorStage:"Требует разбора" },
  EN: { profile:"Decision profile", correct:"Aligned decisions", strong:"Most decisions in this case are correct", forming:"Clinical reasoning is developing", review:"Mechanism needs review", next:"Recommendation", strongNext:"Continue to the next module or final assessment.", formingNext:"Retry the stages with errors and explain the mechanism again.", reviewNext:"Return to theory and the clinical bridge, then repeat the patient case.", errorStage:"Needs review" },
  KZ: { profile:"Шешімдер профилі", correct:"Сәйкес шешімдер", strong:"Осы жағдайдағы шешімдердің көбі дұрыс", forming:"Клиникалық ойлау қалыптасуда", review:"Механизмді қайталау қажет", next:"Ұсыныс", strongNext:"Келесі модульге немесе қорытынды бақылауға өтіңіз.", formingNext:"Қате кезеңдерді қайталап, механизмді қайта түсіндіріңіз.", reviewNext:"Теория мен клиникалық көпірге оралып, пациент жағдайын қайта өтіңіз.", errorStage:"Талдау қажет" },
} as const;

import { emptyUnifiedPatient as emptyState, restoreUnifiedPatient, commitUnifiedStage, advanceUnifiedStage, retryUnifiedStage, type UnifiedPatientState as StoredState } from "../lib/unifiedPatientState";

const provenanceCopy = {
  RU: { published:"По опубликованному клиническому случаю", simulation:"Учебная симуляция", pending:"Источники откроются после прохождения случая.", section:"Научная основа и происхождение данных", documented:"Что описано в статье", adaptation:"Что добавлено для обучения", sources:"Источники" },
  EN: { published:"Based on a published clinical case", simulation:"Teaching simulation", pending:"Sources unlock after you complete the case.", section:"Scientific basis and provenance", documented:"Findings documented in the article", adaptation:"What was added for teaching", sources:"Sources" },
  KZ: { published:"Жарияланған клиникалық жағдай негізінде", simulation:"Оқу симуляциясы", pending:"Жағдайды аяқтағаннан кейін дереккөздер ашылады.", section:"Ғылыми негізі және деректердің шығу тегі", documented:"Мақалада сипатталған деректер", adaptation:"Оқу үшін қосылған бөліктер", sources:"Дереккөздер" },
} as const;

type Props = { moduleId: number; language: Language };
export default function UnifiedVirtualPatient({ moduleId, language }: Props) {
  // Reset the picker on module change, not language change.
  return <PatientCasePicker key={moduleId} moduleId={moduleId} language={language} />;
}
function PatientCasePicker({ moduleId, language }: Props) {
  const cases = useMemo(() => [...listVirtualPatientCases(moduleId, language), ...listLabExercises(moduleId,language)], [moduleId, language]);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const key = `neuro-course:patient-case-picker:${moduleId}:v1`;
  useEffect(() => {
    if(cases.length<2)return;
    const refresh=()=>{
      const valid=(id:string|null)=>cases.some(item=>item.id===id);
      const linked=new URLSearchParams(window.location.search).get("case");
      if(valid(linked)){
        setSelectedCase(linked);
        try { if(linked) localStorage.setItem(key,linked); } catch { /* Local storage is optional. */ }
        return;
      }
      try {
        const stored=localStorage.getItem(key);
        if(valid(stored)){setSelectedCase(stored);return;}
      } catch { /* Local storage is optional. */ }
      setSelectedCase(cases.find(item => patientMaterialKind(item.id,item.origin,moduleId) === "clinical")?.id ?? defaultVirtualPatientId);
    };
    refresh();
    window.addEventListener("popstate",refresh);
    return ()=>window.removeEventListener("popstate",refresh);
  },[key,cases,moduleId]);
  const title={RU:"Выберите учебный случай",EN:"Choose a teaching case",KZ:"Оқу жағдайын таңдаңыз"}[language];
  const scope={RU:"Ответы и последний результат каждого случая сохраняются отдельно в этом браузере. Дополнительные случаи не меняют оценку основного.",EN:"Each case retains separate answers and its last result in this browser. Extra cases do not change the main case score.",KZ:"Әр жағдайдың жауаптары мен соңғы нәтижесі осы браузерде бөлек сақталады. Қосымша жағдайлар негізгі жағдайдың бағасын өзгертпейді."}[language];
  const caseId=cases.length<2 ? defaultVirtualPatientId : selectedCase;
  const categories = virtualPatientCategories[language];
  const groups = (["clinical","simulation"] as const).map(kind => ({
    kind,
    cases: cases.filter(item => patientMaterialKind(item.id,item.origin,moduleId) === kind),
  })).filter(group => group.cases.length);

  return <>
    {cases.length>1 && <fieldset data-testid="vp-case-picker" className={styles.casePicker}>
      <legend>{title}</legend>
      {groups.map(group => <section key={group.kind} className={styles.pickerGroup} data-patient-group={group.kind} aria-label={categories[group.kind]}>
        <h2>{categories[group.kind]}</h2>
        <div className={styles.caseChoices}>
        {group.cases.map(item=><button key={item.id} type="button" data-case-id={item.id} aria-pressed={selectedCase===item.id} disabled={selectedCase===null} onClick={()=>{
          setSelectedCase(item.id);
          try { localStorage.setItem(key,item.id); } catch { /* Local storage is optional. */ }
          const url=new URL(window.location.href);
          url.searchParams.set("case",item.id);
          if(url.href!==window.location.href)window.history.replaceState(null,"",url);
        }}>{item.title}<small style={{display:"block"}}>{(isSupplementalPatientExercise(item.id) || isLabExercise(moduleId,item.id)) ? categories.extra : item.origin==="published-case" ? provenanceCopy[language].published : group.kind==="clinical" ? categories.fictional : provenanceCopy[language].simulation}</small></button>)}
        </div>
      </section>)}<p>{scope}</p>
      <Link href={`/modules/virtual-patient?lang=${language}`}>{({RU:"Все виртуальные пациенты",EN:"All virtual patients",KZ:"Барлық виртуалды пациенттер"})[language]}</Link>
    <Link href={`/modules/virtual-patient?lang=${language}&type=simulation`} style={{display:"inline-block",marginInlineStart:"1rem"}}>{categories.simulation}</Link>
    </fieldset>}
    {caseId && (isLabExercise(moduleId,caseId)
      ? <LabExerciseView key={caseId} moduleId={moduleId} language={language} caseId={caseId} />
      : moduleId === 1 && caseId === defaultVirtualPatientId
      ? <VirtualPatient language={language} />
      : <PatientAttempt key={caseId} moduleId={moduleId} language={language} caseId={caseId} />)}
  </>;
}

function PatientAttempt({ moduleId, language, caseId }: Props & { caseId:string }) {
  const scenario = useMemo(() => getVirtualPatientScenario(moduleId, language,caseId), [moduleId, language,caseId]);
  const original = caseId===defaultVirtualPatientId;
  const [state, setState] = useState<StoredState>(emptyState);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [activeAudio, setActiveAudio] = useState<"patient" | "mentor" | null>(null);
  const storageKey = original ? `neuro-course:virtual-patient:${moduleId}:v2` : `neuro-course:virtual-patient:${moduleId}:case:${caseId}:v1`;
  const ready = loadedKey === storageKey;
  const answerHintId = useId();
  const stageHeadingId = useId();
  const stageTaskRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (loadedKey === storageKey) return;
    try {
      const raw = localStorage.getItem(storageKey) ?? (original ? localStorage.getItem(`neuro-course:virtual-patient:${moduleId}:${language}:v1`) : null);
      setState(restoreUnifiedPatient(raw));
    } catch { setState(emptyState()); }
    setLoadedKey(storageKey);
  }, [storageKey, moduleId, language, loadedKey,original]);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Keep the active attempt in memory. */ }
  }, [ready, state, storageKey]);

  useEffect(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setActiveAudio(null);
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [moduleId, language, state.current, state.selected[state.current]]);

  const allStagesCompleted = state.committed.every(Boolean);
  useEffect(() => {
    if (!ready || !scenario || !allStagesCompleted) return;
    const correct = scenario.stages.reduce((sum, reviewStage, index) => sum + (state.selected[index] === reviewStage.correctOption ? 1 : 0), 0);
    if (original) {
      recordOutcome(moduleId, "virtual-patient", correct, scenario.stages.length);
      recordOutcome(moduleId, "criterion:clinical:virtual-patient", correct, scenario.stages.length);
    } else recordOutcome(moduleId, "patient-case:"+caseId, correct, scenario.stages.length);
  }, [ready,scenario, allStagesCompleted, moduleId, state.selected,original,caseId]);

  if (!scenario) return null;
  const c = interfaceCopy[language];
  const evidence = scenario.provenance;
  const pc = provenanceCopy[language];
  const stage = scenario.stages[state.current];
  const selected = state.selected[state.current];
  const selectedOption = selected === null ? null : stage.options[selected];
  const previousSelection = state.current > 0 ? state.selected[state.current - 1] : null;
  const previousOption = previousSelection === null ? null : scenario.stages[state.current - 1].options[previousSelection];
  const complete = selected !== null;
  const answerStatus = patientAnswerTextStatus(state.notes[state.current]);
  const reasoningComplete = answerStatus === "ready";
  const validation = patientAnswerTextCopy[language];
  const decisionCommitted = state.committed[state.current];
  const submitCopy = {
    RU: { check: "Показать разбор", retry: "Повторить с этого этапа", warning: "Повтор этого этапа сбросит ответы на нём и на последующих этапах." },
    EN: { check: "Reveal feedback", retry: "Retry from this stage", warning: "Retrying clears this stage and any later answers." },
    KZ: { check: "Талдауды көрсету", retry: "Осы кезеңнен қайталау", warning: "Қайталау осы және кейінгі кезеңдердің жауаптарын тазартады." },
  }[language];
  const d = decisionCopy[language];
  const correctDecisions = scenario.stages.reduce((sum, reviewStage, index) => sum + (state.selected[index] === reviewStage.correctOption ? 1 : 0), 0);
  const decisionPercent = Math.round((correctDecisions / scenario.stages.length) * 100);
  const decisionLevel = decisionPercent >= 80 ? d.strong : decisionPercent >= 50 ? d.forming : d.review;
  const decisionAdvice = decisionPercent >= 80 ? d.strongNext : decisionPercent >= 50 ? d.formingNext : d.reviewNext;

  function speak(value: string, role: "patient" | "mentor") {
    const utterance = prepareCourseSpeech(value, language);
    setAudioUnavailable(!utterance);
    if (!utterance) return;
    utterance.rate = role === "mentor" ? 0.88 : 0.94;
    utterance.pitch = role === "mentor" ? 0.92 : 1;
    utterance.onend = () => setActiveAudio(null);
    utterance.onerror = () => { setActiveAudio(null); setAudioUnavailable(true); };
    setActiveAudio(role);
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setActiveAudio(null);
  }

  function AudioControls({ value, role }: { value: string; role: "patient" | "mentor" }) {
    return <div className={styles.audioControls} aria-label={role === "mentor" ? c.mentor : c.patient}>
      <button type="button" onClick={() => speak(value, role)} aria-pressed={activeAudio === role}>🔊 {c.listen}</button>
      <button type="button" onClick={stopSpeech}>■ {c.stop}</button>
      <button type="button" onClick={() => speak(value, role)}>↺ {c.restartAudio}</button>
    </div>;
  }

  function choose(index: number) {
    setState((value) => value.committed[value.current] ? value : ({ ...value, selected: value.selected.map((item, i) => i === value.current ? index : item) }));
  }

  function updateNote(note: string) {
    setState((value) => value.committed[value.current] ? value : ({ ...value, notes: value.notes.map((item, i) => i === value.current ? note : item) }));
  }

  function reset() {
    try { localStorage.removeItem(storageKey); } catch {}
    setState(emptyState());
  }

  return <article className={styles.patient} data-testid="unified-virtual-patient" data-module-id={moduleId} data-case-id={caseId} lang={language === "KZ" ? "kk" : language.toLowerCase()}>
    <header className={styles.header}>
      <div>
        <h1>{scenario.title}</h1>
        <strong data-testid="vp-origin" data-origin={evidence?.kind ?? "simulation"}>{isSupplementalPatientExercise(caseId) ? virtualPatientCategories[language].extra : evidence?.kind === "published-case" ? pc.published : patientMaterialKind(caseId, evidence?.kind ?? "simulation", moduleId) === "clinical" ? virtualPatientCategories[language].fictional : pc.simulation}</strong>
        <p>{scenario.syntheticNote}</p>
        {evidence && !allStagesCompleted && <p>{pc.pending}</p>}
      </div>
      <div className={styles.progressText}>{c.stage} {state.current + 1}/6</div>
    </header>
    <VirtualPatientPreview key={`${caseId}:${language}`} moduleId={moduleId} caseId={caseId} language={language}
      taskHeadingRef={stageTaskRef} published={evidence?.kind === "published-case"} />
    <VirtualPatientStagesHeading language={language} id={stageHeadingId} />
    {audioUnavailable && <p role="status">{missingBrowserVoice[language]}</p>}
    <progress value={state.current + 1} max={6} aria-label={`${c.stage} ${state.current + 1}/6`} />
    <nav className={styles.stageNav} aria-label={c.stage}>
      {scenario.stages.map((item, index) => {
        const locked = !ready || index > state.unlocked;
        return <button key={item.id} type="button" className={index === state.current ? styles.activeStage : undefined} data-locked={locked || undefined} aria-disabled={locked} aria-current={index === state.current ? "step" : undefined} title={locked ? c.locked : undefined} onClick={() => {
          if (locked) return;
          setState((value) => value.current === index ? value : ({ ...value, current: index }));
          focusPatientTask(stageTaskRef.current);
        }}><span>{index + 1}</span><b>{item.title}</b>{locked && <i aria-hidden="true">🔒</i>}</button>;
      })}
    </nav>
    <p className={styles.stageHelp}>{c.stagesLocked}</p>
    <div className={styles.desk}>
      <aside className={styles.patientCard}>
        {scenario.visualProfile && <><div className={styles.patientPortrait} data-patient-age={scenario.visualProfile.age} data-patient-sex={scenario.visualProfile.sex} data-patient-age-group={scenario.visualProfile.visualAgeGroup}>
          <Image src={scenario.visualProfile.patientVisual} width={1536} height={1024} priority sizes="(max-width: 700px) 100vw, (max-width: 900px) 320px, 280px" alt={`${c.case}: ${scenario.profile}`} />
          <span>{c.stage} {state.current + 1}/6</span>
        </div>
        <VirtualPatientVisual moduleId={moduleId} stage={state.current + 1} selected={decisionCommitted ? selected : null} language={language} /></>}
        <div className={styles.caseLabel}>{c.case}</div><h2>{scenario.patient}</h2><p className={styles.profile}>{scenario.profile}</p><div className={styles.patientBubble}>{scenario.opening}</div>
      </aside>
      <section className={styles.workspace} aria-labelledby="vp-stage-title">
        <div className={styles.stageCount}>{c.stage} {state.current + 1}/6</div>
        <h2 id="vp-stage-title" ref={stageTaskRef} tabIndex={-1} className={styles.stageTaskHeading}>{stage.title}</h2>
        {previousOption && <div className={styles.response} data-testid="branch-consequence"><h3>{c.history}</h3><p>{previousOption.response}</p></div>}
        <section className={styles.situationCard}><h3>{c.situation}</h3><p>{stage.situation}</p></section>
        <section className={styles.dataCard}><h3>{c.newData}</h3><p>{stage.newData}</p></section>
        {!decisionCommitted && state.current === 0 && <PatientGraphGuide caseId={caseId} language={language} />}
        <section className={styles.taskCard}><h3>{c.task}</h3><p>{stage.task}</p></section>
        <fieldset disabled={!ready || decisionCommitted}><legend>{c.choose}</legend>
          {stage.options.map((option, index) => <label key={option.id} className={selected === index ? styles.selected : undefined}><input type="radio" name={`vp-${moduleId}-${caseId}-${state.current}`} checked={selected === index} onChange={() => choose(index)} /> {option.text}</label>)}
        </fieldset>
        <label className={styles.reasoning}><strong>{c.answer}</strong><VoiceTextarea language={language} value={state.notes[state.current]} onValue={updateNote} placeholder={c.placeholder} rows={4} maxLength={5000} aria-describedby={answerHintId} disabled={!ready || decisionCommitted} /></label>
        <p id={answerHintId} data-testid="vp-answer-hint" className={styles.saved} role="status">
          {decisionCommitted
            ? (state.current < 5 ? validation.next : c.completed)
            : (answerStatus === "too-short" ? validation.short
               : answerStatus === "placeholder" ? validation.placeholder
               : validation.explanation)}
        </p>
        <p className={styles.saved}>{c.saved}</p>
        {!decisionCommitted && <button type="button" data-testid="vp-submit" disabled={!ready || !complete || !reasoningComplete} onClick={() => setState(commitUnifiedStage)}>{submitCopy.check}</button>}
        {selectedOption && decisionCommitted && <div className={styles.response} role="status" aria-live="polite"><div className={styles.responseHeaderControls}><h3>{c.patient}</h3><AudioControls value={selectedOption.response} role="patient" /></div><div className={styles.audioText}><p>{selectedOption.response}</p></div></div>}
        {selectedOption && decisionCommitted && <div className={selected === stage.correctOption ? styles.feedbackGood : styles.feedbackReview}><h3>{c.feedback}</h3><strong>{selected === stage.correctOption ? c.correct : c.revise}</strong><p>{selectedOption.feedback}</p><h3>{c.why}</h3><p>{stage.mechanism}</p></div>}
        {decisionCommitted && <div className={styles.actions}><button type="button" data-testid="vp-retry" onClick={() => setState(retryUnifiedStage)}>{submitCopy.retry}</button>{state.current < 5 && <button type="button" data-testid="vp-next" onClick={() => { setState(advanceUnifiedStage); focusPatientTask(stageTaskRef.current); }}>{c.next}</button>}<p className={styles.saved}>{submitCopy.warning}</p></div>}
        {moduleId === 21 && ready && selectedOption && decisionCommitted && <M21PatientVisual stageId={stage.id} language={language} />}
        {ready && selectedOption && decisionCommitted && <PatientBatchFigure moduleId={moduleId} caseId={caseId} stageId={stage.id} language={language} />}
        {ready && selectedOption && decisionCommitted && <ExerciseEvidenceGraph stageId={stage.id} language={language} />}

        {state.current === 5 && allStagesCompleted && <section className={styles.final} data-testid="virtual-patient-review">
          <h3>{c.final}</h3><p><strong>{c.completed}</strong></p>
          <div style={{margin:"14px 0",padding:"14px 16px",border:"1px solid #d6e3eb",borderRadius:12,background:"#f8fcff"}}>
            <h4 style={{margin:"0 0 8px"}}>{d.profile}</h4>
            <p style={{margin:"0 0 6px"}}><strong>{d.correct}: {correctDecisions}/6 · {decisionPercent}%</strong></p>
            <progress value={correctDecisions} max={6} aria-label={d.profile} style={{width:"100%"}} />
            <p style={{margin:"8px 0 4px"}}>{decisionLevel}</p>
            <p style={{margin:0}}><strong>{d.next}:</strong> {decisionAdvice}</p>
          </div>
          <p>{scenario.mechanismSummary}</p>
          {moduleId === 21 && caseId === "published-auditory-dissociation" && <AuditoryCaseVideo key={language} language={language} />}
          {(caseId !== "published-auditory-dissociation" || getEarlyClinicalMedia(moduleId,caseId)) && <M21SupplementalVideo key={language} moduleId={moduleId} caseId={caseId} language={language} title={scenario.title} summary={scenario.mechanismSummary} />}
          {evidence && <section data-testid="vp-provenance" aria-label={pc.section}>
            <h4>{pc.section}</h4>
            {evidence.kind === "published-case" && <>
              <h5>{pc.documented}</h5>
              <ul>{evidence.documented.map(item => <li key={item}>{item}</li>)}</ul>
            </>}
            <h5>{pc.adaptation}</h5>
            <p>{evidence.adaptationNote}</p>
            <h5>{pc.sources}</h5>
            <ul>{evidence.citations.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.title}</a></li>)}</ul>
          </section>}
          {scenario.comparisonLink && <p><Link href={scenario.comparisonLink.href}>{scenario.comparisonLink.title}</Link></p>}
          <ol className={styles.reviewList}>
            {scenario.stages.map((reviewStage, index) => {
              const reviewSelection = state.selected[index];
              const reviewOption = reviewSelection === null ? null : reviewStage.options[reviewSelection];
              return <li key={reviewStage.id}>
                <strong>{index + 1}. {reviewStage.title}</strong>
                {reviewOption && <><span>{reviewOption.text}</span><small>{reviewOption.response}</small>{reviewSelection !== reviewStage.correctOption && <small><strong>{d.errorStage}</strong></small>}</>}
              </li>;
            })}
          </ol>
        </section>}
        <div className={styles.actions}><button type="button" data-testid="vp-previous" disabled={state.current === 0} onClick={() => { setState((value) => ({ ...value, current: Math.max(0, value.current - 1) })); focusPatientTask(stageTaskRef.current); }}>{c.previous}</button></div>
      </section>
      <aside className={styles.mentorCard} aria-live="polite">
        <Image src="/images/module1/virtual-mentor-clinic.png" width={1456} height={1024} sizes="(max-width: 700px) 100vw, 270px" alt={c.mentor} />
        <details className={styles.mentorDetails} open>
          <summary>{c.mentor}</summary>
          <div className={styles.mentorHeaderControls}><h2>{c.mentor}</h2><AudioControls value={selectedOption && decisionCommitted ? selectedOption.feedback : stage.mentorPrompt} role="mentor" /></div>
          <div className={styles.mentorText}><p>{selectedOption && decisionCommitted ? selectedOption.feedback : stage.mentorPrompt}</p></div>
        </details>
      </aside>
    </div>
    <button type="button" className={styles.reset} data-testid="vp-reset" disabled={!ready} onClick={reset}>{c.reset}</button>
  </article>;
}
