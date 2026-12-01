import logoLight from '..//assets/hashdev-logo.png'
import logoDark from '..//assets//hashdev-logo-dark-bg.png'

const links = [['projects', 'Projects'], ['experience', 'Experience'], ['skills', 'Skills'], ['contact', 'Contact']]

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <nav aria-label="Main">
           <a className="logo" href="#top" aria-label="HashDev home">
            <picture>
              <source srcSet={logoDark} media="(prefers-color-scheme: dark)" />
              <img src={logoLight} alt="HashDev" />
            </picture>
          </a>
          <ul>
            {links.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
