import { services } from '../data/site.js'
import './Services.css'

export default function Services() {
  return (
    <section id="servicios" className="services">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Servicios</span>
          <h2>Lo que hacemos por tu sonrisa</h2>
          <p className="muted">
            Tratamientos integrales con tecnología actual y un trato cercano. Si tienes dudas
            sobre algún procedimiento, escríbenos por WhatsApp y te orientamos.
          </p>
        </div>

        <div className="services__grid">
          {services.map(s => (
            <article key={s.title} className="card service">
              <div className="service__icon" aria-hidden="true">{s.icon}</div>
              <h3>{s.title}</h3>
              <p className="muted">{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
