import Link from "next/link";
import type { Language } from "../content/types";
import { FigureZoom } from "./FigureZoom";
import styles from "./NeuroTeachingFigure.module.css";

const words = {
  RU: {
    title:"Рефлекторная дуга на примере коленного рефлекса",
    subtitle:"Один путь от рецептора до ответа мышцы; схема не в масштабе.",
    anatomy:["Спинной мозг","Задний корешок","Передний корешок","Четырёхглавая мышца"],
    key:["Веретено улавливает растяжение","Волокно Ia проводит импульсы в спинной мозг","В переднем роге Ia возбуждает α-мотонейрон","Мотонейрон передаёт сигнал мышце","Сокращение мышцы разгибает голень"],
    copy:"Удар по сухожилию кратковременно растягивает четырёхглавую мышцу. Рецептор находится внутри мышцы, а не в сухожилии. В прямой ветви между волокном Ia и α-мотонейроном один центральный синапс. Другие рефлекторные дуги могут включать интернейроны.",
    theory:"К рисунку в теории", media:"К рисунку в медиатеке", next:"М9: как тормозится мышца-антагонист", source:"Источник: OpenStax, Anatomy and Physiology 2e, §14.3",
  },
  EN: {
    title:"The reflex arc, illustrated by the knee jerk",
    subtitle:"One pathway from receptor to muscle response; not to scale.",
    anatomy:["Spinal cord","Dorsal root","Ventral root","Quadriceps muscle"],
    key:["A spindle detects muscle stretch","The Ia fibre carries impulses into the cord","Ia excites an α motor neuron in the ventral horn","The motor neuron sends a signal to the muscle","Muscle contraction extends the lower leg at the knee"],
    copy:"Tapping the tendon briefly stretches the quadriceps. The receptor lies within the muscle, not in the tendon. The direct branch has one central synapse between the Ia fibre and the α motor neuron. Other reflex arcs may include interneurons.",
    theory:"Open this figure in theory", media:"Open this figure in the media library", next:"M9: how the antagonist muscle is inhibited", source:"Source: OpenStax, Anatomy and Physiology 2e, §14.3",
  },
  KZ: {
    title:"Тізе рефлексінің мысалындағы рефлекс доғасы",
    subtitle:"Рецептордан бұлшықет жауабына дейінгі бір жол; сурет масштабқа сай емес.",
    anatomy:["Жұлын","Артқы түбір","Алдыңғы түбір","Төртбасты бұлшықет"],
    key:["Бұлшықет ұршығы созылуды сезеді","Ia талшығы импульстерді жұлынға жеткізеді","Алдыңғы мүйізде Ia α-мотонейронды қоздырады","Мотонейрон сигналды бұлшықетке жеткізеді","Бұлшықет жиырылып, аяқ тізе буынында жазылады"],
    copy:"Сіңірді соққылағанда төртбасты бұлшықет қысқа уақытқа созылады. Рецептор сіңірде емес, бұлшықеттің ішінде орналасады. Ia талшығы мен α-мотонейрон арасындағы тікелей тармақта орталық бір синапс бар. Басқа рефлекс доғаларында интернейрондар болуы мүмкін.",
    theory:"Теориядағы осы суретті ашу", media:"Медиатекадағы осы суретті ашу", next:"9-модуль: антагонист бұлшықет қалай тежеледі", source:"Дереккөз: OpenStax, Anatomy and Physiology 2e, §14.3",
  },
} as const;

export default function ReflexArcFigure({language, library=false}:{language:Language;library?:boolean}) {
  const t=words[language], id=library?"media-m07-reflex-arc":"m07-reflex-arc";
  return <figure id={id} aria-labelledby={id+"-title"} className={styles.figure}>
    <figcaption id={id+"-title"} className={styles.title}>{t.title}</figcaption>
    <p className={styles.intro}>{t.subtitle}</p>
    <FigureZoom language={language} clickToZoom>
      <svg viewBox="0 0 760 350" fontFamily="system-ui,sans-serif" role="img" aria-labelledby={id+"-svg-title "+id+"-svg-desc"} data-testid="reflex-arc-diagram">
        <title id={id+"-svg-title"}>{t.title}</title><desc id={id+"-svg-desc"}>{t.copy}</desc>
        <defs>
          <marker id={id+"-ia"} markerWidth="7" markerHeight="7" refX="6" refY="3.5" markerUnits="strokeWidth" orient="auto"><path d="M0 0 7 3.5 0 7Z" fill="#1267a0"/></marker>
          <marker id={id+"-motor"} markerWidth="7" markerHeight="7" refX="6" refY="3.5" markerUnits="strokeWidth" orient="auto"><path d="M0 0 7 3.5 0 7Z" fill="#106e55"/></marker>
        </defs>
        <rect width="760" height="350" rx="20" fill="#f2f8fa"/>
        <path d="M170 74 C222 55 293 70 328 111 C365 157 351 227 307 262 Q267 295 227 273 Q189 299 141 281 C73 253 55 200 70 151 C80 106 107 83 151 74Z" fill="#fae9de" stroke="#ac7f75" strokeWidth="3"/>
        <path d="M225 83 V136 M225 273 V256" stroke="#b18477" strokeWidth="3" strokeLinecap="round"/>
        <path d="M219 161 C198 155 186 131 170 119 C150 105 142 121 144 142 C149 161 162 170 174 182 C191 199 167 214 169 233 C172 255 200 255 213 223 Q222 199 237 202 C254 205 267 249 291 234 C310 223 284 200 285 182 C283 172 303 149 306 138 C311 122 297 112 285 126 C273 142 267 158 242 161Z" fill="#d2abb7" stroke="#b98e9e" strokeWidth="2"/>
        <circle cx="230" cy="182" r="6" fill="#fff8f4" stroke="#a98290" strokeWidth="2"/>
        <path d="M329 124 C374 111 388 83 432 91 C455 96 463 107 492 107 M324 222 C375 227 399 213 420 207 C443 197 472 184 493 188" fill="none" stroke="#d9c6a5" strokeWidth="18" strokeLinecap="round"/>
        <path d="M488 130 C514 122 533 92 595 104 C631 112 647 139 684 151 C645 153 622 181 589 187 C543 196 522 166 491 153Z" fill="#df8a70" stroke="#a45142" strokeWidth="2"/>
        <path d="M502 144 C567 126 625 140 674 150 M509 152 C561 151 630 157 675 151 M516 160 C579 176 627 160 667 154" fill="none" stroke="#f7c7aa" strokeWidth="2.8" strokeLinecap="round"/>
        <path d="M681 150 Q704 153 713 176 L704 211 Q705 232 713 256 M721 169 L717 212 725 248" fill="none" stroke="#c9b799" strokeWidth="8" strokeLinecap="round"/>
        <path d="M703 266 Q711 279 725 283 M715 265 Q728 268 744 267" fill="none" stroke="#c9b799" strokeWidth="7" strokeLinecap="round"/>
        <path d="M553 134 Q574 114 597 133 Q574 146 553 134Z" fill="#fff6cd" stroke="#986d44" strokeWidth="2"/>
        <path d="M586 132 C554 128 525 119 494 106 C465 101 447 95 431 92 C399 86 374 113 338 122 C307 132 307 163 289 186" fill="none" stroke="#1267a0" strokeWidth="4.6" strokeLinecap="round" markerEnd={`url(#${id}-ia)`}/>
        <path d="M403 93 L403 76" stroke="#1267a0" strokeWidth="2.5"/><ellipse cx="403" cy="72" rx="9" ry="6" fill="#a5d0ef" stroke="#1267a0" strokeWidth="2"/>
        <circle cx="283" cy="192" r="8" fill="white" stroke="#106e55" strokeWidth="2"/><path d="M279 192 h8 m-4 -4 v8" stroke="#106e55" strokeWidth="2"/>
        <path d="M279 207 l-8 -7 4 11 -11 5 13 2 -5 10 10 -6 9 5 -3 -11 9 -5 -11 -1 2 -10z" fill="#94ceb1" stroke="#106e55" strokeWidth="2"/>
        <path d="M293 216 C338 237 383 228 424 207 C461 194 484 187 512 176 C530 170 542 164 558 160" fill="none" stroke="#106e55" strokeWidth="4.5" strokeLinecap="round" markerEnd={`url(#${id}-motor)`}/>
        <path d="M687 241 Q698 274 732 283" fill="none" stroke="#106e55" strokeWidth="3.4" strokeLinecap="round" markerEnd={`url(#${id}-motor)`}/>
        <g fill="#183d53" fontSize="17" fontWeight="700">
          <text x="147" y="50">{t.anatomy[0]}</text><text x="359" y="53">{t.anatomy[1]}</text>
          <text x="343" y="266">{t.anatomy[2]}</text><text x="558" y="67">{t.anatomy[3]}</text>
        </g>
        {[[610,116],[435,74],[257,190],[480,218],[682,262]].map(([x,y],i)=>
          <g key={i} transform={`translate(${x} ${y})`}><circle r="13.5" fill="#fff" stroke="#183d53" strokeWidth="2"/><text y=".34em" textAnchor="middle" fill="#183d53" fontSize="15" fontWeight="750">{i+1}</text></g>)}
      </svg>
    </FigureZoom>
    <ol className={styles.key}>{t.key.map((item,i)=><li key={item}><span aria-hidden="true">{i+1}</span>{item}</li>)}</ol>
    <div className={styles.notes}><p>{t.copy}</p></div>
    <nav aria-label={t.title} className={styles.links}>
      {library?<Link href={`/modules/7/theory?lang=${language}#m07-reflex-arc`}>{t.theory}</Link>:<Link href={`/resources?lang=${language}#media-m07-reflex-arc`}>{t.media}</Link>}
      <Link href={`/modules/9/theory?lang=${language}#m09-stretch-reflex`}>{t.next}</Link>
      <a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses">{t.source}</a>
    </nav>
  </figure>;
}
