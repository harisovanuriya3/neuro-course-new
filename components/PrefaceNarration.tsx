"use client";

import type { Language } from "../content/course";
import SpeechPlayer from "./SpeechPlayer";

export default function PrefaceNarration({ language, lines, label }: {
  language: Language; lines: readonly string[]; label: string;
}) {
  return <SpeechPlayer language={language} getText={() => [...lines]} playLabel={label} showSettings />;
}
