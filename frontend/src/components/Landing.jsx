import { BlockMath, InlineMath } from "react-katex";
import IntegralIcon from "./IntegralIcon";

export default function Landing({ setView }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-gradient absolute inset-0 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-20 sm:pb-28">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <span className="pill bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/30">
                ✦ Cálculo · Métodos Numéricos
              </span>
              <h1
                className="mt-5 text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.04] tracking-tight h-display"
                style={{ color: "var(--text-primary)" }}
              >
                Resuelve integrales definidas con{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, var(--accent-light), var(--accent), var(--accent-hover))",
                  }}
                >
                  cinco métodos
                </span>{" "}
                en tiempo real.
              </h1>
              <p
                className="mt-6 text-lg max-w-xl leading-relaxed"
                style={{ color: "var(--text-muted)" }}
              >
                Una plataforma académica para{" "}
                <b style={{ color: "var(--text-primary)" }}>
                  calcular, visualizar y comparar
                </b>{" "}
                integrales definidas por los métodos clásicos de cuadratura.
                Cada resultado se contrasta contra el{" "}
                <b style={{ color: "var(--text-primary)" }}>valor analítico exacto</b>{" "}
                obtenido simbólicamente, mostrando el error porcentual en
                tiempo real y el desglose paso a paso de la fórmula.
              </p>

              <div
                className="mt-6 flex flex-wrap gap-2 text-xs font-semibold"
                style={{ color: "var(--text-muted)" }}
              >
                {[
                  "Trapezoidal",
                  "Jorge Boole",
                  "Simpson 3/8",
                  "Simpson 1/3",
                  "Simpson Abierto",
                ].map((m) => (
                  <span
                    key={m}
                    className="rounded-full px-3 py-1 border"
                    style={{
                      borderColor: "var(--border-strong)",
                      background: "var(--bg-elevated)",
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>

              <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
                <Stat label="Métodos" value="5" />
                <Stat label="Precisión" value="<0.001%" />
                <Stat label="Tiempo real" value="∞" />
              </dl>
            </div>

            {/* Tarjeta de preview con ecuación */}
            <div className="card-pad relative result-pop">
              <div className="absolute -top-3 left-6 pill bg-brand-600 text-white">
                Vista previa
              </div>
              <div
                className="text-sm mb-2"
                style={{ color: "var(--text-muted)" }}
              >
                Integral analizada:
              </div>
              <div className="text-center text-2xl py-2">
                <BlockMath math={"\\int_{0}^{\\pi} \\sin(x)\\,dx \\;=\\; 2"} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <MiniStat name="Trapezoidal" val="1.9835" err="0.83 %" />
                <MiniStat name="Boole" val="2.0000" err="<0.0001 %" highlight />
                <MiniStat name="Simpson 3/8" val="2.0000" err="0.0002 %" />
                <MiniStat name="Simpson 1/3" val="2.0944" err="4.7 %" />
              </div>
              <div
                className="mt-6 text-xs text-center"
                style={{ color: "var(--text-faint)" }}
              >
                ⚡ Valores reales calculados con SymPy en el backend.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección de características */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <span
              className="text-xs uppercase tracking-widest font-bold"
              style={{ color: "var(--accent-light)" }}
            >
              ✦ Características
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold h-display">
              Diseñado para entender, no solo calcular
            </h2>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Feature
              icon={<IntegralIcon size={42} />}
              titulo="Editor visual"
              texto="Plantea la integral como en tu cuaderno: símbolo ∫ con los límites editables y la función en el centro."
            />
            <Feature
              icon="≈"
              titulo="Valor real con SymPy"
              texto="Cada cálculo se compara contra la integral exacta resuelta simbólicamente, no contra otra aproximación."
            />
            <Feature
              icon="Σ"
              titulo="Paso a paso"
              texto="Tabla detallada con xᵢ, f(xᵢ), coeficientes y contribuciones — ideal para revisar a mano."
            />
            <Feature
              icon="📈"
              titulo="Gráficas interactivas"
              texto="Curva sombreada con los nodos del método. Hace tangible cómo se reparte el área."
            />
            <Feature
              icon="⚖"
              titulo="Comparativa instantánea"
              texto="Los 5 métodos sobre la misma función con el ganador resaltado en verde."
            />
            <Feature
              icon="🎨"
              titulo="Temas y responsive"
              texto="3 paletas visuales (Cosmic, Ocean y Paper). Mobile, tablet o escritorio."
            />
          </div>

          {/* Bloque ecuación grande */}
          <div className="mt-16 card-pad text-center">
            <div
              className="text-xs uppercase tracking-widest font-bold"
              style={{ color: "var(--text-muted)" }}
            >
              La idea matemática detrás
            </div>
            <div className="mt-3 text-3xl">
              <InlineMath
                math={
                  "\\int_{a}^{b} f(x)\\,dx \\;\\approx\\; \\sum_{i=0}^{n} c_i \\cdot f(x_i)"
                }
              />
            </div>
            <p
              className="mt-4 max-w-2xl mx-auto"
              style={{ color: "var(--text-muted)" }}
            >
              Toda integral numérica es, en esencia, una suma ponderada de
              evaluaciones de la función en puntos estratégicos. Lo que cambia
              entre métodos son los pesos{" "}
              <InlineMath math={"c_i"} /> y el número de nodos.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <dt
        className="text-xs uppercase tracking-widest"
        style={{ color: "var(--text-muted)" }}
      >
        {label}
      </dt>
      <dd
        className="mt-1 text-2xl font-bold h-display"
        style={{ color: "var(--text-primary)" }}
      >
        {value}
      </dd>
    </div>
  );
}

function MiniStat({ name, val, err, highlight }) {
  return (
    <div
      className="rounded-xl px-3 py-2 border"
      style={{
        borderColor: highlight ? "#10b98166" : "var(--border-strong)",
        background: highlight ? "rgba(16, 185, 129, 0.1)" : "var(--bg-input)",
      }}
    >
      <div
        className="text-[10px] uppercase tracking-wider"
        style={{ color: "var(--text-muted)" }}
      >
        {name}
      </div>
      <div
        className="num-mono font-semibold text-lg"
        style={{ color: "var(--text-primary)" }}
      >
        {val}
      </div>
      <div
        className="text-[11px]"
        style={{ color: highlight ? "#6ee7b7" : "var(--text-muted)" }}
      >
        Error: {err}
      </div>
    </div>
  );
}

function Feature({ icon, titulo, texto }) {
  const esNodo = typeof icon !== "string";
  return (
    <div className="card-pad group transition hover:-translate-y-1">
      <div
        className={`mb-3 group-hover:scale-110 transition origin-left ${
          esNodo ? "" : "text-4xl leading-none"
        }`}
        style={esNodo ? {} : { color: "var(--accent-light)" }}
        aria-hidden
      >
        {icon}
      </div>
      <h3
        className="font-bold text-lg h-display"
        style={{ color: "var(--text-primary)" }}
      >
        {titulo}
      </h3>
      <p className="mt-1 text-sm" style={{ color: "var(--text-muted)" }}>
        {texto}
      </p>
    </div>
  );
}
