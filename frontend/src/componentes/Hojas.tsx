import RamaHojas1 from './RamaHojas1'
import RamaHojas2 from './RamaHojas2'

/**
 * Rama decorativa de hojas (solo adorno: no se lee ni se toca). Toma el color del texto que la
 * rodea (`currentColor`), con tonos más claros mezclados con blanco (ver `.hoja-t*` en index.css),
 * así que se ajusta sola al modo claro y al oscuro.
 */
export default function Hojas({
  className = '',
  variante = 1,
}: {
  className?: string
  variante?: 1 | 2
}) {
  const Rama = variante === 2 ? RamaHojas2 : RamaHojas1
  return <Rama className={className} />
}
