import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  categoryLabels,
  products,
  site,
  type Product,
  type ProductCategory,
} from '../data/site'

const filters: Array<'todos' | ProductCategory> = [
  'todos',
  'torneado',
  'inox',
  'reparacion',
  'fabricacion',
]

export function CatalogoPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('todos')
  const [selected, setSelected] = useState<Product | null>(null)

  const visible = useMemo(() => {
    if (filter === 'todos') return products
    return products.filter((p) => p.category === filter)
  }, [filter])

  useEffect(() => {
    if (!selected) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('catalog-lightbox-open')
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.classList.remove('catalog-lightbox-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  const whatsappHref = selected
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
        `Hola, me interesa cotizar: ${selected.name}`,
      )}`
    : '#'

  return (
    <div className="page">
      <header className="page-hero">
        <h1>Catálogo</h1>
        <p>
          Piezas fabricadas y trabajos realizados en el taller. Las fotos son
          de referencia; puedes pedir cotización por WhatsApp.
        </p>
      </header>

      <div className="filter-bar" role="tablist" aria-label="Filtrar catálogo">
        {filters.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={filter === key}
            className={filter === key ? 'filter-bar__btn is-active' : 'filter-bar__btn'}
            onClick={() => setFilter(key)}
          >
            {key === 'todos' ? 'Todos' : categoryLabels[key]}
          </button>
        ))}
      </div>

      <ul className="catalog-grid">
        {visible.map((product) => (
          <li key={product.id}>
            <article className="catalog-item">
              <button
                type="button"
                className="catalog-item__media"
                onClick={() => setSelected(product)}
                aria-label={`Ver detalle de ${product.name}`}
              >
                <img src={product.image} alt="" />
                <span className="catalog-item__zoom" aria-hidden="true">
                  Ampliar
                </span>
              </button>
              <div className="catalog-item__body">
                <p className="catalog-item__cat">
                  {categoryLabels[product.category]}
                </p>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {selected
        ? createPortal(
            <div
              className="catalog-lightbox"
              role="dialog"
              aria-modal="true"
              aria-labelledby="catalog-lightbox-title"
            >
              <button
                type="button"
                className="catalog-lightbox__backdrop"
                aria-label="Cerrar detalle"
                onClick={() => setSelected(null)}
              />
              <div className="catalog-lightbox__panel">
                <button
                  type="button"
                  className="catalog-lightbox__close"
                  aria-label="Cerrar"
                  onClick={() => setSelected(null)}
                >
                  ×
                </button>
                <div className="catalog-lightbox__media">
                  <img src={selected.image} alt={selected.name} />
                </div>
                <div className="catalog-lightbox__body">
                  <p className="catalog-item__cat">
                    {categoryLabels[selected.category]}
                  </p>
                  <h2 id="catalog-lightbox-title">{selected.name}</h2>
                  <p>{selected.description}</p>
                  <a
                    className="btn btn--primary"
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Cotizar por WhatsApp
                  </a>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
