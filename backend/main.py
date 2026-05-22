"""API FastAPI para el Simulador de Integracion Numerica.

Endpoints:
    GET  /                  -> health
    GET  /metodos           -> lista los 5 metodos disponibles
    POST /calcular          -> calcula la integral con un metodo especifico
    POST /comparar          -> ejecuta los 5 metodos y devuelve la comparacion + curva
"""
from __future__ import annotations

import logging
import os
from typing import List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.methods import METODOS, calcular_error
from app.parser import parsear_funcion, integral_analitica, ExpresionInvalidaError
from app.schemas import (
    CompararRequest,
    CompararResponse,
    IntegralRequest,
    MetodoResultado,
    PasoCalculo,
    PuntoCurva,
)


logger = logging.getLogger("integradores")
logging.basicConfig(level=logging.INFO)

app = FastAPI(
    title="Simulador de Integración Numérica",
    description=(
        "API que calcula integrales definidas mediante 5 métodos numéricos: "
        "Trapezoidal, Boole, Simpson 3/8, Simpson 1/3 y Simpson Abierto."
    ),
    version="1.0.0",
)

# CORS — orígenes permitidos. En desarrollo dejamos "*"; en producción se debe
# definir CORS_ORIGINS como variable de entorno separada por comas.
#   Ej: CORS_ORIGINS=https://numintegrate.vercel.app,https://otra.app
_cors_raw = os.getenv("CORS_ORIGINS", "*").strip()
if _cors_raw == "*":
    _allow_origins = ["*"]
else:
    _allow_origins = [o.strip() for o in _cors_raw.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_allow_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health() -> dict:
    return {"status": "ok", "service": "integral-numerica-api"}


@app.get("/metodos")
def listar_metodos() -> List[dict]:
    return [{"id": k, "nombre": v[0]} for k, v in METODOS.items()]


def _validar_intervalo(a: float, b: float) -> None:
    if a == b:
        raise HTTPException(status_code=400, detail="Los limites 'a' y 'b' no pueden ser iguales.")
    if b < a:
        raise HTTPException(status_code=400, detail="El limite 'b' debe ser mayor que 'a'.")


def _curva(f, a: float, b: float, puntos: int = 200) -> List[PuntoCurva]:
    if puntos < 2:
        puntos = 2
    paso = (b - a) / (puntos - 1)
    out: List[PuntoCurva] = []
    for i in range(puntos):
        xi = a + i * paso
        try:
            yi = f(xi)
            out.append(PuntoCurva(x=xi, y=yi))
        except ExpresionInvalidaError:
            continue
    return out


@app.post("/calcular", response_model=MetodoResultado)
def calcular(req: IntegralRequest) -> MetodoResultado:
    _validar_intervalo(req.a, req.b)

    if req.metodo not in METODOS:
        raise HTTPException(status_code=400, detail=f"Metodo desconocido: {req.metodo}")

    try:
        expr, f, x_sym = parsear_funcion(req.funcion)
    except ExpresionInvalidaError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

    nombre, func_metodo = METODOS[req.metodo]
    try:
        resultado = func_metodo(f, req.a, req.b, req.n)
    except ValueError as e:
        # validacion especifica del metodo (ej. n par para simpson abierto)
        raise HTTPException(status_code=400, detail=str(e)) from e
    except ExpresionInvalidaError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

    valor_real, _ = integral_analitica(expr, x_sym, req.a, req.b)
    error = calcular_error(valor_real, resultado["valor_aproximado"])

    return MetodoResultado(
        metodo=req.metodo,
        nombre=nombre,
        valor_aproximado=resultado["valor_aproximado"],
        valor_real=valor_real,
        error_porcentual=error,
        delta=resultado["delta"],
        n_usado=resultado["n_usado"],
        pasos=[PasoCalculo(**p) for p in resultado["pasos"]],
        formula_aplicada=resultado["formula_aplicada"],
    )


@app.post("/comparar", response_model=CompararResponse)
def comparar(req: CompararRequest) -> CompararResponse:
    _validar_intervalo(req.a, req.b)

    try:
        expr, f, x_sym = parsear_funcion(req.funcion)
    except ExpresionInvalidaError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e

    valor_real, antider_str = integral_analitica(expr, x_sym, req.a, req.b)

    resultados: List[MetodoResultado] = []
    for metodo_id, (nombre, func_metodo) in METODOS.items():
        # Para simpson_abierto necesitamos n par; si el usuario manda impar,
        # ajustamos al par mas cercano (n+1) solo para comparar.
        n_a_usar = req.n
        if metodo_id == "simpson_abierto" and (req.n < 2 or req.n % 2 != 0):
            n_a_usar = req.n + 1 if req.n >= 2 else 2

        try:
            res = func_metodo(f, req.a, req.b, n_a_usar)
        except (ValueError, ExpresionInvalidaError) as e:
            logger.warning("Metodo %s fallo: %s", metodo_id, e)
            continue

        error = calcular_error(valor_real, res["valor_aproximado"])
        resultados.append(
            MetodoResultado(
                metodo=metodo_id,
                nombre=nombre,
                valor_aproximado=res["valor_aproximado"],
                valor_real=valor_real,
                error_porcentual=error,
                delta=res["delta"],
                n_usado=res["n_usado"],
                pasos=[PasoCalculo(**p) for p in res["pasos"]],
                formula_aplicada=res["formula_aplicada"],
            )
        )

    if not resultados:
        raise HTTPException(status_code=500, detail="Ningun metodo pudo ejecutarse.")

    # Mejor metodo = menor error (si hay valor real)
    con_error = [r for r in resultados if r.error_porcentual is not None]
    if con_error:
        mejor = min(con_error, key=lambda r: r.error_porcentual)  # type: ignore[arg-type]
        mejor_id = mejor.metodo
    else:
        mejor_id = resultados[0].metodo

    curva = _curva(f, req.a, req.b, puntos=240)

    return CompararResponse(
        funcion=req.funcion,
        a=req.a,
        b=req.b,
        n=req.n,
        valor_real=valor_real,
        valor_real_str=antider_str,
        resultados=resultados,
        mejor_metodo=mejor_id,
        curva=curva,
    )


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
