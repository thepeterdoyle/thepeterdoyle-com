import type { Metadata } from "next";
import Link from "next/link";

const SPEAKING_URL =
  "https://raw.githubusercontent.com/thepeterdoyle/thepeterdoyle-com/main/peter-doyle-speaking.JPEG";
const LINKEDIN_URL = "https://www.linkedin.com/in/thepeterdoyle";

export const metadata: Metadata = {
  title: "Speaking & Teaching",
  description:
    "Peter Doyle teaches practical data analysis, SQL and decision systems through visual, evidence-led examples.",
  alternates: { canonical: "/speaking" },
  openGraph: {
    title: "Speaking & Teaching | Peter Doyle",
    description: "Make complex data problems understandable.",
    url: "/speaking",
  },
};

type SpeakingEvent = {
  name: string;
  date: string;
  location: string;
  url: string;
};

type PastEngagement = {
  title: string;
  event: string;
  date: string;
  location: string;
  url?: string;
};

type SessionResource = {
  title: string;
  event: string;
  links: { label: string; url: string }[];
};

// Add only confirmed appearances and approved, available resources.
const upcomingEvents: SpeakingEvent[] = [];
const pastEngagements: PastEngagement[] = [];
const sessionResources: SessionResource[] = [];

export default function SpeakingPage() {
  return (
    <main className="speaking-hub">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Peter Doyle home">
          PETER <span>DOYLE</span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/#approach">Approach</Link>
          <Link href="/#work">Work</Link>
          <Link className="speaking-nav-link" href="/speaking" aria-current="page">Speaking</Link>
          <a className="nav-cta" href={LINKEDIN_URL} target="_blank" rel="noreferrer">Contact</a>
        </nav>
      </header>
      <section className="section speaking hub-intro">
        <div className="speaking-copy">
          <p className="section-kicker">SPEAKING &amp; TEACHING</p>
          <h1>Make complexity useful.</h1>
          <p>I teach people to think through data problems, see what their code is doing, and reach conclusions they can defend. The technology changes. The thinking doesn&apos;t.</p>
          <div className="hero-actions">
            <a className="button primary" href="#events">Upcoming events</a>
            <a className="button secondary" href="#past-events">Past engagements</a>
            <a className="text-link" href="#resources">Session resources →</a>
          </div>
        </div>
        <figure className="photo-frame">
          <img className="speaking-photo" src={SPEAKING_URL} alt="Peter Doyle presenting SQL to an audience" decoding="async" />
          <figcaption><span>19 PRESENTATIONS · 10 STATES</span><small>SQL conferences and data community events.</small></figcaption>
        </figure>
      </section>

      <section className="section" aria-labelledby="teaching-heading">
        <p className="section-kicker">HOW I TEACH</p>
        <h2 id="teaching-heading">Start with a question. Make the reasoning visible.</h2>
        <div className="hub-topic-grid">
          <article><h3>Visual SQL</h3><p>Follow the color-linked code and the rows it transforms. Predict what happens next, then see the result.</p></article>
          <article><h3>Data investigation</h3><p>Start with a real question and build skills step by step until you can solve a practical challenge and verify the result.</p></article>
          <article><h3>Decision systems &amp; AI</h3><p>Separate what the data tells us from what we assume. Apply the reasoning across tools and platforms.</p></article>
        </div>
      </section>

      <section className="section hub-list-section" id="events" aria-labelledby="events-heading">
        <p className="section-kicker">ON THE CALENDAR</p>
        <h2 id="events-heading">Upcoming events</h2>
        {upcomingEvents.length ? (
          <ul className="hub-list">
            {upcomingEvents.map((event) => (
              <li key={event.url}><div><strong>{event.name}</strong><p>{event.date} · {event.location}</p></div><a className="text-link" href={event.url}>Event details →</a></li>
            ))}
          </ul>
        ) : (
          <p>New speaking dates will be listed here when confirmed.</p>
        )}
      </section>

      <section className="section hub-list-section" id="past-events" aria-labelledby="past-events-heading">
        <p className="section-kicker">SPEAKING HISTORY</p>
        <h2 id="past-events-heading">Past engagements</h2>
        <p>19 presentations across 10 states, including SQL Saturday and PASS Data Community Summit events.</p>
        {pastEngagements.length ? (
          <ul className="hub-list">
            {pastEngagements.map((event) => (
              <li key={event.title + event.event + event.date}>
                <div><strong>{event.title}</strong><p>{event.event} · {event.date} · {event.location}</p></div>
                {event.url && <a className="text-link" href={event.url}>Event details →</a>}
              </li>
            ))}
          </ul>
        ) : (
          <p>Individual event details will be added as the speaking archive is compiled.</p>
        )}
      </section>

      <section className="section hub-list-section" id="resources" aria-labelledby="resources-heading">
        <p className="section-kicker">FROM THE CLASSROOM</p>
        <h2 id="resources-heading">Session resources</h2>
        <p>Keep exploring after a session. Find the available lesson materials here.</p>
        {sessionResources.length ? (
          <ul className="hub-list">
            {sessionResources.map((session) => (
              <li key={session.title + session.event}>
                <div><strong>{session.title}</strong><p>{session.event}</p></div>
                <div className="hub-resource-links">{session.links.map((link) => <a className="text-link" href={link.url} key={link.url}>{link.label} →</a>)}</div>
              </li>
            ))}
          </ul>
        ) : (
          <p>Slides, code, demonstrations and recordings will be added when available to share.</p>
        )}
      </section>

      <section className="section contact">
        <p className="section-kicker">INVITE ME TO SPEAK</p>
        <h2>Have a difficult data problem worth exploring?</h2>
        <p>Let&apos;s talk about your audience and what they need to learn.</p>
        <div className="contact-links"><a href={LINKEDIN_URL} target="_blank" rel="noreferrer">Connect on LinkedIn →</a><Link href="/">Back to home</Link></div>
      </section>
      <footer><span>© {new Date().getFullYear()} Peter Doyle</span><span>Atlanta, Georgia</span><span>Data · AI · Decision Systems</span></footer>
    </main>
  );
}
