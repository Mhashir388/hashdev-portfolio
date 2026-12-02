import { useEffect, useState } from 'react'
import logoLight from '../assets/hashdev-logo.png'
import logoDark from '../assets/hashdev-logo-dark-bg.png'

const links = [['projects', 'Projects'], ['experience', 'Experience'], ['skills', 'Skills'], ['contact', 'Contact']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  // Esc dabane par ya screen bari hone par menu band ho jaye
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    const onResize = () => { if (window.innerWidth > 820) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Menu khula ho to peeche ka page scroll na ho
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={open ? 'menu-open' : ''}>
      <div className="wrap">
        <nav aria-label="Main">
          <a className="logo" href="#top" aria-label="HashDev home" onClick={close}>
            <picture>
              <source srcSet={logoDark} media="(prefers-color-scheme: dark)" />
              <img src={logoLight} alt="HashDev" />
            </picture>
          </a>

          <button
            className="burger"
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>

          <ul id="menu" className={open ? 'open' : ''}>
            {links.map(([id, label], i) => (
              <li key={id} style={{ '--i': i }}>
                <a href={`#${id}`} onClick={close}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={`scrim${open ? ' show' : ''}`} onClick={close} />
    </header>
  )
}