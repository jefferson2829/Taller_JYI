import { Link } from 'react-router-dom'
import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <p className="site-footer__brand">{site.name}</p>
          <p className="site-footer__tag">{site.tagline}</p>
        </div>
        <div>
          <p className="site-footer__label">Horario</p>
          <p>{site.location.hours}</p>
        </div>
        <div>
          <p className="site-footer__label">Contacto</p>
          <p>
            <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
          </p>
          <p>
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </p>
        </div>
        <div className="site-footer__cta">
          <Link to="/contacto" className="btn btn--ghost">
            Cotizar un trabajo
          </Link>
        </div>
      </div>
      <div className="site-footer__legal">
        <Link to="/politica-de-datos">Política de datos</Link>
        <Link to="/terminos">Términos y condiciones</Link>
      </div>
      <p className="site-footer__copy">
        © {new Date().getFullYear()} {site.name}. Trabajo industrial con oficio.
      </p>
    </footer>
  )
}
