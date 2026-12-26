import type { Language } from "../content/course";
import styles from "./UnifiedVirtualPatient.module.css";

const words = {
  RU: {
    smellTitle:"Как аромат пищи достигает обонятельной области",
    route:["Летучие вещества в полости рта", "Носоглотка", "Обонятельная область носа"],
    smellNote:"Это схема ретроназального пути, а не рисунок анатомии пациентки. Сладость и аромат оценивают раздельно.",
    vestibularTitle:"Вестибулоокулярный рефлекс: ответы трёх каналов слева",
    canals:["Горизонтальный", "Передний", "Задний"],
    gain:"Коэффициент усиления рефлекса (безразмерный)",
    vestibularNote:"Опубликованные измерения при повторном обследовании. Шкала от 0 до 1 показывает относительные длины полос, а не границу нормы.",
  },
  EN: {
    smellTitle:"How food aroma reaches the olfactory region",
    route:["Volatile compounds in the mouth", "Nasopharynx", "Olfactory region of the nose"],
    smellNote:"A schematic of the retronasal route, not a drawing of this patient's anatomy. Sweetness and aroma are assessed separately.",
    vestibularTitle:"Vestibulo-ocular reflex: responses from three left canals",
    canals:["Horizontal", "Anterior", "Posterior"],
    gain:"Reflex gain (dimensionless)",
    vestibularNote:"Published measurements at follow-up. The 0–1 scale sets the bar lengths, not a normality threshold.",
  },
  KZ: {
    smellTitle:"Тағамның хош иісі иіс сезу аймағына қалай жетеді?",
    route:["Ауыз қуысындағы ұшпа заттар", "Мұрын-жұтқыншақ", "Мұрынның иіс сезу аймағы"],
    smellNote:"Бұл пациент анатомиясының суреті емес, ретроназалдық жолдың сызбасы. Тәттілік пен хош иіс бөлек бағаланады.",
    vestibularTitle:"Вестибулоокулярлық рефлекс: сол жақтағы үш каналдың жауабы",
    canals:["Көлденең", "Алдыңғы", "Артқы"],
    gain:"Рефлекстің күшейту коэффициенті (өлшемсіз)",
    vestibularNote:"Қайталап тексергендегі жарияланған өлшемдер. 0–1 шкаласы жолақтардың ұзындығын көрсетеді, қалып шегін емес.",
  },
} as const;

// Only mount this component under the committed-decision gate in PatientAttempt.
export function M21PatientVisual({ stageId, language }: {stageId: string; language: Language}) {
  const w = words[language];
  if (stageId === "vp-21-flavor-without-aroma-r1-mouth") {
    return <figure data-testid="vp-m21-visual" data-visual="retronasal" className={styles.m21Figure}>
      <figcaption><strong>{w.smellTitle}</strong></figcaption>
      <ol className={styles.m21Route}>
        {w.route.map((label, i) => <li key={label}>
          <span aria-hidden="true" className={styles.m21Node}>{i+1}</span>
          <span>{label}</span>
          {i<2 && <span className={styles.m21Arrow} aria-hidden="true">→</span>}
        </li>)}
      </ol>
      <p>{w.smellNote}</p>
    </figure>;
  }
  if (stageId === "vp-21-vestibular-caloric-conversion-published-canals") {
    const gain = [0.13,0.33,0.99];
    return <figure data-testid="vp-m21-visual" data-visual="vestibular-gain" className={styles.m21Figure}>
      <figcaption><strong>{w.vestibularTitle}</strong><small>{w.gain}</small></figcaption>
      <ul className={styles.m21Bars}>
        {w.canals.map((canal,i) => <li key={canal}>
          <span>{canal}</span>
          <span aria-hidden="true" className={styles.m21Track}><span style={{width: gain[i]*100+"%"}} /></span>
          <strong>{gain[i].toFixed(2).replace(".", language === "EN" ? "." : ",")}</strong>
        </li>)}
      </ul>
      <p>{w.vestibularNote}</p>
    </figure>;
  }
  return null;
}
