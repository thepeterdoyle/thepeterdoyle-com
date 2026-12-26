const HEADSHOT_URL =
  "/peter-doyle-hero-bw.webp";

const SPEAKING_URL =
  "https://raw.githubusercontent.com/thepeterdoyle/thepeterdoyle-com/main/peter-doyle-speaking.JPEG";

const proof = [
  { value: "~$250K", label: "Estimated annual impact from avoided staffing costs" },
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

const organizations = [
  "First Data / Fiserv",
  "Kaiser Permanente",
  "Elevance Health",
  "The Home Depot",
];

const work = [
  {
    number: "01",
    industry: "OPERATIONAL DISCOVERY",
    title: "Reveal what the business cannot see.",
    cases: [
      {
        title: "Retail · Reverse logistics",
        value: null,
        label: "Make the entire returns journey visible",
        body: "I interviewed directors and warehouse teams to reconstruct how a return moves from the store through transport, handling, storage, vendor review and final disposition. I identified data held across disconnected teams, gained access, reconciled records, tested the results and reviewed the findings with the people who knew the process. The analysis connected product dimensions, routing, facility capacity, dwell time, processing costs and recovery value. I presented leadership with evidence and recommendations for more efficient operations.",
      },
      {
        title: "Healthcare · Complex workflows",
        value: null,
        label: "Make the evidence trustworthy",
        body: "I investigated inconsistent reporting, reconstructed complex operational workflows across data sources, and documented analytical logic to distinguish genuine process errors from other operational exceptions. The goal was to understand not just the answer, but whether it could be trusted.",
      },
    ],
  },
  {
    number: "02",
    industry: "SYSTEM OPTIMIZATION",
    title: "Make complex systems work better.",
    cases: [
      {
        title: "Enterprise · Forecasting",
        value: "97%",
        label: "Approximate runtime reduction · 4 hrs → 7 min",
        body: "I reconstructed decades-old forecasting code, documented its dependencies and redesigned it using modern SQL techniques. A process previously limited to Monday could run any day of the week.",
      },
      {
        title: "Enterprise · Recurring reporting",
        value: "99.97%",
        label: "Approximate runtime reduction · 5 hrs → 6 sec",
        body: "I investigated a recurring, time-consuming reporting query and applied indexing and SQL optimization to dramatically reduce its runtime.",
      },
    ],
  },
  {
    number: "03",
    industry: "BUSINESS DECISIONS",
    title: "Turn evidence into business value.",
    cases: [
      {
        title: "Financial services · Operations",
        value: "~$250K",
        label: "Estimated annual impact from avoided staffing costs",
        body: "I redesigned a complex work-assignment process around employee certifications, schedules, time zones and capacity. The team worked through its backlog in approximately six weeks. The annual estimate reflects projected staffing costs avoided, not booked savings.",
      },
      {
        title: "Retail · Digital advertising",
        value: "~30 min",
        label: "Time to identify and address interruptions",
        body: "I developed analytics and visualizations to help teams pinpoint advertising interruptions and address issues in about 30 minutes rather than several hours.",
      },
    ],
  },
];

export default function Home() {
  return (
    <main className="home-page">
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

      <section className="section work" id="work" aria-labelledby="work-heading">
        <div className="section-heading split">
          <div>
            <p className="section-kicker">SELECTED WORK</p>
            <h2 id="work-heading">Complex problems. Practical results.</h2>
          </div>
          <p>
            Organizations need answers to difficult questions, especially when
            the process is poorly understood and the stakes are high. I investigate
            how work actually happens, make the evidence visible, and give leaders
            a clearer basis for action.
          </p>
        </div>

        <div className="portfolio-organizations" aria-label="Selected organizations">
          <p className="portfolio-organizations-label">SELECTED ORGANIZATIONS · HEALTHCARE, RETAIL &amp; FINANCIAL SERVICES</p>
          <ul>
            {organizations.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </div>

        <div className="portfolio-list">
          {work.map((item) => (
            <article className="portfolio-card" key={item.number}>
              <div className="portfolio-card-heading">
                <span className="portfolio-number" aria-hidden="true">{item.number}</span>
                <p className="portfolio-industry">{item.industry}</p>
                <h3>{item.title}</h3>
              </div>
              <div className={`portfolio-cases${item.cases.length === 1 ? " portfolio-cases-single" : ""}`}>
                {item.cases.map((example) => (
                  <div className="portfolio-case" key={example.title}>
                    <h4>{example.title}</h4>
                    <div className="portfolio-result">
                      {example.value && <strong>{example.value}</strong>}
                      <span>{example.label}</span>
                    </div>
                    <p>{example.body}</p>
                    {example.title === "Retail · Reverse logistics" && (
                      <aside className="portfolio-case-context" aria-label="Reverse logistics industry context">
                        <p className="portfolio-organizations-label">WHY THE VISIBILITY MATTERS</p>
                        <strong>~$850B</strong>
                        <p>
                          The <a href="https://nrf.com/research/2025-retail-returns-landscape" target="_blank" rel="noreferrer">National Retail Federation</a> estimated this much U.S. merchandise would be returned in 2025. That is returned merchandise value, not losses.
                          My work addressed the underlying decision problem: when teams can see the costs and recovery value across the full journey, leaders can identify where to improve it.
                        </p>
                      </aside>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="portfolio-footer">
          <span>THE TECHNOLOGY CHANGES. THE THINKING DOESN&apos;T.</span>
          <a href="https://www.linkedin.com/in/thepeterdoyle" target="_blank" rel="noreferrer">
            Full career history on LinkedIn →
          </a>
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
            Before I worked in analytics, I built a professional wedding
            photography business from the ground up. It taught me to understand
            customers, differentiate a product, build trusted relationships,
            and make decisions with real financial consequences. Those lessons
            still shape how I approach business problems today.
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

      <section className="section future" aria-labelledby="acribex-heading">
        <p className="section-kicker">WHAT I&apos;M BUILDING · APPLIED RESEARCH &amp; DEVELOPMENT</p>
        <h2 id="acribex-heading">Trust starts at the source.</h2>
        <p className="acribex-lede">
          A number is only as useful as our ability to verify it.
        </p>
        <p>
          I built ACRIBEX, a human-guided document intelligence system that
          transforms information from complex PDFs into traceable data. Every
          captured value retains a connection to the original document, page
          and precise location.
        </p>
        <div className="acribex-milestone">
          <p className="acribex-milestone-kicker">FIRST FULL-BOOK MAPPING MILESTONE · DECEMBER 2026</p>
          <h3>Tokyo 2020 Olympic swimming results book</h3>
          <dl className="acribex-metrics">
            <div>
              <dt>Pages reviewed and accounted for</dt>
              <dd>265</dd>
            </div>
            <div>
              <dt>Data values captured across 193 mapped pages</dt>
              <dd>45,531</dd>
            </div>
            <div>
              <dt>Of captured values retain source coordinates</dt>
              <dd>100%</dd>
            </div>
          </dl>
          <p className="acribex-detail">
            193 pages mapped and verified; 72 pages intentionally skipped,
            including contents and summary pages.
          </p>
        </div>
        <p>
          The next phase converts these records into structured, validated
          tables for analysis.
        </p>
        <p className="acribex-closing">
          Because better decisions begin with evidence you can trust.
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
