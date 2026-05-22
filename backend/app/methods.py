"""Implementaciones de los 5 metodos numericos de integracion.

Cada metodo retorna un dict con:
    - valor_aproximado
    - delta
    - n_usado
    - pasos: lista de {indice, x, fx, coeficiente, contribucion}
    - formula_aplicada (texto)
"""
from __future__ import annotations

from typing import Callable, Dict, Any, List


def _pasos_desde_listas(
    xs: List[float],
    fxs: List[float],
    coefs: List[float],
) -> List[Dict[str, Any]]:
    return [
        {
            "indice": i,
            "x": xs[i],
            "fx": fxs[i],
            "coeficiente": coefs[i],
            "contribucion": coefs[i] * fxs[i],
        }
        for i in range(len(xs))
    ]


def trapezoidal(f: Callable[[float], float], a: float, b: float, n: int) -> Dict[str, Any]:
    """I = (delta/2) * [f(x0) + 2 f(x1) + ... + 2 f(x_{n-1}) + f(xn)]."""
    if n < 1:
        raise ValueError("n debe ser >= 1 para Trapezoidal.")
    delta = (b - a) / n
    xs = [a + i * delta for i in range(n + 1)]
    fxs = [f(x) for x in xs]
    coefs = [1.0] + [2.0] * (n - 1) + [1.0]
    valor = (delta / 2.0) * sum(c * v for c, v in zip(coefs, fxs))
    return {
        "valor_aproximado": valor,
        "delta": delta,
        "n_usado": n,
        "pasos": _pasos_desde_listas(xs, fxs, coefs),
        "formula_aplicada": "I = (Δ/2)·[f(x₀) + 2·Σf(xᵢ) + f(xₙ)]",
    }


def boole(f: Callable[[float], float], a: float, b: float, n: int = 4) -> Dict[str, Any]:
    """Boole simple sobre 5 puntos: I = (2Δ/45)[7f(x1)+32f(x2)+12f(x3)+32f(x4)+7f(x5)].

    Δ = (b - a)/4. El parametro n se ignora (siempre 4 subintervalos / 5 puntos).
    """
    delta = (b - a) / 4.0
    xs = [a + i * delta for i in range(5)]  # x_{1..5} en 1-indexado = xs[0..4]
    fxs = [f(x) for x in xs]
    coefs = [7.0, 32.0, 12.0, 32.0, 7.0]
    valor = (2.0 * delta / 45.0) * sum(c * v for c, v in zip(coefs, fxs))
    return {
        "valor_aproximado": valor,
        "delta": delta,
        "n_usado": 4,
        "pasos": _pasos_desde_listas(xs, fxs, coefs),
        "formula_aplicada": "I = (2Δ/45)·[7f(x₁)+32f(x₂)+12f(x₃)+32f(x₄)+7f(x₅)]",
    }


def simpson_3_8(f: Callable[[float], float], a: float, b: float, n: int = 3) -> Dict[str, Any]:
    """Simpson 3/8 simple: I = (3Δ/8)[f(x1)+3f(x2)+3f(x3)+f(x4)], Δ=(b-a)/3."""
    delta = (b - a) / 3.0
    xs = [a + i * delta for i in range(4)]
    fxs = [f(x) for x in xs]
    coefs = [1.0, 3.0, 3.0, 1.0]
    valor = (3.0 * delta / 8.0) * sum(c * v for c, v in zip(coefs, fxs))
    return {
        "valor_aproximado": valor,
        "delta": delta,
        "n_usado": 3,
        "pasos": _pasos_desde_listas(xs, fxs, coefs),
        "formula_aplicada": "I = (3Δ/8)·[f(x₁)+3f(x₂)+3f(x₃)+f(x₄)]",
    }


def simpson_1_3(f: Callable[[float], float], a: float, b: float, n: int = 2) -> Dict[str, Any]:
    """Simpson 1/3 simple: I = (Δ/3)[f(x1)+4f(x2)+f(x3)], Δ=(b-a)/2."""
    delta = (b - a) / 2.0
    xs = [a + i * delta for i in range(3)]
    fxs = [f(x) for x in xs]
    coefs = [1.0, 4.0, 1.0]
    valor = (delta / 3.0) * sum(c * v for c, v in zip(coefs, fxs))
    return {
        "valor_aproximado": valor,
        "delta": delta,
        "n_usado": 2,
        "pasos": _pasos_desde_listas(xs, fxs, coefs),
        "formula_aplicada": "I = (Δ/3)·[f(x₁)+4f(x₂)+f(x₃)]",
    }


def simpson_abierto(f: Callable[[float], float], a: float, b: float, n: int) -> Dict[str, Any]:
    """Simpson Abierto / 1/3 compuesto. n debe ser par.

    I = (Δ/3)·[f(x1) + 4f(x2) + 2f(x3) + 4f(x4) + ... + f(x_{n+1})]
    Δ = (b - a)/n
    """
    if n < 2 or n % 2 != 0:
        raise ValueError("Para Simpson Abierto, n debe ser un entero PAR mayor o igual a 2.")
    delta = (b - a) / n
    npts = n + 1
    xs = [a + i * delta for i in range(npts)]
    fxs = [f(x) for x in xs]
    # Coef: ends = 1, interior impares (1,3,5..) -> 4, interior pares (2,4..) -> 2
    coefs: List[float] = []
    for i in range(npts):
        if i == 0 or i == npts - 1:
            coefs.append(1.0)
        elif i % 2 == 1:
            coefs.append(4.0)
        else:
            coefs.append(2.0)
    valor = (delta / 3.0) * sum(c * v for c, v in zip(coefs, fxs))
    return {
        "valor_aproximado": valor,
        "delta": delta,
        "n_usado": n,
        "pasos": _pasos_desde_listas(xs, fxs, coefs),
        "formula_aplicada": "I = (Δ/3)·[f(x₁)+4f(x₂)+2f(x₃)+4f(x₄)+…+f(xₙ₊₁)]",
    }


METODOS = {
    "trapezoidal": ("Método Trapezoidal", trapezoidal),
    "boole": ("Método de Jorge Boole", boole),
    "simpson_3_8": ("Simpson 3/8 (Newton-Cotes)", simpson_3_8),
    "simpson_1_3": ("Simpson 1/3 (Newton-Cotes)", simpson_1_3),
    "simpson_abierto": ("Simpson Abierto (compuesto)", simpson_abierto),
}


def calcular_error(valor_real: float | None, valor_aprox: float) -> float | None:
    if valor_real is None:
        return None
    if abs(valor_real) < 1e-15:
        return None
    return abs((valor_real - valor_aprox) / valor_real) * 100.0
