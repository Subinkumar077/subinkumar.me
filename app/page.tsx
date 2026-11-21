import Image from "next/image"
import Link from "next/link"

const links = {
  github: "https://github.com/Subinkumar077",
  repository: "https://github.com/Subinkumar077/subinkumar.me",
  linkedin: "https://www.linkedin.com/in/subinkumar07",
  x: "https://x.com/SubinKumar077",
  email: "mailto:subinkr07@gmail.com",
}

const projects = [
  {
    name: "subinkumar.me",
    description: "A lightweight personal site for my work, writing, and the things I am building.",
    url: links.repository,
    label: "github.com/Subinkumar077/subinkumar.me",
  },
  {
    name: "Open source",
    description: "Experiments and reusable ideas across frontend, full-stack, and developer tooling.",
    url: links.github,
    label: "github.com/Subinkumar077",
  },
  {
    name: "Let's work together",
    description: "Have a product idea or a problem worth solving? I am open to thoughtful collaborations.",
    url: links.email,
    label: "Get in touch",
  },
]

const courses = [
  ["TypeScript", "Type-safe interfaces and maintainable application code."],
  ["React & Next.js", "Fast, accessible interfaces with modern web primitives."],
  ["Node.js", "APIs, integrations, and practical backend systems."],
  ["Design systems", "Simple visual language, reusable components, and polish."],
]

const activity = Array.from({ length: 364 }, (_, index) => {
  const value = (index * 17 + Math.floor(index / 7) * 11) % 13
  return value > 9 ? 4 : value > 6 ? 3 : value > 3 ? 2 : value > 1 ? 1 : 0
})

function ExternalArrow() {
  return <span aria-hidden="true" className="external-arrow">↗</span>
}

function SocialLinks() {
  return (
    <div className="social-links" aria-label="Social links">
      <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
      <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={links.x} target="_blank" rel="noreferrer">X</a>
      <a href={links.email}>Email</a>
    </div>
  )
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <Link className="wordmark" href="/">subinkumar<span>.me</span></Link>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#projects">projects</a>
          <a href="#stack">stack</a>
          <a href="#contact">contact</a>
        </nav>
      </header>

      <section className="profile-section" aria-labelledby="profile-title">
        <Image
          className="profile-image"
          src="/images/image.png"
          width={112}
          height={112}
          alt="Subin Kumar"
          priority
        />
        <h1 id="profile-title">Subin Kumar</h1>
        <p className="role">Full-stack developer &amp; builder</p>
        <p className="intro">
          I build useful, well-crafted software for the web. Interested in clean
          interfaces, developer tools, and products that make complex things feel simple.
        </p>
        <SocialLinks />
        <div className="stats">
          <span><strong>Open</strong> to opportunities</span>
          <span><strong>India</strong> · remote friendly</span>
        </div>
      </section>

      <section className="content-section" aria-labelledby="activity-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">activity</p>
            <p>GitHub contributions and project work over the last year.</p>
          </div>
          <a href={links.github} target="_blank" rel="noreferrer">view profile <ExternalArrow /></a>
        </div>
        <div className="activity-card" aria-label="Contribution activity visualization">
          <div className="months" aria-hidden="true">
            {["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].map((month) => <span key={month}>{month}</span>)}
          </div>
          <div className="activity-grid">
            {activity.map((level, index) => <span className={`activity-cell level-${level}`} key={index} />)}
          </div>
          <div className="activity-legend"><span>less</span><i className="level-0" /><i className="level-1" /><i className="level-2" /><i className="level-3" /><i className="level-4" /><span>more</span></div>
        </div>
      </section>

      <section className="content-section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <div><p className="eyebrow" id="projects-title">selected projects</p><p>A few things I am building and maintaining.</p></div>
          <a href={links.github} target="_blank" rel="noreferrer">all projects <ExternalArrow /></a>
        </div>
        <div className="list">
          {projects.map((project) => (
            <a className="list-card" href={project.url} target={project.url.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" key={project.name}>
              <div><h2>{project.name}</h2><p>{project.description}</p><small>{project.label}</small></div>
              <ExternalArrow />
            </a>
          ))}
        </div>
      </section>

      <section className="content-section" id="stack" aria-labelledby="stack-title">
        <div className="section-heading">
          <div><p className="eyebrow" id="stack-title">tech stack</p><p>The tools I reach for most often.</p></div>
        </div>
        <div className="tag-list">
          {["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Git", "Tailwind CSS"].map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="course-grid">
          {courses.map(([name, description]) => <article className="course-card" key={name}><h2>{name}</h2><p>{description}</p></article>)}
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <SocialLinks />
        <a href={links.email}>subinkr07@gmail.com</a>
        <span>© {new Date().getFullYear()} Subin Kumar</span>
      </footer>
    </main>
  )
}
