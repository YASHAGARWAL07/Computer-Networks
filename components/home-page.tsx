import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { allTopics, units } from "@/lib/curriculum";

const recentSlugs = ["routing", "tcp", "dns", "osi-model", "ipv6", "http"];

export function HomePage() {
  const recentTopics = recentSlugs
    .map((slug) => allTopics.find((topic) => topic.slug === slug))
    .filter((topic): topic is (typeof allTopics)[number] => Boolean(topic));

  return (
    <SiteShell>
      <div className="home-simple">
        <header className="home-intro">
          <span className="home-kicker">Personal knowledge base · Computer Networks</span>
          <h1>Computer Networks <em>Notes</em></h1>
          <p>
            A personal collection of structured Computer Networks notes prepared during my learning journey.
            The notes follow the university syllabus while also including additional concepts, diagrams, and
            references for deeper understanding.
          </p>
          <div className="home-actions">
            <Link className="primary-button" href="/topics/introduction">Start Reading</Link>
            <Link className="secondary-button" href="/unit-1">View Syllabus</Link>
          </div>
        </header>

        <section className="home-doc-section" aria-labelledby="units-heading">
          <div className="home-section-heading">
            <h2 id="units-heading">Units</h2>
            <p>Four sections following the university syllabus.</p>
          </div>
          <div className="home-unit-list">
            {units.map((unit) => (
              <Link href={`/${unit.slug}`} className="home-unit-row" key={unit.slug}>
                <span>Unit {unit.id}</span>
                <div>
                  <h3>{unit.title}</h3>
                  <p>{unit.description}</p>
                </div>
                <span>View unit</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-doc-section" aria-labelledby="roadmap-heading">
          <div className="home-section-heading">
            <h2 id="roadmap-heading">Learning Roadmap</h2>
            <p>The sequence moves from signal transmission to application services.</p>
          </div>
          <ol className="simple-roadmap">
            {units.map((unit) => (
              <li key={unit.slug}>
                <span>{String(unit.id).padStart(2, "0")}</span>
                <div><strong>{unit.title}</strong><p>{unit.description}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="home-doc-section" aria-labelledby="recent-heading">
          <div className="home-section-heading">
            <h2 id="recent-heading">Recent Topics</h2>
            <p>Notes currently being reviewed and expanded.</p>
          </div>
          <div className="recent-topic-list">
            {recentTopics.map((topic) => (
              <Link href={`/topics/${topic.slug}`} key={topic.slug}>
                <div><strong>{topic.title}</strong><p>{topic.description}</p></div>
                <span>Unit {topic.unit.id}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <footer className="simple-footer">
        <div>
          <strong>Computer Networks Notes</strong>
          <p>Built as a personal learning project to organize concepts, diagrams, and references while studying Computer Networks.</p>
        </div>
      </footer>
    </SiteShell>
  );
}
