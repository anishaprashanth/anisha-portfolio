import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MoveUpRight, Terminal, Network, Workflow, Layers3, MapPin, Sparkles } from 'lucide-react';
import './styles.css';

const projects = [
  {
    number: '01', category: 'NETWORK SCIENCE · PYTHON', title: 'NYC Metro Network Analysis',
    description: 'Modeled the New York City subway as a network to study connectivity, station importance, passenger flow, and system resilience under simulated disruptions.',
    details: ['NetworkX', 'Streamlit', 'Optimization'],
    href: 'https://github.com/anishaprashanth/NYC-Metro-Network-Analysis', icon: Network,
  },
  {
    number: '02', category: 'STATISTICAL MODELING · R', title: 'Airbnb Regression Analysis',
    description: 'Explored which listing characteristics are associated with Airbnb prices in San Francisco, using regression analysis to investigate location, capacity, and review factors.',
    details: ['R', 'Regression', 'Data analysis'],
    href: 'https://github.com/anishaprashanth/Airbnb-Regression-Analysis', icon: Workflow,
  },
  {
    number: '03', category: 'DATA ANALYSIS · PYTHON', title: 'Infant Mortality Analysis',
    description: 'Investigated relationships between infant mortality and broader quality-of-life indicators across countries, including water quality and nutritional deficiency.',
    details: ['Python', 'Pandas', 'Exploratory analysis'],
    href: 'https://github.com/anishaprashanth/Infant-Mortality-Analysis', icon: Layers3,
  },
];

function App() {
  return <>
    <header className="topbar">
      <a className="wordmark" href="#top" aria-label="Anisha Prashanth home">AP<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#about">About</a><a href="#experience">Experience</a><a href="#work">Selected work</a>
      </nav>
      <a className="nav-contact" href="mailto:anishaprash@gmail.com">Get in touch <ArrowUpRight size={14}/></a>
    </header>

    <main id="top">
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> SOFTWARE ENGINEER <span className="eyebrow-line"/> ATLANTA, GA</div>
          <h1>Building systems<br/>that <em>move things</em><span className="period">.</span></h1>
          <p className="hero-intro">I’m Anisha — a software engineer working at the intersection of backend systems, payments, and data. I like turning complex problems into dependable, thoughtfully designed software.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#experience">Explore my work <ArrowDownRight size={16}/></a>
            <a className="text-link" href="mailto:anishapr@gmail.com">Say hello <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract technical illustration">
          <div className="art-label label-top">SYSTEMS / 001</div>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
          <div className="core"><span>AP</span><i/></div>
          <div className="node node-a"/><div className="node node-b"/><div className="node node-c"/>
          <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
          <div className="art-label label-bottom">ENGINEERING WITH INTENT · EST. 2025</div>
        </div>
        <div className="hero-foot"><span>01 / INTRODUCTION</span><span>SCROLL TO EXPLORE <ArrowDownRight size={13}/></span></div>
      </section>

      <section className="intro-band" id="about">
        <div className="wrap intro-grid">
          <div className="section-kicker">01 — A LITTLE ABOUT ME</div>
          <div className="intro-main">
            <h2>Curious by nature.<br/><span>Systems-minded by design.</span></h2>
            <div className="intro-bottom">
              <p>My work is grounded in a simple idea: the best engineering makes difficult things feel effortless. I’m especially drawn to distributed systems, financial technology, and the details that make software reliable at scale.</p>
              <div className="education-note"><span className="note-icon"><Sparkles size={17}/></span><div><strong>Georgia Institute of Technology</strong><small>B.S. Industrial Engineering · Data Science<br/>Minor in Computer Science · Dec 2024</small></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" id="experience">
        <div className="section-heading"><div><div className="section-kicker">02 — WHERE I’VE BEEN</div><h2>Experience<span className="period">.</span></h2></div><p>Building, shipping, and learning<br/>along the way.</p></div>
        <div className="timeline">
          <article className="timeline-item current">
            <div className="timeline-date">JAN 2026 — PRESENT</div>
            <div className="timeline-content">
              <div className="role-head"><div><h3>Senior Associate Software Engineer</h3><div className="company">Capital One <span>·</span> Payments</div></div><span className="current-tag">CURRENT</span></div>
              <p>Designing and building backend services across payment processing and reconciliation workflows, with a focus on scale, resilience, and operational clarity.</p>
              <ul><li>Build distributed backend systems supporting high-volume payment reconciliation and processing.</li><li>Own GraphQL integrations across Java/Spring services, supporting production traffic and cross-service workflows.</li><li>Drive technical design, rollout planning, and observability practices with a focus on service reliability.</li><li>Developed an LLM-assisted anomaly detection workflow to improve pre-production issue discovery.</li></ul>
              <div className="skill-row"><span>Java</span><span>Spring</span><span>GraphQL</span><span>AWS</span><span>Distributed systems</span><span>Observability</span></div>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-date">FEB 2025 — JAN 2026</div>
            <div className="timeline-content">
              <h3>Associate Software Engineer</h3><div className="company">Capital One <span>·</span> Payments</div>
              <p>Helped modernize debit payment infrastructure by leading a migration to Go-based services running on AWS Fargate.</p>
              <ul><li>Led migration work for a high-throughput debit payment workflow to containerized Go services.</li><li>Worked across AWS infrastructure and production tooling to support reliable service delivery.</li></ul>
              <div className="skill-row"><span>Go</span><span>AWS Fargate</span><span>DynamoDB</span><span>CloudWatch</span><span>Step Functions</span></div>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-date">PREVIOUS EXPERIENCE</div>
            <div className="timeline-content">
              <h3>R&D Intern</h3><div className="company">Siemens</div>
              <p>Contributed to research and development work, building on an analytical foundation in industrial engineering and data science.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="wrap">
          <div className="section-heading"><div><div className="section-kicker">03 — SELECTED WORK</div><h2>Things I’ve explored<span className="period">.</span></h2></div><a className="text-link all-work" href="https://github.com/anishaprashanth" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15}/></a></div>
          <div className="project-grid">{projects.map((project) => { const Icon = project.icon; return <article className="project-card" key={project.number}>
            <div className="project-top"><span>{project.number} / 03</span><Icon size={20} strokeWidth={1.4}/></div>
            <div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p>
            <div className="project-bottom"><div className="project-tags">{project.details.map(x => <span key={x}>{x}</span>)}</div><a href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><MoveUpRight size={18}/></a></div>
          </article>})}</div>
        </div>
      </section>

      <section className="section wrap toolkit">
        <div className="section-kicker">04 — THE TOOLKIT</div><div className="toolkit-content"><h2>Tools I work with<span className="period">.</span></h2><div className="toolkit-list">
          <div><small>LANGUAGES</small><p>Java · Go · Python · SQL</p></div><div><small>BACKEND & APIS</small><p>Spring · REST · GraphQL</p></div><div><small>CLOUD & INFRASTRUCTURE</small><p>AWS · Fargate · DynamoDB · Lambda · Step Functions</p></div><div><small>ENGINEERING</small><p>Distributed systems · Observability · CI/CD · Data analysis</p></div>
        </div></div>
      </section>

      <section className="contact-section"><div className="wrap contact-inner"><div className="section-kicker">05 — WHAT’S NEXT</div><h2>Have a good problem<br/>to <em>solve?</em></h2><p>I’m always happy to connect with thoughtful people building useful things.</p><a className="button-light" href="mailto:anishapr@gmail.com">Let’s talk <ArrowUpRight size={16}/></a><div className="contact-orbit"/></div></section>
    </main>

    <footer className="footer wrap"><a className="wordmark" href="#top">AP<span>.</span></a><span>© {new Date().getFullYear()} Anisha Prashanth</span><div className="socials"><a href="https://github.com/anishaprashanth" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href="https://www.linkedin.com/in/anisha-prashanth/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:anishapr@gmail.com" aria-label="Email"><Mail size={17}/></a></div></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
