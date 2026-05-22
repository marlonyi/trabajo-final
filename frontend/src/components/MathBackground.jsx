import { useMemo } from "react";

/**
 * Fondo matemático: grid + ecuaciones flotantes en distintas posiciones,
 * tamaños y delays. Es 100% decorativo, pointer-events: none.
 */
const EQUATIONS = [
  "∫ f(x) dx",
  "lim x→∞",
  "Δx = (b−a)/n",
  "f(x) = sin(x)",
  "e^{iπ} + 1 = 0",
  "Σ aᵢ xᵢ",
  "∂y/∂x",
  "√(b²−4ac)",
  "f'(x)",
  "log(x)",
  "x² + y² = r²",
  "n!",
  "π ≈ 3.14159",
  "∇·F",
  "∮ E·dA",
  "f(x₁) + 4f(x₂)",
  "h(x→0)",
  "y = mx + b",
];

export default function MathBackground() {
  // posiciones aleatorias pero deterministas en el ciclo de vida del componente
  const items = useMemo(
    () =>
      EQUATIONS.map((eq, i) => ({
        eq,
        top: `${(i * 53) % 92}%`,
        left: `${(i * 37 + 5) % 95}%`,
        size: 14 + ((i * 7) % 16),
        delay: `${(i % 8) * 1.5}s`,
        duration: `${18 + (i % 5) * 3}s`,
        rotate: ((i * 17) % 20) - 10,
      })),
    []
  );

  return (
    <>
      <div className="math-bg" aria-hidden="true" />
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        {items.map((p, i) => (
          <span
            key={i}
            className="float-eq"
            style={{
              top: p.top,
              left: p.left,
              fontSize: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
              transform: `rotate(${p.rotate}deg)`,
            }}
          >
            {p.eq}
          </span>
        ))}
      </div>
    </>
  );
}
