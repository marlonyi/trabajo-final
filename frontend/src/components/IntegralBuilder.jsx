import { InlineMath } from "react-katex";
import { normalizarExpresion } from "../utils/normalize";
import FunctionInput from "./FunctionInput";
import IntegralIcon from "./IntegralIcon";

/**
 * Editor "visual" de la integral definida:
 *
 *    b
 *   ⌠
 *   ⎮  f(x) dx          Δ = (b-a)/n
 *   ⌡
 *    a
 *
 * Props: form={funcion,a,b,n}, onChange(field, value), deltaCalc, metodo
 */
export default function IntegralBuilder({ form, onChange, delta, metodo }) {
  return (
    <div className="card-pad">
      <div className="flex flex-col lg:flex-row items-stretch gap-6">
        {/* SIMBOLO INTEGRAL CON LIMITES */}
        <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-4 flex-1">
          <IntegralSymbol
            top={
              <input
                type="number"
                step="any"
                value={form.b}
                onChange={(e) => onChange("b", e.target.value)}
                className="limit-input"
                aria-label="limite superior b"
              />
            }
            bottom={
              <input
                type="number"
                step="any"
                value={form.a}
                onChange={(e) => onChange("a", e.target.value)}
                className="limit-input"
                aria-label="limite inferior a"
              />
            }
          />

          <div className="flex-1 min-w-0">
            <FunctionInput
              value={form.funcion}
              onChange={(v) => onChange("funcion", v)}
            />
          </div>

          <div className="text-3xl text-slate-300 font-serif italic self-center pb-8">
            dx
          </div>
        </div>

        {/* LATERAL: n y delta */}
        <div className="lg:w-64 grid grid-cols-2 lg:grid-cols-1 gap-3">
          <div className="rounded-xl bg-ink-900/60 border border-ink-700 p-3">
            <div className="label !mb-1">Particiones n</div>
            <input
              type="number"
              min="1"
              step="1"
              value={form.n}
              onChange={(e) => onChange("n", e.target.value)}
              className="input !py-1.5 text-lg text-center font-bold"
            />
          </div>
          <div className="rounded-xl bg-brand-600/10 border border-brand-500/40 p-3">
            <div className="text-[10px] uppercase tracking-widest text-brand-300 font-semibold mb-1 flex items-center gap-1">
              <InlineMath math="\Delta" /> paso
            </div>
            <div className="text-lg font-mono font-bold text-brand-100 text-center py-1">
              {delta != null && Number.isFinite(delta) ? delta.toFixed(6) : "—"}
            </div>
            <div className="text-[10px] text-center text-brand-300/70 mt-1 font-mono">
              ({form.b || "b"} − {form.a || "a"}) /{" "}
              {divisorDeMetodo(metodo, form.n || "n")}
            </div>
          </div>
        </div>
      </div>

      {/* Vista compacta de la integral en KaTeX */}
      <div className="mt-4 rounded-xl bg-ink-900/40 border border-ink-700/50 px-4 py-3 overflow-x-auto">
        <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">
          Integral planteada
        </div>
        <div className="text-2xl">
          <InlineMath
            math={`\\int_{${form.a !== "" ? form.a : "a"}}^{${
              form.b !== "" ? form.b : "b"
            }} ${preview(form.funcion)} \\, dx`}
          />
        </div>
      </div>

      <style>{`
        .limit-input {
          width: 72px;
          background: var(--bg-input);
          border: 1px solid var(--border-strong);
          border-radius: 8px;
          padding: 4px 6px;
          color: var(--text-primary);
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          text-align: center;
          font-size: 14px;
        }
        .limit-input:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 2px var(--accent-ring);
        }
      `}</style>
    </div>
  );
}

function IntegralSymbol({ top, bottom }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 select-none py-2">
      <div className="flex items-end">{top}</div>
      <IntegralIcon size={110} />
      <div className="flex items-start">{bottom}</div>
    </div>
  );
}

function preview(expr) {
  if (!expr) return "f(x)";
  const norm = normalizarExpresion(expr);
  // intento minimo de pasarlo a TeX: cambia ** por ^{} y deja resto
  let tex = norm
    .replace(/\*\*([A-Za-z0-9_.]+)/g, "^{$1}")
    .replace(/\*\*\(([^()]+)\)/g, "^{$1}")
    .replace(/\bsqrt\(([^()]+)\)/g, "\\sqrt{$1}")
    .replace(/\bexp\(([^()]+)\)/g, "e^{$1}")
    .replace(/\blog\(([^,()]+),\s*10\)/g, "\\log_{10}($1)")
    .replace(/\blog\(([^()]+)\)/g, "\\ln($1)")
    .replace(/\bpi\b/g, "\\pi")
    .replace(/\*/g, "\\cdot ");
  return tex;
}

function divisorDeMetodo(metodo, n) {
  // Solo informativo: muestra el divisor que el backend usa para Δ
  switch (metodo) {
    case "boole":
      return "4";
    case "simpson_3_8":
      return "3";
    case "simpson_1_3":
      return "2";
    default:
      return n || "n";
  }
}
