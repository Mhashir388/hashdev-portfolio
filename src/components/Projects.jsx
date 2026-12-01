import { useState } from 'react'
import { projects } from '../data'
import Reveal from './Reveal'

export default function Projects() {
  const [active, setActive] = useState(0)
  const p = projects[active]
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal as="h2">Projects</Reveal>
        <Reveal className="work">
          <ul className="list">
            {projects.map((item, i) => (
              <li key={item.title}>
                <button type="button" aria-pressed={i === active}
                  onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
                  <strong>{item.title}</strong>
                  <span>{item.kind}</span>
                  <span></span>
                  <span style={{ textAlign: 'right' }}>{item.meta}</span>
                </button>
              </li>
            ))}
          </ul>
          <aside className="panel" style={{ background: p.color }} aria-live="polite">
            <div className="shape" style={{ borderRadius: active % 2 ? '24px' : '50%' }} />
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="tags">{p.tech}</div>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
