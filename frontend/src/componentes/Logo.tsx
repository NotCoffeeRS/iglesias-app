/**
 * Logo de Tessia. `simbolo` es solo la figura, `letras` solo el nombre y `completo` los dos juntos.
 * En modo oscuro se usa la versión con colores aclarados (el logo original es de fondo claro).
 */
export default function Logo({
  tipo = 'simbolo',
  alt = '',
  className = '',
  oscuro = false,
}: {
  tipo?: 'simbolo' | 'letras' | 'completo'
  /** Texto alternativo; vacío cuando el nombre ya está escrito al lado. */
  alt?: string
  className?: string
  /** Usa siempre la versión para fondos oscuros (por ejemplo, el menú lateral azul). */
  oscuro?: boolean
}) {
  const base = { simbolo: '/tessia-simbolo', letras: '/tessia-letras', completo: '/tessia-logo' }[
    tipo
  ]
  if (oscuro) return <img src={`${base}-oscuro.svg`} alt={alt} className={className} />
  return (
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={`${base}-oscuro.svg`} />
      <img src={`${base}.svg`} alt={alt} className={className} />
    </picture>
  )
}
