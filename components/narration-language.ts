import type { Language } from "../content/course";

export const supportedNarrationLanguages = ["RU", "KZ", "EN"] as const;
export const languageName: Record<Language, string> = { RU:"Русский", EN:"English", KZ:"Қазақша" };
export const narrationTag = { RU:"ru", EN:"en", KZ:"kk" } as const;
