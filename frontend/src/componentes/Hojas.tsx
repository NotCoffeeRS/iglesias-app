import RamaHojasAbajo from './RamaHojas21'
import RamaHojasArriba from './RamaHojas22'

/**
 * Rama decorativa de hojas (solo adorno: no se lee ni se toca). Los dibujos ya vienen recortados:
 * el tallo sale por el borde izquierdo, así que hay que pegarlos a un borde (`left-0` o, con
 * `-scale-x-100`, `right-0`). Toman el color del texto que los rodea (`currentColor`), con tonos
 * más claros mezclados con blanco (ver `.hoja-t*` en index.css): se ajustan solos al fondo.
 */
export default function Hojas({
  className = '',
  variante = 'abajo',
}: {
  className?: string
  variante?: 'abajo' | 'arriba'
}) {
  const Rama = variante === 'arriba' ? RamaHojasArriba : RamaHojasAbajo
  return <Rama className={className} />
}
