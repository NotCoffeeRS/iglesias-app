import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/**
 * Aviso de una sola vez que otra pantalla deja en `navigate(..., { state: { aviso } })`
 * (por ejemplo «Evento creado.»). Se muestra unos segundos y desaparece; además se borra del
 * historial, para que no vuelva a salir al recargar la página.
 */
export function useAviso(segundos = 5): string | undefined {
  const ubicacion = useLocation()
  const navegar = useNavigate()
  const aviso = (ubicacion.state as { aviso?: string } | null)?.aviso

  useEffect(() => {
    if (!aviso) return
    const temporizador = setTimeout(() => {
      navegar(ubicacion.pathname + ubicacion.search, { replace: true, state: null })
    }, segundos * 1000)
    return () => clearTimeout(temporizador)
  }, [aviso, navegar, segundos, ubicacion.pathname, ubicacion.search])

  return aviso
}
