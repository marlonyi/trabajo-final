import { useMemo } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from "recharts";

/**
 * Dibuja la curva f(x) en [a, b] y opcionalmente marca los nodos
 * (xi, f(xi)) que utiliza el metodo numerico actual.
 *
 * Props:
 *  - curva: [{x, y}]
 *  - nodos: [{x, fx, coeficiente}] (opcional)
 *  - titulo: string
 */
export default function FunctionChart({ curva = [], nodos = [], titulo }) {
  const data = useMemo(
    () => curva.map((p) => ({ x: Number(p.x.toFixed(6)), y: p.y })),
    [curva]
  );

  if (!data.length) {
    return (
      <div className="card-pad h-80 flex items-center justify-center text-slate-500">
        Ejecuta el simulador para visualizar la curva.
      </div>
    );
  }

  return (
    <div className="card-pad">
      {titulo && (
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-slate-100">{titulo}</h3>
          <div className="text-xs text-slate-400">
            {nodos.length} nodos · {data.length} muestras de curva
          </div>
        </div>
      )}

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#262b48" />
            <XAxis
              dataKey="x"
              type="number"
              domain={["dataMin", "dataMax"]}
              stroke="#64748b"
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => Number(v).toFixed(2)}
            />
            <YAxis
              stroke="#64748b"
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => Number(v).toFixed(2)}
            />
            <Tooltip
              contentStyle={{
                background: "#0b0d1f",
                border: "1px solid #3a4070",
                borderRadius: 12,
                color: "#e2e8f0",
              }}
              labelFormatter={(v) => `x = ${Number(v).toFixed(4)}`}
              formatter={(v) => [Number(v).toFixed(6), "f(x)"]}
            />
            <ReferenceLine y={0} stroke="#475569" />
            <Area
              type="monotone"
              dataKey="y"
              stroke="none"
              fill="url(#areaFill)"
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="y"
              stroke="#a5b4fc"
              strokeWidth={2.2}
              dot={false}
              isAnimationActive={false}
            />
            {nodos.map((p, i) => (
              <ReferenceDot
                key={i}
                x={p.x}
                y={p.fx}
                r={4}
                fill="#f472b6"
                stroke="#fff"
                strokeWidth={1}
              />
            ))}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
        <Legend color="#a5b4fc" label="Curva f(x)" />
        <Legend color="#6366f1" label="Área bajo la curva" filled />
        {nodos.length > 0 && <Legend color="#f472b6" label="Nodos del método" dot />}
      </div>
    </div>
  );
}

function Legend({ color, label, filled, dot }) {
  return (
    <div className="flex items-center gap-2">
      {dot ? (
        <span
          className="inline-block w-3 h-3 rounded-full border border-white/50"
          style={{ background: color }}
        />
      ) : filled ? (
        <span
          className="inline-block w-4 h-3 rounded-sm"
          style={{ background: color, opacity: 0.45 }}
        />
      ) : (
        <span className="inline-block w-5 h-[3px]" style={{ background: color }} />
      )}
      <span>{label}</span>
    </div>
  );
}
