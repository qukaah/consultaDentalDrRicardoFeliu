import { site, locations } from '../data/site.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__brand">
            <strong>{site.brand}</strong>
            <em>{site.tagline}</em>
          </div>
          <p className="footer__about">
            Más de 30 años cuidando la salud bucal de las familias de Puente Alto.
          </p>
          <div className="footer__socials">
            <a
              className="footer__social"
              aria-label="WhatsApp"
              href={`https://wa.me/${site.whatsappNumber}`}
              target="_blank" rel="noopener noreferrer"
            >
              <WhatsAppIcon/>
            </a>
            <a
              className="footer__social"
              aria-label="Instagram"
              href={site.instagram}
              target="_blank" rel="noopener noreferrer"
            >
              <InstagramIcon/>
            </a>
            <a
              className="footer__social"
              aria-label="Email"
              href={`mailto:${site.email}`}
            >
              <MailIcon/>
            </a>
          </div>
        </div>

        <div>
          <h4>Consultas</h4>
          <ul className="footer__list">
            {locations.map(l => (
              <li key={l.id}>
                <strong>{l.name}</strong>
                <span>{l.address}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contacto</h4>
          <ul className="footer__list footer__contact">
            <li>
              <a
                href={`https://wa.me/${site.whatsappNumber}`}
                target="_blank" rel="noopener noreferrer"
              >
                WhatsApp · {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Síguenos en Instagram
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4>Navegación</h4>
          <ul className="footer__list footer__contact">
            <li><a href="#sobre">Sobre el Dr. Feliú</a></li>
            <li><a href="#servicios">Servicios</a></li>
            <li><a href="#ubicaciones">Ubicaciones</a></li>
            <li><a href="#agendar">Agendar hora</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-row">
          <span>© {year} {site.brand}. Todos los derechos reservados.</span>
          <span>Hecho con cuidado para nuestros pacientes en Puente Alto.</span>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.555-5.338 11.891-11.893 11.891a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.043zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="M3 7l9 7 9-7"/>
    </svg>
  )
}
