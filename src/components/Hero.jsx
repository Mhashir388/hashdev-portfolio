import { profile } from '../data'
import photo from '../assets/profile.jpg'
import Typewriter from './Typewriter'

export default function Hero() {
  return (
    <div className="wrap hero">
      <div>
        <h1>{profile.name}</h1>
        <h4 className="moto" aria-label={profile.moto}>
          <Typewriter text={profile.moto} />
        </h4>
        <p className="lead">{profile.intro}</p>
        <div className="btns">
          <a className="btn primary" href="#contact">Hire me</a>
          <a className="btn" href="#projects">View projects</a>
        </div>
      </div>
      <div className="photo">
        <img src={photo} alt={`Portrait of ${profile.name} in a grey blazer`} />
      </div>
    </div>
  )
}
