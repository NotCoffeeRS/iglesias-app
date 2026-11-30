import { Link } from 'react-router-dom'
import fotoIglesia from '../assets/iglesia.jpg'
import Hojas from './Hojas'
import Icono from './Icono'
import LogoIafcj from './LogoIafcj'
import { SECCIONES_MENU, type EntradaMenu } from './tipos'
import { useMenuVisible } from './useMenuVisible'

const FONDO_BEIGE = 'bg-[linear-gradient(135deg,var(--c-tarjeta-beige-1),var(--c-tarjeta-beige-2))]'
const FONDO_AZUL = 'bg-[linear-gradient(135deg,var(--c-tarjeta-azul-1),var(--c-tarjeta-azul-2))]'

/** Adorno de las tarjetas: círculos y una hoja suaves en la esquina, para darles relieve. */
function Adorno({ azul }: { azul: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      <span className="absolute -top-12 -right-10 h-36 w-36 rounded-full bg-dorado/10" />
      <span className="absolute top-6 -right-4 h-16 w-16 rounded-full bg-dorado/10" />
      <Hojas
        variante="abajo"
        className={`absolute right-0 -bottom-2 h-32 w-auto -scale-x-100 ${azul ? 'text-primario opacity-20' : 'text-dorado opacity-30'}`}
      />
    </span>
  )
}

/** Botón circular con una flecha, al final de cada tarjeta. */
function Flecha() {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-superficie text-texto shadow-sm transition-transform group-hover:translate-x-0.5">
      <Icono nombre="derecha" className="h-5 w-5" />
    </span>
  )
}

/** Tarjeta horizontal de la columna derecha del bloque de bienvenida. */
function TarjetaLateral({ acceso, azul }: { acceso: EntradaMenu; azul: boolean }) {
  return (
    <Link
      to={acceso.ruta}
      className={`${azul ? FONDO_AZUL : FONDO_BEIGE} group relative flex flex-col items-start gap-3 overflow-hidden rounded-3xl rounded-tr-[3rem] p-5 shadow-lg shadow-primario/10 ring-1 ring-borde/70 transition hover:-translate-y-1 hover:shadow-xl xl:flex-row xl:items-center xl:gap-4`}
    >
      <Adorno azul={azul} />
      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-dorado-suave text-dorado shadow-inner ring-4 ring-superficie/60">
        {acceso.icono && <Icono nombre={acceso.icono} className="h-7 w-7" />}
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block font-titulo text-2xl leading-tight font-bold">
          {acceso.etiqueta}
        </span>
        <span className="block text-sm leading-snug text-texto-suave">{acceso.descripcion}</span>
      </span>
      <span className="relative self-end xl:self-auto">
        <Flecha />
      </span>
    </Link>
  )
}

/** Tarjeta vertical de los accesos de cada sección. */
function TarjetaAcceso({ acceso, azul }: { acceso: EntradaMenu; azul: boolean }) {
  return (
    <Link
      to={acceso.ruta}
      className={`${azul ? FONDO_AZUL : FONDO_BEIGE} group relative flex h-full min-h-48 flex-col justify-between gap-4 overflow-hidden rounded-3xl rounded-tr-[3.5rem] p-5 shadow-lg shadow-primario/10 ring-1 ring-borde/70 transition hover:-translate-y-1 hover:shadow-xl`}
    >
      <Adorno azul={azul} />
      <span
        className={`relative grid h-14 w-14 place-items-center rounded-full shadow-inner ring-4 ring-superficie/60 ${azul ? 'bg-superficie/70 text-primario' : 'bg-dorado-suave text-dorado'}`}
      >
        {acceso.icono && <Icono nombre={acceso.icono} className="h-8 w-8" />}
      </span>
      <span className="relative flex items-end justify-between gap-3">
        <span>
          <span className="block font-titulo text-2xl leading-tight font-bold">
            {acceso.etiqueta}
          </span>
          <span className="mt-0.5 block text-sm leading-snug text-texto-suave">
            {acceso.descripcion}
          </span>
        </span>
        <Flecha />
      </span>
    </Link>
  )
}

/** Pantalla por defecto de `/`: bienvenida y tarjetas de cada sección del menú. */
export default function Inicio({ menu }: { menu: EntradaMenu[] }) {
  const visibles = useMenuVisible(menu)
  const accesos = visibles.filter((e) => e.descripcion)
  const secciones = SECCIONES_MENU.map((s) => ({
    ...s,
    accesos: accesos.filter((e) => e.seccion === s.clave),
  })).filter((s) => s.accesos.length > 0)

  if (secciones.length === 0) {
    return (
      <section>
        <h1 className="text-4xl font-bold">Bienvenido a Tessia</h1>
        <p className="mt-6 max-w-prose rounded-3xl border border-borde bg-superficie p-6 text-texto-suave">
          Aquí aparecerán los accesos a cada módulo (miembros, asistencia, ingresos, gastos…)
          conforme se vayan agregando.
        </p>
      </section>
    )
  }

  const [primera, ...demas] = secciones
  const [destacado, ...lateral] = primera.accesos

  return (
    <section>
      {/* Bienvenida */}
      <div className={`grid gap-5 ${lateral.length > 0 ? 'xl:grid-cols-[1fr_21rem]' : ''}`}>
        <div
          className={`${FONDO_BEIGE} relative flex flex-col overflow-hidden rounded-[2rem] shadow-md ring-1 ring-borde/70 md:flex-row`}
        >
          <div className="relative z-10 flex flex-1 flex-col justify-center gap-4 p-7 md:p-10">
            <h1 className="font-titulo">
              <span className="block text-3xl font-medium italic md:text-4xl">Bienvenido a</span>
              <span className="block text-6xl font-bold text-primario italic md:text-7xl">
                Tessia
              </span>
            </h1>
            <p className="max-w-xs text-lg text-texto-suave">Unidos en la fe, creciendo juntos</p>
            <Link
              to={destacado.ruta}
              className="group mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-primario px-6 py-3 font-semibold text-sobre-primario shadow-sm transition-colors hover:bg-primario-hover"
            >
              Ver {destacado.etiqueta.toLowerCase()}
              <Icono
                nombre="derecha"
                className="h-5 w-5 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <div className="relative h-52 md:h-auto md:w-[46%]">
            <img
              src={fotoIglesia}
              alt="Iglesia de madera blanca con un alto campanario"
              className="absolute inset-0 h-full w-full object-cover object-[68%_60%] md:rounded-l-[3rem]"
            />
          </div>
        </div>

        {lateral.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            {lateral.map((a, i) => (
              <TarjetaLateral key={a.ruta} acceso={a} azul={i === 1} />
            ))}
          </div>
        )}
      </div>

      {/* Las demás secciones */}
      {demas.map(({ clave, titulo, accesos: lista }) => (
        <div key={clave} className="mt-10">
          <div className="flex items-center gap-3">
            <Icono nombre="hoja" className="h-7 w-7 text-rama" />
            <h2 className="font-titulo text-3xl font-semibold italic">{titulo}</h2>
            <span className="h-px flex-1 bg-borde" aria-hidden="true" />
          </div>
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lista.map((a, i) => (
              <li key={a.ruta}>
                <TarjetaAcceso acceso={a} azul={i % 4 === 2} />
              </li>
            ))}
          </ul>
        </div>
      ))}

      <footer className="mt-12 flex flex-col items-center gap-2 border-t border-borde pt-6 text-center">
        <LogoIafcj className="h-20 w-auto" />
        <p className="text-sm text-texto-suave">Presbiterio de la 3ra IAFCJ</p>
      </footer>
    </section>
  )
}
