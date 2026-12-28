import { FigureZoom } from "./FigureZoom";
import Link from "next/link";
import type { Language, SectionLesson } from "../content/types";
import TheoryMedia from "./TheoryMedia";
import LessonContent from "./LessonContent";
import PracticeContent from "./PracticeContent";
import CasesContent from "./CasesContent";
import BranchingTestContent from "./BranchingTestContent";
import StudyContent from "./StudyContent";
import InteractiveContent from "./InteractiveContent";
import MediaContent from "./MediaContent";
import AnatomyPathBuilder from "./AnatomyPathBuilder";
import NerveFiberExpandedTheory from "./NerveFiberExpandedTheory";
import VisualPathwayLocalizer from "./VisualPathwayLocalizer";
import AnatomyReference from "./AnatomyReference";
import AdvancedAnatomyReference from "./AdvancedAnatomyReference";

type Props = {
  lesson: SectionLesson;
  moduleId: string;
  language: Language;
};

function unsupportedContent(lesson: never): never {
  throw new Error("Unsupported section content kind");
}

export default function SectionContent({ lesson, moduleId, language }: Props) {
  switch (lesson.kind) {
    case "media":
      return <MediaContent lesson={lesson} moduleId={moduleId} language={language} />;
    case "interactive":
      return <InteractiveContent lesson={lesson} moduleId={moduleId} language={language} />;
    case "theory": {
      const guide = language === "RU"
        ? {title:"Как читать эту теорию",text:"Не пытайтесь запомнить всё сразу. Для каждого механизма найдите три вещи: что меняется → почему это меняется → к какому результату приводит."}
        : language === "KZ"
          ? {title:"Теорияны қалай оқу керек",text:"Барлығын бірден жаттауға тырыспаңыз. Әр механизмнен үш нәрсені табыңыз: не өзгереді → неліктен өзгереді → қандай нәтижеге әкеледі."}
          : {title:"How to read this theory",text:"Do not try to memorize everything at once. For each mechanism, find three things: what changes → why it changes → what result follows."};
      return <>
        <aside style={{margin:"0 0 20px",padding:"14px 16px",border:"1px solid #d6e3eb",borderRadius:12,background:"#f8fcff"}}>
          <strong>{guide.title}</strong>
          <p style={{margin:"6px 0 0",lineHeight:1.6}}>{guide.text}</p>
        </aside>
        {(() => {
          const illustrations: Record<number, {src:string; RU:string; EN:string; KZ:string}> = {
            1:{src:"/images/anatomy/brain-spinal-cord.jpg",RU:"Анатомический препарат головного и спинного мозга",EN:"Anatomical specimen of brain and spinal cord",KZ:"Бас миы мен жұлынның анатомиялық препараты"},
            2:{src:"https://commons.wikimedia.org/wiki/Special:FilePath/EEG_recording.jpg",RU:"Реальная фотография подготовки испытуемого к регистрации ЭЭГ",EN:"Real photograph of a participant prepared for EEG recording",KZ:"ЭЭГ тіркеуге дайындалған қатысушының нақты фотосуреті"},
            3:{src:"/images/anatomy/peripheral-nerve.jpg",RU:"Микрофотография периферического нерва",EN:"Peripheral nerve micrograph",KZ:"Шеткі жүйкенің микрофотографиясы"},
            5:{src:"/images/anatomy/neuromuscular-junction.jpg",RU:"Электронная микрофотография нервно-мышечного соединения",EN:"Electron micrograph of a neuromuscular junction",KZ:"Жүйке-бұлшықет түйіспесінің электрондық микрофотографиясы"}
          };
          const selected=illustrations[Number(moduleId)];
          if (!selected) return null;
          const src=selected.src;
          const caption=selected[language];
          return <figure id={Number(moduleId)===1?"theory-visuals":undefined} style={{margin:"12px 0 28px",padding:"clamp(12px,2vw,20px)",border:"1px solid #dce4eb",borderRadius:12,display:"grid",gridTemplateColumns:"minmax(0,1fr)",gap:14,alignItems:"start",background:"#f8fbfd"}}>
            <FigureZoom language={language} clickToZoom><img src={src} alt={caption} loading="lazy" decoding="async" style={{maxHeight:440,objectFit:"contain",borderRadius:8,background:"#e9f3f7"}} /></FigureZoom>
            <figcaption style={{fontSize:16,lineHeight:1.7,color:"#28495f"}}>
              <strong>{caption}</strong>
              <p style={{margin:"12px 0 0"}}>{({
                1:{RU:"Найдите головной и спинной мозг и проследите, где они переходят друг в друга. Это анатомический препарат, а не схема проведения сигнала.",EN:"Identify the brain and spinal cord and trace their continuity. This is an anatomical specimen, not a diagram of signal conduction.",KZ:"Бас миы мен жұлынды тауып, олардың жалғасқан жерін белгілеңіз. Бұл сигналдың өткізілу сызбасы емес, анатомиялық препарат."},
                2:{RU:"На поверхности головы видны электроды ЭЭГ. Они регистрируют разности потенциалов между точками отведения. На фото показана установка электродов, а не сама запись ЭЭГ.",EN:"The EEG electrodes on the scalp record potential differences between recording sites. The photograph shows electrode placement, not an EEG trace.",KZ:"Бас терісіндегі ЭЭГ электродтары тіркеу нүктелері арасындағы потенциалдар айырмасын өлшейді. Фотода ЭЭГ жазбасы емес, электродтардың орналасуы көрсетілген."},
                3:{RU:"Рассмотрите пучки нервных волокон на поперечном срезе. Один пучок содержит множество аксонов; на снимке не показано тело отдельного нейрона.",EN:"Examine the bundles of nerve fibres in cross-section. Each bundle contains many axons; the image does not show the cell body of a single neuron.",KZ:"Көлденең кесіндідегі жүйке талшықтарының шоғырларын қараңыз. Әр шоғырда көптеген аксон бар; фотода жеке нейронның денесі көрсетілмеген."},
                5:{RU:"Сопоставьте окончание аксона и мембрану мышечного волокна. Это периферический нервно-мышечный синапс. По микрофотографии нельзя судить о ходе потенциала действия.",EN:"Compare the axon terminal with the muscle-fibre membrane. This is a peripheral neuromuscular synapse. The micrograph does not show the time course of an action potential.",KZ:"Аксон ұшын және бұлшықет талшығының мембранасын салыстырыңыз. Бұл — шеткі жүйке-бұлшықет синапсы. Микрофотосурет әрекет потенциалының уақыт бойынша өзгеруін көрсетпейді."},
              } as const)[Number(moduleId) as 1|2|3|5][language]}</p>
              {Number(moduleId) === 1 && <p style={{fontSize:13}}><a href="https://commons.wikimedia.org/wiki/File:Human_brain_and_spinal_cord.jpg" target="_blank" rel="noopener noreferrer">Z22 / Wikimedia Commons · CC BY-SA 4.0</a></p>}
              {Number(moduleId) === 2 && <p style={{fontSize:13}}><a href="https://commons.wikimedia.org/wiki/File:EEG_recording.jpg" target="_blank" rel="noopener noreferrer">Petter Kallioinen / Wikimedia Commons · CC BY-SA 3.0</a></p>}
            </figcaption>
          </figure>;
        })()}
        <section id={Number(moduleId)===1?"theory-anatomical-references":undefined} aria-label={language === "RU" ? "Анатомические изображения по теме" : language === "EN" ? "Anatomical images for this topic" : "Тақырыпқа қатысты анатомиялық суреттер"} style={{margin:"18px 0 28px"}}>
          <AnatomyReference moduleId={Number(moduleId)} language={language} />
          <AdvancedAnatomyReference moduleId={Number(moduleId)} language={language} />
        </section>
        <TheoryMedia moduleId={Number(moduleId)} language={language} />
        {Number(moduleId) === 20 && (
          <section aria-label={language === "RU" ? "Анатомия зрительного пути и дефекты полей зрения" : language === "EN" ? "Visual pathway anatomy and visual-field defects" : "Көру жолының анатомиясы және көру өрісі ақаулары"} style={{margin:"24px 0"}}>
            <VisualPathwayLocalizer language={language} />
          </section>
        )}
        <LessonContent lesson={lesson} moduleId={moduleId} language={language} />
        {Number(moduleId) === 3 && <NerveFiberExpandedTheory language={language} />}
      </>;
    }
    case "practice":
      return (
        <>
          <Link
            href={`/modules/${moduleId}/theory?lang=${language}`}
            style={{
              display: "inline-block",
              marginBottom: "20px",
              color: "#005b96",
              fontWeight: 700,
            }}
          >
            {lesson.ui.theory}
          </Link>
          <PracticeContent lesson={lesson} language={language} moduleId={moduleId} />
          <AnatomyPathBuilder moduleId={Number(moduleId)} language={language} />
        </>
      );
    case "cases":
      return <CasesContent lesson={lesson} language={language} moduleId={Number(moduleId)} />;
    case "tests":
      return <BranchingTestContent test={lesson} language={language} moduleId={Number(moduleId)} />;
    case "objectives": case "pretest": case "one-minute": case "clinical":
    case "questions": case "glossary": case "references":
      return <StudyContent lesson={lesson} moduleId={moduleId} language={language} />;
    default:
      return unsupportedContent(lesson);
  }
}
