const HEADSHOT_URL =
  "/peter-doyle-hero-bw.webp";

const SPEAKING_URL =
  "https://raw.githubusercontent.com/thepeterdoyle/thepeterdoyle-com/main/peter-doyle-speaking.JPEG";

const proof = [
  { value: "$250K+", label: "Estimated annual business impact from one redesigned workflow" },
  { value: "75%", label: "Reduction in data processing volume through SQL optimization" },
  { value: "10+ years", label: "Turning complex data into actionable business decisions" },
  { value: "19", label: "Technical conference and community sessions taught" },
];

const operatingModel = [
  {
    number: "01",
    title: "Define the outcome.",
    body: "What should be different when the work is done? What does success actually look like, and what decision are we trying to improve?",
  },
  {
    number: "02",
    title: "Find the constraint.",
    body: "Where does work slow down, information break, risk accumulate, or the system stop producing the result we need?",
  },
  {
    number: "03",
    title: "Measure what matters.",
    body: "Which facts or uncertainties could materially change the decision? Measure those before adding another KPI.",
  },
  {
    number: "04",
    title: "Remove what doesn't.",
    body: "Challenge requirements, metrics, handoffs, and processes that exist only because they have always existed.",
  },
  {
    number: "05",
    title: "Simplify the system.",
    body: "Make the remaining logic easier to understand, validate, maintain, and use before trying to make it faster.",
  },
  {
    number: "06",
    title: "Automate for leverage.",
    body: "Only then ask where software, automation, or AI can multiply speed, quality, and business impact.",
  },
];

const work = [
  {
    company: "Fiserv",
    title: "Turned a backlog into a decision system",
    metric: "$250K+ estimated annual impact",
    problem: "A complex assignment workflow required decisions about who could take which work and when.",
    action: "Interviewed stakeholders, reconstructed the process, and built SQL-driven routing around certifications, schedules, time zones, completion status, and reassignment rules.",
    result: "A redesigned assignment workflow with an estimated annual business impact of more than $250,000.",
  },
  {
    company: "The Home Depot",
    title: "Reduced processing while improving performance",
    metric: "75% reduction in processing volume",
    problem: "Legacy SQL and indexing logic created unnecessary processing in supply-chain analytics.",
    action: "Refactored SQL and indexing while supporting network strategy, returns analysis, logistics, store expansion, and delivery optimization.",
    result: "Reduced processing volume by 75%.",
  },
  {
    company: "Kaiser Permanente",
    title: "Made operational bottlenecks visible",
    metric: "Billion-row healthcare & financial datasets",
    problem: "Outcome measures alone did not show where operational processes were slowing down.",
    action: "Mapped workflows and service-level agreements against healthcare and financial data, including hiring cycles across clinical roles.",
    result: "Exposed differences in hiring-cycle timing and bottlenecks that leaders could investigate and act on.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Peter Doyle home">
          PETER <span>DOYLE</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#approach">Approach</a>
          <a className="speaking-nav-link" href="/speaking">Speaking</a>
          <a
            className="nav-cta"
            href="https://www.linkedin.com/in/thepeterdoyle"
            target="_blank"
            rel="noreferrer"
          >
            Contact
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">DATA · AI · DECISION SYSTEMS</p>
          <h1>Start with the decision.</h1>
          <p className="hero-lede">
            I turn complex data and business problems into practical decision
            systems that improve how organizations operate.
          </p>
          <p className="hero-method">
            Define the outcome. Find the constraint. Measure what matters.
            Simplify the system. Then automate.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              View selected work
            </a>
            <a
              className="button secondary"
              href="https://www.linkedin.com/in/thepeterdoyle"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Peter Doyle portrait and brand statement">
          <img
            className="hero-portrait"
            src={HEADSHOT_URL}
            alt="Peter Doyle"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-image-shade" aria-hidden="true" />

          <div className="hero-identity">
            <strong>PETER DOYLE</strong>
            <span>ATLANTA · USA</span>
          </div>

          <div className="visual-stack">
            <span>QUESTION</span>
            <span>EVIDENCE</span>
            <span>DECISION</span>
            <strong>IMPACT</strong>
          </div>

          <p className="hero-visual-note">
            The technology changes.
            <br />
            The thinking doesn&apos;t.
          </p>
        </div>
      </section>

      <section className="proof-strip" aria-label="Career proof points">
        {proof.map((item) => (
          <div className="proof-item" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="section work" id="work">
        <div className="section-heading split">
          <div>
            <p className="section-kicker">SELECTED WORK</p>
            <h2>Business problems first. Technology second.</h2>
          </div>
          <p>
            SQL, BI, data engineering, visualization, and AI are tools. Their
            value is measured by what improves because they were used.
          </p>
        </div>

        <div className="work-list">
          {work.map((item, index) => (
            <article className="work-card" key={item.company}>
              <div className="work-index">0{index + 1}</div>
              <div className="work-company">{item.company}</div>
              <div className="work-content">
                <h3>{item.title}</h3>
                <dl className="case-details">
                  <div><dt>Problem</dt><dd>{item.problem}</dd></div>
                  <div><dt>My approach</dt><dd>{item.action}</dd></div>
                  <div><dt>Result</dt><dd>{item.result}</dd></div>
                </dl>
              </div>
              <div className="work-metric">{item.metric}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section about" id="about" aria-labelledby="about-heading">
        <div className="about-lead">
          <p className="section-kicker">ABOUT PETER</p>
          <h2 id="about-heading">Curiosity. Evidence. Better decisions.</h2>
        </div>
        <div className="about-body">
          <p>
            I&apos;m a data and operations professional with more than a decade of
            experience turning complex business questions into practical solutions.
            Today, I work as an Operations Specialist at Lucid Intel, where data,
            analytics, and machine learning inform operational decisions.
          </p>
          <p>
            Before my career in data, I built a photography business. That
            entrepreneurial experience taught me to listen, ask better questions,
            and turn an idea into something useful. I bring the same approach to
            data and AI today: understand the problem, test the evidence, and
            build a solution that can be measured and trusted.
          </p>
        </div>
      </section>

      <section className="statement section">
        <p className="section-kicker">POINT OF VIEW</p>
        <h2>Every metric has to earn its place.</h2>
        <p>
          I&apos;ve seen organizations begin with the dashboard. I prefer to
          begin with the decision. What are we trying to accomplish? What would
          tell us we&apos;re succeeding? What information would cause someone to
          act differently? Data becomes valuable when it changes what we do—not
          simply because we can measure it.
        </p>
        <blockquote>
          “The goal isn&apos;t more data. The goal is greater clarity.”
        </blockquote>
      </section>

      <section className="section approach" id="approach">
        <div className="section-heading">
          <div>
            <p className="section-kicker">BEFORE I BUILD ANYTHING</p>
            <h2>Understand the system before choosing the tool.</h2>
          </div>
          <p>
            I don&apos;t begin with a dashboard, a complex query, or an AI
            solution. I begin by understanding the outcome, the constraint, the
            evidence, and the people doing the work.
          </p>
        </div>

        <div className="operating-model" aria-label="Peter Doyle operating model">
          {operatingModel.map((step) => (
            <article className="operating-step" key={step.number}>
              <span className="operating-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>

        <div className="automation-rule">
          <span>THE RULE</span>
          <p>
            Technology can make a good process dramatically better. It can also
            make a bad process dramatically faster.
          </p>
          <strong>
            Understand it. Simplify it. Then use automation or AI where it
            creates measurable leverage.
          </strong>
        </div>
      </section>

      <section className="section people" aria-labelledby="people-heading">
        <div className="people-lead">
          <p className="section-kicker">CONTEXT MATTERS</p>
          <h2 id="people-heading">
            The people closest to the problem know things the data alone cannot tell us.
          </h2>
        </div>
        <div className="people-body">
          <p>
            A database can tell me what happened. It does not always tell me
            why. Some of my most useful work starts with conversations—with
            operators, analysts, managers, and leaders who each understand a
            different part of the system.
          </p>
          <p>
            I want to know what they are seeing, where work gets stuck, which
            assumptions may be wrong, and what decision they actually need to
            make. Then the data can test the story.
          </p>
          <div className="people-callout">
            <span>CONVERSATION → CONTEXT → EVIDENCE → DECISION</span>
          </div>
        </div>
      </section>


      <section className="section speaking" id="speaking">
        <div className="speaking-copy">
          <p className="section-kicker">SPEAKING &amp; TEACHING</p>
          <h2>19 sessions. 12 cities. One principle: make complexity useful.</h2>
          <p>
            I&apos;ve presented SQL, optimization, data modeling, standardization,
            and analytics practices at PASS Data Community Summit and SQL
            Saturday events, while also mentoring analysts on translating
            business requirements into scalable solutions.
          </p>
          <a
            className="text-link"
            href="/speaking"
          >
            Explore speaking & session resources →
          </a>
        </div>

        <figure className="photo-frame">
          <img
            className="speaking-photo"
            src={SPEAKING_URL}
            alt="Peter Doyle presenting SQL to an audience"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>SQL · SPEAKING &amp; TEACHING</span>
            <small>17 in-person sessions across 9 states · 2 virtual sessions.</small>
          </figcaption>
        </figure>
      </section>

      <section className="section future">
        <p className="section-kicker">WHAT I&apos;M BUILDING · APPLIED R&amp;D</p>
        <h2>Trust starts at the source.</h2>
        <p>
          I&apos;m building Acribex, an AI-assisted document-processing project
          designed to turn complex documents into structured data that people can
          verify. The aim is to trace extracted values back to their original
          source, validate the results, and resolve exceptions before data reaches
          production.
        </p>
        <p>
          AI should make decisions more defensible, not merely faster.
        </p>
      </section>

      <section className="contact section">
        <p className="section-kicker">LET&apos;S TALK</p>
        <h2>Have a difficult question hiding inside your data?</h2>
        <p>Those are usually the interesting ones.</p>
        <div className="contact-links">
          <a
            href="https://www.linkedin.com/in/thepeterdoyle"
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn →
          </a>
          <a
            href="https://github.com/thepeterdoyle"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub
          </a>
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Peter Doyle</span>
        <span>Atlanta, Georgia</span>
        <span>Data · AI · Decision Systems</span>
      </footer>
    </main>
  );
}
