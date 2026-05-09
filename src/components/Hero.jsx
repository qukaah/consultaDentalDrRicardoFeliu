import { site } from '../data/site.js'
import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__blob hero__blob--1"/>
        <div className="hero__blob hero__blob--2"/>
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <span className="eyebrow">Consulta dental · Puente Alto</span>
          <h1>
            Tu sonrisa, en <span className="hero__highlight">manos expertas</span>.
          </h1>
          <p className="hero__lede">
            Más de 30 años cuidando la salud bucal de las familias de Puente Alto.
            Atención cercana, moderna y enfocada en tu comodidad — en dos consultas
            cómodamente ubicadas.
          </p>

          <div className="hero__actions">
            <a className="btn btn-primary" href="#agendar">
              Agendar mi hora
            </a>
            <a className="btn btn-secondary" href="#sobre">
              Conoce al Dr. Feliú
            </a>
          </div>

          <ul className="hero__stats">
            <li>
              <strong>30+</strong>
              <span>años de experiencia</span>
            </li>
            <li>
              <strong>2</strong>
              <span>consultas en Puente Alto</span>
            </li>
            <li>
              <strong>U. de Chile</strong>
              <span>formación profesional</span>
            </li>
          </ul>
        </div>

        <aside className="hero__card">
          <div className="hero__card-head">
            <span className="hero__pulse" aria-hidden="true"/>
            <span>Atención disponible esta semana</span>
          </div>
          <h3>Reserva por WhatsApp</h3>
          <p className="muted">
            Respondemos rápido y te confirmamos tu hora en pocos minutos.
          </p>
          <a
            className="btn btn-whatsapp hero__card-cta"
            href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Hola Dr. Feliú, me gustaría agendar una hora.')}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon /> Escribir por WhatsApp
          </a>
          <div className="hero__card-divider"><span>o</span></div>
          <a className="btn btn-secondary hero__card-cta" href="#agendar">
            Completar formulario
          </a>
        </aside>
      </div>
    </section>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.555-5.338 11.891-11.893 11.891a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.043zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z"/>
    </svg>
  )
}
