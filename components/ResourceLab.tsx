import type { Language } from "../content/course";
import OrganizationAnimation from "./OrganizationAnimation";
import EEGLab from "./EEGLab";
import EvokedAveragingLab from "./EvokedAveragingLab";
import NerveFiberLab from "./NerveFiberLab";
import MembraneElectrophysiologyLab from "./MembraneElectrophysiologyLab";
import SynapseExperimentLab from "./SynapseExperimentLab";
import IntegrationExperimentLab from "./IntegrationExperimentLab";
import ReflexLab from "./ReflexLab";
import SechenovExperiment from "./SechenovExperiment";
import PathwayLab from "./PathwayLab";
import SpinalRegulationLab from "./SpinalRegulationLab";
import BrainstemLab from "./BrainstemLab";
import MotorControlLab from "./MotorControlLab";
import GaitDemonstration from "./GaitDemonstration";
import BasalGangliaLab from "./BasalGangliaLab";
import CerebellumLab from "./CerebellumLab";
import ThalamusLab from "./ThalamusLab";
import HypothalamusLab from "./HypothalamusLab";
import LimbicLab from "./LimbicLab";
import AmygdalaLab from "./AmygdalaLab";
import CortexLab from "./CortexLab";
import SomatosensoryLab from "./SomatosensoryLab";
import VisionLab from "./VisionLab";
import SensorySystemsLab from "./SensorySystemsLab";
import AutonomicLab from "./AutonomicLab";
import LearningMemoryLab from "./LearningMemoryLab";
import SleepRhythmLab from "./SleepRhythmLab";
import PlasticityLab from "./PlasticityLab";

const components = [OrganizationAnimation,EEGLab,NerveFiberLab,MembraneElectrophysiologyLab,SynapseExperimentLab,IntegrationExperimentLab,ReflexLab,PathwayLab,SpinalRegulationLab,BrainstemLab,MotorControlLab,BasalGangliaLab,CerebellumLab,ThalamusLab,HypothalamusLab,LimbicLab,AmygdalaLab,CortexLab,SomatosensoryLab,VisionLab,SensorySystemsLab,AutonomicLab,LearningMemoryLab,SleepRhythmLab,PlasticityLab];

export default function ResourceLab({moduleId,language}:{moduleId:number;language:Language}) {
  const Lab = components[moduleId-1];
  if(!Lab) return null;
  return <><Lab language={language} />
    {moduleId===2 && <EvokedAveragingLab language={language} />}
    {moduleId===7 && <SechenovExperiment language={language} />}
    {moduleId===11 && <GaitDemonstration language={language} />}
  </>;
}
