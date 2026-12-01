import { profile } from '../data'
import Reveal from './Reveal'
import WhatsAppIcon from './WhatsAppIcon'

export const waLink = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hello Hashir, I saw your portfolio.')}`

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <Reveal as="h2">Let’s build something together.</Reveal>
        <Reveal className="btns">
          <a className="btn primary" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn wa" href={waLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
            <WhatsAppIcon />WhatsApp
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </Reveal>
        <Reveal as="p" className="info">{profile.email} · {profile.location}</Reveal>
      </div>
    </section>
  )
}
