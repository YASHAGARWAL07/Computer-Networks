"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  FileQuestion,
  Layers3,
  Lightbulb,
  Network,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  X,
  Zap,
} from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { flashcards, portNumbers, specialPages, units } from "@/lib/curriculum";

const quizQuestions = [
  { question: "Which OSI layer is responsible for routing?", options: ["Data Link", "Network", "Transport", "Session"], answer: 1, note: "Layer 3 uses logical addresses and selects paths between networks." },
  { question: "Which protocol provides reliable byte-stream delivery?", options: ["UDP", "ARP", "TCP", "ICMP"], answer: 2, note: "TCP adds ordering, acknowledgements, retransmission, and flow control." },
  { question: "What is the default port for HTTPS?", options: ["22", "53", "80", "443"], answer: 3, note: "HTTPS commonly uses TCP port 443." },
  { question: "True or false: a switch normally forwards using MAC addresses.", options: ["True", "False"], answer: 0, note: "A Layer 2 switch learns MAC addresses and forwards Ethernet frames." },
  { question: "Which DHCP message is sent first by a new client?", options: ["Offer", "Request", "Discover", "Acknowledge"], answer: 2, note: "The DORA sequence begins with DHCP Discover." },
];

const writtenPractice = [
  { unit: 1, fill: "The OSI model contains ___ layers.", fillAnswer: "7", short: "Differentiate a hub, switch, and router.", shortAnswer: "A hub repeats bits, a switch forwards frames using MAC addresses, and a router forwards packets between networks using IP prefixes.", long: "Explain the OSI model with layer responsibilities.", longAnswer: "Describe all seven layers from Physical to Application, their responsibility and PDU, then explain encapsulation and decapsulation with common devices and protocols." },
  { unit: 2, fill: "DHCP follows the ___ sequence.", fillAnswer: "DORA", short: "What is the purpose of ARP?", shortAnswer: "ARP resolves an IPv4 address to the destination interface's MAC address on the local link.", long: "Compare distance-vector and link-state routing.", longAnswer: "Compare the knowledge shared, algorithm, convergence, overhead, loop handling, and examples such as RIP and OSPF." },
  { unit: 3, fill: "The TCP handshake is SYN, SYN-ACK, ___.", fillAnswer: "ACK", short: "Flow control vs congestion control?", shortAnswer: "Flow control protects the receiver; congestion control protects the network path from excessive offered load.", long: "Explain TCP connection management and reliability.", longAnswer: "Cover connection setup, sequence and acknowledgement numbers, windows, retransmission, timers, congestion control, and graceful close." },
  { unit: 4, fill: "Secure web traffic commonly uses port ___.", fillAnswer: "443", short: "Why can DNS use both UDP and TCP?", shortAnswer: "UDP is efficient for typical queries; TCP supports larger responses, zone transfers, and fallback when required.", long: "Explain how HTTPS protects an HTTP exchange.", longAnswer: "Describe TLS negotiation, certificate authentication, key agreement, symmetric encryption, integrity, and the protected HTTP request-response exchange." },
];

function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <header className="section-page-header">
      <span>{eyebrow}</span><h1>{title}</h1><p>{copy}</p>
    </header>
  );
}

function UnitOverview({ slug }: { slug: string }) {
  const unit = units.find((entry) => entry.slug === slug) ?? units[0];
  return (
    <SiteShell>
      <div className="section-page unit-overview">
        <PageIntro eyebrow={`UNIT ${unit.id} · ${unit.eyebrow.toUpperCase()}`} title={unit.title} copy={unit.description} />
        <div className="topic-list-head"><div><span>SYLLABUS</span><h2>Topics</h2></div><p>{unit.topics.length} notes covering this part of the syllabus.</p></div>
        <div className="chapter-list">
          {unit.topics.map((entry, index) => (
            <Link href={`/topics/${entry.slug}`} key={entry.slug}>
              <span className="chapter-index">{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{entry.title}</strong><p>{entry.description}</p></div>
              <small>{entry.minutes} min</small><ChevronRight size={18} />
            </Link>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}

function QuizPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [written, setWritten] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = quizQuestions.filter((entry, index) => answers[index] === entry.answer).length;
  const reset = () => { setAnswers({}); setWritten({}); setSubmitted(false); };
  return (
    <SiteShell>
      <div className="section-page quiz-page">
        <PageIntro eyebrow="PRACTICE" title="Unit quiz" copy="A mixed set covering layers, protocols, ports, and addressing. Answers appear after submission." />
        <div className="quiz-status"><div><span><Target size={20} /></span><p><strong>{quizQuestions.length} questions</strong><small>Multiple choice · instant explanations</small></p></div><em>{Object.keys(answers).length} / {quizQuestions.length} answered</em></div>
        <div className="quiz-list">
          {quizQuestions.map((entry, index) => (
            <fieldset className={`quiz-card ${submitted ? (answers[index] === entry.answer ? "correct" : "incorrect") : ""}`} key={entry.question}>
              <legend><span>{String(index + 1).padStart(2, "0")}</span>{entry.question}</legend>
              <div>{entry.options.map((option, optionIndex) => (
                <label key={option}>
                  <input type="radio" name={`question-${index}`} checked={answers[index] === optionIndex} onChange={() => !submitted && setAnswers((current) => ({ ...current, [index]: optionIndex }))} />
                  <span className="radio-mark">{String.fromCharCode(65 + optionIndex)}</span><strong>{option}</strong>
                  {submitted && optionIndex === entry.answer && <CheckCircle2 size={18} />}
                  {submitted && answers[index] === optionIndex && optionIndex !== entry.answer && <X size={18} />}
                </label>
              ))}</div>
              {submitted && <p className="answer-note"><Lightbulb size={16} />{entry.note}</p>}
            </fieldset>
          ))}
        </div>
        <section className="written-practice">
          <div className="topic-list-head"><div><span>WRITTEN PRACTICE</span><h2>Fill, short & long answers</h2></div><p>One compact written set for every unit.</p></div>
          <div className="written-grid">{writtenPractice.map((set) => (
            <article key={set.unit}>
              <div className="written-unit"><span>UNIT {set.unit}</span><strong>Written set</strong></div>
              <label><small>FILL IN THE BLANK</small><p>{set.fill}</p><input value={written[set.unit] ?? ""} onChange={(event) => !submitted && setWritten((current) => ({ ...current, [set.unit]: event.target.value }))} placeholder="Answer" /></label>
              <div><small>SHORT ANSWER</small><p>{set.short}</p></div>
              <div><small>LONG ANSWER</small><p>{set.long}</p></div>
              {submitted && <aside><strong>Model answers</strong><p><b>Fill:</b> {set.fillAnswer}</p><p><b>Short:</b> {set.shortAnswer}</p><p><b>Long:</b> {set.longAnswer}</p></aside>}
            </article>
          ))}</div>
        </section>
        {!submitted ? <button className="primary-button quiz-submit" disabled={Object.keys(answers).length !== quizQuestions.length} onClick={() => setSubmitted(true)}>Submit answers <ArrowRight size={17} /></button> : (
          <div className="quiz-result"><span>{score >= 4 ? <Sparkles size={27} /> : <BookOpen size={27} />}</span><div><small>SCORE</small><h2>{score} / {quizQuestions.length}</h2><p>{score >= 4 ? "The core concepts are consistent." : "The explanations indicate which topics need another review."}</p></div><button className="secondary-button" onClick={reset}><RotateCcw size={16} /> Reset</button></div>
        )}
      </div>
    </SiteShell>
  );
}

function FlashcardsPage() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const next = (direction: number) => { setIndex((index + direction + flashcards.length) % flashcards.length); setFlipped(false); };
  return (
    <SiteShell>
      <div className="section-page flashcards-page">
        <PageIntro eyebrow="REFERENCE" title="Network flashcards" copy="Short prompts covering layers, protocols, ports, devices, and routing." />
        <div className="deck-tabs"><button className="active">Mixed deck <span>{flashcards.length}</span></button><button>OSI layers</button><button>Port numbers</button><button>Protocols</button></div>
        <div className="flashcard-stage">
          <button className="round-control" onClick={() => next(-1)} aria-label="Previous flashcard"><ChevronLeft size={21} /></button>
          <div className={`large-flashcard ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)} role="button" tabIndex={0} onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && setFlipped(!flipped)}>
            <div className="flashcard-inner">
              <div className="flash-face front"><div><span>QUESTION</span><em>{String(index + 1).padStart(2, "0")} / {String(flashcards.length).padStart(2, "0")}</em></div><p>{flashcards[index].front}</p><small><RotateCcw size={14} /> Click to reveal answer</small></div>
              <div className="flash-face back"><div><span>ANSWER</span><em>NETWORK BASICS</em></div><p>{flashcards[index].back}</p><small><RotateCcw size={14} /> Click to see question</small></div>
            </div>
          </div>
          <button className="round-control" onClick={() => next(1)} aria-label="Next flashcard"><ChevronRight size={21} /></button>
        </div>
        <div className="deck-progress"><i style={{ width: `${((index + 1) / flashcards.length) * 100}%` }} /></div>
        <div className="flashcard-rating"><span>Recall quality</span><div><button onClick={() => next(1)}>Again</button><button onClick={() => next(1)}>Hard</button><button onClick={() => next(1)}>Clear</button></div></div>
      </div>
    </SiteShell>
  );
}

function CheatSheetsPage() {
  const sheets = [
    { title: "OSI Model", copy: "Layers, PDUs, devices, and common protocols.", href: "/topics/osi-model", icon: Layers3 },
    { title: "TCP/IP", copy: "Four-layer mapping and protocol families.", href: "/topics/tcp-ip-model", icon: Network },
    { title: "Routing", copy: "Algorithms, metrics, tables, and prefix matching.", href: "/topics/routing", icon: Target },
    { title: "Protocols", copy: "Purpose, transport, and default behavior.", href: "/topics/protocols", icon: Zap },
    { title: "Port Numbers", copy: "The essential well-known ports at a glance.", href: "/topics/ports", icon: CircleHelp },
    { title: "Subnetting", copy: "CIDR prefixes, masks, hosts, and fast formulas.", href: "/topics/cidr", icon: Network },
  ];
  return (
    <SiteShell>
      <div className="section-page">
        <PageIntro eyebrow="REFERENCE" title="Cheat sheets" copy="Compact reference pages for revision before an exam or interview." />
        <div className="sheet-grid">{sheets.map(({ icon: Icon, ...sheet }) => <Link href={sheet.href} key={sheet.title}><span><Icon size={22} /></span><small>CHEAT SHEET</small><h2>{sheet.title}</h2><p>{sheet.copy}</p><em>Open sheet <ArrowRight size={15} /></em></Link>)}</div>
        <div className="port-sheet"><div className="topic-list-head"><div><span>ESSENTIAL REFERENCE</span><h2>Common port numbers</h2></div><p>Remember the service and the job, not only the number.</p></div><div className="port-table"><div className="port-row head"><strong>Port</strong><strong>Protocol</strong><strong>Primary use</strong></div>{portNumbers.map(([port, protocol, use]) => <div className="port-row" key={protocol}><strong>{port}</strong><span>{protocol}</span><p>{use}</p></div>)}</div></div>
      </div>
    </SiteShell>
  );
}

function QuestionsPage({ interview = false }: { interview?: boolean }) {
  const groups = interview ? [
    ["Fundamentals", "What happens after entering a URL in the browser?", "Explain hub vs switch vs router.", "Why do we need both MAC and IP addresses?"],
    ["Protocols", "Under which conditions is UDP preferred over TCP?", "How does DNS resolution work?", "Why does TCP need congestion control?"],
    ["Troubleshooting", "How is a slow website diagnosed?", "What does traceroute reveal?", "Why can ping work while HTTP fails?"],
  ] : [
    ["2 Marks", "Define protocol and list its elements.", "What is the purpose of ARP?", "Differentiate IPv4 and IPv6."],
    ["5 Marks", "Explain the TCP three-way handshake.", "Describe CRC with a worked example.", "Compare circuit and packet switching."],
    ["10 Marks", "Explain the OSI model with functions and protocols.", "Discuss routing algorithms with comparison.", "Explain TCP flow and congestion control."],
    ["University Questions", "Draw and explain DNS resolution.", "Solve a CIDR subnetting problem.", "Compare HTTP/1.1, HTTP/2, and HTTP/3."],
  ];
  return (
    <SiteShell>
      <div className="section-page questions-page">
        <PageIntro eyebrow={interview ? "REFERENCE" : "EXAM PREPARATION"} title={interview ? "Interview questions" : "Important questions"} copy={interview ? "Questions covering mechanisms, trade-offs, and troubleshooting choices." : "A question bank organized by expected answer depth and marks."} />
        <div className="question-groups">{groups.map(([title, ...questions], groupIndex) => <section key={title}><div className="question-group-head"><span>{groupIndex + 1}</span><div><small>{interview ? "QUESTION SET" : "ANSWER DEPTH"}</small><h2>{title}</h2></div></div>{questions.map((question, index) => <div className="question-row" key={question}><span>Q{index + 1}</span><p>{question}</p><Link href="/topics/introduction">Review concept <ArrowRight size={14} /></Link></div>)}</section>)}</div>
      </div>
    </SiteShell>
  );
}

function GlossaryPage() {
  const [query, setQuery] = useState("");
  const terms = [
    ["ARP", "Address Resolution Protocol", "Maps an IPv4 address to a MAC address on a local network."],
    ["Bandwidth", "Link capacity", "The maximum rate at which a channel can carry data."],
    ["CIDR", "Classless Inter-Domain Routing", "Prefix-based IP allocation and route aggregation."],
    ["Datagram", "Independent packet", "A self-contained unit delivered without a pre-established path."],
    ["Encapsulation", "Layered wrapping", "Adding headers or trailers as data moves down a protocol stack."],
    ["Jitter", "Delay variation", "Variation in packet arrival time, important for real-time media."],
    ["Latency", "End-to-end delay", "The time required for data to travel from source to destination."],
    ["MTU", "Maximum Transmission Unit", "Largest network-layer packet a link can carry without fragmentation."],
    ["NAT", "Network Address Translation", "Rewrites addresses between private and public networks."],
    ["Socket", "Communication endpoint", "The interface identified by an address, protocol, and port."],
    ["Throughput", "Delivered rate", "The useful data rate actually achieved over a connection."],
  ];
  const filtered = useMemo(() => terms.filter((term) => term.join(" ").toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <SiteShell>
      <div className="section-page glossary-page"><PageIntro eyebrow="REFERENCE" title="Networking glossary" copy="Plain-language definitions for the terms that appear throughout the notes." /><label className="glossary-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter terms…" /></label><div className="glossary-list">{filtered.map(([term, expansion, definition]) => <article key={term}><span>{term.charAt(0)}</span><div><h2>{term}</h2><small>{expansion}</small><p>{definition}</p></div></article>)}</div></div>
    </SiteShell>
  );
}

function AboutPage() {
  return <SiteShell><div className="section-page about-page"><PageIntro eyebrow="ABOUT" title="Computer Networks Notes" copy="This knowledge base was started while studying Computer Networks and continues to change as the subject becomes clearer." /><div className="about-prose"><h2>Organization</h2><p>The main sequence follows the university syllabus. Additional references cover protocols, port numbers, diagrams, interview questions, and recurring points of confusion.</p><h2>Writing approach</h2><p>Each note keeps the same structure so definitions, mechanisms, examples, and related concepts remain easy to compare. Explanations are revised when a clearer technical description becomes available.</p><h2>Scope</h2><p>The collection is intended as a personal reference for coursework, revision, and systems discussions.</p></div></div></SiteShell>;
}

export function SectionPage({ section }: { section: string }) {
  if (section.startsWith("unit-")) return <UnitOverview slug={section} />;
  if (section === "quiz") return <QuizPage />;
  if (section === "flashcards") return <FlashcardsPage />;
  if (section === "cheat-sheets") return <CheatSheetsPage />;
  if (section === "important-questions") return <QuestionsPage />;
  if (section === "interview-questions") return <QuestionsPage interview />;
  if (section === "glossary") return <GlossaryPage />;
  return <AboutPage />;
}
