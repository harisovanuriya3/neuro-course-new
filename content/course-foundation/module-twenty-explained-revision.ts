import type {Language} from "../course";
import type {BranchingTest, QuestionCopy} from "../tests";
export const visualTestRevision = "visual-on-off-r1";
const copy: Record<Language,QuestionCopy> = {
 RU:{
   prompt:"Световое пятно появилось в центре рецептивного поля; освещение окружения не изменилось. Фоторецептор выделяет меньше глутамата. Как меняется мембранный потенциал центральных ON- и OFF-биполярных клеток?",
   options:[{id:"a",text:"ON деполяризуется, OFF гиперполяризуется."},{id:"b",text:"ON гиперполяризуется, OFF деполяризуется."},{id:"c",text:"Обе клетки деполяризуются."},{id:"d",text:"Обе клетки гиперполяризуются."}],
   correctAnswer:"a",
   explanation:"Меньше глутамата означает более слабую активацию каскада mGluR6 в ON-клетке. Катионные каналы TRPM1 открываются, и ON-клетка деполяризуется. В OFF-клетке, напротив, ослабевает возбуждение через ионотропные глутаматные рецепторы, и клетка гиперполяризуется."
 },
 EN:{
   prompt:"A light spot appears in the receptive-field center while illumination of the surround stays constant. The photoreceptor releases less glutamate. How do the center ON and OFF bipolar cells respond?",
   options:[{id:"a",text:"The ON cell depolarizes; the OFF cell hyperpolarizes."},{id:"b",text:"The ON cell hyperpolarizes; the OFF cell depolarizes."},{id:"c",text:"Both cells depolarize."},{id:"d",text:"Both cells hyperpolarize."}],
   correctAnswer:"a",
   explanation:"Less glutamate reduces activation of the ON cell's mGluR6 cascade. TRPM1 cation channels open and the ON cell depolarizes. In the OFF cell, reduced activation of excitatory ionotropic glutamate receptors causes hyperpolarization."
 },
 KZ:{
   prompt:"Рецептивтік өрістің ортасына жарық түсті, ал шеткі бөліктің жарықтануы өзгермеді. Фоторецептор глутаматты аз бөледі. Орталықтағы ON және OFF биполярлық жасушаларының мембраналық потенциалы қалай өзгереді?",
   options:[{id:"a",text:"ON жасушасы деполяризацияланады, OFF жасушасы гиперполяризацияланады."},{id:"b",text:"ON жасушасы гиперполяризацияланады, OFF жасушасы деполяризацияланады."},{id:"c",text:"Екі жасуша да деполяризацияланады."},{id:"d",text:"Екі жасуша да гиперполяризацияланады."}],
   correctAnswer:"a",
   explanation:"Глутамат азайғанда ON жасушасындағы mGluR6 арқылы іске қосылатын тізбек әлсірейді. TRPM1 катион арналары ашылып, ON жасушасы деполяризацияланады. OFF жасушасында, керісінше, ионотроптық глутамат рецепторларының қоздырғыш әсері азайып, жасуша гиперполяризацияланады."
 },
};
export function applyVisualExplainedRevision(legacy:BranchingTest,language:Language):BranchingTest{
 const oldId="visual:main:1",id="visual:on-off-center:r1",old=legacy.nodes[oldId];
 if(!old||old.type!=="question")throw Error("Missing original M20 item");
 const { [oldId]: removed, ...others }=legacy.nodes;
 const nodes:BranchingTest["nodes"]={...others};
 for(const [key,node] of Object.entries(others)){
   if(node.type==="question"&&(node.onCorrect===oldId||node.onIncorrect===oldId))nodes[key]={...node,onCorrect:node.onCorrect===oldId?id:node.onCorrect,onIncorrect:node.onIncorrect===oldId?id:node.onIncorrect};
   else if(node.type==="remediation"&&node.next===oldId)nodes[key]={...node,next:id};
 }
 nodes[id]={...old,...copy[language],id};
 return {...legacy, start:legacy.start===oldId?id:legacy.start,
  mainIds:legacy.mainIds.map(key=>key===oldId?id:key),nodes,
  competencies:{...legacy.competencies,[old.competency]:{...legacy.competencies[old.competency],title:copy[language].prompt}},
  revisions:{current:visualTestRevision,archived:{"browser-legacy":legacy}},
 };
}
