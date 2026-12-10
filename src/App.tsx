import { useEffect, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import {
  certifications,
  education,
  experience,
  projects,
  skills,
  type Project,
  type WorkflowNode,
} from "./data";

const navigation = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["certifications", "Certifications"],
  ["contact", "Contact"],
] as const;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow-icon arrow-diagonal" : "arrow-icon"}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path d="M3 8h10M8 3l5 5-5 5" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function WorkflowDiagram({ project }: { project: Project }) {
  const [selected, setSelected] = useState<WorkflowNode>(project.nodes[0]);
  const [playing, setPlaying] = useState(true);
  const [replayKey, setReplayKey] = useState(0);
  const nodeById = new Map(project.nodes.map((node) => [node.id, node]));
  const nodeWidth = 174;
  const nodeHeight = 60;
  const flowPeriod = project.nodes.length * 0.9;

  function onNodeKeyDown(event: KeyboardEvent<SVGGElement>, node: WorkflowNode) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelected(node);
    }
  }

  return (
    <div className="workflow-shell">
      <div className="workflow-topline">
        <div className="workflow-label">
          <span className="live-indicator" />
          SYSTEM FLOW <span>/</span> INTERACTIVE ARCHITECTURE
        </div>
        <div className="workflow-controls">
          <button
            type="button"
            className="diagram-control"
            onClick={() => setPlaying((current) => !current)}
            aria-pressed={!playing}
            aria-label={playing ? "Pause workflow animation" : "Play workflow animation"}
          >
            <span aria-hidden="true">{playing ? "Ⅱ" : "▶"}</span>
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            className="diagram-control replay-control"
            onClick={() => {
              setPlaying(true);
              setReplayKey((key) => key + 1);
            }}
          >
            <span aria-hidden="true">↻</span>
            Replay
          </button>
        </div>
      </div>

      <div className="diagram-scroll" tabIndex={0} aria-label={`${project.title} workflow diagram`}>
        <svg
          key={replayKey}
          className="workflow-svg"
          viewBox="0 0 800 340"
          data-tone={project.number}
          role="group"
          aria-label={`Interactive architecture for ${project.title}`}
          data-playing={playing}
        >
          <defs>
            <linearGradient id={`flow-${project.number}`} x1="0" x2="1">
              <stop offset="0" stopColor="var(--accent)" stopOpacity="0" />
              <stop offset=".48" stopColor="var(--accent)" stopOpacity="1" />
              <stop offset="1" stopColor="var(--accent-soft)" stopOpacity=".1" />
            </linearGradient>
            <filter id={`glow-${project.number}`} x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {project.edges.map((edge, index) => {
            const from = nodeById.get(edge.from);
            const to = nodeById.get(edge.to);
            if (!from || !to) return null;

            const movingRight = to.x > from.x;
            const startX = from.x + (movingRight ? nodeWidth : 0);
            const endX = to.x + (movingRight ? 0 : nodeWidth);
            const startY = from.y + nodeHeight / 2;
            const endY = to.y + nodeHeight / 2;
            const controlX = (startX + endX) / 2;
            const path = `M ${startX} ${startY} C ${controlX} ${startY}, ${controlX} ${endY}, ${endX} ${endY}`;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path className="edge-track" d={path} />
                <path
                  className="edge-flow"
                  d={path}
                  pathLength="1"
                  style={{
                    stroke: `url(#flow-${project.number})`,
                    animationDelay: `${index * 0.22}s`,
                    animationDuration: `${4.8 + (index % 3) * 0.4}s`,
                  }}
                />
                <circle
                  className="flow-particle"
                  cx="0"
                  cy="0"
                  r="3"
                  filter={`url(#glow-${project.number})`}
                  style={{
                    offsetPath: `path('${path}')`,
                    animationDelay: `${index * 0.3}s`,
                    animationDuration: `${4.8 + (index % 3) * 0.4}s`,
                  }}
                />
              </g>
            );
          })}

          {project.nodes.map((node, index) => (
            <g
              key={node.id}
              className={`workflow-node ${selected.id === node.id ? "is-selected" : ""}`}
              transform={`translate(${node.x} ${node.y})`}
              role="button"
              tabIndex={0}
              aria-label={`${node.title}. ${node.detail}`}
              aria-pressed={selected.id === node.id}
              onClick={() => setSelected(node)}
              onKeyDown={(event) => onNodeKeyDown(event, node)}
              style={{
                animationDelay: `${index * 0.9}s`,
                animationDuration: `${flowPeriod}s`,
              }}
            >
              <rect className="node-card" width={nodeWidth} height={nodeHeight} rx="7" />
              <circle className="node-dot" cx="13" cy="15" r="3" />
              <text className="node-title" x="24" y="21">
                {node.title}
              </text>
              <text className="node-subtitle" x="12" y="42">
                {node.subtitle}
              </text>
              <path className="node-indicator" d="M154 49h8" />
            </g>
          ))}
        </svg>
      </div>

      <div className="node-detail" aria-live="polite">
        <div className="node-detail-index">ACTIVE COMPONENT</div>
        <div className="node-detail-copy">
          <strong>{selected.title}</strong>
          <p>{selected.detail}</p>
        </div>
        <span className="node-detail-pulse" aria-hidden="true" />
      </div>
    </div>
  );
}

function DecorativeNetwork() {
  return (
    <svg className="network-art" viewBox="0 0 560 480" fill="none" aria-hidden="true">
      <g className="network-lines">
        <path d="M14 237h84l60-82 68 48 78-95 75 78 90-36 75 53" />
        <path d="M98 237l70 81 58-115 79 92 77-109 92 132 75-105" />
        <path d="M158 155l11 163m57-115 12 115m66-210 1 187m76-109-1 116m91-152 1 145" />
        <path d="M168 318l195-132 83 92 75-105" />
      </g>
      <g className="network-points">
        {[
          [98, 237],
          [158, 155],
          [168, 318],
          [226, 203],
          [238, 318],
          [304, 108],
          [305, 295],
          [382, 186],
          [381, 302],
          [472, 150],
          [473, 282],
          [548, 203],
        ].map(([cx, cy], index) => (
          <circle key={index} cx={cx} cy={cy} r={index % 3 === 0 ? 5 : 3} />
        ))}
      </g>
      <circle className="network-orbit" cx="304" cy="108" r="24" />
      <circle className="network-orbit network-orbit-2" cx="472" cy="150" r="35" />
      <text x="14" y="221">INPUT</text>
      <text x="270" y="76">AGENTIC REASONING</text>
      <text x="405" y="112">TRANSFORMER</text>
      <text x="398" y="338">RECONCILIATION</text>
    </svg>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    navigation.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const subject = String(formData.get("subject") ?? "");
    const message = String(formData.get("message") ?? "");
    const mailSubject = encodeURIComponent(`${subject} — ${name}`);
    const mailBody = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:siripuramprashanth012@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Siripuram Prashanth, home">
          <span className="brand-mark">P<span>.</span></span>
          <span className="brand-text">
            <strong>SIRIPURAM PRASHANTH</strong>
            <small>GENERATIVE AI ENGINEER</small>
          </span>
        </a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {navigation.map(([id, label], index) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "nav-link is-active" : "nav-link"}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-index">0{index + 1}</span>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href="#contact">
          LET’S TALK <Arrow diagonal />
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-ambient hero-ambient-one" aria-hidden="true" />
          <div className="hero-ambient hero-ambient-two" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-kicker">
              <span className="status-dot" />
              GENERATIVE AI <span>/</span> MULTI-AGENT SYSTEMS
            </div>
            <h1>
              Building intelligence
              <br />
              <span>that moves work forward.</span>
            </h1>
            <p className="hero-intro">
              I’m <strong>Siripuram Prashanth</strong>, a Generative AI Engineer designing and
              deploying production-grade AI systems, LLM applications, and intelligent workflows.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <Arrow diagonal />
              </a>
              <a
                className="button button-quiet"
                href="./assets/Siripuram-Prashanth-Resume.pdf"
                download
              >
                Download resume <span className="download-mark">↓</span>
              </a>
            </div>
            <div className="hero-meta">
              <span>BASED IN HYDERABAD, INDIA</span>
              <span className="meta-rule" />
              <span>WORKING ACROSS AI &amp; ENGINEERING</span>
            </div>
          </div>

          <div className="hero-visual">
            <DecorativeNetwork />
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div className="portrait-frame">
              <div className="portrait-topline">
                <span>AI ENGINEER</span>
                <span>HYDERABAD · IN</span>
              </div>
              <img
                src="./assets/prashanth-profile.jpg"
                alt="Portrait of Siripuram Prashanth"
                fetchPriority="high"
              />
              <div className="portrait-caption">
                <span className="portrait-caption-mark">P.</span>
                <span>
                  <strong>Siripuram Prashanth</strong>
                  <small>GenAI · LLMs · Intelligent workflows</small>
                </span>
              </div>
            </div>
            <div className="visual-note visual-note-top">
              <span>01</span> SYSTEMS THAT THINK
            </div>
            <div className="visual-note visual-note-bottom">
              <span className="note-dash" /> DESIGNED FOR THE REAL WORLD
            </div>
            <div className="floating-token token-one">RAG</div>
            <div className="floating-token token-two">AGENTS</div>
          </div>

          <div className="hero-bottom">
            <span>01 — INTRODUCTION</span>
            <span className="hero-bottom-line" />
            <a href="#about">SCROLL TO EXPLORE <span>↓</span></a>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-shell">
            <SectionHeading
              eyebrow="01 / ABOUT"
              title="Engineering useful intelligence."
              description="From model behavior to reliable systems, I work across the full journey of applied AI."
            />
            <div className="about-layout">
              <div className="about-copy reveal">
                <span className="quote-mark">“</span>
                <p className="about-lead">
                  I build AI systems that connect language models, thoughtful engineering, and
                  real-world business problems.
                </p>
                <p>
                  As a Generative AI Engineer with 1+ years of professional experience, I design,
                  develop, and deploy LLM applications and end-to-end machine learning pipelines.
                  My work spans fine-tuning, prompt engineering, Retrieval-Augmented Generation,
                  transformer architectures, and production-minded AI integration.
                </p>
                <p>
                  I bring together frameworks such as PyTorch, TensorFlow, Hugging Face, and
                  LangChain with cloud, deployment, and monitoring practices to deliver useful,
                  maintainable solutions in collaboration with cross-functional teams.
                </p>
                <a className="text-link" href="#experience">
                  View my experience <Arrow />
                </a>
              </div>
              <div className="about-focus reveal">
                <div className="focus-heading">
                  <span className="eyebrow">HOW I APPROACH THE WORK</span>
                  <span className="focus-count">01 — 04</span>
                </div>
                {[
                  ["01", "Grounded AI", "LLM applications, retrieval, and model evaluation."],
                  ["02", "Agentic systems", "Tool-using agents and multi-agent workflows."],
                  ["03", "Production thinking", "APIs, asynchronous pipelines, and observability."],
                  ["04", "Practical outcomes", "AI built to support real operational processes."],
                ].map(([number, title, copy]) => (
                  <div className="focus-row" key={number}>
                    <span className="focus-number">{number}</span>
                    <div>
                      <strong>{title}</strong>
                      <p>{copy}</p>
                    </div>
                    <span className="focus-arrow">↗</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-shell">
            <SectionHeading
              eyebrow="02 / TECHNICAL STACK"
              title="A toolkit for building end to end."
              description="A broad engineering foundation, with tools applied where they fit the problem."
            />
            <div className="skills-grid">
              {skills.map((group, index) => (
                <article className="skill-card reveal" key={group.category}>
                  <div className="skill-card-top">
                    <span className="skill-index">0{index + 1}</span>
                    <span className="skill-corner" aria-hidden="true">↗</span>
                  </div>
                  <h3>{group.category}</h3>
                  <div className="skill-tags">
                    {group.items.map((skill) => (
                      <span className="skill-tag" key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-shell">
            <SectionHeading
              eyebrow="03 / EXPERIENCE"
              title="Building systems with purpose."
              description="Professional experience at the intersection of Generative AI, finance, and workflow engineering."
            />
            <div className="experience-list">
              {experience.map((role) => (
                <article className="experience-card reveal" key={role.company}>
                  <div className="experience-rail">
                    <span className="experience-node" />
                    <span className="experience-line" />
                  </div>
                  <div className="experience-date">
                    <span className="eyebrow">{role.period}</span>
                    <span className="experience-location">{role.location}</span>
                  </div>
                  <div className="experience-main">
                    <div className="experience-title-row">
                      <div>
                        <h3>{role.title}</h3>
                        <p>{role.company}</p>
                      </div>
                      <span className="experience-current"><i /> CURRENT ROLE</span>
                    </div>
                    <p className="experience-summary">{role.description}</p>
                    <ul className="experience-highlights">
                      {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                    <div className="experience-projects">
                      <span>PROJECTS</span>
                      <a href="#projects">Transaction matching</a>
                      <a href="#projects">Workflow automation</a>
                      <a href="#projects">Notes recommendation</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-shell">
            <SectionHeading
              eyebrow="04 / SELECTED WORK"
              title="The architecture behind the outcome."
              description="Explore how each system is put together. Select a component to see its role in the workflow."
            />
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card reveal" key={project.number}>
                  <div className="project-header">
                    <div className="project-heading-main">
                      <span className="project-number">{project.number}</span>
                      <div>
                        <span className="project-category">{project.category}</span>
                        <h3>{project.title}</h3>
                      </div>
                    </div>
                    <span className="project-open-mark" aria-hidden="true">↗</span>
                  </div>
                  <p className="project-summary">{project.summary}</p>
                  <WorkflowDiagram project={project} />
                  <div className="project-footer">
                    <div className="project-contribution">
                      <span className="eyebrow">IMPLEMENTATION NOTES</span>
                      <p>{project.contribution}</p>
                      {project.note && <p className="project-accuracy-note">{project.note}</p>}
                    </div>
                    <div className="project-tech">
                      <span className="eyebrow">TECHNOLOGIES</span>
                      <div className="project-tech-list">
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-shell">
            <SectionHeading
              eyebrow="05 / EDUCATION"
              title="The foundations."
            />
            <div className="education-grid">
              {education.map((item, index) => (
                <article className="education-card reveal" key={item.institution}>
                  <div className="education-card-top">
                    <span>0{index + 1} / EDUCATION</span>
                    <span className="education-symbol">✳</span>
                  </div>
                  <span className="education-period">{item.period}</span>
                  <h3>{item.degree}</h3>
                  <p className="education-specialization">{item.specialization}</p>
                  <div className="education-bottom">
                    <strong>{item.institution}</strong>
                    <span>{item.location}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section certifications-section" id="certifications">
          <div className="section-shell">
            <SectionHeading
              eyebrow="06 / CERTIFICATIONS"
              title="Learning, in practice."
            />
            <div className="certification-list">
              {certifications.map((certification, index) => (
                <article className="certification-row reveal" key={certification.name}>
                  <span className="cert-index">0{index + 1}</span>
                  <span className="cert-seal" aria-hidden="true">✳</span>
                  <div className="cert-main">
                    <h3>{certification.name}</h3>
                    <span>{certification.issuer}</span>
                  </div>
                  <span className="cert-date">{certification.date}</span>
                  <span className="cert-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="section-shell contact-shell">
            <div className="contact-intro reveal">
              <span className="eyebrow">07 / CONTACT</span>
              <h2>
                Have a meaningful
                <br />
                <span>problem to solve?</span>
              </h2>
              <p>
                I’m open to conversations about Generative AI, intelligent systems, and
                engineering thoughtful solutions.
              </p>
              <a className="contact-email" href="mailto:siripuramprashanth012@gmail.com">
                siripuramprashanth012@gmail.com <Arrow diagonal />
              </a>
              <div className="social-links">
                <a href="https://in.linkedin.com/in/prashanth012" target="_blank" rel="noreferrer">
                  LINKEDIN <Arrow diagonal />
                </a>
                <a href="https://github.com/PrashanthSiripuramm" target="_blank" rel="noreferrer">
                  GITHUB <Arrow diagonal />
                </a>
              </div>
              <div className="contact-location">
                <span className="status-dot" /> HYDERABAD, INDIA
              </div>
            </div>
            <form className="contact-form reveal" onSubmit={submitContact}>
              <span className="eyebrow">SEND AN ENQUIRY</span>
              <label>
                <span>Your name</span>
                <input name="name" autoComplete="name" placeholder="Name" required />
              </label>
              <label>
                <span>Email address</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                />
              </label>
              <label>
                <span>Subject</span>
                <input name="subject" placeholder="What would you like to discuss?" required />
              </label>
              <label>
                <span>Message</span>
                <textarea name="message" rows={4} placeholder="A little about your project..." required />
              </label>
              <button className="button button-primary form-submit" type="submit">
                Prepare email <Arrow diagonal />
              </button>
              <p className="form-note">Your email app will open with your message ready to send.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home"><span>P.</span> SIRIPURAM PRASHANTH</a>
        <span>GENERATIVE AI ENGINEER · HYDERABAD, INDIA</span>
        <a href="#home" className="back-top-link">BACK TO TOP ↑</a>
        <span className="footer-copyright">© {new Date().getFullYear()} · BUILT WITH INTENTION</span>
      </footer>

      <a
        href="#home"
        className={`back-to-top ${showTop ? "is-visible" : ""}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        ↑
      </a>
    </>
  );
}

export default App;
