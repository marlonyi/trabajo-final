"""Parseo seguro de expresiones matematicas usando SymPy."""
from __future__ import annotations

import math
from typing import Callable, Tuple, Optional

import sympy as sp
from sympy.parsing.sympy_parser import (
    parse_expr,
    standard_transformations,
    implicit_multiplication_application,
    convert_xor,
)

try:
    from sympy.parsing.sympy_tokenize import TokenError  # type: ignore
except Exception:  # noqa: BLE001
    class TokenError(Exception):  # type: ignore
        pass


_TRANSFORMATIONS = (
    standard_transformations
    + (implicit_multiplication_application, convert_xor)
)

_ALLOWED_NAMES = {
    "sin": sp.sin, "cos": sp.cos, "tan": sp.tan,
    "asin": sp.asin, "acos": sp.acos, "atan": sp.atan,
    "sinh": sp.sinh, "cosh": sp.cosh, "tanh": sp.tanh,
    "exp": sp.exp, "log": sp.log, "ln": sp.log,
    "sqrt": sp.sqrt, "Abs": sp.Abs, "abs": sp.Abs,
    "pi": sp.pi, "E": sp.E, "e": sp.E,
}


class ExpresionInvalidaError(ValueError):
    pass


def parsear_funcion(expr_str: str) -> Tuple[sp.Expr, Callable[[float], float], sp.Symbol]:
    """Convierte un string en (expr_sympy, f_callable, simbolo_x).

    Lanza ExpresionInvalidaError si la entrada no es valida o contiene nombres no permitidos.
    """
    if not expr_str or not expr_str.strip():
        raise ExpresionInvalidaError("La funcion no puede estar vacia.")

    x = sp.Symbol("x", real=True)
    local_dict = {"x": x, **_ALLOWED_NAMES}

    try:
        expr = parse_expr(
            expr_str,
            local_dict=local_dict,
            transformations=_TRANSFORMATIONS,
            evaluate=True,
        )
    except (SyntaxError, TokenError, Exception) as exc:  # noqa: BLE001
        raise ExpresionInvalidaError(f"No se pudo interpretar la funcion: {exc}") from exc

    simbolos_libres = expr.free_symbols - {x}
    if simbolos_libres:
        nombres = ", ".join(sorted(str(s) for s in simbolos_libres))
        raise ExpresionInvalidaError(
            f"La funcion solo puede depender de 'x'. Variables no permitidas: {nombres}"
        )

    f_num = sp.lambdify(x, expr, modules=["math"])

    def f_safe(value: float) -> float:
        try:
            res = f_num(value)
        except (ValueError, ZeroDivisionError, OverflowError) as e:
            raise ExpresionInvalidaError(
                f"Error evaluando f({value}): {e}"
            ) from e
        if isinstance(res, complex):
            if abs(res.imag) < 1e-12:
                res = res.real
            else:
                raise ExpresionInvalidaError(
                    f"f({value}) retorno un complejo. Revisa el dominio."
                )
        if isinstance(res, float) and (math.isnan(res) or math.isinf(res)):
            raise ExpresionInvalidaError(
                f"f({value}) no esta definido (NaN/Inf). Revisa el dominio."
            )
        return float(res)

    return expr, f_safe, x


def integral_analitica(
    expr: sp.Expr, x: sp.Symbol, a: float, b: float
) -> Tuple[Optional[float], Optional[str]]:
    """Intenta calcular la integral exacta. Retorna (valor_float, antiderivada_str)."""
    try:
        antider = sp.integrate(expr, x)
        valor_sym = sp.integrate(expr, (x, a, b))
        valor_float = float(sp.N(valor_sym))
        if math.isnan(valor_float) or math.isinf(valor_float):
            return None, str(antider)
        return valor_float, str(antider)
    except Exception:  # noqa: BLE001
        return None, None
