import { experience } from '../data'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal as="h2">Work experience</Reveal>
        <ul className="tl">
          {experience.map((job) => (
            <Reveal as="li" key={job.role}>
              <h3>{job.role}</h3>
              <p className="meta">{job.company} · {job.period}</p>
              <ul>
                {job.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
