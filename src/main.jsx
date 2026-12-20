
import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const profile = {
  name: "Dario Dantoni",
  role: "Business Planning Analyst",
  location: "Geneva, Switzerland",
  email: "dantoni.da@gmail.com",
  phone: "+41 79 769 86 84",
  linkedin: "https://www.linkedin.com/in/dantonid/",
  github: "https://github.com/DantoniDario",
  tableau: "https://public.tableau.com/app/profile/dantoni2383#!/",
};

const experience = [
  {
    company: "Ralph Lauren (EMEA)",
    role: "Business Planning Analyst",
    location: "Geneva, Switzerland",
    period: "March 2023 – Present",
    tag: "Commercial performance · BI · Automation",
    points: [
      "Monitor commercial performance across EMEA regions representing more than €1 billion, analysing sales performance and physical delivery forecasts.",
      "Developed Python-based demand and revenue forecasting prototypes, achieving a 10-percentage-point increase in forecast accuracy versus the existing method. (Prototype; not deployed in production.)",
      "Automated recurring reporting processes with SQL, Dataiku, Power Query, Power Automate and VBA, reducing reporting time by approximately 75%.",
      "Designed and maintained BI reports and dashboards using SQL, Dataiku, MicroStrategy and Power BI.",
      "Bridge business stakeholders and IT teams: gather requirements, translate them into technical specifications, coordinate user acceptance testing and support BI improvements.",
    ],
  },
  {
    company: "VisilabGroup",
    role: "Data Analyst Marketing",
    location: "Geneva, Switzerland",
    period: "September 2022 – March 2023",
    tag: "Customer analytics · Reporting automation",
    points: [
      "Analysed more than 1,000 customer feedback responses per month and monitored Net Promoter Score (NPS) performance.",
      "Automated recurring monthly data preparation using Power Query and VBA, reducing reporting preparation time by approximately 90%.",
      "Developed live Zendesk dashboards to monitor Customer Service activity, ticket volumes, agent performance and resolution times.",
      "Built a semi-automated delayed-order monitoring and customer notification tool using Excel, Power Query and VBA.",
    ],
  },
  {
    company: "3M (EMEA)",
    role: "Supply Chain Analyst",
    location: "Bern, Switzerland",
    period: "April 2022 – September 2022",
    tag: "Supply chain · SAP · Process improvement",
    points: [
      "Extracted and validated SAP ECC Material Master Data using Excel, Access, Power Query and VBA.",
      "Developed a VBA-based Excel tool for bulk SAP price updates across materials, countries and validity periods, reducing manual effort by approximately 80%.",
      "Led weekly demand planning team meetings and created job aids and user documentation.",
    ],
  },
  {
    company: "The Smell & Taste Lab",
    role: "Statistician (Freelance)",
    location: "Geneva, Switzerland",
    period: "May 2021 – June 2021",
    tag: "Statistics · R · ANOVA",
    points: [
      "Analysed sensory evaluation survey data from 20 participants and performed statistical analysis and ANOVA testing in RStudio.",
    ],
  },
  {
    company: "AVIVO",
    role: "Data Analyst (Volunteering)",
    location: "Geneva, Switzerland",
    period: "March 2021 – May 2021",
    tag: "Survey analysis · Social impact",
    points: [
      "Collected and analysed survey responses from more than 100 participants to identify digital training needs among senior citizens in Geneva.",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "Global Economic Overview",
    type: "Data engineering · Tableau",
    description: "Built an end-to-end data pipeline using Python and the World Bank API, loading economic indicators for 217 economies (2000–2025) into PostgreSQL. Created an interactive Tableau dashboard for GDP, growth, inflation and unemployment analysis.",
    links: [
      { label: "Tableau Public", href: profile.tableau },
      { label: "GitHub Repository", href: "https://github.com/DantoniDario/world-bank-dashboard" },
    ],
  },
  {
    number: "02",
    title: "Time-Series Forecasting",
    type: "Python · Machine learning",
    description: "Compared statistical, machine-learning and deep-learning approaches, including SARIMA, Holt-Winters, Prophet, XGBoost, LightGBM, LSTM, TCN and Transformer models. Used time-series cross-validation and RMSE, MAE and MAPE to evaluate performance.",
    links: [
      { label: "GitHub Repository", href: "https://github.com/DantoniDario/sales-forecasting-ml" },
    ],
  },
  {
    number: "03",
    title: "Household Tracker",
    type: "Full-stack · React · Supabase",
    description: "Designed and deployed a shared household task-management application with authentication, row-level security, activity management and monthly contribution dashboards.",
    links: [
      { label: "GitHub Repository", href: "https://github.com/DantoniDario/household-tracker" },
    ],
  },
  {
    number: "04",
    title: "LLM Applications",
    type: "Generative AI · RAG",
    description: "Developed three LLM-based applications using OpenAI, Hugging Face and Gradio, including a multilingual voice-enabled chatbot and a Retrieval-Augmented Generation application.",
    links: [
      { label: "GitHub Repository", href: "https://github.com/DantoniDario/LLM_project" },
    ],
  },
  {
    number: "05",
    title: "French Mosques Web Scraping",
    type: "Python · Web scraping · Data collection",
    description: "Developed a web scraping project to collect and structure information about mosques across France. Automated the extraction and organisation of publicly available web data to build a structured dataset for further analysis.",
    links: [
      { label: "GitHub Repository", href: "https://github.com/DantoniDario/FrenchMosquee" },
    ],
  },
];

const skillGroups = [
  { title: "Business intelligence & visualisation", items: ["Power BI", "Tableau", "MicroStrategy", "Dashboard development", "KPI reporting"] },
  { title: "Data & automation", items: ["SQL", "Python", "Dataiku", "Power Query", "Power Automate", "VBA", "Excel"] },
  { title: "Analytics", items: ["Forecasting", "Statistics", "Machine learning", "Data quality", "Customer analytics"] },
  { title: "Platforms & collaboration", items: ["SAP ECC", "PostgreSQL", "Microsoft Fabric", "Jira", "Confluence", "Git", "Atlan"] },
];

const certifications = [
  "Microsoft PL-300 — Power BI Data Analyst Associate",
  "Microsoft DP-600 — Fabric Analytics Engineer Associate",
  "Microsoft DP-900 — Azure Data Fundamentals",
  "Tableau Data Analyst",
  "Dataiku Core Designer",
  "Dataiku Advanced Designer",
  "Dataiku ML Practitioner",
  "MicroStrategy Departmental Analyst",
  "GitHub Foundations (GH-900)",
];

function Icon({ name }) {
  const paths = {
    arrow: <><path d="M7 17 17 7M7 7h10v10"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/></>,
    github: <><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

function App() {
  return (
    <>
      <header className="topbar">
        <a className="wordmark" href="#home">DD<span>.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Get in touch <Icon name="arrow"/>
        </a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot"/>
              OPEN TO PROFESSIONAL OPPORTUNITIES
              <span className="eyebrow-line"/>
            </div>
            <h1>Turning data into<br/><em>business impact.</em></h1>
            <p className="hero-lead">
              I’m {profile.name}, a data analyst passionate based in Geneva, Switzerland. I connect business needs, analytics and technology to make information more useful, decisions clearer and processes more efficient.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#experience">
                Explore my experience <Icon name="arrow"/>
              </a>
              <a className="text-link" href="#contact">Let’s connect <span>↗</span></a>
            </div>
            <div className="hero-meta">
              <span><Icon name="pin"/> Geneva, Switzerland</span>
              <span>FR Native · EN C1</span>
            </div>
          </div>

          <div className="hero-aside">
            <div className="monogram-card">
              <img src="/profil.jpeg" alt="Dario Dantoni" className="profile-picture"/>
            </div>
            <div className="floating-stat">
              <strong>€1B+</strong>
              <span>EMEA commercial<br/>performance scope</span>
            </div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line"/>
          </div>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-grid">
            <span className="section-kicker">01 / PROFILE</span>
            <p>
              Analytical thinking, practical execution and cross-functional collaboration — <strong>from raw data to business decisions.</strong>
            </p>
          </div>
        </section>

        <section className="section-wrap content-section" id="about">
          <div className="section-heading">
            <div>
              <span className="section-kicker">02 / ABOUT</span>
              <h2>Business-minded.<br/><em>Data-driven.</em></h2>
            </div>
            <p className="section-summary">
              My work sits at the intersection of business performance, data analysis and technology. I enjoy turning complex information into clear reporting, improving processes and working with teams to solve practical problems.
            </p>
          </div>

          <div className="metric-grid">
            <div className="metric"><strong>75<span>%</span></strong><p>Less recurring reporting time through automation at Ralph Lauren.</p></div>
            <div className="metric"><strong>90<span>%</span></strong><p>Less monthly reporting preparation time at VisilabGroup.</p></div>
            <div className="metric"><strong>10<span>pp</span></strong><p>Forecast accuracy improvement in a Python prototype.</p></div>
            <div className="metric"><strong>217</strong><p>Economies covered in my World Bank data project.</p></div>
          </div>

          <p className="fine-print">
            Figures reflect individual projects and reported results. The forecasting improvement was achieved in a prototype, not a production deployment.
          </p>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap content-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">03 / EXPERIENCE</span>
                <h2>Where I’ve<br/><em>made a difference.</em></h2>
              </div>
              <p className="section-summary">
                Experience across commercial planning, customer analytics and supply chain — combining hands-on analysis with process improvement and stakeholder coordination.
              </p>
            </div>

            <div className="timeline">
              {experience.map((job, i) => (
                <article className="job" key={job.company}>
                  <div className="job-index">{String(i + 1).padStart(2, "0")}</div>
                  <div className="job-main">
                    <div className="job-top">
                      <div>
                        <h3>{job.role}</h3>
                        <div className="company">{job.company} <span>·</span> {job.location}</div>
                      </div>
                      <div className="period">{job.period}</div>
                    </div>
                    <div className="job-tag">{job.tag}</div>
                    <ul>
                      {job.points.map((point, j) => <li key={j}>{point}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="skills">
          <div className="section-heading">
            <div>
              <span className="section-kicker">04 / CAPABILITIES</span>
              <h2>Tools for<br/><em>real-world outcomes.</em></h2>
            </div>
            <p className="section-summary">
              A blend of technical tools and business capabilities built through hands-on work in reporting, analytics, automation and cross-functional projects.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map(group => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="chips">
                  {group.items.map(item => <span className="chip" key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap content-section">
            <div className="section-heading">
              <div>
                <span className="section-kicker">05 / SELECTED WORK</span>
                <h2>Curiosity beyond<br/><em>the day job.</em></h2>
              </div>
              <p className="section-summary">
                Personal projects exploring data engineering, forecasting, application development and generative AI.
              </p>
            </div>

            <div className="project-grid">
              {projects.map(project => (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span>{project.number} / PROJECT</span>
                    <span className="project-arrow">↗</span>
                  </div>
                  <div className="project-type">{project.type}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-links">
                    {project.links.map(link => (
                      <a href={link.href} target="_blank" rel="noreferrer" key={link.label}>
                        {link.label} <Icon name="arrow"/>
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap content-section education-section" id="education">
          <div className="section-heading">
            <div>
              <span className="section-kicker">06 / EDUCATION</span>
              <h2>Learning is<br/><em>part of the process.</em></h2>
            </div>
          </div>

          <div className="education-grid">
            <div className="education-item">
              <span className="edu-date">2019 — 2021</span>
              <h3>MSc in Business Analytics</h3>
              <p>University of Geneva</p>
            </div>
            <div className="education-item">
              <span className="edu-date">2016 — 2019</span>
              <h3>BSc in Economics & Management</h3>
              <p>University of Geneva</p>
            </div>
          </div>

          <div className="cert-block">
            <h3>Certifications</h3>
            <div className="cert-list">
              {certifications.map(c => (
                <div className="cert" key={c}><Icon name="check"/>{c}</div>
              ))}
            </div>
          </div>

          <div className="language-row">
            <span>LANGUAGES</span>
            <strong>French <small>Native</small></strong>
            <strong>English <small>C1</small></strong>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="section-kicker">07 / CONTACT</span>
            <h2>Let’s make<br/><em>something meaningful.</em></h2>
            <p>Have a project, an opportunity or simply want to connect? I’d be happy to hear from you.</p>
            <a className="button button-light" href={`mailto:${profile.email}`}>
              Start a conversation <Icon name="arrow"/>
            </a>

            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Icon name="mail"/>{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin"/>LinkedIn <Icon name="arrow"/></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github"/>GitHub <Icon name="arrow"/></a>
              <a href={profile.tableau} target="_blank" rel="noreferrer">Tableau Public <Icon name="arrow"/></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="wordmark" href="#home">DD<span>.</span></a>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);