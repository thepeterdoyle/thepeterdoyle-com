import type { Metadata } from "next";
import Link from "next/link";
import { stateMapViewBox, statePaths } from "./state-map";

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
  date: string; // ISO YYYY-MM-DD
  location: string;
  url: string;
  talkTitles?: string[];
  format?: "In person" | "Virtual" | "Hybrid";
};

type PastEngagement = {
  id: string;
  event: string;
  city: string;
  state: string;
  date: string | null;
  recordingPublished?: string;
  titles: string[];
  url: string;
  virtual: boolean;
};

type SessionResource = {
  title: string;
  event: string;
  links: { label: string; url: string }[];
};

// Add only confirmed appearances and approved, available resources.
const upcomingEvents: SpeakingEvent[] = [];
const pastEngagements: PastEngagement[] = [
  {
    "id": "841",
    "event": "SQLSaturday #841",
    "city": "Dallas",
    "state": "TX",
    "date": "2019-06-01",
    "titles": [
      "Become a T-SQL Pivoting Ninja in 60 Minutes Or Less"
    ],
    "url": "https://sqlsaturday.com/2019-06-01-SQLSat-0841/",
    "virtual": false
  },
  {
    "id": "881",
    "event": "SQLSaturday #881",
    "city": "Chattanooga",
    "state": "TN",
    "date": "2019-06-22",
    "titles": [
      "How to Become a SQLSaturday Presenter, Step-by-Step",
      "Become a T-SQL Pivoting Ninja in 60 Minutes Or Less"
    ],
    "url": "https://sqlsathistory.com/SQLSat0881.html",
    "virtual": false
  },
  {
    "id": "890",
    "event": "SQLSaturday #890",
    "city": "Austin",
    "state": "TX",
    "date": "2019-07-13",
    "titles": [
      "7.5 Steps to Social Media Marketing Domination"
    ],
    "url": "https://sqlsathistory.com/SQLSat0890.html",
    "virtual": false
  },
  {
    "id": "899",
    "event": "SQLSaturday #899",
    "city": "Birmingham",
    "state": "AL",
    "date": "2019-07-27",
    "titles": [
      "Become a T-SQL Pivoting Ninja in 60 Minutes Or Less"
    ],
    "url": "https://sqlsathistory.com/SQLSat0899.html",
    "virtual": false
  },
  {
    "id": "883",
    "event": "SQLSaturday #883",
    "city": "Louisville",
    "state": "KY",
    "date": "2019-08-03",
    "titles": [
      "Become a T-SQL Pivoting Ninja in 60 Minutes Or Less"
    ],
    "url": "https://sqlsathistory.com/SQLSat0883.html",
    "virtual": false
  },
  {
    "id": "867",
    "event": "SQLSaturday #867",
    "city": "Baton Rouge",
    "state": "LA",
    "date": "2019-08-17",
    "titles": [
      "How to Become a SQLSaturday Presenter, Step-by-Step",
      "Become a T-SQL Pivoting Ninja in 59.9 Minutes Or Less",
      "7.5 Steps to Social Media Marketing Domination for Employees, Entrepreneurs and Aspiring Influencers"
    ],
    "url": "https://sqlsathistory.com/SQLSat0867.html",
    "virtual": false
  },
  {
    "id": "877",
    "event": "SQLSaturday #877",
    "city": "Boston",
    "state": "MA",
    "date": "2019-09-14",
    "titles": [
      "Become a T-SQL Pivoting Ninja in 59.5 Minutes Or Less"
    ],
    "url": "https://sqlsaturday.com/2019-09-14-SQLSat-0877/",
    "virtual": false
  },
  {
    "id": "870",
    "event": "SQLSaturday #870",
    "city": "Memphis",
    "state": "TN",
    "date": "2019-10-05",
    "titles": [
      "Become a T-SQL Pivoting Ninja in 59.5 Minutes Or Less",
      "SQL Fundamentals (pre-conference workshop)"
    ],
    "url": "https://sqlsathistory.com/SQLSat0870.html",
    "virtual": false
  },
  {
    "id": "918",
    "event": "SQLSaturday #918",
    "city": "Charlotte",
    "state": "NC",
    "date": "2019-12-07",
    "titles": [
      "Become a T-SQL Pivoting Ninja in 60 Minutes Or Less"
    ],
    "url": "https://sqlsathistory.com/SQLSat0918.html",
    "virtual": false
  },
  {
    "id": "933",
    "event": "SQLSaturday #933",
    "city": "Nashville",
    "state": "TN",
    "date": "2020-01-18",
    "titles": [
      "Learn How to Master DATETIME Functions Like a Boss in 59.5 Minutes or Less"
    ],
    "url": "https://sqlsathistory.com/SQLSat0933.html",
    "virtual": false
  },
  {
    "id": "943",
    "event": "SQLSaturday #943",
    "city": "St. Louis",
    "state": "MO",
    "date": "2020-02-08",
    "titles": [
      "Learn How to Master DATETIME Functions Like a Boss in 59.5 Minutes or Less",
      "Become a T-SQL Pivoting Ninja in 59.9 Minutes Or Less"
    ],
    "url": "https://sqlsathistory.com/SQLSat0943.html",
    "virtual": false
  },
  {
    "id": "951",
    "event": "SQLSaturday #951",
    "city": "Tampa",
    "state": "FL",
    "date": "2020-02-29",
    "titles": [
      "Become a T-SQL Pivoting Ninja in 59.9 Minutes Or Less"
    ],
    "url": "https://sqlsathistory.com/SQLSat0951.html",
    "virtual": false
  },
  {
    "id": "960",
    "event": "SQLSaturday #960",
    "city": "Chattanooga",
    "state": "TN",
    "date": "2020-06-27",
    "titles": [
      "Learn How to Master DATETIME Functions Like a Boss in 59.5 Minutes or Less"
    ],
    "url": "https://sqlsathistory.com/SQLSat0960.html",
    "virtual": true
  },
  {
    "id": "pass-summit",
    "event": "PASS Summit",
    "city": "Online",
    "state": "",
    "date": null,
    "recordingPublished": "2024-12-11",
    "titles": [
      "How to Master DATETIME Functions Like a Boss in 59.5 Minutes or Less"
    ],
    "url": "https://passdatacommunitysummit.com/video-library/how-to-master-datetime-functions-like-a-boss-in-59-5-minutes-or-less/",
    "virtual": true
  }
];

const physicalEvents = pastEngagements.filter((item) => !item.virtual);
const archivedTalks = pastEngagements.reduce((sum, item) => sum + item.titles.length, 0);
const inPersonSessions = physicalEvents.reduce((sum, event) => sum + event.titles.length, 0);
const cities = new Set(physicalEvents.map((item) => item.city + "," + item.state));
const states = new Set(physicalEvents.map((item) => item.state));
const virtualEvents = pastEngagements.filter((item) => item.virtual);
const archiveYears = [...new Set(physicalEvents.flatMap((event) => event.date ? [event.date.slice(0, 4)] : []))].sort();
const initialYears = ["2019", "2020"].map((year) => {
  const events = pastEngagements.filter((item) => item.date?.startsWith(year));
  return { year, events: events.length, sessions: events.reduce((sum, event) => sum + event.titles.length, 0) };
});
const datedSessions = initialYears.reduce((sum, year) => sum + year.sessions, 0);
const maximumYearSessions = Math.max(...initialYears.map((year) => year.sessions), 1);


function displayDate(value: string | null) {
  if (!value) return "Date not listed";
  return new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value + "T00:00:00Z"));
}

function engagementDateLabel(event: PastEngagement) {
  return event.date ? displayDate(event.date) : event.recordingPublished ? `Recording published ${displayDate(event.recordingPublished)}` : "Date not listed";
}

const talkCatalog = [
  { id: "fundamentals", title: "SQL Fundamentals", category: "SQL · Pre-conference workshop", summary: "An introductory SQL workshop focused on building a solid foundation for learning and applying SQL.", match: "SQL Fundamentals" },
  { id: "pivot", title: "Become a T-SQL Pivoting Ninja", category: "SQL · Data transformation", summary: "Turn rows into columns with PIVOT and reverse the transformation with UNPIVOT. Visual, demo-heavy examples explore aggregate columns, totals, ROLLUP and CUBE.", match: "Become a T-SQL Pivoting Ninja" },
  { id: "datetime", title: "Master DATETIME Functions Like a Boss", category: "SQL · Date and time", summary: "Investigate date and time precision, range filtering, language-dependent dates and time-zone conversions. Work through the details that can make a seemingly simple time question surprisingly complex.", match: "DATETIME Functions Like a Boss" },
  { id: "presenter", title: "How to Become a SQLSaturday Presenter", category: "Professional development", summary: "A practical, interactive guide to developing a talk, preparing to present and getting involved in your local data community.", match: "How to Become a SQLSaturday Presenter" },
  { id: "social", title: "7.5 Steps to Social Media Marketing Domination", category: "Community & communication", summary: "Explore a practical method for creating meaningful content, engaging a community and building a repeatable social media strategy.", match: "7.5 Steps to Social Media Marketing Domination" },
];

function findTalk(title: string) {
  return talkCatalog.find((talk) => title.includes(talk.match));
}

function TalkCatalog() {
  return <div className="hub-catalog">{talkCatalog.map((talk) => {
    const appearances = pastEngagements.filter((event) => event.titles.some((title) => title.includes(talk.match)));
    return <article id={`talk-${talk.id}`} className="hub-talk-card" key={talk.id}>
      <p className="section-kicker">{talk.category}</p>
      <h3>{talk.title}</h3><p>{talk.summary}</p>
      <details><summary>{appearances.length} {appearances.length === 1 ? "appearance" : "appearances"} in the archive</summary>
        <ul>{appearances.map((event) => <li key={event.id}><a href={`#event-${event.id}`}>{event.id === "pass-summit" ? "PASS Summit" : event.city}{event.virtual ? " · Virtual" : ", " + event.state} · {engagementDateLabel(event)}</a></li>)}</ul>
      </details>
    </article>;
  })}</div>;
}

function EngagementCard({ event }: { event: PastEngagement }) {
  return <li id={`event-${event.id}`} className="hub-engagement"><div className="hub-event-meta"><span className="hub-location">{event.virtual ? (event.city === "Online" ? "Virtual" : event.city + " · Virtual") : event.city + ", " + event.state}</span><span>{event.event} · {engagementDateLabel(event)}</span></div><div><ul className="hub-talk-list">{event.titles.map((title) => <li key={title}>{findTalk(title) ? <a href={`#talk-${findTalk(title)?.id}`}>{title}</a> : title}</li>)}</ul><a className="text-link" href={event.url}>{event.id === "pass-summit" ? "Watch the Summit recording" : "Archived event schedule"} →</a></div></li>;
}

function SpeakingMap() {
  const visited = statePaths.flatMap((state) => {
    const visits = physicalEvents.filter((event) => event.state === state.code);
    const cityNames = [...new Set(visits.map((event) => event.city))];
    if (!visits.length) return [];
    return [{ ...state, visits, cityNames, count: visits.reduce((sum, event) => sum + event.titles.length, 0) }];
  }).sort((a, b) => a.code.localeCompare(b.code));

  return (
    <div className="hub-map-panel">
      <div className="hub-map-heading">
        <p className="section-kicker">WHERE I&apos;VE SPOKEN</p>
        <h3>Across the U.S.</h3>
        <p className="hub-map-totals"><strong>{inPersonSessions}</strong> mapped sessions · <strong>{cities.size}</strong> cities</p>
        <p>Each highlighted state shows the number of in-person sessions taught. Explore the cities and individual talks below.</p>
      </div>
      <svg className="hub-geo-map" viewBox={stateMapViewBox} role="group" aria-label="Map of the contiguous United States. Highlighted states show in-person session counts.">
        {statePaths.map((state) => (
          <path key={state.code} d={state.d} className={states.has(state.code) ? "hub-geo-state visited" : "hub-geo-state"} aria-hidden="true" />
        ))}
        {visited.map((state) => {
          const x = state.code === "MA" ? state.x + 25 : state.x;
          const y = state.code === "MA" ? state.y - 14 : state.y;
          return (
            <a key={state.code} href={`#state-${state.code}`} className="hub-map-link" aria-label={`${state.name}: ${state.count} ${state.count === 1 ? "session" : "sessions"} in ${state.cityNames.length} ${state.cityNames.length === 1 ? "city" : "cities"}`}>
              <path d={state.d} className="hub-geo-hit-area" />
              {state.code === "MA" && <line x1={state.x} y1={state.y} x2={x} y2={y} className="hub-geo-leader" />}
              <g transform={`translate(${x} ${y})`}>
                <rect className="hub-geo-badge" x="-20" y="-20" width="40" height="40" rx="2" />
                <text className="hub-geo-label" textAnchor="middle" y="-3">{state.code}</text>
                <text className="hub-geo-count" textAnchor="middle" y="14">{state.count}</text>
              </g>
            </a>
          );
        })}
      </svg>
      <div className="hub-map-legend"><span><i className="hub-legend-visit" /> In-person session count</span><span><i className="hub-legend-other" /> No listed in-person event</span><span>Contiguous U.S. · Virtual events listed separately</span></div>
      <div className="hub-map-city-links" aria-label="In-person cities by state">
        {visited.map((state) => (
          <div className="hub-city-card" id={`state-${state.code}`} key={state.code}>
            <strong>{state.name} · {state.count} {state.count === 1 ? "session" : "sessions"}</strong>
            <ul>{state.visits.map((event) => <li key={event.id}><a href={`#event-${event.id}`}>{event.city}<span>{event.titles.length} {event.titles.length === 1 ? "session" : "sessions"} →</span></a></li>)}</ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const sessionResources: SessionResource[] = [{ title: "How to Master DATETIME Functions Like a Boss in 59.5 Minutes or Less", event: "PASS Summit · Virtual · Recording published Dec 11, 2024", links: [{ label: "Watch official recording", url: "https://passdatacommunitysummit.com/video-library/how-to-master-datetime-functions-like-a-boss-in-59-5-minutes-or-less/" }] }];

export default function SpeakingPage() {
  return (
    <main className="speaking-hub">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Peter Doyle home">
          PETER <span>DOYLE</span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#about">About</Link>
          <Link href="/#approach">Approach</Link>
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
            <a className="button primary" href={LINKEDIN_URL} target="_blank" rel="noreferrer">Invite me to speak</a>
            <a className="button secondary" href="#featured-recording">Watch me teach</a>
          </div>
          <div className="hub-jump-links" aria-label="Explore the speaking portfolio">
            <a href="#events">Upcoming events</a>
            <a href="#past-events">Past engagements</a>
            <a href="#resources">Session resources</a>
          </div>
        </div>
        <figure className="photo-frame">
          <img className="speaking-photo" src={SPEAKING_URL} alt="Peter Doyle presenting SQL to an audience" decoding="async" />
          <figcaption><span>18 TALKS · 1 PRE-CONFERENCE</span><small>SQL conferences and data community events.</small></figcaption>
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

      <section className="section hub-featured" id="featured-recording" aria-labelledby="featured-heading">
        <div>
          <p className="section-kicker">WATCH ME TEACH · PASS SUMMIT</p>
          <h2 id="featured-heading">Complex ideas, made visible.</h2>
          <p>Explore my approach to teaching with a recorded technical session on date and time functions. Recording published December 11, 2024.</p>
        </div>
        <div className="hub-featured-action">
          <h3>How to Master DATETIME Functions Like a Boss in 59.5 Minutes or Less</h3>
          <a className="button primary" href={sessionResources[0].links[0].url}>Watch the official recording →</a>
        </div>
      </section>

      <section className="section hub-list-section" id="talks" aria-labelledby="talks-heading">
        <p className="section-kicker">SELECTED TALKS</p>
        <h2 id="talks-heading">Practical lessons. Real questions.</h2>
        <p>Explore what each talk covers and where it has been presented. The same lesson can be adapted to different audiences and data platforms.</p>
        <TalkCatalog />
      </section>
      <section className="section hub-list-section hub-calendar" id="events" aria-labelledby="events-heading">
        <p className="section-kicker">ON THE CALENDAR</p>
        <h2 id="events-heading">Upcoming events</h2>
        {upcomingEvents.length ? (
          <ul className="hub-list">
            {[...upcomingEvents].sort((a, b) => a.date.localeCompare(b.date)).map((event) => (
              <li key={event.url}>
                <div><strong>{event.name}</strong><p><time dateTime={event.date}>{displayDate(event.date)}</time> · {event.location}{event.format ? " · " + event.format : ""}</p>
                  {event.talkTitles?.length ? <ul className="hub-talk-list">{event.talkTitles.map((title) => <li key={title}>{title}</li>)}</ul> : null}
                </div>
                <a className="text-link" href={event.url}>Event details →</a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="hub-precon-note"><strong>2027 speaking calendar</strong><p>New speaking engagements will be listed here as dates and sessions are confirmed.</p></div>
        )}
      </section>

      <section className="section hub-list-section" id="past-events" aria-labelledby="past-events-heading">
        <p className="section-kicker">SPEAKING HISTORY</p>
        <h2 id="past-events-heading">Past engagements</h2>
        <p>My speaking journey began in Dallas in 2019 and continued across the U.S. and online. Explore the documented history below.</p>
        <div className="hub-archive-stats">
          <div><strong>{archivedTalks}</strong><span>Sessions taught</span></div>
          <div><strong>{cities.size}</strong><span>In-person cities</span></div>
          <div><strong>{states.size}</strong><span>States in this archive</span></div>
          <div><strong>{virtualEvents.length}</strong><span>Virtual events</span></div>
        </div>
        <div className="hub-year-panel" aria-label="Speaking sessions by year">
          <div className="hub-year-intro">
            <p className="section-kicker">A YEAR OF SHARING KNOWLEDGE</p>
            <h3>{datedSessions} sessions in just 13 months.</h3>
            <p>June 2019 – June 2020, from my first presentation in Dallas to a virtual session in Chattanooga.</p>
          </div>
          <div className="hub-year-bars">
            {initialYears.map((entry) => <div className="hub-year-row" key={entry.year}>
              <span className="hub-year-label">{entry.year}</span>
              <div className="hub-year-track" aria-hidden="true"><div className="hub-year-fill" style={{width: `${entry.sessions / maximumYearSessions * 100}%`}} /></div>
              <div className="hub-year-value"><strong>{entry.sessions}</strong><span> sessions · {entry.events} events</span></div>
            </div>)}
            <p className="hub-year-note">Plus a virtual PASS Summit session, with its recording published in December 2024.</p>
          </div>
        </div>
        <SpeakingMap />
        <div className="hub-archive-years">
          {archiveYears.map((year) => <section key={year} aria-label={year + " speaking engagements"}><h3>{year}</h3><p className="hub-year-caption">{physicalEvents.filter((event) => event.date?.startsWith(year)).reduce((sum, event) => sum + event.titles.length, 0)} in-person sessions</p><ul className="hub-list">{physicalEvents.filter((event) => event.date?.startsWith(year)).map((event) => <EngagementCard key={event.id} event={event} />)}</ul></section>)}
          
          <section aria-label="Virtual events"><h3>Virtual events</h3><ul className="hub-list">{virtualEvents.map((event) => <EngagementCard key={event.id} event={event} />)}</ul></section>
        </div>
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

      <section className="section contact" id="invite">
        <p className="section-kicker">INVITE ME TO SPEAK</p>
        <h2>Have a difficult data problem worth exploring?</h2>
        <p>Let&apos;s talk about your audience and what they need to learn.</p>
        <div className="contact-links"><a href={LINKEDIN_URL} target="_blank" rel="noreferrer">Connect on LinkedIn →</a><Link href="/">Back to home</Link></div>
      </section>
      <footer><span>© {new Date().getFullYear()} Peter Doyle</span><span>Atlanta, Georgia</span><span>Data · AI · Decision Systems</span></footer>
    </main>
  );
}
