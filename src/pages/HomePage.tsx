import { Link } from 'react-router-dom'
import { products, site, type Product } from '../data/site'

const featured = products.filter((p) => p.featured).slice(0, 4)

export function HomePage() {
  return (
    <>
      <section className="hero" aria-label="Presentación del taller">
        <div
          className="hero__media"
          aria-hidden="true"
          style={{ backgroundImage: `url('${site.heroImage}')` }}
        >
          <div className="hero__grain" />
        </div>
        <div className="hero__content">
          <h1 className="hero__brand reveal">{site.name}</h1>
          <p className="hero__title reveal reveal--delay-1">
            Piezas que resisten el trabajo diario
          </p>
          <p className="hero__lead reveal reveal--delay-2">
            Torno, acero inoxidable,bronce,HD,plasticos,aceros especiales
            y arreglos industriales con más de{' '}
            {site.owner.experienceYears} años de oficio.
          </p>
          <div className="hero__actions reveal reveal--delay-3">
            <Link to="/catalogo" className="btn btn--primary">
              Ver catálogo
            </Link>
            <Link to="/contacto" className="btn btn--ghost">
              Pedir cotización
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="section__head">
          <h2>Trabajos recientes</h2>
          <p>Algunas piezas fabricadas y reparadas en el taller.</p>
        </div>
        <ul className="product-strip">
          {featured.map((product) => (
            <li key={product.id}>
              <FeaturedProduct product={product} />
            </li>
          ))}
        </ul>
        <div className="section__foot">
          <Link to="/catalogo" className="text-link">
            Ver catálogo completo
          </Link>
        </div>
      </section>

      <section className="section story-band">
        <div className="story-band__copy">
          <h2>Oficio de toda una vida</h2>
          <p>
            {site.owner.blurb} El local nació alrededor del torno y de la
            necesidad de resolver piezas en acero inoxidable con precisión y
            sin rodeos.
          </p>
          <Link to="/historia" className="btn btn--primary">
            Conocer la historia
          </Link>
        </div>
        <aside className="story-band__panel" aria-label="Capacidades del taller">
          <p className="story-band__item">
            <span>Torno</span>
            Mecanizado de ejes, bujes y piezas a medida
          </p>
          <p className="story-band__item">
            <span>Acero inoxidable</span>
            Fabricación y soldadura para ambientes exigentes
          </p>
          <p className="story-band__item">
            <span>Arreglos</span>
            Recuperación de componentes y ajustes de maquinaria
          </p>
        </aside>
      </section>

      <section className="section location-band">
        <div className="location-band__copy">
          <h2>Dónde estamos</h2>
          <p className="location-band__address">{site.location.address}</p>
          <p>{site.location.hours}</p>
          <p className="muted">{site.location.mapHint}</p>
          <div className="location-band__actions">
            <a
              href={site.location.mapsLink}
              className="btn btn--ghost"
              target="_blank"
              rel="noreferrer"
            >
              Abrir en Google Maps
            </a>
            <Link to="/contacto" className="btn btn--primary">
              Contactar
            </Link>
          </div>
        </div>
        <div className="map-frame">
          <iframe
            title={`Mapa de ${site.name}`}
            src={site.location.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  )
}

function FeaturedProduct({ product }: { product: Product }) {
  return (
    <article className="product-teaser">
      <div className="product-teaser__media">
        <img src={product.image} alt="" />
      </div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
    </article>
  )
}
