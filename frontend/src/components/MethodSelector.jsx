import { METODOS } from "../constants";

/**
 * Selector de metodo como lista de radio buttons grandes (tipo "tarjeta").
 */
export default function MethodSelector({ value, onChange }) {
  return (
    <div className="card">
      <div className="px-5 py-3 border-b border-ink-700/60">
        <div className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
          Seleccionar método
        </div>
      </div>
      <div className="p-2 space-y-1">
        {METODOS.map((m) => {
          const checked = value === m.id;
          return (
            <label
              key={m.id}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition border ${
                checked
                  ? "bg-brand-600/15 border-brand-500/50 ring-1 ring-brand-500/40"
                  : "bg-transparent border-transparent hover:bg-ink-700/40"
              }`}
            >
              <input
                type="radio"
                name="metodo"
                value={m.id}
                checked={checked}
                onChange={() => onChange(m.id)}
                className="sr-only"
              />
              <span
                className={`inline-flex items-center justify-center w-4 h-4 rounded-full border-2 ${
                  checked
                    ? "border-brand-400 bg-brand-500/30"
                    : "border-slate-500"
                }`}
              >
                {checked && (
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-300" />
                )}
              </span>
              <span
                className="text-sm font-semibold"
                style={{
                  color: checked
                    ? "var(--accent-hover)"
                    : "var(--text-primary)",
                }}
              >
                {etiquetaCorta(m.id, m.nombre)}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function etiquetaCorta(id, nombre) {
  // estilo "T.SIMPSON 1/3-NEWTON" como en la captura del estudiante
  const aliases = {
    trapezoidal: "TRAPEZOIDAL",
    boole: "JORGE BOOLE",
    simpson_3_8: "T.SIMPSON 3/8-NEWTON",
    simpson_1_3: "T.SIMPSON 1/3-NEWTON",
    simpson_abierto: "SIMPSON ABIERTO",
  };
  return aliases[id] ?? nombre;
}
