import { Link } from 'react-router-dom'
import { site } from '../data/site'

export function HistoriaPage() {
  return (
    <div className="page">
      <header className="page-hero">
        <h1>¿Quiénes somos?</h1>
        <p>
        La historia de un taller construido alrededor del torno, el acero inoxidable y
        la confianza de nuestros clientes. Fabricamos piezas que duran, pero también mantenemos
        y reparamos lo que ya existe
        </p>
      </header>

      <article className="story">
        <section className="story__block">
          <h2>Un oficio aprendido con las manos</h2>
          <p>
            {site.owner.name} nace de alguien que le dedicó casi toda su vida al
            metal. Más de {site.owner.experienceYears} años de experiencia no son
            un eslogan de vitrina: son turnos midiendo con calibrador, ajustando
            tolerancias, soldando y volviendo a medir hasta que la pieza encaja
            sin forzarla.
          </p>
          <p>
            Este no es un taller que repara autos. Es un espacio industrial donde
            el torno es el corazón del trabajo y el acero inoxidable se maneja
            todos los días, no como material especial sino como rutina.
          </p>
          <p>
            No solo se fabrican piezas desde cero. También se diagnostican
            fallas, se ajustan mecanismos que ya no calzan, se recuperan piezas
            que otros darían por perdidas, y se les da mantenimiento a máquinas
            que necesitan seguir funcionando sin parar la producción.
          </p>
        </section>

        <section className="story__block">
          <h2>Local y maquinaria</h2>
          <p>
            El taller creció alrededor del torno, y con el tiempo se sumó más
            maquinaria para cortar, soldar, rectificar y terminar piezas. No se
            compró equipo por lucir: se eligió para resolver pedidos reales,
            desde un eje a medida hasta un repuesto que ya no aparece en el
            mercado.
          </p>
          <p>
            El local está armado para recibir trabajo de distinto tamaño, con
            espacio de carga y un flujo claro: se revisa la pieza, se cotiza con
            criterio, se fabrica o se repara, y se entrega lista para montar.
          </p>
        </section>

        <section className="story__block">
          <h2>Arreglos varios, criterio propio</h2>
          <p>
            Fabricar desde cero es solo una parte del oficio. Aquí también se
            atienden arreglos que nadie quiere asumir: ejes golpeados, asientos
            ovalados, mecanismos que perdieron ajuste, y piezas de equipos viejos
            que hay que adaptar sin perder resistencia.
          </p>
          <p>
            El criterio es el mismo en cada trabajo: medir bien, no improvisar
            con parches frágiles, y devolver una pieza que vuelva a trabajar con
            seguridad, como si saliera nueva del banco.
          </p>
        </section>

        <section className="story__block story__block--close">
          <h2>Seguimos en el oficio</h2>
          <p>
            Hoy {site.name} sigue siendo un emprendimiento cercano: se habla
            claro, se cotiza con base en material y horas de máquina, y se
            entrega trabajo que se puede tocar y medir. Si traes un plano, una
            muestra o una pieza rota, aquí hay oficio para ayudarte.
          </p>
          <Link to="/contacto" className="btn btn--primary">
            Hablar con el taller
          </Link>
        </section>
      </article>
    </div>
  )
}
