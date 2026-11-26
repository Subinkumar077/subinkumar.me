import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

const links = {
  github: "https://github.com/Subinkumar077",
  linkedin: "https://www.linkedin.com/in/subinkumar07",
  email: "mailto:subinkr07@gmail.com",
  sih: "https://lnkd.in/p/gzjfXinF",
  ecoBreathePost: "https://lnkd.in/p/ghGrP3zr",
  serviceNow: "https://lnkd.in/p/g7CZgb9z",
  cognizant: "https://lnkd.in/p/gPMb6qGt",
  ibm: "https://lnkd.in/p/g_KeR2ry",
}

const projects = [
  {
    number: "01",
    name: "Spring Cloud Microservices Platform",
    category: "Backend · Distributed systems",
    description:
      "A microservices platform built with Spring Cloud. Explore the source or watch the project walkthrough.",
    repository: "https://github.com/Subinkumar077/spring-cloud-microservices-platform",
    video: "ll3YN1xQppg",
    accent: "project-green",
  },
  {
    number: "02",
    name: "EcoBreathe",
    category: "IoT · Sustainability · SIH 2025",
    description:
      "A smart air-purification and monitoring project, built with a team and recognized as an SIH 2025 runner-up.",
    repository: "https://github.com/Subinkumar077/ecobreathe",
    details: links.ecoBreathePost,
    accent: "project-sand",
  },
  {
    number: "03",
    name: "Smart Email Assistant",
    category: "AI · Productivity",
    description:
      "An assistant concept for making everyday email workflows a little smarter. See the project in action.",
    repository: "https://github.com/Subinkumar077/smart-email-assistant",
    video: "ygu-inPuAX0",
    accent: "project-blue",
  },
  {
    number: "04",
    name: "Movie Booking Application",
    category: "Full stack · Entertainment",
    description:
      "A movie discovery and booking experience, presented in a short product walkthrough.",
    repository: "https://github.com/Subinkumar077/movie-booking-application",
    video: "B8ySNtpaGPQ",
    accent: "project-pink",
  },
  {
    number: "05",
    name: "Zerodha Clone",
    category: "Web · Interface study",
    description:
      "A trading-platform interface study. Browse my GitHub profile for the project source and more work.",
    repository: links.github,
    accent: "project-yellow",
  },
]

const credentials = [
  {
    issuer: "ServiceNow · TheSmartBridge · AICTE",
    name: "Virtual Internship Program",
    detail: "Admin fundamentals, flows, ATF, reports & CSA preparation",
    reference: "Certificate ID · SNU2029052",
    link: links.serviceNow,
    mark: "SN",
    tone: "credential-mint",
  },
  {
    issuer: "IBM · Edunet Foundation",
    name: "AI & Cloud Virtual Internship",
    detail: "Hands-on learning in AI tools, cloud platforms & applied projects",
    reference: "Internship experience",
    link: links.ibm,
    mark: "IBM",
    tone: "credential-blue",
  },
]

const milestones = [
  {
    kind: "Hackathon · Runner-up",
    title: "Smart India Hackathon 2025",
    detail: "EcoBreathe placed runner-up. I worked on hardware development and IoT integration.",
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
          </nav>
          <a className="header-contact" href={links.email}>
            Let&apos;s talk <Arrow />
          </a>
        </div>
      </header>

      <section className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="kicker"><span className="status-dot" /> Available for opportunities</p>
          <h1 id="hero-title">
            Thoughtful software.
            <br />
            <span>Built to make a difference.</span>
          </h1>
          <p className="hero-intro">
            I&apos;m Subin Kumar, a developer who enjoys turning complex ideas into useful,
            well-crafted products — from web applications to connected systems.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <span>↓</span></a>
            <ExternalLink href={links.linkedin}>Connect on LinkedIn <Arrow /></ExternalLink>
          </div>
          <div className="hero-meta">
            <span>Full-stack developer</span>
            <span>Based in India · Open to remote</span>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-orbit orbit-one" />
          <div className="portrait-orbit orbit-two" />
          <div className="portrait-frame">
            <Image
              className="portrait"
              src="/images/image.png"
              width={420}
              height={500}
              alt="Portrait of Subin Kumar"
              priority
            />
          </div>
          <div className="portrait-note"><span>✳</span> curious by default</div>
          <div className="portrait-index">01 — 05<br />SELECTED WORK</div>
        </div>
        <a className="scroll-cue" href="#work"><span /> Scroll to explore</a>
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
            <p className="section-caption">Internship and hackathon highlights · certificate scans can be added here.</p>
          </div>
          <div className="section-title-row">
            <h2 id="journey-title">Experiences<br />that move me.</h2>
            <p className="journey-note">A handful of milestones from internships and team challenges.</p>
          </div>

          <div className="credential-grid">
            {credentials.map((credential) => (
              <article className={`credential-card ${credential.tone}`} key={credential.name}>
                <div className="credential-preview">
                  <div className="credential-preview-top"><span>PORTFOLIO PREVIEW</span><span>{credential.mark}</span></div>
                  <div className="credential-seal">✳</div>
                  <p className="credential-preview-title">{credential.name}</p>
                  <p className="credential-preview-issuer">{credential.issuer}</p>
                  <span className="credential-preview-bottom">SUBIN KUMAR <span>✦</span></span>
                </div>
                <div className="credential-info">
                  <p className="eyebrow">Internship</p>
                  <h3>{credential.name}</h3>
                  <p>{credential.detail}</p>
                  <div className="credential-foot">
                    <span>{credential.reference}</span>
                    <ExternalLink href={credential.link}>View details <Arrow /></ExternalLink>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="milestone-list">
            {milestones.map((milestone, index) => (
              <article className="milestone" key={milestone.title}>
                <span className="milestone-index">0{index + 1}</span>
                <div className="milestone-copy">
                  <p className="eyebrow">{milestone.kind}</p>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.detail}</p>
                </div>
                <ExternalLink href={milestone.link}>{milestone.label} <Arrow /></ExternalLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="about" aria-labelledby="about-title">
        <div className="page-width about-inner">
          <div>
            <p className="eyebrow">03 / A little about me</p>
            <h2 id="about-title">Code is the craft.<br /><span>People are the point.</span></h2>
          </div>
          <div className="about-copy">
            <p>
              I like working across the stack, learning new tools, and building things that
              solve real problems. Hackathons have taught me to adapt quickly and work
              closely with a team — especially when an idea needs both software and hardware.
            </p>
            <div className="skills">
              <span>Java</span><span>Spring</span><span>React</span><span>TypeScript</span>
              <span>Node.js</span><span>AI &amp; cloud</span><span>IoT</span>
            </div>
            <div className="about-links">
              <ExternalLink href={links.github}>GitHub <Arrow /></ExternalLink>
              <ExternalLink href={links.linkedin}>LinkedIn <Arrow /></ExternalLink>
              <a href={links.email}>Email me <Arrow /></a>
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
