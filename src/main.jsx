
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  MoveUpRight,
  Network,
  Workflow,
  Layers3,
  Sparkles
} from 'lucide-react';
import './styles.css';

const projects = [
  {
    number: '01',
    category: 'NETWORK SCIENCE · PYTHON',
    title: 'NYC Metro Network Analysis',
    description:
      'Modeled the New York City subway as a network to study connectivity, station importance, passenger flow, and system resilience under simulated disruptions.',
    details: ['NetworkX', 'Streamlit', 'Optimization'],
    href: 'https://github.com/anishaprashanth/NYC-Metro-Network-Analysis',
    icon: Network,
  },
  {
    number: '02',
    category: 'STATISTICAL MODELING · R',
    title: 'Airbnb Regression Analysis',
    description:
      'Explored which listing characteristics are associated with Airbnb prices in San Francisco, using regression analysis to investigate location, capacity, and review factors.',
    details: ['R', 'Regression', 'Data analysis'],
    href: 'https://github.com/anishaprashanth/Airbnb-Regression-Analysis',
    icon: Workflow,
  },
  {
    number: '03',
    category: 'DATA ANALYSIS · PYTHON',
    title: 'Infant Mortality Analysis',
    description:
      'Investigated relationships between infant mortality and broader quality-of-life indicators across countries, including water quality and nutritional deficiency.',
    details: ['Python', 'Pandas', 'Exploratory analysis'],
    href: 'https://github.com/anishaprashanth/Infant-Mortality-Analysis',
    icon: Layers3,
  },
];

function App() {
  return (
    <>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Anisha Prashanth home">
          AP<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Selected work</a>
        </nav>

        <a
          className="nav-contact"
          href="https://www.linkedin.com/in/anisha-prashanth/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <ArrowUpRight size={14} />
        </a>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              BACKEND SOFTWARE ENGINEER II
              <span className="eyebrow-line" />
              CAPITAL ONE · ATLANTA, GA
            </div>

            <h1>
              Backend Software
              <br />
              Engineer<span className="period">.</span>
            </h1>

            <p className="hero-intro">
              I’m Anisha, a Backend Software Engineer II at Capital One,
              where I work on distributed payment systems and financial
              infrastructure. Building, shipping, and learning along the way.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#experience">
                Explore my work <ArrowDownRight size={16} />
              </a>
            </div>
          </div>

          <div className="hero-portrait">
            <div className="portrait-accent" />
            <div className="portrait-frame">
              <img
                src="/anisha-prashanth.webp"
                alt="Anisha Prashanth outdoors in front of a mountain lake"
              />
              <div className="portrait-fallback">AP</div>
            </div>
            <div className="portrait-caption">
              <span className="status-dot" />
              BASED IN ATLANTA, GA
            </div>
          </div>

          <div className="hero-foot">
            <span>01 / INTRODUCTION</span>
            <span>
              SCROLL TO EXPLORE <ArrowDownRight size={13} />
            </span>
          </div>
        </section>

        <section className="intro-band" id="about">
          <div className="wrap intro-grid">
            <div className="section-kicker">
              01 — A LITTLE ABOUT ME
            </div>

            <div className="intro-main">
              <h2>
                About me<span className="period">.</span>
              </h2>

              <div className="intro-bottom">
                <p>
                  I studied Industrial Engineering at Georgia Tech, with
                  a focus in Data Science and a minor in Computer Science.
                  These days, I’m a software engineer at Capital One, where
                  I work on the backend systems behind payments and other
                  financial products. I like untangling tricky problems,
                  learning new technologies, and seeing an idea make its
                  way into the real world.
                </p>

                <div className="education-note">
                  <span className="note-icon">
                    <Sparkles size={17} />
                  </span>
                  <div>
                    <strong>Georgia Institute of Technology</strong>
                    <small>
                      B.S. Industrial Engineering · GPA 3.96
                      <br />
                      Data Science concentration · CS (Machine Learning)
                      minor · Dec 2024
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="experience">
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 — WHERE I’VE BEEN</div>
              <h2>
                Experience<span className="period">.</span>
              </h2>
            </div>
            <p>
              Experience across payments,
              <br />
              cloud infrastructure, and data.
            </p>
          </div>

          <div className="timeline">
            <article className="timeline-item current">
              <div className="timeline-date">JAN 2026 — PRESENT</div>
              <div className="timeline-content">
                <div className="role-head">
                  <div>
                    <h3>Software Engineer II</h3>
                    <div className="company">
                      Capital One <span>·</span> Payments <span>·</span> Atlanta, GA
                    </div>
                  </div>
                  <span className="current-tag">CURRENT</span>
                </div>

                <p>
                  Building distributed backend systems for high-volume
                  payment and financial transaction workflows.
                </p>

                <ul>
                  <li>
                    Architected extensions to a financial reconciliation
                    system processing 3M+ transactions/day, resolving
                    ambiguous ledger data requirements and defining
                    extensible workflows and downstream integration contracts.
                  </li>
                  <li>
                    Owned GraphQL integrations across 4 Java real-time
                    payment services (100–500 TPS), evaluating latency
                    against customer experience SLAs; authored architecture
                    docs and designed rollout and observability strategies
                    maintaining 99.99% uptime.
                  </li>
                  <li>
                    Introduced an SQS/S3 event-driven processing pattern
                    with dead-letter queues for credit balance refund
                    events, automating ~10K manual cases/month and defining
                    failure-handling and recovery paths.
                  </li>
                  <li>
                    Built an LLM-assisted anomaly detection workflow for
                    payment data pipelines, collaborating with product to
                    define detection requirements and diagnostic outputs;
                    increased pre-production issue detection by 35%.
                  </li>
                </ul>

                <div className="skill-row">
                  <span>Java</span>
                  <span>GraphQL</span>
                  <span>AWS SQS/S3</span>
                  <span>Distributed systems</span>
                  <span>Observability</span>
                  <span>LLM workflows</span>
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-date">FEB 2025 — JAN 2026</div>
              <div className="timeline-content">
                <h3>Software Engineer I</h3>
                <div className="company">
                  Capital One <span>·</span> Payments <span>·</span> Atlanta, GA
                </div>
                <ul>
                  <li>
                    Led error handling standardization for 120K+ daily
                    debit payments migrating from legacy infrastructure
                    to Go-based AWS Fargate services, coordinating across
                    5 teams and 3 distributed systems to improve fault
                    isolation, resiliency, and observability.
                  </li>
                  <li>
                    Engineered an end-to-end integration testing framework
                    using AWS Lambda, Step Functions, and Python, achieving
                    70% coverage of distributed payment flows and improving
                    release confidence.
                  </li>
                </ul>
                <div className="skill-row">
                  <span>Go</span>
                  <span>AWS Fargate</span>
                  <span>Lambda</span>
                  <span>Step Functions</span>
                  <span>Python</span>
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-date">JUN 2024 — AUG 2024</div>
              <div className="timeline-content">
                <h3>Software Engineering Intern</h3>
                <div className="company">
                  Capital One <span>·</span> Atlanta, GA
                </div>
                <ul>
                  <li>
                    Developed a local black-box testing UI using Angular
                    and Electron, reducing CI/CD pipeline load by 50% for
                    multiple engineering teams and accelerating developer
                    iteration cycles.
                  </li>
                  <li>
                    Reduced validation latency by 30% by building frontend
                    performance dashboards to identify regressions
                    pre-deployment.
                  </li>
                </ul>
                <div className="skill-row">
                  <span>Angular</span>
                  <span>Electron</span>
                  <span>CI/CD</span>
                  <span>Performance dashboards</span>
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-date">MAY 2023 — FEB 2024</div>
              <div className="timeline-content">
                <h3>Software Engineering Intern</h3>
                <div className="company">
                  Siemens <span>·</span> Atlanta, GA
                </div>
                <ul>
                  <li>
                    Developed a Python cloud solution to streamline
                    Snowflake table editing, reducing manual data entry
                    effort by 80%.
                  </li>
                  <li>
                    Spearheaded Streamlit adoption for data visualization,
                    leveraging Snowpark for efficient ETL to reduce
                    run time by 30%.
                  </li>
                  <li>
                    Built a chatbot using Azure and OpenAI tools in Python,
                    projected to save $1 million by addressing SAP tickets.
                  </li>
                  <li>
                    Designed and tested a data model for a Sales Target app,
                    incorporating data validations aligned with business
                    guidelines.
                  </li>
                </ul>
                <div className="skill-row">
                  <span>Python</span>
                  <span>Snowflake</span>
                  <span>Snowpark</span>
                  <span>Streamlit</span>
                  <span>Azure</span>
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-date">JAN 2023 — AUG 2023</div>
              <div className="timeline-content">
                <h3>Data Science Intern</h3>
                <div className="company">
                  Greptile (YC) <span>·</span> Atlanta, GA
                </div>
                <ul>
                  <li>
                    Built a Reddit feedback extraction pipeline using NLP
                    and REST APIs, filtering ~15% of low-signal content.
                  </li>
                  <li>
                    Implemented similarity search and clustering techniques
                    on text embeddings to identify patterns in user feedback.
                  </li>
                </ul>
                <div className="skill-row">
                  <span>Python</span>
                  <span>NLP</span>
                  <span>REST APIs</span>
                  <span>Embeddings</span>
                  <span>Clustering</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="section-kicker">03 — SELECTED WORK</div>
                <h2>
                  Selected projects<span className="period">.</span>
                </h2>
              </div>
              <a
                className="text-link all-work"
                href="https://github.com/anishaprashanth"
                target="_blank"
                rel="noreferrer"
              >
                More on GitHub <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="project-grid">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <article className="project-card" key={project.number}>
                    <div className="project-top">
                      <span>{project.number} / 03</span>
                      <Icon size={20} strokeWidth={1.4} />
                    </div>
                    <div className="project-category">{project.category}</div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-bottom">
                      <div className="project-tags">
                        {project.details.map((x) => (
                          <span key={x}>{x}</span>
                        ))}
                      </div>
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <MoveUpRight size={18} />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section wrap toolkit">
          <div className="section-kicker">04 — TECHNICAL SKILLS</div>
          <div className="toolkit-content">
            <h2>
              Technical skills<span className="period">.</span>
            </h2>
            <div className="toolkit-list">
              <div>
                <small>LANGUAGES</small>
                <p>Java · Go · Python · SQL · TypeScript</p>
              </div>
              <div>
                <small>BACKEND & APIS</small>
                <p>
                  Distributed systems · API design · REST APIs · GraphQL ·
                  Event-driven architecture · Spring Boot
                </p>
              </div>
              <div>
                <small>CLOUD & INFRASTRUCTURE</small>
                <p>
                  AWS · Fargate · DynamoDB · Docker · Lambda · Step Functions ·
                  CI/CD · Data processing pipelines
                </p>
              </div>
              <div>
                <small>TOOLS & FRAMEWORKS</small>
                <p>Git · Snowflake · Angular · Snowpark</p>
              </div>
              <div>
                <small>OBSERVABILITY</small>
                <p>Splunk · New Relic · Observe · OpenTelemetry</p>
              </div>
              <div>
                <small>CERTIFICATION</small>
                <p>AWS Certified Solutions Architect – Associate (SAA-C03)</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <a className="wordmark" href="#top">
          AP<span>.</span>
        </a>
        <span>© {new Date().getFullYear()} Anisha Prashanth</span>
        <div className="socials">
          <a
            href="https://github.com/anishaprashanth"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/anisha-prashanth/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
