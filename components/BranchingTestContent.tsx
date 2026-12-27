"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import type { Language } from "../content/types";
import type { BranchingTest, TheoryTarget } from "../content/tests";
import { initialState, summarize, transition, type TestAction, type TestState } from "../lib/tests/engine";
import { browserLegacyRevision, historicalMainTotal, isMeaningfulTestAttempt, readTestAttempt, testRevisionStorage } from "../lib/tests/savedAttempt";
import { recordOutcome } from "../lib/courseProgress";
import styles from "./BranchingTestContent.module.css";

const labels = {
  RU: { selectHint:"Сначала выберите один вариант ответа.", retry: "Повторить ошибочные задания", retryResult: "Результат повторения", original: "Результат основного прохождения", answer: "Правильный ответ", retryNote: "Повторение не изменяет результат основного прохождения.", score:"Результат", mastered:"Освоено", forming:"Формируется", review:"Требует повторения", next:"Следующий шаг", nextGood:"Перейдите к ситуационным задачам или виртуальному пациенту.", nextForming:"Повторите слабые темы и выполните ошибочные задания ещё раз.", nextReview:"Вернитесь к теории по слабым темам, затем повторите тест." },
  KZ: { selectHint:"Алдымен бір жауап нұсқасын таңдаңыз.", retry: "Қате орындалған тапсырмаларды қайталау", retryResult: "Қайталау нәтижесі", original: "Негізгі өту нәтижесі", answer: "Дұрыс жауап", retryNote: "Қайталау негізгі өту нәтижесін өзгертпейді.", score:"Нәтиже", mastered:"Меңгерілді", forming:"Қалыптасуда", review:"Қайталау қажет", next:"Келесі қадам", nextGood:"Жағдаяттық тапсырмаларға немесе виртуалды пациентке өтіңіз.", nextForming:"Әлсіз тақырыптарды қайталап, қате тапсырмаларды қайта орындаңыз.", nextReview:"Әлсіз тақырыптар бойынша теорияға оралып, содан кейін тестті қайталаңыз." },
  EN: { selectHint:"Select one answer option first.", retry: "Retry incorrect questions", retryResult: "Retry result", original: "Original attempt result", answer: "Correct answer", retryNote: "Retrying does not change the original attempt result.", score:"Score", mastered:"Mastered", forming:"Developing", review:"Needs review", next:"Next step", nextGood:"Continue to case problems or the virtual patient.", nextForming:"Review weak topics and retry the incorrect questions.", nextReview:"Return to theory for weak topics, then repeat the test." },
};

type Props={test:BranchingTest;language:Language;moduleId:number};
const versionsCopy={
 RU:{versions:"Версия теста",current:"Текущий тест",archived:"Сохранённая прежняя попытка",note:"Прежняя попытка открывается с исходными заданиями и не заменяет результат текущего теста.",loading:"Открываю тест…",unavailable:"Сохранённые ответы не совпадают с доступной версией. Они не удалены и не пересчитаны."},
 EN:{versions:"Test version",current:"Current test",archived:"Saved earlier attempt",note:"The earlier attempt uses its original questions and does not replace the current test result.",loading:"Opening test…",unavailable:"The saved answers do not match an available version. They have not been deleted or rescored."},
 KZ:{versions:"Тест нұсқасы",current:"Қазіргі тест",archived:"Сақталған алдыңғы талпыныс",note:"Алдыңғы талпыныс бастапқы тапсырмаларымен ашылады және қазіргі тест нәтижесін алмастырмайды.",loading:"Тест ашылып жатыр…",unavailable:"Сақталған жауаптар қолжетімді нұсқаға сәйкес келмейді. Олар жойылған жоқ және қайта бағаланған жоқ."},
} as const;

export default function BranchingTestContent(props:Props) {
  return <VersionedTest key={`${props.moduleId}:${props.language}:${props.test.revisions?.current??browserLegacyRevision}`} {...props} />;
}

function VersionedTest({test,language,moduleId}:Props){
  const current=test.revisions?.current??browserLegacyRevision;
  const [choice,setChoice]=useState<string|null>(null);
  const [archived,setArchived]=useState<string[]>([]);
  const [incompatible,setIncompatible]=useState<string[]>([]);
  const rootKey=`neuro-course:test-version:${moduleId}:${language}:v1`;
  const v=versionsCopy[language];
  const registry=useMemo(()=>({...test.revisions?.archived,[current]:test}),[current,test]);
  useEffect(()=>{
    const existing:string[]=[],unfinished:string[]=[],invalid:string[]=[];
    let currentStarted=false;
    try{
      for(const [revision,bank] of Object.entries(registry)){
        const raw=localStorage.getItem(testRevisionStorage(moduleId,language,revision));
        const saved=readTestAttempt(bank,raw);
        if(raw&&!saved)invalid.push(revision);
        if(isMeaningfulTestAttempt(saved)){
          if(revision===current)currentStarted=true;
          else{
            existing.push(revision);
            if(saved && saved.phase!=="results" && saved.retryIds===null)unfinished.push(revision);
          }
        }
      }
      const savedChoice=localStorage.getItem(rootKey);
      setChoice(savedChoice&&(savedChoice===current||existing.includes(savedChoice))
        ? savedChoice
        : currentStarted ? current : unfinished[0]??current);
    }catch{setChoice(current)}
    setArchived(existing);setIncompatible(invalid);
  },[registry,current,moduleId,language,rootKey]);
  if(choice===null)return <p role="status">{v.loading}</p>;
  function choose(value:string){setChoice(value);try{localStorage.setItem(rootKey,value)}catch{}}
  const previous=choice!==current;
  return <>
    {!!archived.length&&<nav aria-label={v.versions} data-testid="test-bank-picker" style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:12}}>
      <button type="button" data-bank={current} aria-pressed={!previous} onClick={()=>choose(current)}>{v.current}</button>
      {archived.map(id=><button key={id} type="button" data-bank={id} aria-pressed={choice===id} onClick={()=>choose(id)}>{v.archived}{archived.length>1?` (${id})`:""}</button>)}
    </nav>}
    {previous&&<p>{v.note}</p>}
    {!!incompatible.length&&<p role="status">{v.unavailable}</p>}
    {!incompatible.includes(choice)&&<TestAttempt key={choice} test={registry[choice]} language={language} moduleId={moduleId} revision={choice} archived={previous}/>}
  </>;
}

function TestAttempt({ test, language, moduleId,revision,archived }: Props & {revision:string;archived:boolean}) {
  const storageKey = testRevisionStorage(moduleId,language,revision);
  const [state,setState]=useState(() => {
    try {return readTestAttempt(test,localStorage.getItem(storageKey))??initialState(test)} catch{return initialState(test)}
  });
  const [frozenTotal,setFrozenTotal]=useState(()=>historicalMainTotal(state,test));
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, [state.current, state.phase]);
  const ui = test.ui;
  const copy = labels[language];
  const result = summarize(test, state, frozenTotal??undefined);
  const percent = result.total ? Math.round((result.firstCorrect / result.total) * 100) : 0;
  const levelLabel = percent >= 80 ? copy.mastered : percent >= 50 ? copy.forming : copy.review;
  const nextAdvice = percent >= 80 ? copy.nextGood : percent >= 50 ? copy.nextForming : copy.nextReview;
  function dispatch(action:TestAction){
    if(archived&&action.type==="restart")return;
    const updated=transition(test,state,action);
    if(updated===state)return;
    const ended=state.phase!=="results"&&updated.phase==="results"&&updated.retryIds===null;
    const denom=action.type==="restart"?null:ended?test.mainIds.length:frozenTotal;
    setFrozenTotal(denom);setState(updated);
    try{localStorage.setItem(storageKey,JSON.stringify(updated))}catch{}
    if(ended){
      const completed=summarize(test,updated,denom??undefined);
      if (archived) {
        recordOutcome(moduleId, "tests-history:"+revision, completed.firstCorrect, completed.total);
        return;
      }
      recordOutcome(moduleId, "tests", completed.firstCorrect, completed.total);
      const initiallyWrong = [...new Set(updated.attempts.filter(attempt => attempt.level === "main" && !attempt.correct).map(attempt => attempt.competency))];
      const corrected = initiallyWrong.filter(competency =>
        updated.attempts.some(attempt => attempt.competency === competency && attempt.level !== "main" && attempt.correct)
      );
      if (initiallyWrong.length) recordOutcome(moduleId, "criterion:correction", corrected.length, initiallyWrong.length);
      for (const competency of Object.keys(test.competencies)) {
        const mainAttempt = updated.attempts.find(attempt => attempt.level === "main" && attempt.competency === competency);
        if (mainAttempt) recordOutcome(moduleId, `criterion:${competency}`, mainAttempt.correct ? 1 : 0, 1);
      }
      // Module 1 is the richer pilot: preserve its ten topic competencies and
      // aggregate them into the shared course-level assessment criteria.
      if (moduleId === 1) {
        const groups: Record<string, string[]> = {
          concept: ["organization", "cns-pns", "effector"],
          mechanism: ["afferent", "efferent", "excitation", "synapse"],
          application: ["integration", "regulation"],
          transfer: ["feedback", "integration"],
          justification: ["organization", "feedback", "regulation"],
        };
        for (const [criterion, competencies] of Object.entries(groups)) {
          const attempts = competencies
            .map(competency => updated.attempts.find(attempt => attempt.level === "main" && attempt.competency === competency))
            .filter((attempt): attempt is NonNullable<typeof attempt> => Boolean(attempt));
          if (attempts.length) recordOutcome(moduleId, `criterion:${criterion}`, attempts.filter(attempt => attempt.correct).length, attempts.length);
        }
      }
    }
  }
  const node = test.nodes[state.current];
  const displayedOptions = useMemo(() => {
    if (node?.type !== "question") return [];
    // Stable per question/language: remove answer-position cues without reshuffling during interaction.
    const seed = `${moduleId}:${language}:${node.id}`.split("").reduce((acc, char) => ((acc * 31) + char.charCodeAt(0)) >>> 0, 2166136261);
    return node.options
      .map((option, index) => ({ option, key: (((seed ^ ((index + 1) * 2654435761)) >>> 0) * 1597334677) >>> 0 }))
      .sort((a, b) => a.key - b.key)
      .map(({ option }) => option);
  }, [node, moduleId, language]);
  const attempts = state.retryIds === null ? state.attempts : state.retryAttempts;
  const last = attempts[attempts.length - 1];
  const canRetry = attempts.some(attempt => !attempt.correct);
  const theory = (target: TheoryTarget) => (
    <a href={`/modules/${target.moduleId}/theory?lang=${language}#${target.anchor}`} target="_blank" rel="noopener noreferrer">
      {ui.openTheory} ({ui.newTab})
    </a>
  );

  return (
    <article className={styles.test} data-testid="branching-test" data-bank={revision} lang={language === "KZ" ? "kk" : language.toLowerCase()}>
      <h1>{test.title}</h1>
      <p>{ui.introduction}</p>
      <p className={styles.note}>{ui.localNote} {ui.languageWarning}</p>
      <p>{state.retryIds === null ? ui.mainProgress : copy.retry}: {state.retryIds === null ? result.mainAnswered : state.retryAttempts.length} / {state.retryIds === null ? result.total : state.retryIds.length}</p>
      {state.phase === "results" ? (
        <section data-testid="results">
          <h2 ref={heading} tabIndex={-1}>{ui.complete}</h2>
          <h3>{copy.original}</h3>
          <div style={{margin:"0 0 18px",padding:"16px",border:"1px solid #d6e3eb",borderRadius:"14px",background:"#f8fcff"}}>
            <p style={{margin:"0 0 6px",fontSize:"18px"}}><strong>{copy.score}: {percent}% · {levelLabel}</strong></p>
            <progress value={result.firstCorrect} max={result.total} aria-label={copy.score} style={{width:"100%"}} />
            <p style={{margin:"10px 0 0"}}><strong>{copy.next}:</strong> {nextAdvice}</p>
          </div>
          <dl className={styles.metrics}>
            <div><dt>{ui.firstAttempt}</dt><dd>{result.firstCorrect} / {result.total}</dd></div>
            <div><dt>{ui.mastery}</dt><dd>{result.mastered} / {result.total}</dd></div>
            <div><dt>{ui.recoveredCount}</dt><dd>{result.recovered}</dd></div>
            <div><dt>{ui.extraCount}</dt><dd>{result.additional}</dd></div>
            <div><dt>{ui.remediationCount}</dt><dd>{result.remediations}</dd></div>
          </dl>
          <p>{ui.resultNote}</p>
          {state.retryIds !== null && <div role="status"><h3>{copy.retryResult}</h3><p>{state.retryAttempts.filter(attempt => attempt.correct).length} / {state.retryIds.length}</p><p>{copy.retryNote}</p></div>}
          <h3>{ui.weakTopics}</h3>
          {result.weak.length ? <ul>{result.weak.map(id => <li key={id}>{test.competencies[id].title}: {result.unresolved.includes(id) ? ui.needsReview : ui.recovered}. {theory(test.competencies[id].theoryTarget)}</li>)}</ul> : <p>{ui.noWeakTopics}</p>}
          <div className={styles.actions}>
            {canRetry && <button data-action="retry" onClick={() => dispatch({ type: "retry" })}>{copy.retry}</button>}
            {!archived&&<button data-action="restart" onClick={() => dispatch({ type: "restart" })}>{ui.restart}</button>}
          </div>
          <details><summary>{ui.route}</summary><ol>{state.history.map((event, index) => <li key={index}>{event.type === "review" ? `${ui.theoryVisit}: ${test.competencies[event.competency].title}` : `${test.nodes[event.attempt.nodeId].type === "question" ? test.competencies[event.attempt.competency].title : ""}: ${event.attempt.correct ? ui.correct : ui.reviewNeeded}`}</li>)}</ol></details>
        </section>
      ) : node.type === "question" ? (
        <section data-node={node.id}>
          <p>{ui.competency}: {test.competencies[node.competency].title} · {node.level === "main" ? ui.mainQuestion : node.level === "basic" ? ui.basic : ui.additional}</p>
          <h2 ref={heading} tabIndex={-1}>{node.prompt}</h2>
          <fieldset disabled={state.phase !== "question"}>
            <legend>{ui.select}</legend>
            {displayedOptions.map(option => <label key={option.id} className={styles.option}><input type="radio" name={node.id} value={option.id} checked={state.selected === option.id} onChange={() => dispatch({ type: "select", answer: option.id })} />{option.text}</label>)}
          </fieldset>
          {state.phase === "question" ? <><button data-action="check" disabled={state.selected === null} aria-describedby={state.selected === null ? "test-check-hint" : undefined} onClick={() => dispatch({ type: "check" })}>{ui.check}</button>{state.selected === null && <p id="test-check-hint" className={styles.actionHint}>{copy.selectHint}</p>}</> : (
            <>
              <div role="status" className={last.correct ? styles.correct : styles.feedback}>
                <strong>{last.correct ? ui.correct : ui.reviewNeeded}</strong>
                <p>{copy.answer}: {node.options.find(option => option.id === node.correctAnswer)?.text}</p>
                <p>{node.explanation}</p>
                {!last.correct && node.level === "basic" && state.retryIds === null && <p>{ui.unresolvedFeedback}</p>}
              </div>
              <button data-action="continue" onClick={() => dispatch({ type: "continue" })}>{ui.continue}</button>
            </>
          )}
          {state.phase !== "question" && <p>{theory(test.competencies[node.competency].theoryTarget)}</p>}
        </section>
      ) : (
        <section data-node={node.id}>
          <h2 ref={heading} tabIndex={-1}>{node.depth === 1 ? ui.review : ui.detailedReview}</h2>
          <p>{node.text}</p>
          <p>{theory(node.theoryTarget)}</p>
          <button data-action="continue" onClick={() => dispatch({ type: "continue" })}>{ui.reviewed}</button>
        </section>
      )}
    </article>
  );
}
