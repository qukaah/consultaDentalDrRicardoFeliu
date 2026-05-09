import { doctor } from '../data/site.js'
import drImage from '../assets/imagenDentista.png'
import './About.css'

export default function About() {
  return (
    <section id="sobre" className="about">
      <div className="container about__grid">
        <div className="about__media">
          <div className="about__photo-wrap">
            <img src={drImage} alt={`Retrato del ${doctor.name}`} className="about__photo" />
            <div className="about__badge">
              <strong>{doctor.yearsExperience}+</strong>
              <span>años de<br/>experiencia</span>
            </div>
          </div>
        </div>

        <div className="about__content">
          <span className="eyebrow">Sobre el dentista</span>
          <h2>{doctor.name}</h2>
          <p className="about__title">{doctor.title}</p>
          <p>{doctor.bio}</p>

          <ul className="about__list">
            {doctor.highlights.map(item => (
              <li key={item}>
                <CheckIcon /> {item}
              </li>
            ))}
          </ul>

          <div className="about__cta">
            <a className="btn btn-primary" href="#agendar">Agendar mi hora</a>
            <a className="btn btn-secondary" href="#servicios">Ver servicios</a>
          </div>
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="var(--brand-100)"/>
      <path d="M8 12.5l2.8 2.8L16.5 9.5" stroke="var(--brand-700)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
