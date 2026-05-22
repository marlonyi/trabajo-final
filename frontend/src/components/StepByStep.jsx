import { useState } from "react";
import { BlockMath } from "react-katex";
import { fmtNum } from "../utils/format";

export default function StepByStep({ resultado }) {
  const [open, setOpen] = useState(true);
  if (!resultado) return null;

  return (
    <div className="card">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5"
      >
        <div className="text-left">
          <div className="text-xs uppercase tracking-widest text-slate-400">
            Desglose paso a paso
          </div>
          <div className="font-semibold text-slate-100">
            {resultado.nombre} · Δ = {fmtNum(resultado.delta)}
          </div>
        </div>
        <span
          className={`text-2xl text-slate-500 transition-transform ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>

      {open && (
        <div className="px-5 pb-5 border-t border-ink-700/60">
          <div className="my-4 rounded-xl bg-ink-900/60 p-4 overflow-x-auto">
            <BlockMath math={
              resultado.formula_aplicada
                .replace(/Δ/g, "\\Delta")
                .replace(/·/g, "\\cdot ")
                .replace(/₀/g, "_0").replace(/₁/g, "_1").replace(/₂/g, "_2")
                .replace(/₃/g, "_3").replace(/₄/g, "_4").replace(/₅/g, "_5")
                .replace(/ₙ/g, "_n").replace(/Σ/g, "\\Sigma ")
            } />
          </div>

          <div className="overflow-x-auto rounded-xl border border-ink-700/60">
            <table className="w-full text-sm">
              <thead className="bg-ink-900/60 text-slate-400 text-xs uppercase tracking-wider">
                <tr>
                  <th className="text-left px-3 py-2">i</th>
                  <th className="text-left px-3 py-2">xᵢ</th>
                  <th className="text-left px-3 py-2">f(xᵢ)</th>
                  <th className="text-left px-3 py-2">Coef.</th>
                  <th className="text-left px-3 py-2">Coef · f(xᵢ)</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {resultado.pasos.map((p) => (
                  <tr
                    key={p.indice}
                    className="border-t border-ink-700/40 hover:bg-ink-700/20"
                  >
                    <td className="px-3 py-1.5 text-slate-400">{p.indice}</td>
                    <td className="px-3 py-1.5">{fmtNum(p.x)}</td>
                    <td className="px-3 py-1.5">{fmtNum(p.fx)}</td>
                    <td className="px-3 py-1.5 text-brand-300">{p.coeficiente}</td>
                    <td className="px-3 py-1.5">{fmtNum(p.contribucion)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-ink-900/60 border-t border-ink-700/60 font-semibold">
                  <td colSpan={4} className="px-3 py-2 text-right text-slate-400">
                    Σ Coef · f(xᵢ)
                  </td>
                  <td className="px-3 py-2 font-mono">
                    {fmtNum(
                      resultado.pasos.reduce((s, p) => s + p.contribucion, 0)
                    )}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
