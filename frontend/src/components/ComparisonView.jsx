import { useMemo, useState } from "react";
import { InlineMath } from "react-katex";
import { comparar } from "../api";
import { fmtNum, fmtPct } from "../utils/format";
import { normalizarExpresion } from "../utils/normalize";
import FunctionChart from "./FunctionChart";
import FunctionInput from "./FunctionInput";
import IntegralIcon from "./IntegralIcon";

const DEFAULTS = { funcion: "", a: "", b: "", n: "" };

export default function ComparisonView() {
  const [form, setForm] = useState(DEFAULTS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function resetear() {
    setForm(DEFAULTS);
    setData(null);
    setError(null);
  }

  async function handleSubmit(e) {
    e?.preventDefault();
    const funcion = normalizarExpresion(form.funcion);
    const a = parseFloat(form.a);
    const b = parseFloat(form.b);
    const n = parseInt(form.n, 10);
    if (!funcion) return setError("Escribe primero la función f(x).");
    if (Number.isNaN(a) || Number.isNaN(b)) return setError("Define los límites a y b.");
    if (Number.isNaN(n) || n < 2) return setError("n debe ser ≥ 2 para la comparativa.");

    setLoading(true);
    setError(null);
    try {
      const res = await comparar({ funcion, a, b, n });
      setData(res);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  const camposListos =
    form.funcion.trim() && form.a !== "" && form.b !== "" && form.n !== "";

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <header className="mb-6 max-w-3xl">
        <span className="pill bg-brand-600/15 text-brand-200 ring-1 ring-brand-500/30">
          ⚖ Módulo comparativo
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight h-display">
          Compara los 5 métodos a la vez
        </h2>
        <p className="text-slate-400 mt-2">
          Ingresa una sola integral y el sistema la resuelve con los cinco
          métodos numéricos, calcula el error porcentual de cada uno y resalta
          en verde el ganador.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="card-pad">
        <div className="flex flex-col lg:flex-row items-stretch gap-6">
          <div className="flex items-center gap-4 flex-1">
            <IntegralVisual a={form.a} b={form.b} onChange={update} />
            <div className="flex-1 min-w-0">
              <FunctionInput
                value={form.funcion}
                onChange={(v) => update("funcion", v)}
              />
            </div>
            <div className="text-3xl text-slate-300 font-serif italic self-center pb-8">
              dx
            </div>
          </div>

          <div className="lg:w-48 flex flex-col gap-3">
            <div className="rounded-xl bg-ink-900/60 border border-ink-700 p-3">
              <div className="label !mb-1">Particiones n</div>
              <input
                type="number"
                min="2"
                step="1"
                value={form.n}
                onChange={(e) => update("n", e.target.value)}
                className="input !py-1.5 text-lg text-center font-bold"
                placeholder="≥ 2"
              />
            </div>
            <button
              type="submit"
              className="btn-primary py-2.5"
              disabled={loading || !camposListos}
            >
              {loading ? "Comparando…" : "⚖ COMPARAR"}
            </button>
            <button
              type="button"
              onClick={resetear}
              className="btn-ghost py-2.5"
            >
              RESETEAR
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 text-sm rounded-xl border border-rose-500/40 bg-rose-500/10 text-rose-200 px-3 py-2">
            ⚠ {error}
          </div>
        )}
      </form>

      {data && (
        <div className="mt-8 grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-4">
            <ComparisonTable data={data} />
          </div>
          <div className="lg:col-span-2 space-y-4">
            <div className="card-pad">
              <div className="text-xs uppercase tracking-widest text-slate-400">
                Valor real (SymPy)
              </div>
              <div className="mt-1 text-4xl font-extrabold font-mono text-brand-100">
                {data.valor_real !== null ? fmtNum(data.valor_real, 8) : "—"}
              </div>
              {data.valor_real_str && (
                <div className="mt-3 text-xs text-slate-400 break-all font-mono">
                  ∫ f(x) dx = {data.valor_real_str} + C
                </div>
              )}
              <div className="mt-4 pill bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-500/30">
                ★ Mejor método: {nombreMetodo(data, data.mejor_metodo)}
              </div>
            </div>
            <FunctionChart
              curva={data.curva}
              titulo={`f(x) = ${data.funcion}`}
            />
          </div>
        </div>
      )}
    </section>
  );
}

function IntegralVisual({ a, b, onChange }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 select-none py-2">
      <div className="flex items-end">
        <input
          type="number"
          step="any"
          value={b}
          onChange={(e) => onChange("b", e.target.value)}
          className="limit-input"
          aria-label="limite superior b"
        />
      </div>
      <IntegralIcon size={110} />
      <div className="flex items-start">
        <input
          type="number"
          step="any"
          value={a}
          onChange={(e) => onChange("a", e.target.value)}
          className="limit-input"
          aria-label="limite inferior a"
        />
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

function nombreMetodo(data, id) {
  return data.resultados.find((r) => r.metodo === id)?.nombre ?? id;
}

function ComparisonTable({ data }) {
  const filas = [...data.resultados].sort((a, b) => {
    const ea = a.error_porcentual ?? Infinity;
    const eb = b.error_porcentual ?? Infinity;
    return ea - eb;
  });
  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-4 border-b border-ink-700/60">
        <div className="text-xs uppercase tracking-widest text-slate-400">
          Resultados comparativos
        </div>
        <div className="text-sm text-slate-300">
          5 métodos sobre <span className="font-mono">{data.funcion}</span> en [
          {data.a}, {data.b}] con n = {data.n}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink-900/60 text-slate-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-3">Rank</th>
              <th className="text-left px-4 py-3">Método</th>
              <th className="text-right px-4 py-3">Valor aproximado</th>
              <th className="text-right px-4 py-3">Δ</th>
              <th className="text-right px-4 py-3">Error %</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {filas.map((r, i) => {
              const isBest = r.metodo === data.mejor_metodo;
              return (
                <tr
                  key={r.metodo}
                  className={`border-t border-ink-700/40 ${
                    isBest ? "bg-emerald-500/10" : "hover:bg-ink-700/20"
                  }`}
                >
                  <td className="px-4 py-2.5 text-center text-slate-400">
                    #{i + 1}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-sans font-semibold text-slate-100">
                        {r.nombre}
                      </span>
                      {isBest && (
                        <span className="pill bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-500/40">
                          ★ Mejor
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {fmtNum(r.valor_aproximado, 8)}
                  </td>
                  <td className="px-4 py-2.5 text-right">{fmtNum(r.delta)}</td>
                  <td
                    className={`px-4 py-2.5 text-right font-semibold ${
                      isBest ? "text-emerald-300" : "text-slate-200"
                    }`}
                  >
                    {fmtPct(r.error_porcentual)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
