"use client";
import { useId } from "react";
import Link from "next/link";
import type { Language } from "../content/types";
import { FigureZoom } from "./FigureZoom";
import styles from "./NeuroTeachingFigure.module.css";

const words={
 RU:{title:"Как регистрируется один канал ЭЭГ",parts:["Электроды на коже головы","Дифференциальный усилитель","Фильтрация","Отображение записи"],steps:["Два контакта снимают потенциалы V₁ и V₂. Один канал показывает разность V₁ − V₂.","Усилитель повышает амплитуду малой разности потенциалов и подавляет общий для входов сигнал.","Фильтры ослабляют выбранные частоты. Настройки могут изменить форму волны и не устраняют все артефакты.","Оцифрованные значения показывают напряжение во времени; показанный сигнал условный, не запись пациента."],detail:"Учебное упрощение: фильтрация возможна при регистрации и при просмотре; путь преобразований зависит от аппаратуры.",source:"Источник: IFCN / ILAE, стандарты регистрации ЭЭГ",theory:"К этому рисунку в теории",media:"К этому рисунку в медиатеке",voltage:"Напряжение",time:"Время"},
 EN:{title:"How one EEG channel is recorded",parts:["Scalp electrodes","Differential amplifier","Filtering","Display"],steps:["Two contacts measure V₁ and V₂. One channel shows their difference V₁ − V₂.","The amplifier increases the small voltage difference and rejects signals shared by its two inputs.","Filters attenuate selected frequencies. Settings may change waveform shape and do not remove all artifacts.","Sampled values show voltage over time. The trace is schematic, not a patient recording."],detail:"Simplified teaching view: filtering can occur during recording or review; the processing chain depends on the equipment.",source:"Source: IFCN / ILAE EEG recording standards",theory:"Open this figure in theory",media:"Open this figure in the media library",voltage:"Voltage",time:"Time"},
 KZ:{title:"ЭЭГ-нің бір арнасы қалай тіркеледі",parts:["Бас терісіндегі электродтар","Дифференциалдық күшейткіш","Сүзгілеу","Жазбаны көрсету"],steps:["Екі түйіспе V₁ және V₂ потенциалдарын өлшейді. Бір арна олардың V₁ − V₂ айырмасын көрсетеді.","Күшейткіш потенциалдардың шағын айырмасын күшейтіп, екі кіріске ортақ сигналды басады.","Сүзгілер таңдалған жиіліктерді әлсіретеді. Баптау толқын пішінін өзгертуі мүмкін, бірақ барлық артефактіні жоймайды.","Цифрланған мәндер кернеудің уақыт бойынша өзгеруін көрсетеді. Бұл — шартты сигнал, пациенттің жазбасы емес."],detail:"Жеңілдетілген оқу үлгісі: сүзгілеу тіркеу немесе қарау кезінде орындалуы мүмкін; өңдеу тізбегі жабдыққа тәуелді.",source:"Дереккөз: IFCN / ILAE ЭЭГ тіркеу стандарттары",theory:"Осы суретті теориядан ашу",media:"Осы суретті медиатекадан ашу",voltage:"Кернеу",time:"Уақыт"},
} as const;

export default function EEGSignalPath({language,media=false}:{language:Language;media?:boolean}) {
  const t=words[language], id=media?"m02-eeg-signal-media":"m02-eeg-signal-path";
  const paint="eeg-"+useId().replace(/[^a-zA-Z0-9_-]/g,"");
  return <figure id={id} className={styles.figure} aria-labelledby={id+"-title"}>
    <figcaption id={id+"-title"} className={styles.title}>{t.title}</figcaption>
    <FigureZoom language={language} clickToZoom>
      <svg viewBox="0 0 900 300" role="img" aria-labelledby={paint+"-title "+paint+"-alt"} fontFamily="system-ui,sans-serif" data-testid="eeg-signal-path">
        <title id={paint+"-title"}>{t.title}</title><desc id={paint+"-alt"}>{t.steps.join(" ")}</desc>
        <defs><marker id={paint+"-arrow"} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#496980"/></marker></defs>
        <rect width="900" height="300" rx="20" fill="#edf6fa"/>
        <path d="M53 235 C65 217 70 202 68 185 C36 179 38 144 46 111 C61 60 129 46 162 79 C175 93 181 117 181 146 L197 165 L176 174 Q178 206 149 204 L157 236Z" fill="#f1baa2" stroke="#9d6d61" strokeWidth="2"/>
        <path d="M49 107 Q69 59 122 65 Q157 65 173 105" fill="none" stroke="#34566a" strokeWidth="8" strokeLinecap="round"/>
        <path d="M57 111 Q105 80 165 107 M60 130 Q105 104 173 124" fill="none" stroke="#16778b" strokeWidth="2"/>
        <circle cx="88" cy="96" r="7" fill="#fff" stroke="#196aa2" strokeWidth="3"/><circle cx="144" cy="98" r="7" fill="#fff" stroke="#914666" strokeWidth="3"/>
        <path d="M88 89 C102 63 145 52 178 86 S211 120 255 120" fill="none" stroke="#196aa2" strokeWidth="3"/>
        <path d="M144 91 C172 72 194 89 201 120 S229 164 255 165" fill="none" stroke="#914666" strokeWidth="3"/>
        <text x="78" y="132" fontSize="18" fontWeight="750" fill="#196aa2">V₁</text><text x="135" y="132" fontSize="18" fontWeight="750" fill="#914666">V₂</text>
        <path d="M255 91 L255 195 L365 143Z" fill="#dfd8f3" stroke="#675293" strokeWidth="3"/>
        <text x="270" y="127" fontSize="22" fontWeight="750" fill="#55427f">+</text><text x="270" y="168" fontSize="22" fontWeight="750" fill="#55427f">−</text>
        <text x="273" y="219" fontSize="17" fontWeight="750" fill="#55427f">V₁ − V₂</text>
        <path d="M368 143 H405 M580 143 H627" stroke="#496980" strokeWidth="3" markerEnd={`url(#${paint}-arrow)`}/>
        <rect x="410" y="80" width="163" height="125" rx="11" fill="#fff" stroke="#a9c2d2" strokeWidth="2"/>
        <path d="M422 142 H561 M422 100 H561 M422 182 H561" stroke="#dae9ed" strokeWidth="1.5"/>
        <path d="M424 110 l5 5 4 -9 3 8 5 -9 4 8 4 -5 5 8 4 -4 5 13 5 -7 6 4 3 -5 4 5 6 -10 4 6 5 -11 4 6 7 -11 5 7 4 -3 5 7 4 -6 4 8 4 -4 4 5 6 -4" fill="none" stroke="#c06855" strokeWidth="2"/>
        <path d="M425 160 C443 151 454 160 465 172 C476 184 492 175 506 161 C519 147 529 158 552 162" fill="none" stroke="#13745b" strokeWidth="3"/>
        <rect x="630" y="72" width="226" height="145" rx="13" fill="#24485e"/>
        <rect x="645" y="87" width="196" height="111" rx="5" fill="#fafffd"/>
        <path d="M663 104 V182 H825 M663 126 H825 M663 154 H825 M698 104 V182 M738 104 V182 M778 104 V182 M818 104 V182" fill="none" stroke="#cfdfdf" strokeWidth="1.7"/>
        <path d="M666 151 C677 141 687 143 699 157 C711 170 728 163 740 145 C749 134 764 138 775 154 C785 167 803 162 821 141" fill="none" stroke="#136d53" strokeWidth="3"/>
        <text x="667" y="104" fontSize="12" fill="#27495a">{t.voltage}</text><text x="790" y="188" fontSize="12" fill="#27495a">{t.time}</text>
        <path d="M710 220 V235 H780 V220 M690 236 H796" fill="none" stroke="#586e78" strokeWidth="5" strokeLinecap="round"/>
        {[135,307,492,745].map((x,i)=><g key={x}><circle cx={x-72} cy="264" r="12" fill="#fff" stroke="#315570" strokeWidth="2"/><text x={x-72} y="269" textAnchor="middle" fontSize="14" fontWeight="800" fill="#183d53">{i+1}</text><text x={x-54} y="269" fontSize="14" fontWeight="700" fill="#183d53">{t.parts[i]}</text></g>)}
      </svg>
    </FigureZoom>
    <ol className={styles.key}>{t.parts.map((part,i)=><li key={part}><span aria-hidden="true">{i+1}</span><div><b>{part}</b> · {t.steps[i]}</div></li>)}</ol>
    <p className={styles.intro}>{t.detail}</p>
    <nav aria-label={t.title} className={styles.links}>
      {media?<Link href={`/modules/2/theory?lang=${language}#m02-eeg-signal-path`}>{t.theory}</Link>:<Link href={`/resources?lang=${language}#m02-eeg-signal-media`}>{t.media}</Link>}
      <a href="https://pubmed.ncbi.nlm.nih.gov/36775678/">{t.source}</a>
    </nav>
  </figure>;
}
