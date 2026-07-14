"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ChevronRight, Copy } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { findTopic, getAdjacentTopics } from "@/lib/curriculum";
import { getTopicNote } from "@/lib/notes";

type TopicEntry = NonNullable<ReturnType<typeof findTopic>>;

const toc = [
  { id: "overview", label: "Overview" },
  { id: "concept", label: "Concept" },
  { id: "working", label: "Working" },
  { id: "diagram", label: "Diagram" },
  { id: "example", label: "Example" },
  { id: "reference-table", label: "Reference Table" },
  { id: "important-points", label: "Important Points" },
  { id: "interview-questions", label: "Interview Questions" },
  { id: "summary", label: "Summary" },
  { id: "related-topics", label: "Related Topics" },
];

function CopyableCode({ sample }: { sample: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(sample);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="note-code">
      <div>
        <span>REFERENCE</span>
        <button onClick={copy} type="button">
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre><code>{sample}</code></pre>
    </div>
  );
}

export function TopicPage({ topic }: { topic: TopicEntry }) {
  const note = getTopicNote(topic.slug);
  const adjacent = getAdjacentTopics(topic.slug);
  const topicIndex = topic.unit.topics.findIndex((entry) => entry.slug === topic.slug) + 1;
  const related = topic.unit.topics.filter((entry) => entry.slug !== topic.slug).slice(0, 3);

  if (!note) {
    throw new Error(`Missing detailed note for topic: ${topic.slug}`);
  }

  return (
    <SiteShell toc={toc} currentSlug={topic.slug} minutes={topic.minutes}>
      <article className="doc-page personal-doc-page note-chapter">
        <div className="breadcrumbs">
          <Link href="/">Home</Link>
          <ChevronRight size={13} />
          <Link href={`/${topic.unit.slug}`}>Unit {topic.unit.id}</Link>
          <ChevronRight size={13} />
          <span>{topic.title}</span>
        </div>

        <header className="doc-header chapter-heading">
          <div className="chapter-badge">
            <span>{String(topicIndex).padStart(2, "0")}</span>
            Unit {topic.unit.id} · {topic.unit.eyebrow}
          </div>
          <h1>{topic.title}</h1>
          <p>{topic.description}</p>
          <div className="doc-meta">
            <span>{topic.minutes} min read</span>
            <span>{note.concepts.length} core concepts</span>
            <span>Updated July 2026</span>
          </div>
        </header>

        <details className="mobile-toc">
          <summary>On this page <ChevronRight size={16} /></summary>
          <nav>{toc.map((item) => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}</nav>
        </details>

        <section id="overview" className="content-section prose-section">
          <h2>Overview</h2>
          <div className="note-definition">
            <span>Definition</span>
            <p>{note.definition}</p>
          </div>
          <div className="note-overview">
            {note.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section id="concept" className="content-section prose-section">
          <h2>Concept</h2>
          <div className="note-concepts">
            {note.concepts.map((concept, index) => (
              <article className="note-concept" key={concept.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{concept.title}</h3>
                  <p>{concept.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="working" className="content-section prose-section">
          <h2>Working</h2>
          <ol className="note-working">
            {note.working.map((step, index) => (
              <li key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="diagram" className="content-section prose-section">
          <h2>Diagram</h2>
          <figure className="note-diagram" role="img" aria-label={`${topic.title} working sequence`}>
            <div className="note-flow">
              {note.diagram.map((node, index) => (
                <div className="note-flow-item" key={`${node}-${index}`}>
                  <span>{node}</span>
                  {index < note.diagram.length - 1 && <i aria-hidden="true">→</i>}
                </div>
              ))}
            </div>
            <figcaption>{note.diagramCaption}</figcaption>
          </figure>
        </section>

        <section id="example" className="content-section prose-section">
          <h2>Example</h2>
          <div className="note-example">
            <span>Example</span>
            <h3>{note.example.title}</h3>
            <p>{note.example.body}</p>
          </div>
          {note.example.code ? <CopyableCode sample={note.example.code} /> : null}
        </section>

        {note.table ? (
          <section id="reference-table" className="content-section prose-section">
            <h2>Reference Table</h2>
            <div className="note-table-wrap">
              <table className="note-table">
                <thead>
                  <tr>{note.table.headers.map((header) => <th key={header}>{header}</th>)}</tr>
                </thead>
                <tbody>
                  {note.table.rows.map((row, rowIndex) => (
                    <tr key={`${row[0]}-${rowIndex}`}>
                      {row.map((cell, cellIndex) => <td key={`${cell}-${cellIndex}`}>{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <section id="important-points" className="content-section prose-section">
          <h2>Important Points</h2>
          <ul className="note-important">
            {note.important.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section id="interview-questions" className="content-section prose-section">
          <h2>Interview Questions</h2>
          <div className="note-qa">
            {note.questions.map((item, index) => (
              <article key={item.question}>
                <h3><span>Q{index + 1}</span>{item.question}</h3>
                <p><strong>Answer.</strong> {item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="summary" className="content-section prose-section">
          <h2>Summary</h2>
          <div className="note-summary"><p>{note.summary}</p></div>
        </section>

        <section id="related-topics" className="content-section prose-section">
          <h2>Related Topics</h2>
          <div className="related-plain">
            {related.map((entry) => (
              <Link href={`/topics/${entry.slug}`} key={entry.slug}>
                <strong>{entry.title}</strong>
                <span>{entry.description}</span>
              </Link>
            ))}
          </div>
        </section>

        <nav className="prev-next" aria-label="Topic pagination">
          {adjacent.previous ? (
            <Link href={`/topics/${adjacent.previous.slug}`}>
              <span><small>Previous</small><strong>{adjacent.previous.title}</strong></span>
            </Link>
          ) : <span />}
          {adjacent.next ? (
            <Link href={`/topics/${adjacent.next.slug}`}>
              <span><small>Next</small><strong>{adjacent.next.title}</strong></span>
            </Link>
          ) : <span />}
        </nav>
      </article>
    </SiteShell>
  );
}
