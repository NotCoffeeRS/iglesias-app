import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import CuentaMenu from './CuentaMenu'
import Hojas from './Hojas'
import Icono from './Icono'
import Logo from './Logo'
import { SECCIONES_MENU, type EntradaMenu } from './tipos'
import { useMenuVisible } from './useMenuVisible'

interface Props {
  menu: EntradaMenu[]
}

const FONDO_LATERAL = 'bg-[linear-gradient(175deg,var(--c-lateral-1),var(--c-lateral-2))]'

function clasesEnlace({ isActive }: { isActive: boolean }) {
  return [
    'flex items-center gap-3 rounded-full px-4 py-2.5 text-[1.0625rem] transition-colors',
    isActive
      ? 'bg-lateral-activo font-semibold text-lateral-activo-texto shadow-sm'
      : 'text-lateral-texto hover:bg-lateral-hover',
  ].join(' ')
}

/** Marca del menú lateral: logo completo (con su versión para fondo oscuro) y el nombre del Presbiterio. */
function MarcaLateral() {
  return (
    <Link to="/" className="flex flex-col items-center gap-1 text-center">
      <Logo tipo="completo" oscuro alt="Tessia" className="h-28 w-auto" />
      <span className="text-sm leading-snug text-lateral-suave">Presbiterio de la 3ra IAFCJ</span>
    </Link>
  )
}

/** Marca compacta del encabezado en celular. */
function MarcaEncabezado() {
  return (
    <Link to="/" className="flex items-center gap-3 leading-tight text-lateral-texto">
      <Logo tipo="simbolo" oscuro className="h-9 w-auto shrink-0" />
      <span>
        <Logo tipo="letras" oscuro alt="Tessia" className="h-5 w-auto" />
        <span className="block text-xs text-lateral-suave">Presbiterio de la 3ra IAFCJ</span>
      </span>
    </Link>
  )
}

function fechaDeHoy(): string {
  const texto = new Date().toLocaleDateString('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'America/Merida',
  })
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

/** Estructura común: encabezado, menú (cajón en celular, barra lateral en computadora) y contenido. */
export default function Layout({ menu: menuCompleto }: Props) {
  const menu = useMenuVisible(menuCompleto)
  const ubicacion = useLocation()
  // Las secciones se pueden plegar. Mientras la persona no toque una, se abre sola la que
  // contiene la pantalla donde está.
  const [abiertas, setAbiertas] = useState<Record<string, boolean>>({})
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)

  return (
    <div className="min-h-dvh md:flex">
      {/* Encabezado en celular */}
      <header
        className={`${FONDO_LATERAL} sticky top-0 z-30 flex h-16 items-center gap-3 px-4 text-lateral-texto shadow-md md:hidden`}
      >
        <button
          type="button"
          onClick={() => setAbierto(true)}
          aria-label="Abrir menú"
          aria-expanded={abierto}
          className="-ml-2 rounded-xl p-2 text-lateral-texto hover:bg-lateral-hover"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h10" />
          </svg>
        </button>
        <MarcaEncabezado />
      </header>

      {/* Velo del cajón en celular */}
      {abierto && (
        <div className="fixed inset-0 z-40 bg-velo md:hidden" onClick={cerrar} aria-hidden="true" />
      )}

      {/* Menú: cajón deslizable en celular, barra fija en computadora */}
      <aside
        className={[
          FONDO_LATERAL,
          'fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col overflow-y-auto text-lateral-texto transition-transform duration-200',
          'md:sticky md:top-0 md:z-auto md:h-dvh md:w-72 md:shrink-0 md:translate-x-0 md:shadow-none',
          abierto ? 'translate-x-0 shadow-2xl' : '-translate-x-full',
        ].join(' ')}
      >
        <Hojas
          variante="abajo"
          className="pointer-events-none absolute right-0 bottom-44 h-56 w-auto -scale-x-100 text-lateral-activo opacity-25"
        />

        <div className="relative flex items-start justify-between px-5 pt-6 pb-4">
          <div className="flex-1">
            <MarcaLateral />
          </div>
          <button
            type="button"
            onClick={cerrar}
            aria-label="Cerrar menú"
            className="-mr-2 rounded-xl p-2 text-lateral-texto hover:bg-lateral-hover md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label="Menú principal" className="relative flex flex-col gap-1 px-4 pb-6">
          <NavLink to="/" end className={clasesEnlace} onClick={cerrar}>
            <Icono nombre="inicio" />
            Inicio
          </NavLink>
          {SECCIONES_MENU.map(({ clave, titulo }) => {
            const entradas = menu.filter((e) => e.seccion === clave)
            if (entradas.length === 0) return null
            const abierta =
              abiertas[clave] ??
              entradas.some(
                (e) => ubicacion.pathname === e.ruta || ubicacion.pathname.startsWith(e.ruta + '/'),
              )
            return (
              <div key={clave} className="mt-2 border-t border-lateral-borde pt-2">
                <button
                  type="button"
                  aria-expanded={abierta}
                  aria-controls={`seccion-${clave}`}
                  onClick={() => setAbiertas((a) => ({ ...a, [clave]: !abierta }))}
                  className="flex w-full items-center justify-between rounded-full px-4 py-2 text-left text-sm font-bold tracking-wider text-lateral-suave uppercase transition-colors hover:bg-lateral-hover"
                >
                  {titulo}
                  <Icono
                    nombre="flecha"
                    className={'h-4 w-4 transition-transform ' + (abierta ? 'rotate-180' : '')}
                  />
                </button>
                {abierta && (
                  <div id={`seccion-${clave}`} className="mt-1 flex flex-col gap-1">
                    {entradas.map((entrada) => (
                      <NavLink
                        key={entrada.ruta}
                        to={entrada.ruta}
                        className={clasesEnlace}
                        onClick={cerrar}
                      >
                        {entrada.icono && <Icono nombre={entrada.icono} />}
                        {entrada.etiqueta}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
          {menu
            .filter((e) => !e.seccion)
            .map((entrada) => (
              <NavLink
                key={entrada.ruta}
                to={entrada.ruta}
                className={clasesEnlace}
                onClick={cerrar}
              >
                {entrada.icono && <Icono nombre={entrada.icono} />}
                {entrada.etiqueta}
              </NavLink>
            ))}
        </nav>
        <CuentaMenu alNavegar={cerrar} enLateral />
      </aside>

      <main className="relative min-w-0 flex-1 overflow-hidden px-4 py-6 md:px-10 md:py-8">
        <Hojas
          variante="alta"
          className="pointer-events-none absolute top-0 right-0 h-96 w-auto -scale-y-100 text-primario opacity-20"
        />
        <Hojas
          variante="abajo"
          className="pointer-events-none absolute bottom-0 left-0 hidden h-72 w-auto text-primario opacity-20 md:block"
        />
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-5 hidden items-center gap-2.5 text-texto-suave md:flex">
            <Icono nombre="eventos" className="h-6 w-6" />
            {fechaDeHoy()}
          </p>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
