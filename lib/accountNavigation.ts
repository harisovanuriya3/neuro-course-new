import type { Language } from "../content/course";
import { normalizeLanguage } from "./interface";

export function dashboardHref(language: Language) {
  return `/dashboard?lang=${language}`;
}

export function loginHref(language: Language) {
  const query = new URLSearchParams({ lang: language, next: dashboardHref(language) });
  return `/login?${query}`;
}

/** The only authenticated entry point is the user's own dashboard. Preserve old course links. */
export function loginLanguage(language: string | null, requestedNext: string | null): Language {
  if (language) return normalizeLanguage(language);
  if (requestedNext?.startsWith("/dashboard?")) {
    return normalizeLanguage(new URLSearchParams(requestedNext.slice("/dashboard?".length)).get("lang"));
  }
  return "RU";
}
