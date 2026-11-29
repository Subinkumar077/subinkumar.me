import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import CopyEmailButton from "./components/CopyEmailButton"
import JourneySection, { type CredentialItem, type MilestoneItem } from "./components/JourneySection"

const EMAIL = "subinkr07@gmail.com"

const links = {
  github: "https://github.com/Subinkumar077",
  linkedin: "https://www.linkedin.com/in/subinkumar07",
  email: `mailto:${EMAIL}`,
  resume: "https://drive.google.com/file/d/1GrDatZMXJWLxCJHC5riFl4Mp9-W7vAa9/view?usp=sharing",
  sih: "https://lnkd.in/p/gzjfXinF",
  ecoBreathePost: "https://lnkd.in/p/ghGrP3zr",
  serviceNow: "https://lnkd.in/p/g7CZgb9z",
  cognizant: "https://lnkd.in/p/gPMb6qGt",
  ibm: "https://lnkd.in/p/g_KeR2ry",
}

const projects = [
  {
    number: "01",
    name: "Spring Boot Microservices Platform",
    category: "Backend · Distributed systems",
    description:
      "Architected a 6-component microservices platform (User, Hotel, Rating) with Netflix Eureka, OpenFeign, Spring Cloud Gateway, OAuth 2.0/OIDC (Okta) JWT security, and Resilience4j circuit breakers — targeting 120 ms latency, 150 req/s throughput, and 0.2% error rate.",
    tags: ["Java 21", "Spring Boot", "Spring Cloud", "OAuth 2.0", "Okta", "PostgreSQL", "MongoDB", "Resilience4j"],
    repository: "https://github.com/Subinkumar077/spring-cloud-microservices-platform",
    video: "ll3YN1xQppg",
    accent: "project-green",
  },
  {
    number: "02",
    name: "EcoBreathe",
    category: "IoT · Sustainability · SIH 2025",
    description:
      "Solar-powered IoT air purifier (ESP32, live AQI dashboard) built with a team of 6. Reached the SIH 2025 national grand finale among 50,000+ teams and cut AQI by 93% in 58 minutes.",
    tags: ["ESP32", "IoT", "Solar", "Live AQI Dashboard"],
    repository: "https://github.com/Subinkumar077/ecobreathe",
    details: links.ecoBreathePost,
    video: "wh5OwXCDl9o",
    accent: "project-sand",
  },
  {
    number: "03",
    name: "Smart Email Assistant",
    category: "AI · Productivity",
    description:
      "An AI-powered assistant for streamlining everyday email workflows with smart reply generation and tone control.",
    tags: ["Java", "Spring Boot", "AI", "REST API"],
    repository: "https://github.com/Subinkumar077/smart-email-assistant",
    video: "ygu-inPuAX0",
    accent: "project-blue",
  },
  {
    number: "04",
    name: "Movie Booking Application",
    category: "Full stack · Entertainment",
    description:
      "A full-stack movie discovery and seat-booking application with showtime selection and booking management.",
    tags: ["Full Stack", "REST API", "Database"],
    repository: "https://github.com/Subinkumar077/movie-booking-application",
    video: "B8ySNtpaGPQ",
    accent: "project-pink",
  },
  {
    number: "05",
    name: "Zerodha Clone",
    category: "Web · Interface study",
    description:
      "A trading-platform interface study recreating core dashboard, watchlist, and order views.",
    tags: ["React", "JavaScript", "CSS"],
    repository: links.github,
    video: "rbR2rZqGqhI",
    accent: "project-yellow",
  },
]

const credentials: CredentialItem[] = [
  {
    kind: "Internship",
    issuer: "ServiceNow · TheSmartBridge · AICTE",
    name: "Virtual Internship Program",
    detail: "ServiceNow admin fundamentals, flows, Automated Test Framework (ATF), reports & CSA exam preparation.",
    reference: "Certificate ID · SNU2029052 · Jul 2026",
    image: "/images/Virtual Internship Program ServiceNow.jpg",
    link: links.serviceNow,
  },
  {
    kind: "Internship",
    issuer: "Cisco Networking Academy · AICTE",
    name: "Cisco AICTE Virtual Internship 2026",
    detail: "Completed the Virtual Internship Program in Artificial Intelligence from June to August 2026.",
    reference: "Student ID · STU681f16995f36b1746867865",
    image: "/images/Cisco AICTE Virtual Internship Program 2026.jpg",
  },
  {
    kind: "Internship",
    issuer: "IBM SkillsBuild · Edunet Foundation · AICTE",
    name: "AI & Cloud Virtual Internship",
    detail: "4-week internship leveraging SkillsBuild & IBM Cloud Platform in Emerging Technologies (AI & Cloud).",
    reference: "Internship ID · INTERNSHIP_1748937226683eaa0a58abc · Jun–Jul 2024",
    image: "/images/AI & Cloud Virtual Internship IBM.jpg",
    link: links.ibm,
  },
  {
    kind: "Certification · 98%",
    issuer: "Wipro TalentNext · Digital Skills Readiness",
    name: "Java Full Stack",
    detail: "Completed the TalentNext course on Java Full Stack during July to October 2026 with a 98% score.",
    reference: "Cert ID · TNext-SE-2026-J_261331066",
    image: "/images/Java Full Stack Wipro.png",
  },
]

const milestones: MilestoneItem[] = [
  {
    kind: "Hackathon · Grand Finalist & Runner-up",
    title: "Smart India Hackathon 2025",
    detail:
      "Reached the national grand finale among 50,000+ teams; with a team of 6, built EcoBreathe (ESP32, live AQI dashboard) that cut AQI by 93% in 58 minutes.",
    image: "/images/Smart India Hackathon 2025.jpg",
    link: links.sih,
    label: "Read the story",
  },
  {
    kind: "Hackathon · Round 2",
    title: "Cognizant Technoverse 2026",
    detail: "Our team advanced from the shortlisted first round to present our AI Builder Challenge solution.",
    link: links.cognizant,
    label: "View participation",
  },
]

const skillGroups = [
  {
    label: "Languages & Core CS",
    items: ["Java", "JavaScript (React)", "SQL", "DSA", "OOP", "Operating Systems", "Computer Networks"],
  },
  {
    label: "Backend & Databases",
    items: ["Spring Boot", "Spring Cloud", "Apache Kafka", "Resilience4j", "PostgreSQL", "MongoDB"],
  },
  {
    label: "Security",
    items: ["Spring Security", "OAuth 2.0 / OIDC", "JWT", "Keycloak", "Okta"],
  },
  {
    label: "Tools & DevOps",
    items: ["Docker", "Kubernetes", "Prometheus", "Grafana", "Git / GitHub", "Postman", "JMeter"],
  },
]

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="header-inner">
          <Link className="wordmark" href="/" aria-label="Subin Kumar home">
            SK<span>.</span>
          </Link>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#journey">Journey</a>
            <a href="#about">About</a>
            <ExternalLink href={links.resume}>Resume <Arrow /></ExternalLink>
          </nav>
          <a className="header-contact" href={links.email}>
            Let&apos;s talk <Arrow />
          </a>
        </div>
      </header>

      <section className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="kicker">
            <span className="status-dot" /> Open to SWE &amp; Java Backend roles
          </p>
          <h1 id="hero-title">
            Subin Kumar
            <br />
            <span>Java Backend &amp; Full-Stack Developer.</span>
          </h1>
          <p className="hero-intro">
            Computer Science undergraduate building secure, fault-tolerant microservices with{" "}
            <strong>Java 21</strong>, <strong>Spring Boot</strong>, and <strong>Spring Cloud</strong>{" "}
            — alongside modern <strong>React</strong> web apps and IoT systems.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-outline" href={links.resume} target="_blank" rel="noreferrer">
              View Resume <Arrow />
            </a>
            <div className="hero-social-links">
              <ExternalLink href={links.github}>GitHub <Arrow /></ExternalLink>
              <ExternalLink href={links.linkedin}>LinkedIn <Arrow /></ExternalLink>
            </div>
          </div>

          <div className="hero-stats" aria-label="Highlights">
            <div className="hero-stat">
              <strong>SIH 2025</strong>
              <span>Grand Finalist &amp; Runner-up</span>
            </div>
            <div className="hero-stat">
              <strong>4+</strong>
              <span>Internships &amp; Certifications</span>
            </div>
            <div className="hero-stat">
              <strong>2027 Batch</strong>
              <span>B.Tech CSE · LNCT Bhopal</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-glow" aria-hidden="true" />
          <Image
            className="hero-robot"
            src="/images/subin-robot.png"
            width={675}
            height={1000}
            alt="A friendly robot wearing a teal hoodie"
            priority
          />
          <span className="hero-visual-label"></span>
        </div>

        <aside className="hero-tech-panel" aria-label="Technical profile summary">
          <div className="hero-tech-heading">
            <span className="hero-spec-title">subin.profile</span>
            <span className="hero-tech-location">
              <span className="hero-spec-live" aria-hidden="true" />
              Bhopal, India · Open to remote &amp; relocation
            </span>
          </div>
          <div className="hero-tech-grid">
            <div className="hero-tech-item">
              <span className="hero-spec-key">Core Stack</span>
              <span className="hero-spec-val">Java 21 · Spring Boot · Spring Cloud</span>
            </div>
            <div className="hero-tech-item">
              <span className="hero-spec-key">Security</span>
              <span className="hero-spec-val">OAuth 2.0 / OIDC · JWT · Okta · Keycloak</span>
            </div>
            <div className="hero-tech-item">
              <span className="hero-spec-key">Data &amp; Events</span>
              <span className="hero-spec-val">PostgreSQL · MongoDB · Apache Kafka</span>
            </div>
            <div className="hero-tech-item">
              <span className="hero-spec-key">Infra &amp; Ops</span>
              <span className="hero-spec-val">Docker · Kubernetes · Prometheus · Grafana</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="work-section section-pad" id="work" aria-labelledby="work-title">
        <div className="page-width">
          <div className="section-topline">
            <p className="eyebrow">01 / Selected work</p>
            <p className="section-caption">A few things I&apos;ve been building.</p>
          </div>
          <div className="section-title-row">
            <h2 id="work-title">Projects with<br />purpose.</h2>
            <ExternalLink href={links.github}>More on GitHub <Arrow /></ExternalLink>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.accent}`} key={project.number}>
                {project.video ? (
                  <div className="video-preview">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${project.video}`}
                      title={`${project.name} video preview`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="project-art" aria-hidden="true">
                    <span className="art-sun" />
                    <span className="art-line art-line-one" />
                    <span className="art-line art-line-two" />
                    <span className="art-label">{project.name} / project preview</span>
                  </div>
                )}
                <div className="project-info">
                  <div className="project-number">{project.number}<span>{project.category}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <ExternalLink href={project.repository}>
                      {project.repository === links.github ? "Browse GitHub" : "Source code"} <Arrow />
                    </ExternalLink>
                    {project.details && <ExternalLink href={project.details}>Project details <Arrow /></ExternalLink>}
                    {project.video && <a href={`https://www.youtube.com/watch?v=${project.video}`} target="_blank" rel="noreferrer">Watch on YouTube <Arrow /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="journey-section section-pad" id="journey" aria-labelledby="journey-title">
        <div className="page-width">
          <div className="section-topline">
            <p className="eyebrow">02 / Journey so far</p>
            <p className="section-caption">Internships, certifications, and hackathon highlights.</p>
          </div>
          <div className="section-title-row">
            <h2 id="journey-title">Experiences<br />that move me.</h2>
            <p className="journey-note">Verified internships, certifications, and milestones from team challenges.</p>
          </div>

          <JourneySection credentials={credentials} milestones={milestones} />
        </div>
      </section>

      <section className="about-section section-pad" id="about" aria-labelledby="about-title">
        <div className="page-width about-inner">
          <div>
            <p className="eyebrow">03 / Background &amp; skills</p>
            <h2 id="about-title">Code is the craft.<br /><span>People are the point.</span></h2>
            <div className="education-card">
              <p className="eyebrow">Education</p>
              <h3>Lakshmi Narain College of Technology, Bhopal</h3>
              <p>B.Tech. in Computer Science &amp; Engineering · Oct 2023 – Jul 2027</p>

            </div>
          </div>
          <div className="about-copy">
            <p>
              I focus on building reliable, fault-tolerant Java backends with Spring Boot and
              Spring Cloud, while staying comfortable across the stack with React and TypeScript.
              Hackathons have taught me to ship under pressure — especially when an idea bridges
              software and hardware.
            </p>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.label}>
                  <p className="skill-group-label">{group.label}</p>
                  <div className="skills">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="about-links">
              <ExternalLink href={links.resume}>Resume (PDF) <Arrow /></ExternalLink>
              <ExternalLink href={links.github}>GitHub <Arrow /></ExternalLink>
              <ExternalLink href={links.linkedin}>LinkedIn <Arrow /></ExternalLink>
              <a href={links.email}>Email me <Arrow /></a>
              <CopyEmailButton email={EMAIL} />
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <div>
            <p className="eyebrow">Have a good one in mind?</p>
            <a className="footer-cta" href={links.email}>Let&apos;s make it real. <Arrow /></a>
          </div>
          <div className="footer-bottom">
            <Link className="wordmark" href="/">SK<span>.</span></Link>
            <p>Designed &amp; built by Subin Kumar · © {new Date().getFullYear()}</p>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
