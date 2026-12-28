import Link from "next/link";
import type { TheoryBlock, Lesson } from "../content/types";
import styles from "./LessonContent.module.css";

function Block({ block }: { block: TheoryBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "list":
      return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case "callout":
      return <aside className={styles.idea}><h3>{block.title}</h3><p>{block.text}</p></aside>;
    case "theory-links":
      return <ul>{block.items.map(({ href, label }) => <li key={href}>
        {href.startsWith("https://") ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}
      </li>)}</ul>;
  }
}

export default function LessonContent({ lesson, moduleId, language }: { lesson: Lesson; moduleId: string; language: "RU" | "EN" | "KZ" }) {
  const glossaryId = (term: string) => {
    const normalized = term.normalize("NFKC").toLocaleLowerCase().trim();
    const found = lesson.terms.items.findIndex(item => item.normalize("NFKC").toLocaleLowerCase().trim() === normalized);
    return found < 0 ? "" : `#module-${moduleId}-term-${found + 1}`;
  };
  return (
    <article className={styles.lesson}>
      <h1>{lesson.title}</h1>
      {lesson.sections.map((section) => (
        <section id={section.id} key={section.id ?? section.title}>
          <h2>{section.title}</h2>
          {section.blocks.map((block, index) => <Block key={index} block={block} />)}
        </section>
      ))}
      <section className={styles.outcomes}>
        <h2>{lesson.outcomes.title}</h2>
        <p>{lesson.outcomes.introduction}</p>
        <ul>{lesson.outcomes.items.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section id="key-terms" className={styles.terms}>
        <h2>{lesson.terms.title}</h2>
        <ul>{lesson.terms.items.map((item) => <li key={item}><Link href={`/modules/${moduleId}/glossary?lang=${language}${glossaryId(item)}`}>{item}</Link></li>)}</ul>
      </section>
    </article>
  );
}
