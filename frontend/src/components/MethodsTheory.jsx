import { useState } from "react";
import { BlockMath, InlineMath } from "react-katex";
import { TEORIA } from "../data/teoria";

const ORDEN = [
  "trapezoidal",
  "boole",
  "simpson_3_8",
  "simpson_1_3",
  "simpson_abierto",
];

export default function MethodsTheory() {
  const [abierto, setAbierto] = useState("trapezoidal");

  return (
    <section className="max-w-7xl mx-auto px-6 py-14">
      <header className="max-w-3xl">
        <span className="pill bg-brand-600/15 text-brand-200 ring-1 ring-brand-500/30">
          📐 Fundamentos teóricos
        </span>
        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight h-display">
          Los 5 métodos de cuadratura numérica
        </h2>
        <p className="mt-4 text-slate-400 text-lg leading-relaxed">
          Una integral definida{" "}
          <InlineMath math={"\\int_{a}^{b} f(x)\\,dx"} /> representa el área
          bajo la curva de <InlineMath math={"f(x)"} /> entre los límites{" "}
          <InlineMath math={"a"} /> y <InlineMath math={"b"} />. Cuando no se
          puede resolver analíticamente, recurrimos a métodos numéricos que
          aproximan ese valor evaluando la función en un conjunto finito de
          puntos llamados <b className="text-slate-200">nodos</b>.
        </p>
      </header>

      {/* Acordeones */}
      <div className="mt-10 grid gap-4">
        {ORDEN.map((id, idx) => {
          const t = TEORIA[id];
          const isOpen = abierto === id;
          return (
            <article
              key={id}
              className={`card overflow-hidden transition ${
                isOpen ? "ring-1 ring-brand-500/40" : ""
              }`}
            >
              <button
                onClick={() => setAbierto(isOpen ? null : id)}
                className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-ink-700/20"
              >
                <div className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-600/20 text-brand-100 font-bold ring-1 ring-brand-500/30">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-brand-300/80 font-semibold">
                      Método {idx + 1}
                    </div>
                    <div className="text-xl font-bold text-slate-100">
                      {t.nombre}
                    </div>
                  </div>
                </div>
                <span
                  className={`text-3xl text-slate-500 transition-transform ${
                    isOpen ? "rotate-45 text-brand-300" : ""
                  }`}
                >
                  +
                </span>
              </button>

              {isOpen && <ContenidoMetodo t={t} />}
            </article>
          );
        })}
      </div>

      {/* Resumen final */}
      <div className="mt-12 card-pad bg-gradient-to-br from-brand-600/10 to-transparent border-brand-500/30">
        <h3 className="text-2xl font-extrabold">¿Cuál método elegir?</h3>
        <p className="mt-2 text-slate-300 max-w-3xl">
          Como regla práctica: a mayor grado del polinomio interpolador, mayor
          precisión. Pero también más restricciones sobre el número de nodos.
          Si tu profesor no especifica un método, prueba primero{" "}
          <b className="text-brand-200">Simpson 1/3</b> — es el más enseñado y
          casi siempre da resultados excelentes.
        </p>
        <div className="mt-5 grid md:grid-cols-3 gap-3">
          <Tip
            color="emerald"
            titulo="🥇 Máxima precisión"
            texto="Boole o Simpson Abierto con n grande."
          />
          <Tip
            color="amber"
            titulo="⚖ Balance simplicidad/precisión"
            texto="Simpson 1/3 o 3/8."
          />
          <Tip
            color="sky"
            titulo="🛟 Aproximación rápida"
            texto="Trapezoidal con n grande."
          />
        </div>
        <div className="mt-6 text-xs text-slate-500">
          Fórmula del error porcentual:{" "}
          <span className="inline-block mt-1">
            <InlineMath
              math={
                "\\text{Error \\%} = \\left|\\dfrac{V_{real} - V_{aprox}}{V_{real}}\\right| \\times 100"
              }
            />
          </span>
        </div>
      </div>
    </section>
  );
}

function ContenidoMetodo({ t }) {
  return (
    <div className="px-6 pb-6 border-t border-ink-700/60">
      <p className="text-slate-300 mt-4 leading-relaxed">{t.resumen}</p>

      {/* Formulas */}
      <div className="mt-5 grid md:grid-cols-2 gap-4">
        <FormulaBox titulo="Paso del intervalo (Δ)" math={t.formulaPaso} />
        <FormulaBox titulo="Fórmula de la integral" math={t.formula} />
      </div>

      {/* Deduccion */}
      <Bloque titulo="Deducción de la fórmula">
        <ol className="mt-2 list-decimal list-inside space-y-1.5 text-slate-300 marker:text-brand-400 marker:font-bold">
          {t.deduccion.map((paso, i) => (
            <li key={i}>{paso}</li>
          ))}
        </ol>
      </Bloque>

      {/* Error + Cuando usar */}
      <div className="mt-5 grid md:grid-cols-2 gap-3">
        <InfoCard label="Orden de error" value={t.error} accent="emerald" />
        <InfoCard label="¿Cuándo usarlo?" value={t.cuandoUsar} />
      </div>

      {/* Ejemplo desarrollado */}
      <Bloque titulo="Ejemplo desarrollado">
        <div className="mt-2 rounded-xl bg-ink-900/60 border border-ink-700/60 p-4 space-y-3">
          <div className="font-semibold text-slate-200">
            📝 {t.ejemplo.enunciado}
          </div>
          <PasoDeEjemplo n={1} titulo="Calcular Δ" tex={t.ejemplo.paso1} />
          <PasoDeEjemplo n={2} titulo="Evaluar nodos" tex={t.ejemplo.paso2} />
          <PasoDeEjemplo n={3} titulo="Aplicar fórmula" tex={t.ejemplo.paso3} />
          <div className="grid sm:grid-cols-2 gap-2 pt-2 border-t border-ink-700/60">
            <div className="rounded-lg bg-ink-900/80 px-3 py-2">
              <div className="text-[10px] uppercase tracking-widest text-slate-500">
                Valor real
              </div>
              <div className="font-mono text-emerald-300 font-semibold">
                {t.ejemplo.valorReal}
              </div>
            </div>
            <div className="rounded-lg bg-ink-900/80 px-3 py-2">
              <div className="text-[10px] uppercase tracking-widest text-slate-500">
                Error porcentual
              </div>
              <div className="font-mono text-amber-300 font-semibold">
                {t.ejemplo.error}
              </div>
            </div>
          </div>
        </div>
      </Bloque>
    </div>
  );
}

function FormulaBox({ titulo, math }) {
  return (
    <div className="rounded-xl bg-ink-900/60 border border-ink-700/60 p-4 overflow-x-auto">
      <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-2">
        {titulo}
      </div>
      <div className="text-slate-100">
        <BlockMath math={math} />
      </div>
    </div>
  );
}

function Bloque({ titulo, children }) {
  return (
    <div className="mt-5">
      <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
        {titulo}
      </div>
      {children}
    </div>
  );
}

function PasoDeEjemplo({ n, titulo, tex }) {
  // tex puede contener "\\" como separador de líneas
  const lineas = String(tex).split("\\\\");
  return (
    <div className="flex gap-3">
      <span className="flex-none w-6 h-6 rounded-full bg-brand-600/30 text-brand-100 text-xs font-bold flex items-center justify-center ring-1 ring-brand-500/40">
        {n}
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
          {titulo}
        </div>
        <div className="mt-1 font-mono text-sm text-slate-100 space-y-1">
          {lineas.map((l, i) => (
            <div key={i}>{l.trim()}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value, accent }) {
  const cls = accent
    ? "border-emerald-500/40 bg-emerald-500/5 text-emerald-100"
    : "border-ink-700/60 bg-ink-900/40 text-slate-200";
  return (
    <div className={`rounded-xl border p-3 ${cls}`}>
      <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mb-1">
        {label}
      </div>
      <div className="text-sm">{value}</div>
    </div>
  );
}

function Tip({ color, titulo, texto }) {
  const cls = {
    emerald: "border-emerald-500/40 bg-emerald-500/10 text-emerald-100",
    amber: "border-amber-500/40 bg-amber-500/10 text-amber-100",
    sky: "border-sky-500/40 bg-sky-500/10 text-sky-100",
  };
  return (
    <div className={`rounded-xl border p-4 ${cls[color]}`}>
      <div className="font-bold">{titulo}</div>
      <div className="text-sm mt-1 opacity-90">{texto}</div>
    </div>
  );
}
