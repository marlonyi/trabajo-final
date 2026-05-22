export const METODOS = [
  {
    id: "trapezoidal",
    nombre: "Trapezoidal",
    descripcion:
      "Aproxima el área bajo la curva uniendo cada par de puntos consecutivos con una recta, formando trapecios. Es el método más simple y geométricamente intuitivo.",
    formula:
      "I = \\dfrac{\\Delta}{2}\\,\\big[f(x_0) + 2f(x_1) + 2f(x_2) + \\dots + f(x_{n-1}) + f(x_n)\\big]",
    delta: "\\Delta = \\dfrac{b-a}{n}",
    grado: "Polinomio interpolador de grado 1 (recta)",
    error: "O(h²) — error de orden cuadrático",
    nodos: "n + 1 nodos (n particiones)",
    cuando:
      "Cuando se necesita una aproximación rápida o n es grande. Funciona con cualquier n ≥ 1.",
    ventajas: [
      "Implementación trivial",
      "Sirve para cualquier n",
      "Robusto frente a discontinuidades suaves",
    ],
    desventajas: [
      "Menor precisión que Simpson o Boole",
      "Requiere n grande para alta exactitud",
    ],
    ejemplo: { funcion: "x**2", a: 0, b: 4, n: 8 },
  },
  {
    id: "boole",
    nombre: "Jorge Boole",
    descripcion:
      "Usa un polinomio interpolador de grado 4 sobre 5 puntos equiespaciados. Es el método cerrado de Newton-Cotes de mayor orden común — extraordinariamente preciso para funciones suaves.",
    formula:
      "I = \\dfrac{2\\Delta}{45}\\,\\big[7f(x_1) + 32f(x_2) + 12f(x_3) + 32f(x_4) + 7f(x_5)\\big]",
    delta: "\\Delta = \\dfrac{b-a}{4}",
    grado: "Polinomio interpolador de grado 4 (cuártico)",
    error: "O(h⁷) — error de orden séptimo",
    nodos: "5 puntos fijos (x₁ … x₅)",
    cuando:
      "Para funciones suaves cuando se requiere altísima precisión con pocas evaluaciones.",
    ventajas: [
      "Precisión muy alta con solo 5 puntos",
      "Excelente para funciones polinómicas hasta grado 5 (exacto)",
    ],
    desventajas: [
      "Número de nodos fijo (no se puede aumentar n libremente)",
      "Pierde precisión si la función tiene picos o discontinuidades",
    ],
    ejemplo: { funcion: "exp(x)", a: 0, b: 1, n: 4 },
  },
  {
    id: "simpson_3_8",
    nombre: "Simpson 3/8 (Newton-Cotes)",
    descripcion:
      "Ajusta un polinomio cúbico sobre 4 puntos equiespaciados. Complementa al método 1/3 cuando el número de subintervalos es múltiplo de 3.",
    formula:
      "I = \\dfrac{3\\Delta}{8}\\,\\big[f(x_1) + 3f(x_2) + 3f(x_3) + f(x_4)\\big]",
    delta: "\\Delta = \\dfrac{b-a}{3}",
    grado: "Polinomio interpolador de grado 3 (cúbico)",
    error: "O(h⁵) — error de orden quinto",
    nodos: "4 puntos fijos (x₁ … x₄)",
    cuando:
      "Cuando el número de subintervalos disponibles es múltiplo de 3 o se requiere integración rápida de alta precisión.",
    ventajas: [
      "Más preciso que el trapezoidal",
      "Exacto para polinomios de grado ≤ 3",
    ],
    desventajas: [
      "Número de nodos fijo",
      "Ligeramente menos eficiente que Simpson 1/3 por evaluación",
    ],
    ejemplo: { funcion: "log(x)", a: 1, b: 22, n: 3 },
  },
  {
    id: "simpson_1_3",
    nombre: "Simpson 1/3 (Newton-Cotes)",
    descripcion:
      "Ajusta una parábola sobre 3 puntos equiespaciados. El método clásico de Newton-Cotes — equilibrio óptimo entre simplicidad y precisión.",
    formula:
      "I = \\dfrac{\\Delta}{3}\\,\\big[f(x_1) + 4f(x_2) + f(x_3)\\big]",
    delta: "\\Delta = \\dfrac{b-a}{2}",
    grado: "Polinomio interpolador de grado 2 (parábola)",
    error: "O(h⁵) — error de orden quinto",
    nodos: "3 puntos fijos (x₁, x₂, x₃)",
    cuando:
      "El estándar de oro para integración numérica simple. Úsalo cuando puedas dividir el intervalo en 2 partes.",
    ventajas: [
      "Excelente precisión con solo 3 puntos",
      "Exacto para polinomios de grado ≤ 3",
      "El más conocido y enseñado",
    ],
    desventajas: [
      "Solo 3 nodos: no captura bien funciones con muchas oscilaciones",
      "Para mayor precisión hay que usar la versión compuesta (Simpson Abierto)",
    ],
    ejemplo: { funcion: "sqrt(x+5)", a: 0, b: 19, n: 2 },
  },
  {
    id: "simpson_abierto",
    nombre: "Simpson Abierto (compuesto)",
    descripcion:
      "Generalización compuesta de Simpson 1/3 — aplica la regla parabólica a cada par de subintervalos consecutivos. Requiere que n sea PAR.",
    formula:
      "I = \\dfrac{\\Delta}{3}\\,\\big[f(x_1) + 4f(x_2) + 2f(x_3) + 4f(x_4) + 2f(x_5) + \\dots + f(x_n)\\big]",
    delta: "\\Delta = \\dfrac{b-a}{n}",
    grado: "Polinomio interpolador de grado 2 por tramos (compuesto)",
    error: "O(h⁴) global — precisión muy alta con n grande",
    nodos: "n + 1 nodos (n debe ser par)",
    cuando:
      "Cuando se requiere alta precisión y la función a integrar es suave a lo largo de todo el intervalo.",
    ventajas: [
      "Combina precisión de Simpson 1/3 con flexibilidad de n grande",
      "Converge muy rápido con n creciente",
    ],
    desventajas: [
      "Restricción: n debe ser par",
      "Más evaluaciones que el simple",
    ],
    ejemplo: { funcion: "exp(-x**2)", a: -2, b: 2, n: 10 },
  },
];

export const FUNCIONES_EJEMPLO = [
  { etiqueta: "x²", expr: "x**2", a: 0, b: 4, n: 8 },
  { etiqueta: "sin(x)", expr: "sin(x)", a: 0, b: 3.14159265, n: 10 },
  { etiqueta: "e^(-x²)", expr: "exp(-x**2)", a: -2, b: 2, n: 10 },
  { etiqueta: "x·ln(x)", expr: "x*log(x)", a: 1, b: 5, n: 8 },
  { etiqueta: "1/(1+x²)", expr: "1/(1+x**2)", a: 0, b: 1, n: 10 },
];
