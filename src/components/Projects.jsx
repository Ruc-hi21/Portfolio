import { projects } from '../data.js'

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <h2 className="section-title">Things I've made</h2>
      <div className="project-list">
        {projects.map((p) => (
          <article key={p.name} className="project">
            <header className="project-head">
              <h3 className="project-name">{p.name}</h3>
              <p className="project-tagline">{p.tagline}</p>
            </header>
            <div className="project-body">
              <p>{p.description}</p>
              {p.facts && (
                <ul className="project-facts">
                  {p.facts.map((f) => (
                    <li key={f.label}><strong>{f.value}</strong> {f.label}</li>
                  ))}
                </ul>
              )}
              <ul className="project-stack" aria-label="Built with">
                {p.stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <div className="project-links">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                ))}
                {p.note && <span className="project-note">{p.note}</span>}
                {p.credit && <span className="project-note">{p.credit}</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
