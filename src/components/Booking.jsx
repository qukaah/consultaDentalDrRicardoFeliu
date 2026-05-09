import { useMemo, useState } from 'react'
import { site, services, locations, availabilityByDay } from '../data/site.js'
import './Booking.css'

const initialForm = {
  name: '',
  phone: '',
  location: '',
  service: '',
  date: '',
  time: '',
  notes: '',
}

const today = () => new Date().toISOString().split('T')[0]

export default function Booking() {
  const [form, setForm] = useState(initialForm)
  const [touched, setTouched] = useState({})

  // Calcula qué ubicaciones están disponibles para la fecha elegida
  const availableLocations = useMemo(() => {
    if (!form.date) return locations
    const day = new Date(form.date + 'T00:00').getDay()
    const allowedIds = availabilityByDay[day] || []
    return locations.filter(l => allowedIds.includes(l.id))
  }, [form.date])

  // Si la ubicación elegida ya no aplica para la fecha, la limpiamos
  if (form.location && form.date && !availableLocations.find(l => l.id === form.location)) {
    setTimeout(() => setForm(f => ({ ...f, location: '' })), 0)
  }

  const dayLabel = useMemo(() => {
    if (!form.date) return ''
    return new Date(form.date + 'T00:00').toLocaleDateString('es-CL', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    })
  }, [form.date])

  const update = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))
  const blur = (k) => () => setTouched(t => ({ ...t, [k]: true }))

  const errors = {
    name: !form.name.trim() && 'Cuéntanos tu nombre',
    phone: !form.phone.trim() && 'Necesitamos un teléfono de contacto',
    location: !form.location && 'Elige una consulta',
    service: !form.service && 'Selecciona el motivo',
    date: !form.date && 'Elige una fecha',
    time: !form.time && 'Indica una hora preferida',
  }
  const isValid = Object.values(errors).every(e => !e)

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched(Object.fromEntries(Object.keys(form).map(k => [k, true])))
    if (!isValid) return

    const loc = locations.find(l => l.id === form.location)
    const message = [
      `¡Hola Dr. Feliú! 👋 Quisiera agendar una hora de atención.`,
      ``,
      `*Nombre:* ${form.name}`,
      `*Teléfono:* ${form.phone}`,
      `*Consulta:* ${loc?.name} (${loc?.address})`,
      `*Motivo:* ${form.service}`,
      `*Fecha preferida:* ${dayLabel}`,
      `*Hora preferida:* ${form.time}`,
      form.notes && `*Notas:* ${form.notes}`,
      ``,
      `Quedo atento/a a su confirmación. ¡Gracias!`
    ].filter(Boolean).join('\n')

    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const showError = (k) => touched[k] && errors[k]

  return (
    <section id="agendar" className="booking">
      <div className="container booking__grid">
        <aside className="booking__intro">
          <span className="eyebrow">Agendar</span>
          <h2>Reserva tu hora<br/>en menos de 1 minuto</h2>
          <p className="muted">
            Completa el formulario y te llevaremos directo a WhatsApp con tu solicitud lista
            para enviar. El Dr. Feliú o su asistente confirmarán tu hora a la brevedad.
          </p>

          <ul className="booking__perks">
            <li><Dot/> Atención de lunes a sábado en dos consultas</li>
            <li><Dot/> Confirmación rápida vía WhatsApp</li>
            <li><Dot/> Sin formularios complicados ni registro</li>
          </ul>
        </aside>

        <form className="booking__form card" onSubmit={handleSubmit} noValidate>
          <div className="field-row">
            <div className="field">
              <label htmlFor="name">Nombre completo *</label>
              <input
                id="name" type="text" autoComplete="name"
                value={form.name}
                onChange={update('name')} onBlur={blur('name')}
                placeholder="Ej: María Pérez"
              />
              {showError('name') && <small className="field__error">{errors.name}</small>}
            </div>
            <div className="field">
              <label htmlFor="phone">Teléfono *</label>
              <input
                id="phone" type="tel" autoComplete="tel"
                value={form.phone}
                onChange={update('phone')} onBlur={blur('phone')}
                placeholder="+56 9 ..."
              />
              {showError('phone') && <small className="field__error">{errors.phone}</small>}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="date">Fecha preferida *</label>
              <input
                id="date" type="date"
                min={today()}
                value={form.date}
                onChange={update('date')} onBlur={blur('date')}
              />
              {showError('date') && <small className="field__error">{errors.date}</small>}
            </div>
            <div className="field">
              <label htmlFor="time">Hora preferida *</label>
              <input
                id="time" type="time"
                value={form.time}
                onChange={update('time')} onBlur={blur('time')}
              />
              {showError('time') && <small className="field__error">{errors.time}</small>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="location">Consulta *</label>
            <select
              id="location"
              value={form.location}
              onChange={update('location')} onBlur={blur('location')}
              disabled={form.date && availableLocations.length === 0}
            >
              <option value="">
                {form.date && availableLocations.length === 0
                  ? 'No hay atención esa fecha — elige otro día'
                  : 'Selecciona una consulta'}
              </option>
              {availableLocations.map(l => (
                <option key={l.id} value={l.id}>
                  {l.name} — {l.address}
                </option>
              ))}
            </select>
            {form.date && availableLocations.length > 0 && (
              <small className="field__hint">
                Disponible para <strong>{dayLabel}</strong>
              </small>
            )}
            {showError('location') && <small className="field__error">{errors.location}</small>}
          </div>

          <div className="field">
            <label htmlFor="service">Motivo de la consulta *</label>
            <select
              id="service"
              value={form.service}
              onChange={update('service')} onBlur={blur('service')}
            >
              <option value="">Selecciona un motivo</option>
              {services.map(s => (
                <option key={s.title} value={s.title}>{s.title}</option>
              ))}
              <option value="Otro / Primera consulta">Otro / Primera consulta</option>
            </select>
            {showError('service') && <small className="field__error">{errors.service}</small>}
          </div>

          <div className="field">
            <label htmlFor="notes">Notas (opcional)</label>
            <textarea
              id="notes" rows={3}
              value={form.notes}
              onChange={update('notes')}
              placeholder="Cuéntanos brevemente qué te trae a la consulta…"
            />
          </div>

          <button type="submit" className="btn btn-whatsapp booking__submit">
            <WhatsAppIcon/> Enviar solicitud por WhatsApp
          </button>
          <p className="booking__disclaimer muted">
            Al enviar se abrirá WhatsApp con tus datos. Tu hora se confirma cuando respondamos el mensaje.
          </p>
        </form>
      </div>
    </section>
  )
}

function Dot() {
  return <span className="booking__dot" aria-hidden="true"/>
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.555-5.338 11.891-11.893 11.891a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.043zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413z"/>
    </svg>
  )
}
