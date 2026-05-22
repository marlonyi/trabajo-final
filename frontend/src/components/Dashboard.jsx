import { useMemo, useState } from "react";
import { InlineMath } from "react-katex";
import { calcular } from "../api";
import { FUNCIONES_EJEMPLO } from "../constants";
import { fmtNum, fmtPct } from "../utils/format";
import { normalizarExpresion } from "../utils/normalize";
import FunctionChart from "./FunctionChart";
import StepByStep from "./StepByStep";
import IntegralBuilder from "./IntegralBuilder";
import MethodSelector from "./MethodSelector";

const DEFAULTS = {
  funcion: "",
  a: "",
  b: "",
  n: "",
  metodo: "trapezoidal",
};

export default function Dashboard() {
  const [form, setForm] = useState(DEFAULTS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [resultado, setResultado] = useState(null);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function resetear() {
    setForm(DEFAULTS);
    setResultado(null);
    setError(null);
  }

  async function handleCalcular() {
    const funcion = normalizarExpresion(form.funcion);
    const a = parseFloat(form.a);
    const b = parseFloat(form.b);
    const n = parseInt(form.n, 10);
    if (!funcion) return setError("Escribe primero la función f(x).");
    if (Number.isNaN(a) || Number.isNaN(b)) return setError("Define los límites a y b.");
    if (Number.isNaN(n) || n < 1) return setError("El número de particiones n debe ser ≥ 1.");
    setLoading(true);
    setError(null);
    try {
      const data = await calcular({ funcion, a, b, n, metodo: form.metodo });
      setResultado(data);
    } catch (err) {
      setError(err.message);
      setResultado(null);
    } finally {
      setLoading(false);
    }
  }

  const camposListos =
    form.funcion.trim() && form.a !== "" && form.b !== "" && form.n !== "";

  // Δ previo (lo que se MOSTRARA en el cuadro de la integral, antes de calcular)
  const deltaPrevio = useMemo(() => {
    const a = parseFloat(form.a);
    const b = parseFloat(form.b);
    const n = parseInt(form.n, 10);
    if ([a, b, n].some((v) => Number.isNaN(v))) return null;
    switch (form.metodo) {
      case "boole":
        return (b - a) / 4;
      case "simpson_3_8":
        return (b - a) / 3;
      case "simpson_1_3":
        return (b - a) / 2;
      default:
        return n > 0 ? (b - a) / n : null;
    }
  }, [form.a, form.b, form.n, form.metodo]);

  const curva = resultado
    ? generarCurvaDesdePasos(resultado, parseFloat(form.a), parseFloat(form.b))
    : [];

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <header className="mb-6 max-w-3xl">
        <span className="pill bg-brand-500/15 text-brand-300 ring-1 ring-brand-500/30">
          🧮 Laboratorio numérico
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-extrabold h-display tracking-tight">
          Simulador interactivo
        </h2>
        <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>
          Plantea tu integral como si la escribieras en el cuaderno, elige el
          método y presiona <b className="text-brand-300">CALCULAR</b>.
        </p>
      </header>

      {/* GRID: izquierda metodos | centro integral | derecha botones */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <aside className="lg:col-span-3">
          <MethodSelector
            value={form.metodo}
            onChange={(v) => update("metodo", v)}
          />
        </aside>

        <div className="lg:col-span-7 space-y-5">
          <IntegralBuilder
            form={form}
            onChange={update}
            delta={deltaPrevio}
            metodo={form.metodo}
          />

          {error && (
            <div className="text-sm rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-200 px-3 py-2">
              ⚠ {error}
            </div>
          )}

          {/* Ejemplos rapidos */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">Probar con:</span>
            {FUNCIONES_EJEMPLO.map((ej) => (
              <button
                key={ej.etiqueta}
                type="button"
                onClick={() =>
                  setForm((f) => ({
                    ...f,
                    funcion: ej.expr,
                    a: ej.a,
                    b: ej.b,
                    n: ej.n,
                  }))
                }
                className="text-xs rounded-lg border border-ink-600 bg-ink-900/60 px-2.5 py-1 hover:bg-ink-700 font-mono"
              >
                {ej.etiqueta}
              </button>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-2 flex flex-col gap-3">
          <button
            onClick={handleCalcular}
            disabled={loading || !camposListos}
            className="btn-primary text-base py-3"
          >
            {loading ? "Calculando…" : "CALCULAR"}
          </button>
          <button onClick={resetear} className="btn-ghost py-3">
            RESETEAR
          </button>
        </aside>
      </div>

      {/* RESULTADO + PROCEDIMIENTO */}
      {resultado && (
        <div className="mt-8 space-y-6">
          <ResultadoDestacado resultado={resultado} />
          <ProcedimientoTabla resultado={resultado} funcionOriginal={form.funcion} />
          <FunctionChart
            curva={curva}
            nodos={resultado.pasos}
            titulo={`f(x) = ${form.funcion}    en   [${form.a}, ${form.b}]`}
          />
          <StepByStep resultado={resultado} />
        </div>
      )}
    </section>
  );
}

function ResultadoDestacado({ resultado }) {
  return (
    <div className="card-pad">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-brand-300">
            {resultado.nombre}
          </div>
          <div className="mt-1 text-sm text-slate-400">
            Aproximación numérica de <InlineMath math={"\\int_a^b f(x)\\,dx"} />
          </div>
        </div>
        <span className="pill bg-ink-700/70 text-slate-200">
          n = {resultado.n_usado} · Δ = {fmtNum(resultado.delta, 4)}
        </span>
      </div>

      <div className="mt-6 text-5xl md:text-6xl font-extrabold tracking-tight font-mono text-brand-100">
        {fmtNum(resultado.valor_aproximado, 8)}
      </div>

      <div className="mt-6 grid sm:grid-cols-3 gap-3">
        <Metric
          label="Valor real (SymPy)"
          value={
            resultado.valor_real !== null
              ? fmtNum(resultado.valor_real, 8)
              : "No disponible"
          }
        />
        <Metric label="Paso Δ" value={fmtNum(resultado.delta)} />
        <Metric
          label="Error porcentual"
          value={fmtPct(resultado.error_porcentual)}
          accent={
            resultado.error_porcentual !== null &&
            resultado.error_porcentual < 0.01
              ? "emerald"
              : resultado.error_porcentual !== null &&
                resultado.error_porcentual < 1
              ? "amber"
              : "rose"
          }
        />
      </div>
    </div>
  );
}

function ProcedimientoTabla({ resultado, funcionOriginal }) {
  const sumatoriaCoefFx = resultado.pasos.reduce(
    (s, p) => s + p.contribucion,
    0
  );
  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-3 border-b border-ink-700/60 flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
          Procedimiento
        </div>
        <div className="text-xs text-slate-500 font-mono">
          {resultado.formula_aplicada}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink-900/60 text-slate-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-2">Xᵢ</th>
              <th className="text-left px-4 py-2">f(Xᵢ) sustituido</th>
              <th className="text-left px-4 py-2">Coef.</th>
              <th className="text-right px-4 py-2">Resultado</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {resultado.pasos.map((p) => (
              <tr
                key={p.indice}
                className="border-t border-ink-700/40 hover:bg-ink-700/20"
              >
                <td className="px-4 py-1.5 text-slate-300">
                  {fmtNum(p.x, 4)}
                </td>
                <td className="px-4 py-1.5 text-slate-200">
                  [ {sustituir(funcionOriginal, p.x)} ] = {fmtNum(p.fx, 6)}
                </td>
                <td className="px-4 py-1.5 text-brand-300">
                  {p.coeficiente}
                </td>
                <td className="px-4 py-1.5 text-right">
                  {fmtNum(p.contribucion, 8)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-ink-900/60 border-t border-ink-700/60">
              <td colSpan={3} className="px-4 py-2 text-right text-slate-400 font-semibold uppercase text-xs">
                Sumatoria  Σ coef·f(Xᵢ)
              </td>
              <td className="px-4 py-2 text-right font-mono font-bold text-brand-100">
                {fmtNum(sumatoriaCoefFx, 8)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

function Metric({ label, value, accent }) {
  const colors = {
    emerald: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
    amber: "border-amber-500/40 bg-amber-500/10 text-amber-200",
    rose: "border-rose-500/40 bg-rose-500/10 text-rose-200",
  };
  const cls = accent
    ? colors[accent]
    : "border-ink-700 bg-ink-900/40 text-slate-200";
  return (
    <div className={`rounded-xl border px-3 py-2 ${cls}`}>
      <div className="text-[10px] uppercase tracking-widest opacity-80">
        {label}
      </div>
      <div className="font-mono text-lg font-semibold">{value}</div>
    </div>
  );
}

// Visualiza la sustitucion: convierte "sqrt(x+5)" + x=9.5 -> "sqrt(9.5+5)"
function sustituir(expr, valor) {
  if (!expr) return "";
  const num = Number.isFinite(valor) ? formatearNumero(valor) : String(valor);
  return expr.replace(/(?<![A-Za-z_])x(?![A-Za-z_0-9])/g, num);
}

function formatearNumero(v) {
  if (Number.isInteger(v)) return v.toFixed(1); // estilo "9.5" -> "9.5"
  const abs = Math.abs(v);
  if (abs >= 1e4 || abs < 1e-3) return v.toExponential(4);
  return v.toString();
}

function generarCurvaDesdePasos(resultado, a, b) {
  const pasos = resultado.pasos;
  if (!pasos?.length) return [];
  if (pasos.length >= 30) return pasos.map((p) => ({ x: p.x, y: p.fx }));
  const out = [];
  const N = 200;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const xq = a + t * (b - a);
    let j = 0;
    while (j < pasos.length - 1 && pasos[j + 1].x < xq) j++;
    const p0 = pasos[j];
    const p1 = pasos[Math.min(j + 1, pasos.length - 1)];
    const dx = p1.x - p0.x || 1;
    const r = (xq - p0.x) / dx;
    out.push({ x: xq, y: p0.fx + r * (p1.fx - p0.fx) });
  }
  return out;
}
