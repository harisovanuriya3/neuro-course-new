import type { Language } from "../content/course";

const graphs = {
  "vp-24-exercise-sleep-log-clock-and-motion-validate": {"file": "sleep-log-comparison", "folder": "r61-exercises", "caption": {"RU": "Четыре 10-минутных интервала. Активность: 2, 1, 2, 8 отсчётов/мин. Эталон: бодрствование, бодрствование, сон, сон. Браслет: сон, сон, сон, бодрствование.", "EN": "Four 10-minute intervals. Activity: 2, 1, 2, 8 counts/min. Reference: wake, wake, sleep, sleep. Wrist: sleep, sleep, sleep, wake.", "KZ": "Төрт 10 минуттық аралық. Белсенділік: 2, 1, 2, 8 есеп/мин. Эталон: сергек, сергек, ұйқы, ұйқы. Білезік: ұйқы, ұйқы, ұйқы, сергек."}},
  "vp-20-exercise-display-contrast-calibration-match": {"file": "display-contrast", "folder": "r61-exercises", "caption": {"RU": "Экран A: яркая полоса 60, тёмная 20 кд/м². Экран B до настройки: 70 и 10, после настройки: 60 и 20 кд/м².", "EN": "Display A: bright stripe 60, dark stripe 20 cd/m². Display B: 70 and 10 before calibration; 60 and 20 cd/m² after calibration.", "KZ": "A мониторы: ашық жолақ 60, күңгірт жолақ 20 кд/м². B мониторы: калибрлеуге дейін 70 және 10, кейін 60 және 20 кд/м²."}},
  "vp-06-exercise-paired-times-control-directions": {
    file: "paired-times",
    caption: {"RU": "Столбцы: одиночный тест 1,00 мВ, пара через 3 мс 0,48 мВ, пара через 12 мс 1,27 мВ.", "EN": "Bars: test pulse alone 1.00 mV, paired at 3 ms 0.48 mV, paired at 12 ms 1.27 mV.", "KZ": "Бағандар: жеке тестік импульс 1,00 мВ, аралығы 3 мс жұп 0,48 мВ, аралығы 12 мс жұп 1,27 мВ."},
  },
  "vp-22-exercise-test-movement-artifact-contrast": {
    file: "motion-artifact",
    caption: {"RU": "В 4 с отмечены скачок проводимости 2,0→3,1 мкСм и скачок движения 0,0→0,7 g. После метки 12 с проводимость постепенно меняется с 2,0 до 2,2 мкСм без всплеска на канале движения.", "EN": "At 4 s, conductance jumps from 2.0 to 3.1 µS and movement from 0.0 to 0.7 g. After the 12 s marker, conductance rises gradually from 2.0 to 2.2 µS and the motion channel shows no spike.", "KZ": "4 с кезінде өткізгіштік 2,0-ден 3,1 мкСм-ге, қозғалыс 0,0-ден 0,7 g-ге күрт өзгереді. 12 с белгісінен кейін өткізгіштік біртіндеп 2,0-ден 2,2 мкСм-ге өседі, қозғалыс шыңы жоқ."},
  },
} as const;
const suffix = {RU:"ru", EN:"en", KZ:"kk"} as const;

export function ExerciseEvidenceGraph({ stageId, language }: {stageId:string; language:Language}) {
  const g=graphs[stageId as keyof typeof graphs];
  if (!g) return null;
  return <figure data-testid="exercise-evidence-graph" style={{margin:"1rem 0"}}>
    <img src={`/media/patients/${"folder" in g ? g.folder : "r59-exercises"}/${g.file}-${suffix[language]}.svg`} alt={g.caption[language]} width={768} height={400} style={{maxWidth:"100%", height:"auto", display:"block"}} loading="lazy"/>
    <figcaption>{g.caption[language]}</figcaption>
  </figure>;
}
