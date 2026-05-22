import { useRef } from "react";
import { InlineMath } from "react-katex";
import { normalizarExpresion } from "../utils/normalize";

/**
 * Input "amigable" para escribir f(x) con un teclado matematico.
 *
 * Props:
 *  - value: string
 *  - onChange: (string) => void
 *
 * Internamente acepta notacion natural (x², √x, ln, π, e^x, …) y se la pasa al
 * padre tal cual escribio. La conversion final a sintaxis SymPy se hace al
 * enviar (con normalizarExpresion).
 */
export default function FunctionInput({ value, onChange }) {
  const ref = useRef(null);

  function insertarEnCursor(texto, opcionesCursor = {}) {
    const el = ref.current;
    if (!el) {
      onChange((value || "") + texto);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const nuevo = value.slice(0, start) + texto + value.slice(end);
    onChange(nuevo);

    // restaurar cursor en el siguiente tick
    requestAnimationFrame(() => {
      el.focus();
      const cursor = opcionesCursor.cursor ?? start + texto.length;
      el.setSelectionRange(cursor, cursor);
    });
  }

  // Botones del teclado: { etiqueta visible, lo que inserta, opcional cursor offset }
  const TECLAS = [
    { l: "x", v: "x" },
    { l: "x²", v: "x**2" },
    { l: "x³", v: "x**3" },
    { l: "xⁿ", v: "x**", note: "potencia" },
    { l: "√x", v: "sqrt(x)" },
    { l: "x·y", v: "*" },
    { l: "÷", v: "/" },
    { l: "+", v: "+" },
    { l: "−", v: "-" },
    { l: "( )", v: "()", cursorBack: 1 },
    { l: "sin", v: "sin(x)", cursorBack: 1 },
    { l: "cos", v: "cos(x)", cursorBack: 1 },
    { l: "tan", v: "tan(x)", cursorBack: 1 },
    { l: "ln", v: "ln(x)", cursorBack: 1 },
    { l: "log₁₀", v: "Log(x)", cursorBack: 1 },
    { l: "eˣ", v: "exp(x)", cursorBack: 1 },
    { l: "π", v: "pi" },
    { l: "e", v: "e" },
    { l: "⌫", v: "BACKSPACE" },
    { l: "AC", v: "CLEAR" },
  ];

  function handleTecla(t) {
    if (t.v === "CLEAR") {
      onChange("");
      ref.current?.focus();
      return;
    }
    if (t.v === "BACKSPACE") {
      const el = ref.current;
      const start = el?.selectionStart ?? value.length;
      const end = el?.selectionEnd ?? value.length;
      if (start === end && start > 0) {
        onChange(value.slice(0, start - 1) + value.slice(end));
        requestAnimationFrame(() => {
          el?.focus();
          el?.setSelectionRange(start - 1, start - 1);
        });
      } else {
        onChange(value.slice(0, start) + value.slice(end));
        requestAnimationFrame(() => {
          el?.focus();
          el?.setSelectionRange(start, start);
        });
      }
      return;
    }
    const cursorBack = t.cursorBack ?? 0;
    const el = ref.current;
    const start = el?.selectionStart ?? value.length;
    insertarEnCursor(t.v, { cursor: start + t.v.length - cursorBack });
  }

  const previewSympy = normalizarExpresion(value);

  return (
    <div>
      <label className="label">
        <InlineMath math="f(x) =" />
      </label>
      <input
        ref={ref}
        className="input text-lg"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ej: x² + sin(x)   ·   ln(x)   ·   e^(-x²)"
        spellCheck={false}
        autoComplete="off"
      />

      {/* Vista previa de lo que el backend recibira */}
      {value && previewSympy !== value && (
        <div className="mt-1 text-[11px] text-slate-500">
          Se enviará como:{" "}
          <code className="text-brand-300 font-mono">{previewSympy}</code>
        </div>
      )}

      {/* Teclado */}
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {TECLAS.map((t) => (
          <button
            key={t.l}
            type="button"
            onClick={() => handleTecla(t)}
            className={`text-sm rounded-lg border border-ink-600 bg-ink-900/70 hover:bg-ink-700 active:scale-95 py-1.5 font-mono transition ${
              t.v === "CLEAR"
                ? "text-rose-300 border-rose-500/30"
                : t.v === "BACKSPACE"
                ? "text-amber-300 border-amber-500/30"
                : ""
            }`}
            title={t.v}
          >
            {t.l}
          </button>
        ))}
      </div>

      <details className="mt-2">
        <summary className="text-[11px] text-slate-500 cursor-pointer hover:text-slate-300">
          ¿Cómo escribo otras funciones?
        </summary>
        <div className="mt-2 text-[11px] text-slate-400 space-y-0.5 font-mono">
          <div><span className="text-slate-500">x²:</span> x^2 ó x**2</div>
          <div><span className="text-slate-500">raíz:</span> sqrt(x) ó √x</div>
          <div><span className="text-slate-500">ln natural:</span> ln(x)</div>
          <div><span className="text-slate-500">log base 10:</span> Log(x)</div>
          <div><span className="text-slate-500">exponencial:</span> e^x ó exp(x)</div>
          <div><span className="text-slate-500">producto:</span> 2*x ó 2x</div>
          <div><span className="text-slate-500">pi:</span> pi ó π</div>
        </div>
      </details>
    </div>
  );
}
