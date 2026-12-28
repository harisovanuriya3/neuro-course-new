import Link from "next/link";
import type { Language } from "../content/types";
import { FigureZoom } from "./FigureZoom";
import styles from "./NeuroTeachingFigure.module.css";

const words = {
  RU: {
    title:"Рефлекс растяжения: сокращение агониста и торможение антагониста",
    intro:"Поперечный срез спинного мозга и две мышцы одной конечности. Показаны только основные звенья рефлекса.",
    anatomy:["Спинной мозг","Задний рог","Передний рог"],
    key:["Мышечное веретено","Волокно Ia и спинномозговой узел","α-мотонейрон агониста","Тормозный интернейрон","α-мотонейрон антагониста"],
    signals:["Чувствительный вход","Возбуждающий синапс","Тормозный синапс","Ослабленный выход"],
    muscles:["Агонист","Антагонист"],
    direct:"Растяжение мышечного веретена (1) усиливает импульсацию волокна Ia (2). В переднем роге Ia возбуждает α-мотонейрон той же мышцы (3) через один синапс. Мышца сокращается, противодействуя растяжению.",
    indirect:"Другая ветвь Ia возбуждает тормозный интернейрон (4). Тот снижает активность α-мотонейрона антагониста (5), поэтому антагонист меньше противодействует движению. Этот путь содержит два центральных синапса.",
    alt:"Афферент Ia от мышечного веретена входит через задний корешок. В спинном мозге он возбуждает мотонейрон растянутой мышцы напрямую, а мотонейрон антагониста тормозится через интернейрон.",
    theory:"К рисунку в теории", media:"К рисунку в медиатеке", source:"Источник: Purves и др., Neuroscience",
  },
  EN: {
    title:"Stretch reflex: agonist contraction and antagonist inhibition",
    intro:"A transverse section of the spinal cord and two muscles of the same limb. Only the main reflex connections are shown.",
    anatomy:["Spinal cord","Dorsal horn","Ventral horn"],
    key:["Muscle spindle","Ia fibre and dorsal root ganglion","Agonist α motor neuron","Inhibitory interneuron","Antagonist α motor neuron"],
    signals:["Sensory input","Excitatory synapse","Inhibitory synapse","Reduced motor output"],
    muscles:["Agonist","Antagonist"],
    direct:"Stretching the muscle spindle (1) increases firing in the Ia fibre (2). In the ventral horn, Ia excites the same muscle’s α motor neuron (3) across one synapse. The muscle contracts and opposes the stretch.",
    indirect:"Another Ia branch excites an inhibitory interneuron (4). It reduces activity in the antagonist’s α motor neuron (5), so the opposing muscle offers less resistance. This pathway has two central synapses.",
    alt:"An Ia afferent from the muscle spindle enters through the dorsal root. In the spinal cord it directly excites the stretched muscle’s motor neuron. An interneuron inhibits the antagonist’s motor neuron.",
    theory:"Open this figure in theory", media:"Open this figure in the media library", source:"Source: Purves et al., Neuroscience",
  },
  KZ: {
    title:"Созылу рефлексі: агонистің жиырылуы және антагонистің тежелуі",
    intro:"Жұлынның көлденең кесіндісі және бір аяқ-қолдың екі бұлшықеті. Рефлекстің негізгі байланыстары ғана көрсетілген.",
    anatomy:["Жұлын","Артқы мүйіз","Алдыңғы мүйіз"],
    key:["Бұлшықет ұршығы","Ia талшығы және жұлын түйіні","Агонистің α-мотонейроны","Тежегіш интернейрон","Антагонистің α-мотонейроны"],
    signals:["Сезімтал кіріс","Қоздырғыш синапс","Тежегіш синапс","Қозғалтқыш шығыстың әлсіреуі"],
    muscles:["Агонист","Антагонист"],
    direct:"Бұлшықет ұршығы (1) созылғанда Ia талшығындағы (2) импульстер жиілейді. Алдыңғы мүйізде Ia сол бұлшықеттің α-мотонейронын (3) бір синапс арқылы қоздырады. Бұлшықет жиырылып, созылуға қарсы әсер етеді.",
    indirect:"Ia талшығының екінші тармағы тежегіш интернейронды (4) қоздырады. Ол антагонистің α-мотонейронының (5) белсенділігін азайтады, сондықтан антагонист қозғалысқа азырақ кедергі жасайды. Бұл жолда орталық екі синапс бар.",
    alt:"Бұлшықет ұршығынан келетін Ia афференті артқы түбір арқылы кіреді. Жұлында ол созылған бұлшықеттің мотонейронын тікелей қоздырады, ал антагонистің мотонейроны интернейрон арқылы тежеледі.",
    theory:"Теориядағы осы суретті ашу", media:"Медиатекадағы осы суретті ашу", source:"Дереккөз: Purves және т.б., Neuroscience",
  },
} as const;

const palette = { blue:"#1267a0", green:"#106e55", plum:"#8e3f65", reduced:"#53677f", text:"#183d53" } as const;
const source = "https://www.ncbi.nlm.nih.gov/books/NBK10809/";

function Marker({x,y,n}:{x:number;y:number;n:number}) {
  return <g transform={`translate(${x} ${y})`}><circle r="15" fill="#fff" stroke={palette.text} strokeWidth="2"/><text y=".34em" textAnchor="middle" fill={palette.text} fontSize="17" fontWeight="800">{n}</text></g>;
}

/** Original teaching diagram. It borrows no illustration from the cited references. */
export function StretchReflexDiagram({ id, language, inhibition=true, stretch }: {id:string; language:Language; inhibition?:boolean; stretch?:number}) {
  const t=words[language];
  const noInhibition={RU:"В модели тормозный интернейрон отключён: затемнённая цепь не участвует в ответе.",EN:"The model disables the inhibitory interneuron: the faded pathway does not contribute to the response.",KZ:"Модельде тежегіш интернейрон ажыратылған: көмескі жол жауапқа қатыспайды."}[language];
  return <svg viewBox="0 0 960 510" role="img" aria-labelledby={id+"-svg-title "+id+"-svg-desc"} fontFamily="system-ui,sans-serif" data-testid="stretch-reflex-diagram">
    <title id={id+"-svg-title"}>{t.title}</title>
    <desc id={id+"-svg-desc"}>{inhibition?t.alt:noInhibition}</desc>
    <defs>
      <linearGradient id={id+"-cord"} x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#fff7ed"/><stop offset="1" stopColor="#f9e7db"/>
      </linearGradient>
      <linearGradient id={id+"-agonist"} x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#f0a285"/><stop offset="1" stopColor="#c86350"/>
      </linearGradient>
      <linearGradient id={id+"-antagonist"} x1="0" x2="0" y1="0" y2="1">
        <stop stopColor="#e7bb9f"/><stop offset="1" stopColor="#bd9988"/>
      </linearGradient>
      {(["blue","green","reduced"] as const).map(name=><marker key={name} id={id+"-"+name+"-arrow"} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth"><path d="M0 0 7 3.5 0 7Z" fill={palette[name]}/></marker>)}
    </defs>
    <rect width="960" height="510" rx="24" fill="#f3f8fa"/>
    <path d="M30 449 C205 471 308 456 461 465 C633 477 741 445 929 467" fill="none" stroke="#deebef" strokeWidth="3"/>
    {/* Outer white matter, central gray matter, and the two distinct spinal roots. */}
    <path d="M279 95 C348 67 454 72 509 113 C548 142 567 187 560 245 C558 306 511 371 444 401 C407 416 381 407 359 393 C339 407 309 412 274 397 C193 374 150 321 143 260 C131 190 166 124 221 101 C247 90 265 101 279 95Z" fill={`url(#${id}-cord)`} stroke="#ac7f75" strokeWidth="3"/>
    <path d="M358 107 L358 176 M358 396 L358 364" stroke="#b38674" strokeWidth="3" strokeLinecap="round"/>
    <path d="M351 219 C332 219 315 213 298 191 C283 171 277 142 254 144 C226 145 225 177 234 202 C246 243 279 248 274 280 C268 308 235 315 240 344 C250 374 286 365 302 343 C320 319 325 284 352 282 C376 279 391 301 404 324 C420 350 449 372 473 349 C493 327 473 308 458 290 C448 277 451 251 470 237 C489 222 497 202 503 183 C516 142 491 135 474 151 C460 161 456 182 437 196 C416 211 389 214 371 217 C365 218 358 219 351 219Z" fill="#d5b7bc" stroke="#b88e9b" strokeWidth="2"/>
    <circle cx="358" cy="248" r="7" fill="#fff8f4" stroke="#a17a84" strokeWidth="2"/>
    <path d="M517 135 C559 114 593 85 640 90 C666 93 682 117 706 122" fill="none" stroke="#dbcba9" strokeWidth="21" strokeLinecap="round"/>
    <path d="M511 320 C562 302 579 333 635 298 C660 281 681 256 706 254" fill="none" stroke="#dbcba9" strokeWidth="23" strokeLinecap="round"/>
    {/* Anatomical overview of agonist and antagonist: muscle bellies, tendon ends, fine fascicles. */}
    <path d="M719 84 Q756 115 756 174 Q756 208 723 244 M903 84 Q874 120 877 171 Q872 211 907 245 M713 267 Q758 310 752 340 Q751 379 716 419 M908 269 Q872 301 877 345 Q878 375 911 417" fill="none" stroke="#d8c8ab" strokeWidth="14" strokeLinecap="round"/>
    <path d="M715 164 C740 155 754 114 810 111 C856 107 874 139 914 160 C874 173 859 218 807 220 C753 220 731 187 715 164Z" fill={`url(#${id}-agonist)`} stroke="#aa523e" strokeWidth="2"/>
    <path d="M714 343 C735 333 757 294 807 298 C860 299 877 327 914 342 C877 358 853 390 807 393 C758 396 732 364 714 343Z" fill={`url(#${id}-antagonist)`} stroke="#9f796c" strokeWidth="2"/>
    <path d="M726 163 C776 139 842 143 900 161 M728 166 C794 166 846 157 899 162 M730 173 C791 191 854 174 894 165 M732 181 C788 210 850 190 894 172 M728 339 C789 316 841 321 900 342 M727 346 C785 342 842 343 900 346 M731 351 C789 368 846 365 892 349" fill="none" stroke="#fff4e5" strokeOpacity=".65" strokeWidth="2.6" strokeLinecap="round"/>
    {/* Intrafusal spindle is parallel to the extrafusal fibres rather than in a tendon. */}
    <path d="M756 149 Q780 126 807 140 Q778 161 756 149Z" fill="#fdf9d5" stroke="#966b41" strokeWidth="2"/>
    <path d="M770 146 q5-11 10 0 t10-1 t10-1" fill="none" stroke={palette.blue} strokeWidth="2.8" strokeLinecap="round"/>
    {/* Ia afferent and its pseudounipolar ganglion cell. Arrow points towards the dorsal root. */}
    <path d="M779 144 C740 140 722 133 700 119 C672 103 655 94 624 96 C584 99 555 129 520 141 C494 150 479 170 472 198" fill="none" stroke={palette.blue} strokeWidth={stretch===undefined?5:3+stretch*.04} strokeLinecap="round" markerEnd={`url(#${id}-blue-arrow)`}/>
    <path d="M620 96 L621 83" stroke={palette.blue} strokeWidth="3" />
    <ellipse cx="621" cy="76" rx="11" ry="8" fill="#9bd2f7" stroke={palette.blue} strokeWidth="2"/>
    <circle cx="622" cy="75" r="3" fill={palette.blue}/>
    <circle cx="471" cy="201" r="6" fill={palette.blue}/>
    {/* Ia collateral terminals excite both the agonist motoneuron and the inhibitory interneuron. */}
    <path d="M470 204 C463 227 450 238 433 258" fill="none" stroke={palette.blue} strokeWidth="4" strokeLinecap="round"/>
    <circle cx="434" cy="259" r="9" fill="#fff" stroke={palette.green} strokeWidth="2.5"/>
    <path d="M429 259 h10 m-5 -5 v10" fill="none" stroke={palette.green} strokeWidth="1.8"/>
    <g opacity={inhibition?1:.28} data-inhibition={inhibition?"active":"disabled"}>
      <path d="M470 204 Q489 211 487 244" fill="none" stroke={palette.blue} strokeWidth="4" strokeLinecap="round"/>
      <circle cx="487" cy="244" r="9" fill="#fff" stroke={palette.green} strokeWidth="2.5"/>
      <path d="M482 244 h10 m-5 -5 v10" fill="none" stroke={palette.green} strokeWidth="1.8"/>
      {/* Inhibitory interneuron: blunt terminal, not a direct sensory inhibitory synapse. */}
      <path d="M487 258 C471 266 474 277 486 281 C497 279 501 271 495 261 C492 255 489 255 487 258Z" fill="#c3779d" stroke={palette.plum} strokeWidth="2"/>
      <path d="M490 280 Q472 294 446 314 m-4 -6 l9 11" fill="none" stroke={palette.plum} strokeWidth="4" strokeLinecap="round"/>
    </g>
    {/* Two α motor neurons and ventral-root outputs. Dotted grey indicates reduced (not absent) firing. */}
    <path d="M423 270 L413 262 419 277 405 281 421 284 414 298 426 290 437 298 433 285 448 281 432 277 436 267 427 272Z" fill="#8fd1af" stroke={palette.green} strokeWidth="2"/>
    <path d="M429 322 L415 316 422 330 408 333 425 338 418 351 431 343 444 350 440 337 450 330 437 327 443 316 434 323Z" fill="#bdcbd6" stroke={palette.reduced} strokeWidth="2"/>
    <path d="M440 281 C480 289 496 309 526 316 C573 326 619 286 659 265 C714 244 730 224 760 197" fill="none" stroke={palette.green} strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${id}-green-arrow)`}/>
    <path d="M443 333 C483 348 509 325 535 323 C572 329 602 303 632 299 C687 298 720 323 757 345" fill="none" stroke={palette.reduced} strokeWidth={inhibition?4:5} strokeDasharray={inhibition?"8 6":undefined} strokeLinecap="round" markerEnd={`url(#${id}-reduced-arrow)`}/>
    <g fill={palette.text} fontSize="18" fontWeight="650">
      <text x="149" y="79">{t.anatomy[0]}</text>
      <text x="173" y="188">{t.anatomy[1]}</text>
      <text x="169" y="351">{t.anatomy[2]}</text>
      <text x="816" y="75" textAnchor="middle">{t.muscles[0]}</text>
      <text x="816" y="442" textAnchor="middle">{t.muscles[1]}</text>
    </g>
    <Marker x={804} y={123} n={1}/><Marker x={646} y={69} n={2}/><Marker x={398} y={280} n={3}/><Marker x={517} y={264} n={4}/><Marker x={398} y={337} n={5}/>
  </svg>;
}

export default function StretchReflexFigure({language,library=false}:{language:Language;library?:boolean}) {
  const t = words[language];
  const id = library ? "media-m09-stretch-reflex" : "m09-stretch-reflex";
  return <figure id={id} aria-labelledby={id+"-title"} className={styles.figure}>
    <figcaption id={id+"-title"} className={styles.title}>{t.title}</figcaption>
    <p className={styles.intro}>{t.intro}</p>
    <FigureZoom language={language} clickToZoom><StretchReflexDiagram id={id} language={language}/></FigureZoom>
    <ol className={styles.key}>{t.key.map((item,index)=><li key={item}><span aria-hidden="true">{index+1}</span>{item}</li>)}</ol>
    <ul className={styles.signals}>{t.signals.map((label,i)=><li key={label}><b aria-hidden="true" data-signal={i}>{["→","+","⊣","⇢"][i]}</b>{label}</li>)}</ul>
    <div className={styles.notes}><p>{t.direct}</p><p>{t.indirect}</p></div>
    <nav aria-label={t.title} className={styles.links}>
      {library ? <Link href={`/modules/9/theory?lang=${language}#m09-stretch-reflex`}>{t.theory}</Link> : <Link href={`/resources?lang=${language}#media-m09-stretch-reflex`}>{t.media}</Link>}
      <a href={source}>{t.source}</a>
    </nav>
  </figure>;
}
