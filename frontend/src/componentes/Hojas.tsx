import RamaHojasAbajo from './RamaHojas21'
import RamaHojasArriba from './RamaHojas22'
import RamaHojasAlta from './RamaHojas12'

/**
 * Rama decorativa de hojas (solo adorno: no se lee ni se toca). Los dibujos ya vienen recortados:
 * el tallo sale por un borde (izquierdo en `abajo` y `arriba`; inferior en `alta`, que se voltea
 * con `-scale-y-100` para pegarla al borde de arriba), así que hay que pegarlos a ese borde. Toman el color del texto que los rodea (`currentColor`), con tonos
 * más claros mezclados con blanco (ver `.hoja-t*` en index.css): se ajustan solos al fondo.
 */
export default function Hojas({
  className = '',
  variante = 'abajo',
}: {
  className?: string
  variante?: 'abajo' | 'arriba' | 'alta'
}) {
  const Rama =
    variante === 'alta' ? RamaHojasAlta : variante === 'arriba' ? RamaHojasArriba : RamaHojasAbajo
  return <Rama className={className} />
}
