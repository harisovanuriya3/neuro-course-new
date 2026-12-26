import type { Language, SectionLesson } from "../types";
const notes: Record<Language, [string,string]> = {
 RU:[
 "Расчётная осмоляльность в ммоль/л ≈ 2 × Na + глюкоза + мочевина; тоничность обычно оценивают без мочевины.",
 "Для приближённого расчёта по концентрациям в ммоль/л используют 2 × Na + глюкоза + мочевина (оценка в мОсм/л). Осмоляльность измеряют в мОсм/кг воды; численно эту оценку часто используют как приближение. При оценке тоничности мочевину обычно не учитывают."
 ],
 EN:[
 "Calculated osmolality in mmol/L is approximately 2 × sodium + glucose + urea; effective tonicity generally excludes urea.",
 "With concentrations in mmol/L, 2 × sodium + glucose + urea estimates osmolarity in mOsm/L. This estimate is often used as an approximation to measured osmolality, which is expressed in mOsm/kg of water. Urea is generally omitted when estimating tonicity."
 ],
 KZ:[
 "Есептік осмолялдық (ммоль/л) ≈ 2 × натрий + глюкоза + мочевина; тиімді тоникалық көрсеткіште мочевина әдетте есептелмейді.",
 "Концентрациялар ммоль/л-мен берілсе, 2 × натрий + глюкоза + несепнәр формуласы осмолярлықты мОсм/л бірлігімен жуықтап есептейді. Өлшенетін осмолялдық мОсм/кг су бірлігімен беріледі; есептелген сан оны жуық бағалауға қолданылады. Тоникалық әсерді бағалағанда несепнәр әдетте есепке алынбайды."
 ]
};
export function applyR12OsmoticUnits(moduleId:number, language:Language, lesson:SectionLesson|undefined):SectionLesson|undefined {
 if(moduleId!==15 || lesson?.kind!=="theory") return lesson;
 const [old,next]=notes[language]; let patched=0;
 const sections=lesson.sections.map(s=>s.id!=="water-balance"?s:{...s,blocks:s.blocks.map(b=>{
  if(b.type!=="paragraph"||!b.text.includes(old))return b;
  patched++;return {...b,text:b.text.replace(old,next)};
 })});
 if(patched!==1)throw new Error("R12 M15 osmolality source did not match R11");
 return {...lesson,sections};
}
