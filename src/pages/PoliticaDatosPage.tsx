import { Link } from 'react-router-dom'
import { site } from '../data/site'

const updatedAt = '22 de julio de 2026'

export function PoliticaDatosPage() {
  return (
    <div className="page">
      <header className="page-hero">
        <h1>Política de tratamiento de datos personales</h1>
        <p>
          Información sobre el tratamiento de datos personales conforme a la Ley
          1581 de 2012 y el Decreto 1377 de 2013 de la República de Colombia.
        </p>
      </header>

      <article className="story legal">
        <p className="legal__meta">Última actualización: {updatedAt}</p>

        <section className="story__block">
          <h2>1. Responsable del tratamiento</h2>
          <p>
            El responsable del tratamiento de los datos personales es{' '}
            <strong>{site.owner.name}</strong>, con domicilio en{' '}
            {site.location.address}.
          </p>
          <p>
            Contacto para ejercer derechos de habeas data:{' '}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> ·{' '}
            <a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a> ·{' '}
            WhatsApp{' '}
            <a
              href={`https://wa.me/${site.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              {site.contact.phone}
            </a>
            .
          </p>
        </section>

        <section className="story__block">
          <h2>2. Datos que se recolectan</h2>
          <p>
            A través del formulario de contacto de este sitio web se solicitan:
          </p>
          <ul>
            <li>Nombre</li>
            <li>Número de teléfono</li>
            <li>Mensaje o descripción de la solicitud de cotización</li>
          </ul>
          <p>
            Estos datos se usan para armar un mensaje que el usuario envía por
            WhatsApp al taller. <strong>No se almacenan en un servidor propio</strong>{' '}
            de {site.name}: no hay base de datos ni backend que conserve la
            información del formulario.
          </p>
        </section>

        <section className="story__block">
          <h2>3. Finalidad del tratamiento</h2>
          <p>Los datos se tratan únicamente para:</p>
          <ul>
            <li>Atender solicitudes de cotización, información o contacto</li>
            <li>Comunicarse con el interesado sobre el servicio solicitado</li>
            <li>
              Gestionar la relación comercial derivada de una cotización o
              encargo de trabajo
            </li>
          </ul>
          <p>
            No se utilizan para publicidad masiva, cesión comercial a terceros
            ajenos al servicio, ni para fines distintos a los aquí indicados.
          </p>
        </section>

        <section className="story__block">
          <h2>4. Tratamiento y terceros</h2>
          <p>
            Al enviar el formulario, el navegador abre WhatsApp (servicio de
            Meta Platforms) con el mensaje precargado. A partir de ese momento,
            el tratamiento de la conversación se rige también por las políticas
            de WhatsApp / Meta.
          </p>
          <p>
            Si el usuario escribe por correo, teléfono o WhatsApp de forma
            directa, esos canales también pueden conservar el historial de la
            comunicación según las herramientas utilizadas.
          </p>
        </section>

        <section className="story__block">
          <h2>5. Autorización</h2>
          <p>
            Al usar el formulario de contacto y enviar la solicitud, el usuario
            autoriza de manera previa, expresa e informada el tratamiento de sus
            datos personales para las finalidades descritas en esta política,
            de acuerdo con la Ley 1581 de 2012.
          </p>
        </section>

        <section className="story__block">
          <h2>6. Derechos del titular</h2>
          <p>
            El titular de los datos puede, en cualquier momento, ejercer sus
            derechos de conocer, actualizar, rectificar y suprimir la
            información, así como revocar la autorización, conforme al artículo
            8 de la Ley 1581 de 2012.
          </p>
          <p>
            Para ejercerlos, puede escribir a{' '}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> o
            comunicarse a los canales indicados en el numeral 1, identificándose
            y describiendo la solicitud.
          </p>
        </section>

        <section className="story__block">
          <h2>7. Seguridad</h2>
          <p>
            Dado que el sitio no almacena los datos del formulario en servidor
            propio, el riesgo de retención indebida en esta web se reduce. Aun
            así, se recomienda no incluir en el mensaje información sensible
            innecesaria (documentos de identidad, datos bancarios, etc.).
          </p>
        </section>

        <section className="story__block">
          <h2>8. Vigencia y cambios</h2>
          <p>
            Esta política rige desde su fecha de publicación y podrá
            actualizarse cuando cambien las prácticas del sitio o la normativa
            aplicable. La versión vigente será la publicada en esta página.
          </p>
          <p>
            Consulta también los{' '}
            <Link to="/terminos">Términos y condiciones</Link> del sitio.
          </p>
        </section>
      </article>
    </div>
  )
}
