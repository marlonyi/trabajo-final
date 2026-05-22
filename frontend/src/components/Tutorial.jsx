import { useState } from "react";
import { InlineMath } from "react-katex";

const PASOS = [
  {
    titulo: "Ve a la pestaña Simulador",
    descripcion:
      "En la barra superior haz click en el botón Simulador. Allí verás el editor visual de integrales: un símbolo ∫ grande con espacios para los límites, los métodos a la izquierda y los botones CALCULAR / RESETEAR a la derecha.",
    truco:
      "Si esta es tu primera vez, todos los campos estarán vacíos. El botón CALCULAR estará deshabilitado hasta que llenes los 4 campos requeridos.",
  },
  {
    titulo: "Escribe la función f(x)",
    descripcion:
      "Haz click en el campo central (junto al ∫) y escribe tu función. Puedes usar el teclado de tu computadora o los botones del teclado matemático que aparecen debajo. Acepta notación natural: x², √x, π, e^x, ln, Log, sin, cos, tan…",
    truco:
      "Si escribes x² o x^2, la app lo convierte automáticamente a x**2 antes de enviar al backend. Verás una línea pequeña abajo que dice 'Se enviará como: …' confirmando la conversión.",
    ejemplos: [
      { user: "x² + 3x", interno: "x**2 + 3*x" },
      { user: "√(x+5)", interno: "sqrt(x+5)" },
      { user: "ln(x)", interno: "log(x)" },
      { user: "Log(x)", interno: "log(x, 10)" },
      { user: "e^(-x²)", interno: "exp(-x**2)" },
      { user: "sin(2x) + cos(x)", interno: "sin(2*x) + cos(x)" },
    ],
  },
  {
    titulo: "Coloca los límites de integración",
    descripcion:
      "El número de arriba del símbolo ∫ es el límite superior b; el de abajo es el límite inferior a. Acepta enteros, decimales y números negativos. Para constantes como π, puedes escribir 3.14159265 directamente.",
    truco:
      "Para integrales como ∫₀^π sin(x) dx, pon a = 0 y b = 3.14159265 (o usa el botón π del teclado matemático para insertarlo en la función).",
  },
  {
    titulo: "Define el número de particiones n",
    descripcion:
      "El valor n indica en cuántos pedazos se divide el intervalo [a, b]. A mayor n, mayor precisión (pero también más cálculo). Para Trapezoidal y Simpson Abierto puedes usar cualquier n; para los demás métodos el número de nodos es fijo.",
    truco:
      "Ojo con Simpson Abierto: n debe ser PAR (2, 4, 6, 8, 10, …). Si pones uno impar, el backend te avisa con un error claro. Para Boole, Simpson 3/8 y Simpson 1/3, n se ignora porque tienen un número fijo de nodos.",
  },
  {
    titulo: "Selecciona el método",
    descripcion:
      "A la izquierda tienes los 5 métodos como botones de radio. Marca el que pide tu ejercicio. La caja Δ a la derecha de la integral se actualiza automáticamente con el cálculo de (b−a) ÷ divisor del método seleccionado.",
    truco:
      "Si no sabes cuál usar, ve a la pestaña Teoría: cada método explica cuándo es el más recomendado y muestra un ejemplo desarrollado.",
  },
  {
    titulo: "Presiona CALCULAR",
    descripcion:
      "Al hacer click en CALCULAR, el backend resuelve la integral por el método elegido y también calcula el valor analítico exacto con SymPy. En segundos verás el resultado, el error porcentual y la tabla de procedimiento con cada nodo.",
    truco:
      "Si algo sale mal (por ejemplo, escribiste mal la función), verás una alerta roja con el mensaje exacto. Corrige y vuelve a presionar CALCULAR.",
  },
  {
    titulo: "Interpreta los resultados",
    descripcion:
      "Bajo la integral aparece el bloque de resultados: valor aproximado (en grande), valor real, Δ y error porcentual. Si el error es menor a 0.01% aparece en verde (excelente); si es entre 0.01% y 1% en amarillo; si es mayor, en rojo.",
    truco:
      "La tabla Procedimiento muestra cada nodo xᵢ con la sustitución [f(xᵢ)] = valor, el coeficiente, y la contribución parcial. La última fila tiene la SUMATORIA total — útil para verificar a mano.",
  },
  {
    titulo: "Compara los 5 métodos a la vez",
    descripcion:
      "Para ver cuál método es más preciso para tu integral, ve a la pestaña Comparativa. Llena los mismos datos (sin elegir método) y presiona COMPARAR. Verás una tabla con los 5 resultados ordenados por error, y el ganador destacado en verde.",
    truco:
      "Es la prueba más impactante para una sustentación: en tiempo real demuestras por qué un método es mejor que otro para esa función específica.",
  },
];

export default function Tutorial({ setView }) {
  const [pasoActivo, setPasoActivo] = useState(0);
  const paso = PASOS[pasoActivo];

  return (
    <section className="max-w-7xl mx-auto px-6 py-14">
      <header className="max-w-3xl">
        <span className="pill bg-brand-600/15 text-brand-200 ring-1 ring-brand-500/30">
          🎓 Cómo usar el simulador
        </span>
        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight h-display">
          Tutorial paso a paso
        </h2>
        <p className="mt-4 text-slate-400 text-lg">
          Aprende a resolver cualquier integral definida en menos de un minuto.
          Sigue los pasos en orden o salta al que necesites.
        </p>
      </header>

      <div className="mt-10 grid lg:grid-cols-12 gap-6">
        {/* Lateral: lista de pasos */}
        <aside className="lg:col-span-4">
          <ol className="space-y-2">
            {PASOS.map((p, i) => {
              const activo = i === pasoActivo;
              const hecho = i < pasoActivo;
              return (
                <li key={i}>
                  <button
                    onClick={() => setPasoActivo(i)}
                    className={`w-full text-left flex items-center gap-3 rounded-xl border px-3 py-2.5 transition ${
                      activo
                        ? "bg-brand-600/15 border-brand-500/50 ring-1 ring-brand-500/40"
                        : hecho
                        ? "bg-emerald-500/5 border-emerald-500/30 hover:bg-emerald-500/10"
                        : "bg-ink-800/60 border-ink-700 hover:bg-ink-700/60"
                    }`}
                  >
                    <span
                      className={`flex-none w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                        activo
                          ? "bg-brand-500 text-white"
                          : hecho
                          ? "bg-emerald-500 text-white"
                          : "bg-ink-700 text-slate-300"
                      }`}
                    >
                      {hecho ? "✓" : i + 1}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        activo ? "text-brand-100" : "text-slate-200"
                      }`}
                    >
                      {p.titulo}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        {/* Contenido del paso activo */}
        <div className="lg:col-span-8">
          <article className="card-pad">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex-none w-12 h-12 rounded-2xl bg-brand-600/30 text-brand-100 font-bold text-xl flex items-center justify-center ring-1 ring-brand-500/40">
                {pasoActivo + 1}
              </span>
              <h3 className="text-2xl font-extrabold tracking-tight">
                {paso.titulo}
              </h3>
            </div>

            <p className="text-slate-300 leading-relaxed">
              {paso.descripcion}
            </p>

            {paso.truco && (
              <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3">
                <div className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-1">
                  💡 Tip
                </div>
                <div className="text-sm text-amber-100">{paso.truco}</div>
              </div>
            )}

            {paso.ejemplos && (
              <div className="mt-5">
                <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-2">
                  Notación: lo que escribes vs lo que el backend recibe
                </div>
                <div className="overflow-x-auto rounded-xl border border-ink-700/60">
                  <table className="w-full text-sm">
                    <thead className="bg-ink-900/60 text-slate-400 text-xs uppercase tracking-wider">
                      <tr>
                        <th className="text-left px-4 py-2">Lo que escribes</th>
                        <th className="text-left px-4 py-2">Se envía como</th>
                      </tr>
                    </thead>
                    <tbody className="font-mono">
                      {paso.ejemplos.map((ej) => (
                        <tr
                          key={ej.user}
                          className="border-t border-ink-700/40"
                        >
                          <td className="px-4 py-1.5 text-slate-100">
                            {ej.user}
                          </td>
                          <td className="px-4 py-1.5 text-brand-300">
                            {ej.interno}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Navegacion */}
            <div className="mt-8 flex items-center justify-between">
              <button
                onClick={() => setPasoActivo(Math.max(0, pasoActivo - 1))}
                disabled={pasoActivo === 0}
                className="btn-ghost"
              >
                ← Anterior
              </button>
              <div className="text-xs text-slate-500">
                Paso {pasoActivo + 1} de {PASOS.length}
              </div>
              {pasoActivo < PASOS.length - 1 ? (
                <button
                  onClick={() => setPasoActivo(pasoActivo + 1)}
                  className="btn-primary"
                >
                  Siguiente →
                </button>
              ) : (
                <button
                  onClick={() => setView?.("simulador")}
                  className="btn-primary"
                >
                  🚀 Ir al simulador
                </button>
              )}
            </div>
          </article>

          {/* Ejercicio resuelto al final */}
          {pasoActivo === PASOS.length - 1 && (
            <div className="mt-6 card-pad bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/30">
              <h4 className="text-xl font-bold">🎯 Ejercicio resuelto completo</h4>
              <p className="text-sm text-slate-400 mt-1">
                Para asegurarte de que entendiste, replica este ejercicio en el
                simulador:
              </p>
              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-ink-900/60 border border-ink-700/60 p-4">
                  <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                    Ejercicio
                  </div>
                  <div className="mt-2 text-lg">
                    Calcula{" "}
                    <InlineMath math={"\\int_{0}^{19} \\sqrt{x+5}\\,dx"} /> por
                    el método Simpson 1/3.
                  </div>
                </div>
                <div className="rounded-xl bg-ink-900/60 border border-ink-700/60 p-4 font-mono text-sm">
                  <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-2">
                    Qué poner en la app
                  </div>
                  <ul className="space-y-1 text-slate-200">
                    <li>
                      <span className="text-slate-500">f(x):</span> sqrt(x+5)
                    </li>
                    <li>
                      <span className="text-slate-500">a:</span> 0
                    </li>
                    <li>
                      <span className="text-slate-500">b:</span> 19
                    </li>
                    <li>
                      <span className="text-slate-500">n:</span> 2
                    </li>
                    <li>
                      <span className="text-slate-500">método:</span>{" "}
                      T.SIMPSON 1/3
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-3 text-xs text-slate-500">
                Resultado esperado ≈ <b className="text-emerald-300">70.83</b>{" "}
                · Sumatoria ≈ 22.37
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
