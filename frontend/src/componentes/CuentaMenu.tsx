import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { cerrarSesion } from '../api/auth'
import { textoCargoEIglesia, useCuenta } from '../paginas/auth/cuenta'
import Hojas from './Hojas'
import Icono from './Icono'

/**
 * Cerrar sesión pide confirmación: no se cierra con un solo toque.
 * `enLateral` lo dibuja para el menú azul (píldora clara con letras rojas).
 */
export function BotonCerrarSesion({
  alCerrar,
  enLateral = false,
}: {
  alCerrar?: () => void
  enLateral?: boolean
}) {
  const navegar = useNavigate()
  const [confirmando, setConfirmando] = useState(false)

  function cerrar() {
    cerrarSesion()
    alCerrar?.()
    navegar('/login', { replace: true })
  }

  if (!confirmando) {
    return (
      <button
        type="button"
        onClick={() => setConfirmando(true)}
        className={
          enLateral
            ? 'flex w-full items-center justify-center gap-2 rounded-full bg-lateral-activo px-4 py-2.5 font-semibold text-peligro transition-colors hover:bg-peligro-fondo'
            : 'flex w-full items-center justify-center gap-2 rounded-full border border-borde px-4 py-2.5 font-semibold text-peligro transition-colors hover:bg-peligro-fondo'
        }
      >
        <Icono nombre="salir" className="h-5 w-5" />
        Cerrar sesión
      </button>
    )
  }

  return (
    <div
      role="alertdialog"
      aria-label="Confirmar cierre de sesión"
      onKeyDown={(e) => e.key === 'Escape' && setConfirmando(false)}
      className="rounded-2xl border border-peligro/40 bg-peligro-fondo p-3"
    >
      <p className="text-center text-sm font-semibold text-peligro">¿Cerrar sesión?</p>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          autoFocus
          onClick={() => setConfirmando(false)}
          className="flex-1 rounded-full border border-borde bg-superficie px-3 py-2 text-sm font-semibold text-texto transition-colors hover:bg-resalte"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={cerrar}
          className="flex-1 rounded-full bg-primario px-3 py-2 text-sm font-semibold text-sobre-primario hover:bg-primario-hover"
        >
          Sí, cerrar
        </button>
      </div>
    </div>
  )
}

/** Bloque al pie del menú: con qué cuenta se está, acceso al perfil y cerrar sesión. */
export default function CuentaMenu({
  alNavegar,
  enLateral = false,
}: {
  alNavegar?: () => void
  enLateral?: boolean
}) {
  const cuenta = useCuenta()
  const nombre = cuenta?.yo.nombre_completo ?? ''
  const inicial = nombre.trim().charAt(0).toUpperCase()

  return (
    <section
      aria-label="Mi cuenta"
      className={
        enLateral
          ? 'relative mt-auto border-t border-lateral-borde px-4 py-4'
          : 'mt-auto border-t border-borde px-3 py-4'
      }
    >
      {enLateral && (
        <Hojas
          variante="abajo"
          className="pointer-events-none absolute right-0 bottom-full h-56 w-auto -scale-x-100 text-lateral-activo opacity-25"
        />
      )}
      
      <Link
        to="/perfil"
        onClick={alNavegar}
        className={
          enLateral
            ? 'flex items-center gap-3 rounded-full px-2 py-2 text-lateral-texto transition-colors hover:bg-lateral-hover'
            : 'flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-resalte'
        }
      >
        <span
          aria-hidden="true"
          className={
            enLateral
              ? 'grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lateral-activo font-titulo text-xl font-bold text-lateral-activo-texto'
              : 'grid h-10 w-10 shrink-0 place-items-center rounded-full bg-acento font-titulo text-lg font-bold text-acento-texto'
          }
        >
          {inicial || '·'}
        </span>
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 font-semibold leading-snug">{nombre || 'Mi cuenta'}</span>
          <span
            className={
              'line-clamp-2 text-sm leading-snug ' +
              (enLateral ? 'text-lateral-suave' : 'text-texto-suave')
            }
          >
            {cuenta ? textoCargoEIglesia(cuenta) : 'Ver mi perfil'}
          </span>
        </span>
        <Icono nombre="derecha" className="h-5 w-5 shrink-0 opacity-80" />
      </Link>
      <div className="mt-3">
        <BotonCerrarSesion alCerrar={alNavegar} enLateral={enLateral} />
      </div>
    </section>
  )
}
