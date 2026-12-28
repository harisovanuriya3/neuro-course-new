import Link from "next/link";
import type { Language } from "../content/types";

const words = {
  RU: {
    title: "Рефлекс растяжения: два пути одного сигнала",
    start: "Растяжение мышечного веретена повышает активность афферента Ia.",
    direct: "Прямой возбуждающий путь",
    directSteps: ["Афферент Ia", "α-мотонейрон растянутой мышцы", "Растянутая мышца сокращается"],
    indirect: "Непрямой тормозный путь",
    indirectSteps: ["Афферент Ia", "Тормозный интернейрон", "Активность α-мотонейрона мышцы-антагониста снижается"],
    note: "В прямом пути между Ia-афферентом и мотонейроном один синапс. В пути к антагонисту есть вставочный нейрон: Ia возбуждает его, а он тормозит мотонейрон антагониста.",
    theory: "К рисунку в теории", media: "К рисунку в медиатеке", source: "Источник: Neuroscience, глава 16",
  },
  EN: {
    title: "Stretch reflex: two paths from one signal",
    start: "Stretching the muscle spindle increases activity in the Ia afferent.",
    direct: "Direct excitatory pathway",
    directSteps: ["Ia afferent", "α motor neuron of the stretched muscle", "The stretched muscle contracts"],
    indirect: "Indirect inhibitory pathway",
    indirectSteps: ["Ia afferent", "Inhibitory interneuron", "Activity in the antagonist’s α motor neuron decreases"],
    note: "The direct pathway has one synapse between the Ia afferent and the motor neuron. In the antagonist pathway, Ia excites an interneuron, which inhibits the antagonist’s motor neuron.",
    theory: "Open this figure in theory", media: "Open this figure in the media library", source: "Source: Neuroscience, chapter 16",
  },
  KZ: {
    title: "Созылу рефлексі: бір сигналдың екі жолы",
    start: "Бұлшықет ұршығы созылғанда Ia афферентінің белсенділігі артады.",
    direct: "Тікелей қоздырғыш жол",
    directSteps: ["Ia афференті", "Созылған бұлшықеттің α-мотонейроны", "Созылған бұлшықет жиырылады"],
    indirect: "Жанама тежегіш жол",
    indirectSteps: ["Ia афференті", "Тежегіш интернейрон", "Антагонист бұлшықеттің α-мотонейронының белсенділігі төмендейді"],
    note: "Тікелей жолда Ia афференті мен мотонейрон арасында бір синапс бар. Антагонистке баратын жолда Ia афференті интернейронды қоздырады, ал интернейрон антагонистің мотонейронын тежейді.",
    theory: "Теориядағы осы суретті ашу", media: "Медиатекадағы осы суретті ашу", source: "Дереккөз: Neuroscience, 16-тарау",
  },
} as const;

export default function StretchReflexFigure({ language, library = false }: { language: Language; library?: boolean }) {
  const t = words[language];
  const id = library ? "media-m09-stretch-reflex" : "m09-stretch-reflex";
  return <figure id={id} aria-labelledby={id + "-title"} style={{margin:"24px 0",padding:"clamp(12px, 3vw, 20px)",border:"1px solid #b8ccdb",borderRadius:16,background:"#f4f9fd",color:"#122d41"}}>
    <figcaption id={id + "-title"} style={{fontWeight:750,fontSize:"1.25rem"}}>{t.title}</figcaption>
    <p>{t.start}</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%, 230px),1fr))",gap:12}}>
      {[[t.direct,t.directSteps,"#d9f1ed"],[t.indirect,t.indirectSteps,"#fcebd8"]].map(([title,steps,bg]) =>
        <section key={String(title)} style={{background:String(bg),padding:12,borderRadius:12,minWidth:0}}>
          <strong>{String(title)}</strong>
          <ol style={{paddingInlineStart:24,marginBottom:0}}>{(steps as readonly string[]).map(step => <li key={step} style={{padding:"4px 0"}}>{step}</li>)}</ol>
        </section>)}
    </div>
    <p>{t.note}</p>
    <nav aria-label={t.title} style={{display:"flex",gap:12,flexWrap:"wrap"}}>
      {library ? <Link href={`/modules/9/theory?lang=${language}#m09-stretch-reflex`}>{t.theory}</Link> : <Link href={`/resources?lang=${language}#media-m09-stretch-reflex`}>{t.media}</Link>}
      <a href="https://www.ncbi.nlm.nih.gov/books/NBK10809/">{t.source}</a>
    </nav>
  </figure>;
}
