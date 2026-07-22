import { Link } from 'react-router-dom'
import { site } from '../data/site'

const updatedAt = '22 de julio de 2026'

export function TerminosPage() {
  return (
    <div className="page">
      <header className="page-hero">
        <h1>Términos y condiciones</h1>
        <p>
          Condiciones básicas de uso del sitio web y de las solicitudes de
          cotización de {site.name}.
        </p>
      </header>

      <article className="story legal">
        <p className="legal__meta">Última actualización: {updatedAt}</p>

        <section className="story__block">
          <h2>1. Aceptación</h2>
          <p>
            Al acceder y usar este sitio web, usted acepta estos términos y
            condiciones. Si no está de acuerdo, le pedimos no utilizar el sitio
            ni el formulario de contacto.
          </p>
        </section>

        <section className="story__block">
          <h2>2. Identificación del prestador</h2>
          <p>
            Este sitio es operado por <strong>{site.owner.name}</strong>, taller
            industrial ubicado en {site.location.address}. Contacto:{' '}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> ·{' '}
            <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>.
          </p>
        </section>

        <section className="story__block">
          <h2>3. Objeto del sitio</h2>
          <p>
            El sitio tiene carácter informativo y comercial: presenta trabajos
            del taller, datos de ubicación y un canal para solicitar
            cotizaciones. No constituye por sí solo un contrato de prestación de
            servicios.
          </p>
        </section>

        <section className="story__block">
          <h2>4. Cotizaciones y servicios</h2>
          <p>
            Las solicitudes enviadas por el formulario, WhatsApp, correo o
            teléfono son consultas. Una cotización solo se considera válida
            cuando el taller la confirma de forma expresa (precio, plazos,
            material y alcance del trabajo).
          </p>
          <p>
            Los tiempos de entrega, materiales y precios pueden variar según la
            complejidad de la pieza, disponibilidad de insumos y carga de
            trabajo del taller.
          </p>
        </section>

        <section className="story__block">
          <h2>5. Contenidos e imágenes</h2>
          <p>
            Los textos, el diseño del sitio, el logo y las fotografías del
            catálogo son de {site.name}. Las fotos del catálogo corresponden a
            trabajos propios del taller; algunas pueden haberse editado
            digitalmente (por ejemplo, para limpiar o unificar el fondo) sin
            alterar la naturaleza del trabajo mostrado.
          </p>
          <p>
            Queda prohibida la reproducción, distribución o uso comercial de
            esas imágenes y contenidos sin autorización previa y por escrito.
          </p>
        </section>

        <section className="story__block">
          <h2>6. Uso adecuado</h2>
          <p>El usuario se compromete a:</p>
          <ul>
            <li>Proporcionar información veraz en las solicitudes de contacto</li>
            <li>No usar el sitio para fines ilícitos o abusivos</li>
            <li>
              No intentar vulnerar la seguridad o el funcionamiento del sitio
            </li>
          </ul>
        </section>

        <section className="story__block">
          <h2>7. Limitación de responsabilidad</h2>
          <p>
            El taller procura mantener la información del sitio actualizada y
            correcta, pero no garantiza que todos los contenidos estén libres de
            errores u omisiones. Las imágenes del catálogo son de referencia de
            trabajos realizados y no constituyen oferta vinculante de producto
            en stock.
          </p>
          <p>
            El sitio puede contener enlaces a servicios de terceros (por
            ejemplo, Google Maps o WhatsApp). El uso de esos servicios se rige
            por sus propias condiciones.
          </p>
        </section>

        <section className="story__block">
          <h2>8. Datos personales</h2>
          <p>
            El tratamiento de datos personales recolectados a través del sitio
            se describe en la{' '}
            <Link to="/politica-de-datos">
              Política de tratamiento de datos personales
            </Link>
            , conforme a la Ley 1581 de 2012.
          </p>
        </section>

        <section className="story__block">
          <h2>9. Legislación aplicable</h2>
          <p>
            Estos términos se interpretan de acuerdo con las leyes de la
            República de Colombia. Para cualquier controversia relacionada con
            el uso del sitio, se preferirá en primer lugar un arreglo directo
            entre las partes.
          </p>
        </section>

        <section className="story__block">
          <h2>10. Contacto</h2>
          <p>
            Para dudas sobre estos términos, escriba a{' '}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> o
            visite la página de <Link to="/contacto">Contacto</Link>.
          </p>
        </section>
      </article>
    </div>
  )
}
