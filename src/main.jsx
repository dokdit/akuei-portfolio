import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Code2, Database,
  Layers3, Activity, Menu, ExternalLink
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Akuei Minyang",
  title: "Software Developer",
  location: "Canada",
  email: "akueiminyang@gmail.com", 
  github: "https://github.com/dokdit", 
  linkedin: "https://www.linkedin.com/in/akuei-minyang/",
};

const projects = [
  {
    number: "01",
    name: "FinTrack",
    type: "Full-stack web application",
    image: "/images/fintrack-dashboard.png",
    
    description:
      "A personal finance management application built with Flask and SQLite, allowing users to track expenses, manage monthly budgets, and monitor spending through an interactive dashboard.",
    stack: [
      "Python",
      "Flask",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
      "Chart.js",
    ],
    highlights: [
      "Implemented expense creation, editing, deletion, and categorization",
      "Developed monthly budget management with spending progress tracking",
      "Built an interactive dashboard with financial summaries and spending charts",
      "Designed database operations using SQLite and parameterized SQL queries",
    ],
    link: "https://github.com/dokdit/fintrack",
    linkLabel: "View source code",
    icon: <Database size={22} />,
  },
  {
  number: "02",
  name: "Application Monitoring System",
  type: "DevOps / Site Reliability Engineering",
  image: "/images/monitoring-dashboard.png",

  description:
    "A containerized application monitoring solution designed to collect application metrics, visualize system performance, and detect service issues using an integrated monitoring stack.",
  stack: [
    "Python",
    "Flask",
    "Docker",
    "Prometheus",
    "Grafana",
  ],
  highlights: [
    "Containerized a Flask application using Docker",
    "Configured Prometheus to collect application performance metrics",
    "Built Grafana dashboards to visualize application health and performance",
    "Implemented alerting rules to identify elevated application error rates",
  ],
  link: "https://github.com/dokdit/application-monitoring-system",
  linkLabel: "View source code",
  icon: <Activity size={22} />,
  },
  {
    number: "03",
    name: "AutoCart",
    type: "Robotics & engineering project",
    description:
      "An autonomous mobile robot project combining robotics software, sensor data, and mapping concepts.",
    stack: ["C++", "ROS", "Gazebo", "RPLIDAR", "Hector SLAM"],
    highlights: [
      "Integrated robot simulation and sensor components",
      "Worked with mapping and localization workflows",
      "Explored software and hardware system integration",
    ],
    link: "https://github.com/autocart-capstone/autocart",
    linkLabel: "View source code",
    icon: <Code2 size={22} />,
  },
];

const skillGroups = [
  { title: "Languages", icon: <Code2 size={18} />, items: ["Python", "JavaScript", "C", "C++", "SQL", "HTML", "CSS"] },
  { title: "Frameworks & tools", icon: <Layers3 size={18} />, items: ["Flask", "React", "Node.js", "Git", "Docker", "VS Code"] },
  { title: "Systems & platforms", icon: <Activity size={18} />, items: ["SQLite", "Prometheus", "Grafana", "Linux", "Networking", "ROS"] },
];

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Akuei home">
          <span className="brand-mark">A</span>
          <span>AKUEI<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a className="nav-contact" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <a className="mobile-contact" href="#contact"><Mail size={18} /></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> OPEN TO SOFTWARE OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I'M {profile.name.toUpperCase()}</p>
            <h1>Building useful software.<br /><span>Solving real problems.</span></h1>
            <p className="hero-description">
              I'm a Communication Engineering graduate from Carleton University,
              focused on software development, backend systems, and application monitoring.
              I enjoy turning ideas into practical, working applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#contact">Get in touch <Mail size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <span><span className="location-dot" /> Based in {profile.location}</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Decorative software development graphic">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-core">
              <span className="core-bracket">&lt;</span>
              <Code2 size={62} strokeWidth={1.25} />
              <span className="core-bracket">/&gt;</span>
            </div>
            <div className="floating-card card-top"><span className="mini-icon"><Activity size={15} /></span><span><b>Build</b><small>Measure & improve</small></span></div>
            <div className="floating-card card-bottom"><span className="mini-icon green"><Database size={15} /></span><span><b>Develop</b><small>Learn by building</small></span></div>
            <div className="visual-caption">ENGINEERING MINDSET <span>×</span> SOFTWARE</div>
          </div>
          <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-kicker">01 / ABOUT</div>
          <div className="about-grid">
            <div>
              <h2>Curious by nature.<br /><span>Practical by design.</span></h2>
            </div>
            <div className="about-text">
              <p>
                My background in Communication Engineering gave me a foundation in
                programming, networking, and systems thinking. I'm now focused on
                growing as a software developer through hands-on projects and continuous learning.
              </p>
              <p>
                I enjoy understanding how systems work end to end — from writing
                application logic and working with databases to running services
                and monitoring their behaviour.
              </p>
              <div className="education-line">
                <span className="education-icon">↗</span>
                <span><b>Carleton University</b><small>B.Eng. Communication Engineering · 2026</small></span>
              </div>
            </div>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap">
            <div className="section-heading">
              <div><div className="section-kicker">02 / SELECTED WORK</div><h2>Projects in practice<span>.</span></h2></div>
              <p>A selection of projects where I've applied software, systems, and engineering concepts.</p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">

                    {project.image && (
                      <div className="project-image-wrap">
                        <img
                          src={project.image}
                          alt={`${project.name} application screenshot`}
                          className="project-image"
                        />
                      </div>
                    )}

                    <div className="project-type">{project.type}</div>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-highlights">
                      {project.highlights.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                  <div className="project-side">
                    <div className="project-icon">{project.icon}</div>
                    <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                      {project.linkLabel} <ExternalLink size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="project-note">Project descriptions are summaries. Repository links should be updated to your actual public GitHub repositories before publishing.</p>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-kicker">03 / TOOLKIT</div>
          <div className="section-heading">
            <div><h2>Tools I work with<span>.</span></h2></div>
            <p>Technologies I've used in coursework, professional experience, and personal projects. My strongest current focus is Python-based application development.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-title">{group.icon}<h3>{group.title}</h3></div>
                <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <div className="section-kicker">04 / EXPERIENCE</div>
            <h2>Where I've applied my skills<span>.</span></h2>
            <div className="experience-item">
              <div className="experience-date">JAN 2025 — SEP 2025</div>
              <div>
                <h3>Network Software Engineer Intern</h3>
                <p className="experience-company">Carleton University · Ottawa, ON</p>
                <p>
                    Contributed to research on energy-efficient network traffic
                    routing, exploring Software-Defined Networking (SDN) and
                    Segment Routing over IPv6 (SRv6). Worked on network
                    software and routing concepts to support more efficient
                    traffic management.
                  </p>
                <div className="tag-list"><span>Python</span><span>Networking</span><span>SDN</span><span>SRv6</span></div>
              </div>
            </div>
            <div className="experience-item">
              <div className="experience-date">NOV 2023 — APR 2024</div>
              <div>
                <h3>Embedded Software Engineering Intern</h3>
                <p className="experience-company">Carleton Mobile Wireless Labs · Ottawa, ON</p>
                <p>
                  Contributed to indoor localization research involving
                  signal analysis, time-of-arrival measurements, and
                  software development for a robotics-based experimental
                  setup. Worked with C, C++, and MATLAB to support
                  system analysis and hardware-software integration.
                </p>
                <div className="tag-list"><span>C</span><span>C++</span><span>MATLAB</span><span>Raspberry Pi Pico</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-kicker">05 / CONTACT</div>
            <h2>Have a project or opportunity<br />in mind<span>?</span></h2>
            <p>I'm interested in junior software development opportunities and projects where I can keep learning, contribute, and grow.</p>
            <a className="button button-primary contact-button" href={`mailto:${profile.email}`}>Send me an email <ArrowUpRight size={17} /></a>
            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#home"><span className="brand-mark">A</span><span>AKUEI<span className="brand-dot">.</span></span></a>
          <span>© {new Date().getFullYear()} {profile.name}. Built with React.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
