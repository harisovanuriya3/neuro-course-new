import type {Language} from "../content/course";
import styles from "./PatientGraphGuide.module.css";

const tracks = new Set([
  "two-channels-shared-source",
  "same-wave-different-background",
  "averages-and-event-timing",
  "wrist-emg-motion-check",
]);

const spectra = new Set([
  "two-frequencies-one-window",
  "four-quiet-intervals",
  "respiratory-spectrum",
]);

const copy = {
  RU: {
    heading: "Как читать график",
    tracks: "Две дорожки — это сигналы с двух каналов записи, а не два пациента. Слева направо идёт время. Чтобы сравнить один и тот же момент, найдите на обеих дорожках одну и ту же точку по горизонтали.",
    spectrum: "Спектр показывает, какие частоты есть в записи. Слева медленные колебания, справа быстрые. Чем выше пик, тем больше вклад колебаний этой частоты. По спектру нельзя сказать, в какой момент они возникли.",
    time: "Время",
    frequency: "Частота (Гц)",
    signal: "Величина сигнала",
    strength: "Мощность",
    timePlot: "Запись во времени",
    spectrumPlot: "Спектр той же записи",
    channelPlot: "Две дорожки с общей шкалой времени",
    first: "Канал 1",
    second: "Канал 2",
    sample: "Условный пример, не данные задания",
    rr: "R–R — время между соседними ударами сердца. Спектр R–R описывает, с какой частотой меняются эти интервалы, а не сколько раз в минуту бьётся сердце.",
  },
  EN: {
    heading: "How to read the graph",
    tracks: "Two traces are signals from two recording channels, not two patients. Time runs from left to right. To compare the same moment, look at the same horizontal position on both traces.",
    spectrum: "A spectrum shows the frequencies in a recording. Slow oscillations are on the left and fast ones on the right. A taller peak means a stronger contribution at that frequency. It does not tell you when the oscillations occurred.",
    time: "Time",
    frequency: "Frequency (Hz)",
    signal: "Signal size",
    strength: "Power",
    timePlot: "Recording over time",
    spectrumPlot: "Spectrum of the same recording",
    channelPlot: "Two traces on the same time scale",
    first: "Channel 1",
    second: "Channel 2",
    sample: "Illustrative example, not case data",
    rr: "An R–R interval is the time between two heartbeats. Its spectrum shows how often the intervals themselves vary, not how many times the heart beats per minute.",
  },
  KZ: {
    heading: "Графикті қалай оқу керек",
    tracks: "Екі жолақ — екі пациент емес, екі тіркеу арнасының сигналдары. Уақыт солдан оңға қарай жүреді. Бір мезетті салыстыру үшін екі жолақта да көлденең осьтегі бір орынды қараңыз.",
    spectrum: "Спектр жазбада қандай жиіліктер барын көрсетеді. Сол жақта баяу, оң жақта жылдам тербелістер орналасады. Шың биік болса, сол жиіліктегі тербелістің үлесі үлкен. Спектр тербелістің қай мезетте болғанын көрсетпейді.",
    time: "Уақыт",
    frequency: "Жиілік (Гц)",
    signal: "Сигнал шамасы",
    strength: "Қуат",
    timePlot: "Уақыт бойынша жазба",
    spectrumPlot: "Сол жазбаның спектрі",
    channelPlot: "Уақыт шкаласы ортақ екі жолақ",
    first: "1-арна",
    second: "2-арна",
    sample: "Шартты мысал, тапсырманың дерегі емес",
    rr: "R–R — қатар тұрған екі жүрек соғысының арасындағы уақыт. R–R спектрі жүректің минутына неше рет соққанын емес, осы аралықтардың қандай жиілікпен өзгеретінін көрсетеді.",
  },
} as const;

function waveform(center: number, amplitude: number, phase = 0) {
  return Array.from({length: 105}, (_, i) => {
    const t = i / 104;
    const y = center - amplitude * (.68 * Math.sin(6 * Math.PI * t + phase) + .32 * Math.sin(14 * Math.PI * t + phase));
    return `${(25 + 220 * t).toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

export default function PatientGraphGuide({caseId, language}: {caseId: string; language: Language}) {
  const c = copy[language];
  const spectrum = spectra.has(caseId);
  if (!spectrum && !tracks.has(caseId)) return null;

  return (
    <details open className={styles.guide} data-testid="vp-graph-guide">
      <summary>{c.heading}</summary>
      <p>{spectrum ? c.spectrum : c.tracks}</p>
      {caseId === "respiratory-spectrum" && <p>{c.rr}</p>}
      <div className={styles.plots}>
        <figure>
          <figcaption>{spectrum ? c.timePlot : c.channelPlot}</figcaption>
          <div className={styles.axisName}>{spectrum ? c.signal : `${c.first} / ${c.second}`}</div>
          <svg viewBox="0 0 260 77" aria-hidden="true">
            <path className={styles.axis} d="M24 7v62h222" />
            <polyline className={styles.trace} points={waveform(spectrum ? 39 : 24, spectrum ? 23 : 11)} />
            {!spectrum && <polyline className={styles.second} points={waveform(54, 9, .61)} />}
          </svg>
          <div className={styles.horizontalAxis}>{c.time}</div>
        </figure>
        {spectrum && (
          <figure>
            <figcaption>{c.spectrumPlot}</figcaption>
            <div className={styles.axisName}>{c.strength}</div>
            <svg viewBox="0 0 260 77" aria-hidden="true">
              <path className={styles.axis} d="M24 7v62h222" />
              <path className={styles.trace} d="M103 68V18 M200 68V47" />
            </svg>
            <div className={styles.horizontalAxis}>{c.frequency}</div>
          </figure>
        )}
      </div>
      <small>{c.sample}</small>
    </details>
  );
}
