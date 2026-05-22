// Contenido teorico extendido de cada metodo numerico.
// Separado de constants.js para no romper imports existentes del simulador.

export const TEORIA = {
  trapezoidal: {
    nombre: "Método Trapezoidal",
    resumen:
      "Aproxima el área bajo la curva uniendo cada par de puntos consecutivos con una recta, formando trapecios. Es el más simple y geométricamente intuitivo de los métodos de cuadratura.",
    formulaPaso: "\\Delta = \\dfrac{b-a}{n}",
    formula:
      "I \\;=\\; \\dfrac{\\Delta}{2}\\,\\big[\\,f(x_0) \\;+\\; 2f(x_1) \\;+\\; 2f(x_2) \\;+\\; \\dots \\;+\\; 2f(x_{n-1}) \\;+\\; f(x_n)\\,\\big]",
    deduccion: [
      "Se divide el intervalo [a, b] en n subintervalos iguales de ancho Δ = (b−a)/n.",
      "Sobre cada subintervalo [xᵢ, xᵢ₊₁] se aproxima la función por la línea recta que une (xᵢ, f(xᵢ)) con (xᵢ₊₁, f(xᵢ₊₁)).",
      "El área de cada trapecio es (Δ/2)·[f(xᵢ) + f(xᵢ₊₁)]. Sumando todos los trapecios y agrupando términos comunes se obtiene la fórmula compuesta.",
    ],
    error: "Orden O(h²). Es exacto solo para funciones lineales.",
    cuandoUsar:
      "Cuando se requiere una aproximación rápida, cuando n es muy grande, o cuando la función tiene cambios bruscos donde polinomios de mayor grado oscilarían.",
    ejemplo: {
      enunciado: "Calcular ∫₀² x² dx con n = 4 por el método Trapezoidal.",
      paso1: "Δ = (2 − 0)/4 = 0.5",
      paso2:
        "Nodos: x₀=0, x₁=0.5, x₂=1.0, x₃=1.5, x₄=2.0\\\\f(xᵢ): 0, 0.25, 1.00, 2.25, 4.00",
      paso3:
        "I = (0.5/2)·[0 + 2(0.25) + 2(1.00) + 2(2.25) + 4.00]\\\\I = 0.25 · 11.00 = 2.75",
      valorReal: "8/3 ≈ 2.6667",
      error: "≈ 3.13 %",
    },
  },

  boole: {
    nombre: "Método de Jorge Boole",
    resumen:
      "Ajusta un polinomio interpolador de grado 4 sobre 5 puntos equiespaciados. Es el método cerrado de Newton-Cotes de mayor orden común — produce una precisión extraordinaria para funciones suaves.",
    formulaPaso: "\\Delta = \\dfrac{b-a}{4}",
    formula:
      "I \\;=\\; \\dfrac{2\\Delta}{45}\\,\\big[\\,7f(x_1) \\;+\\; 32f(x_2) \\;+\\; 12f(x_3) \\;+\\; 32f(x_4) \\;+\\; 7f(x_5)\\,\\big]",
    deduccion: [
      "El intervalo [a, b] se divide en 4 subintervalos iguales → 5 nodos: x₁=a, x₂=a+Δ, x₃=a+2Δ, x₄=a+3Δ, x₅=b.",
      "Se construye el polinomio interpolador de Lagrange de grado 4 sobre esos 5 puntos.",
      "Al integrar ese polinomio exactamente sobre [a, b] y simplificar los coeficientes binomiales se obtienen los coeficientes 7, 32, 12, 32, 7 con factor común 2Δ/45.",
    ],
    error: "Orden O(h⁷). Exacto para polinomios de grado ≤ 5.",
    cuandoUsar:
      "Cuando la función es muy suave y se requiere muy alta precisión con apenas 5 evaluaciones. No se usa en compuesto comúnmente porque Simpson 1/3 compuesto es más estable.",
    ejemplo: {
      enunciado: "Calcular ∫₀¹ eˣ dx por el método de Boole.",
      paso1: "Δ = (1 − 0)/4 = 0.25",
      paso2:
        "Nodos: x₁=0, x₂=0.25, x₃=0.5, x₄=0.75, x₅=1\\\\f(xᵢ): 1.000, 1.2840, 1.6487, 2.1170, 2.7183",
      paso3:
        "I = (2·0.25/45)·[7(1) + 32(1.284) + 12(1.6487) + 32(2.117) + 7(2.7183)]\\\\I = 0.01111 · 154.6444 ≈ 1.71828",
      valorReal: "e − 1 ≈ 1.71828",
      error: "≈ 0.00002 %",
    },
  },

  simpson_3_8: {
    nombre: "Método de Simpson 3/8 (Newton-Cotes)",
    resumen:
      "Ajusta un polinomio cúbico sobre 4 puntos equiespaciados. Es la variante de Newton-Cotes adecuada cuando el número de subintervalos es múltiplo de 3.",
    formulaPaso: "\\Delta = \\dfrac{b-a}{3}",
    formula:
      "I \\;=\\; \\dfrac{3\\Delta}{8}\\,\\big[\\,f(x_1) \\;+\\; 3f(x_2) \\;+\\; 3f(x_3) \\;+\\; f(x_4)\\,\\big]",
    deduccion: [
      "Se divide [a, b] en 3 subintervalos iguales → 4 nodos: x₁=a, x₂=a+Δ, x₃=a+2Δ, x₄=b.",
      "Se construye el polinomio interpolador cúbico de Lagrange a través de esos 4 puntos.",
      "Integrando exactamente el polinomio de grado 3 sobre [a, b] aparecen los coeficientes 1, 3, 3, 1 con el factor 3Δ/8.",
    ],
    error: "Orden O(h⁵). Exacto para polinomios de grado ≤ 3.",
    cuandoUsar:
      "Cuando el número de subintervalos es múltiplo de 3 o como complemento de Simpson 1/3 (en el método 1/3+3/8 combinado para n impar).",
    ejemplo: {
      enunciado: "Calcular ∫₁²² log(x) dx (logaritmo base 10) por Simpson 3/8.",
      paso1: "Δ = (22 − 1)/3 = 7",
      paso2:
        "Nodos: x₁=1, x₂=8, x₃=15, x₄=22\\\\f(xᵢ) = log₁₀: 0, 0.9031, 1.1761, 1.3424",
      paso3:
        "I = (3·7/8)·[0 + 3(0.9031) + 3(1.1761) + 1.3424]\\\\I = 2.625 · 7.5800 ≈ 19.8970",
      valorReal: "≈ 19.3032",
      error: "≈ 3.07 %",
    },
  },

  simpson_1_3: {
    nombre: "Método de Simpson 1/3 (Newton-Cotes)",
    resumen:
      "Ajusta una parábola sobre 3 puntos equiespaciados. Es el método más conocido y enseñado de cuadratura numérica por su excelente balance entre simplicidad y precisión.",
    formulaPaso: "\\Delta = \\dfrac{b-a}{2}",
    formula:
      "I \\;=\\; \\dfrac{\\Delta}{3}\\,\\big[\\,f(x_1) \\;+\\; 4f(x_2) \\;+\\; f(x_3)\\,\\big]",
    deduccion: [
      "Se divide [a, b] en 2 subintervalos iguales → 3 nodos: x₁=a, x₂=(a+b)/2, x₃=b.",
      "Se construye la parábola interpoladora de Lagrange que pasa por (x₁, f₁), (x₂, f₂), (x₃, f₃).",
      "Integrando la parábola exactamente sobre [a, b] surgen los coeficientes 1, 4, 1 con factor Δ/3.",
    ],
    error: "Orden O(h⁵). Sorprendentemente exacto incluso para cúbicas.",
    cuandoUsar:
      "Cuando se puede dividir el intervalo en 2 partes iguales. Es el método de referencia en libros de cálculo numérico.",
    ejemplo: {
      enunciado:
        "Calcular ∫₀¹⁹ √(x+5) dx por el método de Simpson 1/3.",
      paso1: "Δ = (19 − 0)/2 = 9.5",
      paso2:
        "Nodos: x₁=0, x₂=9.5, x₃=19\\\\f(xᵢ): √5=2.2361, √14.5=3.8079, √24=4.8990",
      paso3:
        "I = (9.5/3)·[2.2361 + 4(3.8079) + 4.8990]\\\\I = 3.1667 · 22.3666 ≈ 70.8275",
      valorReal: "≈ 70.6716",
      error: "≈ 0.22 %",
    },
  },

  simpson_abierto: {
    nombre: "Método Simpson Abierto (compuesto)",
    resumen:
      "Generalización compuesta del método Simpson 1/3 — aplica la regla parabólica a cada par de subintervalos consecutivos. Requiere que n sea un número par.",
    formulaPaso: "\\Delta = \\dfrac{b-a}{n} \\quad (n \\text{ par})",
    formula:
      "I \\;=\\; \\dfrac{\\Delta}{3}\\,\\big[\\,f(x_1) \\;+\\; 4f(x_2) \\;+\\; 2f(x_3) \\;+\\; 4f(x_4) \\;+\\; 2f(x_5) \\;+\\; \\dots \\;+\\; f(x_{n+1})\\,\\big]",
    deduccion: [
      "El intervalo [a, b] se divide en n subintervalos iguales, con n PAR → n+1 nodos.",
      "Se aplica Simpson 1/3 simple sobre cada par consecutivo de subintervalos.",
      "Al sumar todas las contribuciones, los nodos interiores impares (x₂, x₄, …) reciben coeficiente 4, los pares (x₃, x₅, …) reciben coeficiente 2, y los extremos x₁ y xₙ₊₁ reciben coeficiente 1.",
    ],
    error: "Orden O(h⁴) global. Converge muy rápido a medida que n crece.",
    cuandoUsar:
      "Cuando se necesita alta precisión con muchos puntos. Es el caballo de batalla de la integración numérica en aplicaciones reales (ingeniería, física).",
    ejemplo: {
      enunciado: "Calcular ∫₋₂² e^(−x²) dx con n = 10 (par) por Simpson Abierto.",
      paso1: "Δ = (2 − (−2))/10 = 0.4",
      paso2:
        "11 nodos en x ∈ {−2, −1.6, −1.2, …, 1.6, 2}.\\\\Coeficientes: 1, 4, 2, 4, 2, 4, 2, 4, 2, 4, 1.",
      paso3:
        "I = (0.4/3)·Σ(coefᵢ · f(xᵢ)) ≈ 0.1333 · 6.6157 ≈ 0.88208",
      valorReal: "≈ 0.88208 (función error)",
      error: "< 0.001 %",
    },
  },
};
