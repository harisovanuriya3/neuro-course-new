import type { Language } from "./course";
import type { VirtualPatientProvenance } from "./virtual-patients";
import { legacyFictionSource as source } from "./legacy-fiction-source";

export function getLegacyClinicalProvenance(moduleId:number,language:Language):VirtualPatientProvenance|undefined{
 const row=source[String(moduleId) as keyof typeof source];
 return row ? {kind:"simulation",documented:[],adaptationNote:row.adaptationNote[language],citations:row.citations} : undefined;
}
