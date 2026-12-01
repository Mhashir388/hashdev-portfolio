import { skills, languages, education } from '../data'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap two">
        <div>
          <Reveal as="h2">Skills</Reveal>
          <ul className="chips">
            {skills.map((s, i) => <Reveal as="li" key={s} delay={i * 60}>{s}</Reveal>)}
          </ul>
          <Reveal as="h2" style={{ marginTop: 40 }}>Languages</Reveal>
          <ul className="chips">
            {languages.map((l) => <Reveal as="li" key={l}>{l}</Reveal>)}
          </ul>
        </div>
        <div className="edu">
          <Reveal as="h2">Education</Reveal>
          {education.map((e) => (
            <Reveal key={e.title}>
              <h3>{e.title}</h3>
              <p>{e.place} · {e.period}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
