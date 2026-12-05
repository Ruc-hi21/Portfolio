import { education, skills } from '../data.js'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about-story">
        <h2 className="section-title">A little about me</h2>
        <p>
          I’m studying computer science with a focus on AI and machine learning at Polaris School of Technology.
          What I enjoy most is the part of software people don’t see first: schemas that stay fast as the data grows,
          APIs that say exactly what went wrong, and models that can show why they made a call.
        </p>
        <p>
          Most days that means JavaScript on the MERN stack or Python for ML. Most evenings it means a LeetCode or
          CodeChef problem I refuse to give up on, a hackathon prototype, or rebuilding an app I use to see how it works
          underneath.
        </p>

        <h3 className="sub-title">Education</h3>
        <ol className="timeline">
          {education.map((e) => (
            <li key={e.title} className={e.now ? 'is-now' : undefined}>
              <span className="timeline-title">{e.title}</span>
              <span className="timeline-place">{e.place}{e.now ? ', currently studying' : ''}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="about-skills">
        <h3 className="sub-title">What I work with</h3>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group} className="skills-row">
              <dt>{s.group}</dt>
              <dd>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
