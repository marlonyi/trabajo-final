/**
 * Símbolo ∫ dibujado como SVG con curl arriba y abajo, gradiente del tema.
 * Tamaño controlado por `size` (px) o por `style.height`.
 */
export default function IntegralIcon({ size, className = "", style = {} }) {
  const id = "integralGrad";
  return (
    <svg
      viewBox="0 0 80 200"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      className={className}
      style={{
        height: size ? `${size}px` : "1em",
        width: "auto",
        display: "inline-block",
        overflow: "visible",
        filter: "drop-shadow(0 4px 12px var(--accent-ring))",
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-light)" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      {/* Cuerpo principal: curva S elongada */}
      <path
        d="M 62 22 C 62 10 52 6 44 12 C 36 17 34 28 34 46 L 34 154 C 34 172 32 183 24 188 C 16 193 8 188 10 178"
        stroke={`url(#${id})`}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Punto/curl superior */}
      <circle cx="64" cy="16" r="5.5" fill={`url(#${id})`} />
      {/* Punto/curl inferior */}
      <circle cx="9" cy="184" r="5.5" fill={`url(#${id})`} />
    </svg>
  );
}
