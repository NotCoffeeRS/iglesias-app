/**
 * Ilustración decorativa de una iglesia para el bloque de bienvenida del Inicio.
 * Es un dibujo propio (no una foto): cuando haya una foto de la fachada se puede cambiar aquí.
 */
export default function IlustracionIglesia({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 320"
      className={className}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ig-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7eaee8" />
          <stop offset="1" stopColor="#d9e8f8" />
        </linearGradient>
        <linearGradient id="ig-cesped" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fb06a" />
          <stop offset="1" stopColor="#5f9150" />
        </linearGradient>
      </defs>
      <rect width="480" height="320" fill="url(#ig-cielo)" />
      <g fill="#ffffff" opacity="0.85">
        <ellipse cx="90" cy="70" rx="46" ry="14" />
        <ellipse cx="124" cy="62" rx="30" ry="12" />
        <ellipse cx="380" cy="48" rx="40" ry="12" />
        <ellipse cx="410" cy="42" rx="26" ry="10" />
      </g>
      <ellipse cx="240" cy="300" rx="320" ry="64" fill="url(#ig-cesped)" />
      {/* árboles */}
      <g>
        <rect x="64" y="212" width="9" height="62" fill="#6b4a32" />
        <circle cx="68" cy="196" r="38" fill="#4f8a4a" />
        <circle cx="48" cy="214" r="26" fill="#5a9a52" />
        <circle cx="92" cy="216" r="26" fill="#468043" />
        <rect x="402" y="220" width="9" height="56" fill="#6b4a32" />
        <circle cx="406" cy="204" r="36" fill="#4f8a4a" />
        <circle cx="386" cy="222" r="24" fill="#5a9a52" />
        <circle cx="430" cy="224" r="24" fill="#468043" />
      </g>
      {/* iglesia */}
      <rect x="132" y="178" width="216" height="92" fill="#d8cbb0" />
      <rect x="132" y="178" width="216" height="8" fill="#c3b392" />
      <path d="M126 180 L240 128 L354 180 Z" fill="#8f7a58" />
      <rect x="192" y="96" width="96" height="174" fill="#e0d4ba" />
      <rect x="192" y="96" width="14" height="174" fill="#cfc1a2" />
      <path d="M184 98 L240 34 L296 98 Z" fill="#8f7a58" />
      <rect x="238" y="10" width="4" height="30" fill="#c7a15e" />
      <rect x="230" y="18" width="20" height="4" fill="#c7a15e" />
      <path
        d="M222 124 a18 22 0 0 1 36 0 v22 h-36 Z"
        fill="#7fa6d9"
        stroke="#b7a784"
        strokeWidth="3"
      />
      <circle cx="240" cy="166" r="9" fill="#9fc0e6" stroke="#b7a784" strokeWidth="3" />
      <path d="M216 270 v-58 a24 28 0 0 1 48 0 v58 Z" fill="#5a3d28" />
      <path d="M240 190 v80" stroke="#46301f" strokeWidth="2" />
      <g fill="#7fa6d9" stroke="#b7a784" strokeWidth="3">
        <path d="M150 220 a10 16 0 0 1 20 0 v26 h-20 Z" />
        <path d="M310 220 a10 16 0 0 1 20 0 v26 h-20 Z" />
        <path d="M176 226 a8 13 0 0 1 16 0 v20 h-16 Z" />
        <path d="M288 226 a8 13 0 0 1 16 0 v20 h-16 Z" />
      </g>
      <rect x="204" y="270" width="72" height="6" fill="#c3b392" />
      <rect x="196" y="276" width="88" height="6" fill="#b3a382" />
      <path d="M150 308 Q240 270 330 308 Z" fill="#cdb98a" opacity="0.55" />
    </svg>
  )
}
