import {
  profile, hackathon, about, experience, projects, teamProjects,
  technicalSkills, softSkills, beyond, stats,
} from './data.js'
import cvPhoto from './assets/cv bilde.png'

// Small inline icons, so no icon library is needed.
const paths = {
  github: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
  linkedin: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  mail: 'M4 4h16v16H4zM22 6l-10 7L2 6',
  star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z',
}
const Icon = ({ name }) => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
)

const Label = ({ children }) => <p className="label"><span className="dot" />{children}</p>

const Section = ({ id, label, title, children }) => (
  <section id={id} className="wrap sec">
    <Label>{label}</Label>
    <h2>{title}</h2>
    {children}
  </section>
)

const Tags = ({ tags }) => (
  <ul className="tags">{tags.split(', ').map((t) => <li key={t}>{t}</li>)}</ul>
)

const CodeLink = ({ href }) => (
  <a className="btn" href={href} target="_blank" rel="noopener"><Icon name="github" /> VIEW CODE</a>
)

function FeaturedProject({ p }) {
  return (
    <article className="card featured">
      <div>
        <p className="pixel small pink">★ MAIN QUEST · FEATURED</p>
        <h3 className="display">{p.title}</h3>
        <p className="muted">{p.text}</p>
        {p.mine && <p className="mine">{p.mine}</p>}
      </div>
      <div className="featured-side">
        <p className="pixel tiny muted">EQUIPPED</p>
        <Tags tags={p.tags} />
        {p.link && <CodeLink href={p.link} />}
      </div>
    </article>
  )
}

function ProjectRow({ p, n }) {
  return (
    <li className="row">
      <span className="pixel pink">{String(n).padStart(2, '0')}</span>
      <div>
        <h3>{p.title}</h3>
        <p className="muted">{p.text}</p>
        {p.mine && <p>{p.mine}</p>}
        <Tags tags={p.tags} />
      </div>
      {p.link ? <CodeLink href={p.link} /> : <span className="pixel tiny muted">PRIVATE</span>}
    </li>
  )
}

export default function App() {
  return (
    <>
      <header className="header">
        <div className="wrap bar">
          <a href="#top" className="pixel brand">SARA<span className="pink">.M</span></a>
          <nav aria-label="Main">
            <a href="#about">ABOUT</a>
            <a href="#experience" className="hide-sm">EXPERIENCE</a>
            <a href="#projects">PROJECTS</a>
            <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub"><Icon name="github" /></a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="wrap hero">
          <div>
            <p className="pixel small lavender">FINAL-YEAR CS STUDENT · OSLO, NO</p>
            <h1>Sara<br />Mohammedi</h1>
            <p className="muted lead">{profile.lead}</p>
            <div className="buttons">
              <a href="#projects" className="btn primary">SEE MY PROJECTS</a>
              <a href={profile.github} target="_blank" rel="noopener" className="btn"><Icon name="github" /> GITHUB</a>
              <a href="#contact" className="btn">CONTACT</a>
            </div>
          </div>

          <aside className="card player">
            <p className="pixel tiny muted">PLAYER 01</p>
            <div className="avatar">
              <img src={cvPhoto} alt="Sara Mohammedi" />
            </div>
            <p><span className="pixel tiny muted">CLASS </span>Developer · Pilates instructor</p>
            <dl className="stats">
              {stats.map((s) => (
                <div key={s.k}>
                  <dt className="pixel tiny muted" title={s.label}>{s.k}</dt>
                  <dd>
                    <span className="bar-cells" aria-hidden="true">
                      {Array.from({ length: 10 }, (_, i) => <span key={i} className={i < s.v ? 'on' : ''} />)}
                    </span>
                    <span className="muted stat-label">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="pixel tiny muted">INSERT COIN <span className="blink pink">▮</span></p>
          </aside>
        </section>

        <section className="wrap">
          <div className="card hover achievement">
            <div className="badge"><Icon name="star" /></div>
            <div>
              <p className="pixel tiny lavender">ACHIEVEMENT UNLOCKED</p>
              <h2 className="h-small">{hackathon.title}</h2>
              <p className="pixel tiny muted">{hackathon.event}</p>
            </div>
            <p className="muted">{hackathon.text}</p>
          </div>
        </section>

        <Section id="about" label="01 · CHARACTER" title="About me">
          <div className="grid-2">
            <div className="card pad">
              <h3 className="pixel small cyan">PROFESSIONAL</h3>
              {about.professional.map((t) => <p key={t} className="muted">{t}</p>)}
            </div>
            <div className="card pad">
              <h3 className="pixel small lavender">PERSONAL</h3>
              {about.personal.map((t) => <p key={t} className="muted">{t}</p>)}
            </div>
          </div>
          <ul className="chips" aria-label="Outside of code">
            {beyond.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </Section>

        <Section id="experience" label="02 · QUEST LOG" title="Experience">
          <div className="grid-3">
            {Object.entries(experience).map(([group, items]) => (
              <div key={group} className="card pad">
                <h3 className="pixel small cyan">{group.toUpperCase()}</h3>
                <ol className="timeline">
                  {items.map((e) => {
                    const active = e.when.includes('now')
                    return (
                      <li key={e.role + e.org} className={active ? 'active' : ''}>
                        <p className="strong">{e.role}</p>
                        {e.org && <p className="muted">{e.org}</p>}
                        {e.when && (
                          <p className="pixel tiny muted">
                            {e.when.toUpperCase()} {active && <span className="pink">· ACTIVE</span>}
                          </p>
                        )}
                      </li>
                    )
                  })}
                </ol>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" label="03 · MISSIONS" title="Projects">
          <FeaturedProject p={projects[0]} />
          <ol className="rows">
            {projects.slice(1).map((p, i) => <ProjectRow key={p.title} p={p} n={i + 2} />)}
          </ol>
          <h3 className="pixel small cyan sub">CO-OP MISSIONS · TEAM PROJECTS</h3>
          <ol className="rows">
            {teamProjects.map((p, i) => <ProjectRow key={p.title} p={p} n={i + 1} />)}
          </ol>
          <p className="muted">
            <strong className="fg">Under construction:</strong> more side projects are on the way.
            Follow along on my <a href={profile.github} target="_blank" rel="noopener">GitHub</a>.
          </p>
        </Section>

        <Section id="skills" label="04 · SKILL TREE" title="Skills">
          <h3 className="pixel small cyan">TECHNICAL SKILLS</h3>
          <dl className="card skills">
            {Object.entries(technicalSkills).map(([k, v]) => (
              <div key={k}>
                <dt className="pixel tiny muted">{k.toUpperCase()}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <h3 className="pixel small cyan sub">SOFT SKILLS</h3>
          <ul className="soft">
            {softSkills.map((s) => <li key={s} className="card">{s}</li>)}
          </ul>
        </Section>
      </main>

      <footer id="contact" className="footer">
        <div className="wrap sec">
          <Label>05 · CONTACT</Label>
          <h2>Let's talk</h2>
          <p className="muted">Email is the quickest way to reach me.</p>
          <div className="buttons">
            <a href={`mailto:${profile.email}`} className="btn primary"><Icon name="mail" /> {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="btn"><Icon name="linkedin" /> LINKEDIN</a>
            <a href={profile.github} target="_blank" rel="noopener" className="btn"><Icon name="github" /> GITHUB</a>
          </div>
          <p className="pixel tiny muted copy">© 2026 SARA MOHAMMEDI · GAME OVER? NEVER.</p>
        </div>
      </footer>
    </>
  )
}
