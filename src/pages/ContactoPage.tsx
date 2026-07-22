import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'

type FormState = {
  name: string
  phone: string
  message: string
}

const initial: FormState = {
  name: '',
  phone: '',
  message: '',
}

function whatsappDigits() {
  return site.contact.whatsapp.replace(/\D/g, '')
}

export function ContactoPage() {
  const [form, setForm] = useState<FormState>(initial)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = [
      `Hola, quiero cotizar un trabajo en ${site.name}.`,
      '',
      `Nombre: ${form.name}`,
      `Teléfono: ${form.phone}`,
      '',
      form.message,
    ].join('\n')

    const url = `https://wa.me/${whatsappDigits()}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="page">
      <header className="page-hero">
        <h1>Contacto</h1>
        <p>
          Cuéntanos qué pieza necesitas fabricar o reparar. Te respondemos por
          WhatsApp o teléfono.
        </p>
      </header>

      <div className="contact-layout">
        <aside className="contact-aside">
          <div>
            <h2>Datos del taller</h2>
            <p>
              <span className="contact-aside__label">Teléfono</span>
              <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
            </p>
            <p>
              <span className="contact-aside__label">Correo</span>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </p>
            <p>
              <span className="contact-aside__label">WhatsApp</span>
              <a
                href={`https://wa.me/${whatsappDigits()}`}
                target="_blank"
                rel="noreferrer"
              >
                Escribir por WhatsApp
              </a>
            </p>
          </div>
          <div>
            <h2>Ubicación</h2>
            <p>{site.location.address}</p>
            <p>{site.location.hours}</p>
            <p className="muted">{site.contact.scheduleNote}</p>
            <a
              href={site.location.mapsLink}
              className="text-link"
              target="_blank"
              rel="noreferrer"
            >
              Ver en Google Maps
            </a>
          </div>
          <div className="map-frame map-frame--aside">
            <iframe
              title={`Mapa de ${site.name}`}
              src={site.location.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </aside>

        <form className="contact-form" onSubmit={onSubmit}>
          <h2>Solicitar cotización</h2>
          <p className="contact-form__hint">
            Al enviar se abre WhatsApp con tu mensaje listo para mandarlo al
            número del taller. No se guarda nada en un servidor.
          </p>
          <label>
            Nombre
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </label>
          <label>
            Teléfono
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
          </label>
          <label>
            ¿Qué necesitas?
            <textarea
              name="message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Material, medidas, si es fabricación o reparación…"
              required
            />
          </label>
          <label className="contact-form__consent">
            <input type="checkbox" name="consent" required />
            <span>
              Autorizo el tratamiento de mis datos personales para atender esta
              cotización, conforme a la{' '}
              <Link to="/politica-de-datos">
                Política de tratamiento de datos personales
              </Link>
              .
            </span>
          </label>
          <button type="submit" className="btn btn--primary">
            Abrir WhatsApp
          </button>
        </form>
      </div>
    </div>
  )
}
