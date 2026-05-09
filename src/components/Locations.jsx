import { locations } from '../data/site.js'
import './Locations.css'

export default function Locations() {
  return (
    <section id="ubicaciones" className="locations">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Ubicaciones</span>
          <h2>Dos consultas en Puente Alto</h2>
          <p className="muted">
            Atendemos en dos direcciones para que escojas la que te quede más cómoda.
            Revisa los horarios de cada consulta y agenda tu hora.
          </p>
        </div>

        <div className="locations__grid">
          {locations.map(loc => (
            <article key={loc.id} className="card location">
              <div className="location__map">
                <iframe
                  title={`Mapa ${loc.name}`}
                  src={loc.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="location__body">
                <h3>{loc.name}</h3>
                <p className="location__address">
                  <PinIcon /> {loc.address}
                </p>

                <div className="location__schedule">
                  <h4>Horarios de atención</h4>
                  <ul>
                    {loc.schedule.map(s => (
                      <li key={s.day}>
                        <span>{s.day}</span>
                        <strong>{s.hours}</strong>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="location__actions">
                  <a
                    className="btn btn-secondary"
                    href={loc.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Cómo llegar
                  </a>
                  <a className="btn btn-primary" href="#agendar">
                    Agendar aquí
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" stroke="var(--brand-700)" strokeWidth="2"/>
      <circle cx="12" cy="9" r="2.5" fill="var(--brand-700)"/>
    </svg>
  )
}
