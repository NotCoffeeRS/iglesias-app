/**
 * Rama decorativa de hojas (solo adorno: no se lee ni se toca). Se dibuja con el color del texto
 * que la rodea (`currentColor`), así que se ajusta sola al modo claro y al oscuro.
 */
const HOJAS: { x: number; y: number; giro: number; largo: number }[] = [
  { x: 118, y: 30, giro: 18, largo: 34 },
  { x: 96, y: 52, giro: -38, largo: 30 },
  { x: 120, y: 66, giro: 42, largo: 32 },
  { x: 82, y: 86, giro: -48, largo: 30 },
  { x: 104, y: 104, giro: 36, largo: 30 },
  { x: 66, y: 122, giro: -55, largo: 28 },
  { x: 86, y: 140, giro: 28, largo: 28 },
  { x: 50, y: 158, giro: -60, largo: 26 },
  { x: 66, y: 174, giro: 22, largo: 24 },
  { x: 34, y: 190, giro: -64, largo: 22 },
]

export default function Hojas({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 150 230"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M24 220C40 170 62 120 96 76C112 54 126 36 134 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {HOJAS.map((h) => (
        <path
          key={`${h.x}-${h.y}`}
          d={`M0 ${-h.largo / 1.5} C${h.largo / 2.4} ${-h.largo / 4} ${h.largo / 2.8} ${h.largo / 3} 0 ${h.largo / 1.5} C${-h.largo / 2.8} ${h.largo / 3} ${-h.largo / 2.4} ${-h.largo / 4} 0 ${-h.largo / 1.5} Z`}
          transform={`translate(${h.x} ${h.y}) rotate(${h.giro})`}
        />
      ))}
    </svg>
  )
}
