"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronRight, Copy } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { findTopic, getAdjacentTopics } from "@/lib/curriculum";
import { buildQuestionGroups, getStudyGuide, getTopicNote } from "@/lib/notes";
import type { QuestionGroup } from "@/lib/notes";

type TopicEntry = NonNullable<ReturnType<typeof findTopic>>;
type TopicView = "notes" | "questions";

const notesToc = [
  { id: "overview", label: "Overview" },
  { id: "why-it-exists", label: "Why It Exists" },
  { id: "concept", label: "Detailed Concepts" },
  { id: "working", label: "Working Mechanism" },
  { id: "diagram", label: "Diagram" },
  { id: "example", label: "Examples & Analogy" },
  { id: "trade-offs", label: "Advantages & Limitations" },
  { id: "applications", label: "Applications" },
  { id: "reference-table", label: "Reference Table" },
  { id: "exam-points", label: "Exam Points" },
  { id: "common-mistakes", label: "Common Mistakes" },
  { id: "key-takeaways", label: "Key Takeaways" },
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

function QuestionSection({ group }: { group: QuestionGroup }) {
  return (
    <section id={group.id} className="question-group">
      <header>
        <div>
          <span>{group.questions.length} answered questions</span>
          <h2>{group.title}</h2>
        </div>
        <p>{group.description}</p>
      </header>
      <div className="question-answer-list">
        {group.questions.map((item, index) => (
          <details key={item.question} open={index === 0 && group.id === "faq"}>
            <summary>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.question}</strong>
              <ChevronRight size={17} />
            </summary>
            <div className="question-answer">
              <small>Answer</small>
              {item.answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function TopicPage({ topic }: { topic: TopicEntry }) {
  const [activeView, setActiveView] = useState<TopicView>("notes");
  const note = getTopicNote(topic.slug);
  const guide = getStudyGuide(topic.slug);
  const adjacent = getAdjacentTopics(topic.slug);
  const topicIndex = topic.unit.topics.findIndex((entry) => entry.slug === topic.slug) + 1;
  const related = topic.unit.topics.filter((entry) => entry.slug !== topic.slug).slice(0, 3);

  if (!note || !guide) {
    throw new Error(`Missing detailed study material for topic: ${topic.slug}`);
  }

  const questionGroups = useMemo(
    () => buildQuestionGroups(topic, note, guide),
    [guide, note, topic]
  );
  const questionsToc = useMemo(
    () => questionGroups.map((group) => ({ id: group.id, label: group.title })),
    [questionGroups]
  );

  useEffect(() => {
    setActiveView("notes");
  }, [topic.slug]);

  const switchView = (view: TopicView) => {
    setActiveView(view);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
  };

  return (
    <SiteShell toc={activeView === "notes" ? notesToc : questionsToc} currentSlug={topic.slug} minutes={topic.minutes}>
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
            <span>{questionGroups.reduce((total, group) => total + group.questions.length, 0)} answered questions</span>
            <span>Updated July 2026</span>
          </div>
        </header>

        <div className="topic-view-tabs" role="tablist" aria-label="Topic content">
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "notes"}
            className={activeView === "notes" ? "active" : ""}
            onClick={() => switchView("notes")}
          >
            <span>Notes</span>
            <small>Concepts, working, examples, and exam points</small>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "questions"}
            className={activeView === "questions" ? "active" : ""}
            onClick={() => switchView("questions")}
          >
            <span>Questions &amp; Answers</span>
            <small>University, viva, interview, and practice answers</small>
          </button>
        </div>

        <details className="mobile-toc">
          <summary>On this page <ChevronRight size={16} /></summary>
          <nav>
            {(activeView === "notes" ? notesToc : questionsToc).map((item) => (
              <a href={`#${item.id}`} key={item.id}>{item.label}</a>
            ))}
          </nav>
        </details>

        {activeView === "notes" ? (
          <div className="topic-panel" role="tabpanel">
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

            <section id="why-it-exists" className="content-section prose-section">
              <h2>Why It Exists</h2>
              <div className="note-purpose">
                <p>{guide.purpose}</p>
              </div>
            </section>

            <section id="concept" className="content-section prose-section">
              <h2>Detailed Concepts</h2>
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
              <h2>Working Mechanism</h2>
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
              <h2>Examples &amp; Analogy</h2>
              <div className="note-example">
                <span>Real-world example</span>
                <h3>{note.example.title}</h3>
                <p>{note.example.body}</p>
              </div>
              <div className="note-analogy">
                <span>Analogy</span>
                <p>{guide.analogy}</p>
              </div>
              {note.example.code ? <CopyableCode sample={note.example.code} /> : null}
            </section>

            <section id="trade-offs" className="content-section prose-section">
              <h2>Advantages &amp; Limitations</h2>
              <div className="note-tradeoffs">
                <article>
                  <span>Advantages</span>
                  <ul>{guide.advantages.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
                <article>
                  <span>Limitations</span>
                  <ul>{guide.limitations.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              </div>
            </section>

            <section id="applications" className="content-section prose-section">
              <h2>Applications</h2>
              <ol className="note-applications">
                {guide.applications.map((item, index) => (
                  <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></li>
                ))}
              </ol>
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

            <section id="exam-points" className="content-section prose-section">
              <h2>Important Exam Points</h2>
              <ul className="note-important">
                {note.important.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section id="common-mistakes" className="content-section prose-section">
              <h2>Common Mistakes &amp; Misconceptions</h2>
              <div className="note-mistakes">
                {guide.misconceptions.map((item, index) => (
                  <article key={item}><span>{index + 1}</span><p>{item}</p></article>
                ))}
              </div>
            </section>

            <section id="key-takeaways" className="content-section prose-section">
              <h2>Key Takeaways</h2>
              <div className="note-summary">
                <p>{note.summary}</p>
                <ul>{note.important.slice(-3).map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </section>
          </div>
        ) : (
          <div className="questions-panel" role="tabpanel">
            <header className="questions-intro">
              <span>Questions &amp; Answers</span>
              <h2>{topic.title}</h2>
              <p>Answers are organized by expected depth: direct recall, university marks, oral examination, interview discussion, and previous-year style practice.</p>
            </header>
            {questionGroups.map((group) => <QuestionSection group={group} key={group.id} />)}
          </div>
        )}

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

        <nav className="prev-next enhanced-prev-next" aria-label="Topic pagination">
          {adjacent.previous ? (
            <Link href={`/topics/${adjacent.previous.slug}`}>
              <ArrowLeft size={18} />
              <span><small>Previous topic</small><strong>{adjacent.previous.title}</strong><em>Unit {adjacent.previous.unit.id}</em></span>
            </Link>
          ) : <span />}
          {adjacent.next ? (
            <Link href={`/topics/${adjacent.next.slug}`}>
              <span><small>Next topic</small><strong>{adjacent.next.title}</strong><em>Unit {adjacent.next.unit.id}</em></span>
              <ArrowRight size={18} />
            </Link>
          ) : <span />}
        </nav>
      </article>
    </SiteShell>
  );
}
